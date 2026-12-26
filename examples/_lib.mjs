// Shared helpers for the examples. Needs the mockup running: `yarn mockup` (:8090) or `yarn mockup:serve` (:8091).
import { chromium } from '@playwright/test';
import { readFileSync, mkdirSync } from 'node:fs';

export const BASE = process.env.MOCKUP_URL || 'http://localhost:8090';
export const OUT = process.env.OUT || 'mockup-out';
mkdirSync(OUT, { recursive: true });

export const load = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url)));
export const toDataParam = (scenario) => Buffer.from(JSON.stringify(scenario)).toString('base64url');

/** Open a page with a scenario injected before the app boots. */
export async function open({ scenario, route = '/', state = 'populated', viewport = { width: 1440, height: 900 }, video, device } = {}) {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const context = await browser.newContext({ ...(device || { viewport }), ...(video ? { recordVideo: { dir: OUT, size: device?.viewport || viewport } } : {}) });
  if (scenario) await context.addInitScript((s) => { window.__HUF_MOCK__ = s; }, scenario);
  const page = await context.newPage();
  await page.goto(`${BASE}/huf${route === '/' ? '' : route}${route.includes('?') ? '&' : '?'}state=${state}`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(800);
  return { browser, context, page };
}
