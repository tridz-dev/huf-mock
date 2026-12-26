/**
 * Seed rows for the agents area, by DocType. Replaces the base seed for the DocTypes listed.
 * Agent rows carry every field the agent settings form reads, so all five tabs render filled in.
 * Names cross-reference: Agent.provider -> AI Provider.name, Agent.model -> AI Model.name,
 * agent_tool[].tool -> Agent Tool Function.name, agent_skill[].skill -> Skill.name,
 * agent_mcp_server[].mcp_server -> MCP Server.name, decision_bindings[].policy -> Decision Policy.name.
 */
import { ago } from '../synth';

const ME = 'maya@acme.example';
type Row = Record<string, unknown>;

const tools = (...names: string[]) => names.map((tool, i) => ({ name: `AT-${i}`, tool, idx: i + 1 }));
const starters = (...texts: string[]) => texts.map((prompt_text, i) => ({ name: `SP-${i}`, prompt_text }));
const knowledge = (...rows: Array<[string, 'Mandatory' | 'Optional', string]>) => rows.map(([knowledge_source, mode, description], i) => ({
  name: `AK-${i}`, knowledge_source, enabled: 1, mode, priority: 10 * (i + 1), max_chunks: 6, token_budget: 3000, description,
}));
const skills = (...rows: Array<[string, string, 'Mandatory' | 'Optional']>) => rows.map(([skill, skill_name, mode], i) => ({
  name: `AS-${i}`, skill, skill_name, mode, auto_load: mode === 'Mandatory' ? 1 : 0, priority: 10 * (i + 1), description: '',
}));
const mcp = (...servers: string[]) => servers.map((mcp_server, i) => ({ name: `AM-${i}`, mcp_server, enabled: 1 }));

const base = (i: number, agent_name: string, description: string, provider: string, model: string, extra: Row = {}): Row => ({
  name: agent_name, agent_name, description, provider, model, disabled: 0, is_system: 0,
  allow_chat: 1, persist_conversation: 1, persist_user_history: 0, agent_modality: 'Text',
  temperature: 0.7, top_p: 1, prompt_mode: 'Local', summary_prompt_mode: 'Local',
  instructions: `You are ${agent_name}. ${description}`,
  owner: ME, creation: ago(60 * 24 * (40 - i)), modified: ago(30 * i + 5),
  last_run: ago(9 + i * 37), total_run: [1284, 642, 2210, 318, 95, 52, 12, 4120][i - 1] ?? 0,
  agent_color: ['#2563eb', '#16a34a', '#d97706', '#9333ea', '#db2777', '#0891b2', '#64748b', '#475569'][i - 1],
  agent_tool: [], agent_knowledge: [], agent_skill: [], agent_mcp_server: [], starter_prompts: [], default_plan: [],
  allowed_users: [], allowed_roles: [{ role: 'Sales User' }], allow_all_users: 0, allow_guest: false,
  allowed_models: [], decision_bindings: [], ssh_connections: [],
  show_tool_execution_details: 1, run_immediately: 1, autonaming_of_conversation_title: 1, allow_ask_user: 1, allow_rich_elements: 1,
  enable_memory: 0, reasoning_mode: 'Auto', reasoning_effort: 'Auto', reasoning_summary: 'None',
  max_turns: 12, history_limit: 30, max_knowledge_tokens: 6000, context_strategy: 'FIFO',
  desktop_access_cli: 'ask', desktop_access_files: 'allowed', desktop_access_skills: 'allowed', desktop_access_local_mcp: 'ask',
  desktop_access_browser: 'ask', desktop_access_installs: 'off', desktop_access_processes: 'off', conversation_data_api_permission: 'Read',
  ...extra,
});

const SALES_INSTRUCTIONS = `You are the Sales Assistant for Acme Trading LLC, working inside ERPNext.

## What you do
- Answer pricing, stock and delivery questions for customers and the sales team.
- Draft quotations in ERPNext using the customer's price list and current stock.
- Suggest upsells (warranty, accessories) only when they fit the request.

## How you work
1. Always look up the customer first and use their price list (Gold, Silver or Standard).
2. Check stock in the Dubai and Abu Dhabi warehouses before promising a delivery date.
3. Apply the volume discount policy from the Pricing policy knowledge source. Never exceed 8% without approval.
4. Save quotations as drafts. Never submit or email without the user saying so.

## Tone
Short, friendly and precise. Show prices in AED in a table. Ask one clarifying question when the request is ambiguous.`;

const Agent: Row[] = [
  base(1, 'Sales Assistant', 'Answers pricing questions and drafts quotations from ERPNext.', 'OpenAI', 'gpt-5.1', {
    instructions: SALES_INSTRUCTIONS, agent_modality: 'Both', temperature: 0.2, context_strategy: 'Summarize', summary_model: 'gpt-5.1-mini', summary_ratio: 0.3, reasoning_budget_tokens: 4096, summary_prompt: 'Summarise the conversation so far: customer, items, quantities, prices agreed and open questions.',
    agent_tool: tools('get_customer', 'get_item_price', 'get_stock_balance', 'create_quotation', 'send_email', 'run_report'),
    agent_knowledge: knowledge(
      ['Pricing policy', 'Mandatory', 'Discount bands, approval limits and payment terms.'],
      ['Product catalogue 2026', 'Optional', 'Specs and list prices for every laptop, monitor and accessory.'],
      ['ERPNext Items', 'Optional', 'Live item master: codes, UoM and warehouse stock.'],
    ),
    agent_skill: skills(['quotation-writer', 'Quotation writer', 'Mandatory'], ['price-negotiation', 'Price negotiation', 'Optional']),
    agent_mcp_server: mcp('HubSpot CRM', 'Google Workspace'),
    starter_prompts: starters(
      'Best price for 40 Dell Latitude 7450 for Al Noor Trading?',
      'Draft a quotation for Gulf Retail Co with 3-year warranty',
      'Which items are low in stock in Dubai?',
    ),
    allowed_models: [
      { name: 'AMR-1', provider: 'Anthropic', model: 'claude-sonnet-5-5', enable_auto_routing: 1, routing_description: 'Long contract or tender documents', priority: 1 },
      { name: 'AMR-2', provider: 'Google', model: 'gemini-3-flash', enable_auto_routing: 1, routing_description: 'Quick stock and price lookups', priority: 2 },
    ],
    decision_bindings: [
      { name: 'DB-1', surface: 'Tool Selection', policy: 'Quote approval guard', mode: 'Enforce', latency_budget_ms: 300, priority: 100, enabled: 1, expose_as_tool: 0 },
      { name: 'DB-2', surface: 'Model Routing', policy: 'Cost-aware routing', mode: 'Shadow', latency_budget_ms: 150, priority: 100, enabled: 1, expose_as_tool: 0 },
    ],
    allowed_users: [{ user: 'omar@acme.example' }, { user: 'priya@acme.example' }],
    allowed_roles: [{ role: 'Sales User' }, { role: 'Sales Manager' }],
    enable_memory: 1, memory_policy: 'Customer preferences', enable_memory_search_tool: 1, enable_memory_write_tool: 1,
    enable_prompt_caching: 1, prompt_cache_mode: 'Auto', cache_system_message: 1,
    enable_conversation_data: 1, inject_conversation_data: 1,
    reasoning_mode: 'On', reasoning_effort: 'Medium', reasoning_summary: 'Concise',
    voice_enabled: 1, voice_engine: 'elevenlabs', voice_language: 'en',
    voice_greeting: 'Hi, this is the Acme sales desk. What can I price for you today?',
    voice_config: JSON.stringify({ voice_id: 'Rachel', stability: 0.5 }),
    tts_model: 'eleven-multilingual-v3', tts_voice: 'Rachel', stt_model: 'gpt-4o-transcribe',
    image_generation_model: 'gpt-image-1',
    embed_enabled: 1, publishable_key: 'pk_live_acme_7f3a92c1d4', allowed_origins: 'https://acme.example\nhttps://shop.acme.example',
    allow_file_upload: 1, enable_ocr: 1, max_upload_size_mb: 25,
    allow_document_artifacts: 1, enable_multi_run: 0,
    default_plan: [
      { name: 'DP-1', step_index: 1, status: 'pending', instruction: 'Look up the customer and their price list', output_ref: 'customer' },
      { name: 'DP-2', step_index: 2, status: 'pending', instruction: 'Check stock for every requested item', output_ref: 'stock' },
      { name: 'DP-3', step_index: 3, status: 'pending', instruction: 'Draft the quotation and share the total', output_ref: 'quotation' },
    ],
    allow_code_execution: 1, execution_profile: 'Python sandbox',
  }),
  base(2, 'Invoice Reconciler', 'Matches bank lines to open invoices and flags mismatches.', 'Anthropic', 'claude-sonnet-5-5', {
    agent_tool: tools('get_bank_transactions', 'get_open_invoices', 'create_payment_entry', 'run_report'),
    agent_knowledge: knowledge(['Finance close checklist', 'Mandatory', 'Month-end steps and tolerances.']),
    agent_skill: skills(['bank-reconciliation', 'Bank reconciliation', 'Mandatory']),
    allowed_roles: [{ role: 'Accounts User' }, { role: 'Accounts Manager' }],
    starter_prompts: starters('Reconcile yesterday\'s Emirates NBD statement', 'List unmatched lines over AED 10,000'),
    enable_prompt_caching: 1, allow_chat: 1, temperature: 0.2,
  }),
  base(3, 'Support Triage', 'Reads new tickets, tags priority and suggests a reply.', 'Google', 'gemini-3-pro', {
    agent_tool: tools('get_issue', 'update_issue', 'search_knowledge', 'send_email'),
    agent_knowledge: knowledge(['Support handbook', 'Mandatory', 'Tone, SLAs and refund rules.']),
    agent_skill: skills(['ticket-triage', 'Ticket triage', 'Mandatory']),
    agent_mcp_server: mcp('Zendesk'),
    allowed_roles: [{ role: 'Support Team' }], allow_guest: true, embed_enabled: 1, publishable_key: 'pk_live_acme_support_19bd',
    starter_prompts: starters('Triage the 10 newest tickets', 'Draft a reply to ticket #4821'),
  }),
  base(4, 'Lead Qualifier', 'Scores inbound leads and books discovery calls.', 'OpenAI', 'gpt-5.1-mini', {
    agent_tool: tools('get_lead', 'update_lead', 'create_event'),
    agent_mcp_server: mcp('HubSpot CRM'),
    agent_skill: skills(['lead-scoring', 'Lead scoring', 'Mandatory']),
    starter_prompts: starters('Score this week\'s new leads', 'Book a call with the top 3 leads'),
  }),
  base(5, 'HR Onboarding', 'Walks new hires through policies and first-week tasks.', 'Anthropic', 'claude-haiku-5-5', {
    agent_modality: 'Both', agent_knowledge: knowledge(['HR policies', 'Mandatory', 'Leave, expenses and code of conduct.']),
    agent_tool: tools('get_employee', 'create_todo'), allowed_roles: [{ role: 'Employee' }], allow_all_users: 1,
    voice_enabled: 1, voice_engine: 'elevenlabs', voice_greeting: 'Welcome to Acme! Ask me anything about your first week.',
    starter_prompts: starters('What do I need to do in my first week?', 'How do I claim travel expenses?'),
  }),
  base(6, 'Weekly Digest', 'Sends leadership a Monday summary of sales, cash and support.', 'OpenAI', 'gpt-5.1', {
    agent_tool: tools('run_report', 'send_email'), allow_chat: 0, persist_conversation: 0,
  }),
  base(7, 'Collections Follow-up', 'Chases overdue invoices with polite, escalating reminders.', 'Mistral', 'mistral-large-3', {
    agent_tool: tools('get_open_invoices', 'send_email'), disabled: 1,
  }),
  base(8, 'Ops Concierge', 'Answers internal questions about Huf itself. Built in.', 'Groq', 'llama-4-70b', {
    is_system: 1, allow_all_users: 1,
  }),
];

const prov = (name: string, provider_brand: string, extra: Row = {}): Row => ({
  name, provider_name: name, provider_brand, enabled: 1, is_local_llm: 0, api_base_url: '',
  provider_mode: 'API', billing_mode: 'API', api_key: '••••••••', modified: ago(600), creation: ago(90000), ...extra,
});

const AIProvider: Row[] = [
  prov('OpenAI', 'openai'), prov('Anthropic', 'anthropic'), prov('Google', 'google'), prov('Mistral', 'mistral'),
  prov('Groq', 'groq'), prov('OpenRouter', 'openrouter'), prov('ElevenLabs', 'elevenlabs'),
  prov('Ollama', 'ollama', { is_local_llm: 1, provider_mode: 'Local Endpoint', billing_mode: 'Local', api_base_url: 'http://10.0.4.12:11434' }),
];

const model = (name: string, provider: string, modalities: string, input: number | null, output: number | null, cached: number | null = null): Row => ({
  name, model_name: name, provider, modalities, enabled: 1, use_custom_pricing: 0, price_source: 'provider_price',
  input_cost_per_1m_tokens: input, output_cost_per_1m_tokens: output, cached_input_cost_per_1m_tokens: cached,
  modified: ago(800), creation: ago(80000),
});

const AIModel: Row[] = [
  model('gpt-5.1', 'OpenAI', 'Text,Image Input', 1.25, 10, 0.125),
  model('gpt-5.1-mini', 'OpenAI', 'Text', 0.25, 2, 0.025),
  model('gpt-image-1', 'OpenAI', 'Image', 5, 40),
  model('gpt-4o-transcribe', 'OpenAI', 'Transcription', 2.5, 10),
  model('claude-sonnet-5-5', 'Anthropic', 'Text,Image Input', 3, 15, 0.3),
  model('claude-haiku-5-5', 'Anthropic', 'Text', 1, 5, 0.1),
  model('gemini-3-pro', 'Google', 'Text,Image Input', 2, 12, 0.2),
  model('gemini-3-flash', 'Google', 'Text', 0.3, 2.5, 0.03),
  model('mistral-large-3', 'Mistral', 'Text', 2, 6),
  model('llama-4-70b', 'Groq', 'Text', 0.59, 0.79),
  model('eleven-multilingual-v3', 'ElevenLabs', 'Text-to-Speech', null, null),
  model('qwen3-32b', 'Ollama', 'Text', null, null),
];

const fn = (name: string, description: string, types: string, reference_doctype = '', tool_type = 'ERPNext'): Row => ({
  name, tool_name: name, description, types, reference_doctype, tool_type, service: '', function_path: '',
  modified: ago(2000), creation: ago(70000), owner: ME,
});

const AgentToolFunction: Row[] = [
  fn('get_customer', 'Look up a customer with price list, credit limit and contacts.', 'Get Document', 'Customer'),
  fn('get_item_price', 'Get the rate for an item on a given price list.', 'Get List', 'Item Price'),
  fn('get_stock_balance', 'Current stock per warehouse for one or more items.', 'Get List', 'Bin'),
  fn('create_quotation', 'Create a draft Quotation with items, taxes and terms.', 'Create Document', 'Quotation'),
  fn('send_email', 'Send an email from the shared sales mailbox.', 'Custom Function', '', 'Communication'),
  fn('run_report', 'Run a saved ERPNext report and return the rows.', 'Custom Function', '', 'Reports'),
  fn('get_bank_transactions', 'Unreconciled bank transactions for an account.', 'Get List', 'Bank Transaction'),
  fn('get_open_invoices', 'Outstanding sales invoices with due dates.', 'Get List', 'Sales Invoice'),
  fn('create_payment_entry', 'Create a draft Payment Entry against invoices.', 'Create Document', 'Payment Entry'),
  fn('get_issue', 'Read a support Issue with its history.', 'Get Document', 'Issue'),
  fn('update_issue', 'Set priority, status and tags on an Issue.', 'Update Document', 'Issue'),
  fn('search_knowledge', 'Search the attached knowledge sources.', 'Custom Function', '', 'Knowledge'),
  fn('get_lead', 'Read a Lead with source and notes.', 'Get Document', 'Lead'),
  fn('update_lead', 'Update a Lead score and status.', 'Update Document', 'Lead'),
  fn('create_event', 'Book a calendar Event with attendees.', 'Create Document', 'Event'),
  fn('get_employee', 'Read an Employee record.', 'Get Document', 'Employee'),
  fn('create_todo', 'Assign a ToDo to a user.', 'Create Document', 'ToDo'),
];

const skill = (name: string, title: string, description: string, source_type: string, skill_category: string, extra: Row = {}): Row => ({
  name, skill_name: name, title, description, source_type, status: 'Active', skill_category, version: '1.2.0', author: 'Acme Ops',
  auto_load: 0, publish_over_mcp: 0, modified: ago(3000), creation: ago(60000), owner: ME,
  instructions: `# ${title}\n\n${description}\n\n1. Gather the facts from ERPNext first.\n2. Follow the policy in the attached knowledge.\n3. Show the result in a short table.`,
  skill_tools: [], skill_knowledge: [], skill_prompts: [], skill_mcp_servers: [], skill_files: [], ...extra,
});

const Skill: Row[] = [
  skill('quotation-writer', 'Quotation writer', 'Builds clean ERPNext quotations with the right price list, taxes and terms.', 'Local', 'Sales', {
    skill_knowledge: [{ knowledge_source: 'Pricing policy', mode: 'Mandatory' }], skill_tools: [{ tool: 'create_quotation' }],
  }),
  skill('price-negotiation', 'Price negotiation', 'Counters discount requests inside approved bands and explains the trade-offs.', 'Git', 'Sales', { source_url: 'https://github.com/acme/agent-skills' }),
  skill('bank-reconciliation', 'Bank reconciliation', 'Matches statement lines to invoices and payments with tolerance rules.', 'App Provided', 'Finance', { provider_app: 'huf' }),
  skill('ticket-triage', 'Ticket triage', 'Tags priority, category and sentiment, then drafts a first reply.', 'Local', 'Support'),
  skill('lead-scoring', 'Lead scoring', 'Scores leads on fit and intent using firmographics and activity.', 'MCP', 'Sales', { source_mcp_server: 'HubSpot CRM' }),
  skill('meeting-notes', 'Meeting notes', 'Turns transcripts into decisions, owners and dates.', 'Common Destination', 'Productivity', { status: 'Draft' }),
];

const server = (name: string, description: string, server_url: string, toolsList: string[], extra: Row = {}): Row => ({
  name, server_name: name, description, enabled: 1, transport_type: 'http', server_url, auth_type: 'oauth',
  oauth_status: 'Connected', tool_namespace: name.toLowerCase().replace(/\s+/g, '_'), timeout_seconds: 30,
  last_sync: ago(45), enable_auto_sync: 1, auto_sync_interval: 60, modified: ago(400), creation: ago(50000), owner: ME,
  available_tools: JSON.stringify(toolsList),
  tools: toolsList.map((tool_name, i) => ({ name: `MT-${i}`, tool_name, description: `${tool_name.replace(/_/g, ' ')}`, enabled: 1 })),
  custom_headers: [], ...extra,
});

const MCPServer: Row[] = [
  server('HubSpot CRM', 'Contacts, deals and meeting booking in HubSpot.', 'https://mcp.hubspot.com/v1', ['search_contacts', 'get_deal', 'create_note', 'book_meeting']),
  server('Google Workspace', 'Gmail, Calendar and Drive for the sales team.', 'https://mcp.acme.example/google', ['send_mail', 'list_events', 'search_drive']),
  server('Zendesk', 'Tickets and macros from the support desk.', 'https://acme.zendesk.com/mcp', ['get_ticket', 'apply_macro', 'add_comment'], { auth_type: 'api_key', oauth_status: 'Not Connected' }),
  server('Shopify', 'Orders and inventory from the online shop.', 'https://shop.acme.example/mcp', ['get_order', 'list_products'], { enabled: 0 }),
];

const policy = (name: string, description: string, surface: string): Row => ({
  name, policy_name: name, description, surface, status: 'Active', version: 3, modified: ago(1200), creation: ago(40000), owner: ME,
});

const DecisionPolicy: Row[] = [
  policy('Quote approval guard', 'Blocks quotation tools above 8% discount until a manager approves.', 'Tool Selection'),
  policy('Cost-aware routing', 'Sends short lookups to a cheaper model.', 'Model Routing'),
  policy('Refund risk check', 'Flags refund replies that break policy.', 'Output Verification'),
];

const prompt = (name: string, title: string, description: string, tags: string, version = 1): Row => ({
  name, title, slug: name, description, is_active: 1, is_system: 0, visibility: 'Workspace', tags, version, is_latest: 1,
  prompt_group: title, modified: ago(version * 700), creation: ago(30000), owner: ME,
  content: `You are a helpful assistant for Acme Trading. ${description}`,
});

const AgentPrompt: Row[] = [
  prompt('sales-desk-voice', 'Sales desk voice', 'Friendly, precise tone for customer-facing sales replies.', 'sales,tone', 4),
  prompt('erpnext-analyst', 'ERPNext analyst', 'Read reports, explain variances and cite document numbers.', 'finance,erpnext', 2),
  prompt('support-first-reply', 'Support first reply', 'Acknowledge, restate the issue and give a next step within SLA.', 'support', 3),
  prompt('hr-policy-guide', 'HR policy guide', 'Answer from HR policies only and link the source section.', 'hr', 1),
];

export default {
  Agent,
  'AI Provider': AIProvider,
  'AI Model': AIModel,
  'Agent Tool Function': AgentToolFunction,
  'Agent Tool Type': ['ERPNext', 'Communication', 'Reports', 'Knowledge'].map((n) => ({ name: n, name1: n })),
  Skill,
  'MCP Server': MCPServer,
  'Decision Policy': DecisionPolicy,
  'Agent Prompt': AgentPrompt,
  'Memory Policy': [{ name: 'Customer preferences', policy_name: 'Customer preferences' }, { name: 'Default', policy_name: 'Default' }],
  'Execution Profile': [{ name: 'Python sandbox', profile_name: 'Python sandbox' }],
  'SSH Connection': [],
  'Agent Procedure Binding': [
    { name: 'APB-1', agent: 'Sales Assistant', target_type: 'Procedure', procedure: 'Price check', procedure_id: 'price-check', version: 2, enabled: 1, priority: 10 },
    { name: 'APB-2', agent: 'Sales Assistant', target_type: 'Flow', flow: 'FLOW-101', flow_version: 3, enabled: 1 },
    { name: 'APB-3', agent: 'Support Triage', target_type: 'Flow', flow: 'FLOW-103', flow_version: 1, enabled: 1 },
  ],
} as Record<string, Record<string, unknown>[]>;
