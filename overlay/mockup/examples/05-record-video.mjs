// Record a short walkthrough video (webm in OUT/): hub -> agents -> agent form tabs -> chat, typing a message.
import { open, OUT } from './_lib.mjs';
const { browser, context, page } = await open({ route: '/', video: true });
const go = async (r) => { await page.goto(`${new URL(page.url()).origin}/huf${r}`); await page.waitForLoadState('networkidle'); await page.waitForTimeout(1500); };
await go('/agents');
await go('/agents/Sales%20Assistant');
for (const tab of ['Abilities', 'Channels', 'Access']) {
  const t = page.getByRole('tab', { name: tab });
  if (await t.count()) { await t.first().click(); await page.waitForTimeout(1200); }
}
await go('/chat/CONV-1001');
const box = page.getByPlaceholder(/message/i).first();
if (await box.count()) { await box.pressSequentially('Email the quotation to Khalid, please.', { delay: 45 }); await page.waitForTimeout(800); }
await context.close(); await browser.close();
console.log('video saved in', OUT);
