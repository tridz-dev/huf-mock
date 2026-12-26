/** Shared types for the in-browser mock backend. See frontend/mockup/AGENT_GUIDE.md. */
export type State = 'populated' | 'empty' | 'loading' | 'error';

export type Row = Record<string, unknown>;

/** Context a method handler gets: the request params, the screen state and the active data. */
export interface Ctx {
  state: State;
  /** Rows for a DocType after scenario overrides (empty list in the empty state). */
  docs: (doctype: string) => Row[];
  /** The signed-in user from the scenario. */
  user: { name: string; full_name: string };
}

export type MethodFn = (params: Row, state: State, ctx: Ctx) => unknown;

/**
 * A scenario: plain JSON that composes any screen. Everything is optional.
 * - docs: rows per DocType, replacing the built-in seed for that DocType.
 * - addDocs: rows appended to the built-in seed.
 * - methods: the `message` any whitelisted method returns ("huf.ai.x.y": value). Wins over built-in handlers.
 * - state: default screen state; `?state=` still overrides it.
 */
export interface Scenario {
  name?: string;
  description?: string;
  state?: State;
  user?: { name: string; full_name: string };
  docs?: Record<string, Row[]>;
  addDocs?: Record<string, Row[]>;
  methods?: Record<string, unknown>;
}
