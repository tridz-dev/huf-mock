/** Data tables, HUF Apps, HTML artifacts and Solutions handlers. See mockup/guide/dataapps.md. */
import { ago } from '../synth';
import { TABLES } from '../seed/dataapps';
import { CHAT } from './chat';

import type { MethodFn, Row, Ctx } from '../types';
type Fn = MethodFn;

const P = 'huf.huf.doctype.huf_data_table';
const S = 'huf.ai.solutions';

type F = [string, string, string, string?, number?];
const f = ([fieldname, fieldtype, label, options, reqd]: F, idx: number) => ({
  fieldname, fieldtype, label, options: options ?? '', reqd: reqd ?? 0, unique: fieldname === 'order_no' ? 1 : 0, read_only: 0, hidden: 0,
  default: '', description: '', in_list_view: idx < 6 ? 1 : 0, non_negative: ['Currency', 'Int'].includes(fieldtype) ? 1 : 0, idx: idx + 1,
});

/** Field definitions per table registry name (the schema builder and the records grid read these). */
const FIELDS: Record<string, F[]> = {
  customer_orders: [
    ['order_no', 'Data', 'Order No', '', 1], ['customer', 'Data', 'Customer', '', 1], ['item', 'Data', 'Item'], ['quantity', 'Int', 'Quantity'],
    ['amount', 'Currency', 'Amount'], ['status', 'Select', 'Status', 'Draft\nConfirmed\nShipped\nDelivered'], ['order_date', 'Date', 'Order Date'],
    ['paid', 'Check', 'Paid'], ['priority', 'Rating', 'Priority'], ['notes', 'Small Text', 'Notes'],
  ],
  return_requests: [
    ['ticket', 'Data', 'Ticket', '', 1], ['customer', 'Data', 'Customer'], ['item', 'Data', 'Item'], ['reason', 'Small Text', 'Reason'],
    ['status', 'Select', 'Status', 'Received\nInspecting\nApproved\nRefunded\nRejected'], ['refund_amount', 'Currency', 'Refund'],
    ['severity', 'Rating', 'Severity'], ['requested_on', 'Date', 'Requested On'],
  ],
  supplier_contacts: [
    ['supplier', 'Data', 'Supplier', '', 1], ['contact_name', 'Data', 'Contact'], ['email', 'Data', 'Email', 'Email'], ['phone', 'Phone', 'Phone'],
    ['category', 'Select', 'Category', 'Laptops\nPrinters\nNetworking\nUPS and power\nMonitors\nAccessories'], ['lead_time_days', 'Int', 'Lead Time (days)'], ['preferred', 'Check', 'Preferred'],
  ],
  event_registrations: [
    ['attendee', 'Data', 'Attendee', '', 1], ['company', 'Data', 'Company'], ['email', 'Data', 'Email', 'Email'],
    ['ticket_type', 'Select', 'Ticket', 'Standard\nVIP\nPress'], ['status', 'Select', 'Status', 'Confirmed\nWaitlist\nChecked in\nCancelled'], ['dietary', 'Data', 'Dietary'],
  ],
  site_inspections: [
    ['site', 'Data', 'Site', '', 1], ['check_item', 'Data', 'Check'], ['result', 'Select', 'Result', 'Pass\nFail\nNeeds follow-up'],
    ['score', 'Rating', 'Score'], ['inspector', 'Data', 'Inspector'], ['inspected_on', 'Date', 'Inspected On'],
  ],
};

/** Which agents can use which table, and with which actions. */
const ACCESS: Record<string, [string, string[]][]> = {
  customer_orders: [['Sales Assistant', ['view', 'create', 'edit']], ['Weekly Digest', ['view']]],
  return_requests: [['Support Triage', ['view', 'create', 'edit']]],
  supplier_contacts: [['Sales Assistant', ['view']]],
  event_registrations: [['Lead Qualifier', ['view', 'create']]],
  site_inspections: [],
};

const reg = (c: Ctx, id: unknown): Row => c.docs('Huf Data Table').find((r) => r.name === id || r.doctype_name === id || r.table_name === id)
  ?? (() => { const t = TABLES.find(([n]) => n === id) ?? TABLES[0]; return { name: t[0], table_name: t[1], doctype_name: `HF ${t[1]}`, description: t[4], icon: t[3], table_group: t[2] }; })();
const access = (id: string) => (ACCESS[id] ?? []).map(([agent, actions]) => ({ agent, agent_name: agent, actions }));
const fieldsOf = (id: string) => (FIELDS[id] ?? FIELDS.customer_orders).map(f);
const count = (c: Ctx, r: Row) => c.docs(String(r.doctype_name)).length;

const schema: Fn = (p, _s, c) => {
  const r = reg(c, p.name);
  return { name: r.name, table_name: r.table_name, doctype_name: r.doctype_name, description: r.description, icon: r.icon,
    autoname_method: r.autoname_method ?? 'Hash', title_field_name: r.title_field_name ?? '', table_group: r.table_group, fields: fieldsOf(String(r.name)) };
};

const records: Fn = (p, _s, c) => {
  let rows = c.docs(String(p.doctype_name));
  const q = String(p.search ?? '').toLowerCase().trim();
  if (q) rows = rows.filter((r) => Object.values(r).some((v) => String(v ?? '').toLowerCase().includes(q)));
  const filters = p.filters ? JSON.parse(String(p.filters)) as [string, string, unknown][] : [];
  for (const [k, op, v] of filters) rows = rows.filter((r) => (op === '!=' ? r[k] !== v : op === 'like' ? String(r[k]).toLowerCase().includes(String(v).replace(/%/g, '').toLowerCase()) : String(r[k]) === String(v)));
  const [ob, dir] = String(p.order_by ?? '').split(' ');
  if (ob && ob !== 'creation') rows = [...rows].sort((a, b) => (String(a[ob]) > String(b[ob]) ? 1 : -1) * (dir === 'desc' ? -1 : 1));
  const start = Number(p.start ?? 0), limit = Number(p.limit ?? 20);
  return { items: rows.slice(start, start + limit), hasMore: rows.length > start + limit, total: rows.length };
};

export const dataTables: Record<string, Fn> = {
  [`${P}.api.get_table_schema`]: schema,
  [`${P}.api.get_table_records`]: records,
  [`${P}.rows.list_tables_summary`]: (_p, _s, c) => c.docs('Huf Data Table').map((r) => ({
    name: r.name, table_name: r.table_name, description: r.description, table_group: r.table_group, icon: r.icon,
    field_count: fieldsOf(String(r.name)).length, record_count: count(c, r), modified: r.modified, agents: access(String(r.name)),
  })),
  [`${P}.api.get_table_record_counts`]: (_p, _s, c) => Object.fromEntries(c.docs('Huf Data Table').map((r) => [r.name, count(c, r)])),
  [`${P}.api.get_tables_agent_counts`]: (_p, _s, c) => Object.fromEntries(c.docs('Huf Data Table').map((r) => [r.doctype_name, access(String(r.name)).length])),
  [`${P}.api.get_table_agent_access`]: (p, _s, c) => access(String(reg(c, p.table).name)).map((a) => ({ ...a, tools: [] })),
  [`${P}.api.set_table_agent_access`]: (p) => ({ agent: p.agent, agent_name: p.agent, actions: typeof p.actions === 'string' ? JSON.parse(p.actions) : p.actions ?? [], tools: [] }),
  [`${P}.rows.get_table_dependencies`]: (p, _s, c) => {
    const r = reg(c, p.table_id);
    return { record_count: count(c, r), agents: access(String(r.name)).map(({ agent, agent_name }) => ({ agent, agent_name })),
      flows: r.name === 'customer_orders' ? [{ name: 'FLOW-101', title: 'Lead to Quotation' }] : [] };
  },
  [`${P}.rows.get_table_tool_signature`]: (p, _s, c) => {
    const r = reg(c, p.table_id);
    const dt = String(r.doctype_name), label = String(r.table_name);
    const params = fieldsOf(String(r.name)).map((x) => ({ name: x.fieldname, type: x.fieldtype, required: !!x.reqd, description: x.label, options: x.options || undefined }));
    const t = (action: string, types: string, desc: string, ps: unknown[]) => ({ action, tool_name: `${dt} - ${types}`.replace(/[^a-zA-Z0-9_-]/g, '_'), description: desc.replace('{label}', label), params: ps });
    return { tools: [
      t('view', 'Get List', 'List records from {label} with optional filters', [{ name: 'filters', type: 'JSON', required: false, description: 'Field filters' }]),
      t('view', 'Get Document', 'Get a single {label} record by ID', [{ name: 'name', type: 'Data', required: true, description: 'Record ID' }]),
      t('create', 'Create Document', 'Create a new {label} record', params),
      t('edit', 'Update Document', 'Update an existing {label} record', params),
      t('delete', 'Delete Document', 'Delete a {label} record', [{ name: 'name', type: 'Data', required: true, description: 'Record ID' }]),
    ] };
  },
  [`${P}.rows.get_table_agent_activity`]: (p, s, c) => {
    if (s === 'empty') return [];
    const r = reg(c, p.table_id);
    const dt = String(r.doctype_name).replace(/[^a-zA-Z0-9_-]/g, '_');
    const a = access(String(r.name));
    if (!a.length) return [];
    return [['Get_List', 4], ['Create_Document', 19], ['Get_Document', 52], ['Update_Document', 130], ['Get_List', 260]].map(([t, m], i) => ({
      agent: a[i % a.length].agent, tool: `${dt}_-_${t}`, status: i === 3 ? 'Failed' : 'Success', timestamp: ago(m as number),
    }));
  },
  [`${P}.api.create_data_table`]: (p) => ({ data: { name: String(p.table_name ?? 'new_table').toLowerCase().replace(/\W+/g, '_'), table_name: p.table_name, doctype_name: `HF ${p.table_name}` } }),
  [`${P}.api.update_data_table`]: () => ({ success: true }),
  [`${P}.api.delete_data_table`]: () => ({ data: { deleted_records: 24 } }),
  [`${P}.rows.bulk_insert_rows`]: () => ({ inserted: [], errors: [] }),
  [`${P}.rows.bulk_update_rows`]: () => ({ updated: 1 }),
  [`${P}.rows.bulk_delete_rows`]: () => ({ deleted: 1 }),
  [`${P}.rows.restore_rows`]: () => ({ restored: 1 }),
};

/** Registered HUF Apps (launcher tiles). `enabled` is present because the mock user is a System Manager. */
const APPS = [
  ['field_service', 'Field Service Desk', 'Dispatch technicians, log site visits and let an agent draft visit reports.', '/field-service', 'wrench', 'Operations', '1.4.0', 1, ['Service Visit', 'Technician']],
  ['quote_desk', 'Quote Desk', 'Build quotations with the Sales Assistant from ERPNext price lists and stock.', '/quote-desk', 'file-text', 'Sales', '2.1.3', 1, ['Quote Draft']],
  ['returns_portal', 'Returns Portal', 'Customers file returns; Support Triage checks the order and suggests a decision.', '/returns', 'rotate-ccw', 'Support', '1.0.2', 1, ['Return Case']],
  ['event_checkin', 'Event Check-in', 'Scan badges and answer attendee questions at the Dubai launch.', '/event-checkin', 'calendar', 'Marketing', '0.9.0', 1, []],
  ['hr_helpdesk', 'HR Helpdesk', 'Employees ask about leave, payroll and policies. Backed by the HR Onboarding agent.', '/hr-helpdesk', 'users', 'HR', '1.2.0', 0, []],
] as const;

export const apps: Record<string, Fn> = {
  'huf.ai.apps_api.get_huf_apps': (_p, s) => ({
    apps: s === 'empty' ? [] : APPS.map(([app_id, title, description, route, icon, category, version, enabled, exposed]) => ({
      app_id, title, description, route, icon, category, version, enabled, exposed_tables: [...exposed],
    })),
  }),
  'huf.ai.apps_api.set_huf_app_enabled': () => ({ ok: true }),
};

/** Standalone HTML/chart/document artifacts for /artifact/:id when the id is not a chat message artifact. */
const bar = (label: string, v: number, max: number, color: string) =>
  `<div style={{display:'flex',alignItems:'center',gap:'12px',margin:'8px 0'}}><div style={{width:'110px',fontSize:'13px',color:'#475569'}}>${label}</div><div style={{flex:1,background:'#f1f5f9',borderRadius:'6px',height:'26px'}}><div style={{width:'${Math.round((v / max) * 100)}%',background:'${color}',height:'26px',borderRadius:'6px'}}></div></div><div style={{width:'90px',textAlign:'right',fontSize:'13px',fontWeight:600}}>AED ${v}K</div></div>`;
const SALES_CHART = `<div style={{fontFamily:'Inter, sans-serif',padding:'20px'}}><div style={{fontSize:'18px',fontWeight:700,marginBottom:'4px'}}>Sales by customer, December 2026</div><div style={{fontSize:'13px',color:'#64748b',marginBottom:'16px'}}>From the Customer Orders table, delivered and shipped orders</div>${[
  ['Al Noor Trading', 342], ['Gulf Logistics', 211], ['Desert Rose Hotels', 168], ['Oasis Clinics', 121], ['Bright Schools', 86], ['Marina Retail', 54],
].map(([l, v]) => bar(l as string, v as number, 342, '#4f46e5')).join('')}</div>`;

const STANDALONE: Record<string, Row> = {
  'ART-1001': { title: 'Sales by customer, December 2026', artifact_type: 'chart', content: SALES_CHART },
  'ART-1002': { title: 'Returns dashboard', artifact_type: 'html', content: `<!doctype html><html><body style="font-family:Inter,sans-serif;padding:24px;background:#f8fafc"><h2 style="margin:0 0 16px">Returns this month</h2><div style="display:flex;gap:16px">${[['Requests', '7'], ['Refunded', 'AED 6,010'], ['Avg. days to close', '2.4']].map(([k, v]) => `<div style="flex:1;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px"><div style="color:#64748b;font-size:13px">${k}</div><div style="font-size:26px;font-weight:700">${v}</div></div>`).join('')}</div><table style="width:100%;margin-top:20px;border-collapse:collapse;background:#fff"><tr style="text-align:left;color:#64748b"><th style="padding:8px">Ticket</th><th>Customer</th><th>Reason</th><th>Status</th></tr><tr><td style="padding:8px">ISS-2026-04821</td><td>Desert Rose Hotels</td><td>Damaged in transit</td><td>Approved</td></tr><tr><td style="padding:8px">ISS-2026-04802</td><td>Marina Retail</td><td>Dead on arrival</td><td>Refunded</td></tr><tr><td style="padding:8px">ISS-2026-04795</td><td>Oasis Clinics</td><td>Paper jam</td><td>Inspecting</td></tr></table></body></html>` },
  'ART-1003': { title: 'Supplier review Q4 2026', artifact_type: 'document', content: '# Supplier review Q4 2026\n\n**Prepared by:** Sales Assistant for Maya Rahman\n\n## Summary\nEmirates Tech Distribution remains the fastest laptop supplier (5-day lead time). Arabian Networks LLC is the slowest at 10 days.\n\n| Supplier | Category | Lead time | Preferred |\n|---|---|---|---|\n| Emirates Tech Distribution | Laptops | 5 days | Yes |\n| Gulf Office Supplies | Printers | 3 days | Yes |\n| Arabian Networks LLC | Networking | 10 days | Yes |\n| PowerSafe Trading | UPS and power | 7 days | No |\n\n## Recommendation\nAsk Arabian Networks for a 7-day SLA before renewing in January.' },
  'ART-1004': { title: 'Order to delivery flow', artifact_type: 'mermaid', content: 'flowchart LR\n  A[Lead] --> B[Quotation]\n  B -->|approved| C[Sales Order]\n  C --> D[Delivery Note]\n  D --> E[Sales Invoice]\n  E --> F[Payment]' },
};

export const artifacts: Record<string, Fn> = {
  'huf.ai.artifact_api.get_artifact': (p, s, c) => {
    const id = String(p.name ?? '');
    const own = STANDALONE[id];
    if (own) return { name: id, ...own, conversation: 'CONV-1001', message: 'MSG-2004', creation: ago(40), modified: ago(40) };
    return CHAT['huf.ai.artifact_api.get_artifact'](p, s, c);
  },
};

/* ── Solutions: a named job on a messaging number (WhatsApp etc.) with entry points that route chats to an agent or flow. ── */
const RUNS_ON = [{ gateway: 'Al Noor Sales', label: 'WhatsApp Sales', phone: '+971 4 555 0100' }];
const RUNS_ON2 = [{ gateway: 'Desert Bloom Orders', label: 'WhatsApp Support', phone: '+971 4 555 0199' }];

/** [name, title, purpose, status, test_mode, runs_on, entries, primary, chats_7d, description] */
const SOLUTIONS = [
  ['acme-sales-desk', 'Sales desk', 'orders', 'Live', false, RUNS_ON, 3, { type: 'Agent', name: 'Sales Assistant', label: 'Sales Assistant' }, 412, 'Answers price questions and takes orders on the sales number.'],
  ['acme-support', 'Customer support', 'support', 'Live', false, RUNS_ON2, 2, { type: 'Agent', name: 'Support Triage', label: 'Support Triage' }, 286, 'Handles returns, refunds and delivery questions.'],
  ['launch-rsvp', 'Launch RSVPs', 'bookings', 'Live', true, RUNS_ON, 1, { type: 'Flow', name: 'FLOW-103', label: 'Ticket Escalation' }, 58, 'Registers guests for the Dubai launch from the ad link.'],
  ['order-updates', 'Order updates', 'updates', 'Paused', false, RUNS_ON2, 1, { type: 'Flow', name: 'FLOW-101', label: 'Lead to Quotation' }, 0, 'Sends shipping and delivery updates for confirmed orders.'],
  ['team-faq', 'Team FAQ', 'team', 'Live', false, RUNS_ON2, 1, { type: 'Agent', name: 'HR Onboarding', label: 'HR Onboarding' }, 31, 'Staff ask about leave and payroll. Allowlisted numbers only.'],
] as const;

const summary = (x: typeof SOLUTIONS[number]) => {
  const [name, title, purpose, status, test_mode, runs_on, entry_count, primary, chats_7d, description] = x;
  return { name, title, purpose, status, test_mode, runs_on, shared: false, entry_count, primary, chats_7d, description };
};
const find = (n: unknown) => SOLUTIONS.find((x) => x[0] === n) ?? SOLUTIONS[0];

const INTENTS = [
  ['answer', 'Answer questions', 'Reply to common questions from your docs.', 'message-circle', 'Product questions', 'catchall', [], ''],
  ['orders', 'Take orders', 'Quote prices and take orders in chat.', 'shopping-cart', 'Sales desk', 'keywords', ['price', 'order', 'quote'], ''],
  ['support', 'Support', 'Handle returns, refunds and complaints.', 'life-buoy', 'Customer support', 'keywords', ['help', 'refund', 'return'], ''],
  ['bookings', 'Bookings', 'Book visits, demos or event places.', 'calendar', 'Launch RSVPs', 'keywords', ['book', 'rsvp'], 'launch-ad'],
  ['updates', 'Send updates', 'Notify customers about orders and deliveries.', 'bell', 'Order updates', 'none', [], ''],
  ['team', 'Team helpdesk', 'Answer staff questions on an allowlisted number.', 'users', 'Team FAQ', 'allowlist', [], ''],
  ['custom', 'Something else', 'Start blank and add your own rules.', 'sparkles', 'My solution', 'keywords', [], ''],
].map(([id, name, desc, icon, sample_name, entry, keywords, ref]) => ({
  id, name, desc, icon, sample_name, entry, keywords, ref, suggested_templates: id === 'updates' ? ['order_shipped', 'delivery_today'] : [], policy: ['Replies only inside the 24-hour window unless a template is used.'],
}));

const entries = (sol: string) => {
  const [name, , , , , runs_on, , primary] = find(sol);
  const base = { gateway: runs_on[0].gateway, target_type: primary.type, agent: primary.type === 'Agent' ? primary.name : null, flow: primary.type === 'Flow' ? primary.name : null, scope_override: null, allow_first_message: true, ceiling: 1000, ceiling_source: 'meta_tier' as const };
  const rows: [string, string[], number | null][] = name === 'acme-sales-desk'
    ? [['Keyword', ['price', 'quote', 'order'], 500], ['Ad or link tag', ['dec-promo'], 200], ['Catch-all', [], null]]
    : name === 'acme-support' ? [['Keyword', ['refund', 'return', 'damaged'], 300], ['Catch-all', [], null]]
      : name === 'launch-rsvp' ? [['Ad or link tag', ['launch-ad'], 150]] : [['Keyword', ['faq'], null]];
  return rows.map(([match_type, match_values, cap], i) => ({ ...base, name: `EP-${name}-${i + 1}`, priority: i + 1, match_type, match_values, cap_per_day: cap }));
};

export const solutions: Record<string, Fn> = {
  [`${S}.read_models.list_solutions`]: (p, s) => (s === 'empty' ? [] : SOLUTIONS.map(summary).filter((x) => !p.purpose || x.purpose === p.purpose)),
  [`${S}.read_models.get_intents`]: () => INTENTS,
  [`${S}.read_models.get_solution_overview`]: (p) => {
    const x = find(p.name);
    const sm = summary(x);
    const live = sm.status === 'Live';
    return { ...sm,
      health: { state: live ? (sm.test_mode ? 'warn' : 'ok') : 'warn', gateway: sm.runs_on[0].gateway, quality: 'High', blame: null },
      reach: { contacts_7d: Math.round(sm.chats_7d * 0.7), new_7d: Math.round(sm.chats_7d * 0.2) },
      activity: live ? [
        { ts: ago(3), kind: 'chat', text: 'Khalid Al Suwaidi asked for a price on 40 laptops. Routed by keyword "price".' },
        { ts: ago(18), kind: 'order', text: 'Sales Assistant created order SO-2026-11880 for Al Noor Trading.' },
        { ts: ago(64), kind: 'chat', text: 'New contact from the dec-promo ad link.' },
        { ts: ago(240), kind: 'config', text: 'Maya Rahman raised the daily cap on "price" to 500.' },
      ] : [{ ts: ago(2880), kind: 'config', text: 'Paused by Maya Rahman.' }],
      cost: { sends_24h: live ? 184 : 0, cap_share: live ? 37 : 0, ceiling: 1000 },
      limits: { per_day: 500, scope: null },
    };
  },
  [`${S}.read_models.list_entry_points`]: (p) => entries(String(p.solution)),
  [`${S}.read_models.get_number_summary`]: (p) => {
    const sols = SOLUTIONS.filter((x) => x[5][0].gateway === p.gateway);
    const ro = (sols[0] ?? SOLUTIONS[0])[5][0];
    return { ...ro, solutions: sols.map((x) => ({ name: x[0], title: x[1], status: x[3], usage_pct: x[3] === 'Live' ? 37 : 0, sends_24h: x[3] === 'Live' ? 184 : 0 })),
      routing_order: sols.flatMap((x) => entries(x[0]).map((e) => ({ kind: e.match_type, label: (e.match_values as string[]).join(', ') || 'Everything else', solution: x[0] }))).map((r, i) => ({ rank: i + 1, ...r })),
      quality: { rating: 'High', source: 'meta' }, blame: null };
  },
  [`${S}.read_models.list_solution_conversations`]: (p, s) => (s === 'empty' ? [] : [
    ['Khalid Al Suwaidi', 'What is your best price for 40 Dell Latitude 7450?', 3], ['Sara Thompson', 'Can you deliver to the Marina hotel on Sunday?', 22],
    ['+971 50 555 0188', 'price list please', 75], ['Arjun Mehta', 'I want to order 25 Meraki access points', 190],
  ].map(([contact, preview, m]) => ({ contact, preview, solution: p.solution || 'acme-sales-desk', gateway: 'Al Noor Sales', ts: ago(m as number) }))),
  [`${S}.read_models.simulate_route`]: () => ({
    solution: 'acme-sales-desk', target_type: 'Agent', agent: 'Sales Assistant', flow: null, binding: 'EP-acme-sales-desk-1', reason: 'keyword', pin: null,
    trace: [{ k: 'info', t: 'No pin for this contact.' }, { k: 'skip', t: 'Ad tag: none in message.' }, { k: 'win', t: 'Keyword "price" matched Sales desk.' }],
    reply_text: null,
  }),
  [`${S}.crud.create_solution`]: (p) => ({ ...summary(SOLUTIONS[0]), name: 'new-solution', title: (JSON.parse(String(p.payload ?? '{}')) as Row).title ?? 'New solution', test_mode: true }),
  [`${S}.crud.update_solution`]: (p) => summary(find(p.name)),
  [`${S}.crud.pause_solution`]: (p) => ({ ...summary(find(p.name)), status: 'Paused' }),
  [`${S}.crud.resume_solution`]: (p) => ({ ...summary(find(p.name)), status: 'Live' }),
  [`${S}.crud.go_live`]: (p) => ({ ...summary(find(p.name)), test_mode: false }),
  [`${S}.crud.save_entry_point`]: (p) => JSON.parse(String(p.entry ?? '{}')),
  [`${S}.crud.delete_entry_point`]: () => ({ success: true }),
};
