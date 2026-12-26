/**
 * Built-in handlers for the chat area, plus the scripted streaming reply.
 *
 * Streaming: the chat posts to /huf/stream/<agent> with fetch and reads SSE frames
 * (`data: {...}\n\n`: run_started, tool_call, delta with full_response, complete).
 * install.ts only answers /api/* and /huf/stream/ping, so this module wraps window.fetch when it
 * loads (before install.ts captures it) and answers /huf/stream/<agent> here.
 *
 * Scripted replies: scenario `methods["mockup.chat.replies"]` is a list of
 *   { match?: string, reply: string, tools?: [{ name, args?, result? }], title?: string, delayMs?: number, wordMs?: number }
 * The first entry whose `match` (case-insensitive substring, or /regex/) is found in the prompt wins;
 * an entry with no `match` is the fallback. With no scenario entry a generic answer is used.
 * After the reply the user message and answer are added to the data, so a reload or refetch keeps them.
 */
import type { MethodFn, Row, Scenario, State } from '../types';
import { ago } from '../synth';

export interface ScriptedReply {
  match?: string;
  reply: string;
  tools?: { name: string; args?: Row; result?: unknown }[];
  title?: string;
  delayMs?: number;
  wordMs?: number;
}

interface MockHandle {
  scenario: Scenario;
  set: (s: Scenario) => void;
}

const handle = () => (window as unknown as { hufMock?: MockHandle }).hufMock;

function mockState(): State {
  const q = new URLSearchParams(location.search).get('state');
  let saved: string | null = null;
  try { saved = sessionStorage.getItem('huf-mockup-state'); } catch { /* private mode */ }
  return (q || saved || handle()?.scenario.state || 'populated') as State;
}

function matches(rule: string, prompt: string): boolean {
  const re = rule.match(/^\/(.+)\/([a-z]*)$/);
  if (re) { try { return new RegExp(re[1], re[2] || 'i').test(prompt); } catch { return false; } }
  return prompt.toLowerCase().includes(rule.toLowerCase());
}

function pickReply(prompt: string, agent: string): ScriptedReply {
  const list = (handle()?.scenario.methods?.['mockup.chat.replies'] ?? []) as ScriptedReply[];
  const hit = list.find((r) => r.match && matches(r.match, prompt)) ?? list.find((r) => !r.match);
  if (hit) return hit;
  return {
    reply: `Here is what I found for **${agent}**:\n\n- I checked the latest records in ERPNext for this request.\n- Everything looks in order; nothing needs your approval right now.\n\nWant me to prepare the next step?`,
  };
}

let counter = 0;
const nextId = (prefix: string) => `${prefix}-${9001 + counter++}`;

/** Append rows to the active data (addDocs) so later list/get calls include them. */
function persist(doctype: string, rows: Row[]): void {
  const h = handle();
  if (!h) return;
  const existing = h.scenario.addDocs?.[doctype] ?? [];
  h.set({ addDocs: { [doctype]: [...existing, ...rows] } });
}

function record(conversation: string, agent: string, prompt: string, script: ScriptedReply, runId: string, isNew: boolean): string {
  const at = (seconds: number) => ago(-seconds / 60); // whole seconds apart so creation order is stable
  if (isNew) {
    persist('Agent Conversation', [{
      name: conversation, title: script.title || prompt.slice(0, 60), agent, owner: 'maya@acme.example',
      is_active: 1, status: 'Active', channel: 'Chat', creation: at(0), modified: at(0), last_activity: at(0), tools_enabled: 1,
      execution_host: 'server', project: '',
    }]);
  }
  const base = { conversation, agent, visibility: 'Visible', agent_run: runId, tool_name: '', tool_status: '', tool_call_id: '', tool_args: '' };
  const agentMessage = nextId('MSG');
  const rows: Row[] = [{ ...base, name: nextId('MSG'), kind: 'Message', is_agent_message: 0, content: prompt, creation: at(0), modified: at(0) }];
  (script.tools ?? []).forEach((t, i) => rows.push({
    ...base, name: nextId('MSG'), kind: 'Tool Result', is_agent_message: 1, content: JSON.stringify(t.result ?? { ok: true }),
    tool_name: t.name, tool_status: 'Completed', tool_call_id: `call_${runId}_${i}`, tool_args: JSON.stringify(t.args ?? {}),
    creation: at(1 + i), modified: at(1 + i),
  }));
  rows.push({ ...base, name: agentMessage, kind: 'Message', is_agent_message: 1, content: script.reply, status: 'Success', creation: at(2 + (script.tools?.length ?? 0)), modified: at(2 + (script.tools?.length ?? 0)) });
  persist('Agent Message', rows);
  persist('Agent Run', [{ name: runId, conversation, agent, status: 'Success', is_child: 0, error_message: '', prompt, model: 'gpt-5.1', creation: at(0), modified: at(0) }]);
  return agentMessage;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function streamReply(agent: string, body: Row): Response {
  const state = mockState();
  if (state === 'error') return new Response('{}', { status: 500 });
  const prompt = String(body.prompt ?? '');
  const isNew = !body.conversation_id;
  const conversation = isNew ? nextId('CONV') : String(body.conversation_id);
  const runId = nextId('RUN');
  const script = pickReply(prompt, agent);
  const enc = new TextEncoder();
  const frame = (o: Row) => enc.encode(`data: ${JSON.stringify(o)}\n\n`);

  const stream = new ReadableStream<Uint8Array>({
    async start(ctrl) {
      if (state === 'loading') return; // never answers
      ctrl.enqueue(frame({ type: 'run_started', agent_run_id: runId, conversation_id: conversation }));
      await sleep(script.delayMs ?? 700);
      for (const [i, t] of (script.tools ?? []).entries()) {
        ctrl.enqueue(frame({ type: 'tool_call', tool_call: { id: `call_${runId}_${i}`, function: { name: t.name, arguments: JSON.stringify(t.args ?? {}) } } }));
        await sleep(900);
      }
      // Word-sized tokens, keeping whitespace, so markdown tables and artifacts arrive intact at the end.
      const tokens = script.reply.match(/\S+\s*|\s+/g) ?? [];
      let full = '';
      for (const tok of tokens) {
        full += tok;
        ctrl.enqueue(frame({ type: 'delta', content: tok, full_response: full }));
        await sleep(script.wordMs ?? 40);
      }
      const agentMessage = record(conversation, agent, prompt, script, runId, isNew);
      ctrl.enqueue(frame({
        type: 'complete', success: true, response: full, full_response: full, conversation_id: conversation,
        agent_run_id: runId, agent_message_id: agentMessage, provider: 'OpenAI',
      }));
      ctrl.close();
    },
  });
  return new Response(stream, { headers: { 'Content-Type': 'text/event-stream' } });
}

if (typeof window !== 'undefined') {
  const prev = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    const m = url.match(/\/huf\/stream\/([^/?#]+)$/);
    if (m && m[1] !== 'ping' && (init?.method || 'GET').toUpperCase() === 'POST') {
      let body: Row = {};
      try { body = JSON.parse(String(init?.body ?? '{}')); } catch { /* keep empty */ }
      return streamReply(decodeURIComponent(m[1]), body);
    }
    return prev(input, init);
  };
}

/** Non-streaming send (used when the stream ping fails): same reply, returned at once. */
const restSend = (isNew: boolean): MethodFn => (p, _s, c) => {
  const agent = String(p.agent ?? c.docs('Agent Conversation').find((r) => r.name === p.conversation)?.agent ?? 'Sales Assistant');
  const prompt = String(p.message ?? '');
  const conversation = isNew ? nextId('CONV') : String(p.conversation);
  const runId = nextId('RUN');
  const script = pickReply(prompt, agent);
  const agentMessage = record(conversation, agent, prompt, script, runId, isNew);
  const run = { success: true, response: script.reply, conversation_id: conversation, agent_run_id: runId, agent_message_id: agentMessage, provider: 'OpenAI', structured: null };
  return isNew
    ? { success: true, queued: false, status: 'Success', conversation_id: conversation, agent_message_id: agentMessage, run }
    : { ...run, queued: false, status: 'Success', session_id: '' };
};

/** Small markdown to HTML for document previews: headings, bold, tables, lists, paragraphs. */
function mdToHtml(md: string, title = ''): string {
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const inline = (t: string) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const out: string[] = [];
  const lines = md.trim().split('\n');
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^\s*\|/.test(l)) {
      const rows: string[][] = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        if (!/^\s*\|[\s|:-]+\|\s*$/.test(lines[i])) rows.push(lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
        i++;
      }
      i--;
      out.push(`<table>${rows.map((r, ri) => `<tr>${r.map((c) => (ri ? `<td>${inline(c)}</td>` : `<th>${inline(c)}</th>`)).join('')}</tr>`).join('')}</table>`);
    } else if (/^#{1,3} /.test(l)) {
      const n = l.match(/^#+/)![0].length;
      out.push(`<h${n}>${inline(l.replace(/^#+ /, ''))}</h${n}>`);
    } else if (/^[-*] /.test(l)) out.push(`<li>${inline(l.slice(2))}</li>`);
    else if (l.trim()) out.push(`<p>${inline(l)}</p>`);
  }
  const css = 'body{font:14px/1.5 system-ui,sans-serif;color:#1f2937;padding:24px 32px;margin:0}h1{font-size:20px;margin:0 0 12px}table{border-collapse:collapse;width:100%;margin:12px 0}th,td{border:1px solid #e5e7eb;padding:6px 10px;text-align:left}th{background:#f9fafb}p{margin:4px 0}';
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css}</style></head><body>${out.join('')}</body></html>`;
}

const PROJECTS = [
  { name: 'PROJ-001', project_name: 'Al Noor Trading account', description: 'Pricing, quotations and follow-ups for Al Noor Trading LLC.', default_agent: 'Sales Assistant', status: 'Open' },
  { name: 'PROJ-002', project_name: 'Year-end close 2026', description: 'Bank reconciliation, overdue invoices and the closing checklist.', default_agent: 'Invoice Reconciler', status: 'Open' },
].map((p, i) => ({ ...p, instructions: '', owner: 'maya@acme.example', last_activity: ago(4 + i * 900), creation: ago(20000), modified: ago(4 + i * 900) }));

export const CHAT: Record<string, MethodFn> = {
  'huf.ai.agent.chat.new_conversation': restSend(true),
  'huf.ai.agent.chat.send_message_to_conversation': restSend(false),
  'huf.ai.agent.integration.get_agent_run_status': (p, _s, c) => {
    const run = c.docs('Agent Run').find((r) => r.name === p.agent_run_id);
    const reply = c.docs('Agent Message').filter((m) => m.agent_run === p.agent_run_id && m.is_agent_message && m.kind === 'Message').pop();
    return { success: true, queued: false, status: 'Success', response: reply?.content ?? '', agent_run_id: p.agent_run_id, conversation_id: run?.conversation, agent: run?.agent, agent_message_id: reply?.name ?? null };
  },
  'huf.ai.agent.chat.get_message_attachments': () => ({}),
  'huf.ai.agent.chat.set_conversation_model_override': (p) => ({ success: true, conversation_id: p.conversation, model: p.model_override }),
  'huf.ai.agent.chat.set_conversation_tools_enabled': (p) => ({ success: true, conversation: p.conversation, tools_enabled: p.tools_enabled }),
  'huf.ai.agent.chat.set_conversation_status': () => ({ success: true }),
  'huf.ai.agent.chat.hard_delete_conversation': () => ({ success: true }),
  'huf.ai.conversation.run_feedback_api.get_my_conversation_feedback': (p, _s, c) => {
    const first = c.docs('Agent Message').find((m) => m.conversation === p.conversation && m.is_agent_message && m.kind === 'Message');
    return first ? { [String(first.name)]: 'Thumbs Up' } : {};
  },
  'huf.ai.conversation.run_feedback_api.submit_run_feedback': () => ({ success: true }),
  'huf.ai.tool_confirmation.get_pending': () => ({ confirmations: [] }),
  'huf.ai.project_api.list_projects': (_p, s) => (s === 'empty' ? [] : PROJECTS),
  'huf.ai.project_api.get_project': (p) => PROJECTS.find((x) => x.name === p.project) ?? PROJECTS[0],
  'huf.ai.project_api.get_pinned_conversations': (p, _s, c) => {
    const pinned = c.docs('Agent Conversation').filter((r) => r.name === 'CONV-1001' && (!p.project || r.project === p.project));
    return pinned.map((r) => ({ name: r.name, title: r.title, agent: r.agent, project: r.project, model: r.model, last_activity: r.last_activity, channel: r.channel, pinned_at: ago(60) }));
  },
  'huf.ai.project_api.pin_conversation': (p) => ({ name: 'PIN-1', user: 'maya@acme.example', conversation: p.conversation, pinned_at: ago(0) }),
  'huf.ai.project_api.unpin_conversation': () => ({ success: true }),
  'huf.ai.project_api.set_conversation_project': (p) => ({ conversation: p.conversation, project: p.project ?? null }),
  'huf.ai.artifact_api.list_conversation_artifacts': (p, _s, c) => {
    const out: Row[] = [];
    c.docs('Agent Message').filter((m) => m.conversation === p.conversation).forEach((m, i) => {
      for (const a of String(m.content ?? '').matchAll(/<artifact\s+([^>]*)>([\s\S]*?)<\/artifact>/gi)) {
        const attr = (k: string) => a[1].match(new RegExp(`${k}="([^"]*)"`))?.[1];
        out.push({ name: `ART-${m.name}-${out.length}`, title: attr('title'), artifact_type: attr('type') || 'document', language: attr('language'), message: m.name, message_index: i, size_bytes: a[2].length, creation: m.creation });
      }
    });
    return out;
  },
  'huf.ai.artifact_api.get_artifact': (p, _s, c) => {
    const msgName = String(p.name ?? '').replace(/^ART-/, '').replace(/-\d+$/, '');
    const m = c.docs('Agent Message').find((r) => r.name === msgName);
    const a = String(m?.content ?? '').match(/<artifact\s+([^>]*)>([\s\S]*?)<\/artifact>/i);
    return { name: p.name, title: a?.[1].match(/title="([^"]*)"/)?.[1] ?? 'Artifact', artifact_type: a?.[1].match(/type="([^"]*)"/)?.[1] ?? 'document', content: a?.[2].trim() ?? '', conversation: m?.conversation, message: msgName };
  },
  'huf.ai.artifact_export_api.preview_document_html': (p) => mdToHtml(String(p.content ?? ''), String(p.title ?? '')),
  'huf.ai.knowledge.api.agent_sources.get_agent_known_sources': () => [],
};
