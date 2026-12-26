// Crash sweep over every App.tsx route in every screen state.
//   node mockup/sweep.mjs [comma,separated,routes] [states]
// Env: MOCKUP_URL (default dev :8090), SHOTS=<dir> (screenshots), CHROME=<path>, STATES=populated,empty,loading,error, WAIT=ms.
// A route may carry its own ?state=x, which then wins over the state list.
import { chromium } from '@playwright/test';

const ALL = [
  '/', '/dashboard', '/apps', '/agents', '/agents/Sales%20Assistant', '/automations', '/automations/AUTO-1001',
  '/prompts', '/prompts/PROMPT-1001', '/summary-prompts', '/summary-prompts/SUMPROMPT-1001',
  '/execution-profiles', '/execution-profiles/Finance%20reports', '/ssh-connections', '/ssh-connections/warehouse-gw',
  '/subscription-runtimes', '/subscription-runtimes/RUNTIME-1001', '/network-policies', '/network-policies/ERP%20and%20bank%20APIs',
  '/data', '/data/new', '/data/customer_orders', '/data/customer_orders/ROW-1001', '/data/customer_orders/edit',
  '/playground', '/models', '/providers', '/flows', '/flows/FLOW-101',
  '/chat', '/chat/projects', '/chat/projects/PROJ-1001', '/chat/artifacts', '/chat/scheduled', '/chat/trash', '/chat/CONV-1001',
  '/ui/chat', '/ui/chat/CONV-1001', '/executions', '/executions?tab=analytics', '/executions/RUN-8001', '/evaluations',
  '/analytics/agent/Sales%20Assistant', '/artifacts', '/artifacts/ART-1001', '/procedures', '/procedures/PROC-1001', '/batch-jobs',
  '/settings', '/settings/price-checks', '/settings/general', '/settings/developer', '/settings/extensions', '/settings/deskai', '/cli-login',
  '/knowledge', '/knowledge/needs-attention', '/knowledge/overview', '/knowledge/Product%20catalogue%202026', '/knowledge/Product%20catalogue%202026/test',
  '/memory', '/memory/policies/MEMPOL-1001', '/skills', '/skills/SKILL-1001', '/ssh', '/integrations', '/integrations/INT-1001',
  '/gateways', '/gateways/Al%20Noor%20Sales', '/telegram', '/solutions', '/solutions/new', '/solutions/acme-sales-desk',
  '/integration-services', '/integration-services/whatsapp', '/mcp', '/mcp/connect-site', '/mcp/remote-sites', '/mcp/MCP-1001',
  '/meetings', '/meetings/MEET-301', '/meetings/MEET-301/record', '/view/MSG-2002', '/artifact/ART-1001',
  '/members', '/roles', '/roles/Huf%20Editor', '/does-not-exist',
];

const routes = process.argv[2] ? process.argv[2].split(',') : ALL;
const states = (process.argv[3] || process.env.STATES || 'populated,empty,loading,error').split(',');
const base = (process.env.MOCKUP_URL || 'http://localhost:8090') + '/huf';
const wait = Number(process.env.WAIT || 3000);
if (process.env.SHOTS) (await import('node:fs')).mkdirSync(process.env.SHOTS, { recursive: true });

// Crash = an error boundary or boot fallback screen, or an unmounted root; not a page's own error state.
const isCrash = (p) => p.evaluate(() => !!document.querySelector('[data-testid="app-error-screen"],[data-testid="boot-fallback"],[data-testid="chunk-error-screen"]')
  || !document.getElementById('root')?.firstChild
  || [...document.querySelectorAll('button')].some((x) => /Back to Hub/.test(x.textContent || ''))
  || document.body.innerText.trim().length === 0).catch(() => true); // navigated away mid-check: look again

const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const result = {};
for (const state of states) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  let errs = [];
  p.on('pageerror', (e) => errs.push(e.message.slice(0, 200)));
  p.on('console', (m) => { if (m.type() === 'error' && /TypeError|ReferenceError|failed to render|caught/.test(m.text())) errs.push(m.text().split('\n')[0].slice(0, 200)); });
  for (const r of routes) {
    errs = [];
    const hasState = /[?&]state=/.test(r);
    const url = base + (r === '/' ? '' : r) + (hasState ? '' : `${r.includes('?') ? '&' : '?'}state=${state}`);
    // Other lanes editing files trigger dev-server reloads; a crash is only counted if it repeats.
    let crash = false;
    for (let attempt = 0; attempt < 3; attempt++) {
      errs = [];
      try { await p.goto(url); } catch (e) { errs.push(String(e).slice(0, 120)); }
      await p.waitForTimeout(wait);
      crash = await isCrash(p);
      if (!crash) break;
    }
    (result[r] ||= {})[state] = crash ? 'CRASH' : 'ok';
    if (crash) console.error(`CRASH ${state} ${r}  ${errs[0] || ''}`);
    if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/${state}${r.replace(/[/%?=&]/g, '_') || '_home'}.png` });
  }
  await ctx.close();
}
await b.close();

console.log(`| route | ${states.join(' | ')} |\n|---|${states.map(() => '---').join('|')}|`);
for (const r of routes) console.log(`| ${r} | ${states.map((s) => result[r][s]).join(' | ')} |`);
const bad = Object.values(result).flatMap((v) => Object.values(v)).filter((x) => x !== 'ok').length;
console.log(`\n${bad} crash(es) over ${routes.length} routes x ${states.length} states`);
