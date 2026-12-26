/** Built-in handlers for the agents area: the agent settings form, its Try it panel and dialogs. */
import type { Ctx, MethodFn, Row } from '../types';
import { ago } from '../synth';
import { PAGES } from './pages';

/** The agent a request is about: the param, else the /agents/<name> route the page is on. */
function agentOf(p: Row): string | undefined {
  const v = p.agent_name ?? p.agent;
  if (typeof v === 'string' && v) return v;
  const m = location.pathname.match(/\/agents\/([^/]+)/);
  return m && m[1] !== 'new' ? decodeURIComponent(m[1]) : undefined;
}

function findAgent(c: Ctx, name: string | undefined): Row | undefined {
  const all = c.docs('Agent');
  return all.find((r) => r.name === name) ?? (name ? undefined : all[0]);
}

const iso = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

const AUTOMATIONS: Record<string, Array<[string, string, string, number]>> = {
  'Sales Assistant': [['Quote follow-up reminder', 'Schedule', 'Active', 600], ['New web enquiry', 'Doc Event', 'Active', 45]],
  'Invoice Reconciler': [['Nightly bank reconciliation', 'Schedule', 'Active', 300]],
  'Support Triage': [['Triage new Issue', 'Doc Event', 'Active', 12], ['Zendesk webhook', 'Webhook', 'Active', 90]],
  'Lead Qualifier': [['Score new Lead', 'Doc Event', 'Active', 30]],
  'Weekly Digest': [['Monday leadership digest', 'Schedule', 'Active', 2900]],
};
const TRIGGER_OF: Record<string, string> = {};
Object.values(AUTOMATIONS).flat().forEach(([n, t]) => { TRIGGER_OF[n] = t; });

const DRAFT_REPLY = `Al Noor Trading is on the Gold price list. 40 x Dell Latitude 7450 at AED 4,150 = AED 166,000. With the 6% volume discount the total is AED 156,040.

52 units are in stock in Dubai, so delivery can be in 2 working days. Shall I draft the quotation?`;

export const AGENTS: Record<string, MethodFn> = {
  'huf.ai.agent.config_api.get_agent_section': (p, _s, c) => {
    const name = agentOf(p);
    // Unknown names (a just-duplicated or just-created agent) open as a copy of the first agent.
    const first = c.docs('Agent')[0];
    const a = findAgent(c, name) ?? (first
      ? { ...first, name, agent_name: name === 'AGEN-NEW' ? `${first.agent_name} (copy)` : name, last_run: null, total_run: 0, modified: ago(0) }
      : { name, agent_name: name, modified: ago(5) });
    return { name: a.name, section: p.section, modified: a.modified, values: a };
  },
  'huf.ai.agent.agent_form_api.get_workspace_default_model': () => ({ provider: 'OpenAI', model: 'gpt-5.1' }),
  'huf.ai.agent.agent_form_api.set_workspace_default_model': (p) => ({ provider: p.provider ?? null, model: p.model ?? null }),
  'huf.ai.agent.agent_form_api.run_agent_draft_test': (p) => ({
    success: true, response: DRAFT_REPLY, error: null, agent_run_id: 'RUN-TEST-0042', conversation_id: 'CONV-TEST-0042',
    latency_ms: 2840, tokens: { input: 3120, output: 214, total: 3334 },
    tool_calls: [
      { tool: 'get_customer', tool_args: '{"customer":"Al Noor Trading"}', tool_result: '{"price_list":"Gold","credit_limit":500000}', status: 'Success' },
      { tool: 'get_item_price', tool_args: '{"item_code":"DL-7450","price_list":"Gold"}', tool_result: '{"rate":4150,"currency":"AED"}', status: 'Success' },
      { tool: 'get_stock_balance', tool_args: '{"item_code":"DL-7450"}', tool_result: '{"Dubai":52,"Abu Dhabi":18}', status: 'Success' },
    ],
    prompt: p.prompt,
  }),
  'huf.ai.agent.agent_form_api.get_agent_delete_precheck': (p) => ({
    agent: agentOf(p), counts: { conversations: 214, runs: 1284, automations: 2, triggers: 2 }, has_linked: true, disabled: false,
    can_delete: true, can_archive: true, suggest_archive: true,
    archive_method: 'huf.huf.doctype.agent.agent.archive_agent', delete_method: 'huf.huf.doctype.agent.agent.delete_agent_cascade',
  }),
  'huf.huf.doctype.agent.agent.get_cacheable_models': () => ({ supported: true, alternatives: [] }),
  'huf.ai.skills.api.get_skill_options': (_p, _s, c) =>
    c.docs('Skill').map((r) => ({ value: r.name, label: r.title ?? r.name, description: r.description })),
  'huf.ai.decision.api.get_decision_capabilities': (_p, _s, c) => ({
    user: c.user.name, capabilities: { 'decision.run': true, 'decision.author': true, 'decision.admin': true },
    can_run: true, can_author: true, can_admin: true, runtime_enabled: true,
  }),
  'huf.ai.decision.api.get_binding_stats': (p, _s, c) => {
    const a = findAgent(c, agentOf(p));
    const rows = (a?.decision_bindings as Row[] | undefined) ?? [];
    return {
      agent: a?.name, bindings: rows.map((b, i) => ({
        binding_id: b.name, surface: b.surface, policy: b.policy, mode: b.mode, enabled: b.enabled ?? 1,
        stats: { calls: 1840 - i * 900, fallback_rate: 0.02 + i * 0.03, p95_latency_ms: 120 + i * 60, shadow_agreement: b.mode === 'Shadow' ? 0.91 : null, advise_followed_rate: null },
      })),
    };
  },
  'huf.ai.automation.api.list_automations': (p, s, c) => {
    const agent = agentOf(p);
    if (!agent) return PAGES['huf.ai.automation.api.list_automations']?.(p, s, c) ?? [];
    if (s === 'empty') return [];
    return (AUTOMATIONS[agent] ?? []).map(([automation_name, , status, m], i) => ({
      name: automation_name, automation_name, status, disabled: 0, agent, action_type: 'Run Agent',
      last_execution: ago(m), last_run: ago(m), next_execution: ago(-(60 * 24 - m)), total_runs: 120 - i * 40, last_status: 'Completed',
    }));
  },
  'huf.ai.automation.api.list_triggers': (p, s, c) => {
    const name = String(p.automation ?? '');
    if (!TRIGGER_OF[name] && PAGES['huf.ai.automation.api.list_triggers']) return PAGES['huf.ai.automation.api.list_triggers'](p, s, c);
    const type = TRIGGER_OF[name] ?? 'Schedule';
    return [{ name: `TRG-${name || 'x'}`, trigger_name: type, automation: name, trigger_type: type, status: 'Active', disabled: 0 }];
  },
  'huf.ai.automation.api.get_automation_runtime_mode': () => ({ mode: 'new' }),
  'huf.ai.voice.api.list_engines': () => [
    { key: 'elevenlabs', label: 'ElevenLabs Conversational', kind: 'realtime' },
    { key: 'openai_realtime', label: 'OpenAI Realtime', kind: 'realtime' },
    { key: 'pipeline', label: 'Speech pipeline (STT + LLM + TTS)', kind: 'pipeline' },
  ],
  'huf.ai.voice.api.get_config_schema': () => [
    { key: 'voice_id', label: 'Voice', type: 'select', default: 'Rachel', options: ['Rachel', 'Adam', 'Layla', 'Omar'].map((v) => ({ value: v, label: v })) },
    { key: 'stability', label: 'Stability', type: 'number', default: 0.5, help_text: 'Lower is more expressive, higher is steadier.' },
    { key: 'interruptible', label: 'Let callers interrupt', type: 'boolean', default: true },
  ],
  'huf.api.remote_sites.get_agent_remote_sites': (p) => (agentOf(p) === 'Sales Assistant' ? [{
    site: 'RS-001', site_name: 'acme-dubai.erpnext.com', remote_user: 'sales.bot@acme.example', tier: 'read-only',
    tier_label: 'Read only', revoked: 0, can_manage: 1, credential: 'RSC-001', bound_at: iso(9000),
  }] : []),
};
