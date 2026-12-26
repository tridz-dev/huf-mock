/** Curated whitelisted-method answers in the shapes the real backend returns. Add more as videos need them. */
import { ago } from '../synth';

import type { MethodFn } from '../types';
type Fn = MethodFn;

const iso = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

const summary = (runs: number, failed: number) => ({
  run_count: runs, success_count: runs - failed, failed_count: failed,
  input_tokens: runs * 4200, output_tokens: runs * 900, cached_tokens: runs * 1800, cache_creation_tokens: runs * 200,
  total_cost: Math.round(runs * 1.9) / 100, unpriced_runs: 0, duration_ms_sum: runs * 3400, duration_count: runs,
  success_rate: runs ? Math.round(((runs - failed) / runs) * 1000) / 10 : null, average_duration_ms: runs ? 3400 : null,
  cache_ratio: runs ? 38.4 : null, cost_source: ['provider_price'],
});

const analytics: Fn = (p, s) => {
  const empty = s === 'empty';
  const hourly = p.granularity === 'hour';
  const n = hourly ? 24 : 14;
  const series = empty ? [] : Array.from({ length: n }, (_, i) => {
    const runs = 40 + Math.round(30 * Math.sin(i / 2) + i * 3);
    return { ...summary(runs, i % 5 === 0 ? 2 : 0), bucket_start: iso((n - i) * (hourly ? 60 : 1440)) };
  });
  const names: Record<string, string[]> = {
    agent: ['Sales Assistant', 'Support Triage', 'Invoice Reconciler', 'Lead Qualifier', 'Weekly Digest'],
    provider: ['OpenAI', 'Anthropic', 'Google'],
    model: ['gpt-5.1', 'claude-sonnet-5-5', 'gemini-3-pro', 'gpt-5.1-mini'],
    conversation: ['CONV-1001', 'CONV-1002', 'CONV-1003'],
    run_kind: ['chat', 'scheduled', 'doc_event', 'flow'],
  };
  const dim = String(p.dimension || 'agent');
  const breakdowns = empty || p.entity ? [] : (names[dim] || names.agent).map((d, i) => ({ ...summary(420 - i * 70, i), dimension: d }));
  const total = series.reduce((a, r) => a + r.run_count, 0);
  return {
    summary: summary(empty ? 0 : total, empty ? 0 : 6), series, breakdowns,
    composition_totals: empty ? {} : { system: 120000, tools: 340000, history: 510000, user: 90000 },
    metadata: { granularity: hourly ? 'hour' : 'day', dimension: dim, entity: p.entity ?? null, freshness: iso(3), breakdowns_total_count: breakdowns.length, source: 'scheduled_rollup' },
  };
};

const SOURCES = [
  ['Product catalogue 2026', 'ready', 'Files', 148, 148, 0, 0, ''],
  ['Pricing policy', 'ready', 'Files', 12, 12, 0, 0, ''],
  ['Support handbook', 'updating', 'Website', 64, 51, 13, 0, 'Reading 13 new pages'],
  ['HR policies', 'attention', 'Files', 30, 27, 0, 3, '3 documents could not be read'],
  ['ERPNext Items', 'ready', 'DocType', 912, 912, 0, 0, ''],
] as const;

const library: Fn = (_p, s) => {
  const items = s === 'empty' ? [] : SOURCES.map(([n, health, type, total, indexed, pending, failed, reason], i) => ({
    name: n, source_name: n, description: `${n} for agents to search.`, knowledge_type: type, disabled: 0,
    health, reason, counts: { total, indexed, pending, failed, skipped: 0 }, modified: ago(i * 200 + 30), creation: ago(9000), owner: 'maya@acme.example',
  }));
  const summaryCounts = { ready: 0, updating: 0, attention: 0, empty: 0, broken: 0, paused: 0, total: items.length } as Record<string, number>;
  items.forEach((r) => { summaryCounts[r.health] += 1; });
  return { items, total: items.length, has_more: false, summary: summaryCounts };
};

const MEETINGS = [
  ['Weekly sales review', 'Completed', 2860, 120], ['Al Noor Trading kickoff', 'Completed', 1720, 1500],
  ['Finance month-end sync', 'Processing', 2400, 40], ['Support retro', 'Completed', 1980, 4000],
] as const;

const meetings: Fn = (_p, s) => ({
  meetings: s === 'empty' ? [] : MEETINGS.map(([title, status, dur, m], i) => ({
    name: `MEET-${301 + i}`, title, status, duration_seconds: dur, chunk_count: Math.round(dur / 30),
    started_at: ago(m + dur / 60), stopped_at: ago(m), modified: ago(m),
    summary: status === 'Completed' ? `${title}: decisions agreed, owners assigned and next steps logged.` : '',
  })),
  has_more: false, total: s === 'empty' ? 0 : MEETINGS.length,
});

const FLOWS = [
  ['FLOW-101', 'Lead to Quotation', 'Sales', 'Active', { type: 'doc-event', doctype: 'Lead', event: 'after_insert' }, 6, 'Success'],
  ['FLOW-102', 'Invoice Approval', 'Finance', 'Active', { type: 'doc-event', doctype: 'Purchase Invoice', event: 'on_submit' }, 5, 'Waiting Approval'],
  ['FLOW-103', 'Ticket Escalation', 'Support', 'Active', { type: 'whatsapp', gateway: 'WA-1', gateway_label: 'WhatsApp Support' }, 4, 'Success'],
  ['FLOW-104', 'New Hire Setup', 'HR', 'Draft', { type: 'unset' }, 3, null],
  ['FLOW-105', 'Monday Digest', 'Operations', 'Active', { type: 'schedule', cron: '0 8 * * 1' }, 4, 'Failed'],
] as const;

const flowCards: Fn = (_p, s) => {
  const items = s === 'empty' ? [] : FLOWS.map(([id, n, cat, status, trigger, steps, last], i) => ({
    flow_id: id, flow_name: n, description: `${n} handled end to end by agents with a human check where it matters.`,
    category: cat, status, modified: iso(i * 300 + 20), trigger,
    steps: Array.from({ length: steps }, (_, k) => ({ type: ['agent.run', 'condition', 'tool.call', 'approval'][k % 4] })),
    step_count: steps, last_run: last ? { status: last, stale: false, at: iso(i * 90 + 15), failed_step: last === 'Failed' ? 'Send email' : undefined } : null,
  }));
  return { items, total: items.length };
};

export const CORE: Record<string, Fn> = {
  'huf.ai.agent.config_api.get_agent_section': (p, _s, c) => {
    const all = c.docs('Agent');
    const a = all.find((r) => r.name === p.agent_name) ?? all[0] ?? { name: p.agent_name, modified: '' };
    return { name: a.name, section: p.section, modified: a.modified, values: a };
  },
  'huf.ai.agent.run_analytics_api.get_execution_analytics': analytics,
  'huf.ai.knowledge.api.library.get_library': library,
  'huf.ai.meetings.meeting_api.list_meetings': meetings,
  'huf.ai.meetings.meeting_api.get_meeting_status_counts': (_p, s) => ({ counts: s === 'empty' ? {} : { Completed: 3, Processing: 1 } }),
  'huf.ai.flow.listing.cards.list_flow_cards': flowCards,
  'huf.ai.flow.listing.cards.list_flow_categories': (_p, s) => (s === 'empty' ? [] : ['Sales', 'Finance', 'Support', 'HR', 'Operations']),
  'huf.ai.flow.api.get_site_timezone': () => 'Asia/Dubai',
};
