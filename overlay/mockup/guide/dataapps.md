# Data tables, Apps, Artifacts, Solutions

Defaults: `src/mockup/seed/dataapps.ts` (rows) and `src/mockup/methods/dataapps.ts` (methods). Scenarios: `dataapps-artifacts`, `dataapps-first-table`.
All screens work in `?state=populated|empty|loading|error`.

## Routes

| Route | Shows | Data |
|---|---|---|
| `/data` | Tables list: group pills, agent access, rows/fields counts, "App tables" from HUF Apps | `rows.list_tables_summary` (built from `Huf Data Table` rows + table records), `apps_api.get_huf_apps` (`exposed_tables`) |
| `/data/new` | Table builder (fields canvas, settings panel) | `Huf Data Table` (group suggestions) |
| `/data/:id` | Records grid; tabs Data / Fields / Agents / Activity | `api.get_table_schema`, `api.get_table_records` (reads rows of DocType `HF <table_name>`, search/filters/paging applied), `rows.get_table_tool_signature`, `api.get_table_agent_access`, `rows.get_table_agent_activity` |
| `/data/:id/:record` | Record view | `/api/resource/HF <table_name>/<record>` |
| `/data/:id/edit` | Builder with the existing schema | `get_table_schema`, `rows.get_table_dependencies` |
| `/apps` | HUF App launcher tiles (category, open in new tab, admin enable/disable; a disabled app is greyed) | `huf.ai.apps_api.get_huf_apps` -> `{apps:[{app_id,title,description,route,icon,category,version,enabled,exposed_tables}]}` |
| `/artifacts`, `/artifacts/:id` | Agent **context** artifacts (JSON/Text/File payloads agents keep; type and visibility filters) | DocType `Agent Context Artifact` (ART-1001..1007) |
| `/artifact/:id` | One rendered chat artifact (chart, html, document, mermaid, code) full page | `huf.ai.artifact_api.get_artifact`. Built-ins: ART-1001 chart, ART-1002 html dashboard, ART-1003 document, ART-1004 mermaid. Any other id `ART-<message>-<n>` is parsed from that Agent Message's `<artifact>` tag |
| `/view/:messageId` | JSX/chart previews of one message (only jsx/chart artifacts; else "No JSX or chart content") | `Agent Message` by name, else by `agent_run`. Use `?scenario=dataapps-artifacts` with `/view/MSG-9101` |
| `/solutions` | Solutions on messaging numbers (purpose, number, entry points, agent/flow, chats this week) | `huf.ai.solutions.read_models.list_solutions`, `get_intents`, `Gateway` |
| `/solutions/new` | Wizard: pick intent, number, rules, test mode | `get_intents`, `Gateway`, `Agent`, `Flow Definition`, `simulate_route` |
| `/solutions/:name` | Overview / Entry points / Templates / Conversations / Test chat | `get_solution_overview`, `list_entry_points`, `list_solution_conversations`, `get_number_summary`, `simulate_route` |

Seeded table ids: `customer_orders` (24 rows ROW-1001..1024), `return_requests`, `supplier_contacts`, `event_registrations`, `site_inspections`.
Solutions: `acme-sales-desk`, `acme-support`, `launch-rsvp`, `order-updates` (Paused), `team-faq`.

## Compose

New table with records (schema needs a `methods` override because fields come from a method):
```json
{ "addDocs": {
    "Huf Data Table": [{ "name": "vehicles", "table_name": "Vehicles", "doctype_name": "HF Vehicles", "table_group": "Fleet", "icon": "truck", "description": "Company vans." }],
    "HF Vehicles": [{ "name": "ROW-1", "plate": "DXB 40211", "model": "Toyota Hiace", "status": "Active" }] },
  "methods": { "huf.huf.doctype.huf_data_table.api.get_table_schema": { "name": "vehicles", "table_name": "Vehicles", "doctype_name": "HF Vehicles", "fields": [
    { "fieldname": "plate", "fieldtype": "Data", "label": "Plate", "reqd": 1, "in_list_view": 1 },
    { "fieldname": "model", "fieldtype": "Data", "label": "Model", "in_list_view": 1 },
    { "fieldname": "status", "fieldtype": "Select", "label": "Status", "options": "Active\nIn service", "in_list_view": 1 } ] } } }
```
(A `methods` entry answers for every table, so use it on one-table takes.) Apps: `"methods": {"huf.ai.apps_api.get_huf_apps": {"apps": [...]}}`.
A rendered artifact: add an `Agent Message` whose content holds `<artifact type="chart|html|document|mermaid" title="...">...</artifact>`; open `/artifact/ART-<message>-0` or `/view/<message>`.
Chart artifacts are JSX with inline `style={{...}}` divs (no chart library is in scope).

## Gotchas

- `/artifacts` is context artifacts, not rendered charts; rendered ones are `/artifact/:id` (singular).
- Solutions are WhatsApp/messaging routing bundles (entry points -> agent/flow). Product playbooks (ERPNext/CRM/Helpdesk) are not in this UI.
- `/apps` has no app builder and no Studio/Frappe Builder link in the code; apps are registered by Frappe apps (see the `huf_app_skill` repo) and open their own `route` in a new tab.
- `cap_share` is 0-100, not 0-1.
- Record view shows raw numbers (no currency format) — that is the real UI.
