# Voice, meetings, DeskAI (mockup guide)

Data: `src/mockup/seed/voice.ts`. Handlers: `src/mockup/methods/voice.ts` (they read seeded DocTypes, so scenario `docs` recompose the screens).

| Route | Shows | Data |
|---|---|---|
| `/meetings` | status pills (Recording/Processing/Failed/Completed), meeting cards | `Meeting` rows via `meeting_api.list_meetings` + `get_meeting_status_counts` (both derived from rows) |
| `/meetings/:id` | summary (Headline, Key Points, Decisions, Action Items), timestamped transcript, "Ask this meeting" chat, failed-step card | `Meeting` (`summary` markdown with exactly those `## ` headings), `Meeting Recording Chunk` (filtered by `meeting`, ordered by `sequence`), `Meeting Chat Message` (by `meeting`) |
| `/meetings/:id/record` | recorder: Recording pill, live timer, mute/pause/stop, "Share tab audio" | starts on mount; any id works (try `MEET-401`) |
| `/settings/deskai` | DeskAI launcher on/off, default assistant, allowed actions, approval mode, launcher position/style, voice | `huf.ai.deskai.settings_api.get_settings` (override in `methods`; `cutover_status` other than `Suppression Verified`/`Not Required` shows the disabled warning) |
| `/subscription-runtimes`, `/subscription-runtimes/RUNTIME-1001` | Claude/Codex/Gemini CLI runtimes, transport, auth status | `Subscription Runtime` rows (`auth_status`: ready, waiting_user, failed, ...) |
| `/chat/<conv>` with a voice agent | "Talk to this agent" phone button, full-screen live call overlay | agent needs `voice_enabled: 1` and `agent_modality` `Both` or `Voice` |
| `/ssh`, `/console` | `/ssh` is a static page; `/console` redirects to `/playground` | none |

Meeting transcripts have no speaker field. Put the speaker in the text: `"transcript_text": "Omar Haddad: Yes, Wednesday works."`.

## Scenarios
- `voice-meetings-board`: one Recording, one Summarizing, one Completed (`MEET-501`, with transcript, summary and chat).
- `voice-live-call`: `HR Onboarding` with voice on. Open `/chat/CONV-1005?scenario=voice-live-call` and click **Talk to this agent**.

Minimal meeting JSON:
```json
{ "docs": {
  "Meeting": [{ "name": "MEET-9", "title": "Pricing sync", "status": "Completed", "duration_seconds": 900, "started_at": "2026-12-26T07:00:00Z",
    "summary": "## Headline\n...\n\n## Key Points\n- ...\n\n## Decisions\n- ...\n\n## Action Items\n- [ ] **Name**: task" }],
  "Meeting Recording Chunk": [{ "name": "C1", "meeting": "MEET-9", "sequence": 0, "upload_status": "Transcribed", "duration_seconds": 45, "transcript_text": "Lena Fischer: ..." }],
  "Meeting Chat Message": [{ "name": "M1", "meeting": "MEET-9", "role": "user", "content": "..." }] } }
```
Statuses: Draft, Recording, Paused, Stopped, Transcribing, Summarizing, Completed, Failed (`failed_step`: Transcription, Summary, Model Not Configured; plus `last_error`).

## Showing a live call
`voice.ts` installs two mockup-only stubs: a quiet synthetic microphone used when no real one exists, and a fake WebSocket for the `signed_url` that `huf.ai.voice.api.start_session` returns. The call goes **Live** after about 0.6 s, then transcript lines appear every 2.2 s. Change the lines with
`"methods": { "mockup.voice.script": [["agent","Hi..."],["user","..."]] }`. To freeze on "Connecting", set `"huf.ai.voice.api.start_session": { "engine": "elevenlabs_convai", "signed_url": "wss://invalid.example/x" }`: the call shows Connecting, then errors.
In Playwright: `await page.getByRole('button', { name: 'Talk to this agent' }).first().click(); await page.waitForTimeout(7000);`

## Voice settings
`Elevenlabs Settings`, `Groq Settings` and `OpenAI Settings` singles are seeded. Agent voice fields (engine list, config schema) come from `huf.ai.voice.api.list_engines` / `get_config_schema`: ElevenLabs Conversational AI, plus a realtime model through an OpenAI-compatible LiteLLM sidecar.

## Gotchas
- `get_meeting_status_counts` must return `{ counts: {...} }`; a flat object crashes `/meetings`.
- The list card shows the raw start of `summary` (including `## Headline`). For a cleaner card, start `summary` with a plain sentence. Doing that loses the structured detail view.
- No audio plays during the mock call; the recorder timer is real time, so wait before you capture it.
- The settings page `VoiceSettingsTab` is not routed in the app, so there is no STT/TTS settings screen to show. There is also no OCR settings or Ollama-specific screen.
