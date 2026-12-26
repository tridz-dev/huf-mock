# Native and shell apps: mock screens from the same scenario JSON

Surveyed 2026-12-26. Key fact: **none of the Huf apps is a WebView/Electron shell around `/huf`.** Each one has its own UI
and calls Frappe endpoints directly (`/api/method/huf.ai.*`, `/huf/stream/:agent` SSE, Socket.IO). So "point the shell at
the mockup URL" does not work for any of them as-is. The mockup's fake backend (`src/mockup/install.ts`) answers only
**axios** calls inside the SPA; it is not an HTTP server.

Legend: **NOW** works today with no new code. **LATER** needs the step listed.

## Summary

| App | Repo | Stack | Latest | UI type | Backend access |
|---|---|---|---|---|---|
| Desktop | `/home/ubuntu/Code/Huf/desktop-poc` | Electron + electron-vite, React, Radix/Tailwind | 2026-10-27, branch `swarm/desktop-pre-develop-sync` | Own React renderer (`src/renderer`), loads its own bundle, not `/huf` | `fetch()` to `${siteUrl}/api/method/huf.ai.*`, `/huf/stream/*` SSE, Socket.IO; local executor via preload `window.desktop` IPC |
| Android | `/home/ubuntu/Code/Huf/huf_mobile/android` | Kotlin 2.3, Jetpack Compose, AGP 8.11, minSdk 26 | files 2026-11-10 (no git repo here) | Native Compose; WebView only for artifact HTML (`HufArtifactWebView.kt`) | REST + SSE to the Huf site (`core/HufRequestBuilder.kt`), API key or session+CSRF |
| iOS | `/home/ubuntu/Code/Huf/huf_mobile/ios` | SwiftUI, SwiftPM, iOS 17, swift-markdown-ui | files 2026-11-10 (no git repo here) | Native SwiftUI; `WKWebView` only for artifact HTML (`HUFWebCanvas`) | `URLSession` to `api/method/huf.ai.*`, SSE (`HufStreamingClient`), Socket.IO |
| Legacy PWA | `/home/ubuntu/Code/Huf/pwa_poc` | React 19, Vite, Tailwind 4 | 2026-11-10, `main` | Own web UI, deprecated | `fetch` to Huf site |
| SPA extras | `frontend/src/pwa`, `src/deskai`, `src/embed` | part of this SPA | this worktree | `pwa/registerSW.ts` = service worker only; `deskai` = Desk AI adapters/tests; `embed` = iframe flow builder (`/huf/embed/...`, `mount.ts`) | axios, so mockable |

Also useful: `/home/ubuntu/Code/Huf/huf_mobile/huf-mobile-design/project/*.dc.html` (Claude Design HTML prototypes of the
mobile app: `HUF Mobile`, `HUF Screens`, `HUF Components`), and Android captures in `android/docs/screenshots/`.

## Desktop (Electron)

What: "local execution plane". Chat with agents, plus local workspace, terminal (pty), process manager, approval gate for
local tool actions.
Key screens (`src/renderer/components`): `ConnectionConfig`, `ChatLayout`/`ChatPanel`/`MessageList` (streamed chat,
artifacts, charts, JSX/web previews), `ApprovalDialog`/`ApprovalInline`, `ExecutionPanel`, `TerminalPanel`,
`ArtifactPanel`, projects and scheduled dialogs, integrations (`GatewayAccessPanel`, `GatewayHealthCard`), custom `TitleBar`
(frameless window).
Run here: `cd desktop-poc && npm install && npx electron-vite dev` (needs a display; this server is headless, use xvfb).

Video mock options:
1. **NOW (approximate):** render the SPA chat (`yarn mockup` at :8090, `/huf/...?scenario=<name>`) at 1440x900 and put
   it in a macOS window frame in post. This shows the Huf web chat, not the desktop renderer; label it as such.
2. **LATER (true desktop screens, small):** run `src/renderer` in a plain browser with (a) a stub `window.desktop` (preload
   API: workspace, pty, approvals return canned data) and (b) a `fetch` interceptor that maps `/api/method/<m>` to the same
   handler table the SPA mockup uses (`src/mockup/methods.ts` plus scenario `methods`/`docs`). Steps: export the mockup's
   request resolver as a pure function `(method, path, body) => response`; write `desktop-poc/src/renderer/mock.ts`
   that wraps `window.fetch` and fakes SSE as a `ReadableStream` from scenario chat turns; add a vite config that serves
   the renderer without Electron. Same scenario JSON then drives both.

## Android (native Compose)

What: native client. Sign-in (API key or user/password, saved server profiles), conversation list/search/pins, chat with
SSE streaming, agent/project picker, rich messages (Markdown, charts, Mermaid, tool-call transcripts), artifact browser,
attachments and voice, automations, read-only desktop host list, account confirmation. Light/dark, English/Arabic RTL.
Build here: Android SDK present at `~/Android/Sdk` (emulator, system-images), `adb` and `java` on PATH:
`cd huf_mobile/android && ./gradlew :app:assembleDebug`, install on emulator; emulator reaches host at `http://10.0.2.2:<port>`.

Video mock options:
1. **NOW (approximate):** SPA mockup at phone viewport (412x915, DPR 2.625) in a Pixel frame. Web layout, not Compose.
2. **NOW (static):** existing fixture captures in `android/docs/screenshots/` (sign-in, artifacts, charts, automations).
3. **LATER (real app, fake server):** the app needs a real HTTP endpoint, so build a tiny **scenario server**: Node script
   that imports the mockup resolver and serves `/api/method/*`, `/huf/stream/*` (SSE from scenario turns), login
   (`/api/method/login` sets `sid`), `/api/method/frappe.auth.get_logged_user`. Point the debug app at
   `http://10.0.2.2:<port>`, sign in with any key, screen-record via `adb shell screenrecord`. Socket.IO can stay absent
   if the app falls back to SSE/polling (verify). This one server also serves Desktop and iOS.
4. **LATER alt:** Compose `@Preview`/screenshot tests fed from a JSON fixture (Paparazzi/Roborazzi). Pixel-perfect stills,
   no motion; needs a JSON-to-DTO loader in tests.

## iOS (native SwiftUI)

What: native client. Screens in `Sources/HufMobileApp`: `HUFConnectionView` (site URL, site name, socket port, auth),
`HUFChatsListView`, `HUFChatThreadView` (SSE streaming, tool groups `HUFToolGroupView`, charts `HUFChartArtifactView`,
artifact HTML in `WKWebView`), `HUFAgentsView`, `HUFProjectsView`, `HUFDesktopHostsView`, `HUFYouView` (tab bar app).
Build: needs macOS + Xcode 15 (`tools/build-sim-app.sh <udid>`). **Cannot build on this Linux server.**

Video mock options:
1. **NOW (approximate):** SPA mockup at 390x844 (DPR 3) in an iPhone frame.
2. **LATER:** on a Mac, run the simulator against the scenario server above (same as Android option 3), record with
   `xcrun simctl io <udid> recordVideo`. Alt: SwiftUI previews with DTOs decoded from scenario JSON.

## Doing the phone-viewport SPA capture today

```js
// Playwright
const ctx = await browser.newContext({ ...devices['Pixel 7'] }); // or devices['iPhone 15']
await ctx.addInitScript(s => { window.__HUF_MOCK__ = s }, scenarioJson);
const page = await ctx.newPage();
await page.goto('http://localhost:8090/huf/chat?scenario=<name>', { waitUntil: 'networkidle' });
```
Record with `recordVideo` on the context; add the device frame in post (or an HTML wrapper page with a frame image and
the SPA in an iframe sized to the device). Check that the SPA's mobile layout looks right per screen first; it is a
responsive web app, so state honestly in the video that it is the web app on a phone.

## Next steps, in order

1. Extract the mockup's request resolver from `install.ts` into a pure, framework-free module (no axios types).
2. `mockup/server.mjs`: HTTP scenario server on that resolver (REST, login/session, SSE chat). Unlocks real Android
   (here) and iOS (on a Mac) recordings with the same JSON.
3. Desktop: browser-run renderer with `window.desktop` stub and fetch shim, or run Electron under xvfb against the server.
4. Optional: device-frame wrapper page and Playwright presets (Pixel 7, iPhone 15, desktop window) in `mockup/shots.mjs`.
