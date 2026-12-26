# Huf UI mockup kit

The real Huf web app (this `frontend/`, always the current code) running **with no backend**. A fake Frappe backend
inside the browser answers every API call from seed data and JSON **scenarios**, so you can open any Huf screen, fill
it with any story and record it. Built for product videos, screenshots, design reviews and demos.

```bash
cd frontend
yarn mockup                         # http://localhost:8090/huf  (dev, hot reload)
# or a static build you can host anywhere:
yarn mockup:build && yarn mockup:serve   # http://localhost:8091/huf
```

Open `http://localhost:8090/huf/agents/Sales%20Assistant`: a fully filled agent settings form, no server.

## What's in here

| Path | What it is |
|---|---|
| [AGENTS.md](AGENTS.md) | Short operating rules for agents. **Read first.** |
| [AGENT_GUIDE.md](AGENT_GUIDE.md) | How it works: knobs, scenario format, Playwright recipes |
| [FEATURES.md](FEATURES.md) | Every Huf feature checked against the code, with the screen to show it on, plus claims to avoid and video storylines |
| [guide/](guide/) | Per-area notes: chat, agents, knowledge, channels (WhatsApp/Telegram), data & apps, voice & meetings, flows, other pages, native apps |
| [examples/](examples/) | Runnable scripts: screenshots, seeding, composing in code, all states, recording a video, phone size and dark theme, finding what a screen needs |
| `../src/mockup/` | The engine: `install.ts` (fake backend), `seed/` (default data), `methods/` (API handlers per area), `scenarios/` (bundled stories) |
| `sweep.mjs` | Opens every route in every state and reports crashes |

## Knobs

`?scenario=<name>` · `?state=populated|empty|loading|error` · `?theme=light|dark` · `?data=<base64url scenario JSON>` ·
`window.__HUF_MOCK__ = {...}` before load · `window.hufMock` in the console (`calls`, `missed`, `set()`, `scenarios`).

## Scope

- Real screens, fake data. Shows only what the code has (see FEATURES.md).
- Web app only, at any viewport. The desktop (Electron), Android and iOS apps have their own native UIs: a later
  phase, plan in [guide/native.md](guide/native.md).
- Production builds never include the mockup (it is compiled in only by `vite.mockup.config.ts`).
