// Crash sweep over routes: node mockup/sweep.mjs [comma,separated,routes]. Env: MOCKUP_URL (default dev :8090), SHOTS=<dir>, CHROME=<path>.
// Append ?state=... to routes to sweep a state.
import { chromium } from '@playwright/test';
const routes = (process.argv[2] || '/,/chat,/chat/CONV-1001,/agents,/agents/Sales%20Assistant,/flows,/flows/FLOW-101,/executions,/analytics,/dashboard,/providers,/models,/knowledge,/skills,/mcp,/data,/automations,/procedures,/prompts,/memory,/meetings,/apps,/solutions,/gateways,/integrations,/members,/roles,/settings,/evaluations,/batch-jobs,/artifacts,/playground').split(',');
const b = await chromium.launch({ executablePath: process.env.CHROME });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
let errs = [];
p.on('console', (m) => { if (m.type() === 'error' && /TypeError|caught/.test(m.text())) errs.push(m.text().split('\n').slice(0, 3).join(' ').slice(0, 300)); });
for (const r of routes) {
  errs = [];
  await p.goto((process.env.MOCKUP_URL || 'http://localhost:8090') + '/huf' + (r === '/' ? '' : r));
  await p.waitForTimeout(3500);
  const crash = await p.locator('text=/Something went wrong/i').count();
  console.log(`${crash ? 'CRASH' : 'ok   '} ${r}  ${crash ? errs[0] || '' : ''}`);
  if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/${r.replace(/[/%]/g, '_') || '_home'}.png` });
}
await b.close();
