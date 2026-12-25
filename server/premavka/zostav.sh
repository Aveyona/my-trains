#!/bin/sh
# zostaví server premávky do jedného súboru: server/premavka/zostav.sh [cieľ]
cd "$(dirname "$0")/../.." && npx esbuild server/premavka/server.mjs --bundle --platform=node --format=esm --target=node22 --log-level=error --banner:js="import{createRequire as __cr}from'module';const require=__cr(import.meta.url);" --outfile="${1:-server/premavka/zostavene/premavka.mjs}"
