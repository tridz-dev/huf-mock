/**
 * Channels area: WhatsApp (setup, inbox, templates, message log, analytics), Telegram, gateway access lists.
 * Gateways and credentials are seed rows (seed/channels.ts); these handlers build the method answers from them.
 * See mockup/guide/channels.md.
 */
import { ago } from '../synth';
import type { Ctx, MethodFn, Row } from '../types';

type Fn = MethodFn;
const ORIGIN = 'https://alnoor.example';
const gws = (ctx: Ctx, provider?: string) => ctx.docs('Gateway').filter((g) => !provider || g.provider === provider);
/** Path segment after `/n/` or `/gateways/` (fallback while GET params arrive empty, see guide gotchas). */
const fromPath = (re: RegExp) => { const m = location.pathname.match(re); return m ? decodeURIComponent(m[1]) : ''; };
const gwName = (p: Row) => String(p.gateway_name || p.gateway || fromPath(/\/n\/([^/]+)/) || fromPath(/\/gateways\/([^/]+)/));

const STAGE: Record<string, string> = { Connected: 'live', Degraded: 'degraded', Disconnected: 'off' };
const HEALTH: Record<string, string> = { Connected: 'healthy', Degraded: 'degraded', Disconnected: 'disabled' };
const stage = (g: Row) => (g.is_enabled ? STAGE[String(g.connection_state)] || 'live' : 'off');
const health = (g: Row) => (g.is_enabled ? HEALTH[String(g.connection_state)] || 'healthy' : 'disabled');

const CHECKS = ['meta_app', 'credentials', 'webhook', 'subscribed', 'app_secret', 'enabled', 'approve_sender', 'test_message'];

function waHealth(g: Row) {
  const bad = g.connection_state === 'Degraded';
  const name = String(g.name);
  return {
    name, enabled: !!g.is_enabled, whatsapp_account: g.whatsapp_account ?? null, phone_number_id: g.phone_number_id ?? null,
    account_phone_mismatch: false, webhook_url: `${ORIGIN}/api/method/huf.ai.gateway.whatsapp?gateway=${encodeURIComponent(name)}`,
    integration_settings: g.integration_settings ?? '', health: health(g), setup_stage: stage(g),
    reasons: bad ? [{ code: 'token_expired', severity: 'error', message: 'The access token expired. Paste a new one to keep replying.' }] : [],
    next_step: bad ? { code: 'credentials', label: 'Paste a new access token', action_url: null } : null,
    checklist: CHECKS.map((code) => ({ code, state: bad && code === 'credentials' ? 'blocked' : 'done', action_url: null })),
    fallback_template: g.fallback_template ?? null, fallback_template_language: g.fallback_template_language ?? null, fallback_template_approved: true,
    last_event_at: g.last_event_at ?? null, last_error: g.last_error || null,
    access_token_present: true, app_id_present: true, app_secret_present: true, verify_token_present: true,
    events_24h: bad ? { received: 4, failed: 4, unrouted: 0, rejected: 0 } : { received: 186, failed: 1, unrouted: 0, rejected: 3 },
    last_failed_event: bad ? { name: 'GWE-9001', at: ago(2900), error: 'Access token expired (Meta error 190).' } : null,
    unrouted_phone_ids: [],
    policy: { direct_policy: g.direct_policy, room_policy: g.room_policy, room_sender_policy: g.room_sender_policy, mention_required: !!g.mention_required, pairing_enabled: g.direct_policy === 'Pairing', default_target: g.default_target_type ? { type: g.default_target_type, name: g.default_agent || g.default_flow } : null },
    meta_links: { app_dashboard: 'https://developers.facebook.com/apps/', whatsapp_manager: 'https://business.facebook.com/wa/manage/', webhook_config: 'https://developers.facebook.com/apps/' },
    token_check: { valid: !bad, token_type: 'SYSTEM_USER', expires_at: null, missing_scopes: [], waba_ids: [g.whatsapp_business_account_id], phone: { display: phoneOf(name), verified_name: String(g.description ? name : name), quality: 'GREEN', tier: 'TIER_1K' }, webhook_subscribed: true, checked_at: ago(30), source: 'debug_token' },
    // Older SetupStatus shape (services/whatsappApi.ts)
    app_secret_missing: false, callback_warning: '', failing_checks: bad ? ['credentials'] : [],
  };
}

const PHONES: Record<string, string> = { 'Al Noor Sales': '+971 50 000 1001', 'Desert Bloom Orders': '+971 50 000 2002', 'Gulf Freight Ops': '+971 50 000 3003' };
const phoneOf = (gw: string) => PHONES[gw] || '+971 50 000 9009';

const setupStatus: Fn = (p, _s, ctx) => {
  const wa = gws(ctx, 'WhatsApp');
  const name = gwName(p);
  const g = name ? wa.find((x) => x.name === name) : undefined;
  return {
    success: true, connector_available: true, bridge_available: true, callback_warning: '',
    accounts: wa.map((x) => ({ name: x.whatsapp_account, phone_id: x.phone_number_id, status: 'Active' })),
    gateways: wa.map((x) => ({ ...waHealth(x), health: health(x), setup_stage: stage(x), provider: 'WhatsApp', channel: 'whatsapp' })),
    ...(g ? { gateway: waHealth(g) } : {}),
  };
};

const CH: Record<string, string> = { WhatsApp: 'whatsapp', Telegram: 'telegram', Slack: 'slack', 'Microsoft Teams': 'teams' };
const channelGateways: Fn = (_p, _s, ctx) =>
  gws(ctx).filter((g) => CH[String(g.provider)]).map((g) => ({ name: g.name, provider: g.provider, channel: CH[String(g.provider)], enabled: !!g.is_enabled, health: health(g), setup_stage: stage(g) }));

/* ---------------- Conversations (inbox) ---------------- */

type Turn = [dir: 'in' | 'out', text: string, minutesAgo: number, sentBy?: string];
interface Conv { name: string; gateway: string; contact: string; handle: string; status: 'ai' | 'handed_off' | 'closed'; agent: string; turns: Turn[] }

const CONVS: Conv[] = [
  { name: 'WCONV-1001', gateway: 'Al Noor Sales', contact: 'Khalid Al Mansoori', handle: '+971500001101', status: 'ai', agent: 'Sales Assistant', turns: [
    ['in', 'Hi, do you have the Dell Latitude 7450 in stock? We need 40 units for our Dubai office.', 14, 'customer'],
    ['out', 'Hello Khalid! Yes, we have 52 units of the Dell Latitude 7450 in our Jebel Ali warehouse. On your Gold price list the rate is AED 4,150 per unit, with a 6% volume discount for 40 units.', 13, 'agent'],
    ['in', 'Great. Can you send a quotation with 3-year warranty?', 6, 'customer'],
    ['out', 'Done. Quotation SAL-QTN-2026-00418 is ready: 40 × Latitude 7450 with 3-year ProSupport, total AED 168,440 incl. VAT. I have sent the PDF to khalid@alnoortrading.example. Delivery is 3 working days after confirmation.', 5, 'agent'],
    ['in', 'Perfect, thank you 👍', 2, 'customer'],
  ] },
  { name: 'WCONV-1002', gateway: 'Al Noor Sales', contact: 'Fatima Al Hashimi', handle: '+971500001102', status: 'handed_off', agent: 'Sales Assistant', turns: [
    ['in', 'I want to return 3 monitors from invoice ACC-SINV-2026-01882, one is damaged.', 48, 'customer'],
    ['out', 'Sorry to hear that, Fatima. Returns over AED 2,000 need a colleague to approve, so I have passed this to our sales team. Someone will reply here shortly.', 47, 'agent'],
    ['out', 'Hi Fatima, Omar from Al Noor here. I have approved the return; our driver will collect the monitors tomorrow between 10 am and 1 pm.', 30, 'manual'],
  ] },
  { name: 'WCONV-1003', gateway: 'Al Noor Sales', contact: 'Rashid Trading LLC', handle: '+971500001103', status: 'ai', agent: 'Sales Assistant', turns: [
    ['in', 'What is the price for 10 HP LaserJet M507 printers?', 95, 'customer'],
    ['out', 'For 10 × HP LaserJet Enterprise M507dn the price is AED 2,780 each (AED 27,800 total, excl. VAT). Shall I prepare a quotation?', 94, 'agent'],
  ] },
  { name: 'WCONV-1004', gateway: 'Al Noor Sales', contact: 'Noura Saeed', handle: '+971500001104', status: 'closed', agent: 'Sales Assistant', turns: [
    ['in', 'Is my order SO-2026-00931 delivered?', 1500, 'customer'],
    ['out', 'Yes, Noura. Order SO-2026-00931 was delivered yesterday at 3:42 pm and signed by A. Saeed.', 1499, 'agent'],
  ] },
  { name: 'WCONV-2001', gateway: 'Desert Bloom Orders', contact: 'Layla Haddad', handle: '+971500002111', status: 'ai', agent: 'Lead to Quotation', turns: [
    ['in', 'Hello, I would like 24 red roses delivered to Jumeirah tomorrow.', 30, 'customer'],
    ['out', 'Lovely choice! 24 red roses with a card are AED 485 including delivery. Please pick a delivery slot below.', 29, 'agent'],
    ['in', 'Tomorrow 4 pm to 6 pm', 27, 'customer'],
    ['out', 'Booked for tomorrow, 4 to 6 pm. Here is your payment link: https://pay.desertbloom.example/l/wao-0041', 26, 'agent'],
    ['out', 'Payment received, thank you Layla! Order WAO-0041 is confirmed. 🌹', 25, 'template'],
  ] },
  { name: 'WCONV-2004', gateway: 'Desert Bloom Orders', contact: 'Ahmed Karim', handle: '+971500002114', status: 'ai', agent: 'Lead to Quotation', turns: [
    ['in', 'Can you do a table arrangement for a wedding, 25 tables?', 75, 'customer'],
    ['out', 'Congratulations! Our classic white arrangement is AED 50 per table, so AED 1,250 for 25 tables. I have sent a payment link to hold the date.', 70, 'agent'],
  ] },
  { name: 'TCONV-4001', gateway: 'Al Noor Telegram', contact: 'Mariam Al Zarooni', handle: '@mariam_example', status: 'ai', agent: 'Lead Qualifier', turns: [
    ['in', 'Hi! We are opening a co-working space in Abu Dhabi and need 60 desks of IT equipment.', 50, 'customer'],
    ['out', 'Congratulations, Mariam! For 60 seats we usually suggest laptops, docking stations and Wi-Fi 7 access points. When do you open, and roughly what budget per seat?', 49, 'agent'],
    ['in', 'March 2027, about AED 6,000 per seat.', 41, 'customer'],
    ['out', 'Thanks! I have created lead CRM-LEAD-2026-00912 and booked a 30-minute call with Omar on Tuesday at 11 am. You will get an invite at mariam@cowork.example.', 40, 'agent'],
  ] },
  { name: 'TCONV-4002', gateway: 'Al Noor Telegram', contact: 'Hamdan Logistics', handle: '@hamdan_logistics', status: 'handed_off', agent: 'Lead Qualifier', turns: [
    ['in', 'Need a quote for 200 rugged tablets for our drivers.', 300, 'customer'],
    ['out', 'That is a large order, so I have passed it to our enterprise team. Someone will reply here today.', 299, 'agent'],
  ] },
  { name: 'SCONV-5001', gateway: 'Ops Slack', contact: 'Yusuf (Ops)', handle: 'U0000ALN07', status: 'ai', agent: 'Support Triage', turns: [
    ['in', 'How many open tickets are urgent right now?', 12, 'customer'],
    ['out', 'There are 4 urgent tickets: #4821 (damaged monitors, Fatima Al Hashimi), #4830, #4833 and #4836. The oldest is 3 hours old.', 11, 'agent'],
  ] },
  { name: 'WCONV-3001', gateway: 'Gulf Freight Ops', contact: 'Driver Sanjay', handle: '+971500003121', status: 'ai', agent: 'Support Triage', turns: [
    ['in', 'Delivery DN-7781 done, customer signed.', 2905, 'customer'],
  ] },
];

const preview = (c: Conv) => c.turns[c.turns.length - 1][1];
const lastAt = (c: Conv, dir: 'in' | 'out') => { const t = [...c.turns].reverse().find((x) => x[0] === dir); return t ? ago(t[2]) : null; };
const CHANNEL_OF: Record<string, string> = { T: 'telegram', S: 'slack', W: 'whatsapp' };
const convRow = (c: Conv) => ({
  name: c.name, gateway: c.gateway, channel: CHANNEL_OF[c.name[0]] || 'whatsapp', contact_handle: c.handle, contact_name: c.contact, status: c.status, agent: c.agent,
  last_inbound_at: lastAt(c, 'in'), last_outbound_at: lastAt(c, 'out'), last_message_preview: preview(c), message_count: c.turns.length,
  modified: ago(c.turns[c.turns.length - 1][2]), within_24h: c.turns[c.turns.length - 1][2] < 1440,
  handoff_doctype: c.status === 'handed_off' ? 'HD Ticket' : null, handoff_name: c.status === 'handed_off' ? '4821' : null,
});
const convDetail = (c: Conv) => ({
  ...convRow(c),
  messages: c.turns.map(([direction, text, m, sentBy], i) => ({
    direction, event: direction === 'in' ? 'message' : 'reply', message_id: `wamid.${c.name}.${i}`, text,
    status: direction === 'in' ? 'received' : i === c.turns.length - 1 ? 'delivered' : 'read', error: null, creation: ago(m),
    agent: direction === 'out' && sentBy === 'agent' ? c.agent : null, agent_run: direction === 'out' && sentBy === 'agent' ? `RUN-${7000 + i}` : null,
    sent_by: direction === 'out' ? (sentBy === 'manual' ? 'omar@alnoor.example' : sentBy || 'agent') : 'customer',
  })),
  tool_calls: c.gateway === 'Al Noor Sales' && c.name === 'WCONV-1001'
    ? [{ name: 'TC-1', agent_run: 'RUN-7003', tool: 'create_quotation', status: 'Success', creation: ago(5) }, { name: 'TC-2', agent_run: 'RUN-7003', tool: 'send_email', status: 'Success', creation: ago(5) }]
    : [],
});

/** Scenario hook: rows of the pseudo-DocType "WhatsApp Conversation" (see guide) replace the built-in inbox. */
function convs(ctx: Ctx): Conv[] {
  const custom = ctx.docs('WhatsApp Conversation') as unknown as Conv[];
  return custom.length && Array.isArray(custom[0]?.turns) ? custom : CONVS;
}

const listConversations: Fn = (p, s, ctx) => {
  if (s === 'empty') return { items: [], has_more: false };
  const gw = gwName(p);
  let rows = convs(ctx).filter((c) => !gw || c.gateway === gw);
  if (p.status) rows = rows.filter((c) => c.status === p.status);
  if (p.search) rows = rows.filter((c) => `${c.contact} ${c.handle} ${preview(c)}`.toLowerCase().includes(String(p.search).toLowerCase()));
  return { items: rows.map(convRow), has_more: false };
};
const getConversation: Fn = (p, _s, ctx) => {
  const id = String(p.name || fromPath(/\/activity\/([^/]+)/));
  const c = convs(ctx).find((x) => x.name === id) || convs(ctx)[0];
  const d = convDetail(c);
  return { conversation: d, messages: d.messages, tool_calls: d.tool_calls };
};

/* ---------------- Message log ---------------- */

const messageLog: Fn = (p, s, ctx) => {
  if (s === 'empty') return { items: [], next_cursor: null, has_more: false };
  const gw = gwName(p);
  const items = convs(ctx).filter((c) => !gw || c.gateway === gw).flatMap((c) => convDetail(c).messages.map((m, i) => ({
    name: `WAML-${c.name}-${i}`, message_id: m.message_id, direction: m.direction, phone: c.handle, profile_name: c.contact,
    content_type: 'text', text: m.text, status: m.status, error: null, template: m.sent_by === 'template' ? 'order_confirmed' : null,
    creation: m.creation, gateway: c.gateway, agent: m.agent, agent_run: m.agent_run, event: m.event,
    sent_by: m.direction === 'in' ? 'customer' : m.sent_by === 'template' ? 'template' : m.sent_by === 'agent' ? 'agent' : 'manual', solution: null,
  }))).sort((a, b) => String(b.creation).localeCompare(String(a.creation)));
  return { items, next_cursor: null, has_more: false };
};
const messageLogFilters: Fn = () => ({
  agents: [{ name: 'Sales Assistant', title: 'Sales Assistant' }, { name: 'Support Triage', title: 'Support Triage' }],
  templates: ['order_confirmed', 'quotation_ready', 'delivery_update'], statuses: ['received', 'sent', 'delivered', 'read', 'failed'], directions: ['in', 'out'],
});

/* ---------------- Templates ---------------- */

/** [name, category, status, body, header, footer, quality, language] */
const TPL: [string, string, string, string, string, string, string, string][] = [
  ['quotation_ready', 'UTILITY', 'APPROVED', 'Hi {{1}}, your quotation {{2}} for {{3}} is ready. Reply YES to confirm or ask us anything.', 'Your quotation', 'Al Noor Trading', 'GREEN', 'en'],
  ['order_confirmed', 'UTILITY', 'APPROVED', 'Thank you {{1}}! Order {{2}} is confirmed and will arrive on {{3}}.', '', 'Reply STOP to opt out', 'GREEN', 'en'],
  ['delivery_update', 'UTILITY', 'APPROVED', 'Your order {{1}} is out for delivery. Driver: {{2}}, ETA {{3}}.', 'On the way 🚚', '', 'GREEN', 'en'],
  ['ramadan_offer', 'MARKETING', 'PENDING', 'Ramadan Kareem {{1}}! Enjoy 15% off laptops and printers until {{2}}.', 'Ramadan offer', 'Reply STOP to opt out', '', 'en'],
  ['order_confirmed_ar', 'UTILITY', 'APPROVED', 'شكراً {{1}}! تم تأكيد طلبك {{2}}.', '', '', 'GREEN', 'ar'],
  ['login_code', 'AUTHENTICATION', 'APPROVED', '{{1}} is your verification code.', '', '', 'GREEN', 'en'],
  ['flash_sale', 'MARKETING', 'REJECTED', 'BIGGEST SALE EVER {{1}}!!! Click now', '', '', '', 'en'],
];
const tplRow = (t: (typeof TPL)[number], gw: string, i: number) => ({
  name: `${t[0]}-${t[7]}`, template_name: t[0], actual_name: t[0], category: t[1], language_code: t[7], status: t[2], id: `9${i}000000000001`,
  whatsapp_account: gw, template: t[3], header_type: t[4] ? 'TEXT' : '', header: t[4], footer: t[5], sample_values: 'Khalid,SAL-QTN-2026-00418,40 laptops',
  buttons: t[0] === 'quotation_ready' ? [{ button_type: 'Quick Reply', button_label: 'YES' }, { button_type: 'Visit Website', button_label: 'View PDF', url_type: 'Static', website_url: 'https://alnoor.example/q' }] : [],
  rejected_reason: t[2] === 'REJECTED' ? 'PROMOTIONAL' : '', quality_score: t[6], correct_category: t[1], category_change_pending: false, last_meta_update: ago(600 + i * 100),
  used_by: [], shared: false, owner: null,
});
const listTemplates: Fn = (p, s) => (s === 'empty'
  ? { success: true, templates: [] }
  : { success: true, templates: TPL.filter((t) => !p.status || t[2] === p.status).map((t, i) => tplRow(t, gwName(p), i)), manager_url: 'https://business.facebook.com/wa/manage/message-templates/', business_id: '300000000000001' });
const getTemplate: Fn = (p) => {
  const i = Math.max(0, TPL.findIndex((t) => `${t[0]}-${t[7]}` === p.name || t[0] === p.name));
  const t = TPL[i];
  return {
    success: true, name: `${t[0]}-${t[7]}`, template_id: `9${i}000000000001`, template_name: t[0], language_code: t[7], category: t[1], correct_category: t[1], category_change_pending: false, status: t[2],
    components: { header: t[4] ? { type: 'TEXT', text: t[4], sample: '' } : null, body: { text: t[3], sample_values: ['Khalid', 'SAL-QTN-2026-00418', '40 laptops'] }, footer: t[5] ? { text: t[5] } : null, buttons: [] },
    state: { rejected_reason: t[2] === 'REJECTED' ? 'PROMOTIONAL' : '', rejection_recommendation: '', other_info: '', quality_score: t[6], last_event: t[2], last_event_at: ago(600), last_meta_update: ago(600) },
    parameter_format: 'POSITIONAL', editable: t[2] !== 'PENDING', edits_left: 10, manager_url: 'https://business.facebook.com/wa/manage/message-templates/', business_id: '300000000000001',
  };
};
const listDrafts: Fn = (_p, s) => ({ success: true, drafts: s === 'empty' ? [] : [{
  name: 'WTD-0007', template_name: 'eid_greeting', language_code: 'en', category: 'MARKETING', status: 'Pending Review',
  payload: { template: 'Eid Mubarak {{1}}! Our stores are open 10 am to midnight during Eid.', parameter_format: 'POSITIONAL', sample_values: 'Khalid' },
  requested_by: 'Sales Assistant', requested_via: 'Agent run', agent_run: 'RUN-7120', creation: ago(180),
}] });

/* ---------------- Analytics ---------------- */

const analytics: Fn = (_p, s) => {
  const empty = s === 'empty';
  const days = empty ? [] : Array.from({ length: 14 }, (_, i) => {
    const d = new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(0, 10);
    const c = 38 + Math.round(14 * Math.sin(i / 1.8)) + i * 2;
    return { date: d, conversations: c, inbound: c * 4, outbound: c * 4 + 9 };
  });
  return {
    volume_by_day: days, ai_resolution_rate: empty ? null : 0.84, handoff_rate: empty ? null : 0.11, median_first_response_seconds: empty ? null : 7,
    broadcast_funnel: empty ? { sent: 0, delivered: 0, read: 0, failed: 0 } : { sent: 1200, delivered: 1168, read: 902, failed: 32 },
    template_quality: empty ? [] : TPL.slice(0, 4).map((t) => ({ name: t[0], quality: t[6] || null, category: t[1] })),
    estimated_spend: { currency: 'AED', amount: empty ? 0 : 412.6, is_estimate: true, basis: 'Meta rate card for UAE, utility and marketing', missing_rates: false },
  };
};

/* ---------------- Access list ---------------- */

const ACCESS: [string, string, string, string, string, number][] = [
  ['GAE-0101', 'Gulf Freight Ops', '+971500003124', 'Driver Imran', 'Pending', 12],
  ['GAE-0102', 'Al Noor Telegram', '7100000042', '@mariam_example', 'Pending', 45],
  ['GAE-0103', 'Ops Slack', 'U0000ALN07', 'Yusuf (Ops)', 'Pending', 130],
  ['GAE-0090', 'Desert Bloom Orders', '+971500002111', 'Layla Haddad', 'Approved', 9000],
  ['GAE-0091', 'Desert Bloom Orders', '+971500002114', 'Ahmed Karim', 'Approved', 7000],
  ['GAE-0092', 'Gulf Freight Ops', '+971500003121', 'Driver Sanjay', 'Approved', 12000],
  ['GAE-0080', 'Desert Bloom Orders', '+971500002199', 'Unknown sender', 'Blocked', 20000],
  ['GAE-0081', 'Al Noor Sales', '+971500001188', 'Hessa M.', 'Opted out', 4000],
];
const accessEntries: Fn = (p, s, ctx) => {
  if (s === 'empty') return [];
  const prov = Object.fromEntries(gws(ctx).map((g) => [g.name, g.provider]));
  return ACCESS.filter(([, gw, , , state]) => (!p.gateway || p.gateway === gw) && (p.state || 'Pending') === state).map(([name, gateway, external_id, display_label, state, m]) => ({
    name, gateway, provider: prov[gateway] || 'WhatsApp', entry_type: 'Sender', external_id, display_label, state,
    pairing_code: state === 'Pending' ? `HUF-${name.slice(-3)}7Q` : undefined, expires_at: state === 'Pending' ? ago(-60) : undefined,
    approved_by: state === 'Approved' ? 'maya@acme.example' : undefined, approved_at: state === 'Approved' ? ago(m - 5) : undefined, creation: ago(m),
  }));
};

/* ---------------- Telegram ---------------- */

const tgGateways: Fn = (_p, _s, ctx) => ({ success: true, gateways: gws(ctx, 'Telegram').map((g) => ({ name: g.name, enabled: !!g.is_enabled, has_events: true })) });
const tgBot = { id: 7100000001, username: 'alnoor_helper_bot', can_join_groups: true, can_connect_to_business: false, supports_guest_queries: false, supports_join_request_queries: true, has_topics_enabled: false };
const tgTyping = { last_sent_at: ago(38), sent_count_24h: 64, last_error: null, last_error_at: null, keepalive_ticks: 210 };
const tgOverview: Fn = (p) => ({ success: true, gateway: { name: gwName(p), enabled: true, webhook_url: `${ORIGIN}/api/method/huf.ai.gateway.telegram?gateway=${encodeURIComponent(gwName(p))}`, token_present: true, webhook_secret_present: true, last_event_at: ago(38), last_error: null, bot: tgBot, bot_error: null, typing: tgTyping } });
const tgHealth: Fn = (p) => ({ success: true, gateway: {
  name: gwName(p), enabled: true, health: 'healthy', pending_update_count: 0, last_event_at: ago(38), typing: tgTyping,
  checks: [['token', 'Bot token works'], ['webhook', 'Webhook is set'], ['secret', 'Webhook secret matches'], ['events', 'Messages are arriving']].map(([id, label]) => ({ id, label, ok: true, state: 'pass', hint: '' })),
  checklist: ['bot_token', 'webhook_secret', 'webhook', 'enabled', 'first_message'].map((code) => ({ code, state: 'done' })),
} });

const TG = 'huf.ai.telegram_management';
const tgTemplates: Fn = (p, s) => ({ success: true, templates: s === 'empty' ? [] : [
  ['welcome', 'Greets people who start the bot.', 40], ['quote_ready', 'Tells a lead their quotation is ready.', 300], ['call_booked', 'Confirms a discovery call.', 900], ['holiday_hours', 'Store hours during public holidays.', 20000],
].map(([n, description, m], i) => ({ name: n, template_name: n, gateway: gwName(p) || 'Al Noor Telegram', language: 'en', parse_mode: 'HTML', media_type: i === 1 ? 'document' : 'none', is_active: i < 3 ? 1 : 0, description, last_used_at: ago(Number(m)), modified: ago(Number(m) + 600) })) });
const tgTemplate: Fn = (p) => ({ success: true, template: { name: p.name || 'welcome', template_name: p.name || 'welcome', gateway: 'Al Noor Telegram', language: 'en', parse_mode: 'HTML', body: 'Marhaba {{first_name}}! I am the Al Noor Trading assistant. Ask me for prices, stock or a quotation.', media_type: 'none', media: '', buttons_json: '', is_active: 1, description: 'Greets people who start the bot.', variables: [{ variable: 'first_name', default_value: 'there', example: 'Mariam' }] } });
const TG_MSGS: [string, string, string, string, string, string, number][] = [
  ['text', 'Hi! We are opening a co-working space in Abu Dhabi and need 60 desks of IT equipment.', '7100000042', 'Mariam Al Zarooni', 'Completed', 'Sent', 50],
  ['text', 'March 2027, about AED 6,000 per seat.', '7100000042', 'Mariam Al Zarooni', 'Completed', 'Sent', 41],
  ['callback', 'Button: Book a call', '7100000042', 'Mariam Al Zarooni', 'Completed', 'Sent', 40],
  ['voice', 'Voice note (0:14)', '7100000077', 'Saeed Bin Hamad', 'Completed', 'Sent', 120],
  ['join', 'Asked to join Al Noor Deals', '7100000091', 'Reem K.', 'Received', '', 180],
  ['text', 'Need a quote for 200 rugged tablets for our drivers.', '7100000055', 'Hamdan Logistics', 'Completed', 'Sent', 300],
  ['media', 'Photo: damaged_box.jpg', '7100000063', 'Ali Hassan', 'Failed', 'Failed', 700],
];
const tgMessages: Fn = (_p, s) => ({ success: true, has_more: false, next_cursor: null, items: s === 'empty' ? [] : TG_MSGS.map(([kind, text, sender_id, sender_name, status, reply_status, m], i) => ({
  name: `TGE-${900 + i}`, received_at: ago(m), kind, text, sender_id, sender_name, status, reply_status, error: status === 'Failed' ? 'The agent run timed out after 120 s.' : '',
  agent_run: status === 'Completed' ? `RUN-${7200 + i}` : null, agent: status === 'Completed' ? 'Lead Qualifier' : null,
})) });
const tgMessage: Fn = (p) => { const m = (tgMessages({}, 'populated', {} as Ctx) as { items: Row[] }).items.find((x) => x.name === p.event) || (tgMessages({}, 'populated', {} as Ctx) as { items: Row[] }).items[0];
  return { success: true, message: { ...m, update_kind: 'message', chat_id: String(m.sender_id), attachments: [], reply: { status: 'Sent', message_id: '4410', parts: [{ message_id: 4410 }], error: '' } } }; };
const tgAccess: Fn = (p, s) => ({ success: true, items: s === 'empty' ? [] : [
  ['TGA-1', '7100000042', '@mariam_example', 'Approved', 9000], ['TGA-2', '7100000055', '@hamdan_logistics', 'Approved', 6000], ['TGA-3', '7100000099', 'Khalfan R.', 'Pending', 15], ['TGA-4', '7100000101', '@desert_trader', 'Pending', 70], ['TGA-5', '7100000013', 'Spam account', 'Revoked', 20000],
].filter((r) => !p.state || p.state === r[3] || p.state === 'all').map(([name, external_id, display_label, state, m]) => ({ name, external_id, display_label, entry_type: 'Sender', state, pairing_code: state === 'Pending' ? `TG-${String(name).slice(-1)}4K9` : null, approved_by: state === 'Approved' ? 'maya@acme.example' : null, creation: ago(Number(m)) })) });
const tgBindings: Fn = (_p, s) => ({ success: true, items: s === 'empty' ? [] : [
  { name: 'TGB-1', frappe_user: 'maya@acme.example', telegram_user_id: '7100000001', telegram_username: 'maya_example', role_scope: 'Admin', is_active: true, paired_at: ago(30000), last_seen_at: ago(25) },
  { name: 'TGB-2', frappe_user: 'omar@alnoor.example', telegram_user_id: '7100000002', telegram_username: 'omar_sales', role_scope: 'Operator', is_active: true, paired_at: ago(20000), last_seen_at: ago(300) },
] });
const tgGroups: Fn = (_p, s) => ({ success: true, guard: { join_policy: 'Queue', captcha: true }, items: s === 'empty' ? [] : [
  { chat_id: '-1000000000101', title: 'Al Noor Deals', status: 'member', since: ago(40000) }, { chat_id: '-1000000000102', title: 'Al Noor Resellers UAE', status: 'member', since: ago(20000) }, { chat_id: '-1000000000103', title: 'Old test group', status: 'removed', since: ago(90000) },
] });
const tgJoins: Fn = (_p, s) => ({ success: true, guard: { join_policy: 'Queue', captcha: true }, items: s === 'empty' ? [] : [
  { entry: 'TGJ-1', state: 'Pending', chat_id: '-1000000000101', chat_title: 'Al Noor Deals', user_id: '7100000091', user_name: 'Reem K.', requested_at: ago(180), expires_at: ago(-1260), expired: false },
  { entry: 'TGJ-2', state: 'Pending', chat_id: '-1000000000102', chat_title: 'Al Noor Resellers UAE', user_id: '7100000094', user_name: 'Tariq Electronics', requested_at: ago(400), expires_at: ago(-1040), expired: false },
] });
const tgGroupSettings: Fn = (p) => ({ success: true, chat_id: p.chat_id || '-1000000000101', title: 'Al Noor Deals', type: 'supergroup',
  admins: [{ user_id: '7100000001', name: 'Maya Rahman', is_bot: false, status: 'creator' }, { user_id: '7100000001', name: 'alnoor_helper_bot', is_bot: true, status: 'administrator' }],
  bot: { status: 'administrator', rights: { can_invite_users: true, can_delete_messages: true, can_restrict_members: true, can_pin_messages: true, can_change_info: false, can_promote_members: false, can_manage_chat: true } } });
const TG_COMMANDS = [{ command: 'start', description: 'Start a chat with the assistant' }, { command: 'price', description: 'Get a price for a product' }, { command: 'quote', description: 'Ask for a quotation' }, { command: 'human', description: 'Talk to a person' }, { command: 'help', description: 'What I can do' }];
const tgMenu = { type: 'commands' as const };
const tgSettings: Fn = (p) => ({ success: true, gateway: gwName(p) || 'Al Noor Telegram', unavailable: [], skipped: [],
  values: { telegram_parse_mode: 'HTML', preview_url: 'Default (off)', telegram_silent_replies: 0, telegram_protect_content: 0, voice_reply_mode: 'Off', typing_indicator: 1, retry_max_attempts: 3, error_reply_text: 'Sorry, something went wrong. Please try again.', suppress_error_reply: 0,
    default_target_type: 'Agent', default_agent: 'Lead Qualifier', default_flow: '', execution_user: 'maya@acme.example', direct_policy: 'Pairing', room_policy: 'Allow list', room_sender_policy: 'Open', mention_required: 1, pairing_ttl_minutes: 60, pairing_reply_enabled: 1, pairing_pending_limit: 20, pairing_reply_daily_limit: 3,
    telegram_bot_allowlist: '', telegram_bot_max_hops: 3, telegram_bot_rate_cap: 30, agent_recipient_scope: 'Current contact', agent_recipient_allowlist: '', agent_send_cap_per_run: 5, agent_send_cap_per_day: 200,
    telegram_agent_allow_group_admin: 0, telegram_agent_allow_business: 0, telegram_agent_allow_profile: 0, telegram_business_policy: 'Off', telegram_join_policy: 'Queue', telegram_inline_enabled: 1, telegram_inline_feedback_enabled: 1, telegram_test_environment: 0, telegram_streaming: 1, telegram_welcome_template: 'welcome', telegram_welcome_cooldown_seconds: 3600, telegram_guard_captcha: 1 },
  options: { telegram_parse_mode: ['HTML', 'MarkdownV2', 'Plain'], preview_url: ['Default (off)', 'On', 'Off'], voice_reply_mode: ['Off', 'Voice only', 'Text and voice'], default_target_type: ['', 'Agent', 'Flow'], direct_policy: ['Disabled', 'Pairing', 'Allow list', 'Open'], room_policy: ['Disabled', 'Pairing', 'Allow list', 'Open'], room_sender_policy: ['Disabled', 'Pairing', 'Allow list', 'Open'], agent_recipient_scope: ['Current contact', 'Allow-list', 'Approved contacts', 'Any number'], telegram_business_policy: ['Off', 'Reply', 'Read only'], telegram_join_policy: ['Queue', 'Decline', 'Agent'] } });
const TELEGRAM: Record<string, Fn> = {
  [`${TG}_templates.list_templates`]: tgTemplates,
  [`${TG}_templates.get_template`]: tgTemplate,
  [`${TG}_messages.list_messages`]: tgMessages,
  [`${TG}_messages.get_message`]: tgMessage,
  [`${TG}_messages.list_access`]: tgAccess,
  [`${TG}_messages.list_bindings`]: tgBindings,
  [`${TG}_messages.list_business_connections`]: (_p, s) => ({ success: true, items: s === 'empty' ? [] : [{ id: 'BC-1', owner_id: '7100000001', owner_name: 'Al Noor Trading (Business)', enabled: true, rights: { can_reply: true, can_read_messages: true, can_delete_sent_messages: true, can_edit_name: false } }] }),
  [`${TG}_messages.list_send_targets`]: () => ({ success: true, items: [{ chat_id: '7100000001', label: 'Maya Rahman (you)', source: 'binding' }, { chat_id: '7100000042', label: '@mariam_example', source: 'approved' }, { chat_id: '7100000055', label: '@hamdan_logistics', source: 'approved' }] }),
  [`${TG}_groups.list_groups`]: tgGroups,
  [`${TG}_groups.list_join_requests`]: tgJoins,
  [`${TG}_groups.get_group_settings`]: tgGroupSettings,
  [`${TG}_commands.get_commands`]: (p) => ({ commands: !p.scope || p.scope === 'default' ? TG_COMMANDS : p.scope === 'all_chat_administrators' ? [{ command: 'pending', description: 'Join requests waiting' }] : [] }),
  [`${TG}_commands.get_bot_profile`]: () => ({ profile: { name: 'Al Noor Helper', short_description: 'Prices, stock and quotations from Al Noor Trading, Dubai.', description: 'Ask for a price, check stock or request a quotation. Replies in English and Arabic, 24/7.' } }),
  [`${TG}_commands.get_menu_button`]: () => ({ menu_button: tgMenu }),
  [`${TG}_commands.recommended_setup`]: () => ({ plan: {
    commands: [{ scope: 'default', current: TG_COMMANDS, recommended: TG_COMMANDS, action: 'keep' }, { scope: 'all_chat_administrators', current: [], recommended: [{ command: 'pending', description: 'Join requests waiting' }], action: 'set' }],
    menu_button: { current: tgMenu, recommended: tgMenu, https_ok: true, warning: '' }, replaces_existing_commands: false, warnings: [], limitation: 'Language-specific command lists set in BotFather are not shown here.',
  } }),
  [`${TG}_commands.check_token`]: () => ({ check: { valid: true, id: 7100000001, username: 'alnoor_helper_bot', first_name: 'Al Noor Helper' } }),
  [`${TG}_commands.refresh_webhook_health`]: (p) => { const url = `${ORIGIN}/api/method/huf.ai.gateway.telegram?gateway=${encodeURIComponent(gwName(p) || 'Al Noor Telegram')}`; const ups = ['message', 'callback_query', 'chat_join_request', 'business_message', 'inline_query'];
    return { webhook: { url, url_matches: true, pending_update_count: 0, last_error_date: null, last_error_message: '', allowed_updates: ups, allowed_updates_ok: true, expected_url: url, expected_allowed_updates: ups } }; },
  'huf.ai.telegram_management_settings.get_telegram_settings': tgSettings,
  'huf.ai.telegram_management_settings.list_gateway_users': () => ({ users: [{ name: 'maya@acme.example', full_name: 'Maya Rahman' }, { name: 'omar@alnoor.example', full_name: 'Omar Haddad' }] }),
};

/* ---------------- Embedded signup & ecosystem ---------------- */

const signupConfig: Fn = () => ({ enabled: true, app_id: '400000000000001', config_id: '500000000000001', graph_version: 'v23.0' });
const ecosystem: Fn = () => ({
  crm: { installed: true, version: '2.4.0', enabled_for_whatsapp: true }, erpnext: { installed: true, version: '16.2.0', enabled_for_whatsapp: true },
  helpdesk: { installed: true, version: '1.9.0', enabled_for_whatsapp: true }, lms: { installed: false, version: null, enabled_for_whatsapp: false }, ravan: { installed: false, version: null, enabled_for_whatsapp: false },
});

/* ---------------- Broadcasts ---------------- */

/** [name, title, status, template, total, sent, delivered, read, failed, minutes ago]; buckets are exclusive (a read message is not also counted as sent). */
const BC: [string, string, string, string, number, number, number, number, number, number][] = [
  ['WBC-0012', 'Ramadan laptop offer', 'Scheduled', 'ramadan_offer', 820, 0, 0, 0, 0, -1440],
  ['WBC-0011', 'Order updates, week 51', 'Running', 'delivery_update', 400, 12, 79, 171, 4, 20],
  ['WBC-0010', 'Quotation follow-ups', 'Completed', 'quotation_ready', 1200, 0, 252, 902, 32, 4300],
  ['WBC-0009', 'Year-end stock clearance', 'Paused', 'ramadan_offer', 600, 9, 43, 98, 9, 9000],
  ['WBC-0008', 'Eid store hours', 'Draft', 'order_confirmed', 0, 0, 0, 0, 0, 12000],
];
const bcRow = (b: (typeof BC)[number], gateway: string) => ({
  name: b[0], title: b[1], status: b[2], gateway, template: `${b[3]}-en`, template_name: b[3], language_code: 'en',
  category: b[3] === 'ramadan_offer' ? 'MARKETING' : 'UTILITY', send_via: 'messages', consent_source: 'ERPNext customers who opted in', consent_attested: 1,
  pause_reason: b[2] === 'Paused' ? 'Paused by maya@acme.example' : null, max_recipients: null, mps: 20,
  scheduled_at: b[2] === 'Scheduled' ? ago(b[9]) : null, started_by: 'maya@acme.example', started_at: b[5] ? ago(b[9]) : null,
  finished_at: b[2] === 'Completed' ? ago(b[9] - 90) : null, creation: ago(Math.abs(b[9]) + 60),
  counts: { total: b[4], queued: ['Running', 'Paused', 'Scheduled'].includes(b[2]) ? b[4] - b[5] - b[6] - b[7] - b[8] - (b[2] === 'Running' ? 6 : 0) : 0, sending: b[2] === 'Running' ? 6 : 0, sent: b[5], delivered: b[6], read: b[7], failed: b[8],
    deferred: 0, unknown: 0, skipped: b[2] === 'Completed' ? 14 : 0 },
});
const listBroadcasts: Fn = (p, s) => ({ success: true, broadcasts: s === 'empty' ? [] : BC.filter((b) => !p.status || b[2] === p.status).map((b) => bcRow(b, gwName(p) || 'Al Noor Sales')) });
const getBroadcast: Fn = (p) => ({ success: true, broadcast: bcRow(BC.find((b) => b[0] === p.broadcast) || BC[1], gwName(p) || 'Al Noor Sales') });
const RECIPIENTS = ['Khalid Al Mansoori', 'Fatima Al Hashimi', 'Rashid Trading', 'Noura Saeed', 'Omar Haddad', 'Aisha Rahman', 'Yousef Karim', 'Mariam Ali'];
const listRecipients: Fn = () => ({ success: true, recipients: RECIPIENTS.map((_, i) => {
  const status = i === 3 ? 'Failed' : i < 3 ? 'Read' : i < 6 ? 'Delivered' : 'Queued';
  return { name: `WBR-${i + 1}`, recipient: `+97150000${4100 + i}`, status, attempts: status === 'Queued' ? 0 : 1, sent_at: status !== 'Queued' ? ago(18 - i) : null,
    delivered_at: ['Read', 'Delivered'].includes(status) ? ago(17 - i) : null, read_at: status === 'Read' ? ago(15 - i) : null,
    failed_at: status === 'Failed' ? ago(17) : null, error_code: status === 'Failed' ? 131026 : null, error_message: status === 'Failed' ? 'Message undeliverable: the number is not on WhatsApp.' : null };
}) });

/* ---------------- Routing (Automations) ---------------- */

const rules: Fn = (p, s) => (s === 'empty' ? [] : gwName(p) === 'Desert Bloom Orders'
  ? [
    { rule_type: 'keyword', match_value: 'order, flowers, bouquet', attribute: '', target_type: 'agent', target: 'Sales Assistant', priority: 10, enabled: 1 },
    { rule_type: 'keyword', match_value: 'complaint, refund', attribute: '', target_type: 'human', target: 'support@desertbloom.example', priority: 20, enabled: 1 },
    { rule_type: 'fallback', match_value: '', attribute: '', target_type: 'agent', target: 'Support Triage', priority: 99, enabled: 1 },
  ]
  : [
    { rule_type: 'first_message', match_value: '', attribute: '', target_type: 'agent', target: 'Sales Assistant', priority: 10, enabled: 1 },
    { rule_type: 'keyword', match_value: 'return, damaged, refund', attribute: '', target_type: 'human', target: 'sales@alnoor.example', priority: 20, enabled: 1 },
    { rule_type: 'contact_attribute', match_value: 'Gold', attribute: 'customer_group', target_type: 'agent', target: 'Sales Assistant', priority: 30, enabled: 1 },
    { rule_type: 'fallback', match_value: '', attribute: '', target_type: 'agent', target: 'Support Triage', priority: 99, enabled: 1 },
  ]);

const W = 'huf.ai.whatsapp.management.';
export const CHANNELS: Record<string, Fn> = {
  ...TELEGRAM,
  [`${W}get_setup_status`]: setupStatus,
  [`${W}list_templates`]: listTemplates,
  [`${W}get_template`]: getTemplate,
  [`${W}list_template_drafts`]: listDrafts,
  [`${W}list_message_log`]: messageLog,
  [`${W}list_message_log_filters`]: messageLogFilters,
  [`${W}check_token`]: (p, _s, ctx) => ({ success: true, ...(waHealth(gws(ctx, 'WhatsApp').find((g) => g.name === gwName(p)) || gws(ctx, 'WhatsApp')[0]).token_check) }),
  'huf.ai.channels.status_api.list_channel_gateways': channelGateways,
  'huf.ai.channels.api.list_conversations': listConversations,
  'huf.ai.channels.api.get_conversation': getConversation,
  'huf.ai.channels.analytics.get_analytics': analytics,
  'huf.ai.channels.embedded_signup.get_signup_config': signupConfig,
  'huf.ai.channels.ecosystem.get_ecosystem': ecosystem,
  'huf.ai.gateway_service.list_gateway_access_entries': accessEntries,
  'huf.ai.channels.automation.rules_api.get_rules': rules,
  'huf.ai.gateway_core.agent_connect.get_channel_agent_connection': (p, _s, ctx) => {
    const setting = ctx.docs('Integration Settings').find((r) => r.name === p.integration_settings);
    return { service: setting?.service ?? '', provider: null, gateways: gws(ctx).filter((g) => g.integration_settings === p.integration_settings)
      .map((g) => ({ name: g.name, is_enabled: g.is_enabled, default_target_type: g.default_target_type, default_agent: g.default_agent, default_flow: g.default_flow })) };
  },
  'huf.ai.channels.wa_flows.list_wa_flows': (_p, s) => (s === 'empty' ? [] : [
    { name: 'WAF-01', flow_id: '700000000000001', flow_name: 'Delivery slot picker', status: 'PUBLISHED', categories: 'APPOINTMENT_BOOKING', last_synced: ago(60) },
    { name: 'WAF-02', flow_id: '700000000000002', flow_name: 'Wedding enquiry form', status: 'DRAFT', categories: 'LEAD_GENERATION', last_synced: ago(60) },
  ]),
  'huf.ai.whatsapp.broadcast.api_read.list_broadcasts': listBroadcasts,
  'huf.ai.whatsapp.broadcast.api_read.get_broadcast': getBroadcast,
  'huf.ai.whatsapp.broadcast.api_read.list_broadcast_recipients': listRecipients,
  'huf.ai.telegram_management.list_telegram_gateways': tgGateways,
  'huf.ai.telegram_management.get_telegram_overview': tgOverview,
  'huf.ai.telegram_management.get_telegram_health': tgHealth,
};
