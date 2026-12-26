/**
 * Knowledge, memory and playground handlers. Shapes follow src/services/knowledge*, memoryApi.ts and consoleApi.ts.
 * Rows come from seed/knowledge.ts (or a scenario's docs), so library counts, problems and documents agree.
 * Guide: frontend/mockup/guide/knowledge.md
 */
import { ago } from '../synth';
import type { Ctx, MethodFn, Row } from '../types';

type Fn = MethodFn;
const iso = (m: number) => new Date(Date.now() - m * 60_000).toISOString();
const empty = (s: string) => s === 'empty';

function countsFor(c: Ctx, src: string) {
  const rows = c.docs('Knowledge Input').filter((r) => r.knowledge_source === src);
  const by = (st: string) => rows.filter((r) => r.status === st).length;
  return { total: rows.length, indexed: by('Indexed'), pending: by('Pending') + by('Processing'), failed: by('Error'), skipped: by('Skipped') };
}

function health(s: Row, k: ReturnType<typeof countsFor>): string {
  if (s.disabled) return 'paused';
  if (s.status === 'Error' && !k.failed) return 'broken';
  if (k.pending || s.status === 'Indexing' || s.status === 'Rebuilding') return 'updating';
  if (!k.total) return 'empty';
  if (k.failed) return 'attention';
  return 'ready';
}

const reasonFor = (h: string, k: ReturnType<typeof countsFor>) =>
  h === 'attention' ? `${k.failed} document${k.failed === 1 ? '' : 's'} could not be read` : h === 'updating' ? `Reading ${k.pending} new page${k.pending === 1 ? '' : 's'}` : '';

const library: Fn = (p, _s, c) => {
  const q = String(p.search || '').toLowerCase();
  const all = c.docs('Knowledge Source').map((s) => {
    const k = countsFor(c, String(s.name));
    const h = health(s, k);
    return { ...s, name: String(s.name), health: h, counts: k, reason: reasonFor(h, k) };
  });
  const summary: Record<string, number> = { ready: 0, updating: 0, attention: 0, empty: 0, broken: 0, paused: 0, total: all.length };
  all.forEach((r) => { summary[r.health] += 1; });
  const rank: Record<string, number> = { broken: 0, attention: 1, updating: 2, empty: 3, paused: 4, ready: 5 };
  let items = all.filter((r) => (!q || String(r.name).toLowerCase().includes(q)) && (!p.health || p.health === 'all' || r.health === p.health));
  if (p.sort === 'name') items = items.sort((a, b) => String(a.name).localeCompare(String(b.name)));
  else if (p.sort !== 'recent') items = items.sort((a, b) => rank[a.health] - rank[b.health]);
  return { items, total: items.length, has_more: false, summary };
};

const KIND: Record<string, string> = {
  'Product catalogue 2026': 'Upload', 'Pricing policy': 'Upload', 'Support handbook': 'URL', 'HR policies': 'Zip', 'Customs and shipping': 'S3',
};

function ingestionHeader(c: Ctx, src: string, name: string) {
  const k = countsFor(c, src);
  const running = k.pending > 0;
  return {
    name, knowledge_source: src, total_items: k.total, submitted_by: 'maya@acme.example',
    status: running ? 'Running' : k.failed ? 'Completed with Errors' : 'Completed',
    started_at: ago(running ? 18 : 900), finished_at: running ? null : ago(870), error_message: null, modified: ago(running ? 1 : 870),
    source_kind: KIND[src] ?? 'Upload',
    source_config: KIND[src] === 'S3' ? { bucket: 'acme-docs', prefix: 'customs/' } : null,
  };
}

const listIngestions: Fn = (p, _s, c) => {
  const src = String(p.knowledge_source);
  const ing = c.docs('Knowledge Input').find((r) => r.knowledge_source === src && r.ingestion)?.ingestion;
  if (!ing) return { ingestions: [] };
  return { ingestions: [ingestionHeader(c, src, String(ing)), { ...ingestionHeader(c, src, 'KING-0031'), status: 'Completed', total_items: 6, started_at: ago(9000), finished_at: ago(8990), modified: ago(8990) }] };
};

const ingestionStatus: Fn = (p, _s, c) => {
  const row = c.docs('Knowledge Input').find((r) => r.ingestion === p.ingestion);
  const src = String(row?.knowledge_source ?? 'Support handbook');
  const items = c.docs('Knowledge Input').filter((r) => r.knowledge_source === src);
  const k = countsFor(c, src);
  return {
    ingestion: ingestionHeader(c, src, String(p.ingestion)),
    counts: { pending: items.filter((r) => r.status === 'Pending').length, processing: items.filter((r) => r.status === 'Processing').length, indexed: k.indexed, error: k.failed, skipped: k.skipped, total: k.total },
    progress: k.total ? (k.indexed + k.failed + k.skipped) / k.total : 1,
    chunks_written: items.reduce((a, r) => a + Number(r.chunks_created || 0), 0),
    items: items.map((r) => ({ name: r.name, external_key: r.external_key ?? r.url, file_name: r.file_name, title: r.title, status: r.status, chunks_created: r.chunks_created, attempts: r.status === 'Error' ? 2 : 1, error_message: r.error_message, skip_reason: r.skip_reason })),
  };
};

// ---- Retrieval: a small bank of passages, scored against the query's words ----

const BANK: Array<[string, string, string, string]> = [
  ['Product catalogue 2026', 'Dell Latitude 7450 datasheet', 'p. 2', 'Dell Latitude 7450: Intel Core Ultra 7 165U, 16 GB LPDDR5x, 512 GB SSD, 14-inch FHD+ display. Weight from 1.39 kg. Battery up to 14 hours. Three-year ProSupport available.'],
  ['Product catalogue 2026', 'Dell Latitude 5550 datasheet', 'p. 1', 'Dell Latitude 5550 is the 15-inch mainstream model: Core Ultra 5 135U, 16 GB DDR5, 256 GB SSD. Recommended for finance and operations teams.'],
  ['Product catalogue 2026', 'HP EliteBook 840 G11 specs', 'p. 3', 'HP EliteBook 840 G11: 14-inch WUXGA, Core Ultra 7, 32 GB RAM option, Wolf Security. Comparable to the Latitude 7450 for executive users.'],
  ['Product catalogue 2026', 'Lenovo ThinkPad T14 Gen 5', 'p. 2', 'ThinkPad T14 Gen 5 offers a user-replaceable battery and keyboard, 1-year depot warranty upgradable to 3 years on-site.'],
  ['Pricing policy', 'Volume discount rules', '§2.1', 'Volume discounts on laptops: 3% from 10 units, 6% from 25 units, 8% from 100 units. Discounts apply to Gold and Silver price lists only.'],
  ['Pricing policy', 'Quotation approval limits', '§4', 'Sales executives may approve quotations up to AED 100,000. Up to AED 250,000 needs the sales manager. Above that, a sales director must approve.'],
  ['Pricing policy', 'Price list Gold 2026', 'Laptops tab', 'Gold price list, Dell Latitude 7450 (Core Ultra 7, 16 GB, 512 GB): AED 4,150 per unit before VAT. ProSupport 3 years: AED 310 per unit.'],
  ['Support handbook', 'Warranty terms', 'help.acme.example/warranty', 'All laptops carry the manufacturer warranty. Dell business laptops include 1 year ProSupport; it can be extended to 3 or 5 years at purchase.'],
  ['Support handbook', 'Returns and refunds', 'help.acme.example/returns', 'Unopened items can be returned within 14 days. Refunds go back to the original payment method within 7 working days of inspection.'],
  ['Support handbook', 'Delivery times by emirate', 'help.acme.example/delivery', 'Same-day delivery in Dubai, Sharjah and Abu Dhabi city for orders confirmed before 12:00. Other emirates: next working day.'],
  ['HR policies', 'Annual leave policy', 'p. 4', 'Employees earn 30 calendar days of annual leave per year after completing six months of service. Leave requests go through the HR portal.'],
  ['HR policies', 'Visa and Emirates ID process', 'step 3', 'After the medical test, HR submits the Emirates ID application. Typical processing time is 5 to 10 working days.'],
  ['Customs and shipping', 'HS codes for IT equipment', 'row 14', 'Portable computers (laptops) fall under HS code 8471.30. GCC customs duty is 0% for this heading; 5% VAT still applies on import.'],
  ['Customs and shipping', 'Jebel Ali free zone import guide', 'p. 7', 'Goods moving from Jebel Ali Free Zone to the UAE mainland need a customs declaration and payment of duty and VAT at exit.'],
  ['Sales FAQ', 'Is VAT included in quoted prices?', 'FAQ', 'No. Quotations show prices before 5% UAE VAT; VAT is added as a separate line.'],
  ['Sales FAQ', 'How long is a quotation valid?', 'FAQ', 'Quotations are valid for 14 days because hardware prices change with the USD rate.'],
];

function score(query: string, text: string, i: number): number {
  const words = query.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
  const t = text.toLowerCase();
  const hits = words.filter((w) => t.includes(w)).length;
  const base = words.length ? hits / words.length : 0;
  return Math.round(Math.min(0.94, 0.31 + base * 0.66 - (i % 5) * 0.013) * 1000) / 1000;
}

const testSearch: Fn = (p, s, c) => {
  const query = String(p.query || 'What is the price of the Dell Latitude 7450 for 40 units?');
  const topK = Number(p.top_k || 5);
  const minScore = p.min_score !== undefined && p.min_score !== '' ? Number(p.min_score) : 0;
  let sources: string[] = [];
  try { sources = p.sources ? JSON.parse(String(p.sources)) : []; } catch { /* single */ }
  if (!sources.length) sources = [String(p.knowledge_source || 'Product catalogue 2026')];
  const mode = (p.mode as string) || 'hybrid';
  if (empty(s)) return { results: [], excluded: [], diagnostics: [], stats: { latency_ms: 0, per_source: [], dropped_by_min_score: 0, dropped_by_filter: 0, skip_labels: {}, not_available: '' }, modes: {}, token_preview: null };
  const inputs = c.docs('Knowledge Input');
  const scored = BANK.map(([src, title, ref, text], i) => {
    const inp = inputs.find((r) => r.knowledge_source === src && String(r.title || '').startsWith(title.slice(0, 18)));
    return { text, title, score: score(query, `${title} ${text}`, i), chunk_id: `${src.slice(0, 3).toLowerCase()}-${i}-c${(i * 3) % 7}`, source: src, ref, input_id: (inp?.name as string) ?? null, input_title: title, metadata: { page: ref }, also_in: null };
  }).filter((r) => sources.includes(r.source)).sort((a, b) => b.score - a.score);
  const kept = scored.filter((r) => r.score >= minScore);
  const results = kept.slice(0, topK);
  const excluded = [...scored.filter((r) => r.score < minScore), ...kept.slice(topK)].slice(0, 4);
  const budget = Number(p.token_budget || 1200);
  let used = 0;
  const segments = results.map((r, i) => { const tokens = Math.round(r.text.length / 4) + 18; const included = used + tokens <= budget; if (included) used += tokens; return { rank: i + 1, tokens, included, title: r.title, text: r.text }; });
  const modeOf = (src: string) => String(c.docs('Knowledge Source').find((x) => x.name === src)?.knowledge_type || '');
  const modesFor = (t: string) => (t === 'sqlite_fts' ? ['keyword'] : t === 'sqlite_hybrid' || t === 'pgvector' ? ['keyword', 'vector', 'hybrid'] : ['vector']);
  return {
    results, excluded, errors: [],
    diagnostics: sources.map((src) => ({ source: src, status: 'Ready', reason: '' })),
    stats: {
      latency_ms: 140 + sources.length * 35,
      per_source: sources.map((src, i) => {
        const avail = modesFor(modeOf(src));
        const applied = avail.includes(mode) ? mode : avail[avail.length - 1];
        return { source: src, hits: results.filter((r) => r.source === src).length, skipped: null, latency_ms: 90 + i * 40, mode_applied: applied, mode_note: applied !== mode ? `This source only supports ${avail.join(' or ')} search.` : null };
      }),
      dropped_by_min_score: scored.filter((r) => r.score < minScore).length, dropped_by_filter: 0, skip_labels: {}, not_available: 'Not available for this source',
    },
    modes: Object.fromEntries(sources.map((src) => [src, modesFor(modeOf(src))])),
    token_preview: { budget, used, estimated: true, segments },
  };
};

// ---- Overview and problems ----

const overview: Fn = (p, s, c) => {
  const days = Number(p.days || 30);
  const srcs = c.docs('Knowledge Source');
  const rows = srcs.map((x) => { const k = countsFor(c, String(x.name)); return { x, k, h: health(x, k) }; });
  const failedInputs = c.docs('Knowledge Input').filter((r) => r.status === 'Error' || r.status === 'Processing' || r.status === 'Pending');
  const sum = (searches: number, top: number, zero: number) => ({ searches, avg_top_score: top, zero_result_rate: zero, low_score_rate: zero * 1.6, p95_latency_ms: 420 });
  const off = { available: false, reason: 'No searches yet in this period.' };
  return {
    days,
    health: {
      sources: srcs.length, working: rows.filter((r) => r.h === 'ready' || r.h === 'attention').length,
      not_working: rows.filter((r) => r.h === 'broken').length, indexing: rows.filter((r) => r.h === 'updating').length, paused: rows.filter((r) => r.h === 'paused').length,
      problems: rows.filter((r) => r.h === 'attention' || r.h === 'broken').map((r) => ({ source: r.x.name, label: r.x.name, pill: r.h === 'broken' ? 'Not working' : 'Needs attention', reason: reasonFor(r.h, r.k) })),
    },
    ingestion: {
      counts: { running: failedInputs.filter((r) => r.status !== 'Error').length, failed: failedInputs.filter((r) => r.status === 'Error').length },
      rows: failedInputs.map((r) => ({ name: r.name, document: r.title || r.file_name || r.url, source: r.knowledge_source, status: r.status, error: r.error_message ?? null })),
    },
    retrieval: empty(s) ? off : {
      available: true, current: sum(4820, 0.71, 0.034), prior: sum(3960, 0.66, 0.051), low_score_threshold: 0.4,
      series: Array.from({ length: Math.min(days, 30) }, (_, i) => ({ day: iso((29 - i) * 1440).slice(0, 10), searches: 120 + Math.round(60 * Math.sin(i / 3)) + i * 3, avg_top_score: 0.64 + ((i * 7) % 10) / 100, zero_result_rate: 0.02 + ((i * 3) % 5) / 100 })),
    },
    usage: empty(s) ? off : {
      available: true, total_searches: 4820, total_cost: 0.41, cost_note: 'Embedding cost of search queries; generation is counted on the agent.',
      agents: [['Sales Assistant', 2140, 0.18], ['Support Triage', 1310, 0.12], ['Lead Qualifier', 690, 0.06], ['HR Onboarding', 420, 0.03], ['Invoice Reconciler', 260, 0.02]].map(([agent, searches, cost]) => ({ agent, searches, cost })),
    },
    missed: empty(s) ? off : {
      available: true,
      rows: [['Do we stock the MacBook Pro M4?', 'Product catalogue 2026', 23, 0.18], ['Price for Cisco Meraki MR46', 'Pricing policy', 11, 0.21], ['Delivery to Ras Al Khaimah on Friday', 'Support handbook', 8, 0.33], ['Maternity leave days', 'HR policies', 6, 0.29]].map(([query, source, count, top_score]) => ({ query, source, count, top_score })),
    },
    citations: empty(s) ? off : {
      available: true, runs: 1860, retrieved: 7420, cited: 3115, hit_rate: 0.42,
      by_source: [['Pricing policy', 1640, 1020], ['Product catalogue 2026', 3380, 1350], ['Support handbook', 1450, 520], ['HR policies', 520, 160], ['Customs and shipping', 430, 65]].map(([source, retrieved, cited]) => ({ source, retrieved, cited, hit_rate: Number(cited) / Number(retrieved) })),
      never_cited: [['Product catalogue 2026', 'Logitech Rally Bar', 44], ['Customs and shipping', 'Oman re-export procedure', 31], ['HR policies', 'Code of conduct', 12]].map(([source, title, retrieved]) => ({ source, title, retrieved })),
    },
  };
};

const AGENTS_BY: Record<string, string[]> = {};
function agentsFor(c: Ctx, src: string): string[] {
  return AGENTS_BY[src] ?? [...new Set(c.docs('Agent Knowledge').filter((r) => r.knowledge_source === src).map((r) => String(r.parent)))];
}

const problems: Fn = (_p, _s, c) => {
  const inputs = c.docs('Knowledge Input');
  const failed = inputs.filter((r) => r.status === 'Error');
  const stalled = inputs.filter((r) => r.status === 'Processing');
  const row = (r: Row) => ({ id: r.name, document: r.title || r.file_name || r.url, source: r.knowledge_source, source_label: r.knowledge_source, reason: r.error_message || 'Stuck for more than 30 minutes', agents: agentsFor(c, String(r.knowledge_source)), modified: r.modified });
  const groups = [];
  const ocr = failed.filter((r) => /OCR|scanned/i.test(String(r.error_message)));
  const other = failed.filter((r) => !ocr.includes(r));
  if (ocr.length) groups.push({ id: 'no_text', kind: 'failed', title: 'Scanned files with no text', detail: 'These files are images or scanned PDFs. Turn on OCR in the source settings, then retry.', unit: 'documents', count: ocr.length, action: { type: 'retry', label: 'Retry' }, rows: ocr.map(row), agents: [...new Set(ocr.flatMap((r) => agentsFor(c, String(r.knowledge_source))))] });
  if (other.length) groups.push({ id: 'unreadable', kind: 'failed', title: 'Files that could not be opened', detail: 'Password protected or damaged files. Upload an unlocked copy.', unit: 'documents', count: other.length, action: { type: 'retry', label: 'Retry' }, rows: other.map(row), agents: [...new Set(other.flatMap((r) => agentsFor(c, String(r.knowledge_source))))] });
  if (stalled.length) groups.push({ id: 'stalled', kind: 'stalled', title: 'Stuck while reading', detail: 'Reading started but has not finished. Retrying usually clears it.', unit: 'documents', count: stalled.length, action: { type: 'retry', label: 'Retry' }, rows: stalled.map(row), agents: agentsFor(c, String(stalled[0].knowledge_source)) });
  const agents = new Set(groups.flatMap((g) => g.agents));
  return { groups, totals: { failed_documents: failed.length, stalled: stalled.length, misconfigured: 0, agents_affected: agents.size, problems: groups.length } };
};

const chunks: Fn = (p, _s, c) => {
  const inp = c.docs('Knowledge Input').find((r) => r.name === p.knowledge_input);
  const title = String(inp?.title ?? 'Document');
  const own = BANK.filter(([, t]) => title.startsWith(t.slice(0, 18))).map(([, , , text]) => text);
  const total = Number(inp?.chunks_created || 6);
  const start = Number(p.start || 0);
  const limit = Number(p.limit || 10);
  const body = (i: number) => own[i] ?? (inp?.text as string) ?? `${title}, section ${i + 1}. ${['Specifications, ordering codes and warranty options for the Gulf region.', 'Prices are in AED before 5% VAT unless stated otherwise.', 'Contact the sales desk at sales@acme.example for project pricing.', 'Stock is held in the Dubai and Jebel Ali warehouses.'][i % 4]}`;
  return { supported: true, total, start, limit, chunks: Array.from({ length: Math.max(0, Math.min(limit, total - start)) }, (_, k) => ({ index: start + k, text: body(start + k), page: inp?.input_type === 'File' ? start + k + 1 : null, page_end: null })) };
};

// ---- Memory ----

const memorySearch: Fn = (p, s, c) => {
  const q = String(p.query || '').toLowerCase();
  const results = c.docs('Memory Record').filter((r) => (!p.scope_type || r.scope_type === p.scope_type) && (!q || `${r.title} ${r.summary_text}`.toLowerCase().includes(q)));
  return { success: true, results: empty(s) ? [] : results };
};

// ---- Playground (prompt, agent, compare) ----

const ANSWER = (model: string) => model.includes('claude')
  ? 'For 40 × Dell Latitude 7450 on the Gold list: AED 4,150 each, less the 6% volume discount (25+ units) = AED 156,040 before VAT. Adding 3-year ProSupport (AED 310 each) brings it to AED 168,440. VAT at 5% is added on the invoice.'
  : 'Gold list price AED 4,150 × 40 = AED 166,000. Volume discount 6% (−AED 9,960) gives AED 156,040 excluding VAT. 3-year ProSupport adds AED 12,400, total AED 168,440 + 5% VAT.';

const runPrompt: Fn = (p) => {
  const model = String(p.model || 'gpt-5.1');
  const long = model.includes('claude');
  return { success: true, response: ANSWER(model), provider: p.provider, model, latency_ms: long ? 2140 : 1620, input_tokens: 412, output_tokens: long ? 96 : 81, cost: long ? 0.0031 : 0.0019 };
};

export const KNOWLEDGE: Record<string, Fn> = {
  'huf.ai.knowledge.api.library.get_library': library,
  'huf.ai.knowledge.bulk_api.list_ingestions': listIngestions,
  'huf.ai.knowledge.bulk_api.get_ingestion_status': ingestionStatus,
  'huf.ai.knowledge.bulk_sources_api.get_import_options': () => ({
    source_kinds: ['Upload', 'Zip', 'Directory', 'S3', 'SFTP'], directory_roots: ['/srv/shared/knowledge'],
    ssh_connections: [{ name: 'SSH-1001', label: 'Files server (Dubai office)' }], s3_configured: true, max_files: 500, max_file_mb: 50,
    allowed_extensions: ['pdf', 'docx', 'xlsx', 'csv', 'txt', 'md', 'html', 'pptx', 'png', 'jpg', 'tif'],
  }),
  'huf.huf.doctype.knowledge_source.knowledge_source.test_search': testSearch,
  'huf.huf.doctype.knowledge_source.knowledge_source.get_attached_agents': (p, _s, c) =>
    c.docs('Agent Knowledge').filter((r) => r.knowledge_source === p.knowledge_source).map((r) => ({
      agent: r.parent, label: r.parent, max_chunks: r.max_chunks ?? 5, min_score: r.min_score ?? 0.35, search_mode: r.search_mode ?? 'hybrid', token_budget: r.token_budget ?? 2000,
    })),
  'huf.huf.doctype.knowledge_source.knowledge_source.rebuild_index': () => ({ queued: true }),
  'huf.ai.knowledge.insights.overview.get_overview': overview,
  'huf.ai.knowledge.api.problems.get_problems': problems,
  'huf.ai.knowledge.api.problems.get_problem_count': (_p, _s, c) => (problems({}, 'populated', c) as { totals: { problems: number } }).totals.problems,
  'huf.ai.knowledge.api.inputs.get_input_chunks': chunks,
  'huf.ai.knowledge.api.metadata.describe_schema': () => ({
    fields: [
      { key: 'brand', type: 'string', label: 'Brand', values: ['Dell', 'HP', 'Lenovo', 'Cisco', 'Hikvision'] },
      { key: 'category', type: 'string', label: 'Category', values: ['Computing', 'Networking', 'CCTV'] },
    ],
    enforce_schema: 0,
  }),
  'huf.ai.knowledge.api.embedding_models.get_embedding_options': () => ({
    providers: [{ name: 'OpenAI', label: 'OpenAI' }, { name: 'Google', label: 'Google' }],
    models: [{ model_name: 'text-embedding-3-small', provider: 'OpenAI' }, { model_name: 'text-embedding-3-large', provider: 'OpenAI' }, { model_name: 'text-embedding-005', provider: 'Google' }],
  }),
  'huf.ai.knowledge.api.connection.test_connection': () => ({ ok: true, ms: 38, message: 'Connected. Collection found with 1,536 dimensions.' }),
  'huf.ai.knowledge.api.preview.preview_chunks': (p) => {
    const scanned = /scan|tif/i.test(String(p.file || ''));
    const size = Number(p.chunk_size || 512);
    const texts = ['EMPLOYEE MEDICAL INSURANCE. Category A covers the employee, spouse and up to three children.', 'Outpatient visits within the Daman network have a 10% co-pay, capped at AED 50 per visit.', 'Dental and optical are covered up to AED 2,500 per year after six months of service.', 'Claims outside the UAE are reimbursed at UAE rates. Submit receipts within 30 days.'];
    return { no_text: false, used_ocr: scanned || !!Number(p.use_ocr), ocr_available: true, truncated: false, chunk_size: size, chunk_overlap: Number(p.chunk_overlap || 50), source_chunk_size: 512, source_chunk_overlap: 50, character_count: 6840, total_chunks: 14, total_tokens: 1710,
      chunks: texts.map((text, index) => ({ index, text, tokens: Math.round(text.length / 4), char_start: index * 460, char_end: index * 460 + text.length })) };
  },
  'huf.ai.memory_tools.search_memory_records': memorySearch,
  'huf.ai.memory_tools.get_memory_record': (p, _s, c) => ({ success: true, record: c.docs('Memory Record').find((r) => r.name === (p.memory_record ?? p.name)) ?? null }),
  'huf.ai.memory_tools.archive_memory_record': () => ({ success: true }),
  'huf.ai.console_api.run_prompt_sync': runPrompt,
  'huf.ai.agent.integration.run_agent_sync': () => ({ success: true, response: ANSWER('gpt-5.1'), agent_run_id: 'RUN-5001', status: 'Completed', conversation_id: 'CONV-1001' }),
  'huf.ai.console_api.evaluate_run': (p) => ({ passed: true, score: String(p.response || '').includes('168,440') ? 0.92 : 0.74, reasoning: 'Applies the Gold price, the 6% volume discount and lists VAT separately as the criteria ask.' }),
  'huf.ai.console_api.improve_prompt': (p) => ({ prompt: `${String(p.prompt_body || '').trim()}\n\nAnswer in AED, show the discount as its own line and state that prices exclude 5% VAT.` }),
  'huf.ai.console_api.generate_prompt': () => ({ prompt: 'You are a sales assistant for Acme Trading LLC in Dubai. Quote from the Gold or Silver price list, apply volume discounts from the pricing policy, and show prices in AED before 5% VAT.' }),
  'huf.ai.console_api.save_prompt_template': () => ({ name: 'PROMPT-1009', version: 1 }),
};
