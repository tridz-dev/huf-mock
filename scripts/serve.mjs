// Serves site/: /assets/huf/frontend/* -> files, any other path -> index.html (SPA under /huf).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const dir = resolve(import.meta.dirname, '../site');
const port = Number(process.env.PORT || 8091);
const types = { '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2', '.html': 'text/html', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon' };

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path === '/') { res.writeHead(302, { Location: '/huf' }); return res.end(); }
  const file = path.startsWith('/assets/huf/frontend/') ? resolve(dir, path.slice('/assets/huf/frontend/'.length)) : resolve(dir, 'index.html');
  try {
    if (!file.startsWith(dir + sep)) throw new Error('outside');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
}).listen(port, () => console.log(`Huf mockup on http://localhost:${port}/huf`));
