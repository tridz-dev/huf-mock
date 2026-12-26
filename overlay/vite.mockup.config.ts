import base from './vite.config';
import { defineConfig, mergeConfig } from 'vite';

/**
 * Static UI mockup: the real Huf screens over a seeded in-browser backend (src/mockup).
 * `yarn mockup` (dev, :8090) or `yarn mockup:build` then `yarn mockup:serve` (static, :8091). Open /huf.
 */
const config = mergeConfig(base, defineConfig({
  define: { 'import.meta.env.VITE_HUF_MOCKUP': JSON.stringify('1') },
  plugins: [{
    name: 'huf-mockup-spa',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url?.startsWith('/huf')) req.url = '/assets/huf/frontend/index.html';
        next();
      });
    },
  }, {
    name: 'huf-mockup-template',
    apply: 'build',
    transformIndexHtml: (html: string) =>
      html.replace('{{ boot }}', JSON.stringify('{}')).replace('{{ csrf_token }}', 'mockup').replace('{{ app_name }}', 'huf'),
  }],
  build: { outDir: 'dist-mockup', emptyOutDir: true },
  server: { port: 8090, proxy: {} },
}));
// No backend: drop the Frappe dev proxy inherited from vite.config.ts.
if (config.server) config.server.proxy = undefined;
export default config;
