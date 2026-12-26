# AGENTS.md: Huf UI mockup

You are making Huf screens, screenshots or videos with fake data. Follow this exactly.

## Start (2 minutes)

1. `cd frontend && yarn mockup` (keep it running). Base URL: `http://localhost:8090/huf`.
2. Read [FEATURES.md](FEATURES.md) to pick features and the routes that show them. Read the matching `guide/<area>.md`.
3. Copy a scenario from `../src/mockup/scenarios/` or [examples/scenarios/](examples/scenarios/) and edit the data.
4. Load it: Playwright `addInitScript(s => window.__HUF_MOCK__ = s, scenario)`, or `?data=<base64url JSON>`, or
   save it as `src/mockup/scenarios/<name>.json` and open `?scenario=<name>`.
5. Shoot: see [examples/](examples/) (`05-record-video.mjs` for video, `04-all-states.mjs` for states).

## Rules

- **Only built features.** If FEATURES.md lists it under planned, not found or claims to avoid, don't show it as working.
- **Fictional data only.** Invented people and companies, emails at `.example` domains, obviously fake phone numbers.
  Never paste real customer data or secrets into a scenario.
- **Change data through scenarios**, not by editing components. Edit `src/mockup/seed/*.ts` or `methods/*.ts` only to
  improve defaults for everyone, and keep each area in its own file.
- **Never edit app code** (`src/` outside `src/mockup/`) for a video. If a screen can't be reached with data alone,
  report it.
- **State is remembered per tab.** After an `empty`/`error` take, open the next URL with `?state=populated`.

## When a screen looks empty or wrong

1. In the page console: `hufMock.calls` (every API path the screen hit) and `hufMock.missed` (methods with no data).
   Or run `node mockup/examples/07-find-what-a-screen-needs.mjs /route`.
2. Find the response shape in `src/services/<area>Api.ts` (the function that calls that method) and its type in
   `src/types/`.
3. Add it under `"methods": { "<dotted.method>": <message value> }` or rows under `"docs": { "<DocType>": [...] }`.
4. Lists ignore unknown filter fields (they don't hide rows). A record's `name` must match the id in the URL.

## Checks before you hand over

- `node mockup/sweep.mjs <your routes>` shows `ok` in every state you use.
- You looked at every screenshot. No placeholder text, no "Something went wrong", no toasts you didn't intend.
- `npx tsc --noEmit -p tsconfig.app.json` passes if you touched any `.ts`.

## Keep it current

The kit runs the frontend in this checkout, so pulling the latest Huf updates the screens. After a pull, run
`node mockup/sweep.mjs`. A crash usually means an API response shape changed: fix the handler in
`src/mockup/methods/<area>.ts`.
