# Examples

Start the mockup first (`yarn mockup`, port 8090), then run any example from `frontend/`:
`node mockup/examples/<file>`. Output goes to `$OUT` (default `mockup-out/`). Env: `MOCKUP_URL`, `CHROME` (Chromium path if Playwright's own is missing).

| File | Shows how to |
|---|---|
| `01-screenshot-default.mjs` | screenshot key pages with the built-in demo data |
| `02-seed-your-data.mjs` | load your own records from `scenarios/minimal.json` (docs replace, addDocs append) |
| `03-compose-in-code.mjs` | generate data in code and pass it with `?data=` (prints a URL you can open in any browser) |
| `04-all-states.mjs [route]` | one screen in populated, empty, loading and error |
| `05-record-video.mjs` | record a walkthrough video: hub, agents, agent tabs, chat with typing |
| `06-phone-and-dark.mjs` | phone viewport and `?theme=dark` |
| `07-find-what-a-screen-needs.mjs [route]` | list the API calls a screen makes and which have no data yet |
| `scenarios/minimal.json` | smallest useful scenario |
| `scenarios/override-method.json` | override a whitelisted method's result and append rows |
