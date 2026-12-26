/**
 * Flows lane: flow definitions (graph-IR `definition_json`), flow runs and their step story,
 * approvals, plus the small lookups the flow builder makes. Overrides core.ts flow cards.
 * Graph shape: src/services/flowApi.ts BackendFlowGraph. See mockup/guide/flows.md.
 */
import type { MethodFn, Row } from '../types';

type Fn = MethodFn;
type N = Record<string, unknown>;

const iso = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();
const FP = 'a3f1c9e2b7d4058f6e1a2c3b4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f70';

const contract = (reads: string[] = [], writes: string[] = []) => ({
  input_schema: { type: 'object' },
  output_schema: { type: 'object' },
  applies_when: [],
  permission_envelope: { read: reads.map((doctype) => ({ doctype })), write: writes.map((doctype) => ({ doctype })), http: 'none', code: 'none' },
  limits: { max_nodes: 200, max_rows: 10000, max_output_bytes: 1000000, max_parallel_calls: 4, max_foreach_iterations: 1000, max_external_calls: 200, max_writes: 100, max_wall_time_ms: 300000, fail_closed: true },
});

/** Top-down layout like the builder's own: `step` is the depth (y), `lane` the branch column (x; 1 = main line). */
const at = (step: number, lane: number) => ({ x: (lane - 1) * 290, y: step * 130 });

export interface MockFlow {
  flow_id: string; flow_name: string; description: string; category: string;
  status: 'Draft' | 'Active' | 'Archived'; version: number;
  nodes: N[]; entry: string | string[]; reads?: string[]; writes?: string[];
}

export const FLOWS: MockFlow[] = [
  {
    flow_id: 'FLOW-101', flow_name: 'Lead to Quotation', category: 'Sales', status: 'Active', version: 7,
    description: 'Qualifies every new lead, drafts a quotation and asks a sales manager before large discounts go out.',
    entry: ['trigger'], reads: ['Lead', 'Item'], writes: ['Quotation'],
    nodes: [
      { id: 'trigger', type: 'trigger.doc-event', _label: 'New lead', _position: at(0, 1), config: { doctype: 'Lead', event: 'after_insert' }, next: 'qualify' },
      { id: 'qualify', type: 'agent.run', _label: 'Qualify lead', _position: at(1, 1), config: { agent: 'Lead Qualifier', prompt: 'Score this lead from 0 to 100 and say why: {input.lead_name}, {input.company_name}, {input.notes}' }, next: 'is_hot' },
      { id: 'is_hot', type: 'condition', _label: 'Score 70 or more?', _position: at(2, 1), config: { expression: "steps['qualify']['score'] >= 70", on_true: 'pricing', on_false: 'nurture' } },
      { id: 'nurture', type: 'send.message', _label: 'Send nurture email', _position: at(3, 2), config: { gateway: 'Support Inbox', category: 'marketing', recipient: '{input.email_id}', text: 'Thanks for reaching out. Here is our product guide.' }, next: 'end_nurture' },
      { id: 'pricing', type: 'tool.call', _label: 'Look up price list', _position: at(3, 0), config: { tool_id: 'get_item_prices', input: { price_list: 'Standard Selling' }, retry: { attempts: 3, backoff: 'exponential', delay_seconds: 60 } }, next: 'draft' },
      { id: 'draft', type: 'agent.run', _label: 'Draft quotation', _position: at(4, 0), config: { agent: 'Sales Assistant', prompt: 'Draft a quotation for {input.company_name} using the price list. Keep discount under 15% unless justified.' }, next: 'big_discount' },
      { id: 'big_discount', type: 'condition', _label: 'Discount over 10%?', _position: at(5, 0), config: { expression: "steps['draft']['discount_pct'] > 10", on_true: 'approve', on_false: 'create_quote' } },
      { id: 'approve', type: 'human.approval', _label: 'Sales manager approval', _position: at(6, 0), config: { title: 'Approve quotation for {input.company_name}', message: 'The draft gives a discount above 10%. Approve or reject.', approver_type: 'role', approver_role: 'Sales Manager', timeout_ms: 86400000, approve_next: 'create_quote', reject_next: 'notify_rep', timeout_next: 'notify_rep', details: [{ label: 'Customer', value: '{input.company_name}' }, { label: 'Discount', value: "{steps['draft']['discount_pct']}%" }] } },
      { id: 'create_quote', type: 'doc.create', _label: 'Create quotation', _position: at(7, 1), config: { doctype: 'Quotation', values: { party_name: '{input.name}', quotation_to: 'Lead' } }, next: 'end_sent' },
      { id: 'notify_rep', type: 'send.message', _label: 'Tell the sales rep', _position: at(7, 2), config: { gateway: 'Ops Slack', category: 'service', recipient: '#sales', text: 'Quotation for {input.company_name} was not approved.' }, next: 'end_rejected' },
      { id: 'end_sent', type: 'output', _label: 'Quotation sent', _position: at(8, 1), config: { value: null, outcome: { label: 'Quotation created', tone: 'good' } } },
      { id: 'end_rejected', type: 'output', _label: 'Not approved', _position: at(8, 2), config: { value: null, outcome: { label: 'Not approved', tone: 'bad' } } },
      { id: 'end_nurture', type: 'output', _label: 'Nurturing', _position: at(4, 2), config: { value: null, outcome: { label: 'Nurturing', tone: 'neutral' } } },
    ],
  },
  {
    flow_id: 'FLOW-102', flow_name: 'Invoice Approval', category: 'Finance', status: 'Active', version: 4,
    description: 'Checks each submitted purchase invoice against its PO and routes exceptions to finance.',
    entry: ['trigger'], reads: ['Purchase Invoice', 'Purchase Order'], writes: ['Purchase Invoice'],
    nodes: [
      { id: 'trigger', type: 'trigger.doc-event', _label: 'Invoice submitted', _position: at(0, 1), config: { doctype: 'Purchase Invoice', event: 'on_submit' }, next: 'fetch_po' },
      { id: 'fetch_po', type: 'doc.get', _label: 'Fetch purchase order', _position: at(1, 1), config: { doctype: 'Purchase Order', name: '{input.purchase_order}' }, next: 'match' },
      { id: 'match', type: 'agent.run', _label: 'Three-way match', _position: at(2, 1), config: { agent: 'Invoice Reconciler', prompt: 'Compare invoice {input.name} with its PO and receipt. List any price or quantity mismatch.' }, next: 'route' },
      { id: 'route', type: 'router.llm', _label: 'Route by risk', _position: at(3, 1), config: { prompt: 'Pick the path for this invoice from the match result.', options: [{ label: 'Clean match', node_id: 'auto_ok' }, { label: 'Small variance', node_id: 'approve' }, { label: 'Suspected duplicate', node_id: 'hold' }], default: 'approve' } },
      { id: 'auto_ok', type: 'doc.update', _label: 'Mark ready to pay', _position: at(4, 0), config: { doctype: 'Purchase Invoice', name: '{input.name}', values: { status: 'Ready to Pay' } }, next: 'end_ok' },
      { id: 'approve', type: 'human.approval', _label: 'Finance approval', _position: at(4, 1), config: { title: 'Invoice {input.name} needs a look', message: 'Variance found against the PO. Approve to pay, reject to return to supplier.', approver_type: 'role', approver_role: 'Accounts Manager', approve_next: 'auto_ok', reject_next: 'hold' } },
      { id: 'hold', type: 'send.message', _label: 'Notify accounts payable', _position: at(4, 2), config: { gateway: 'Support Inbox', category: 'service', recipient: 'ap@acme.example', text: 'Invoice {input.name} is on hold.' }, next: 'end_hold' },
      { id: 'end_ok', type: 'output', _label: 'Ready to pay', _position: at(5, 0), config: { value: null, outcome: { label: 'Ready to pay', tone: 'good' } } },
      { id: 'end_hold', type: 'output', _label: 'On hold', _position: at(5, 2), config: { value: null, outcome: { label: 'On hold', tone: 'bad' } } },
    ],
  },
  {
    flow_id: 'FLOW-103', flow_name: 'Ticket Escalation', category: 'Support', status: 'Active', version: 3,
    description: 'Answers WhatsApp support messages and escalates angry or urgent customers to a human.',
    entry: ['trigger'], reads: ['HD Ticket'], writes: ['HD Ticket'],
    nodes: [
      { id: 'trigger', type: 'trigger.whatsapp', _label: 'WhatsApp message', _position: at(0, 1), config: { gateway: 'Al Noor Sales', entry_policy: 'new_conversation' }, next: 'triage' },
      { id: 'triage', type: 'agent.run', _label: 'Triage message', _position: at(1, 1), config: { agent: 'Support Triage', prompt: 'Classify urgency and sentiment of: {input.text}' }, next: 'urgent' },
      { id: 'urgent', type: 'condition', _label: 'Urgent or angry?', _position: at(2, 1), config: { expression: "steps['triage']['urgency'] == 'high'", on_true: 'ticket', on_false: 'answer' } },
      { id: 'answer', type: 'agent.run', _label: 'Answer from help center', _position: at(3, 2), config: { agent: 'Support Triage', prompt: 'Answer using the knowledge base.' }, next: 'end_answered' },
      { id: 'ticket', type: 'doc.create', _label: 'Open urgent ticket', _position: at(3, 0), config: { doctype: 'HD Ticket', values: { priority: 'Urgent' } }, next: 'page' },
      { id: 'page', type: 'send.message', _label: 'Page on-call agent', _position: at(4, 0), config: { gateway: 'Ops Slack', category: 'service', recipient: '#support-oncall', text: 'Urgent ticket from {input.from}' }, next: 'end_escalated' },
      { id: 'end_answered', type: 'output', _label: 'Answered', _position: at(4, 2), config: { value: null, outcome: { label: 'Answered', tone: 'good' } } },
      { id: 'end_escalated', type: 'output', _label: 'Escalated', _position: at(5, 0), config: { value: null, outcome: { label: 'Escalated', tone: 'neutral' } } },
    ],
  },
  {
    flow_id: 'FLOW-104', flow_name: 'New Hire Setup', category: 'HR', status: 'Draft', version: 1,
    description: 'Creates accounts and a welcome plan for each new employee.',
    entry: ['trigger'],
    nodes: [
      { id: 'trigger', type: 'trigger.unset', _label: 'Trigger', _position: at(0, 1), config: {}, next: 'plan' },
      { id: 'plan', type: 'agent.run', _label: 'Write onboarding plan', _position: at(1, 1), config: { agent: 'HR Onboarding', prompt: 'Write a first-week plan for {input.employee_name}.' }, next: 'end' },
      { id: 'end', type: 'output', _label: 'Done', _position: at(2, 1), config: { value: null } },
    ],
  },
  {
    flow_id: 'FLOW-105', flow_name: 'Monday Digest', category: 'Operations', status: 'Active', version: 2,
    description: 'Every Monday at 8:00 sums up last week\'s sales and open issues and emails the team.',
    entry: ['trigger'],
    nodes: [
      { id: 'trigger', type: 'trigger.schedule', _label: 'Every Monday 08:00', _position: at(0, 1), config: { cron: '0 8 * * 1', time_zone: 'Asia/Dubai' }, next: 'collect' },
      { id: 'collect', type: 'tool.call', _label: 'Weekly sales report', _position: at(1, 1), config: { tool_id: 'run_report', input: { report: 'Sales Analytics', range: 'last_week' } }, next: 'write' },
      { id: 'write', type: 'agent.run', _label: 'Write the digest', _position: at(2, 1), config: { agent: 'Weekly Digest', prompt: 'Summarize the week in five bullets.' }, next: 'send' },
      { id: 'send', type: 'send.message', _label: 'Send email', _position: at(3, 1), config: { gateway: 'Support Inbox', category: 'service', recipient: 'team@acme.example', text: '{steps.write.answer}' }, next: 'end' },
      { id: 'end', type: 'output', _label: 'Sent', _position: at(4, 1), config: { value: null } },
    ],
  },
];

const graphOf = (f: MockFlow) => ({ schema_version: '1.0.0', profile: 'flow', fingerprint: FP, entry: f.entry, nodes: f.nodes, contract: contract(f.reads, f.writes) });

const triggerSummary = (f: MockFlow): N => {
  const t = f.nodes.find((n) => String(n.type).startsWith('trigger.'));
  const c = (t?.config ?? {}) as N;
  switch (t?.type) {
    case 'trigger.doc-event': return { type: 'doc-event', doctype: c.doctype, event: c.event };
    case 'trigger.schedule': return { type: 'schedule', cron: c.cron };
    case 'trigger.whatsapp': return { type: 'whatsapp', gateway: 'Al Noor Sales', gateway_label: 'Al Noor Sales' };
    case 'trigger.webhook': return { type: 'webhook' };
    default: return { type: 'unset' };
  }
};

// ─── Runs ────────────────────────────────────────────────────────────

interface MockRun { id: string; flow: string; status: string; current: string; minutes: number; outputs: N; input: N; error?: string; outcome?: { label: string; tone: string } | null; waiting?: N; by?: string; mode?: 'Real' | 'Test' }

const LEAD = { name: 'CRM-LEAD-2026-00412', lead_name: 'Rania Khoury', company_name: 'Gulf Freight LLC', email_id: 'rania@gulffreight.example', notes: 'Needs 40 GPS trackers for the trucking fleet.' };

const RUNS: MockRun[] = [
  { id: 'FRUN-0412', flow: 'FLOW-101', status: 'Waiting Approval', current: 'approve', minutes: 12, input: LEAD, waiting: { type: 'approval', approver_type: 'role', approver_role: 'Sales Manager' },
    outputs: { trigger: LEAD, qualify: { score: 86, reason: 'Fleet of 40 trucks, budget confirmed, decision maker.' }, is_hot: { result: true }, pricing: { items: 2, price_list: 'Standard Selling' }, draft: { discount_pct: 12, grand_total: 18400, currency: 'AED', answer: 'Drafted 40 x GPS Tracker Pro with 12% volume discount.' }, big_discount: { result: true } } },
  { id: 'FRUN-0411', flow: 'FLOW-101', status: 'Success', current: 'end_sent', minutes: 95, input: { ...LEAD, lead_name: 'Tomas Lind', company_name: 'Nordic Cold Chain' }, outcome: { label: 'Quotation created', tone: 'good' },
    outputs: { trigger: { lead_name: 'Tomas Lind', company_name: 'Nordic Cold Chain' }, qualify: { score: 78, reason: 'Clear need, mid budget.' }, is_hot: { result: true }, pricing: { items: 3 }, draft: { discount_pct: 6, grand_total: 9200, currency: 'AED' }, big_discount: { result: false }, create_quote: { name: 'SAL-QTN-2026-00188', doctype: 'Quotation' }, end_sent: null } },
  { id: 'FRUN-0410', flow: 'FLOW-101', status: 'Success', current: 'end_nurture', minutes: 260, input: { lead_name: 'Jae Park', company_name: 'Park Bakery' }, outcome: { label: 'Nurturing', tone: 'neutral' },
    outputs: { trigger: { lead_name: 'Jae Park', company_name: 'Park Bakery' }, qualify: { score: 31, reason: 'Student project, no budget.' }, is_hot: { result: false }, nurture: { sent: true }, end_nurture: null } },
  { id: 'FRUN-0409', flow: 'FLOW-101', status: 'Failed', current: 'pricing', minutes: 1440, input: { lead_name: 'Ines Duarte', company_name: 'Lisbon Tiles' }, error: 'Price list "Standard Selling" has no rate for item TILE-HEX-30.',
    outputs: { trigger: { lead_name: 'Ines Duarte', company_name: 'Lisbon Tiles' }, qualify: { score: 74, reason: 'Repeat buyer.' }, is_hot: { result: true }, pricing: { error: 'Price list "Standard Selling" has no rate for item TILE-HEX-30.', attempts: 3 } } },
  { id: 'FRUN-0233', flow: 'FLOW-102', status: 'Waiting Approval', current: 'approve', minutes: 40, input: { name: 'ACC-PINV-2026-00981', supplier: 'Atlas Packaging', grand_total: 12750, purchase_order: 'PUR-ORD-2026-00412' }, waiting: { type: 'approval', approver_type: 'role', approver_role: 'Accounts Manager' },
    outputs: { trigger: { name: 'ACC-PINV-2026-00981', supplier: 'Atlas Packaging', grand_total: 12750 }, fetch_po: { name: 'PUR-ORD-2026-00412', grand_total: 12000 }, match: { answer: 'Unit price on line 2 is 6.25% above the PO.' }, route: { chosen: 'Small variance', node_id: 'approve' } } },
  { id: 'FRUN-0232', flow: 'FLOW-102', status: 'Success', current: 'end_ok', minutes: 180, input: { name: 'ACC-PINV-2026-00977', supplier: 'Bright Office Supplies' }, outcome: { label: 'Ready to pay', tone: 'good' },
    outputs: { trigger: { name: 'ACC-PINV-2026-00977' }, fetch_po: { name: 'PUR-ORD-2026-00405' }, match: { answer: 'All lines match.' }, route: { chosen: 'Clean match', node_id: 'auto_ok' }, auto_ok: { updated: true }, end_ok: null } },
  { id: 'FRUN-0151', flow: 'FLOW-103', status: 'Success', current: 'end_escalated', minutes: 30, input: { from: '+971 50 555 0142', text: 'My order arrived broken and nobody answers!!' }, outcome: { label: 'Escalated', tone: 'neutral' },
    outputs: { trigger: { from: '+971 50 555 0142', text: 'My order arrived broken and nobody answers!!' }, triage: { urgency: 'high', sentiment: 'angry' }, urgent: { result: true }, ticket: { name: 'HD-TICKET-3381' }, page: { sent: true }, end_escalated: null } },
  { id: 'FRUN-0150', flow: 'FLOW-103', status: 'Running', current: 'answer', minutes: 1, input: { from: '+971 55 555 0199', text: 'What are your opening hours on Friday?' },
    outputs: { trigger: { from: '+971 55 555 0199', text: 'What are your opening hours on Friday?' }, triage: { urgency: 'low', sentiment: 'neutral' }, urgent: { result: false } } },
  { id: 'FRUN-0077', flow: 'FLOW-105', status: 'Failed', current: 'send', minutes: 2880, input: {}, error: 'SMTP server refused the connection.',
    outputs: { trigger: {}, collect: { rows: 42 }, write: { answer: 'Sales up 8%, 3 open escalations.' } } },
];

const flowById = (id: unknown) => FLOWS.find((f) => f.flow_id === id);

/**
 * GET params can arrive empty (frappe-js-sdk sends them as URLSearchParams, which install.ts does not unpack yet),
 * so fall back to the ids in the browser URL: /flows/<flow_id>?run=<flow_run_id>.
 */
const urlFlowId = () => (typeof location === 'undefined' ? undefined : location.pathname.match(/\/flows?\/([^/?]+)/)?.[1]);
const urlRunId = () => (typeof location === 'undefined' ? undefined : new URLSearchParams(location.search).get('run') ?? undefined);
const flowIdOf = (p: Row) => (p.flow_id as string | undefined) ?? urlFlowId();
const runIdOf = (p: Row) => (p.flow_run_id as string | undefined) ?? urlRunId();

const runSummary = (r: MockRun, i: number) => {
  const f = flowById(r.flow)!;
  return {
    name: r.id, flow_id: r.flow, flow_name: f.flow_name, flow_version: f.version, mode: 'async', run_mode: r.mode ?? 'Real',
    status: r.status, current_node_id: r.current, hop_count: Object.keys(r.outputs).length,
    trigger_type: String(triggerSummary(f).type), stale: false, can_mark_failed: r.status === 'Running',
    started_at: iso(r.minutes), completed_at: ['Success', 'Failed'].includes(r.status) ? iso(r.minutes - 1) : null,
    started_by: r.by ?? 'Administrator', started_by_name: r.by ?? 'Lead webhook',
    run_number: 400 - i, outcome: r.outcome ?? null,
    input_hint: String(r.input.company_name ?? r.input.supplier ?? r.input.from ?? ''),
  };
};

const runDetail = (r: MockRun) => {
  const f = flowById(r.flow)!;
  const s = runSummary(r, RUNS.indexOf(r));
  const step_meta: N = {};
  const node_labels: Record<string, string> = {};
  f.nodes.forEach((n) => {
    node_labels[String(n.id)] = String(n._label ?? n.id);
    const c = n.config as N;
    step_meta[String(n.id)] = { type: n.type, ...(c.retry ? { tries: (c.retry as N).attempts } : {}), ...(c.outcome ? { outcome: c.outcome } : {}) };
  });
  return {
    ...s, flow_run_id: r.id, context_json: { ...r.input, __node_outputs__: r.outputs }, waiting: r.waiting ?? {},
    node_labels, step_meta, trigger_event: String(triggerSummary(f).event ?? '') || null, last_error: r.error ?? null,
    last_agent_run: 'RUN-1004', modified_at: iso(r.minutes - 1), stale_after_minutes: 30,
    can_decide: r.status === 'Waiting Approval', cannot_decide_reason: null,
  };
};

const pendingApprovals = () => RUNS.filter((r) => r.status === 'Waiting Approval').map((r) => {
  const f = flowById(r.flow)!;
  const node = f.nodes.find((n) => n.id === r.current);
  const c = (node?.config ?? {}) as N;
  const fill = (t: string) => t.replace(/\{input\.(\w+)\}/g, (_m, k) => String(r.input[k] ?? ''));
  return {
    flow_run_id: r.id, flow_id: f.flow_id, flow_name: f.flow_name, current_node_id: r.current,
    title: fill(String(c.title ?? node?._label ?? 'Approval')), message: String(c.message ?? ''), instructions: String(c.message ?? ''),
    approval_type: 'approve_reject', started_at: iso(r.minutes), waiting_since: iso(r.minutes - 1), view_link: `/flows/${f.flow_id}?run=${r.id}`,
  };
});

const empty = (s: string) => s === 'empty';

const flowCards: Fn = (p, s) => {
  if (empty(s)) return { items: [], total: 0 };
  const q = String(p.search ?? '').toLowerCase();
  const items = FLOWS.filter((f) => !q || f.flow_name.toLowerCase().includes(q)).map((f, i) => {
    const last = RUNS.find((r) => r.flow === f.flow_id);
    return {
      flow_id: f.flow_id, flow_name: f.flow_name, description: f.description, category: f.category, status: f.status,
      modified: iso(i * 300 + 20), trigger: triggerSummary(f), version: f.version,
      steps: f.nodes.filter((n) => !String(n.type).startsWith('trigger.') && n.type !== 'output').map((n) => ({ type: n.type })),
      step_count: f.nodes.length - 2,
      last_run: last ? { status: last.status, stale: false, at: iso(last.minutes), failed_step: last.status === 'Failed' ? f.nodes.find((n) => n.id === last.current)?._label : undefined } : null,
    };
  });
  return { items, total: items.length };
};

const getFlow: Fn = (p) => {
  const f = flowById(flowIdOf(p)) ?? FLOWS[0];
  return { name: f.flow_id, flow_id: f.flow_id, flow_name: f.flow_name, description: f.description, category: f.category, status: f.status, version: f.version, schema_version: '1.0.0', definition_json: graphOf(f), modified: iso(20), can_edit: 1, can_run: 1 };
};

const listRuns: Fn = (p, s) => (empty(s) ? [] : RUNS.filter((r) => !flowIdOf(p) || r.flow === flowIdOf(p)).map(runSummary));

export const FLOW_METHODS: Record<string, Fn> = {
  'huf.ai.flow.listing.cards.list_flow_cards': flowCards,
  'huf.ai.flow.listing.cards.list_flow_categories': (_p, s) => (empty(s) ? [] : [...new Set(FLOWS.map((f) => f.category))]),
  'huf.ai.flow.api.get_flow_definition': getFlow,
  'huf.ai.flow.api.list_flow_runs': listRuns,
  'huf.ai.flow.api.list_flow_runs_page': (p, s, c) => {
    const rows = listRuns(p, s, c) as Row[];
    return { runs: rows, items: rows, total: rows.length, has_more: false };
  },
  'huf.ai.flow.api.get_flow_run': (p) => runDetail(RUNS.find((r) => r.id === runIdOf(p)) ?? RUNS[0]),
  'huf.ai.flow.api.get_pending_approvals': (_p, s) => (empty(s) ? [] : pendingApprovals()),
  'huf.ai.flow.api.get_flow_step_labels': () => ({}),
  'huf.ai.flow.api.get_approver_roles': () => ['Sales Manager', 'Accounts Manager', 'Support Lead', 'HR Manager'].map((name) => ({ name, group: 'Other' })),
  'huf.ai.flow.api.get_trigger_doctype_info': (p) => ({ doctype: p.doctype, is_submittable: ['Purchase Invoice', 'Sales Order', 'Quotation'].includes(String(p.doctype)) }),
  'huf.ai.flow.api.run_flow': (p) => ({ flow_run_id: 'FRUN-0413', status: 'Running', current_node_id: 'trigger', flow_id: p.flow_id }),
  'huf.ai.flow.api.save_flow_definition': (p) => ({ flow_id: p.flow_id, status: 'Draft', version: 8 }),
  'huf.ai.flow.api.publish_flow': (p) => ({ flow_id: p.flow_id, status: 'Active' }),
  'huf.ai.flow.api.unpublish_flow': (p) => ({ flow_id: p.flow_id, status: 'Draft' }),
  'huf.ai.flow.api.approve_flow_run': (p) => ({ flow_run_id: p.flow_run_id, status: 'Running' }),
  'huf.ai.flow.api.reject_flow_run': (p) => ({ flow_run_id: p.flow_run_id, status: 'Running' }),
  'huf.ai.flow.api.list_flow_tools': () => [
    ['get_item_prices', 'Get item prices', 'Rates for items from a price list'],
    ['run_report', 'Run report', 'Runs a saved report and returns its rows'],
    ['create_document', 'Create document', 'Creates any document'],
    ['send_email', 'Send email', 'Sends an email'],
    ['http_request', 'HTTP request', 'Calls an outside web address'],
  ].map(([name, label, description]) => ({ name, label, description, source: 'builtin', mcp_server: null, params_json_schema: { type: 'object', properties: {} } })),
  'huf.ai.flow.api.list_node_comments': (p, s) => (empty(s) || flowIdOf(p) !== 'FLOW-101' ? [] : [
    { name: 'CMT-1', node_id: 'approve', content: 'Omar covers approvals while Lena is on leave.', owner: 'maya@acme.example', creation: iso(600), orphaned: false },
  ]),
  'huf.ai.flow.api.get_breakpoints': () => [],
  /** App step types; with `app` (embed mode) also the built-ins that app allows. */
  'huf.ai.flow.catalog.api.list_node_types': (p) => (p.app
    ? ['trigger.doc-event', 'trigger.webhook', 'agent.run', 'condition', 'human.approval', 'send.message', 'doc.create', 'doc.update', 'output'].map((type) => ({ type, builtin: true }))
    : []),
  'huf.ai.flow.run_identity_api.get_flow_run_identity': (p) => {
    const r = RUNS.find((x) => x.id === runIdOf(p)) ?? RUNS[0];
    return { run_number: 400 - RUNS.indexOf(r), started_by: 'Administrator', started_by_name: 'Lead webhook', resume_at: null };
  },
  'huf.ai.flow.gateways.api.get_gateway_trigger_registry': () => {
    const field = (path: string, label: string, sample: unknown, type = 'text') => ({ path, label, type, sample, customer_provided: path === 'input.text', sensitive: false, advanced: false });
    const fields = [field('input.text', 'Message text', 'Hi, is my order ready?'), field('input.display_name', 'Sender name', 'Asha'), field('input.message_type', 'Kind of message', 'text'), field('input.received_at', 'Received at', '2026-01-15 17:15:00', 'datetime')];
    const sample = { text: 'Hi, is my order ready?', display_name: 'Asha', message_type: 'text', received_at: '2026-01-15 17:15:00' };
    const spec = (node_type: string, provider: string, label: string) => ({ provider, label, node_type, event_kinds: [{ label: `A ${label} message`, value: 'message' }], params: [], payload_fields: fields, sample_payload: sample });
    return {
      version: 1, limits: { max_params: 40, max_list_items: 50, max_text: 500, max_item_text: 200 },
      specs: { 'trigger.gateway': spec('trigger.gateway', 'Any', 'Chat'), 'trigger.whatsapp': spec('trigger.whatsapp', 'WhatsApp', 'WhatsApp'), 'trigger.telegram': spec('trigger.telegram', 'Telegram', 'Telegram') },
      gateways: [
        { name: 'Al Noor Sales', label: 'Al Noor Sales', provider: 'WhatsApp', enabled: true, connection_state: 'connected' },
        { name: 'Desert Bloom Orders', label: 'Desert Bloom Orders', provider: 'WhatsApp', enabled: true, connection_state: 'connected' },
        { name: 'Gulf Freight Ops', label: 'Gulf Freight Ops', provider: 'WhatsApp', enabled: true, connection_state: 'connected' },
        { name: 'Al Noor Telegram', label: 'Al Noor Telegram', provider: 'Telegram', enabled: true, connection_state: 'connected' },
        { name: 'Ops Slack', label: 'Ops Slack', provider: 'Slack', enabled: true, connection_state: 'connected' },
        { name: 'Support Inbox', label: 'Support Inbox', provider: 'Email', enabled: true, connection_state: 'connected' },
      ],
    };
  },
  'huf.ai.flow.api.get_site_timezone': () => 'Asia/Dubai',
  'huf.ai.flow.integrations.get_flow_integration_status': () => ({ slack: { connected: true }, gmail: { connected: true }, google_drive: { connected: false }, google_sheets: { connected: false } }),
};

// ─── Decisions ───────────────────────────────────────────────────────

const deployment = (name: string, provider: string, model: string, def: number, health = 'healthy') => ({
  name, deployment_name: name, provider, provider_model_id: model, wire_protocol: provider === 'Google' ? 'systemone' : 'openai_chat_json',
  enabled: 1, is_default_for_model: def, priority: def ? 1 : 2, health_status: health, last_healthcheck: iso(6), latency_budget_ms: 1500,
});

const DECISION_MODELS = [
  { name: 'DM-FAST', model_key: 'fast-judge', model_name: 'Fast judge', family: 'gpt-5.1-mini', canonical_version: '2026-10', display_name: 'Fast judge', enabled: 1, context_limit: 32000, state_limit: 16000,
    deployments: [deployment('fast-judge-openai', 'OpenAI', 'gpt-5.1-mini', 1), deployment('fast-judge-anthropic', 'Anthropic', 'claude-haiku-4-5', 0)], usable: true, default_deployment: 'fast-judge-openai' },
  { name: 'DM-SMALL', model_key: 'small-classifier', model_name: 'Small classifier', family: 'gemini-3-flash', canonical_version: '2026-09', display_name: 'Small classifier', enabled: 1, context_limit: 16000, state_limit: 8000,
    deployments: [deployment('small-google', 'Google', 'gemini-3-flash', 1)], usable: true, default_deployment: 'small-google' },
  { name: 'DM-DEEP', model_key: 'deep-reasoner', model_name: 'Deep reasoner', family: 'claude-sonnet-5-5', canonical_version: '2026-11', display_name: 'Deep reasoner', enabled: 0, context_limit: 200000, state_limit: 64000,
    deployments: [deployment('deep-anthropic', 'Anthropic', 'claude-sonnet-5-5', 1, 'unhealthy')], usable: false, default_deployment: 'deep-anthropic' },
];

const policySummaries: Fn = (_p, s, c) => (empty(s) ? [] : c.docs('Decision Policy').map((d, i) => ({
  name: d.name, policy_name: d.policy_name, purpose: d.purpose, default_model: d.default_model, current_version: d.current_version,
  enabled: d.enabled, modified: d.modified, status: d.current_version ? 'Published' : 'Draft', version_number: d.current_version ? [3, 2, 1][i] ?? 1 : null,
  agent_count: [3, 1, 2, 0][i] ?? 0, flow_count: [1, 1, 1, 0][i] ?? 0,
})));

const EVAL_SETS = [
  { name: 'EVAL-001', title: 'Lead priority golden set', policy: 'lead-priority', case_count: 120, modified: iso(300), last_run: 'EVRUN-014', last_accuracy: 0.93 },
  { name: 'EVAL-002', title: 'Invoice risk edge cases', policy: 'invoice-risk', case_count: 48, modified: iso(1500), last_run: 'EVRUN-011', last_accuracy: 0.88 },
  { name: 'EVAL-003', title: 'Angry customer messages', policy: 'ticket-urgency', case_count: 75, modified: iso(4000), last_run: null, last_accuracy: null },
];

export const DECISION_METHODS: Record<string, Fn> = {
  'huf.ai.decision.api.list_policy_summaries': policySummaries,
  'huf.ai.decision.api.validate_policy_definition': (p) => {
    let d: { policy_id?: string; questions?: Array<{ id: string }> } = {};
    try { d = JSON.parse(String(p.definition ?? '{}')); } catch { /* keep empty */ }
    const ids = (d.questions ?? []).map((q) => q.id);
    return { valid: true, policy_id: d.policy_id, fingerprint: FP, question_count: ids.length, question_ids: ids, required_modalities: ['text'] };
  },
  'huf.ai.decision.api.list_decision_models': (_p, s) => (empty(s) ? [] : DECISION_MODELS),
  'huf.ai.decision.api.eval_sets.list_eval_sets': (p, s) => ({ sets: empty(s) ? [] : EVAL_SETS.filter((e) => !p.policy || e.policy === p.policy) }),
  'huf.ai.decision.api.list_policy_versions': (p, _s, c) => {
    const policy = String(p.policy ?? (typeof location !== 'undefined' ? decodeURIComponent(location.pathname.split('/')[3] ?? '') : ''));
    const versions = c.docs('Decision Policy Version').filter((v) => v.policy === policy).map((v) => ({
      name: v.name, version: v.version_number, status: v.status, published_on: v.published_at, published_by: 'maya@acme.example', is_active: v.status === 'Published', checksum: 'c0ffee12',
    }));
    return { policy, active_version: versions.find((v) => v.is_active)?.name ?? null, versions };
  },
};

// ─── Automations ─────────────────────────────────────────────────────

const AUTOMATIONS = [
  { name: 'AUTO-1001', automation_name: 'Morning sales briefing', description: 'Every weekday at 07:30 the sales team gets a short briefing.', status: 'Active', action_type: 'Agent Run', agent: 'Sales Assistant', instruction: 'Summarize yesterday\'s new leads, quotations and orders for the sales team.', conversation_mode: 'Dedicated', notify_user: 1, last_status: 'Active', total_runs: 212, run_as_user: 'maya@acme.example',
    triggers: [{ trigger_name: 'Weekdays 07:30', trigger_type: 'Schedule', schedule_type: 'Cron', cron_expression: '30 7 * * 1-5' }] },
  { name: 'AUTO-1002', automation_name: 'Score new leads', description: 'Rates each new lead hot, warm or cold with the Lead priority policy.', status: 'Active', action_type: 'Decision', agent: 'Lead Qualifier', decision_policy: 'lead-priority', decision_output_field: 'lead_priority', decision_on_failure: 'Set Fallback Value', decision_fallback_value: 'warm', instruction: '', conversation_mode: 'No-UI', total_runs: 1840, last_status: 'Active',
    triggers: [{ trigger_name: 'Lead created', trigger_type: 'Doc Event', reference_doctype: 'Lead', doc_event: 'after_insert' }] },
  { name: 'AUTO-1003', automation_name: 'Supplier invoice inbox', description: 'Turns invoices posted by suppliers into draft Purchase Invoices.', status: 'Active', action_type: 'Agent Run', agent: 'Invoice Reconciler', instruction: 'Read the posted invoice, match it to a PO and draft a Purchase Invoice.', conversation_mode: 'New', total_runs: 96, last_status: 'Active',
    triggers: [{ trigger_name: 'Invoice webhook', trigger_type: 'Webhook', webhook_slug: 'supplier-invoices', allowed_methods: 'POST', auth_mode: 'Signature', signature_header: 'X-Signature', response_mode: 'Async' }] },
  { name: 'AUTO-1004', automation_name: 'Overdue payment reminders', description: 'Drafts friendly reminders for invoices 14 days overdue.', status: 'Paused', action_type: 'Agent Run', agent: 'Collections Follow-up', instruction: 'Write a polite reminder for each invoice overdue by 14 days.', conversation_mode: 'No-UI', total_runs: 31, last_status: 'Paused',
    triggers: [{ trigger_name: 'Daily', trigger_type: 'Schedule', schedule_type: 'Interval', scheduled_interval: 'Daily', interval_count: 1 }] },
  { name: 'AUTO-1005', automation_name: 'Weekly stock check', description: 'Flags items below their reorder level every Friday.', status: 'Error', action_type: 'Agent Run', agent: 'Inventory Watch', instruction: 'Flag items below reorder level.', conversation_mode: 'Dedicated', total_runs: 18, last_status: 'Error', last_error: 'Agent "Inventory Watch" has no model set.',
    triggers: [{ trigger_name: 'Fridays', trigger_type: 'Schedule', schedule_type: 'Cron', cron_expression: '0 16 * * 5' }] },
];

const automationRow = (a: (typeof AUTOMATIONS)[number], i: number) => {
  const { triggers: _t, ...rest } = a;
  return { ...rest, disabled: 0, last_run: iso(i * 70 + 25), last_execution: iso(i * 70 + 25), next_execution: a.status === 'Active' ? iso(-(i * 90 + 40)) : '', owner: 'maya@acme.example', creation: iso(30000 + i * 1000), modified: iso(i * 200 + 30) };
};

const urlAutomation = () => (typeof location === 'undefined' ? undefined : location.pathname.match(/\/automations\/([^/?]+)/)?.[1]);
const findAutomation = (p: Row) => AUTOMATIONS.find((a) => a.name === (p.automation ?? urlAutomation())) ?? AUTOMATIONS[0];

const triggerRows = (a: (typeof AUTOMATIONS)[number]) => a.triggers.map((t, k) => ({
  name: `${a.name}-TRG-${k + 1}`, automation: a.name, status: a.status === 'Paused' ? 'Disabled' : 'Active', disabled: a.status === 'Paused' ? 1 : 0,
  execution_mode: 'Realtime', last_execution: iso(70 + k), next_execution: t.trigger_type === 'Schedule' ? iso(-300) : '', modified: iso(500), ...t,
}));

export const AUTOMATION_METHODS: Record<string, Fn> = {
  'huf.ai.automation.api.list_automations': (p, s) => (empty(s) ? [] : AUTOMATIONS.map(automationRow).filter((a) => (!p.agent || a.agent === p.agent) && (!p.status || a.status === p.status))),
  'huf.ai.automation.api.get_automation': (p) => { const a = findAutomation(p); return automationRow(a, AUTOMATIONS.indexOf(a)); },
  'huf.ai.automation.api.list_triggers': (p) => triggerRows(findAutomation(p)),
  'huf.ai.automation.api.list_scheduled_automations': (_p, s) => (empty(s) ? [] : AUTOMATIONS.filter((a) => a.triggers.some((t) => t.trigger_type === 'Schedule')).map((a, i) => {
    const t = a.triggers[0] as Record<string, unknown>;
    return { ...automationRow(a, i), trigger: `${a.name}-TRG-1`, schedule_type: t.schedule_type, cron_expression: t.cron_expression, scheduled_interval: t.scheduled_interval, trigger_next_execution: iso(-(i * 90 + 40)) };
  })),
  'huf.ai.automation.api.get_automation_runtime_mode': () => ({ mode: 'new' }),
  'huf.ai.automation.api.run_automation_now': () => ({ success: true, status: 'Queued', agent_run_id: 'RUN-1009' }),
};
