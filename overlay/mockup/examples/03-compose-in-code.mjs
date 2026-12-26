// Compose a scenario in code: generate 20 agents, override a method, pass it via ?data= (no init script needed).
import { chromium } from '@playwright/test';
import { BASE, OUT, toDataParam } from './_lib.mjs';
const regions = ['Dubai', 'Riyadh', 'Doha', 'Muscat', 'Kochi'];
const scenario = {
  docs: { Agent: regions.flatMap((r, i) => ['Sales', 'Support', 'Finance', 'HR'].map((team) => ({
    name: `${r} ${team}`, agent_name: `${r} ${team}`, provider: ['OpenAI', 'Anthropic', 'Google'][i % 3],
    model: ['gpt-5.1', 'claude-sonnet-5-5', 'gemini-3-pro'][i % 3], disabled: 0, allow_chat: 1,
    description: `${team} agent for the ${r} branch.`, modified: '2026-12-2' + (i % 9) + ' 09:00:00' }))) },
  methods: { 'huf.ai.flow.api.get_site_timezone': 'Asia/Dubai' },
};
const url = `${BASE}/huf/agents?state=populated&data=${toDataParam(scenario)}`;
console.log('Open in any browser:', url.slice(0, 120) + '...');
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url); await page.waitForLoadState('networkidle'); await page.waitForTimeout(800);
await page.screenshot({ path: `${OUT}/composed-agents.png` });
await browser.close();
