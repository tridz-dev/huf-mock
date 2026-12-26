// Discover the data a screen asks for: every API call and the methods that had no data (to add to a scenario).
import { open } from './_lib.mjs';
const route = process.argv[2] || '/dashboard';
const { browser, page } = await open({ route });
const { calls, missed } = await page.evaluate(() => ({ calls: window.hufMock.calls, missed: window.hufMock.missed }));
console.log(`API calls on ${route}:\n  ${calls.join('\n  ')}\n\nMethods with no data (add under "methods" in a scenario):\n  ${missed.join('\n  ') || '(none)'}`);
await browser.close();
