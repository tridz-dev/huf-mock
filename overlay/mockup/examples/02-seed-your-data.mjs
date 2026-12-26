// Seed your own records with a scenario file (docs replace, addDocs append) and open the chat.
import { open, load, OUT } from './_lib.mjs';
const { browser, page } = await open({ scenario: load('./scenarios/minimal.json'), route: '/chat/CONV-1' });
await page.screenshot({ path: `${OUT}/minimal-chat.png` });
await browser.close();
