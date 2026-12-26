# Pages guide: hub, dashboard, executions, analytics, members, roles, settings, long tail

Data lives in `src/mockup/seed/pages.ts` (DocType rows), `src/mockup/methods/pages.ts` and `methods/core.ts` (method
answers). Anything not listed is synthesized from the requested fields by `src/mockup/synth.ts` (titles chosen per
DocType, e.g. Prompts get prompt names, SSH gets host names). Override any of it with a scenario (`docs`, `addDocs`,
`methods`). Areas owned by other guides (chat, agents, flows, knowledge, gateways, data tables, apps, solutions,
meetings, providers) are only listed here for the crash table.

## Routes

| Route | Shows | Fed by | Notes |
|---|---|---|---|
| `/` | Hub: "What can huf do for you today?" composer + starter chips | `huf.ai.hub_api.get_hub_readiness` (ready: true) | Typing sends into chat (chat lane). |
| `/dashboard` | 4 KPI tiles (7 days), tabs Agents / Flows / Executions | `get_execution_analytics` (core.ts), `frappe.client.get_count` on Agent Run, Agent, Agent Run, Flow Definition, AI Provider, `huf.ai.flow.api.list_flow_runs` (flows lane) | "Total agent runs" = count of seeded Agent Run rows. Success rate / cache ratio are percents (0-100). |
| `/executions` | Agent runs table + KPI strip; tabs Flow runs, Analytics, Decisions | Agent Run (18 top-level rows, RUN-8001..RUN-8018), `get_execution_analytics` | Time/status filters with unsupported operators (`>`, `between`) are ignored, so rows always show. |
| `/executions?tab=analytics` (`/analytics` redirects here) | Run volume, cost, breakdowns by agent/provider/model | `huf.ai.agent.run_analytics_api.get_execution_analytics` (core.ts, 14 daily buckets) | `get_billing_reconciliation` is unhandled (empty). |
| `/analytics/:dimension/:entity` | One agent/model's analytics | same method with `entity` | e.g. `/analytics/agent/Sales%20Assistant`. |
| `/executions/RUN-8001` | Run detail: overview, tokens & cost, prompt/response, context bar, trace waterfall, 3 orchestration child runs | Agent Run row, `get_run_context_metrics`, `get_trace` (6 spans), children `RUN-8001-1..3` (`parent_run`) | Failed examples: RUN-8006 (tool timeout), RUN-8014 (rate limit). RUN-8004 is still running. |
| `/members` | People table with roles and status | `huf.ai.permissions_api.get_users` (6 people, one disabled) | |
| `/roles`, `/roles/Huf%20Editor` | Roles list / one role's capability checklist | `get_huf_roles`, `get_capabilities_catalogue` | Huf Editor is the only custom (editable) role. |
| `/settings` | Agent settings | `Agent Settings` doc (synth), `get_code_flow_status`, `get_skill_destinations` | |
| `/settings/general`, `/settings/developer`, `/settings/deskai`, `/cli-login` | Settings forms | synthesized docs | |
| `/settings/price-checks` | Default price source + open price discrepancies | `get_global_price_settings`, `price_check.list_discrepancies` (2 open rows) | |
| `/settings/extensions` | Extension catalogue + installed list | `huf.ai.plugins.catalogue.get_catalogue` (3 entries, 1 installed), `HUF Plugin` | |
| `/batch-jobs`, `/evaluations` | Lists | synthesized rows | Titles come from synth.ts TITLES (batch/eval names). |
| `/prompts`, `/summary-prompts`, `/execution-profiles`, `/ssh-connections`, `/subscription-runtimes`, `/network-policies`, `/skills`, `/mcp`, `/integrations`, `/integration-services`, `/procedures`, `/artifacts`, `/memory` and their `/:id` pages | Long-tail lists and forms | synthesized rows/docs | Any id works on detail routes; the doc is synthesized with that name. |

## Recording tips and gotchas

- **Toasts**: in `?state=error` every list call returns HTTP 500 and many pages raise a red toast. For clean takes
  use `populated`/`empty`, or hide toasts with CSS: `[data-sonner-toaster]{display:none!important}`.
- **Polling**: the approvals bells (`ApprovalsBell`, `ExecutionApprovalsBell`), Flow runs tab, flow run detail,
  knowledge problems, meeting status and the Hub poll on a timer. Calls repeat in `hufMock.calls`, data stays the same.
- **Loading state** never resolves (requests hang on purpose); boot calls (user, permissions) still answer.
- **Sockets**: chat and meetings open realtime sockets; there is no server, so expect console connection errors.
  They do not affect the screen.
- **Remembered state**: `?state=` sticks for the tab (sessionStorage). Add `?state=populated` to go back.
- **Dev reloads**: editing files under `src/mockup` reloads open pages; re-run a take after edits settle.
- **Sidebar badges**: "Agents 8"-style counts come from `frappe.client.get_count` on the seeded DocType.

## Crash sweep

```bash
CHROME=/path/to/chrome SHOTS=/tmp/shots node mockup/sweep.mjs                 # every route x 4 states, prints a table
node mockup/sweep.mjs /executions,/executions/RUN-8001 populated,empty         # a subset
```
A crash is an error-boundary or boot-fallback screen (or an empty root) that repeats on a second load. A page showing
its own "could not load" message in the error state is not a crash.
