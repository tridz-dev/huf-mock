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
