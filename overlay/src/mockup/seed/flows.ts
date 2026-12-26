/**
 * Flows lane seed: Flow Definition, Agent Procedure, Decision Policy (+ versions), Execution Profile,
 * Network Access Policy, SSH Connection. Flow graphs live in methods/flows.ts. See mockup/guide/flows.md.
 */
import { FLOWS } from '../methods/flows';
import { ago } from '../synth';

const ME = 'maya@acme.example';
const FP = (n: number) => `${'b7c2'.repeat(15)}${String(1000 + n)}`;

const procGraph = (steps: Array<[string, string, Record<string, unknown>]>) => JSON.stringify({
  schema_version: '1.0.0', profile: 'procedure', fingerprint: FP(1), entry: steps[0][0],
  nodes: steps.map(([id, type, config], i) => ({ id, type, config, next: steps[i + 1]?.[0] ?? null })),
}, null, 2);

const PROCEDURES = [
  { id: 'PROC-1001', n: 'Prepare a quotation', status: 'Active', tier: 'Compiled', v: 3, agent: 'Sales Assistant', ro: 0, writes: 1, src: 'FLOW-101', conf: 0.94, appr: 'Approved',
    steps: [['lead', 'doc.get', { doctype: 'Lead', name: '{input.lead}' }], ['prices', 'tool.call', { tool_id: 'get_item_prices', input: {} }], ['quote', 'doc.create', { doctype: 'Quotation' }], ['done', 'output', { value: null }]] },
  { id: 'PROC-1002', n: 'Check an invoice against its PO', status: 'Active', tier: 'Compiled', v: 2, agent: 'Invoice Reconciler', ro: 1, writes: 0, src: 'FLOW-102', conf: 0.91, appr: 'Approved',
    steps: [['inv', 'doc.get', { doctype: 'Purchase Invoice', name: '{input.invoice}' }], ['po', 'doc.get', { doctype: 'Purchase Order', name: '{steps.inv.purchase_order}' }], ['cmp', 'transform', { op: 'select' }], ['done', 'output', { value: null }]] },
  { id: 'PROC-1003', n: 'Look up order status', status: 'Active', tier: 'System', v: 1, agent: 'Support Triage', ro: 1, writes: 0, src: '', conf: 1, appr: 'Approved',
    steps: [['order', 'doc.get', { doctype: 'Sales Order', name: '{input.order}' }], ['done', 'output', { value: null }]] },
  { id: 'PROC-1004', n: 'Escalate an urgent ticket', status: 'Testing', tier: 'Draft', v: 1, agent: 'Support Triage', ro: 0, writes: 1, src: 'FLOW-103', conf: 0.78, appr: 'Pending Review',
    steps: [['t', 'doc.create', { doctype: 'HD Ticket' }], ['done', 'output', { value: null }]] },
  { id: 'PROC-1005', n: 'Reorder low stock', status: 'Draft', tier: 'Draft', v: 1, agent: 'Inventory Watch', ro: 0, writes: 1, src: '', conf: 0.66, appr: 'Not Requested',
    steps: [['bin', 'doc.get', { doctype: 'Bin' }], ['mr', 'doc.create', { doctype: 'Material Request' }], ['done', 'output', { value: null }]] },
] as const;

const def = (policyId: string, questions: unknown[], bindings: Array<[string, string]>) => JSON.stringify({
  policy_id: policyId, questions, state_bindings: bindings.map(([name, path]) => ({ name, path })), minimum_confidence: 0.7, fallback_action: 'review', store_state: false,
});

export default {
  'Flow Definition': FLOWS.map((f, i) => ({
    name: f.flow_id, flow_id: f.flow_id, flow_name: f.flow_name, title: f.flow_name, description: f.description,
    category: f.category, status: f.status, version: f.version, schema_version: '1.0.0', modified: ago(i * 300 + 20), owner: ME,
  })),

  'Agent Procedure': PROCEDURES.map((p, i) => ({
    name: p.id, procedure_id: p.id.toLowerCase(), procedure_name: p.n, version: p.v, status: p.status, tier: p.tier,
    schema_version: '1.0.0', fingerprint: FP(i), definition_json: procGraph(p.steps as never),
    input_schema: JSON.stringify({ type: 'object' }), output_schema: JSON.stringify({ type: 'object' }), applicability: '[]',
    permission_envelope: JSON.stringify({ read: [], write: [], http: 'none', code: 'none' }),
    is_read_only: p.ro, contains_writes: p.writes, contains_code: 0, is_system: p.tier === 'System' ? 1 : 0,
    provenance: JSON.stringify(p.src ? { source: 'flow_conversion', source_flow_id: p.src } : { source: 'agent_runs' }),
    created_from_agent: p.agent, created_from_runs: 'RUN-1001, RUN-1004', confidence: p.conf,
    approval_status: p.appr, approved_by: p.appr === 'Approved' ? 'omar@acme.example' : undefined, approved_at: p.appr === 'Approved' ? ago(2000 + i * 60) : undefined,
    updated_by: ME, updated_at: ago(i * 140 + 60), creation: ago(9000 + i * 400), modified: ago(i * 140 + 60), owner: ME,
  })),

  'Decision Policy': [
    { name: 'lead-priority', policy_name: 'Lead priority', purpose: 'Flow Routing', default_model: 'DM-FAST', current_version: 'lead-priority-v3', enabled: 1, allow_api_access: 1,
      description: 'Decides whether a new lead is hot, warm or cold.',
      definition_json: def('lead-priority', [{ id: 'priority', kind: 'select', instructions: 'How soon should sales call this lead?', options: [{ id: 'hot', description: 'Call today: budget and need are clear' }, { id: 'warm', description: 'Follow up this week' }, { id: 'cold', description: 'Nurture by email' }] }], [['lead', 'input.lead'], ['notes', 'input.notes']]) },
    { name: 'invoice-risk', policy_name: 'Invoice risk', purpose: 'Output Verification', default_model: 'DM-FAST', current_version: 'invoice-risk-v2', enabled: 1, allow_api_access: 0,
      description: 'Judges whether a purchase invoice can be paid without a human look.',
      definition_json: def('invoice-risk', [{ id: 'safe_to_pay', kind: 'judge', instructions: 'Can this invoice be paid automatically?', options: [], positive_criteria: 'Matches the PO and receipt within 2%', negative_criteria: 'New supplier bank details, duplicate number or variance above 2%' }], [['invoice', 'input.invoice'], ['po', 'input.purchase_order']]) },
    { name: 'ticket-urgency', policy_name: 'Ticket urgency', purpose: 'Input Guardrail', default_model: 'DM-SMALL', current_version: 'ticket-urgency-v1', enabled: 1, allow_api_access: 0,
      description: 'Scores how urgent a support message is, from 0 to 10.',
      definition_json: def('ticket-urgency', [{ id: 'urgency', kind: 'score', instructions: 'How urgent is this customer message?', options: [] }], [['message', 'input.text']]) },
    { name: 'refund-eligibility', policy_name: 'Refund eligibility', purpose: 'Generic', default_model: 'DM-FAST', current_version: '', enabled: 1, allow_api_access: 0,
      description: 'Draft: decides if an order qualifies for a refund.', definition_json: def('refund-eligibility', [{ id: 'eligible', kind: 'judge', instructions: 'Does this order qualify for a refund?', options: [] }], [['order', 'input.order']]) },
  ].map((p, i) => ({ ...p, modified: ago(i * 200 + 45), owner: ME })),

  'Decision Policy Version': [
    ['lead-priority', 3, 'Published'], ['lead-priority', 2, 'Retired'], ['lead-priority', 1, 'Retired'],
    ['invoice-risk', 2, 'Published'], ['invoice-risk', 1, 'Retired'], ['ticket-urgency', 1, 'Published'],
  ].map(([policy, v, status], i) => ({ name: `${policy}-v${v}`, policy, version_number: v, status, published_at: ago(i * 1500 + 300), modified: ago(i * 1500 + 300) })),

  'Execution Profile': [
    { name: 'Safe Python', profile_name: 'Safe Python', is_builtin: 1, disabled: 0, approval_mode: 'Auto Approve', isolation_tier: 'Restricted', filesystem_policy: 'Scratch Only', network_policy: 'No internet', allowed_modules: 'json\nmath\ndatetime\nre', max_wall_time_s: 30, max_cpu_seconds: 10, max_memory_mb: 256, max_output_bytes: 1000000 },
    { name: 'Finance reports', profile_name: 'Finance reports', is_builtin: 0, disabled: 0, approval_mode: 'Ask Every Time', isolation_tier: 'Restricted', filesystem_policy: 'Shared Directory', network_policy: 'ERP and bank APIs', allowed_modules: 'json\ndecimal\ncsv\npandas', max_wall_time_s: 120, max_cpu_seconds: 60, max_memory_mb: 1024, max_output_bytes: 5000000,
      permissions: [{ capability: 'read', reference_doctype: 'Purchase Invoice', is_read_only: 1 }, { capability: 'read', reference_doctype: 'Payment Entry', is_read_only: 1 }] },
    { name: 'Ops scripts', profile_name: 'Ops scripts', is_builtin: 0, disabled: 0, approval_mode: 'Ask Every Time', isolation_tier: 'Trusted', filesystem_policy: 'Shared Directory', network_policy: 'Internal network', allowed_modules: 'json\nrequests\nparamiko', max_wall_time_s: 300, max_cpu_seconds: 120, max_memory_mb: 2048, max_output_bytes: 10000000 },
    { name: 'Untrusted sandbox', profile_name: 'Untrusted sandbox', is_builtin: 1, disabled: 0, approval_mode: 'Never Allow', isolation_tier: 'Untrusted', filesystem_policy: 'None', network_policy: '', allowed_modules: 'json', max_wall_time_s: 10, max_cpu_seconds: 5, max_memory_mb: 128, max_output_bytes: 100000 },
  ].map((p, i) => ({ ...p, modified: ago(i * 400 + 90), owner: ME })),

  'Network Access Policy': [
    { name: 'No internet', policy_name: 'No internet', rules: [] },
    { name: 'ERP and bank APIs', policy_name: 'ERP and bank APIs', rules: [{ host_or_cidr: 'erp.acme.example', port_range: '443', protocol: 'https' }, { host_or_cidr: 'api.gulfbank.example', port_range: '443', protocol: 'https' }] },
    { name: 'Internal network', policy_name: 'Internal network', rules: [{ host_or_cidr: '10.20.0.0/16', port_range: '22', protocol: 'tcp' }, { host_or_cidr: '10.20.0.0/16', port_range: '80-443', protocol: 'https' }] },
    { name: 'Shipping carriers', policy_name: 'Shipping carriers', rules: [{ host_or_cidr: 'api.fastship.example', port_range: '443', protocol: 'https' }] },
  ].map((p, i) => ({ ...p, modified: ago(i * 500 + 120), owner: ME })),

  'SSH Connection': [
    { name: 'warehouse-gw', display_name: 'Warehouse gateway', enabled: 1, host: '10.20.4.12', port: 22, username: 'huf', auth_method: 'Private Key', host_key_verification: 'Strict', host_key_fingerprint: 'SHA256:q3Y1xV0r8m2Kc7Lw9pE4tN6bH5sJ2aF1dG8hR0uZ', host_key_type: 'ssh-ed25519', host_key_enrolled_by: 'omar@acme.example', host_key_enrolled_on: ago(20000), last_tested_on: ago(35), last_test_status: 'Success', key_rotated_on: ago(40000) },
    { name: 'reports-db', display_name: 'Reports server', enabled: 1, host: 'reports.internal.acme.example', port: 2222, username: 'analyst', auth_method: 'Private Key', host_key_verification: 'Strict', host_key_fingerprint: 'SHA256:mN4pQ8rT2vX6yZ0aB3cD7eF1gH5iJ9kL2mN6oP0q', host_key_type: 'ecdsa-sha2-nistp256', host_key_enrolled_by: ME, host_key_enrolled_on: ago(9000), last_tested_on: ago(240), last_test_status: 'Success' },
    { name: 'legacy-pos', display_name: 'Legacy POS box', enabled: 0, host: '192.168.40.7', port: 22, username: 'pos', auth_method: 'Password', host_key_verification: 'Trust on first use', last_tested_on: ago(4000), last_test_status: 'Failed', last_error: 'Connection timed out after 10 s' },
  ].map((p, i) => ({ ...p, modified: ago(i * 600 + 150), owner: ME })),
};
