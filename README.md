# huf-mock

The real [Huf](https://github.com/tridz-dev/huf) web screens running with fake data and no backend. Every API call is
answered inside the browser from seed data and JSON scenarios, so you can click through Huf, take screenshots and record
product videos without a Frappe site.

It is not a redraw: the pages are the actual Huf frontend code, built with a mock layer switched on. The data is
fictional. Desktop, Android and iOS apps are a later phase (see [docs/guide/native.md](docs/guide/native.md)).

Coding or video agent? Read [AGENTS.md](AGENTS.md) first.

## 60-second quickstart (no build)

```bash
git clone https://github.com/tridz-dev/huf-mock && cd huf-mock
scripts/serve.sh            # Node 20.11+; serves the prebuilt site/
# open http://localhost:8091/huf
```

`site/` is a plain static build. Any host works if it serves files under `/assets/huf/frontend/` from `site/` and
returns `site/index.html` for every other path under `/huf`.

## Knobs

| Knob | Values | Effect |
|---|---|---|
| `?scenario=<name>` | a bundled scenario (see [scenarios/](scenarios/)) | loads that story's data |
| `?state=` | `populated` (default), `empty`, `loading`, `error` | lists and details return data, nothing, never answer, or HTTP 500 |
| `?data=<base64url JSON>` | a `Scenario` object | your own data, no rebuild |
| `?theme=` | `light`, `dark` | the app's own theme setting, saved like a user choice |
| `window.__HUF_MOCK__` | a `Scenario` object set before load | same as `?data=`, for Playwright `addInitScript` |

Choices are remembered per browser tab. In the console, `hufMock.calls` lists every API path a screen hit and
`hufMock.missed` lists the methods that had no data.

Example: `http://localhost:8091/huf/chat?scenario=chat-sales-quote`

## Bundled scenarios

Open with `?scenario=<name>`. Files live in [scenarios/](scenarios/).

| Scenario | What it shows |
|---|---|
| `agents-erpnext-team` | A finance, sales, support and procurement team of agents for Acme Trading on ERPNext. Use with /agents and /agents/<name>#<tab>. |
| `agents-first-agent` | A fresh workspace: providers and models are connected but no agents exist yet. Shows the empty agents list and the New agent flow at /agents/new. |
| `channels-whatsapp-florist` | WhatsApp inbox for a Dubai florist: one live conversation with an order, a payment link and a confirmation template. Open /huf/channels/whatsapp/n/Desert%20Bloom%20Orders/activity/WCONV-9001 |
| `chat-sales-quote` | Sales Assistant prices 25 espresso machines for Desert Rose Cafe, drafts the quotation (artifact) and emails it. Open /chat/CONV-2101; send "Email it to Layla" for the scripted finale, or start /chat?agent=Sales%20Assistant and ask about Desert Rose. |
| `chat-support-whatsapp` | Support Triage reads WhatsApp tickets for Palm Interiors, drafts an Arabic/English reply and raises a replacement order. Open /chat/CONV-2201 and send "Send the reply and book the courier". |
| `dataapps-artifacts` | A chat reply with a chart artifact for /view/MSG-9101 and /artifact/ART-MSG-9101-0. |
| `dataapps-first-table` | Data area with no user tables but app tables visible (first-run video). |
| `default` | Acme Trading (UAE): six agents, a pricing chat, flows, knowledge and analytics. Same as no scenario. |
| `flows-refund-approval` | One custom flow graph (refund request: AI router, manager approval, doc update). Open /flows/FLOW-201. Shows how to compose any graph through methods.get_flow_definition. |
| `knowledge-first-source` | A brand-new knowledge source with no documents: the source page shows its 3-step onboarding (add documents, try a question, connect an agent). Open /knowledge/Warehouse%20SOPs. |
| `knowledge-memory-learning` | Memory page right after the agent learned two new things in today's chat (adds to the built-in memories). Open /memory. |
| `voice-live-call` | HR Onboarding agent with voice calls on. Open /chat/CONV-1005, click 'Talk to this agent': the call goes live and a scripted conversation streams in. |
| `voice-meetings-board` | Meetings list with one meeting being recorded, one summarizing and finished ones; MEET-501 has a full transcript, summary and chat. |

## Layout

| Path | What |
|---|---|
| `site/` | prebuilt mockup, ready to serve |
| `overlay/` | the kit files at their paths inside `huf/frontend/` |
| `patches/main.tsx.patch`, `scripts/apply-hook.mjs` | the boot hook in `src/main.tsx` and the `mockup*` package scripts |
| `scenarios/` | link to the bundled scenarios in `overlay/src/mockup/scenarios/` |
| `examples/` | Playwright scripts: screenshots, all states, video, phone and dark, finding what a screen needs |
| `docs/` | agent guide, per-area guides, feature list |
| `scripts/build.sh [huf-ref]` | clone Huf, apply the kit, rebuild `site/` |
| `scripts/sync-from-worktree.sh <huf>` | copy the kit from a Huf checkout into this repo |

## Rebuild against the latest Huf

```bash
scripts/build.sh                 # Huf default branch
scripts/build.sh feat/ui-mockup  # or any branch or tag
```
Needs git, Node and yarn. The mock layer is only compiled in by `vite.mockup.config.ts`; Huf's production build never
contains it.

## Docs

- [docs/AGENT_GUIDE.md](docs/AGENT_GUIDE.md): run it, scenario format, Playwright recipe, key pages
- [docs/FEATURES.md](docs/FEATURES.md): features that exist and their screens
- [docs/guide/](docs/guide/): per-area notes

## License

AGPL-3.0, the same as Huf. See [LICENSE](LICENSE).
