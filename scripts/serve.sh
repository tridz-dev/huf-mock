#!/usr/bin/env bash
# Serve the prebuilt site/ at http://localhost:${PORT:-8091}/huf (Node 20.11+).
set -euo pipefail
exec node "$(cd "$(dirname "$0")" && pwd)/serve.mjs"
