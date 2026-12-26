/**
 * Seed rows for the data tables, apps, artifacts and solutions area. See mockup/guide/dataapps.md.
 * - Huf Data Table: the table registry. Each table's records live in its own DocType `HF <table_name>`.
 * - HF <table>: records of each data table (read by the records grid and the record view).
 * - Agent Context Artifact: the /artifacts list (context artifacts agents produced).
 * Schemas (fields), apps, HTML artifacts and solutions are in methods/dataapps.ts (they come from whitelisted methods).
 */
import { ago } from '../synth';

type Row = Record<string, unknown>;
const ME = 'maya@acme.example';

/** [registry name, table label, group, icon, description, minutes since modified] */
export const TABLES: [string, string, string, string, string, number][] = [
  ['customer_orders', 'Customer Orders', 'Sales', 'shopping-cart', 'Orders taken by the sales team and the Sales Assistant.', 12],
  ['return_requests', 'Return Requests', 'Support', 'rotate-ccw', 'Returns and refunds Support Triage logs from tickets.', 45],
  ['supplier_contacts', 'Supplier Contacts', 'Procurement', 'truck', 'Who to call at each supplier, with lead times.', 300],
  ['event_registrations', 'Event Registrations', 'Marketing', 'calendar', 'Sign-ups for the Dubai product launch on 14 Feb.', 900],
  ['site_inspections', 'Site Inspections', 'Operations', 'clipboard-check', 'Warehouse safety checks recorded by the field team.', 2600],
];

const customers = ['Al Noor Trading', 'Desert Rose Hotels', 'Bright Schools', 'Gulf Logistics', 'Falcon Builders', 'Nour Cafe', 'Oasis Clinics', 'Marina Retail'];
const items = ['Dell Latitude 7450', 'HP LaserJet Pro 4003', 'Logitech MX Keys', 'Cisco Meraki MR46', 'Samsung 27" Monitor', 'APC Smart-UPS 1500'];
const orderStatus = ['Delivered', 'Shipped', 'Confirmed', 'Draft', 'Delivered', 'Confirmed'];

const base = (doctype: string, i: number, m: number): Row => ({
  doctype, owner: i % 3 ? ME : 'sales.assistant@acme.example', creation: ago(m + 60), modified: ago(m), docstatus: 0,
});

const orders: Row[] = Array.from({ length: 24 }, (_, i) => ({
  ...base('HF Customer Orders', i, i * 190 + 15),
  name: `ROW-${1001 + i}`,
  order_no: `SO-2026-${11880 - i}`,
  customer: customers[i % customers.length],
  item: items[(i * 5) % items.length],
  quantity: [40, 12, 6, 25, 3, 18, 60, 8][i % 8],
  amount: [168440, 15480, 2150, 48900, 3870, 21600, 92400, 9960][i % 8] + i * 35,
  order_date: new Date(Date.now() - (i * 2 + 1) * 86400000).toISOString().slice(0, 10),
  status: orderStatus[i % orderStatus.length],
  paid: i % 4 === 3 ? 0 : 1,
  priority: [3, 4, 2, 5, 3, 1][i % 6],
  notes: i === 0 ? 'Includes 3-year ProSupport warranty. Quote SAL-QTN-2026-00418.' : i % 5 === 0 ? 'Deliver to Jebel Ali warehouse, gate 4.' : '',
}));

const returns: Row[] = [
  ['ISS-2026-04821', 'Desert Rose Hotels', 'Samsung 27" Monitor', 'Damaged in transit', 'Approved', 1290, 4],
  ['ISS-2026-04810', 'Bright Schools', 'Logitech MX Keys', 'Wrong layout', 'Received', 359, 2],
  ['ISS-2026-04802', 'Marina Retail', 'APC Smart-UPS 1500', 'Dead on arrival', 'Refunded', 2890, 5],
  ['ISS-2026-04795', 'Oasis Clinics', 'HP LaserJet Pro 4003', 'Paper jam on every print', 'Inspecting', 1290, 3],
  ['ISS-2026-04788', 'Al Noor Trading', 'Dell Latitude 7450', 'Changed mind', 'Rejected', 4150, 1],
  ['ISS-2026-04776', 'Gulf Logistics', 'Cisco Meraki MR46', 'Duplicate order', 'Refunded', 3120, 2],
  ['ISS-2026-04761', 'Nour Cafe', 'Samsung 27" Monitor', 'Dead pixels', 'Approved', 1290, 4],
].map(([ticket, customer, item, reason, status, refund, sev], i) => ({
  ...base('HF Return Requests', i, i * 240 + 40), name: `RET-${3001 + i}`, ticket, customer, item, reason, status, refund_amount: refund, severity: sev,
  requested_on: new Date(Date.now() - (i * 3 + 1) * 86400000).toISOString().slice(0, 10),
}));

const suppliers: Row[] = [
  ['Emirates Tech Distribution', 'Rashid Al Mansoori', 'rashid@emiratestech.example', '+971 4 555 0141', 'Laptops', 5],
  ['Gulf Office Supplies', 'Anita Kurian', 'anita@gulfoffice.example', '+971 4 555 0177', 'Printers', 3],
  ['Arabian Networks LLC', 'Omar Haddad', 'omar@arabiannet.example', '+971 2 555 0123', 'Networking', 10],
  ['PowerSafe Trading', 'Leila Nasser', 'leila@powersafe.example', '+971 6 555 0190', 'UPS and power', 7],
  ['Display World FZE', 'Victor Mendes', 'victor@displayworld.example', '+971 4 555 0108', 'Monitors', 4],
  ['KeyStone Peripherals', 'Huda Saeed', 'huda@keystone.example', '+971 4 555 0165', 'Accessories', 2],
].map(([supplier, contact, email, phone, category, lead], i) => ({
  ...base('HF Supplier Contacts', i, i * 500 + 300), name: `SUP-${101 + i}`, supplier, contact_name: contact, email, phone, category, lead_time_days: lead, preferred: i < 3 ? 1 : 0,
}));

const events: Row[] = [
  ['Khalid Al Suwaidi', 'Al Noor Trading', 'khalid@alnoor.example', 'VIP', 'Confirmed'],
  ['Sara Thompson', 'Desert Rose Hotels', 'sara@desertrose.example', 'Standard', 'Confirmed'],
  ['Arjun Mehta', 'Gulf Logistics', 'arjun@gulflogistics.example', 'Standard', 'Waitlist'],
  ['Fatima Zahra', 'Oasis Clinics', 'fatima@oasis.example', 'VIP', 'Confirmed'],
  ['Daniel Brooks', 'Falcon Builders', 'daniel@falcon.example', 'Standard', 'Cancelled'],
  ['Mei Lin', 'Marina Retail', 'mei@marina.example', 'Press', 'Confirmed'],
  ['Youssef Karim', 'Bright Schools', 'youssef@bright.example', 'Standard', 'Confirmed'],
  ['Priya Nair', 'Nour Cafe', 'priya@nourcafe.example', 'Standard', 'Checked in'],
].map(([attendee, company, email, ticket, status], i) => ({
  ...base('HF Event Registrations', i, i * 700 + 900), name: `REG-${501 + i}`, attendee, company, email, ticket_type: ticket, status, dietary: i % 3 === 0 ? 'Vegetarian' : '',
}));

const inspections: Row[] = [
  ['Jebel Ali WH-1', 'Fire exits', 'Pass', 5], ['Jebel Ali WH-1', 'Racking load signs', 'Pass', 4], ['Al Quoz WH-2', 'Forklift log', 'Fail', 2],
  ['Al Quoz WH-2', 'First aid kit', 'Pass', 5], ['Sharjah Depot', 'Spill kit', 'Needs follow-up', 3],
].map(([site, check, result, score], i) => ({
  ...base('HF Site Inspections', i, i * 1300 + 2600), name: `INSP-${71 + i}`, site, check_item: check, result, score, inspector: ['Ali Raza', 'Grace Okafor'][i % 2],
  inspected_on: new Date(Date.now() - (i * 4 + 2) * 86400000).toISOString().slice(0, 10),
}));

export const RECORDS: Record<string, Row[]> = {
  'HF Customer Orders': orders,
  'HF Return Requests': returns,
  'HF Supplier Contacts': suppliers,
  'HF Event Registrations': events,
  'HF Site Inspections': inspections,
};

const registry: Row[] = TABLES.map(([name, label, group, icon, description, m], i) => ({
  name, table_name: label, doctype_name: `HF ${label}`, description, icon, table_group: group, is_active: 1,
  autoname_method: 'Hash', title_field_name: '', field_count: [9, 8, 7, 6, 6][i], record_count: RECORDS[`HF ${label}`].length,
  owner: ME, creation: ago(m + 60 * 24 * 30), modified: ago(m),
}));

/** [conversation, agent_run, type, visibility, policy, summary, payload, reference doctype, reference name, tokens, minutes] */
const CTX: [string, string, string, string, string, string, Row | string, string, string, number, number][] = [
  ['CONV-1001', 'RUN-5001', 'JSON', 'model_visible', 'Pinned', 'Gold price list rates for 40 x Dell Latitude 7450 (Al Noor Trading)',
    { customer: 'Al Noor Trading', price_list: 'Gold', item_code: 'DELL-LAT-7450', qty: 40, rate: 4150, currency: 'AED', discount_pct: 6, stock: { 'Dubai WH': 52 } }, 'Quotation', 'SAL-QTN-2026-00418', 380, 8],
  ['CONV-1003', 'RUN-5002', 'JSON', 'user_visible', 'Summarize', 'Ticket ISS-2026-04821 classification and suggested reply',
    { priority: 'High', category: 'Returns', sentiment: 'frustrated', order: 'SO-11872', suggested_reply: 'Sorry about the damaged monitor. A replacement ships today and a courier will collect the old one.' }, 'Issue', 'ISS-2026-04821', 210, 11],
  ['CONV-1002', 'RUN-5004', 'Text', 'model_visible', 'Rolling', 'Bank lines that did not match an open invoice (Emirates NBD, 24 Dec)',
    'Unmatched lines:\n1. 24-12 AED 12,500.00 ref "INV 3318 PART" (partial payment, Bright Schools)\n2. 24-12 AED 7,800.00 ref "ALNOOR ADV" (advance, no open invoice)\n3. 24-12 AED 1,045.50 ref "TRF 99812" (unknown sender)', 'Bank Transaction', 'ACC-BTN-2026-01144', 150, 23],
  ['CONV-1004', 'RUN-5005', 'File', 'user_visible', 'Reference only', 'Uploaded supplier price sheet (Gulf Office Supplies, Q1 2026)', '', 'Supplier', 'Gulf Office Supplies', 1200, 37],
  ['CONV-1006', 'RUN-5007', 'JSON', 'audit_only', 'Keep for audit', 'Weekly digest figures used for the leadership summary',
    { week: '2026-W52', sales_aed: 1240000, sales_wow_pct: 8, cash_collected_aed: 870000, open_tickets: 14, overdue_tickets: 2 }, 'Report', 'Weekly Digest', 95, 75],
  ['CONV-1005', 'RUN-5009', 'Text', 'ui_only', 'Summarize', 'First-week checklist generated for Daniel Brooks',
    '- Sign the IT acceptable use policy\n- Finish the security awareness course\n- Add payroll and bank details\n- Meet your buddy, Priya Nair', 'Employee', 'HR-EMP-00412', 60, 130],
  ['CONV-1001', 'RUN-5011', 'JSON', 'developer_only', 'Expire after 7 days', 'Customers with no orders in 90 days (raw query result)',
    { count: 17, top: [{ customer: 'Al Noor Trading', days: 94 }, { customer: 'Desert Rose Hotels', days: 101 }] }, 'Customer', 'Al Noor Trading', 140, 260],
];

const artifacts: Row[] = CTX.map(([conversation, agent_run, artifact_type, visibility, context_policy, summary, payload, reference_doctype, reference_name, token_estimate, m], i) => ({
  name: `ART-${1001 + i}`, conversation, agent_run, artifact_type, visibility, context_policy, summary,
  payload_json: artifact_type === 'File' ? '' : typeof payload === 'string' ? JSON.stringify({ text: payload }, null, 2) : JSON.stringify(payload, null, 2),
  payload_file: artifact_type === 'File' ? '/private/files/gulf-office-q1-2026.pdf' : '',
  reference_doctype, reference_name, token_estimate, expires_on: context_policy.startsWith('Expire') ? new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10) : '',
  owner: ME, creation: ago(m), modified: ago(m),
}));

export default {
  'Huf Data Table': registry,
  'Agent Context Artifact': artifacts,
  ...RECORDS,
} as Record<string, Row[]>;
