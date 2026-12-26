// Adds the mockup boot hook to src/main.tsx and the mockup scripts to package.json.
// Idempotent. Usage: node scripts/apply-hook.mjs <huf>/frontend
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const fe = process.argv[2];
if (!fe) { console.error('usage: node apply-hook.mjs <frontend dir>'); process.exit(1); }

const mainPath = join(fe, 'src/main.tsx');
let main = readFileSync(mainPath, 'utf8');
if (!main.includes('VITE_HUF_MOCKUP')) {
  const start = main.indexOf('createRoot(document.getElementById');
  if (start < 0) throw new Error('main.tsx: createRoot call not found; apply patches/main.tsx.patch by hand');
  const render = main.slice(start).trimEnd().replace(/;$/, '');
  main = main.slice(0, start) +
`async function boot() {
  // UI mockup build: fake backend with seeded data (vite.mockup.config.ts).
  if (import.meta.env.VITE_HUF_MOCKUP === '1') {
    const { installMockup } = await import('./mockup/install');
    installMockup();
    await import('@/lib/frappe-sdk');
    await import('axios');
    await new Promise((r) => setTimeout(r, 0));
  }
  ${render};
}
void boot();
`;
  writeFileSync(mainPath, main);
  console.log('main.tsx: boot hook added');
} else console.log('main.tsx: hook already present');

const pkgPath = join(fe, 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
Object.assign(pkg.scripts, {
  mockup: 'vite -c vite.mockup.config.ts',
  'mockup:build': 'vite build -c vite.mockup.config.ts',
  'mockup:serve': 'node scripts/serve-mockup.mjs',
});
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
console.log('package.json: mockup scripts set');
