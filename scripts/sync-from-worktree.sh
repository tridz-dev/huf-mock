#!/usr/bin/env bash
# Copy the COMMITTED mockup kit from a Huf checkout into overlay/, docs/, examples/.
# Uncommitted files in the checkout are ignored (git archive).
# Usage: scripts/sync-from-worktree.sh <huf checkout> [ref, default HEAD]
set -euo pipefail
REPO="${1:?path to a huf checkout}"; REF="${2:-HEAD}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
git -C "$REPO" archive "$REF" frontend/src/mockup frontend/mockup frontend/vite.mockup.config.ts \
  frontend/scripts/serve-mockup.mjs | tar -x -C "$TMP"
SRC="$TMP/frontend"; O="$ROOT/overlay"
rm -rf "$O" "$ROOT/docs" "$ROOT/examples"
mkdir -p "$O/src" "$O/mockup" "$O/scripts" "$ROOT/docs" "$ROOT/examples"
cp -r "$SRC/src/mockup" "$O/src/mockup"
cp -r "$SRC/mockup/." "$O/mockup/"
cp "$SRC/vite.mockup.config.ts" "$O/"
cp "$SRC/scripts/serve-mockup.mjs" "$O/scripts/"
cp "$SRC/mockup/AGENT_GUIDE.md" "$ROOT/docs/"
[ -d "$SRC/mockup/guide" ] && cp -r "$SRC/mockup/guide" "$ROOT/docs/guide" || true
[ -f "$SRC/mockup/FEATURES.md" ] && cp "$SRC/mockup/FEATURES.md" "$ROOT/docs/" || true
cp -r "$SRC/mockup/examples/." "$ROOT/examples/"
echo "Synced kit from $REPO@$(git -C "$REPO" rev-parse --short "$REF")."
echo "Rebuild site/ from the same commit:"
echo "  rm -rf /tmp/fe && mkdir /tmp/fe && git -C $REPO archive $REF frontend | tar -x -C /tmp/fe"
echo "  ln -s $REPO/frontend/node_modules /tmp/fe/frontend/node_modules"
echo "  (cd /tmp/fe/frontend && npx vite build -c vite.mockup.config.ts --outDir \"$ROOT/site\" --emptyOutDir)"
