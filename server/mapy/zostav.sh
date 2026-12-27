#!/bin/sh
# zostaví službu mapových údajov do jedného súboru: server/mapy/zostav.sh [cieľ]
cd "$(dirname "$0")/../.." && npx esbuild server/mapy/server.mjs --bundle --platform=node --format=esm --target=node22 --log-level=error --outfile="${1:-server/mapy/zostavene/mapy.mjs}"
