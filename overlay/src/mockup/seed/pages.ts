/** Seed rows for the pages area, by DocType. Replaces the base seed for the DocTypes listed. */
import { ago } from '../synth';
import chatSeed from './chat';

type Row = Record<string, unknown>;

const MODEL: Record<string, [string, string]> = {
  'Sales Assistant': ['OpenAI', 'gpt-5.1'],
  'Invoice Reconciler': ['Anthropic', 'claude-sonnet-5-5'],
  'Support Triage': ['Google', 'gemini-3-pro'],
  'Lead Qualifier': ['OpenAI', 'gpt-5.1-mini'],
  'HR Onboarding': ['Anthropic', 'claude-haiku-5-5'],
  'Weekly Digest': ['OpenAI', 'gpt-5.1'],
};

/** [agent, status, minutes ago, duration s, run_kind, prompt, response] */
const RUNS: [string, string, number, number, string, string, string][] = [
  ['Sales Assistant', 'Success', 4, 7.8, 'chat', 'What is our best price for 40 Dell Latitude 7450 laptops for Al Noor Trading?',
    'Al Noor Trading is on the Gold price list. 40 x Dell Latitude 7450 at AED 4,150 less a 6% volume discount comes to AED 156,040. Stock is available in the Dubai warehouse (52 units).'],
  ['Support Triage', 'Success', 11, 3.1, 'doc_event', 'New Issue ISS-2026-04821: "Refund for damaged monitor, order SO-11872".',
    'Priority: High. Category: Returns. Suggested reply drafted and assigned to the Returns queue.'],
  ['Lead Qualifier', 'Success', 18, 2.4, 'flow', 'Score lead CRM-LEAD-2026-00977 (Gulf Logistics, 120 employees, asked for a demo).',
    'Score 82/100. Strong fit: fleet size and budget match. Booked a discovery call for Thursday 11:00.'],
  ['Invoice Reconciler', 'Started', 23, 0, 'scheduled', 'Reconcile today\'s Emirates NBD statement against open sales invoices.', ''],
  ['Sales Assistant', 'Success', 37, 5.6, 'chat', 'Draft a quotation for 12 HP LaserJet printers for Bright Schools.',
    'Quotation SAL-QTN-2026-00421 saved as draft: 12 x HP LaserJet Pro 4003 at AED 1,290, total AED 15,480 incl. VAT.'],
  ['Support Triage', 'Failed', 52, 12.2, 'doc_event', 'New Issue ISS-2026-04819: "Cannot log in to the customer portal".',
    ''],
  ['Weekly Digest', 'Success', 75, 21.4, 'scheduled', 'Prepare the Monday leadership digest.',
    'Sales up 8% week on week (AED 1.24M). Cash collected AED 870K. 14 support tickets open, 2 overdue.'],
  ['Lead Qualifier', 'Success', 96, 2.1, 'flow', 'Score lead CRM-LEAD-2026-00975 (Nour Cafe, 6 employees).',
    'Score 41/100. Small team and no stated budget: moved to nurture sequence.'],
  ['HR Onboarding', 'Success', 130, 4.4, 'chat', 'What do I need to finish in my first week?',
    'Welcome Daniel! This week: sign the IT policy, finish the security course, set up payroll details and meet your buddy, Priya.'],
  ['Invoice Reconciler', 'Success', 190, 18.9, 'scheduled', 'Reconcile yesterday\'s Emirates NBD statement.',
    'Matched 46 of 49 bank lines. 3 lines need review: two partial payments and one unknown reference.'],
  ['Sales Assistant', 'Success', 260, 6.3, 'chat', 'Which customers have not ordered in 90 days?',
    '17 customers. The largest are Al Noor Trading (last order 94 days ago) and Desert Rose Hotels (101 days).'],
  ['Support Triage', 'Success', 340, 2.8, 'doc_event', 'New Issue ISS-2026-04812: "Invoice copy needed for March".',
    'Priority: Low. Attached SINV-2026-03318 and replied to the customer.'],
  ['Lead Qualifier', 'Success', 420, 2.6, 'flow', 'Score lead CRM-LEAD-2026-00971 (Falcon Builders).',
    'Score 74/100. Construction firm with 3 sites; recommended the Sales Assistant follow up with a quotation.'],
  ['Sales Assistant', 'Failed', 510, 30.1, 'chat', 'Pull last quarter\'s margin by item group.', ''],
  ['Invoice Reconciler', 'Success', 1630, 17.2, 'scheduled', 'Reconcile Monday\'s Emirates NBD statement.',
    'Matched all 38 bank lines to open invoices.'],
  ['HR Onboarding', 'Success', 1810, 3.9, 'chat', 'How many leave days do I get?',
    'Full-time staff get 30 working days of annual leave per year, accrued monthly.'],
  ['Weekly Digest', 'Success', 10155, 19.8, 'scheduled', 'Prepare the Monday leadership digest.',
    'Sales flat week on week (AED 1.15M). Cash collected AED 910K. 9 support tickets open.'],
  ['Support Triage', 'Success', 2050, 2.2, 'doc_event', 'New Issue ISS-2026-04790: "Delivery delayed".',
    'Priority: Medium. Logistics notified; customer told the new ETA is Thursday.'],
];

const ERRORS: Record<number, [string, string]> = {
  5: ['tool_error', 'The portal login check timed out after 10 seconds.'],
  13: ['rate_limit', 'The provider returned 429 Too Many Requests. Retried 3 times.'],
};

const agentRuns: Row[] = RUNS.map(([agent, status, m, dur, kind, prompt, response], i) => {
  const [provider, model] = MODEL[agent];
  const input = 2400 + ((i * 1733) % 9000);
  const output = status === 'Success' ? 280 + ((i * 397) % 1400) : 0;
  const cached = Math.round(input * (0.25 + (i % 4) * 0.12));
  const cost = (input * 2.5 + output * 10) / 1_000_000 * (model.includes('mini') || model.includes('haiku') ? 1 : 4);
  const start = ago(m + dur / 60);
  return {
    name: `RUN-${8001 + i}`, agent, status, run_kind: kind, start_time: start, end_time: status === 'Started' ? null : ago(m),
    creation: start, modified: ago(m), owner: 'maya@acme.example',
    provider, model, prompt, response, input_tokens: input, output_tokens: output, cached_tokens: cached, cache_creation_tokens: 0,
    cost: Number(cost.toFixed(4)), cost_source: i % 3 === 0 ? 'provider_reported' : 'genai_prices', cost_calculation_status: 'Calculated', has_pricing_snapshot: 0,
    round_count: 1 + (i % 3), execution_mode: kind === 'chat' ? 'stream' : 'sync', provider_path: 'litellm',
    is_child: 0, parent_run: '', sequence: 0, flow_run: null, flow_node_id: null,
    conversation: i === 0 ? 'CONV-1001' : null,
    error_code: ERRORS[i]?.[0] ?? null, error_message: ERRORS[i]?.[1] ?? null,
  };
});

/** Steps of RUN-8001, shown under "Agent orchestration" on its detail page. */
const children: Row[] = [
  ['Lead Qualifier', 'Look up Al Noor Trading price list and credit status', 1.4],
  ['Inventory Watch', 'Check Dell Latitude 7450 stock across warehouses', 0.9],
  ['Sales Assistant', 'Apply Gold price list and volume discount', 2.2],
].map(([agent, prompt, dur], k) => ({
  ...agentRuns[0], name: `RUN-8001-${k + 1}`, agent, prompt, response: '', is_child: 1, parent_run: 'RUN-8001', sequence: k + 1,
  run_kind: 'subagent', input_tokens: 1200 + k * 300, output_tokens: 180 + k * 40, cost: 0.004 + k * 0.002,
  start_time: ago(4 + (3 - k) * 0.03), end_time: ago(4 + (3 - k) * 0.03 - (dur as number) / 60),
}));

/** Chat runs carry only what the chat screens need; give them the run-list fields too. */
function fillChatRun(r: Row, i: number): Row {
  const [provider, model] = MODEL[String(r.agent)] ?? ['OpenAI', 'gpt-5.1'];
  const at = String(r.creation ?? ago(5 + i * 7));
  return {
    provider, model, input_tokens: 3800 + i * 410, output_tokens: 420 + i * 55, cached_tokens: 1500 + i * 120, cost: 0.018 + i * 0.003,
    cost_source: 'provider_reported', cost_calculation_status: 'Calculated', run_kind: 'chat', parent_run: '', sequence: 0,
    start_time: at, end_time: at, round_count: 2, execution_mode: 'stream', provider_path: 'litellm', ...r,
  };
}

export default {
  'HUF Plugin': [{ name: 'huf-erpnext-pack', plugin_type: 'integration', version: '1.4.0', status: 'Active', source: 'catalogue', trust_level: 'signed', modified: ago(5000) }],
  // Area seeds replace a DocType wholesale, so keep the chat area's runs alongside these.
  'Agent Run': [...agentRuns, ...children, ...((chatSeed as Record<string, Row[]>)['Agent Run'] ?? []).map(fillChatRun)],
} as Record<string, Row[]>;
