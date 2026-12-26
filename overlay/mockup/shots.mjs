// Screenshot every mockup route in every state: node scripts/mockup-shots.mjs <outdir> [state,...]
import { chromium } from '@playwright/test';
const out = process.argv[2] || 'mockup-shots';
const states = (process.argv[3] || 'populated').split(',');
const base = process.env.MOCKUP_URL || 'http://localhost:8091';
const routes = ['/', '/chat', '/chat/CONV-1001', '/agents', '/agents/Sales%20Assistant', '/flows', '/flows/FLOW-101', '/executions', '/analytics',
  '/dashboard', '/providers', '/models', '/knowledge', '/skills', '/mcp', '/data', '/automations', '/procedures', '/prompts', '/memory',
  '/meetings', '/apps', '/solutions', '/gateways', '/integrations', '/members', '/roles', '/settings', '/evaluations', '/batch-jobs', '/artifacts', '/playground'];
const { mkdirSync } = await import('node:fs'); mkdirSync(out, { recursive: true });
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
for (const state of states) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const r of routes) {
    errors.length = 0;
    await page.goto(`${base}/huf${r === '/' ? '' : r}?state=${state}`, { waitUntil: 'load' });
    await page.waitForTimeout(state === 'loading' ? 1200 : 1800);
    const name = `${state}${r.replace(/[/%]/g, '_') || '_home'}`;
    await page.screenshot({ path: `${out}/${name}.png` });
    const crashed = await page.locator('text=/Something went wrong/i').count();
    console.log(`${name}\t${crashed ? 'CRASH' : 'ok'}\t${errors.slice(0, 2).join(' | ').slice(0, 200)}`);
  }
  await page.close();
}
await browser.close();
