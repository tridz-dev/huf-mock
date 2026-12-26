/**
 * Knowledge, memory and playground seed: a Dubai trading company (Acme Trading LLC).
 * Knowledge Input rows carry `count: 1` so the app's grouped COUNT queries (status per source) fold correctly.
 * Guide: frontend/mockup/guide/knowledge.md
 */
import { ago } from '../synth';

const ME = 'maya@acme.example';
type Row = Record<string, unknown>;

const source = (i: number, name: string, extra: Row): Row => ({
  name, source_name: name, owner: ME, modified_by: ME, creation: ago(60 * 24 * (40 - i * 3)), modified: ago(i * 140 + 25),
  docstatus: 0, idx: 0, doctype: 'Knowledge Source', scope: 'Site', storage_mode: 'Frappe File', chunk_size: 512, chunk_overlap: 50,
  status: 'Ready', disabled: 0, last_indexed_at: ago(i * 140 + 30), error_message: null, ingestion_decision_mode: 'Off',
  ...extra,
});

export const SOURCES: Row[] = [
  source(0, 'Product catalogue 2026', {
    description: 'Datasheets and spec sheets for every item we stock: laptops, networking, CCTV and UPS.',
    knowledge_type: 'zvec', embedding_provider: 'OpenAI', embedding_model: 'text-embedding-3-small', vector_dimension: 1536,
    embedding_dimensions: 1536, chunk_size: 800, chunk_overlap: 100, index_size_bytes: 18_400_000, embedding_tokens: 1_284_000, embedding_cost: 0.026,
  }),
  source(1, 'Pricing policy', {
    description: 'Price lists, volume discounts and approval limits for quotations.',
    knowledge_type: 'sqlite_hybrid', embedding_provider: 'OpenAI', embedding_model: 'text-embedding-3-small', vector_dimension: 1536,
    embedding_dimensions: 1536, index_size_bytes: 2_100_000, embedding_tokens: 96_000, embedding_cost: 0.002,
  }),
  source(2, 'Support handbook', {
    description: 'Public help-centre pages: warranty, returns, RMA and delivery times.',
    knowledge_type: 'pgvector', status: 'Indexing', embedding_provider: 'OpenAI', embedding_model: 'text-embedding-3-large', vector_dimension: 3072,
    embedding_dimensions: 3072, pgvector_connection_mode: 'Site PostgreSQL', pgvector_table_name: 'huf_support_handbook',
    pgvector_distance_metric: 'cosine', pgvector_index_type: 'hnsw', index_size_bytes: 9_800_000, embedding_tokens: 410_000, embedding_cost: 0.053,
  }),
  source(3, 'HR policies', {
    description: 'Employee handbook, leave rules and visa process. Some older files are scanned.',
    knowledge_type: 'sqlite_vec', embedding_provider: 'Google', embedding_model: 'text-embedding-005', vector_dimension: 768,
    embedding_dimensions: 768, index_size_bytes: 3_400_000, embedding_tokens: 151_000, embedding_cost: 0.004,
  }),
  source(4, 'Customs and shipping', {
    description: 'Jebel Ali customs guides, HS codes and Incoterms we use, imported from the shared S3 bucket.',
    knowledge_type: 'chroma', chroma_mode: 'Server', chroma_host: 'chroma.internal.example', chroma_port: 8000, chroma_ssl: 1,
    embedding_provider: 'OpenAI', embedding_model: 'text-embedding-3-small', vector_dimension: 1536, embedding_dimensions: 1536,
    index_size_bytes: 6_200_000, embedding_tokens: 302_000, embedding_cost: 0.006,
  }),
  source(5, 'Sales FAQ', {
    description: 'Short answers the sales team wrote for common customer questions.',
    knowledge_type: 'sqlite_fts', index_size_bytes: 240_000,
  }),
];

const FILES: Record<string, Array<[string, string, string?, string?]>> = {
  'Product catalogue 2026': [
    ['Dell Latitude 7450 datasheet.pdf', 'pdf'], ['Dell Latitude 5550 datasheet.pdf', 'pdf'], ['HP EliteBook 840 G11 specs.pdf', 'pdf'],
    ['Lenovo ThinkPad T14 Gen 5.pdf', 'pdf'], ['Cisco Catalyst 9200 switch guide.pdf', 'pdf'], ['Ubiquiti UniFi U7 Pro.pdf', 'pdf'],
    ['Hikvision 4MP dome camera.pdf', 'pdf'], ['APC Smart-UPS 3000VA.pdf', 'pdf'], ['Synology DS923+ NAS.pdf', 'pdf'],
    ['Microsoft 365 Business plans.docx', 'docx'], ['Logitech Rally Bar.pdf', 'pdf'], ['Item master export.csv', 'csv'],
    ['Fortinet FortiGate 60F.pdf', 'pdf'], ['Samsung 27in business monitors.pdf', 'pdf'],
  ],
  'Pricing policy': [
    ['Price list Gold 2026.xlsx', 'xlsx'], ['Price list Silver 2026.xlsx', 'xlsx'], ['Volume discount rules.pdf', 'pdf'],
    ['Quotation approval limits.docx', 'docx'], ['Government tender pricing.pdf', 'pdf'],
  ],
  'HR policies': [
    ['Employee handbook 2026.pdf', 'pdf'], ['Annual leave policy.pdf', 'pdf'], ['Visa and Emirates ID process.docx', 'docx'],
    ['Travel and expenses.pdf', 'pdf'], ['Code of conduct.pdf', 'pdf'],
    ['Medical insurance (scanned).pdf', 'pdf', 'Error', 'No text found in this PDF. It looks scanned: turn on OCR in source settings and retry.'],
    ['Gratuity calculation 2019.tif', 'tif', 'Error', 'Image files need an OCR model. None is set up for this site.'],
    ['Office access card form.pdf', 'pdf', 'Error', 'The file is password protected.'],
    ['Old handbook 2021.pdf', 'pdf', 'Skipped', 'Same content as Employee handbook 2026.pdf'],
  ],
  'Customs and shipping': [
    ['Jebel Ali free zone import guide.pdf', 'pdf'], ['HS codes for IT equipment.xlsx', 'xlsx'], ['Incoterms 2020 summary.pdf', 'pdf'],
    ['Certificate of origin checklist.docx', 'docx'], ['Dubai Customs duty exemptions.pdf', 'pdf'], ['Saudi SASO conformity.pdf', 'pdf'],
    ['Oman re-export procedure.pdf', 'pdf'],
  ],
};

const URLS = [
  ['Warranty terms', 'https://help.acme.example/warranty'], ['Returns and refunds', 'https://help.acme.example/returns'],
  ['RMA process', 'https://help.acme.example/rma'], ['Delivery times by emirate', 'https://help.acme.example/delivery'],
  ['On-site installation', 'https://help.acme.example/installation'], ['Payment methods', 'https://help.acme.example/payments'],
  ['Corporate accounts', 'https://help.acme.example/corporate'], ['Dead on arrival devices', 'https://help.acme.example/doa'],
  ['Extended ProSupport', 'https://help.acme.example/prosupport'], ['Trade-in programme', 'https://help.acme.example/trade-in'],
];

const TEXTS = [
  ['Do you deliver to Abu Dhabi the same day?', 'Yes, orders confirmed before 12:00 are delivered the same day in Dubai, Sharjah and Abu Dhabi city.'],
  ['Can customers pay in USD?', 'Corporate customers can be invoiced in USD or AED. Card payments are charged in AED.'],
  ['Is VAT included in quoted prices?', 'No. Quotations show prices before 5% UAE VAT; VAT is added as a separate line.'],
  ['How long is a quotation valid?', 'Quotations are valid for 14 days because hardware prices change with the USD rate.'],
];

const INGESTION: Record<string, string> = {
  'Product catalogue 2026': 'KING-0042', 'Pricing policy': 'KING-0039', 'Support handbook': 'KING-0051',
  'HR policies': 'KING-0047', 'Customs and shipping': 'KING-0044',
};

const inputs: Row[] = [];
let n = 0;
const push = (src: string, r: Row) => {
  n += 1;
  const status = (r.status as string) ?? 'Indexed';
  const chars = 4000 + ((n * 7919) % 38000);
  inputs.push({
    name: `KI-${String(3000 + n)}`, knowledge_source: src, ingestion: INGESTION[src] ?? null, owner: ME, modified_by: ME,
    creation: ago(n * 37 + 400), modified: ago(n * 23 + 60), docstatus: 0, idx: 0, doctype: 'Knowledge Input',
    status, chunks_created: status === 'Indexed' ? Math.max(3, Math.round(chars / 700)) : 0, character_count: status === 'Error' ? 0 : chars,
    processed_at: status === 'Indexed' || status === 'Error' ? ago(n * 23 + 55) : null, error_message: null, skip_reason: null,
    metadata_json: null, external_key: null, file: null, file_name: null, file_type: null, url: null, text: null, title: null,
    count: 1, ...r,
  });
};
for (const [src, list] of Object.entries(FILES)) {
  for (const [file, ext, status, msg] of list) {
    push(src, {
      input_type: 'File', file: `/private/files/${file.replace(/\s+/g, '-')}`, file_name: file, file_type: ext, title: file.replace(/\.\w+$/, ''),
      status: status ?? 'Indexed', error_message: status === 'Error' ? msg : null, skip_reason: status === 'Skipped' ? msg : null,
      external_key: src === 'Customs and shipping' ? `s3://acme-docs/customs/${file}` : null,
      metadata_json: src === 'Product catalogue 2026' ? JSON.stringify({ brand: file.split(' ')[0], category: /switch|UniFi|Forti/.test(file) ? 'Networking' : /camera/.test(file) ? 'CCTV' : 'Computing' }) : null,
    });
  }
}
URLS.forEach(([title, url], i) => push('Support handbook', { input_type: 'URL', url, title, status: i >= 7 ? (i === 7 ? 'Processing' : 'Pending') : 'Indexed' }));
TEXTS.forEach(([title, text]) => push('Sales FAQ', { input_type: 'Text', title, text, ingestion: null }));

export const INPUTS = inputs;

for (const s of SOURCES) {
  const mine = inputs.filter((r) => r.knowledge_source === s.name);
  s.total_inputs = mine.length;
  s.total_chunks = mine.reduce((a, r) => a + Number(r.chunks_created || 0), 0);
}

const memory = (i: number, title: string, record_type: string, scope_type: string, scope_key: string, summary_text: string, extra: Row = {}): Row => ({
  name: `MEM-${String(5001 + i)}`, title, record_type, scope_type, scope_key, visibility: scope_type === 'User' ? 'Private' : 'Shared',
  status: 'Active', summary_text, confidence: 0.95 - (i % 4) * 0.07, importance_score: 9 - (i % 4), tags: '',
  agent: 'Sales Assistant', conversation: `CONV-${1001 + (i % 6)}`, projection_status: 'Projected', modified: ago(i * 210 + 15),
  creation: ago(i * 210 + 20), owner: ME, ...extra,
});

export const MEMORIES: Row[] = [
  memory(0, 'Al Noor Trading is on the Gold price list', 'Fact', 'Workspace', 'Sales', 'Al Noor Trading buys on the Gold price list with a 6% volume discount above 25 units.', { tags: 'customer,pricing' }),
  memory(1, 'Maya prefers quotations in a table', 'Preference', 'User', ME, 'When drafting quotations for Maya, show items as a table with VAT on its own line.', { tags: 'format' }),
  memory(2, 'Khalid is the buyer at Al Noor', 'Fact', 'Workspace', 'Sales', 'Khalid Mansour (khalid@alnoor.example) approves IT purchases at Al Noor Trading.', { tags: 'contact' }),
  memory(3, 'Quotations above AED 250,000 need director approval', 'Rule', 'Site', 'acme', 'Any quotation over AED 250,000 must be approved by a sales director before it is sent.', { agent: 'Sales Assistant', tags: 'approval', knowledge_source: 'Pricing policy' }),
  memory(4, 'Gulf Freight pays by bank transfer only', 'Fact', 'Agent', 'Invoice Reconciler', 'Gulf Freight settles invoices by bank transfer, usually 45 days after the invoice date.', { agent: 'Invoice Reconciler', tags: 'payments' }),
  memory(5, 'Refunds go back to the original card', 'Procedure', 'Agent', 'Support Triage', 'Refunds are paid to the original payment method within 7 working days of the return being checked.', { agent: 'Support Triage', tags: 'refunds' }),
  memory(6, 'Omar wants Monday digest by 08:00', 'Preference', 'User', 'omar@acme.example', 'Omar reads the leadership digest on his phone; send it before 08:00 Dubai time on Mondays.', { agent: 'Weekly Digest', tags: 'schedule' }),
  memory(7, 'Dubai warehouse stock is checked first', 'Rule', 'Workspace', 'Sales', 'Quote from Dubai warehouse stock first; use Jebel Ali stock only when Dubai is short.', { tags: 'inventory' }),
  memory(9, 'Maya covers the Abu Dhabi accounts', 'Fact', 'User', ME, 'Maya owns the Abu Dhabi government and hospitality accounts; route their tenders to her.', { tags: 'accounts' }),
  memory(10, 'Reply in English, Arabic summary on request', 'Preference', 'User', ME, 'Write answers in English; add a short Arabic summary only when Maya asks for one.', { agent: 'Support Triage', tags: 'language' }),
  memory(11, 'Maya signs quotes as Sales Manager', 'Fact', 'User', ME, 'Quotation emails from Maya end with: Maya Rahman, Sales Manager, Acme Trading LLC.', { tags: 'email', record_type: 'Fact' }),
  memory(12, 'No calls before 10:00 on Sundays', 'Preference', 'User', ME, 'Do not book discovery calls for Maya before 10:00 on Sundays; she runs the weekly sales review.', { agent: 'Lead Qualifier', tags: 'calendar' }),
  memory(8, 'Daniel starts on 5 January', 'Fact', 'Conversation', 'CONV-1005', 'Daniel Okafor joins the finance team on 5 January; laptop and access card to be ready.', { agent: 'HR Onboarding', tags: 'onboarding', status: 'Active' }),
];

const policy = (i: number, policy_name: string, description: string, extra: Partial<Row>): Row => ({
  name: policy_name, policy_name, description, enabled: 1, agent: null, scope_type: 'Workspace', scope_key: 'Sales',
  capture_mode: 'Agent Suggested', learning_agent: null, approval_required: 1, default_status: 'Draft', allowed_record_types: 'Fact\nPreference\nRule',
  inject_mode: 'Relevant Only', max_records: 8, token_budget: 1200, allow_agent_write: 1, allow_user_scope_write: 1, allow_role_scope_write: 0,
  allow_agent_scope_write: 1, allow_site_scope_write: 0, auto_promote_to_knowledge: 0, knowledge_source: null, promotion_min_confidence: 0.8,
  promotion_min_importance: 0.7, ttl_days: 0, metadata_json: null, owner: ME, creation: ago(30000 - i * 2000), modified: ago(i * 400 + 90), doctype: 'Memory Policy',
  ...extra,
});

export const POLICIES: Row[] = [
  policy(0, 'Customer preferences', 'Remember buyer contacts, price lists and how each customer likes quotes.', {
    agent: 'Sales Assistant', auto_promote_to_knowledge: 1, knowledge_source: 'Sales FAQ', ttl_days: 365,
  }),
  policy(1, 'Default', 'Site-wide default: agents may suggest memories; a person approves them.', { scope_type: 'Site', scope_key: null, max_records: 5, token_budget: 800 }),
  policy(2, 'Support learnings', 'Learn fixes and refund rules from resolved tickets automatically.', {
    agent: 'Support Triage', scope_type: 'Agent', scope_key: 'Support Triage', capture_mode: 'Automatic', learning_agent: 'Support Triage',
    approval_required: 0, default_status: 'Active', allowed_record_types: 'Fact\nProcedure', inject_mode: 'Always', max_records: 10, token_budget: 1500,
  }),
  policy(3, 'Personal preferences', 'Each user\'s own formatting and schedule preferences.', {
    scope_type: 'User', scope_key: null, capture_mode: 'Manual', approval_required: 0, default_status: 'Active', inject_mode: 'Relevant Only',
    allowed_record_types: 'Preference', ttl_days: 180,
  }),
  policy(4, 'Finance month-end', 'Payment habits of key accounts, read only when asked.', {
    enabled: 0, agent: 'Invoice Reconciler', scope_type: 'Agent', scope_key: 'Invoice Reconciler', inject_mode: 'Tool Only', capture_mode: 'Manual',
  }),
];

const attach: Array<[string, string]> = [
  ['Sales Assistant', 'Product catalogue 2026'], ['Sales Assistant', 'Pricing policy'], ['Sales Assistant', 'Sales FAQ'],
  ['Lead Qualifier', 'Product catalogue 2026'], ['Support Triage', 'Support handbook'], ['Support Triage', 'Product catalogue 2026'],
  ['HR Onboarding', 'HR policies'], ['Invoice Reconciler', 'Customs and shipping'], ['Sales Assistant', 'Customs and shipping'],
];

export default {
  'Knowledge Source': SOURCES,
  'Knowledge Input': INPUTS,
  'Agent Knowledge': attach.map(([parent, knowledge_source], i) => ({
    name: `AK-${100 + i}`, parent, parenttype: 'Agent', parentfield: 'agent_knowledge', knowledge_source, count: 1,
    max_chunks: 5, min_score: 0.35, search_mode: 'hybrid', token_budget: 2000,
  })),
  'Memory Record': MEMORIES,
  'Memory Policy': POLICIES,
} as Record<string, Row[]>;
