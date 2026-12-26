/** Identity, permissions and generic Frappe client methods. */
import type { MethodFn, Row } from '../types';
import { synthDoc } from '../synth';

function filtered(rows: Row[], filters: unknown): Row[] {
  if (typeof filters === 'string') { try { filters = JSON.parse(filters); } catch { /* keep */ } }
  // {field: value} or {field: [op, value]} filters become [[field, op, value]].
  if (filters && typeof filters === 'object' && !Array.isArray(filters))
    filters = Object.entries(filters as Record<string, unknown>).map(([k, v]) => (Array.isArray(v) ? [k, v[0], v[1]] : [k, '=', v]));
  if (!Array.isArray(filters)) return rows;
  return rows.filter((r) => filters.every((f) => {
    if (!Array.isArray(f)) return true;
    const [field, op, val] = f.length === 4 ? f.slice(1) : f;
    if (!(field in r)) return true;
    if (op === '=' || op === '==') return r[field] == val;
    if (op === '!=') return r[field] != val;
    if (op === 'in') return Array.isArray(val) ? val.includes(r[field]) : true;
    return true;
  }));
}

export const PLATFORM: Record<string, MethodFn> = {
  'frappe.auth.get_logged_user': (_p, _s, c) => c.user.name,
  // An admin who can see everything: the list answers yes to every capability check.
  'huf.permissions.get_me': (_p, _s, c) => ({
    user: c.user.name, full_name: c.user.full_name, huf_role: 'Huf Admin', withheld_capabilities: [],
    capabilities: Object.assign(['agent.use', 'chat.use', 'flows.use', 'system.settings.manage'], { includes: () => true }),
  }),
  'frappe.client.get_count': (p, _s, c) => filtered(c.docs(String(p.doctype)), p.filters).length,
  'frappe.client.get_list': (p, _s, c) => filtered(c.docs(String(p.doctype)), p.filters),
  'frappe.client.get_value': (p, _s, c) => ({ ...(filtered(c.docs(String(p.doctype)), p.filters)[0] ?? {}) }),
  'frappe.client.get': (p, _s, c) =>
    c.docs(String(p.doctype)).find((r) => r.name === p.name) ?? synthDoc(String(p.doctype), String(p.name)),
};

export { filtered };
