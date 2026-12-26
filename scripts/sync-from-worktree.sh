#!/usr/bin/env bash
# Copy the mockup kit from a Huf checkout into overlay/, docs/, examples/.
# Usage: scripts/sync-from-worktree.sh <path-to-huf-checkout-or-its-frontend>
set -euo pipefail
SRC="${1:?path to a huf checkout}"
[ -d "$SRC/frontend" ] && SRC="$SRC/frontend"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
O="$ROOT/overlay"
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
echo "Synced kit from $SRC. Review with git status, scan for real data, then rebuild site/ (scripts/build.sh)."
