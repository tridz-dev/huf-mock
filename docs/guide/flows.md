# Flows, procedures, decisions, automations

Data: `src/mockup/methods/flows.ts` (flow graphs, runs, approvals, decision and automation methods) and
`src/mockup/seed/flows.ts` (DocType rows). Example custom graph: `src/mockup/scenarios/flows-refund-approval.json`.

## Routes

| Route | Shows | Data |
|---|---|---|
| `/flows` | Flow cards: trigger, step icons, last run, status | `huf.ai.flow.listing.cards.list_flow_cards`, `list_flow_categories`, DocType `Flow Definition` |
| `/flows/FLOW-101` | Canvas, Lead to Quotation: doc-event trigger, agent steps, two Yes/No conditions, tool call with retry, approval (Approved / Rejected / Timed out), doc.create, send.message, 3 End outcomes; a comment on the approval step | `huf.ai.flow.api.get_flow_definition` (graph), `list_flow_tools`, `list_node_comments` |
| `/flows/FLOW-102` | Invoice Approval: AI router with 3 paths, approval, doc.get/doc.update | same |
| `/flows/FLOW-103` | Ticket Escalation: WhatsApp trigger, condition, ticket + Slack page | + `huf.ai.flow.gateways.api.get_gateway_trigger_registry` |
| `/flows/FLOW-104`, `/flows/FLOW-105` | Draft with unset trigger; weekly schedule | same |
| `/flows/FLOW-101?run=FRUN-0412` | Run details sheet: waiting for approval, Approve/Reject, step story | `huf.ai.flow.api.get_flow_run`, `run_identity_api.get_flow_run_identity` |
| `?run=FRUN-0411` / `0410` / `0409` | Finished (quotation created) / finished (nurturing) / failed after 3 tries | |
| `/flows/FLOW-102?run=FRUN-0233`, `/flows/FLOW-103?run=FRUN-0151` (`0150` running), `/flows/FLOW-105?run=FRUN-0077` (failed) | other runs | |
| Canvas, "Runs" button | Run history list | `huf.ai.flow.api.list_flow_runs` (see gotchas) |
| `/procedures`, `/procedures/PROC-1001`..`PROC-1005` | Procedure list; detail with tier, approval, source flow, graph JSON | DocType `Agent Procedure` |
| `/decisions` (= `/decision-policies`) | Policy list with version, status, used by | `huf.ai.decision.api.list_policy_summaries`, `list_decision_models` |
| `/decisions/lead-priority` (also `invoice-risk`, `ticket-urgency`, `refund-eligibility`) | Policy editor: select / judge / score questions, versions | DocTypes `Decision Policy`, `Decision Policy Version`; `validate_policy_definition` |
| `/decision-policies/lead-priority/versions` | Versions | `list_policy_versions` |
| `/decision-models` | Models and deployments (one unhealthy) | `list_decision_models` |
| `/decision-evals` | Eval sets with accuracy | `huf.ai.decision.api.eval_sets.list_eval_sets` |
| `/automations`, `/automations/AUTO-1001`..`AUTO-1005` | Cards (Schedule, Doc Event, Webhook; Active, Paused, Error); detail tabs General/Action/Trigger | `huf.ai.automation.api.list_automations`, `get_automation`, `list_triggers` |
| `/execution-profiles`, `/execution-profiles/Finance%20reports` | Code execution profiles (also `Safe Python`, `Ops scripts`, `Untrusted sandbox`) | DocType `Execution Profile` |
| `/network-policies`, `/network-policies/ERP%20and%20bank%20APIs` | Allow rules (also `No internet`, `Internal network`, `Shipping carriers`) | DocType `Network Access Policy` |
| `/ssh-connections`, `/ssh-connections/warehouse-gw` | SSH connections (also `reports-db`, `legacy-pos` failed) | DocType `SSH Connection` |

## Compose your own flow graph

A scenario's `methods` value is returned verbatim, for every flow id. Put the graph in
`huf.ai.flow.api.get_flow_definition` (copy `scenarios/flows-refund-approval.json`):

```jsonc
{ "flow_id": "FLOW-201", "flow_name": "Refund Request", "status": "Active", "version": 2, "category": "Support",
  "definition_json": {
    "schema_version": "1.0.0", "profile": "flow", "fingerprint": "<64 hex chars>", "entry": ["trigger"],
    "nodes": [ { "id": "trigger", "type": "trigger.webhook", "_label": "Title on the card", "_position": { "x": 0, "y": 0 },
                 "config": { "method": "POST", "secret": "set", "secret_hidden": true }, "next": "read" } ],
    "contract": { "input_schema": {"type":"object"}, "output_schema": {"type":"object"}, "applies_when": [],
                  "permission_envelope": { "read": [], "write": [], "http": "none", "code": "none" },
                  "limits": { "max_nodes": 200, "max_rows": 10000, "max_output_bytes": 1000000, "max_parallel_calls": 4, "max_foreach_iterations": 1000,
                              "max_external_calls": 200, "max_writes": 100, "max_wall_time_ms": 300000, "fail_closed": true } } } }
```

- No `edges` array. A node links with `next`; branches live in `config`:
  `condition` → `on_true`/`on_false`; `human.approval` → `approve_next`/`reject_next` (`timeout_next` only with `timeout_ms`);
  `router.llm` → `options: [{label, node_id}]` + `default`; any node may have `on_error`.
- Layout is top-down: `y` = depth (about 130 per step), `x` = branch (about 290 apart, main line at 0). The view centres on the trigger.
- Required config (else the card shows "Needs setup"): `agent.run` agent+prompt, `tool.call` tool_id (must be in
  `list_flow_tools`), `condition` expression, `human.approval` message, `send.message` gateway+category, `doc.create`
  doctype, `doc.update` doctype+name+values, `trigger.doc-event` doctype+event, `trigger.schedule` cron, `trigger.webhook` method+secret.
- End step: `type: "output"`, `config: { value: null, outcome: { label, tone: "good"|"neutral"|"bad" } }`.
- A run (`get_flow_run`): `context_json = { ...input, __node_outputs__: { <node_id>: output } }` lists steps in order;
  `status`, `current_node_id`, `last_error`, `waiting: { type: "approval", approver_type: "role", approver_role }`,
  `step_meta: { <node_id>: { type } }`, `node_labels`. Output `{decision:"approved", decided_by}` reads as "Approved by ...";
  `{error, attempts: 3}` plus retry config reads as "Failed after 3 tries".
- To add a flow to the built-in set instead, append to `FLOWS` (and `RUNS`) in `methods/flows.ts`; the seed and cards follow.

## Gotchas

- `install.ts` drops GET params (frappe-js-sdk sends `URLSearchParams`), so flow, run and automation handlers fall back
  to the ids in the browser URL (`/flows/<id>?run=<id>`, `/automations/<id>`). It works for screens; a handler called for
  another id from the same page answers for the URL's id.
- `methods/pages.ts` also defines `list_flow_runs`, `list_flow_runs_page` and `get_pending_approvals` (empty) and loads
  after `flows.ts`, so the Runs list shows its FRUN-7001.. rows and the approvals bell is empty. Override in a scenario
  if a video needs them.
- A live (Active) flow with an incomplete step shows "Has problems"; retry waits must be at least 60 s.
- Embed builder (`/embed/flow/<id>?app=x`) stays on the loading screen: it needs the server's embed boot data.
