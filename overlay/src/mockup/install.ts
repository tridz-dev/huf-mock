/**
 * UI mockup mode: a fake Frappe backend inside the browser. No server; every API call is answered here.
 *
 * Data, lowest to highest priority:
 *   1. built-in seed (seed.ts) and synthesized rows for any other DocType (synth.ts)
 *   2. a bundled scenario: ?scenario=<name> (scenarios/<name>.json)
 *   3. injected JSON: window.__HUF_MOCK__ (set before load, e.g. Playwright addInitScript) or ?data=<base64url JSON>
 *   4. live changes: window.hufMock.set({...}) at runtime (then navigate or refetch)
 * Screen state: ?state=populated|empty|loading|error. Choices from the URL are remembered for the tab.
 * Guide: frontend/mockup/AGENT_GUIDE.md
 */
import type { AxiosAdapter, InternalAxiosRequestConfig } from 'axios';
import { SEED, ME } from './seed';
import { METHODS } from './methods';
import { synthDoc, synthRows, resetRand } from './synth';
import type { Ctx, Row, Scenario, State } from './types';

const BUNDLED = import.meta.glob('./scenarios/*.json', { eager: true, import: 'default' }) as Record<string, Scenario>;

function bundled(name: string): Scenario | undefined {
  return BUNDLED[`./scenarios/${name}.json`];
}

function decodeData(v: string): Scenario | undefined {
  try {
    const b64 = v.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0))));
  } catch {
    try { return JSON.parse(decodeURIComponent(v)); } catch { console.warn('[mockup] ?data= is not JSON or base64url JSON'); }
  }
  return undefined;
}

function merge(a: Scenario, b: Scenario | undefined): Scenario {
  if (!b) return a;
  return {
    ...a, ...b,
    docs: { ...a.docs, ...b.docs },
    addDocs: { ...a.addDocs, ...b.addDocs },
    methods: { ...a.methods, ...b.methods },
  };
}

const store = { get: (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } } };

let active: Scenario = {};

/** "ago:<minutes>" anywhere in a scenario becomes a Frappe datetime that many minutes before now, so stories never age. */
function relativeDates<T>(v: T): T {
  if (typeof v === 'string') {
    const m = v.match(/^ago:(\d+(?:\.\d+)?)$/);
    if (!m) return v;
    const d = new Date(Date.now() - Number(m[1]) * 60_000);
    const p = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.000000` as T;
  }
  if (Array.isArray(v)) return v.map(relativeDates) as T;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, relativeDates(x)])) as T;
  return v;
}

function loadScenario(): Scenario {
  const q = new URLSearchParams(location.search);
  if (q.get('scenario')) store.set('huf-mockup-scenario', q.get('scenario')!);
  if (q.get('data')) store.set('huf-mockup-data', q.get('data')!);
  const name = store.get('huf-mockup-scenario');
  const data = store.get('huf-mockup-data');
  let s: Scenario = {};
  if (name) {
    const b = bundled(name);
    if (!b) console.warn(`[mockup] no scenario "${name}". Bundled: ${Object.keys(BUNDLED).join(', ')}`);
    s = merge(s, b);
  }
  if (data) s = merge(s, decodeData(data));
  s = merge(s, (window as unknown as { __HUF_MOCK__?: Scenario }).__HUF_MOCK__);
  return relativeDates(s);
}

function currentState(): State {
  const q = new URLSearchParams(location.search).get('state') as State | null;
  if (q) store.set('huf-mockup-state', q);
  return (store.get('huf-mockup-state') as State) || active.state || 'populated';
}

const seen = new Set<string>();
const missed = new Set<string>();

function parse(v: unknown): unknown {
  if (typeof v !== 'string') return v;
  try { return JSON.parse(v); } catch { return v; }
}

function docsFor(doctype: string, fields: string[] = []): Row[] {
  const replaced = active.docs?.[doctype];
  const base = replaced ?? SEED[doctype] ?? synthRows(doctype, fields);
  return [...base, ...(active.addDocs?.[doctype] ?? [])];
}

function ctx(state: State): Ctx {
  return {
    state,
    docs: (dt) => (state === 'empty' ? [] : docsFor(dt)),
    user: active.user ?? { name: ME, full_name: 'Maya Rahman' },
  };
}

function applyFilters(rows: Row[], filters: unknown): Row[] {
  // {field: value} or {field: [op, value]} filters become [[field, op, value]].
  if (filters && typeof filters === 'object' && !Array.isArray(filters))
    filters = Object.entries(filters as Record<string, unknown>).map(([k, v]) => (Array.isArray(v) ? [k, v[0], v[1]] : [k, '=', v]));
  if (!Array.isArray(filters)) return rows;
  return rows.filter((r) => filters.every((f) => {
    if (!Array.isArray(f)) return true;
    const [field, op, val] = f.length === 4 ? f.slice(1) : f;
    if (!(field in r)) return true; // unknown field: don't hide seeded rows
    if (op === '=' || op === '==') return r[field] == val;
    if (op === '!=') return r[field] != val;
    if (op === 'in') return Array.isArray(val) ? val.includes(r[field]) : true;
    if (op === 'not in') return Array.isArray(val) ? !val.includes(r[field]) : true;
    if (op === 'like') return String(r[field] ?? '').toLowerCase().includes(String(val).replace(/%/g, '').toLowerCase());
    return true;
  }));
}

function sortRows(rows: Row[], orderBy: unknown): Row[] {
  const spec = typeof orderBy === 'string' ? orderBy : '';
  const m = spec.match(/`?(\w+)`?\s*(asc|desc)?/i);
  if (!m) return rows;
  const [, field, dir] = m;
  const sign = (dir || 'desc').toLowerCase() === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => (a[field] === b[field] ? 0 : (a[field]! > b[field]! ? sign : -sign)));
}

function listFor(doctype: string, params: Row, state: State): Row[] {
  if (state === 'empty') return [];
  const fields = (parse(params.fields) as string[]) || [];
  let rows = sortRows(applyFilters(docsFor(doctype, fields), parse(params.filters)), params.order_by);
  // Grouped counts: fields like ["knowledge_source", "count(name) as count"] with group_by.
  const countField = fields.find((f) => /count\(/i.test(f));
  if (countField && params.group_by) {
    const key = String(params.group_by).replace(/`/g, '').split('.').pop()!.trim();
    const alias = countField.split(/\s+as\s+/i)[1]?.trim().replace(/`/g, '') || 'count';
    const groups = new Map<unknown, number>();
    rows.forEach((r) => groups.set(r[key], (groups.get(r[key]) ?? 0) + Number(r.count ?? 1)));
    rows = [...groups].map(([k, n]) => ({ [key]: k, [alias]: n }));
  }
  const start = Number(params.limit_start ?? params.start ?? 0) || 0;
  const limit = Number(params.limit ?? params.limit_page_length ?? 0) || rows.length;
  return rows.slice(start, start + limit);
}

/** Unknown methods answer "nothing yet": an empty list or empty object. */
function guessMethod(method: string): unknown {
  missed.add(method);
  const leaf = method.split('.').pop() || '';
  if (/(count|total)$/.test(leaf)) return 0;
  if (/(^list|^get_all|search|recent|history|s$)/.test(leaf)) return [];
  return {};
}

const ERROR = { exc_type: 'MockupError', _server_messages: JSON.stringify([JSON.stringify({ message: 'Something went wrong while loading this page.' })]) };
const isBoot = (path: string) => /get_logged_user|resource\/User|permissions\.get_me/.test(path);

function route(method: string, url: string, params: Row, state: State): { status: number; data: unknown } {
  const path = url.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
  seen.add(`${method.toUpperCase()} ${decodeURIComponent(path)}`);
  if (state === 'error' && !isBoot(path)) return { status: 500, data: ERROR };

  const res = path.match(/\/api\/resource\/([^/]+)(?:\/(.+))?$/);
  if (res) {
    const doctype = decodeURIComponent(res[1]);
    const name = res[2] && decodeURIComponent(res[2]);
    if (!name) {
      if (method === 'post') return { status: 200, data: { data: { ...params, name: params.name ?? params.agent_name ?? params.title ?? `${doctype.slice(0, 4).toUpperCase()}-NEW`, doctype } } };
      return { status: 200, data: { data: listFor(doctype, params, state) } };
    }
    if (method === 'delete') return { status: 202, data: { message: 'ok' } };
    const doc = docsFor(doctype).find((r) => r.name === name) ?? synthDoc(doctype, name);
    return { status: 200, data: { data: method === 'put' ? { ...doc, ...params } : doc } };
  }
  const m = path.match(/\/api\/(?:method|v2\/method)\/(.+)$/);
  if (m) {
    const name = m[1];
    if (active.methods && name in active.methods) return { status: 200, data: { message: active.methods[name] } };
    const fn = METHODS[name];
    return { status: 200, data: { message: fn ? fn(params, state, ctx(state)) : guessMethod(name) } };
  }
  return { status: 404, data: {} };
}

function bodyParams(config: InternalAxiosRequestConfig): Row {
  let body: Row = {};
  if (typeof config.data === 'string') body = (parse(config.data) as Row) || {};
  else if (config.data && !(config.data instanceof FormData)) body = config.data;
  const fromUrl = Object.fromEntries(new URL(config.url || '', location.origin).searchParams);
  // frappe-js-sdk's call.get sends params as URLSearchParams; spread them as plain keys.
  const p = config.params instanceof URLSearchParams ? Object.fromEntries(config.params) : (config.params || {});
  return { ...fromUrl, ...p, ...body };
}

const never = () => new Promise<never>(() => {});

export function installMockup(): void {
  resetRand();
  active = loadScenario();
  const user = active.user ?? { name: ME, full_name: 'Maya Rahman' };
  const w = window as unknown as { frappe: { boot: Row }; csrf_token: string; hufMock: unknown };
  w.frappe = w.frappe || ({} as never);
  w.frappe.boot = { user: { name: user.name }, sitename: 'mockup' };
  w.csrf_token = 'mockup';
  document.cookie = `user_id=${encodeURIComponent(user.name)}; path=/`;
  document.documentElement.dataset.hufMockup = '1';
  // ?theme=dark|light: the app's own theme setting (localStorage huf.theme), applied before first paint.
  const theme = new URLSearchParams(location.search).get('theme');
  if (theme) {
    try { localStorage.setItem('huf.theme', theme === 'dark' ? 'midnight' : 'winter'); } catch { /* private mode */ }
    if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'midnight');
    else document.documentElement.removeAttribute('data-theme');
  }

  // Console/automation handle. calls: every API path hit; missed: methods with no handler (add them to a scenario).
  w.hufMock = {
    get scenario() { return active; },
    get calls() { return [...seen]; },
    get missed() { return [...missed]; },
    scenarios: Object.keys(BUNDLED).map((k) => k.replace(/^\.\/scenarios\/|\.json$/g, '')),
    set(s: Scenario) { active = merge(active, relativeDates(s)); },
    reset() { active = loadScenario(); },
  };

  const adapter: AxiosAdapter = async (config) => {
    const state = currentState();
    const url = (config.baseURL || '') + (config.url || '');
    if (state === 'loading' && !isBoot(url)) return never();
    const { status, data } = route(config.method || 'get', url, bodyParams(config), state);
    await new Promise((r) => setTimeout(r, 40));
    const response = { data, status, statusText: String(status), headers: {}, config, request: {} };
    if (status >= 400) throw Object.assign(new Error(`Request failed with status code ${status}`), { isAxiosError: true, response, config });
    return response;
  };
  // Every axios instance in the app (frappe-js-sdk and our own) gets the fake adapter.
  import('axios').then(({ default: axios }) => {
    axios.defaults.adapter = adapter;
    const create = axios.create.bind(axios);
    axios.create = ((cfg) => create({ ...cfg, adapter })) as typeof axios.create;
  });
  import('@/lib/frappe-sdk').then(({ frappe }) => { frappe.axios.defaults.adapter = adapter; });

  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (/\/huf\/stream\/ping/.test(url)) return new Response('{"ok":true}', { headers: { 'Content-Type': 'application/json' } });
    if (!/\/api\//.test(url)) return realFetch(input, init);
    const state = currentState();
    if (state === 'loading' && !isBoot(url)) return never();
    let params: Row = Object.fromEntries(new URL(url, location.origin).searchParams);
    if (typeof init?.body === 'string') params = { ...params, ...((parse(init.body) as object) || {}) };
    const { status, data } = route((init?.method || 'GET').toLowerCase(), url, params, state);
    return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
  };
}
