# Agents screens in the mockup

Base URL: `http://localhost:8090/huf`. Add `?state=populated|empty|loading|error` and `?scenario=<name>` to any URL (both are remembered for the tab).

## URLs

| Screen | URL |
|---|---|
| Agents list (cards, search, Status and Chat filters) | `/agents` |
| Agent settings, Setup tab | `/agents/Sales%20Assistant` |
| Other tabs (URL hash) | `#abilities`, `#channels`, `#access`, `#advanced` |
| Old hashes still work | `#tools`, `#knowledge`, `#skills` go to Abilities; `#voice`, `#embed`, `#triggers` go to Channels; `#permissions` goes to Access |
| New agent | `/agents/new` |
| Related lists | `/providers`, `/models`, `/prompts`, `/skills`, `/mcp` |

Seeded agents: Sales Assistant (has every section filled in), Invoice Reconciler, Support Triage, Lead Qualifier, HR Onboarding, Weekly Digest, Collections Follow-up (disabled), Ops Concierge (system).

## Clicks a recording needs

- Tabs: click the tab label, or load the URL with the hash.
- Abilities: skills, MCP servers and procedures sit behind the collapsed row "Skills, MCP servers, procedures". Click it to open.
- Advanced: click "Show developer options" for top-p, caching, summaries, memory, colour, image model and uploads.
- Try it panel (right side, only when the window is wide enough): click a starter chip, or type and press Send. It answers with a fixed reply that used 3 tools (`run_agent_draft_test`).
- Header: Duplicate opens a copy of the first agent named "<name> (copy)". Disable toggles the agent. Advanced > "Delete or disable..." opens the delete dialog with counts (214 chats, 1284 runs, 2 automations).

## What feeds each part

| Part | Source |
|---|---|
| List cards | `Agent` rows: `provider`, `model`, `total_run`, `last_run`, `agent_color`, `disabled`, `is_system`, badges from `allow_chat`, `enable_prompt_caching`, `allow_guest`, `prompt_mode`, `enable_multi_run`. Provider logo comes from `AI Provider.provider_brand`. |
| Every form tab | `huf.ai.agent.config_api.get_agent_section` returns the whole `Agent` row as `values` (methods/agents.ts) |
| Header stats | `Agent.last_run`, `Agent.total_run` |
| Setup: model picker | `AI Provider` and `AI Model` rows; workspace default from `get_workspace_default_model` (OpenAI gpt-5.1) |
| Setup: allowed models | `Agent.allowed_models[]` |
| Setup: remote site note | `huf.api.remote_sites.get_agent_remote_sites` (only Sales Assistant has one) |
| Abilities: knowledge | `Agent.agent_knowledge[]`; the status pill matches `Knowledge Source` rows by name (knowledge lane) |
| Abilities: actions | `Agent.agent_tool[].tool` -> `Agent Tool Function` rows; `Agent.agent_mcp_server[]` -> `MCP Server` rows |
| Abilities: skills | `Agent.agent_skill[]` -> `Skill` rows (picker from `huf.ai.skills.api.get_skill_options`) |
| Abilities: procedures and flows | `Agent Procedure Binding` rows (`target_type` Procedure or Flow) |
| Abilities: decision policies | `Agent.decision_bindings[]`, `Decision Policy` rows, stats from `huf.ai.decision.api.get_binding_stats` |
| Channels: chat, multi-step plan, widget, voice | `allow_chat`, `enable_multi_run` + `default_plan[]`, `embed_enabled`/`publishable_key`/`allowed_origins`, `voice_enabled`/`voice_engine`/`voice_config`; engines from `huf.ai.voice.api.list_engines` and `get_config_schema` |
| Channels: automations table | `huf.ai.automation.api.list_automations` (per agent, in methods/agents.ts) and `list_triggers` |
| Access | `allowed_users[]`, `allowed_roles[]`, `allow_all_users`, `allow_guest`, `allow_code_execution` + `execution_profile`, `desktop_access_*` (`off`, `ask`, `allowed`) |
| Advanced | `temperature` (0.2 Precise, 0.7 Balanced, 1.0 Creative), `reasoning_*`, `context_strategy` (`Summarize`, `FIFO`, `None`), limits, memory, caching |
| Try it starters | `Agent.starter_prompts[]` (up to 3 shown) |

## Compose a custom agent

Put this in a scenario (`src/mockup/scenarios/<name>.json`), in `window.__HUF_MOCK__`, or in `?data=`. `addDocs` keeps the seeded agents; `docs` replaces them.

```json
{
  "addDocs": { "Agent": [{
    "name": "Inventory Watch", "agent_name": "Inventory Watch",
    "description": "Warns buyers before items run out.",
    "provider": "Anthropic", "model": "claude-haiku-5-5",
    "instructions": "You watch stock levels in ERPNext and warn buyers early.",
    "allow_chat": 1, "persist_conversation": 1, "agent_modality": "Text", "temperature": 0.2,
    "total_run": 230, "last_run": "2026-12-26 08:00:00.000000", "agent_color": "#0891b2",
    "agent_tool": [{ "tool": "get_stock_balance" }, { "tool": "send_email" }],
    "agent_knowledge": [{ "knowledge_source": "ERPNext Items", "enabled": 1, "mode": "Mandatory", "priority": 10, "max_chunks": 6, "token_budget": 3000 }],
    "agent_skill": [{ "skill": "quotation-writer", "mode": "Optional", "priority": 10 }],
    "agent_mcp_server": [{ "mcp_server": "Shopify", "enabled": 1 }],
    "starter_prompts": [{ "prompt_text": "What runs out this week?" }],
    "allowed_roles": [{ "role": "Purchase User" }]
  }]}
}
```

Then open `/agents/Inventory%20Watch`. Child-table links must name rows that exist: tools, skills, MCP servers, providers and models are listed in `src/mockup/seed/agents.ts`.

Bundled scenarios: `agents-erpnext-team` (Finance Controller, Sales Desk, Support Desk, Procurement Buyer) and `agents-first-agent` (no agents yet; providers and models still there).

## Gotchas

- `?state=error` and `?state=empty` stick for the tab. Pass `?state=populated` to go back.
- The Try it panel shows plain text: markdown in a reply shows as raw characters.
- Turning on `enable_multi_run` switches chat off in the Channels tab ("Chat is off while multi-step runs are on").
- Unknown agent names open as a copy of the first agent, so any URL renders.
- `list_triggers` cannot see which automation is asked about until the params fix below lands, so every automation shows a Schedule trigger.
- "Showing all 8" and the sidebar count can disagree with the cards for the same reason (`frappe.client.get_count` gets no doctype).
- Saves answer OK but are not stored; a reload shows the seed again.
