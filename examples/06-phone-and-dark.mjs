// Phone-size render (responsive web app, not the native app) and dark theme.
import { devices } from '@playwright/test';
import { open, OUT } from './_lib.mjs';
const { browser, page } = await open({ route: '/chat/CONV-1001', device: devices['iPhone 15'] });
await page.screenshot({ path: `${OUT}/phone-chat.png` });
await page.goto(page.url() + '&theme=dark'); // ?theme=dark|light, remembered by the app
await page.waitForLoadState('networkidle'); await page.waitForTimeout(800);
await page.screenshot({ path: `${OUT}/phone-chat-dark.png` });
await browser.close();
