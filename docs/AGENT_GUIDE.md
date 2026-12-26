# Huf UI mockup: agent guide

The **real Huf frontend** (this repo's `frontend/`, current code) running with **no backend**. Every API call is answered
inside the browser from seed data and JSON scenarios. Use it to record product videos, take screenshots and compose any
Huf screen with any data. Nothing here touches a Frappe site.

## 1. Run it (pick one)

```bash
cd frontend
yarn mockup                      # dev server, http://localhost:8090/huf (hot reload while you edit scenarios)
yarn mockup:build && yarn mockup:serve   # static build in dist-mockup/, http://localhost:8091/huf
```
`dist-mockup/` is a plain static site: host it anywhere that serves `index.html` for unknown paths under `/huf`
and files under `/assets/huf/frontend/` (`scripts/serve-mockup.mjs` does exactly that).

## 2. The four knobs (URL parameters, remembered for the browser tab)

| Knob | Values | Effect |
|---|---|---|
| `?scenario=<name>` | a file in `src/mockup/scenarios/` without `.json` | loads that story's data |
| `?state=` | `populated` (default), `empty`, `loading`, `error` | every list/detail call returns data, nothing, never answers, or HTTP 500 |
| `?data=<base64url JSON>` | a `Scenario` object | your own data, no file needed |
| `?theme=` | `light`, `dark` | the app's own theme setting, saved like a user choice |
| `window.__HUF_MOCK__` | a `Scenario` object, set before the app loads | same, for Playwright (`page.addInitScript`) |

Example: `http://localhost:8090/huf/agents?scenario=agents-erpnext-team&state=populated`.
Because choices are remembered per tab, add `?state=populated` to go back to normal after an `empty` take.

## 3. Scenario format (compose anything)

```jsonc
{
  "name": "my-video",
  "state": "populated",                       // default state for this scenario
  "user": { "name": "lena@acme.example", "full_name": "Lena Fischer" },
  "docs": {                                   // REPLACE the rows of a DocType
    "Agent": [ { "name": "Quote Bot", "agent_name": "Quote Bot", "provider": "OpenAI", "model": "gpt-5.1", "disabled": 0, "allow_chat": 1, "description": "Drafts quotations." } ]
  },
  "addDocs": {                                // APPEND to the built-in rows
    "Agent Conversation": [ { "name": "CONV-9001", "title": "Renewal for Gulf Freight", "agent": "Sales Assistant" } ]
  },
  "methods": {                                // the `message` a whitelisted method returns, verbatim
    "huf.ai.flow.api.get_site_timezone": "Asia/Dubai"
  }
}
```
Priority, lowest to highest: built-in seed, then `?scenario=`, then `?data=`, then `window.__HUF_MOCK__`, then
`window.hufMock.set(...)` at runtime.

- **Records** (`/api/resource/<DocType>`, `frappe.client.get_list/get_count/get`) read `docs`. Filters (`=`, `!=`, `in`,
  `like`), `order_by` and paging are applied. A DocType nobody seeded gets plausible rows built from the requested field
  names, so no list is ever blank by accident.
- **Methods** (`/api/method/<dotted.name>`) read `methods`, then built-in handlers in `src/mockup/methods/*.ts`, then
  fall back to `[]` or `{}`.
- Find out what a screen calls: open it, then in the console run `hufMock.calls` (every API path) and `hufMock.missed`
  (methods with no data yet, so they show as empty). Put what you need into `methods` or `docs`.

Dates: write `"ago:90"` for any datetime value (90 minutes before now) so a scenario never looks stale.

Encode `?data=` in Node: `Buffer.from(JSON.stringify(s)).toString('base64url')`.

## 4. Playwright recipe (video or screenshots)

```js
await page.addInitScript((s) => { window.__HUF_MOCK__ = s; }, scenario);
await page.setViewportSize({ width: 1440, height: 900 });      // phone: 390 x 844
await page.goto('http://localhost:8091/huf/chat/CONV-1001?state=populated');
await page.waitForLoadState('networkidle');
await page.screenshot({ path: 'chat.png' });
```
Record video with `browser.newContext({ recordVideo: { dir, size } })`. Dark theme: Settings > Appearance in the app, or
set it once and it persists. Crash sweep of every route: `node mockup/sweep.mjs` (env `MOCKUP_URL`, `SHOTS`, `CHROME`).

## 5. Key pages

Pick features and their screens from [FEATURES.md](FEATURES.md). Per-area notes (routes, the data behind each part,
JSON to compose it, gotchas):

| Area | Guide |
|---|---|
| Chat, scripted replies | [guide/chat.md](guide/chat.md) |
| Agents list and the agent settings form | [guide/agents.md](guide/agents.md) |
| Knowledge, memory, playground | [guide/knowledge.md](guide/knowledge.md) |
| WhatsApp, Telegram, gateways, integrations | [guide/channels.md](guide/channels.md) |
| Data tables, apps, artifacts, solutions | [guide/dataapps.md](guide/dataapps.md) |
| Meetings, live voice, DeskAI | [guide/voice.md](guide/voice.md) |
| Flows, procedures, decisions, automations | [guide/flows.md](guide/flows.md) |
| Home, dashboard, executions, analytics, settings, everything else | [guide/pages.md](guide/pages.md) |
| Desktop, Android, iOS apps | [guide/native.md](guide/native.md) |

## 6. Rules

- Show only features that exist in the code. Planned items are not mocked as shipped.
- Fictional people and companies only; emails at `.example` domains.
- Change data through scenarios. Edit `src/mockup/seed/*.ts` or `methods/*.ts` only to change the defaults everyone gets.
- The mockup is only compiled in with `vite.mockup.config.ts` (`VITE_HUF_MOCKUP=1`); the production build never contains it.
