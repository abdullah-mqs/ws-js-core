#!/usr/bin/env bash
set -euo pipefail
wasm-pack build --release --target web --out-dir web/pkg
echo "Done. Ab chalao: cd web && python3 -m http.server 8000"
