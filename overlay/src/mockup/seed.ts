/** Curated seed data for the screens that appear most in videos. Everything else is synthesized. */
import { ago } from './synth';

export const ME = 'maya@acme.example';

const agent = (i: number, agent_name: string, description: string, provider: string, model: string, extra = {}) => ({
  name: agent_name, agent_name, description, provider, model, provider_brand: provider,
  disabled: 0, allow_chat: 1, temperature: 0.4, top_p: 1, persist_conversation: 1, agent_modality: 'Text',
  instructions: `You are ${agent_name}. ${description}`, owner: ME, creation: ago(60 * 24 * (20 - i)), modified: ago(30 * i + 5),
  agent_tool: [], agent_knowledge: [], agent_skill: [], starter_prompts: [], is_scheduled: 0, is_doc_event: 0,
  ...extra,
});

const BASE: Record<string, Record<string, unknown>[]> = {
  User: [{ name: ME, email: ME, full_name: 'Maya Rahman', first_name: 'Maya', user_image: '', enabled: 1, user_type: 'System User', roles: [{ role: 'System Manager' }] }],
  Agent: [
    agent(1, 'Sales Assistant', 'Answers pricing questions and drafts quotations from ERPNext.', 'OpenAI', 'gpt-5.1'),
    agent(2, 'Invoice Reconciler', 'Matches bank lines to open invoices and flags mismatches.', 'Anthropic', 'claude-sonnet-5-5', { is_scheduled: 1, scheduled_interval: 'Daily' }),
    agent(3, 'Support Triage', 'Reads new tickets, tags priority and suggests a reply.', 'Google', 'gemini-3-pro', { is_doc_event: 1, doc_event: 'after_insert', reference_doctype: 'Issue' }),
    agent(4, 'Lead Qualifier', 'Scores inbound leads and books discovery calls.', 'OpenAI', 'gpt-5.1-mini'),
    agent(5, 'HR Onboarding', 'Walks new hires through policies and first-week tasks.', 'Anthropic', 'claude-haiku-5-5', { agent_modality: 'Both' }),
    agent(6, 'Weekly Digest', 'Sends leadership a Monday summary of sales, cash and support.', 'OpenAI', 'gpt-5.1', { is_scheduled: 1, scheduled_interval: 'Weekly' }),
  ],
  'AI Provider': ['OpenAI', 'Anthropic', 'Google', 'Groq'].map((p, i) => ({ name: p, provider_name: p, enabled: 1, modified: ago(i * 400) })),
  'AI Model': [
    ['gpt-5.1', 'OpenAI'], ['gpt-5.1-mini', 'OpenAI'], ['claude-sonnet-5-5', 'Anthropic'], ['claude-haiku-5-5', 'Anthropic'],
    ['gemini-3-pro', 'Google'], ['llama-4-70b', 'Groq'],
  ].map(([m, p]) => ({ name: m, model_name: m, provider: p, enabled: 1 })),
  'Agent Conversation': [
    ['Q4 pricing for Al Noor Trading', 'Sales Assistant', 4],
    ['Unmatched bank lines this week', 'Invoice Reconciler', 55],
    ['Ticket #4821 refund request', 'Support Triage', 130],
    ['Draft quotation for 40 laptops', 'Sales Assistant', 600],
    ['Onboarding plan for Daniel', 'HR Onboarding', 1500],
    ['Monday leadership digest', 'Weekly Digest', 3000],
  ].map(([title, agentName, m], i) => ({
    name: `CONV-${1001 + i}`, title, agent: agentName, owner: ME, user: ME, is_active: 1, total_messages: 6 + i,
    creation: ago((m as number) + 30), modified: ago(m as number), channel: 'Chat',
  })),
  'Agent Message': [
    ['user', 'What is our best price for 40 Dell Latitude 7450 laptops for Al Noor Trading?', 9],
    ['agent', 'Al Noor Trading is on the **Gold** price list. For 40 × Dell Latitude 7450:\n\n| Item | Qty | Rate | Amount |\n|---|---|---|---|\n| Dell Latitude 7450 | 40 | AED 4,150 | AED 166,000 |\n| Volume discount (6%) | | | − AED 9,960 |\n| **Total** | | | **AED 156,040** |\n\nStock is available in the Dubai warehouse (52 units). Shall I draft the quotation?', 8],
    ['user', 'Yes, draft it and add 3-year warranty.', 6],
    ['agent', 'Done. Quotation **SAL-QTN-2026-00418** is saved as a draft with the 3-year ProSupport warranty line added (AED 12,400). Total is now **AED 168,440**. I can email it to Khalid at Al Noor when you are ready.', 5],
  ].map(([role, content, m], i) => ({
    name: `MSG-${2001 + i}`, conversation: 'CONV-1001', role, kind: 'Message', content, agent: 'Sales Assistant',
    creation: ago(m as number), modified: ago(m as number), owner: ME, is_agent_message: role === 'agent' ? 1 : 0,
  })),
  'Flow Definition': ['Lead to Quotation', 'Invoice Approval', 'Ticket Escalation', 'New Hire Setup'].map((t, i) => ({
    name: `FLOW-${101 + i}`, title: t, flow_name: t, status: i === 3 ? 'Draft' : 'Active', modified: ago(i * 300 + 20), owner: ME,
  })),
};

/**
 * Area seeds (seed/<area>.ts, each `export default { Doctype: rows }`). For a DocType seeded by any area, the
 * area rows replace BASE; rows from several areas are combined, first one wins on a duplicate `name`.
 */
const AREAS = import.meta.glob('./seed/*.ts', { eager: true, import: 'default' }) as Record<string, Record<string, Record<string, unknown>[]>>;
const combined: Record<string, Record<string, unknown>[]> = {};
for (const area of Object.values(AREAS)) {
  for (const [doctype, rows] of Object.entries(area)) {
    const list = (combined[doctype] ??= []);
    const names = new Set(list.map((r) => r.name));
    for (const r of rows) if (!names.has(r.name)) { list.push(r); names.add(r.name); }
  }
}
export const SEED: Record<string, Record<string, unknown>[]> = { ...BASE, ...combined };
