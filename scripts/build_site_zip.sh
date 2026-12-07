#!/usr/bin/env bash
# Rebuild gotempt-site.zip with files at zip root (Worker-ready).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
rm -f "$ROOT/gotempt-site.zip"
(cd "$ROOT/site" && zip -r -q "$ROOT/gotempt-site.zip" .)
ls -la "$ROOT/gotempt-site.zip"
