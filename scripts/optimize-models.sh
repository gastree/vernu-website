#!/usr/bin/env bash
# Builds web-ready copies of the Vernu 3D models into public/3d/.
# Source files are only read, never modified.
#
#   scripts/optimize-models.sh [SOURCE_DIR] [SIMPLIFY_RATIO]
#
# SIMPLIFY_RATIO is the fraction of vertices to keep (source meshes have ~500k triangles;
# 0.3 lands around 150k). At 0.16–0.2 (80–100k) the trainer showed blotchy shading on
# the side panel and midsole in side-by-side renders, so 0.3 is the lowest clean setting.
set -euo pipefail

SRC="${1:-$HOME/Desktop/venu-assets}"
RATIO="${2:-0.3}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/3d"
CLI="npx -y @gltf-transform/cli@4.5.1"

mkdir -p "$OUT"

optimize() {
  local in="$1" out="$2"
  echo "→ $(basename "$in")  →  $out"
  $CLI optimize "$in" "$OUT/$out" \
    --compress meshopt \
    --simplify true --simplify-ratio "$RATIO" --simplify-error 0.001 \
    --texture-compress webp --texture-size 2048
}

optimize "$SRC/make_3d.py/Sleek_Black_and_White_Running_Sneaker.glb" trainer.glb
optimize "$SRC/tshirt-3d/models/vernu_tshirt_black.glb" tshirt-black.glb
optimize "$SRC/tshirt-3d/models/vernu_tshirt_avocado_cleaned.glb" tshirt-avocado.glb
optimize "$SRC/tshirt-3d/models/vernu_tshirt_white.glb" tshirt-white.glb

ls -lh "$OUT"/*.glb
