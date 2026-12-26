# Channels: WhatsApp, Telegram, gateways, integrations

Data: `src/mockup/seed/channels.ts` (DocType rows) and `src/mockup/methods/channels.ts` (method answers built from
those rows). Fictional businesses: Al Noor Trading (IT reseller, Dubai), Desert Bloom Florists, Gulf Freight.
Every phone number is `+971 50 000 xxxx`, every email is at `.example`.

## Built-in gateways (DocType `Gateway`, name = `gateway_name`, as in Frappe)

| Gateway | Provider | Credential | Routes to | State |
|---|---|---|---|---|
| Al Noor Sales | WhatsApp | INT-1001 | agent Sales Assistant | live, healthy |
| Desert Bloom Orders | WhatsApp | INT-1002 | flow FLOW-101, commerce on (catalog, Stripe) | live |
| Gulf Freight Ops | WhatsApp | INT-1003 | agent Support Triage | degraded: token expired |
| Al Noor Telegram | Telegram | INT-1004 | agent Lead Qualifier, bot `@alnoor_helper_bot` | live |
| Ops Slack | Slack | INT-1005 | agent Support Triage | live |
| People Teams | Microsoft Teams | INT-1006 | agent HR Onboarding | off |
| Support Inbox | Email | INT-1007 | flow FLOW-103 | live |

Health and setup stage come from `connection_state` (`Connected` = live/healthy, `Degraded` = degraded, `Disconnected` or
`is_enabled: 0` = off).

## Routes

| Route | Shows | Data |
|---|---|---|
| `/gateways` | gateway cards; tabs Pending access (badge), Channel credentials | `Gateway`, `Integration Settings`, `gateway_service.list_gateway_access_entries` |
| `/gateways/:settingId` (e.g. `INT-1001`) | one channel **credential** (not a gateway): credentials, recipients, Channel tab | `Integration Settings`, `gateway_core.agent_connect.get_channel_agent_connection` |
| `/whatsapp/*` | redirect to `/channels/whatsapp` (`?gateway=X` opens that number) | |
| `/channels/whatsapp` | resolver: first enabled number's Home, or `/setup` when none | `whatsapp.management.get_setup_status`, `channels.status_api.list_channel_gateways` |
| `/channels/:channel/n/:gw/home` | health banner, token card, 24 h counts, needs attention | `get_setup_status(gateway_name)`, `check_token`, `channels.api.list_conversations` |
| `.../activity[/:conversationId]` | inbox: conversations (AI / Handed off / Closed) + thread with tool chips and orders; "Messages" tab = message log | `channels.api.list_conversations`, `get_conversation`, `whatsapp.management.list_message_log[_filters]` |
| `.../templates[/:name]` | Meta templates with status/quality, preview; Drafts awaiting approval (agent-made) | `list_templates`, `get_template`, `list_template_drafts` |
| `.../broadcasts[/:id]` | broadcasts table, detail with counts and recipients | `whatsapp.broadcast.api_read.list_broadcasts/get_broadcast/list_broadcast_recipients` |
| `.../commerce/:tab` (catalog, orders, payments, automations, flows) | Desert Bloom has catalog + orders + WA flows | `Gateway.catalog_id/payment_provider`, `WhatsApp Order`, `channels.wa_flows.list_wa_flows`, `WhatsApp Flow Response` |
| `.../automations/:tab` | solutions on the number, routing rules, handoff | `solutions.read_models.get_number_summary` (dataapps lane), `channels.automation.rules_api.get_rules`, `channels.ecosystem.get_ecosystem` |
| `.../analytics` | volume chart, AI resolution, broadcast funnel, template quality, spend | `channels.analytics.get_analytics` |
| `.../settings/:section` | connection (webhook URL, phone id, quality), credentials, policy, opt-in... | `get_setup_status`, `Gateway` doc |
| `/channels/telegram`, `/channels/slack` | same shell for other channels (Home, Activity, Automations, Analytics) | `list_channel_gateways`, `list_conversations` |
| `/telegram?tab=` overview, settings, templates, messages, access, groups, send, bindings, commands, connection | Telegram bot console | `huf.ai.telegram_management*` (all in `methods/channels.ts`) |
| `/integrations`, `/integrations/:settingId` | non-gateway credentials (Google, GitHub) | `Integration Service` (surface), `Integration Settings` |
| `/integration-services`, `/integration-services/:serviceId` (e.g. `whatsapp`) | service catalogue from `huf/install.py` | `Integration Service` |

## Compose a WhatsApp conversation

Rows of the pseudo-DocType `WhatsApp Conversation` replace the whole built-in inbox (conversations list, thread, message
log). `turns` = `[direction "in"|"out", text, minutes ago, sent_by "customer"|"agent"|"manual"|"template"]`.
Name prefix picks the channel: `W…` WhatsApp, `T…` Telegram, `S…` Slack. Full example:
`src/mockup/scenarios/channels-whatsapp-florist.json`.

```json
{ "docs": { "WhatsApp Conversation": [ { "name": "WCONV-9001", "gateway": "Al Noor Sales", "contact": "Sara Al Ketbi",
  "handle": "+971500009001", "status": "ai", "agent": "Sales Assistant",
  "turns": [["in", "Price for 10 iPads?", 6, "customer"], ["out", "AED 1,899 each, AED 18,990 total.", 5, "agent"]] } ] } }
```
Open `/huf/channels/whatsapp/n/Al%20Noor%20Sales/activity/WCONV-9001?scenario=<name>`.
`status: "handed_off"` adds an "Open in Help Desk" link; turns older than 24 h drop the `24h` window chip.

Other knobs: replace `Gateway` rows to rename numbers (keep `provider`, `connection_state`, `is_enabled`,
`integration_settings`); `WhatsApp Order` rows with `conversation` show as order cards; any method can be pinned verbatim
in `methods` (e.g. `"huf.ai.channels.analytics.get_analytics"`).

## States

`empty`: no gateways, so `/channels/whatsapp` goes to the setup wizard and lists are empty. `loading`: spinners.
`error`: HTTP 500, pages show their own error text.

## Gotchas

- `/gateways/:settingId` takes an **Integration Settings** name (`INT-100x`), not a gateway name.
- Gateway names have spaces: URL-encode them (`Al%20Noor%20Sales`).
- `frappe.client.get_list` ignores dict filters (`{conversation: X}`), so every conversation thread shows all orders
  of the seed; seed fewer `WhatsApp Order` rows in a scenario for a clean thread.
- Solutions (`dataapps.ts`) still use gateway ids `WA-1`/`WA-2`, so Automations > Agents & Solutions says "replies to
  no one yet" for the channel gateways. Pin `huf.ai.solutions.read_models.get_number_summary` in a scenario to fill it.
- Times show the site timezone, so "last event" may read hours off the seeded minutes.
- Telegram join requests display "expires just now" even with a future `expires_at` (UI formatter).
