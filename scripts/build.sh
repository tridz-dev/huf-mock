#!/usr/bin/env bash
# Build site/ from Huf source plus this kit.
# Usage: scripts/build.sh [huf-ref]   (default: tridz-dev/huf default branch; e.g. feat/ui-mockup)
set -euo pipefail
REF="${1:-}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$ROOT/.build/huf"
rm -rf "$WORK"; mkdir -p "$ROOT/.build"
if [ -n "$REF" ]; then
  git clone --depth 1 --branch "$REF" https://github.com/tridz-dev/huf.git "$WORK"
else
  git clone --depth 1 https://github.com/tridz-dev/huf.git "$WORK"
fi
FE="$WORK/frontend"
cp -r "$ROOT/overlay/." "$FE/"
node "$ROOT/scripts/apply-hook.mjs" "$FE"
(cd "$FE" && yarn install --frozen-lockfile && yarn mockup:build)
rm -rf "$ROOT/site"; cp -r "$FE/dist-mockup" "$ROOT/site"
echo "Built site/ from huf ${REF:-default branch}. Serve it: scripts/serve.sh"
