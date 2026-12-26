# Operating instructions for agents

1. Start: `scripts/serve.sh`, open `http://localhost:8091/huf`. Then read `docs/AGENT_GUIDE.md` and pick screens from
   `docs/FEATURES.md`. Copy a script from `examples/` for screenshots or video.
2. Show only features that exist (listed in `docs/FEATURES.md`). Never mock planned features as shipped.
3. Fictional people and companies only; emails at `.example` domains. No real names, customers, keys or secrets.
4. Change data through scenarios, not by editing seed code. Fast path with no rebuild: pass a `Scenario` as
   `window.__HUF_MOCK__` (Playwright `addInitScript`) or `?data=<base64url JSON>`.
5. To learn what a screen needs: open it, run `hufMock.calls` and `hufMock.missed` in the console, then fill those
   paths in the scenario's `docs` (DocType rows) or `methods` (method return values).
6. To add a bundled scenario: put `<name>.json` in `overlay/src/mockup/scenarios/` (format in
   `overlay/src/mockup/types.ts`), run `scripts/build.sh`, open `?scenario=<name>`. Bundled scenarios are compiled in,
   so the prebuilt `site/` only knows the ones present when it was built.
7. To refresh to the latest Huf: `scripts/build.sh [branch]`. If a screen breaks, check `hufMock.missed` first.
8. Check states with `?state=empty|loading|error`, and reset with `?state=populated` (choices persist per tab).
9. Do not commit `.build/`. Commit `site/` only when it was rebuilt from a clean `scripts/build.sh`.
