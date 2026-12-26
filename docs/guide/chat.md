# Chat in the UI mockup

Base URL: `http://localhost:8090/huf`. Add `?scenario=<name>` and/or `?state=populated|empty|loading|error`
(both are remembered for the tab, so open a fresh tab or pass them again to change).

## URLs

| URL | Shows |
|---|---|
| `/chat` | New chat: agent header, description, starter prompts ("Try"), composer |
| `/chat?agent=Sales%20Assistant` | New chat with that agent picked |
| `/chat/CONV-1001` | Seeded conversation: tool steps, markdown table, quotation artifact |
| `/chat/CONV-1002` … `CONV-1008` | Shorter seeded conversations (bank lines, ticket, onboarding, digest, lead, overdue) |
| `/chat/projects`, `/chat/projects/PROJ-001` | Projects list and one project (its conversations in the rail) |
| `/ui/chat/CONV-1001` | Same chat, standalone shell |
| `/chat/artifacts`, `/chat/scheduled` | Fixed placeholder pages in the product (always empty, no data feeds them) |

Bundled chat scenarios:

- `chat-sales-quote`: open `/chat/CONV-2101?scenario=chat-sales-quote`, send **"Email it to Layla"**.
  Or `/chat?scenario=chat-sales-quote`, send **"What can we offer Desert Rose Cafe?"** (new conversation).
- `chat-support-whatsapp`: open `/chat/CONV-2201?scenario=chat-support-whatsapp`, send **"Send the reply and book the courier"**.

## What feeds what

| UI part | Source |
|---|---|
| Recents rail | `Agent Conversation` rows (`title`, `agent`, `modified`/`last_activity`, `channel: "Chat"`). Sorted by `modified` desc |
| Pinned section | `huf.ai.project_api.get_pinned_conversations` (built in: CONV-1001) |
| Chat header (title, agent) | `Agent Conversation/<name>` |
| Agent header, starter prompts, tool steps on/off, streaming on/off | `Agent` row: `description`, `starter_prompts: [{prompt_text}]`, `show_tool_execution_details: 1`, `run_immediately: 1` |
| Transcript | `Agent Message` rows with `conversation` = id, ordered by `creation` (strictly increasing, at least 1 s apart) |
| Model label under a reply | the run's `Agent Run` row (`model`) via `agent_run` on the message |
| "Stopped" markers / pending bubbles | `Agent Run` rows with `status` Failed / Queued. Give every run `status: "Success", is_child: 0, error_message: ""` |
| Artifact card | `<artifact type="document" title="...">markdown</artifact>` inside message `content`; preview from `huf.ai.artifact_export_api.preview_document_html` (built in) |
| Projects | `huf.ai.project_api.list_projects` / `get_project` (built in, PROJ-001, PROJ-002); a conversation joins one through `project` |

Message row fields:

```json
{"name":"C1-M01","conversation":"C1","kind":"Message","is_agent_message":0,"content":"user text","agent_run":"C1-R1","creation":"2026-12-26 09:00:00.000000"}
{"name":"C1-M02","conversation":"C1","kind":"Tool Result","is_agent_message":1,"agent_run":"C1-R1","tool_name":"get_item_price","tool_status":"Completed","tool_call_id":"call_1","tool_args":"{\"item_code\":\"X\"}","content":"{\"rate\":100}","creation":"2026-12-26 09:01:00.000000"}
{"name":"C1-M03","conversation":"C1","kind":"Message","is_agent_message":1,"agent_run":"C1-R1","content":"**Markdown** answer, tables ok","status":"Success","creation":"2026-12-26 09:02:00.000000"}
```

`is_agent_message` must be the number `1` for agent rows. Consecutive Tool Result rows of one run collapse into "Ran 2 tools …".

## Compose a custom conversation and scripted reply

Smallest scenario (save as `src/mockup/scenarios/chat-<name>.json`, or pass as `window.__HUF_MOCK__` / `?data=`):

```json
{
  "name": "chat-demo",
  "docs": { "Agent": [{
    "name": "Sales Assistant", "agent_name": "Sales Assistant", "description": "Prices and quotations from ERPNext.",
    "provider": "OpenAI", "model": "gpt-5.1", "allow_chat": 1, "disabled": 0,
    "show_tool_execution_details": 1, "run_immediately": 1,
    "starter_prompts": [{ "prompt_text": "Best price for 40 laptops" }]
  }]},
  "addDocs": {
    "Agent Conversation": [{ "name": "C1", "title": "Laptop pricing", "agent": "Sales Assistant", "channel": "Chat",
      "modified": "2026-12-26 09:02:00.000000", "last_activity": "2026-12-26 09:02:00.000000" }],
    "Agent Run": [{ "name": "C1-R1", "conversation": "C1", "status": "Success", "is_child": 0, "error_message": "", "model": "gpt-5.1" }],
    "Agent Message": [ "...rows as above..." ]
  },
  "methods": {
    "mockup.chat.replies": [
      { "match": "email", "title": "Laptop pricing",
        "tools": [{ "name": "send_email", "args": { "to": "khalid@alnoor.example" }, "result": { "sent": true } }],
        "reply": "Sent to Khalid.", "delayMs": 700, "wordMs": 40 },
      { "reply": "Fallback answer for any other prompt." }
    ]
  }
}
```

- `docs.Agent` replaces the whole agent list for that scenario; list every agent the video needs.
- `addDocs` appends to the built-in conversations; use `docs` instead to show only yours.
- Replies: first entry whose `match` is found in the prompt (case-insensitive substring, or `"/regex/i"`) wins;
  an entry without `match` is the fallback. `title` names a new conversation (else the first 60 chars of the prompt).
  `delayMs` = pause before the first token (default 700), `wordMs` = per word (default 40); each tool adds ~0.9 s.
- Change replies live: `hufMock.set({ methods: { "mockup.chat.replies": [...] } })`, no reload needed.
- The sent message and reply are stored (`addDocs`), so the transcript survives a refetch, but not a full page reload.

## Gotchas

- **Token streaming needs `run_immediately: 1` on the agent.** Otherwise the UI uses the REST send and the reply
  appears all at once (still correct, no streaming). The built-in seed agents do not set it; the bundled chat scenarios do.
- **Tool steps need `show_tool_execution_details: 1`** on the agent, else Tool Result rows are hidden.
- Scenario timestamps are absolute strings; keep them in date order and newer than the seed if they should top Recents.
- Messages with equal `creation` may render out of order.
- Any `Agent Message`/`Agent Run` you omit is not synthesized (the chat seed owns those DocTypes), so no filler text leaks in.
- `?state=` is sticky per tab: go back with `?state=populated`.
- `loading`: the stream never answers; `error`: the send fails with the real error toast.
