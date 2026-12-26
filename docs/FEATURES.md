# Huf feature catalogue (for mockups and demo videos)

Huf is an AI agent platform that runs as a Frappe app (`huf/`) with a React SPA (`frontend/`, served under `/huf`). Every item below was checked against the code on branch `feat/ui-mockup` (head 848c5b5523, December 2026).

**How to use this file**
- Mock only what is listed here as built. If a feature is not here, or is under "Planned / not built" or "Claims to avoid", leave it out of screens and voice-over.
- `Screen:` is the SPA route from `frontend/src/App.tsx` (decision routes are in `frontend/src/pages/decision/routes.tsx`). "no UI (backend)" means there is nothing to show in the SPA, so show it as a result inside another screen.
- `Code:` paths are relative to the repo root. `Mock data:` names the DocTypes or whitelisted methods that feed the screen. Mock seeds and handlers live in `frontend/src/mockup/seed/*` and `frontend/src/mockup/methods/*`.
- Use made-up names only (for example "Northwind Traders", "Asha Rao", "Bluefin Logistics").
- Most power features (memory, code execution, SSH, voice, embed, prompt caching, lazy tools) are **off until enabled** on each agent. Show them switched on only in a scene where an admin turns them on.

---

## 1. Agents and chat

- **Agents** — Named AI workers, each with its own instructions, model, limits and tools. Set as Text, Voice or Both. `Screen:` `/agents`, `/agents/:id` (tabs: General, Behavior, Tools, Skills, Knowledge, Triggers, Procedures, Voice, Permissions, Advanced). `Code:` `huf/huf/doctype/agent/`, `huf/ai/agent/agent_form_api.py`. `Mock data:` Agent, Agent Tool, Agent Skill, Agent Knowledge, Agent Allowed Model.
- **Hub** — Home screen with an ask box, slash commands, recent chats, and a built-in orchestrator agent that sends each request to the right agent. `Screen:` `/`. `Code:` `frontend/src/pages/HubSimplePage.tsx`, `huf/ai/hub_api.py`, `huf/ai/app_seeding/hub_orchestrator.py`. `Mock data:` Agent Chat, Agent, `hub_api` methods.
- **Chat** — Streaming chat with attachments, tool details, rich cards, charts, ask-the-user questions, forks, pins, projects, scheduled chats and trash. `Screen:` `/chat`, `/chat/:chatId`, `/chat/projects`, `/chat/projects/:projectId`, `/chat/scheduled`, `/chat/trash`, `/chat/artifacts`; chat-only `/ui/chat`. `Code:` `frontend/src/pages/ChatPageV2.tsx`, `huf/ai/chat_api.py`, `huf/ai/conversation_fork.py`. `Mock data:` Agent Conversation, Agent Message, Agent Chat, Huf Project, Conversation Pin.
- **Prompt library** — Shared, versioned instructions grouped by category; agents can lock to a version. `Screen:` `/prompts`, `/prompts/:id`. `Code:` `huf/ai/prompt_api.py`, `huf/ai/prompt_resolver.py`. `Mock data:` Agent Prompt, Agent Prompt Category.
- **Summary prompts** — Prompts that control how long chats are summarised to save cost. `Screen:` `/summary-prompts`, `/summary-prompts/:id`. `Code:` `huf/huf/doctype/agent_summary_prompt/`. `Mock data:` Agent Summary Prompt.
- **Starter prompts** — Suggested first questions shown in chat. `Screen:` `/chat` (empty state), agent General tab. `Code:` `huf/huf/doctype/agent_starter_prompt/`. `Mock data:` Agent Starter Prompt.
- **Approvals bell** — Risky tool calls wait for a person to allow or deny. `Screen:` header bell on every page. `Code:` `huf/ai/tool_confirmation/`, `huf/ai/draft_approvals.py`. `Mock data:` Agent Tool Confirmation, Agent Execution Approval, External Action Approval.
- **Message and share views** — Open a single message or a preview on its own page. `Screen:` `/view/:messageId`. `Code:` `frontend/src/pages/PreviewViewPage.tsx`. `Mock data:` Agent Message.
- **Embeddable chat widget** — Put an agent on another website with a publishable key and allowed origins (off by default). `Screen:` agent Advanced tab; public page `/huf/agent_chat` (server page). `Code:` `huf/www/agent_chat.html`, `huf/ai/guest_run.py`. `Mock data:` Agent (embed fields).
- **Conversation retention** — Per-agent rules to archive, trash (30 days) or delete chats. `Screen:` agent Advanced tab, `/chat/trash`. `Code:` `huf/ai/conversation_manager.py`. `Mock data:` Agent, Agent Conversation.

## 2. Playground and testing

- **Playground** — Try one prompt against one or several models side by side, compare answers with a word diff, keep a run ledger and trace. `Screen:` `/playground` (`/console` redirects here). `Code:` `frontend/src/pages/PlaygroundPage.tsx`, `huf/ai/console_api.py`. `Mock data:` `console_api` methods, AI Model, Agent Run.
- **Knowledge test bench** — Ask a question against one knowledge source and see the chunks, scores and citations it returns. `Screen:` `/knowledge/:id/test`. `Code:` `huf/ai/knowledge/testing/`, `huf/ai/knowledge/retrieval/`. `Mock data:` Knowledge Source, Knowledge Retrieval Log.
- **Tool test** — Run a tool from its screen before giving it to an agent. `Screen:` `/agents/:id` Tools tab. `Code:` `huf/ai/tools/connection_test.py`. `Mock data:` Agent Tool Function.

## 3. Knowledge (retrieval)

- **Knowledge sources** — Searchable libraries an agent reads before it answers, with status, chunk count, input count and index size. `Screen:` `/knowledge`, `/knowledge/:id`, `/knowledge/new`. `Code:` `huf/ai/knowledge/`, `docs/architecture/knowledge.md`. `Mock data:` Knowledge Source, Agent Knowledge.
- **Inputs** — Add files, web pages, plain text, PDF, Word, PowerPoint, Excel, CSV and HTML; bulk upload runs in the background with retry and cancel. `Screen:` `/knowledge/:id` (inputs panel). `Code:` `huf/ai/knowledge/extractors/`, `huf/ai/knowledge/bulk_api.py`. `Mock data:` Knowledge Input, Knowledge Ingestion.
- **Chunking** — Built-in, sentence and hierarchical (parent/child) splitting with size and overlap. `Screen:` `/knowledge/:id` settings. `Code:` `huf/ai/knowledge/chunkers/`, `huf/ai/knowledge/parent_store/`. `Mock data:` Knowledge Source, Knowledge Parent Chunk, Knowledge Pipeline Stage.
- **Embeddings** — Choose the embedding provider and model per source. `Screen:` `/knowledge/:id` settings. `Code:` `huf/ai/knowledge/embedding.py`. `Mock data:` Knowledge Source, AI Model.
- **Vector stores** — Built-in SQLite keyword (FTS), SQLite vector and SQLite hybrid; plus adapters for Chroma, pgvector, Qdrant, Weaviate, Pinecone, Redis, FAISS, OpenSearch, Elasticsearch, Couchbase, zvec, an external HTTP store and an external MCP store, with a test-connection button. `Screen:` `/knowledge/:id` settings. `Code:` `huf/ai/knowledge/backends/`. `Mock data:` Knowledge Source.
- **Retrieval quality** — Metadata filters, reranking, scoring, citations and a retrieval log per query. `Screen:` `/knowledge/:id/test`, chat citations. `Code:` `huf/ai/knowledge/rerank/`, `huf/ai/knowledge/citations/`, `huf/ai/knowledge/filters/`. `Mock data:` Knowledge Metadata Field, Knowledge Retrieval Log.
- **Knowledge overview and needs-attention** — One page for library health and a list of sources with failed or stuck inputs. `Screen:` `/knowledge/overview`, `/knowledge/needs-attention`. `Code:` `huf/ai/knowledge/insights/overview.py`. `Mock data:` Knowledge Source, Knowledge Ingestion.
- **ERPNext docs and setup playbook** — Bundled ERPNext reference docs and a setup playbook (company, chart of accounts, items, pricing, Studio pages) seeded as knowledge. `Screen:` `/knowledge`. `Code:` `huf/huf/data/erpnext_docs/`, `huf/huf/data/erpnext_playbook/`, `huf/huf/erpnext_knowledge_seed.py`. `Mock data:` Knowledge Source.

## 4. Memory and learning

- **Memory records** — Facts, preferences and lessons with a scope (conversation, user, role, agent, workspace, site, global), confidence, importance and expiry. `Screen:` `/memory`. `Code:` `huf/ai/memory/`, `docs/architecture/memory.md`. `Mock data:` Memory Record.
- **Memory policies** — Per-agent rules for what may be saved, capture mode (manual by default, suggested, automatic), approval before use, inject mode and budgets. `Screen:` `/memory/policies/:id`. `Code:` `huf/huf/doctype/memory_policy/`. `Mock data:` Memory Policy.
- **Learning from runs** — Memories proposed from finished conversations as drafts for a person to approve; strong memories can be promoted into a knowledge source. `Screen:` `/memory` (draft records). `Code:` `huf/ai/memory/extraction.py`, `huf/ai/memory_tools.py`. `Mock data:` Memory Record (status Draft).

## 5. Voice, speech and meetings

- **Live voice calls** — Realtime spoken conversation with an agent through a provider's realtime model or ElevenLabs, with a greeting and saved call history. `Screen:` voice overlay in `/chat/:chatId`; agent Voice tab. `Code:` `huf/ai/voice/engines/litellm_realtime.py`, `huf/ai/voice/engines/elevenlabs.py`. `Mock data:` Huf Voice Session, Voice Engine, ElevenLabs Settings.
- **Speech to text (STT)** — Transcribe uploaded or recorded audio with Whisper, Groq, Deepgram, Gemini and similar models. `Screen:` mic button in chat, `/settings` Voice / STT tab. `Code:` `huf/ai/audio_service.py`, `huf/ai/transcription_handler.py`. `Mock data:` Agent Settings, Groq Settings, OpenAI Settings.
- **Text to speech (TTS)** — Per-agent TTS voice; agents can reply with a voice note on Telegram. `Screen:` agent Voice tab. `Code:` `huf/ai/gateway_adapters/telegram_voice.py`, `huf/ai/agent/config_api.py`. `Mock data:` Agent (`tts_voice`).
- **OCR** — Read text from scanned images and PDFs (vision models, provider OCR, local fallback) in chat uploads and as an agent tool. `Screen:` agent Behavior tab (file upload and OCR switches), chat attachments. `Code:` `huf/ai/ocr_engine.py`, `huf/install_ocr_tool.py`. `Mock data:` Agent, Agent Tool Function.
- **Meetings** — Record in the browser, upload in chunks, transcribe, summarise, export and chat with an agent about the meeting. `Screen:` `/meetings`, `/meetings/:meetingId/record`, `/meetings/:meetingId`. `Code:` `huf/ai/meetings/`. `Mock data:` Meeting, Meeting Recording Chunk, Meeting Chat Message.

## 6. Tools, skills and MCP

- **Built-in tool library** — Ready tools for Gmail, Google Calendar, Drive, Sheets, Meet, Maps, Places, Chat, Slack, Teams, Telegram, WhatsApp, Messenger, Discord, GitHub, Perplexity, web search (hotels, reviews, YouTube), S3, Raven, Helpdesk, Frappe CRM, ERPNext (documents, CRM, inventory, reports), Frappe Cloud and generic Frappe records. `Screen:` `/agents/:id` Tools tab. `Code:` `huf/ai/tools/`, `docs/reference/tools.generated.md`. `Mock data:` Agent Tool Function, Agent Tool Type.
- **Record, function and HTTP tools** — Let an agent read or write chosen DocTypes (with a guard), call a Python function, or call any web API with saved headers and auth profiles. `Screen:` `/agents/:id` Tools tab. `Code:` `huf/ai/tools/frappe_generic.py`, `huf/ai/tools/doctype_guard.py`, `huf/ai/tools/http_operation/`. `Mock data:` Agent Tool Function, Agent Tool HTTP Header, HTTP Auth Profile.
- **OpenAPI import** — Turn an OpenAPI file into a set of agent tools. `Screen:` `/integrations` area. `Code:` `huf/ai/openapi_import/`. `Mock data:` OpenAPI Import, OpenAPI Import Tool.
- **Integrations and credentials** — Connect a service once and reuse its keys across tools; saved recipients. `Screen:` `/integrations`, `/integrations/:settingId`, `/integration-services`, `/integration-services/:serviceId`. `Code:` `huf/ai/tools/integration/`. `Mock data:` Integration Service, Integration Settings, Integration Credential, Integration Recipient.
- **Skills** — Reusable bundles of instructions, tools, knowledge, files and MCP servers an agent loads when needed; import, export and publish. `Screen:` `/skills`, `/skills/:id`. `Code:` `huf/ai/skills/`. `Mock data:` Skill, Skill Category, Skill File, Skill Tool, Skill Knowledge, Skill Import Log.
- **MCP client** — Connect outside MCP tool servers with headers and OAuth sign-in; tool lists refresh hourly. `Screen:` `/mcp`, `/mcp/:mcpId`. `Code:` `huf/ai/mcp_client.py`, `huf/ai/mcp_oauth.py`. `Mock data:` MCP Server, MCP Server Tool, MCP Server Header.
- **MCP server (publish Huf)** — Publish agents, skills and actions as MCP capabilities for outside clients, with roles and per-client grants. `Screen:` `/mcp` (published tab). `Code:` `huf/ai/external/published/`, `huf/ai/external/gateway.py`. `Mock data:` MCP Published Capability, MCP Capability Client, MCP Capability Role.
- **Remote Frappe sites** — Connect another Frappe site by key so agents can read, draft or build there under a chosen tier (read-only, data, designer, builder) with approvals. `Screen:` `/mcp/connect-site`, `/mcp/remote-sites`. `Code:` `huf/ai/remote_site/`, `huf/api/remote_sites.py`. `Mock data:` Remote Site, Remote Credential, Agent Remote Binding.
- **External agents** — Connect outside agent sessions and stream their events into Huf. `Screen:` no UI (backend). `Code:` `huf/ai/external/`. `Mock data:` External Agent Connection, External Agent Session, External Agent Event.

## 7. Flows, procedures, decisions and orchestration

- **Flow builder** — Drag-and-drop canvas: webhook, schedule and document-event triggers; agent run; tool call; AI router; human approval; condition; transform; for-each; parallel; validate; output. Versions and step-by-step run viewer. `Screen:` `/flows`, `/flows/:flowId`. `Code:` `huf/ai/flow/`, `docs/architecture/flows.md`. `Mock data:` Flow Definition, Flow Version, Agent Flow Run, Flow State.
- **Procedures** — Saved, versioned, approved step recipes with input and output schemas; can be converted from a flow or proposed from a good chat. `Screen:` `/procedures`, `/procedures/:procedureId`. `Code:` `huf/ai/procedure/`. `Mock data:` Agent Procedure, Agent Procedure Step, Agent Procedure Binding, Agent Procedure Run.
- **Decision engine and policies** — Write a decision policy (question, candidates, guardrails), pick a decision model, version it, replay past calls, run evaluation sets and inspect each call. Used for routing, model choice and tool choice. `Screen:` `/decisions`, `/decisions/new`, `/decision-policies/:name`, `/decision-policies/:name/versions`, `/decision-policies/:name/replay`, `/decision-models`, `/decision-models/setup`, `/decision-evals`, `/decision-evals/runs/:run`, `/executions/decisions/:name`. `Code:` `huf/ai/decision/`, `docs/architecture/decision-runtime.md`. `Mock data:` Decision Policy, Decision Policy Version, Decision Model, Decision Deployment, Decision Call, Decision Eval Set, Decision Eval Run.
- **Orchestration plans** — A coordinator agent splits a goal into sub-tasks for other agents, with depth, deadline and spend caps. `Screen:` no UI (backend); show results in `/executions/:runId`. `Code:` `huf/ai/orchestration/`. `Mock data:` Agent Orchestration, Agent Orchestration Plan.

## 8. Automations, triggers and scheduling

- **Agent triggers** — Run an agent on a schedule, on a document event (with a condition), from a webhook, on an app event, or by hand. `Screen:` `/agents/:id` Triggers tab. `Code:` `huf/huf/doctype/agent_trigger/`. `Mock data:` Agent Trigger, Agent Trigger Attachment.
- **Automations** — Named jobs that run an agent with an instruction, as a chosen user, with next run, last error and totals; can open a chat per run and notify the owner. `Screen:` `/automations`, `/automations/:automationId`. `Code:` `huf/ai/automation/`. `Mock data:` Automation, Automation Trigger.
- **Batch jobs** — Send bulk runs to a provider's discounted batch service; results polled every 15 minutes. `Screen:` `/batch-jobs`. `Code:` `huf/ai/batch_poll.py`. `Mock data:` Batch Job.

## 9. Channels and gateways

- **Gateways** — One connection from an agent, flow or solution to a messaging channel, with DM and group policies, pairing, allow lists, routing rules, business hours, holidays, readiness check and test send. Registered channels: WhatsApp, Telegram, Messenger, Instagram, Email, Google Chat, Microsoft Teams, SMS, Slack. `Screen:` `/gateways`, `/gateways/:settingId`. `Code:` `huf/ai/gateway_adapters/registered.py`, `huf/ai/gateway_core/`. `Mock data:` Gateway, Gateway Binding, Gateway Routing Rule, Gateway Access Entry, Gateway Event, Gateway Business Hour, Gateway Holiday.
- **WhatsApp** — Inbound text and media, templates with drafts and approval state, broadcasts to audiences, catalogue, cart recovery, orders and payments, WhatsApp Flows forms, embedded signup for business numbers, opt-in consent, human handoff to CRM, Helpdesk, ERPNext or LMS, and call handling. `Screen:` `/gateways/:settingId` (WhatsApp tabs; `/whatsapp/*` redirects here). `Code:` `huf/ai/gateway_adapters/whatsapp*.py`, `huf/ai/channels/`. `Mock data:` WhatsApp Template State, WhatsApp Template Draft, WhatsApp Broadcast, WhatsApp Audience, WhatsApp Order, WhatsApp Flow Response, Channel Consent, Channel Conversation, Conversation Assignment, Embedded Signup Tenant.
- **Telegram** — Bot replies with text, buttons, inline mode, groups and threads, voice notes, streaming, business-account mode, a mini app, message templates and admin commands. `Screen:` `/telegram`, `/gateways/:settingId`. `Code:` `huf/ai/gateway_adapters/telegram*.py`, `huf/ai/telegram_management.py`. `Mock data:` Telegram Message Template, Telegram Admin Binding, Telegram Admin Audit, Gateway.
- **Solutions** — A packaged customer-facing service (for example "support desk") that combines agents, routing, triage and handoff behind one or more channels, with usage ceilings. `Screen:` `/solutions`, `/solutions/new`, `/solutions/:name`. `Code:` `huf/ai/solutions/`. `Mock data:` Solution, Template Usage, Gateway Routing Rule.

## 10. Apps, data, artifacts and builders

- **Apps** — Launcher of small apps installed on Huf (icon, route, category, public or signed-in); apps shipped inside other Frappe apps load automatically from their `huf/` folder. `Screen:` `/apps`. `Code:` `huf/ai/apps_api.py`, `huf/ai/app_seeding/`, `docs/architecture/apps.md`. `Mock data:` Huf App.
- **Hub builder tools** — From chat, the Hub orchestrator can create agents, tool functions and data tables through normal records. `Screen:` `/` and `/chat/:chatId`. `Code:` `huf/ai/tools/builder.py`, `huf/ai/app_seeding/hub_orchestrator.py`. `Mock data:` Agent, Agent Tool Function, Huf Data Table.
- **Data tables** — Build simple tables, add, view and edit records, as storage for agents and apps. `Screen:` `/data`, `/data/new`, `/data/:tableId`, `/data/:tableId/:recordName`, `/data/:tableId/edit`. `Code:` `huf/huf/doctype/huf_data_table/`, `docs/architecture/data-tables.md`. `Mock data:` Huf Data Table.
- **Artifacts** — Documents, charts, web pages, React previews and Office files produced by agents, opened beside the chat, with export and comments. `Screen:` `/chat/artifacts`, `/artifact/:artifactId`. `Code:` `huf/ai/artifact_api.py`, `huf/ai/artifact_export_api.py`. `Mock data:` Artifact, Huf Document, Huf Document Comment.
- **Context artifacts** — Files kept as reusable context for agents, with expiry. `Screen:` `/artifacts`, `/artifacts/:artifactId`. `Code:` `huf/ai/context_artifacts.py`. `Mock data:` Agent Context Artifact.
- **DeskAI (assistant inside Frappe Desk)** — A floating assistant in the normal Frappe Desk that sees the current page, answers, and proposes actions (create records, reports, web pages, workspaces) which a person approves. Built into Huf. `Screen:` `/settings/deskai` (settings); the assistant itself lives in Desk (`/app/*`), not in the SPA. `Code:` `huf/ai/deskai/`, `huf/hooks.py` (`huf_deskai.bundle.js`). `Mock data:` Huf DeskAI Settings, Huf DeskAI Action Approval, Huf DeskAI Build Run.
- **DeskAI app builder** — Describe an app; DeskAI drafts a blueprint (DocTypes, workspace, relative reports, icons) and creates it after approval. `Screen:` Desk only; history in `/settings/deskai`. `Code:` `huf/ai/deskai/app_builder/`. `Mock data:` Huf DeskAI Build Run, Huf Relative Report, Workspace.
- **Studio authoring** — DeskAI drafts pages for Frappe Studio apps from archetypes and a block catalogue (data binding, layouts, lending pattern) and creates an unpublished Studio App after approval. Needs the Frappe Studio app installed. `Screen:` Desk only. `Code:` `huf/ai/deskai/studio_authoring/`, `huf/ai/skills/builtin_studio.py`, `huf/huf/data/erpnext_playbook/studio-*.md`. `Mock data:` Huf Studio Action Spec, Huf DeskAI Action Approval.

## 11. Models, providers and cost

- **AI providers** — Connect OpenAI, Anthropic, Google, Groq, OpenRouter, Azure, Deepgram, ElevenLabs and others through one layer, with key checks. `Screen:` `/providers`. `Code:` `huf/ai/providers/litellm.py`, `huf/ai/local_runtime.py`. `Mock data:` AI Provider.
- **Local models** — Ollama, LM Studio or any OpenAI-compatible local server, with a probe that checks what the model can do. `Screen:` `/providers`. `Code:` `huf/ai/local_runtime.py`, `huf/huf/doctype/ai_provider/ai_provider.py`. `Mock data:` AI Provider (no key).
- **Subscription runtimes** — Run agents through a user's own coding subscription (Claude, Codex, Gemini CLIs) instead of API keys, with sign-in challenge and probes. `Screen:` `/subscription-runtimes`, `/subscription-runtimes/:id`. `Code:` `huf/ai/subscription/`. `Mock data:` Subscription Runtime, Subscription Auth Challenge.
- **Model catalogue** — Models with capabilities and prices, synced and retired automatically; allowed models per agent. `Screen:` `/models`. `Code:` `huf/ai/model_catalogue.py`, `huf/ai/model_catalogue_sync.py`. `Mock data:` AI Model, Agent Allowed Model.
- **Cost and billing reconciliation** — Each run priced from tokens; provider bills pulled and compared; price discrepancies flagged; discounts. `Screen:` `/settings/price-checks`. `Code:` `huf/ai/cost_calculator/`, `huf/ai/billing/`, `huf/ai/price_sync/`. `Mock data:` AI Billing Account, AI Billed Cost, AI Price Discrepancy, AI Price Sync, AI Pricing Discount.
- **Prompt caching and reasoning controls** — Reuse repeated prompt text; reasoning on/off with effort level. `Screen:` agent Advanced tab. `Code:` `huf/ai/prompt_cache/`, `huf/ai/reasoning.py`. `Mock data:` Agent.

## 12. Code execution and safety

- **Execution profiles** — Named safety settings for code runs: approval mode, file access, network policy, modules, time, CPU and memory limits. `Screen:` `/execution-profiles`, `/execution-profiles/:id`. `Code:` `huf/ai/tools/execution/`, `huf/ai/tools/execution_sandbox.py`. `Mock data:` Execution Profile, Execution Profile Permission.
- **Code execution** — Agent runs code in a sandbox or Docker container (off by default). `Screen:` agent Tools tab; results in chat. `Code:` `huf/ai/tools/code_execution.py`, `huf/ai/tools/docker_execution.py`. `Mock data:` Agent, Execution Profile.
- **SSH** — Register servers and let an agent run commands on them (off by default); an SSH terminal page. `Screen:` `/ssh-connections`, `/ssh-connections/:id`, `/ssh`. `Code:` `huf/ai/tools/ssh_execution.py`. `Mock data:` SSH Connection, Agent SSH Connection.
- **Network policies** — Allow lists of hosts for code and tools. `Screen:` `/network-policies`, `/network-policies/:id`. `Code:` `huf/huf/doctype/network_access_policy/`. `Mock data:` Network Access Policy, Network Access Policy Rule.
- **Runtime pools and runners** — Register worker machines and pools that run agent jobs, with tokens and workspace snapshots. `Screen:` no UI (backend). `Code:` `huf/api/runner.py`, `docs/architecture/runtime-pools.md`. `Mock data:` Runtime Pool, Runner, Runner Token, Workspace Snapshot.
- **Run budgets and secrets** — Spend cap, deadline and depth per run; secret stash for credentials. `Screen:` `/settings` Agent defaults. `Code:` `huf/ai/run_budget.py`, `huf/ai/secrets/`. `Mock data:` Agent Settings, Huf Secret Stash.

## 13. Executions, analytics and evaluations

- **Executions** — Every run with status, cost and time; detail shows messages, tool calls, trace spans, prompt snapshot and feedback. `Screen:` `/executions`, `/executions/:runId`. `Code:` `huf/ai/execution_api.py`, `huf/ai/observability/`. `Mock data:` Agent Run, Agent Tool Call, Agent Trace Span, Agent Run Feedback.
- **Analytics** — Dashboards by agent, model and other dimensions with drill-down; rollups every 5 minutes. `Screen:` `/executions?tab=analytics` (`/analytics` redirects), `/analytics/:dimension/:entity`. `Code:` `huf/ai/observability/`. `Mock data:` Agent Run Analytics Rollup.
- **Dashboard** — Number cards (runs, success rate, cost) and charts. `Screen:` `/dashboard`. `Code:` `huf/huf/number_card/`. `Mock data:` Agent Run, number cards.
- **Evaluations** — Datasets of test cases, runs scored by assertions or a judge model, quality gates, schedules and knowledge evals. `Screen:` `/evaluations`. `Code:` `huf/ai/evals/`. `Mock data:` Evaluation Dataset, Evaluation Case, Evaluation Run, Evaluation Result, Evaluation Gate, Evaluation Schedule.

## 14. People, access and settings

- **Members and roles** — Add people, assign Huf roles (Admin, Manager, User, Viewer) or custom roles built from capabilities. `Screen:` `/members`, `/roles`, `/roles/:id`. `Code:` `huf/ai/permissions_api.py`, `huf/permissions.py`. `Mock data:` Huf Role, Huf Role Permission, Huf User Role.
- **Agent access** — Choose who may use or edit each agent. `Screen:` `/agents/:id` Permissions tab. `Code:` `huf/ai/agent/access.py`. `Mock data:` Agent User, Agent Role.
- **Settings** — Agent defaults, Voice / STT, add-ons, general, developer (API keys, API docs). `Screen:` `/settings`, `/settings/general`, `/settings/developer`. `Code:` `frontend/src/pages/AgentSettingsPage.tsx`. `Mock data:` Agent Settings, Huf API Key.
- **Extensions (plugins)** — Install signed plugin packages from trusted publishers. `Screen:` `/settings/extensions`. `Code:` `huf/ai/plugins/`. `Mock data:` Huf Plugin, Huf Plugin Item, Huf Trusted Publisher.
- **Public API v1** — Endpoints for agents, conversations, runs and streaming responses with scoped API keys. `Screen:` `/settings/developer`. `Code:` `huf/api/v1/`. `Mock data:` Huf API Key.
- **CLI sign-in** — Approve a command-line client with a device code. `Screen:` `/cli-login`. `Code:` `frontend/src/pages/cli/DeviceApprovalPage.tsx`. `Mock data:` Huf Device Login.

## 15. Around Huf (sibling repos)

- **HUF Inference gateway** (`/home/ubuntu/Code/Huf/huf_gateway`) — Prepaid wallet gateway in Go: one OpenAI-compatible API for many providers, routing, fallback, customer console. Separate service, not a Huf screen.
- **App builder skill** (`/home/ubuntu/Code/Huf/huf_app_skill`) — Instructions and templates for a coding agent to scaffold an app on Huf. Not a Huf screen.
- **Knowledge skill** (`/home/ubuntu/Code/Huf/huf_knowledge_skill`) — Runtime skill for bulk knowledge ingestion, status checks and retrieval checks.
- **Desktop app** (`/home/ubuntu/Code/Huf/desktop-poc`) — Electron proof of concept for local execution; Huf side has `huf/ai/desktop/` and Desktop Remote Audit. Proof of concept only.
- **Mobile apps** (`/home/ubuntu/Code/Huf/huf_mobile`) — Native Android (Kotlin) and iOS (Swift) clients plus a design bundle. Early stage.
- **Voice demo** (`/home/ubuntu/Code/Huf/Voice`) — Test harness for ElevenLabs voice calls against Huf. Not a product.

---

## Frappe ecosystem integrations

| Product | How Huf connects | Status | Evidence |
| --- | --- | --- | --- |
| ERPNext | Agent tools (documents, CRM, inventory, reports), bundled docs and setup playbook as knowledge, WhatsApp handoff adapter, demo setup | built | `huf/ai/tools/erpnext*.py`, `huf/huf/data/erpnext_playbook/`, `huf/ai/channels/adapters/erpnext.py` |
| Frappe CRM | Agent tool, WhatsApp handoff adapter | built | `huf/ai/tools/crm.py`, `huf/ai/channels/adapters/crm.py` |
| Helpdesk | Agent tool, WhatsApp handoff adapter | built | `huf/ai/tools/helpdesk.py`, `huf/ai/channels/adapters/helpdesk.py` |
| LMS | WhatsApp handoff adapter only (no agent tool) | partial | `huf/ai/channels/adapters/lms.py` |
| Raven | Agent tool (send messages) | built | `huf/ai/tools/raven.py` |
| Frappe Studio | DeskAI Studio authoring and Studio skill | built (needs Studio installed) | `huf/ai/deskai/studio_authoring/` |
| Frappe Cloud | Agent tool (benches, sites) | built | `huf/ai/tools/frappe_cloud.py` |
| Any Frappe site or app | Generic record tools, remote sites over MCP, app seeding from an app's `huf/` folder | built | `huf/ai/tools/frappe_generic.py`, `huf/ai/remote_site/`, `huf/ai/app_seeding/` |
| Gameplan, Wiki, HRMS, Insights, Drive, Frappe Builder | No dedicated tool, skill or playbook; only reachable through generic record tools or remote sites | not found in code | n/a |

---

## Planned / not built

- Dedicated integrations for Gameplan, Wiki, HRMS, Insights, Frappe Drive and Frappe Builder: not found in code.
- Discord, VK and WeCom gateways: adapter files exist (`huf/ai/gateway_adapters/discord.py`, `vk.py`, `wecom.py`) but they are not registered.
- An installable offline (PWA) app: not in source.
- The desktop and mobile apps are proof-of-concept or early builds in separate repos.
- Orchestration plans, runtime pools and external agents have no SPA screens.

## Claims to avoid

- Do not say DeskAI is a separate product screen in the SPA: it runs inside Frappe Desk; only its settings are at `/settings/deskai`.
- Do not say app seeding writes code from a sentence. Building from a description is the DeskAI app builder (blueprint plus approval) and Studio authoring.
- Do not say Huf integrates with Frappe Builder, Gameplan, Wiki, HRMS, Insights or Drive.
- Do not say LMS has agent tools; it has a WhatsApp handoff only.
- Do not say memory saves facts on its own by default: capture is manual and drafts need approval.
- Do not say memory, code execution, SSH, voice, embed, prompt caching or lazy tools are on out of the box.
- Do not claim Discord, VK or WeCom channels.
- Do not say all vector stores are equally tested; SQLite search is the bundled default.
- Do not present huf_gateway, the desktop app or the mobile apps as part of the Huf SPA.
- Do not claim production SLAs or a public marketplace.

---

## Video storylines

1. **WhatsApp to quotation** — A customer of "Northwind Traders" messages on WhatsApp (`/gateways/:settingId`); the sales agent answers from the price-list knowledge (`/knowledge/:id`), creates an ERPNext quotation with a tool (`/chat/:chatId` tool card), and a flow stops at human approval (`/flows/:flowId`) before sending.
2. **Support desk solution** — Build a "Bluefin support" solution (`/solutions/new`), route Telegram and WhatsApp to it, triage, hand off a hard case to Helpdesk, review in `/executions/:runId`.
3. **Knowledge in five minutes** — Upload PDFs and a web page (`/knowledge/:id`), watch ingestion, test a question with citations (`/knowledge/:id/test`), attach to an agent, check `/knowledge/overview`.
4. **Pick the right model** — Compare three models in `/playground`, connect a local Ollama model in `/providers`, set allowed models, then check cost in `/executions?tab=analytics` and `/settings/price-checks`.
5. **Morning report on autopilot** — Create an automation (`/automations/:automationId`) that runs a finance agent each morning, writes a chart artifact (`/chat/artifacts`) and posts to Raven; show history in `/chat/scheduled`.
6. **Meeting to tasks** — Record a meeting (`/meetings/:meetingId/record`), get transcript and summary (`/meetings/:meetingId`), ask the meeting chat for action items, save a lesson as memory (`/memory`).
7. **Talk to your agent** — Turn on voice in the agent Voice tab, start a live call from chat, then the same agent replies with a voice note on Telegram (`/telegram`).
8. **Build an app in Desk** — In Frappe Desk, ask DeskAI for a "Fleet inspections" app; review the blueprint, approve, land in the new workspace; admin sees the run in `/settings/deskai`.
9. **Safe automation with guardrails** — Define a decision policy for refund routing (`/decision-policies/:name`), replay past calls, run an eval set (`/decision-evals`), then gate an agent with `/evaluations` before release.
10. **Ops agent with limits** — Create an execution profile and network policy (`/execution-profiles/:id`, `/network-policies/:id`), add an SSH server (`/ssh-connections/:id`), approve a risky command from the bell, inspect the trace in `/executions/:runId`.
