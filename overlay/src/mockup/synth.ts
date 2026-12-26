/**
 * Field-name based fake values. Any doctype or field without a curated seed still renders
 * with plausible content, so every screen has something on it.
 */
const WORDS = [
  'Sales Assistant', 'Invoice Reconciler', 'Support Triage', 'Lead Qualifier', 'HR Onboarding',
  'Inventory Watch', 'Contract Reviewer', 'Weekly Digest', 'Collections Follow-up', 'Ops Concierge',
];
const PEOPLE = ['Maya Rahman', 'Omar Haddad', 'Priya Nair', 'Lena Fischer', 'Daniel Okafor', 'Sara Ali'];
const EMAILS = ['maya@acme.example', 'omar@acme.example', 'priya@acme.example', 'lena@acme.example'];
const STATUSES = ['Completed', 'Completed', 'Running', 'Completed', 'Failed', 'Queued'];

/** Titles that fit the DocType, so long-tail list pages don't all read as agent names. First match wins. */
const TITLES: [RegExp, string[]][] = [
  [/summary prompt|summari/i, ['Meeting summary', 'Ticket recap', 'Weekly sales recap', 'Call notes digest', 'Invoice dispute summary', 'Onboarding recap', 'Escalation brief', 'Daily stand-up notes']],
  [/prompt/i, ['Quotation writer', 'Polite payment reminder', 'Refund reply', 'Lead scoring rubric', 'Weekly digest outline', 'Tone: formal Arabic', 'Contract clause check', 'Stock alert message']],
  [/skill/i, ['ERPNext quotations', 'Bank reconciliation', 'Ticket triage', 'Lead research', 'Policy lookup', 'Stock forecasting', 'Contract review', 'Report writing']],
  [/mcp|remote site/i, ['ERPNext production', 'HubSpot CRM', 'Google Drive', 'GitHub', 'Slack workspace', 'Zendesk', 'Notion wiki', 'Stripe billing']],
  [/procedure/i, ['Approve a discount', 'Close the month', 'Onboard a supplier', 'Handle a refund', 'Escalate a VIP ticket', 'Renew a contract', 'Qualify a lead', 'Reorder stock']],
  [/network|policy/i, ['ERP only', 'Allow Google APIs', 'Block public internet', 'Finance systems', 'Support tools', 'Partner portal', 'Internal network', 'Payment gateways']],
  [/execution profile|profile/i, ['Python sandbox', 'Node sandbox', 'Data science', 'Reports runner', 'Lightweight', 'GPU batch', 'Finance scripts', 'Default']],
  [/ssh/i, ['erp-prod-01', 'reports-db', 'staging-app', 'backup-server', 'analytics-01', 'ci-runner', 'files-nas', 'warehouse-pc']],
  [/runtime/i, ['Claude Code (team)', 'Codex CLI', 'Gemini CLI', 'Claude Code (Maya)', 'Codex (ops)', 'Gemini (support)', 'Claude Code (finance)', 'Codex (sales)']],
  [/integration|service|setting/i, ['Google Workspace', 'Microsoft 365', 'Slack', 'HubSpot', 'Stripe', 'Zendesk', 'Twilio', 'Mailgun']],
  [/artifact/i, ['Q4 price list.xlsx', 'Al Noor quotation.pdf', 'Cash flow chart', 'Support SLA report', 'Onboarding checklist', 'Leads by region map', 'Contract summary', 'Board deck outline']],
  [/batch/i, ['Nightly ticket tagging', 'Invoice OCR backlog', 'Lead enrichment', 'Catalogue rewrite', 'Review summaries', 'Translation pass', 'Contract scan', 'Weekly digest']],
  [/eval/i, ['Pricing accuracy', 'Refund policy answers', 'Tone and politeness', 'Lead score agreement', 'Arabic replies', 'Tool call success', 'Hallucination check', 'Citation coverage']],
  [/memory/i, ['Customer preferences', 'Team glossary', 'Pricing exceptions', 'Open promises', 'Supplier notes', 'Project history', 'VIP contacts', 'Office policies']],
  [/project/i, ['Q4 pricing review', 'Al Noor rollout', 'Support playbook', 'Hiring plan', 'Month-end close', 'Website refresh', 'Supplier audit', 'Board pack']],
  [/automation|schedule/i, ['Daily bank reconciliation', 'Monday digest', 'Overdue invoice nudges', 'New ticket triage', 'Lead follow-up', 'Stock check', 'Contract renewals', 'Weekly KPI email']],
];

function titleFor(doctype: string, i: number): string {
  const list = TITLES.find(([re]) => re.test(doctype))?.[1] ?? WORDS;
  return list[i % list.length];
}

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const DESCRIPTIONS = [
  '{w}: used by the sales team every day.',
  '{w} for the finance team, reviewed monthly.',
  '{w}. Shared with support and operations.',
  '{w}: keeps routine work moving without manual follow-up.',
  '{w}, set up for the Dubai and Riyadh offices.',
  '{w}. Owned by Omar; last checked this week.',
];

let seed = 7;
export function rand(): number {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
export function resetRand(): void {
  seed = 7;
}

export function ago(minutes: number): string {
  const d = new Date(Date.now() - minutes * 60_000);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.000000`;
}

export function synthValue(field: string, i: number, doctype: string): unknown {
  const f = field.toLowerCase();
  const w = titleFor(doctype, i);
  if (f === 'name') return `${doctype.replace(/\s+/g, '-').toUpperCase().slice(0, 10)}-${String(1000 + i)}`;
  if (f === 'docstatus' || f === 'idx') return 0;
  if (/(^|_)(disabled|is_deleted|archived)$/.test(f)) return 0;
  if (/^(is_|enable|allow_|has_|show_)|(_enabled|active)$/.test(f)) return i % 3 === 0 ? 0 : 1;
  if (/^version$|_version$/.test(f)) return 1 + (i % 4);
  if (/slug|^route$|_key$|^key$/.test(f)) return slug(w);
  if (/visibility|scope|sharing/.test(f)) return ['Team', 'Private', 'Organization'][i % 3];
  if (/(creation|modified|_at|_on|date|time|last_|next_)/.test(f)) return ago(i * 97 + 12);
  if (/(owner|modified_by|user|email|assigned)/.test(f)) return EMAILS[i % EMAILS.length];
  if (/full_name|person|author|contact/.test(f)) return PEOPLE[i % PEOPLE.length];
  if (/status|state/.test(f)) return STATUSES[i % STATUSES.length];
  if (/provider/.test(f)) return ['OpenAI', 'Anthropic', 'Google'][i % 3];
  if (/model/.test(f)) return ['gpt-5.1', 'claude-sonnet-5-5', 'gemini-3-pro'][i % 3];
  if (/agent/.test(f)) return WORDS[i % WORDS.length];
  if (/(^|_)(doctype|reference_doctype|ref_doctype)$/.test(f)) return ['Sales Invoice', 'Customer', 'Issue', 'Lead', 'Quotation'][i % 5];
  if (/(phone|mobile)/.test(f)) return `+971 50 ${String(1000000 + i * 734521).slice(0, 3)} ${String(4000 + i * 37).slice(0, 4)}`;
  if (/(error|exception|traceback)/.test(f)) return i % 4 === 3 ? 'Timed out waiting for the remote server.' : '';
  if (/(count|total|tokens|calls|runs|messages|size|number|qty)/.test(f)) return Math.round(20 + rand() * 900);
  if (/(cost|amount|price|spend)/.test(f)) return Math.round(rand() * 4000) / 100;
  if (/(duration|latency|_ms|seconds)/.test(f)) return Math.round(300 + rand() * 4000);
  if (/(score|rate|percent|ratio|temperature|top_p)/.test(f)) return Math.round(rand() * 100) / 100;
  if (/(color|colour)/.test(f)) return ['#2563eb', '#16a34a', '#d97706', '#9333ea'][i % 4];
  if (/(icon|emoji)/.test(f)) return '';
  if (/(url|link|endpoint)/.test(f)) return `https://${slug(w) || 'app'}.acme.example`;
  if (/host/.test(f)) return `${slug(w) || 'host'}.acme.example`;
  if (/(json|config|data|payload|args|params|schema|meta)/.test(f)) return '{}';
  if (/(description|summary|instructions|content|message|notes|body|prompt|text)/.test(f))
    return DESCRIPTIONS[i % DESCRIPTIONS.length].replace('{w}', w);
  if (/(title|label|subject|_name$|^title$)/.test(f)) return w;
  if (/(type|kind|category|mode|role|channel|source)/.test(f)) return ['Standard', 'Custom', 'System'][i % 3];
  return w;
}

export function synthRows(doctype: string, fields: string[], n = 8): Record<string, unknown>[] {
  const cols = fields.length && !fields.includes('*') ? fields : ['name', 'title', 'status', 'modified', 'owner'];
  return Array.from({ length: n }, (_, i) => {
    const row: Record<string, unknown> = {};
    for (const raw of cols) {
      const key = raw.replace(/`/g, '').split(/\s+as\s+/i).pop()!.split('.').pop()!.trim();
      row[key] = synthValue(key, i, doctype);
    }
    if (!('name' in row)) row.name = synthValue('name', i, doctype);
    return row;
  });
}

export function synthDoc(doctype: string, name: string): Record<string, unknown> {
  const base = synthRows(doctype, ['title', 'status', 'description', 'modified', 'creation', 'owner'], 1)[0];
  return { ...base, name, doctype, docstatus: 0 };
}
