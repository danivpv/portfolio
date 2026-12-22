#!/usr/bin/env bash
# Export one draw.io diagram for a blog post. See public/blog/README.md.
# Usage: scripts/export-diagram.sh <repo dir> <commit> <path to .drawio.svg in repo> <post slug>
set -euo pipefail
repo="$1" sha="$2" src="$3" slug="$4"
drawio="${DRAWIO:-$LOCALAPPDATA/Programs/draw.io/draw.io.exe}"
out="public/blog/$slug"
mkdir -p "$out"
tmp="$out/.source.drawio.svg"
git -C "$repo" show "$sha:$src" > "$tmp"
# Post image: vector, theme-adaptive, without the embedded PNGs that bloat the source.
"$drawio" -x -f svg --embed-svg-images --optimize-svg -o "$out/architecture.svg" "$tmp"
# Link-preview cover (cover_image): social sites need a raster, 1200x630.
"$drawio" -x -f png --theme light --width 1200 -o "$out/.cover.png" "$tmp"
node -e "require('sharp')('$out/.cover.png').resize(1200, 630, { fit: 'contain', background: '#ffffff' }).png().toFile('$out/cover.png')"
rm -f "$tmp" "$out/.cover.png"
