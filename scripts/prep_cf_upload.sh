#!/usr/bin/env bash
# Sync site/ → _cf_upload/ for Worker zip/deploy. Does NOT deploy.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
if command -v rsync >/dev/null 2>&1; then
  rsync -a --delete "$ROOT/site/" "$ROOT/_cf_upload/"
else
  rm -rf "$ROOT/_cf_upload"
  mkdir -p "$ROOT/_cf_upload"
  cp -a "$ROOT/site/." "$ROOT/_cf_upload/"
fi
echo "Synced $ROOT/site → $ROOT/_cf_upload"
