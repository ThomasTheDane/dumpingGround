#!/usr/bin/env bash
set -euo pipefail

export PATH="$HOME/.cargo/bin:$PATH"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
CRATE_DIR="$ROOT_DIR/crates/gifski-wasm"
OUT_DIR="$ROOT_DIR/src/wasm"

mkdir -p "$OUT_DIR"

echo "Building gifski-wasm-core to $OUT_DIR..."
wasm-pack build \
  --target web \
  --release \
  --out-dir "$OUT_DIR" \
  --out-name gifski_wasm \
  "$CRATE_DIR"

# Remove wasm-pack generated package.json/.gitignore that confuse Vite workspace bundling
rm -f "$OUT_DIR/.gitignore" "$OUT_DIR/package.json" "$OUT_DIR/README.md"

echo "Done! Generated WASM artifacts:"
ls -lh "$OUT_DIR"
