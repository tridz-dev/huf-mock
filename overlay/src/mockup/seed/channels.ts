/**
 * Seed rows for the channels area: Gateways, channel credentials (Integration Settings), the service catalogue
 * (Integration Service), WhatsApp orders and flow responses. Methods for the /channels screens live in
 * methods/channels.ts and read these rows. Fictional UAE businesses; every phone number is +971 50 000 xxxx.
 */
import { ago } from '../synth';

type Row = Record<string, unknown>;

const cred = (keys: string[]) => keys.map((key) => ({ key, value: '••••••••', is_mandatory: 1 }));

/** Integration Service: names match the built-ins registered by huf/install.py. */
const SERVICES: [string, string, 'Gateway' | 'Integration', string, string[]][] = [
  ['whatsapp', 'Communication', 'Gateway', 'WhatsApp Business messaging via the Meta Cloud API', ['access_token', 'phone_number_id', 'app_secret', 'verify_token']],
  ['telegram', 'Communication', 'Gateway', 'Telegram bot for messaging', ['bot_token', 'webhook_secret']],
  ['slack', 'Communication', 'Gateway', 'Slack messaging and channel management', ['bot_token', 'signing_secret']],
  ['microsoft_teams', 'Communication', 'Gateway', 'Microsoft Teams bot for messaging', ['app_id', 'app_password', 'tenant_id']],
  ['email', 'Communication', 'Gateway', 'Inbound/outbound email messaging', ['email_account']],
  ['messenger', 'Communication', 'Gateway', 'Facebook Messenger for Page messaging', ['page_access_token', 'app_secret', 'verify_token']],
  ['instagram', 'Communication', 'Gateway', 'Instagram Direct messaging via the Meta Graph API', ['access_token', 'app_secret', 'verify_token']],
  ['google_chat', 'Communication', 'Gateway', 'Google Chat space messaging via Bearer-JWT verified HTTP endpoint', ['project_number']],
  ['sms', 'Communication', 'Gateway', 'SMS via Twilio (two-way, signed inbound), Twilio send-only or Frappe SMS Settings', ['account_sid', 'auth_token', 'from_number']],
  ['github', 'Developer', 'Integration', 'GitHub API for repository and issue management', ['access_token']],
  ['gmail', 'Google', 'Integration', 'Gmail email management', ['client_id', 'client_secret', 'refresh_token']],
  ['google_calendar', 'Google', 'Integration', 'Google Calendar event management', ['client_id', 'client_secret', 'refresh_token']],
  ['google_drive', 'Google', 'Integration', 'Google Drive file management', ['client_id', 'client_secret', 'refresh_token']],
  ['google_sheets', 'Google', 'Integration', 'Google Sheets management', ['client_id', 'client_secret', 'refresh_token']],
  ['google_maps', 'Google', 'Integration', 'Google Maps directions and geocoding', ['api_key']],
  ['serpapi', 'Google', 'Integration', 'SerpApi search data: hotels, reviews (Google Maps, TripAdvisor, Yelp), and YouTube', ['api_key']],
];

/** [name, service, label, account label, test status, active, minutes since use, last error] */
const SETTINGS: [string, string, string, string, string, 0 | 1, number, string?][] = [
  ['INT-1001', 'whatsapp', 'Al Noor Trading WhatsApp', '+971 50 000 1001 · Al Noor Trading', 'Connected', 1, 3],
  ['INT-1002', 'whatsapp', 'Desert Bloom Florists WhatsApp', '+971 50 000 2002 · Desert Bloom Florists', 'Connected', 1, 18],
  ['INT-1003', 'whatsapp', 'Gulf Freight Ops WhatsApp', '+971 50 000 3003 · Gulf Freight', 'Not connected', 1, 2900, 'Access token expired. Generate a new token in Meta Business settings.'],
  ['INT-1004', 'telegram', 'Al Noor Telegram bot', '@alnoor_helper_bot', 'Connected', 1, 40],
  ['INT-1005', 'slack', 'Ops Slack', 'Al Noor Trading workspace', 'Connected', 1, 12],
  ['INT-1006', 'microsoft_teams', 'People team Teams', 'alnoor.example tenant', 'Connected', 0, 8000],
  ['INT-1007', 'email', 'Support mailbox', 'support@alnoor.example', 'Connected', 1, 95],
  ['INT-1008', 'google_drive', 'Shared drive', 'ops@alnoor.example', 'Connected', 1, 300],
  ['INT-1009', 'google_sheets', 'Finance sheets', 'finance@alnoor.example', 'Connected', 1, 720],
  ['INT-1010', 'github', 'Engineering GitHub', 'alnoor-tech', 'Rejected', 1, 6000, 'Bad credentials (401).'],
  ['INT-1011', 'google_calendar', 'Sales calendar', 'sales@alnoor.example', 'Connected', 1, 60],
];

const SVC_CRED = Object.fromEntries(SERVICES.map((s) => [s[0], s[4]]));

/**
 * Gateway rows. WhatsApp gateways carry phone/WABA ids; `connection_state` drives the card dot on /gateways.
 * [name, provider, credential, enabled, target type, agent, flow, direct policy, state, minutes since last event, last error, description]
 */
const GATEWAYS: [string, string, string, 0 | 1, '' | 'Agent' | 'Flow', string, string, string, string, number, string, string][] = [
  ['Al Noor Sales', 'WhatsApp', 'INT-1001', 1, 'Agent', 'Sales Assistant', '', 'Open', 'Connected', 2, '', 'Customers ask for prices and quotations on WhatsApp.'],
  ['Desert Bloom Orders', 'WhatsApp', 'INT-1002', 1, 'Flow', '', 'FLOW-101', 'Allow list', 'Connected', 16, '', 'Flower orders, delivery slots and payment links.'],
  ['Gulf Freight Ops', 'WhatsApp', 'INT-1003', 1, 'Agent', 'Support Triage', '', 'Pairing', 'Degraded', 2900, 'Access token expired (Meta error 190).', 'Drivers report delivery status.'],
  ['Al Noor Telegram', 'Telegram', 'INT-1004', 1, 'Agent', 'Lead Qualifier', '', 'Pairing', 'Connected', 38, '', 'Leads from the Telegram channel.'],
  ['Ops Slack', 'Slack', 'INT-1005', 1, 'Agent', 'Support Triage', '', 'Allow list', 'Connected', 11, '', 'Internal questions from the operations team.'],
  ['People Teams', 'Microsoft Teams', 'INT-1006', 0, 'Agent', 'HR Onboarding', '', 'Pairing', 'Disconnected', 8000, '', 'New hires ask HR questions in Teams.'],
  ['Support Inbox', 'Email', 'INT-1007', 1, 'Flow', '', 'FLOW-103', 'Open', 'Connected', 93, '', 'support@alnoor.example routed to ticket escalation.'],
];

const WA_IDS: Record<string, [string, string, string]> = {
  'Al Noor Sales': ['100000000001001', 'WA Account Al Noor', '200000000001001'],
  'Desert Bloom Orders': ['100000000002002', 'WA Account Desert Bloom', '200000000002002'],
  'Gulf Freight Ops': ['100000000003003', 'WA Account Gulf Freight', '200000000003003'],
};

/** [name, gateway, phone, total AED, status, payment status, minutes ago, conversation] */
const ORDERS: [string, string, string, number, string, string, number, string][] = [
  ['WAO-0041', 'Desert Bloom Orders', '+971500002111', 485, 'Confirmed', 'Paid', 25, 'WCONV-2001'],
  ['WAO-0040', 'Desert Bloom Orders', '+971500002114', 1250, 'Pending', 'Link sent', 70, 'WCONV-2004'],
  ['WAO-0039', 'Desert Bloom Orders', '+971500002118', 320, 'Delivered', 'Paid', 1500, 'WCONV-2006'],
  ['WAO-0038', 'Al Noor Sales', '+971500001104', 166000, 'Pending', 'Unpaid', 200, 'WCONV-1004'],
];

const seed: Record<string, Row[]> = {
  'Integration Service': SERVICES.map(([n, category, surface, description, keys], i) => ({
    name: n, service_name: n, category, surface, description, is_builtin: 1, documentation_url: '',
    required_credentials: JSON.stringify(keys.map((key) => ({ key, label: key.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()), required: true, secret: /token|secret|password|key/.test(key) }))),
    modified: ago(40000 + i * 10),
  })),
  'Integration Settings': SETTINGS.map(([name, service, display_label, account_label, last_test_status, is_active, m, last_error], i) => ({
    name, service, display_label, account_label, last_test_status, is_active, is_default: i < 2 || service !== 'whatsapp' ? 1 : 0,
    last_used: ago(m), last_test_at: ago(m + 60), last_test_message: last_error || 'Connected', last_error: last_error || '',
    credentials: cred(SVC_CRED[service] || ['api_key']), recipients: [], modified: ago(m + 5),
    ...(service === 'telegram' ? { telegram_agent: 'Lead Qualifier', telegram_auto_setup_webhook: 1, telegram_webhook_url: 'https://alnoor.example/api/method/huf.ai.gateway.telegram', telegram_webhook_status: 'Active', telegram_last_webhook_setup: ago(9000) } : {}),
  })),
  Gateway: GATEWAYS.map(([name, provider, integration_settings, is_enabled, default_target_type, default_agent, default_flow, direct_policy, connection_state, m, last_error, description], i) => {
    const wa = WA_IDS[name];
    return {
      name, gateway_name: name, provider, is_enabled, integration_settings, execution_user: 'maya@acme.example',
      direct_policy, room_policy: 'Disabled', room_sender_policy: 'Allow list', mention_required: 1, pairing_ttl_minutes: 60,
      description, default_target_type, default_agent, default_flow, pre_filter_mode: 'Off',
      last_event_at: ago(m), last_error, connection_state, connection_reason: last_error,
      unmapped_policy: 'Use service user', private_reply_policy: 'Reply where asked', show_feedback_buttons: 1,
      pairing_reply_enabled: 1, pairing_pending_limit: 20, pairing_reply_daily_limit: 3,
      ...(wa ? {
        phone_number_id: wa[0], whatsapp_account: wa[1], whatsapp_business_account_id: wa[2],
        inbound_sender_limit: 30, inbound_detail_retention_days: 90, opt_out_keywords: 'STOP, UNSUBSCRIBE, ايقاف', opt_in_keywords: 'START',
        opt_out_reply_text: 'You will not get more messages from us. Reply START to join again.',
        fallback_template: 'order_update', fallback_template_language: 'en', preview_url: 'Default (off)', voice_reply_mode: 'Off',
        typing_indicator: 1, retry_max_attempts: 3, agent_allow_proactive: 1, agent_allow_template_management: 1, agent_auto_submit_templates: 0,
        agent_recipient_scope: 'Current contact', agent_send_cap_per_run: 5, agent_send_cap_per_day: 200, calling_enabled: 0, pin_ttl_hours: 24, keyword_beats_pin: 1,
        catalog_id: name === 'Desert Bloom Orders' ? '600000000000077' : '', payment_provider: name === 'Desert Bloom Orders' ? 'stripe' : 'none',
        order_confirmed_template: 'order_confirmed', cart_recovery_hours: name === 'Desert Bloom Orders' ? 4 : 0, lms_reminder_template: '',
      } : {}),
      creation: ago(60 * 24 * (40 - i)), modified: ago(m + 30), owner: 'maya@acme.example',
    };
  }),
  'WhatsApp Order': ORDERS.map(([name, gateway, contact_handle, total, status, payment_status, m, conversation]) => ({
    name, gateway, contact_handle, total, currency: 'AED', status, payment_status, creation: ago(m), conversation,
    payment_link: payment_status === 'Unpaid' ? '' : `https://pay.desertbloom.example/l/${name.toLowerCase()}`,
    customer_note: 'Please deliver before 6 pm.',
    items: [{ retailer_id: 'BQ-ROSE-24', item_name: 'Red roses, 24 stems', qty: 1, price: total, currency: 'AED' }],
  })),
  'WhatsApp Flow Response': [
    { name: 'WFR-0012', gateway: 'Desert Bloom Orders', flow: 'Delivery slot picker', conversation: 'WCONV-2001', received_at: ago(26), flow_token: 'ft-2001' },
    { name: 'WFR-0011', gateway: 'Desert Bloom Orders', flow: 'Delivery slot picker', conversation: 'WCONV-2004', received_at: ago(72), flow_token: 'ft-2004' },
  ],
};

export default seed;
