/**
 * Seed rows for the voice + meetings + DeskAI area. Handlers in methods/voice.ts read these DocTypes,
 * so a scenario that replaces `Meeting` / `Meeting Recording Chunk` / `Meeting Chat Message` recomposes the screens.
 * Transcript speakers: Huf has no diarization field, so speakers are written into chunk text as "Name: words".
 */
import { ago } from '../synth';

const ME = 'maya@acme.example';
const iso = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

const SUMMARY_301 = `## Headline
Q1 pipeline is AED 4.2M; Al Noor Trading renewal and the Gulf Freight pilot are the two deals to close this month.

## Key Points
- Pipeline grew 18% week on week, mostly from the distributor channel.
- Al Noor Trading wants the 3-year warranty bundled into the laptop quotation.
- Gulf Freight pilot is blocked on a signed data processing agreement.
- Discount approvals above 8% are taking two days; target is same day.

## Decisions
- Volume discount for Al Noor capped at 6%, warranty included at cost.
- Sales Assistant agent drafts all quotations under AED 250k; managers approve above that.

## Action Items
- [ ] **Omar Haddad**: send revised Al Noor quotation by Wednesday
- [ ] **Lena Fischer**: chase the Gulf Freight DPA with their legal team
- [ ] **Maya Rahman**: set up a same-day approval flow for discounts over 8%
- [ ] **Priya Nair**: share the distributor pipeline report before Friday`;

const SUMMARY_302 = `## Headline
Kickoff agreed: ERPNext go-live for Al Noor Trading on 15 February with a two-week parallel run.

## Key Points
- 3 warehouses, 1,900 active items, opening stock from the old system.
- Arabic print formats required for invoices and delivery notes.

## Decisions
- Data migration happens in two passes: masters first, open transactions in the final week.

## Action Items
- [ ] **Khalid Mansour**: share item master export by Monday
- [ ] **Omar Haddad**: draft Arabic invoice print format`;

const SUMMARY_304 = `## Headline
Support first-response time fell to 38 minutes after Support Triage started tagging tickets.

## Key Points
- 71% of new tickets are now tagged and routed automatically.
- Refund requests still need a human check before replying.

## Decisions
- Keep the human approval step on refunds for another month.

## Action Items
- [ ] **Priya Nair**: review 20 auto-tagged tickets for accuracy`;

type M = [string, string, string, number, number, string, string];
const MEETINGS: M[] = [
  ['MEET-301', 'Weekly sales review', 'Completed', 2860, 120, SUMMARY_301, 'Maya Rahman, Omar Haddad, Lena Fischer, Priya Nair'],
  ['MEET-302', 'Al Noor Trading kickoff', 'Completed', 1720, 1500, SUMMARY_302, 'Maya Rahman, Omar Haddad, Khalid Mansour'],
  ['MEET-303', 'Finance month-end sync', 'Transcribing', 2400, 40, '', 'Maya Rahman, Sara Ali'],
  ['MEET-304', 'Support retro', 'Completed', 1980, 4000, SUMMARY_304, 'Priya Nair, Daniel Brooks'],
  ['MEET-305', 'Hiring loop debrief', 'Summarizing', 1260, 15, '', 'Maya Rahman, Daniel Brooks'],
  ['MEET-306', 'Vendor call: Gulf Freight', 'Failed', 900, 6000, '', 'Lena Fischer'],
];

const Meeting = MEETINGS.map(([name, title, status, dur, m, summary, participants]) => ({
  name, title, status, participants, summary, owner: ME,
  description: `${title} with the team.`,
  started_at: iso(m + dur / 60), stopped_at: iso(m), duration_seconds: dur, chunk_count: Math.round(dur / 45),
  transcript_language: 'en', context_completed: 1, is_system_owned: 0,
  failed_step: status === 'Failed' ? 'Transcription' : '', last_error: status === 'Failed' ? 'The speech-to-text provider rejected the audio: quota exceeded.' : '',
  creation: ago(m + dur / 60), modified: ago(m),
}));

const LINES_301: [string, string][] = [
  ['Maya Rahman', 'Morning everyone. Let us start with the pipeline. Priya, where are we for Q1?'],
  ['Priya Nair', 'We are at 4.2 million dirhams, up 18 percent on last week. Most of the growth is the distributor channel.'],
  ['Maya Rahman', 'Good. Omar, Al Noor Trading. What do they need to sign?'],
  ['Omar Haddad', 'They want the three-year warranty bundled in. I asked the Sales Assistant agent for a draft, it came back at 168 thousand with the warranty line.'],
  ['Maya Rahman', 'Keep the volume discount at 6 percent and include the warranty at cost. Can you send it by Wednesday?'],
  ['Omar Haddad', 'Yes, Wednesday works.'],
  ['Lena Fischer', 'Gulf Freight is still blocked on the data processing agreement. Their legal team has had it for nine days.'],
  ['Maya Rahman', 'Please chase them today. Last thing: discount approvals over 8 percent are taking two days.'],
  ['Priya Nair', 'Could we route those through a flow with a same-day approval step?'],
  ['Maya Rahman', 'Yes, I will set that up this week. Thanks all.'],
];

const LINES_OTHER: [string, string][] = [
  ['Maya Rahman', 'Thanks for joining. Let us go through the agenda.'],
  ['Omar Haddad', 'First item is the timeline. We are on track for the date we agreed.'],
  ['Khalid Mansour', 'On our side the item export will be ready by Monday.'],
  ['Maya Rahman', 'Great. Any blockers?'],
  ['Omar Haddad', 'Only the Arabic print formats. I will draft those next.'],
];

const chunks = (meeting: string, lines: [string, string][], status = 'Transcribed') => lines.map(([who, text], i) => ({
  name: `${meeting}-CH-${String(i + 1).padStart(3, '0')}`, meeting, sequence: i, upload_status: status,
  duration_seconds: 45, client_started_at: String(i * 45), transcript_text: `${who}: ${text}`, retry_count: 0,
}));

const Chunk = [
  ...chunks('MEET-301', LINES_301),
  ...chunks('MEET-302', LINES_OTHER),
  ...chunks('MEET-304', LINES_OTHER),
  ...chunks('MEET-303', LINES_OTHER.slice(0, 3)),
  ...chunks('MEET-305', LINES_OTHER),
  ...chunks('MEET-306', LINES_OTHER.slice(0, 2)).map((c, i) => (i === 1 ? { ...c, upload_status: 'Failed', transcript_text: '', transcription_error: 'Quota exceeded' } : c)),
];

const ChatMessage = [
  ['user', 'What did we decide about the Al Noor discount?', 30],
  ['assistant', 'The volume discount for **Al Noor Trading** is capped at **6%**, and the 3-year warranty is included at cost. Omar Haddad sends the revised quotation by Wednesday.', 29],
].map(([role, content, m], i) => ({
  name: `MCM-${401 + i}`, meeting: 'MEET-301', role, content, applied_to_summary: 0, creation: ago(m as number),
}));

const runtime = (i: number, runtime_name: string, provider_family: string, transport_type: string, auth_status: string, extra = {}) => ({
  name: `RUNTIME-${1001 + i}`, runtime_name, provider_family, transport_type, auth_status, enabled: 1, runtime_mode: 'Subscription CLI',
  cli_type: { Claude: 'claude', Codex: 'codex', Gemini: 'gemini' }[provider_family], cli_path: '',
  working_directory: '/home/frappe/agents', timeout_seconds: 600, max_output_bytes: 1048576, owner_user: ME,
  tenancy_policy: 'owner_only', detected_version: { Claude: '2.4.1', Codex: '0.98.0', Gemini: '1.6.2' }[provider_family],
  last_tested_on: ago(60 * (i + 1)), last_test_status: auth_status === 'failed' ? 'Failed' : 'Success',
  auth_method: 'Device code', auth_account_hint: auth_status === 'ready' ? 'maya@acme.example' : '',
  last_auth_checked_at: ago(60 * (i + 1)), last_auth_success_at: auth_status === 'ready' ? ago(60 * (i + 2)) : '',
  capabilities_snapshot: JSON.stringify({ session_resume: true, structured_output: true, streaming: true, vision: provider_family !== 'Codex', mcp: true }, null, 2),
  modified: ago(60 * (i + 1)), ...extra,
});

const SubscriptionRuntime = [
  runtime(0, 'Claude Code on build server', 'Claude', 'SSH', 'ready', { ssh_connection: 'SSH-1001' }),
  runtime(1, 'Codex in sandbox', 'Codex', 'Docker', 'ready', { docker_container: 'huf-codex-sandbox', docker_workdir: '/workspace' }),
  runtime(2, 'Gemini CLI (local)', 'Gemini', 'Local', 'waiting_user'),
  runtime(3, 'Claude Code (finance team)', 'Claude', 'Local', 'failed', { enabled: 0, tenancy_policy: 'explicit_roles', auth_error_code: 'token_expired', auth_error_message: 'The saved login expired. Sign in again.' }),
];

export default {
  Meeting,
  'Meeting Recording Chunk': Chunk,
  'Meeting Chat Message': ChatMessage,
  'Subscription Runtime': SubscriptionRuntime,
  'Elevenlabs Settings': [{ name: 'Elevenlabs Settings', provider: 'ElevenLabs', agent_id: 'agent_mock_7f3c2a', webhook_secret: '********', modified: ago(3000) }],
  'Groq Settings': [{ name: 'Groq Settings', provider: 'Groq', api_url: 'https://api.groq.com/openai/v1/audio/transcriptions', method: 'POST', auth_type: 'Bearer Token', file_param: 'file', enabled: 1, model: 'whisper-large-v3-turbo', api_key: '********', response_path: 'text', modified: ago(2000) }],
  'OpenAI Settings': [{ name: 'OpenAI Settings', provider: 'OpenAI', api_url: 'https://api.openai.com/v1/audio/transcriptions', method: 'POST', auth_type: 'Bearer Token', file_param: 'file', enabled: 0, model: 'gpt-4o-transcribe', api_key: '********', response_path: 'text', modified: ago(2500) }],
} as Record<string, Record<string, unknown>[]>;
