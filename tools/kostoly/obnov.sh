#!/bin/bash
# Znova vyrobí assets/kostoly.json po zmene farieb alebo ručne opísaných stavieb (steny.json, strechy.json, vlastne.py), zvýši VER a zostaví hru
set -e; cd "$(dirname "$0")/../.."; export KOSTOLY=${KOSTOLY:-/tmp/kostoly}; [ -f "$KOSTOLY/casti.pkl" ] || python3 tools/kostoly/udaje.py rozbal
python3 tools/kostoly/vystup.py assets/kostoly.json; git diff --quiet -- assets/kostoly.json && { echo 'bez zmeny'; exit 0; }
python3 - <<'P'
import re;p='src/kostoly.js';s=open(p).read();s=re.sub(r'const VER = (\d+);',lambda m:'const VER = %d;'%(int(m[1])+1),s,count=1);open(p,'w').write(s)
P
npm run build
