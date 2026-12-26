/** Built-in handlers for the pages area: hub, dashboard, executions, run detail, members, roles and settings. */
import type { MethodFn, Row } from '../types';
import { ago } from '../synth';

const iso = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();
const empty = (s: string) => s === 'empty';

const run = (c: Parameters<MethodFn>[2], name: unknown): Row | undefined =>
  c.docs('Agent Run').find((r) => r.name === name) ?? c.docs('Agent Run')[0];

const ROLES = [
  ['Huf Admin', 'Full control: settings, members, billing and every agent and flow.', 1, 'System Manager', ['*']],
  ['Huf Builder', 'Builds and publishes agents, flows, knowledge and automations.', 1, 'Huf Builder',
    ['agent.use', 'agent.create', 'agent.edit', 'flows.use', 'flows.edit', 'knowledge.manage', 'chat.use', 'executions.view']],
  ['Huf Editor', 'Edits agents and prompts the team already has; cannot publish flows.', 0, 'Huf Editor',
    ['agent.use', 'agent.edit', 'chat.use', 'prompts.edit', 'executions.view']],
  ['Huf User', 'Chats with the agents shared with them.', 1, 'Huf User', ['agent.use', 'chat.use']],
] as const;

const CAPABILITIES: Record<string, string> = {
  'agent.use': 'Chat with and run agents',
  'agent.create': 'Create new agents',
  'agent.edit': 'Edit agent instructions, tools and knowledge',
  'chat.use': 'Use Chat',
  'flows.use': 'Run flows',
  'flows.edit': 'Build and publish flows',
  'knowledge.manage': 'Add and remove knowledge sources',
  'prompts.edit': 'Edit the prompt library',
  'executions.view': 'See executions and analytics',
  'system.settings.manage': 'Change workspace settings',
  'system.integrations.manage': 'Connect gateways and integrations',
  'developer.keys.manage': 'Create API keys',
};

const USERS = [
  ['maya@acme.example', 'Maya Rahman', 'Huf Admin', 1, 90000],
  ['omar@acme.example', 'Omar Haddad', 'Huf Builder', 1, 42000],
  ['priya@acme.example', 'Priya Nair', 'Huf Builder', 1, 30000],
  ['lena@acme.example', 'Lena Fischer', 'Huf Editor', 1, 21000],
  ['daniel@acme.example', 'Daniel Okafor', 'Huf User', 1, 4300],
  ['sara@acme.example', 'Sara Ali', 'Huf User', 0, 1500],
] as const;

const SPANS = (r: Row) => {
  const t0 = Date.parse(String(r.start_time).replace(' ', 'T')) || Date.now() - 300_000;
  const at = (ms: number) => new Date(t0 + ms).toISOString();
  const span = (id: string, kind: string, name: string, parent: string | null, from: number, to: number, attrs: Row = {}) =>
    ({ id, kind, name, parent_span_id: parent, status: 'Success', started_at: at(from), ended_at: at(to), duration_ms: to - from, attrs });
  return [
    span('root', 'agent_run', String(r.agent), null, 0, 7800, { model: r.model, provider: r.provider }),
    span('k1', 'knowledge_search', 'Search: Pricing policy', 'root', 120, 540, { hits: 4 }),
    span('l1', 'llm_call', `${r.model} (round 1)`, 'root', 560, 2900, { input_tokens: 3120, output_tokens: 96 }),
    span('t1', 'tool_call', 'get_customer_price_list', 'root', 2920, 3310, { tool: 'get_customer_price_list' }),
    span('t2', 'tool_call', 'get_stock_balance', 'root', 3320, 3700, { tool: 'get_stock_balance' }),
    span('l2', 'llm_call', `${r.model} (round 2)`, 'root', 3720, 7700, { input_tokens: 4410, output_tokens: 312 }),
  ];
};

export const PAGES: Record<string, MethodFn> = {
  // Hub
  'huf.ai.hub_api.get_hub_readiness': () => ({
    orchestrator: { present: true, disabled: false, provider: 'OpenAI', model: 'gpt-5.1', provider_configured: true },
    providers_with_keys: 3, models_available: 6, ready: true, remediation: [],
  }),
  'huf.ai.hub_api.get_provider_status': (_p, s) => (empty(s) ? [] : [
    ['OpenAI', 3], ['Anthropic', 2], ['Google', 1],
  ].map(([n, c]) => ({ name: n, provider_name: n, provider_brand: n, configured: true, is_local_llm: false, model_count: c }))),

  // Dashboard + executions
  'huf.ai.execution_api.get_pending_agent_execution_approvals': () => [],

  // Run detail
  'huf.ai.agent.run_context_api.get_run_context_metrics': (p, _s, c) => {
    const r = run(c, p.run_name ?? p.run ?? p.agent_run);
    const total = Number(r?.input_tokens ?? 6400);
    return {
      segment_tokens: { system: Math.round(total * 0.18), tools: Math.round(total * 0.27), knowledge: Math.round(total * 0.21), history: Math.round(total * 0.24), message: Math.round(total * 0.06), tool_exchange: Math.round(total * 0.04) },
      total_tokens: total, context_window: 400000, prefix_breakpoints: [{ marker: 'system', prefix_hash: '9f2c1a' }, { marker: 'tools', prefix_hash: '4be871' }],
      cache_skipped_unsupported_model: false,
      metrics: { cache_read_share: 0.42, effective_input_multiplier: 0.62, prefix_stability: 'stable', counterfactual_savings: 0.0031 },
    };
  },
  'huf.ai.cost_calculator.snapshot_access.get_run_pricing_snapshot': () => null,
  'huf.ai.decision.api.list_decision_calls': () => [],
  'huf.ai.observability.api.get_trace': (p, s, c) => {
    if (empty(s)) return null;
    const r = run(c, p.run_name);
    if (!r) return null;
    const spans = SPANS(r);
    return { schema_version: 1, trace_id: `tr-${r.name}`, legacy: false, truncated: false, total: spans.length, root_id: 'root', focus_id: 'root', spans };
  },

  // Members and roles
  'huf.ai.permissions_api.get_users': (_p, s) => (empty(s) ? [] : USERS.map(([email, full_name, huf_role, enabled, m]) => ({
    user: email, email, full_name, huf_role, enabled, invited_by: 'maya@acme.example', invited_on: ago(m),
  }))),
  'huf.ai.permissions_api.get_huf_roles': () => ROLES.map(([role_name, description, is_system_role, frappe_role, caps]) => ({
    role_name, description, is_system_role, frappe_role, capabilities: caps[0] === '*' ? Object.keys(CAPABILITIES) : [...caps],
  })),
  'huf.ai.permissions_api.get_capabilities_catalogue': () => CAPABILITIES,

  // Settings
  'huf.huf.doctype.agent_settings.agent_settings.get_global_price_settings': () => ({
    default: 'Automatic', choices: ['Automatic', 'genai-prices', 'models.dev', 'LiteLLM'],
    providers: [{ name: 'OpenAI', setting: 'Automatic' }, { name: 'Anthropic', setting: 'Automatic' }, { name: 'Google', setting: 'models.dev' }],
    counts: { models: 6, global: 5, provider: 1, model: 0, custom: 0 },
  }),
  'huf.ai.price_sync.price_check.list_discrepancies': (_p, s) => (empty(s) ? [] : [
    ['gpt-5.1', 'output', 'genai_prices', 10, 'litellm', 12, 20],
    ['gemini-3-pro', 'input', 'models_dev', 1.25, 'genai_prices', 2, 60],
  ].map(([ai_model, field, active_source, active_rate, other_source, other_rate, diff_pct], i) => ({
    name: `PCHK-${i + 1}`, ai_model, field, active_source, active_rate, other_source, other_rate, diff_pct,
    first_seen: iso(4000 + i * 900), last_seen: iso(60 + i * 30), status: 'Open', resolved_on: null, acknowledged_by: null, active_zero: false,
  }))),
  'huf.ai.plugins.catalogue.get_catalogue': (_p, s) => ({
    configured: true, name: 'Huf extensions', install_mode: 'catalogue', installs_enabled: true,
    plugins: empty(s) ? [] : [
      ['huf-erpnext-pack', 'integration', '1.4.0', 'ERPNext tools: quotations, stock, invoices and customers.', '1.4.0'],
      ['huf-hubspot', 'integration', '0.9.2', 'Sync HubSpot contacts and deals for agents to read.', null],
      ['huf-pdf-tools', 'tool', '2.1.0', 'Read and fill PDF forms from a chat.', null],
    ].map(([id, type, version, summary, installed]) => ({
      id, type, version, summary, publisher: 'Huf', signature: 'signed', revoked: false, compatible: true, installable: true,
      installed_version: installed, installed_status: installed ? 'Active' : null, capabilities_required: { network_origins: [] },
    })),
  }),
  'huf.ai.skills.api.get_skill_destinations': () => [],
};
