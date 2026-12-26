// The built-in demo company, no scenario: home, agents, agent form, chat.
import { open, OUT } from './_lib.mjs';
const { browser, page } = await open();
for (const r of ['/', '/agents', '/agents/Sales%20Assistant', '/chat/CONV-1001', '/flows', '/knowledge']) {
  await page.goto(`${new URL(page.url()).origin}/huf${r === '/' ? '' : r}`);
  await page.waitForLoadState('networkidle'); await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/default${r.replace(/[/%]/g, '_') || '_home'}.png` });
}
await browser.close();
