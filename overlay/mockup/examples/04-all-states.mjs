// One screen in all four states: populated, empty, loading, error.
import { open, OUT } from './_lib.mjs';
const route = process.argv[2] || '/agents';
for (const state of ['populated', 'empty', 'loading', 'error']) {
  const { browser, page } = await open({ route, state });
  await page.screenshot({ path: `${OUT}/states${route.replace(/[/%]/g, '_')}-${state}.png` });
  await browser.close();
}
