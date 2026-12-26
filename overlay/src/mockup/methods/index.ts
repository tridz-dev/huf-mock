/**
 * Registry of built-in method handlers: every `methods/<area>.ts` that exports
 * `Record<string, MethodFn>` objects is picked up automatically. Add an area by adding a file.
 * Order: core first, platform last (identity must not be overridden); other areas alphabetical.
 * A scenario's `methods` entry for the same name always wins over these.
 */
import type { MethodFn } from '../types';

const MODULES = import.meta.glob('./*.ts', { eager: true }) as Record<string, Record<string, unknown>>;

const order = (k: string) => (k.endsWith('/core.ts') ? 0 : k.endsWith('/platform.ts') ? 2 : 1);

export const METHODS: Record<string, MethodFn> = Object.assign(
  {},
  ...Object.keys(MODULES)
    .filter((k) => !k.endsWith('/index.ts'))
    .sort((a, b) => order(a) - order(b) || a.localeCompare(b))
    .flatMap((k) => Object.values(MODULES[k]).filter((v) => v && typeof v === 'object')),
);
