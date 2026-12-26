/**
 * Voice, meetings, DeskAI and subscription-runtime handlers. Reads seed/voice.ts DocTypes through ctx.docs,
 * so scenarios recompose these screens by replacing `Meeting`, `Meeting Recording Chunk`, `Meeting Chat Message`.
 *
 * Also installs two mockup-only browser stubs at import time (this module is only bundled in the mockup build):
 *  - getUserMedia fallback: when no real microphone exists, returns a quiet synthetic audio stream, so the
 *    meeting recorder and voice calls reach their live state.
 *  - a fake WebSocket for `wss://voice.mockup.invalid/...` (the signed_url start_session returns): opens, then
 *    plays a scripted conversation as ElevenLabs transcript frames. Script override: scenario
 *    methods["mockup.voice.script"] = [["user"|"agent", "text"], ...].
 */
import { ago } from '../synth';
import type { Ctx, MethodFn, Row } from '../types';

type Fn = MethodFn;

const PROCESSING = ['Stopped', 'Transcribing', 'Summarizing'];

const meetingRows = (c: Ctx) => c.docs('Meeting');
const findMeeting = (c: Ctx, name: unknown) => meetingRows(c).find((r) => r.name === name);

const listMeetings: Fn = (p, _s, c) => {
  let rows = [...meetingRows(c)];
  if (p.status === 'Processing') rows = rows.filter((r) => PROCESSING.includes(String(r.status)));
  else if (p.status) rows = rows.filter((r) => r.status === p.status);
  if (p.search) rows = rows.filter((r) => String(r.title || '').toLowerCase().includes(String(p.search).toLowerCase()));
  const start = Number(p.start || 0);
  const limit = Number(p.limit || 20);
  const page = rows.slice(start, start + limit).map((r) => ({
    name: r.name, title: r.title, description: r.description, status: r.status, started_at: r.started_at,
    stopped_at: r.stopped_at, duration_seconds: r.duration_seconds, chunk_count: r.chunk_count,
    summary: r.summary, failed_step: r.failed_step, last_error: r.last_error, modified: r.modified,
  }));
  return { meetings: page, has_more: start + limit < rows.length, total: rows.length };
};

const statusCounts: Fn = (_p, _s, c) => {
  const counts: Record<string, number> = {};
  meetingRows(c).forEach((r) => { counts[String(r.status)] = (counts[String(r.status)] || 0) + 1; });
  return { counts };
};

const getMeeting: Fn = (p, _s, c) => {
  const name = p.meeting_name;
  const meeting = findMeeting(c, name) ?? { name, title: 'New meeting', status: 'Recording', started_at: new Date().toISOString(), duration_seconds: 0, chunk_count: 0 };
  const chunks = c.docs('Meeting Recording Chunk').filter((r) => r.meeting === name).sort((a, b) => Number(a.sequence) - Number(b.sequence));
  const transcript = chunks.map((ch) => ch.transcript_text).filter(Boolean).join('\n\n');
  return { meeting: { transcript, ...meeting }, chunks };
};

const lifecycle = (status: string): Fn => (p) => ({ meeting_name: p.meeting_name, status });

const ASK_REPLY = 'From the transcript: **Omar Haddad** sends the revised Al Noor quotation by Wednesday, **Lena Fischer** chases the Gulf Freight DPA today, and **Maya Rahman** sets up a same-day approval flow for discounts over 8%.';

// ---- DeskAI ----
const DESKAI = {
  settings: {
    version: 1, enabled: true, default_agent: 'Sales Assistant',
    allowed_actions: ['navigate', 'record_read', 'list_read', 'report_read', 'studio_draft_text'],
    launcher_position: 'Bottom Right', launcher_style: 'Icon + Label', voice_enabled: true, max_approval_mode: 'ask',
  },
  revision: 'rev-20261226-1', cutover_status: 'Suppression Verified',
};

// ---- Voice engines ----
const ENGINES = [
  { key: 'elevenlabs_convai', label: 'ElevenLabs Conversational AI', kind: 'hosted' },
  { key: 'litellm_realtime', label: 'Realtime model (OpenAI-compatible)', kind: 'realtime' },
];
const SCHEMAS: Record<string, unknown[]> = {
  elevenlabs_convai: [
    { key: 'agent_id', label: 'ElevenLabs agent ID', type: 'text', help_text: 'Leave blank to use the site default from Elevenlabs Settings.' },
    { key: 'voice_id', label: 'Voice', type: 'select', default: 'aria', options: [{ value: 'aria', label: 'Aria (warm)' }, { value: 'roger', label: 'Roger (calm)' }] },
  ],
  litellm_realtime: [
    { key: 'model', label: 'Realtime model', type: 'text', default: 'gpt-realtime' },
    { key: 'voice', label: 'Voice', type: 'select', default: 'alloy', options: [{ value: 'alloy', label: 'Alloy' }, { value: 'verse', label: 'Verse' }] },
    { key: 'vad', label: 'Detect end of speech automatically', type: 'boolean', default: true },
  ],
};

export const VOICE: Record<string, Fn> = {
  // Meetings
  'huf.ai.meetings.meeting_api.list_meetings': listMeetings,
  'huf.ai.meetings.meeting_api.get_meeting_status_counts': statusCounts,
  'huf.ai.meetings.meeting_api.get_meeting': getMeeting,
  'huf.ai.meetings.meeting_api.create_meeting': (p) => ({ meeting_name: 'MEET-401', title: p.title || 'New meeting', status: 'Draft' }),
  'huf.ai.meetings.meeting_api.start_recording': lifecycle('Recording'),
  'huf.ai.meetings.meeting_api.pause_recording': lifecycle('Paused'),
  'huf.ai.meetings.meeting_api.resume_recording': lifecycle('Recording'),
  'huf.ai.meetings.meeting_api.stop_recording': lifecycle('Stopped'),
  'huf.ai.meetings.meeting_api.update_meeting_context': (p) => ({ meeting_name: p.meeting_name, title: p.title, description: p.description, participants: p.participants, context_completed: 1 }),
  'huf.ai.meetings.meeting_api.retry_chunk_transcription': (p) => ({ chunk_name: p.chunk_name, status: 'Transcribing' }),
  'huf.ai.meetings.meeting_api.retry_summary': (p) => ({ meeting_name: p.meeting_name, status: 'Summarizing' }),
  'huf.ai.meetings.meeting_api.delete_meeting': () => ({ ok: true }),
  'huf.ai.meetings.meeting_recording.upload_chunk': (p) => ({ chunk_name: `CH-${p.sequence ?? 0}`, sequence: Number(p.sequence ?? 0), upload_status: 'Uploaded' }),
  'huf.ai.meetings.meeting_chat.get_chat_history': (p, _s, c) => c.docs('Meeting Chat Message').filter((r) => !r.meeting || r.meeting === p.meeting_name),
  'huf.ai.meetings.meeting_chat.ask_meeting': () => ({ reply: ASK_REPLY, message_name: 'MCM-499' }),
  'huf.ai.meetings.meeting_chat.revise_summary': (p, _s, c) => ({ summary: String(findMeeting(c, p.meeting_name)?.summary || '') }),

  // DeskAI
  'huf.ai.deskai.settings_api.get_settings': () => DESKAI,
  'huf.ai.deskai.settings_api.save_settings': (p) => {
    let settings: Row = DESKAI.settings;
    try { settings = (JSON.parse(String(p.payload)) as { settings: Row }).settings ?? settings; } catch { /* keep */ }
    return { ...DESKAI, settings, revision: `rev-${Date.now()}` };
  },

  // Voice
  'huf.ai.voice.api.list_engines': () => ENGINES,
  'huf.ai.voice.api.get_config_schema': (p) => SCHEMAS[String(p.engine)] ?? [],
  'huf.ai.voice.api.start_session': (p) => ({
    engine: 'elevenlabs_convai', signed_url: 'wss://voice.mockup.invalid/convai', agent_id: 'agent_mock_7f3c2a',
    conversation_id: p.conversation_id || 'CONV-1005',
  }),
  'huf.ai.voice.api.end_session': () => ({ ok: true }),

  // Subscription runtimes
  'huf.ai.subscription.api_probe.test_subscription_runtime_connection': (p) => ({
    success: true, runtime: p.runtime_name, cli: 'claude', version: '2.4.1', authenticated: true,
    session_resume: true, structured_output: true, streaming: true, vision: true, usage: true, mcp: true,
  }),
  'huf.ai.subscription.api_probe.refresh_subscription_runtime_probe': (p) => ({
    success: true, runtime: p.runtime_name, cli: 'claude', version: '2.4.1', authenticated: true,
    session_resume: true, structured_output: true, streaming: true, vision: true, usage: true, mcp: true,
  }),
  'huf.ai.subscription.api.poll_subscription_auth': () => ({ state: 'ready', account_hint: 'maya@acme.example', method: 'Device code', message: null, checked_at: ago(1) }),
};

// ---------------------------------------------------------------- browser stubs (mockup build only)

const DEFAULT_SCRIPT: [string, string][] = [
  ['agent', 'Hi Maya, this is HR Onboarding. How can I help?'],
  ['user', 'Daniel starts on Monday. What does his first week look like?'],
  ['agent', 'Monday is laptop setup and the security briefing, Tuesday he shadows the support team, and on Wednesday he meets his buddy, Priya. I have also booked his payroll form for Thursday.'],
  ['user', 'Great, send him the welcome email too.'],
  ['agent', 'Done. The welcome email is on its way to Daniel with the first-week plan attached.'],
];

function installStubs(): void {
  if (typeof window === 'undefined' || (window as unknown as { __hufVoiceStubs?: boolean }).__hufVoiceStubs) return;
  (window as unknown as { __hufVoiceStubs?: boolean }).__hufVoiceStubs = true;

  const md = navigator.mediaDevices;
  if (md?.getUserMedia) {
    const real = md.getUserMedia.bind(md);
    md.getUserMedia = async (c?: MediaStreamConstraints) => {
      try { return await real(c); } catch {
        const ac = new AudioContext();
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        gain.gain.value = 0.02;
        const dest = ac.createMediaStreamDestination();
        osc.connect(gain).connect(dest);
        osc.start();
        return dest.stream;
      }
    };
  }

  const RealWS = window.WebSocket;
  class FakeVoiceSocket extends EventTarget {
    static CONNECTING = 0; static OPEN = 1; static CLOSING = 2; static CLOSED = 3;
    readyState = 0; url: string; binaryType = 'blob'; protocol = ''; extensions = ''; bufferedAmount = 0;
    onopen: ((e: Event) => void) | null = null; onmessage: ((e: MessageEvent) => void) | null = null;
    onclose: ((e: Event) => void) | null = null; onerror: ((e: Event) => void) | null = null;
    private timers: number[] = [];
    constructor(url: string) {
      super();
      this.url = url;
      this.timers.push(window.setTimeout(() => { this.readyState = 1; this.emit(new Event('open')); this.play(); }, 600));
    }
    private emit(e: Event) {
      const h = (this as unknown as Record<string, unknown>)[`on${e.type}`];
      if (typeof h === 'function') h.call(this, e);
      this.dispatchEvent(e);
    }
    private play() {
      const scen = (window as unknown as { hufMock?: { scenario?: { methods?: Record<string, unknown> } } }).hufMock?.scenario;
      const script = (scen?.methods?.['mockup.voice.script'] as [string, string][] | undefined) ?? DEFAULT_SCRIPT;
      script.forEach(([role, text], i) => {
        this.timers.push(window.setTimeout(() => {
          if (this.readyState !== 1) return;
          const frame = role === 'user'
            ? { type: 'user_transcript', user_transcription_event: { user_transcript: text } }
            : { type: 'agent_response', agent_response_event: { agent_response: text } };
          this.emit(new MessageEvent('message', { data: JSON.stringify(frame) }));
        }, 1200 + i * 2200));
      });
    }
    send() { /* audio frames are dropped */ }
    close() {
      this.timers.forEach(clearTimeout);
      if (this.readyState === 3) return;
      this.readyState = 3;
      this.emit(new CloseEvent('close', { code: 1000 }));
    }
  }
  const Patched = function (this: unknown, url: string | URL, protocols?: string | string[]) {
    const u = String(url);
    if (u.startsWith('wss://voice.mockup.invalid')) return new FakeVoiceSocket(u);
    return new RealWS(url, protocols);
  } as unknown as typeof WebSocket;
  Object.assign(Patched, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3, prototype: RealWS.prototype });
  window.WebSocket = Patched;
}

installStubs();
