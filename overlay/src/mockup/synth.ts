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
  const w = WORDS[i % WORDS.length];
  if (f === 'name') return `${doctype.replace(/\s+/g, '-').toUpperCase().slice(0, 10)}-${String(1000 + i)}`;
  if (f === 'docstatus' || f === 'idx') return 0;
  if (/(^|_)(disabled|is_deleted|archived)$/.test(f)) return 0;
  if (/^(is_|enable|allow_|has_|show_)|(_enabled|active)$/.test(f)) return i % 3 === 0 ? 0 : 1;
  if (/(creation|modified|_at|_on|date|time|last_|next_)/.test(f)) return ago(i * 97 + 12);
  if (/(owner|modified_by|user|email|assigned)/.test(f)) return EMAILS[i % EMAILS.length];
  if (/full_name|person|author|contact/.test(f)) return PEOPLE[i % PEOPLE.length];
  if (/status|state/.test(f)) return STATUSES[i % STATUSES.length];
  if (/provider/.test(f)) return ['OpenAI', 'Anthropic', 'Google'][i % 3];
  if (/model/.test(f)) return ['gpt-5.1', 'claude-sonnet-5-5', 'gemini-3-pro'][i % 3];
  if (/agent/.test(f)) return WORDS[i % WORDS.length];
  if (/(count|total|tokens|calls|runs|messages|size|number|qty)/.test(f)) return Math.round(20 + rand() * 900);
  if (/(cost|amount|price|spend)/.test(f)) return Math.round(rand() * 4000) / 100;
  if (/(duration|latency|_ms|seconds)/.test(f)) return Math.round(300 + rand() * 4000);
  if (/(score|rate|percent|ratio|temperature|top_p)/.test(f)) return Math.round(rand() * 100) / 100;
  if (/(color|colour)/.test(f)) return ['#2563eb', '#16a34a', '#d97706', '#9333ea'][i % 4];
  if (/(icon|emoji)/.test(f)) return '';
  if (/(url|link|endpoint|host)/.test(f)) return `https://erp.acme.example/app/${i}`;
  if (/(json|config|data|payload|args|params|schema|meta)/.test(f)) return '{}';
  if (/(description|summary|instructions|content|message|notes|body|prompt|text)/.test(f))
    return `${w} keeps the team on top of routine work by reading the latest records and drafting the next step.`;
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
