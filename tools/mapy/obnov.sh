#!/bin/sh
# Beží raz za hodinu na serveri: splní žiadosť o aktualizáciu z administrácie a raz za rok ju podá sám. obnov.sh <priečinok mapy>
M=$1; R=$M/data/riadenie; cd "$M" || exit 1; mkdir -p "$R"; exec 9>"$M/.zamok"; flock -n 9 || exit 0
cp nastroje/krajiny.json "$R/krajiny.n" && mv "$R/krajiny.n" "$R/krajiny.json"
J() { python3 -c "import json,sys;d=json.load(open(sys.argv[1]));print(d.get(sys.argv[2],''))" "$1" "$2" 2>/dev/null; }
K=$(J "$R/ziadost.json" k)
if [ -z "$K" ]; then for k in $(python3 -c "import json;print(' '.join(json.load(open('$R/platne.json'))))" 2>/dev/null); do V=$(J "$R/platne.json" "$k"); [ $(( ($(date +%s) - $(date -d "$V" +%s)) / 86400 )) -ge 365 ] && K=$k && break; done; fi
[ -z "$K" ] && exit 0
case $K in [a-z][a-z]) ;; *) rm -f "$R/ziadost.json"; exit 1;; esac
N=$(ls "data/$K" 2>/dev/null | grep -E '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' | while read -r v; do [ -f "data/$K/$v/.hotovo" ] || echo "$v"; done | tail -1); V=${N:-$(date +%F)}
sh vsetko.sh "$K" "$V" "$M" > vsetko.log 2>&1; S=$?; rm -f "$R/ziadost.json"; [ $S = 0 ] && [ -f "data/$K/$V/.hotovo" ] || exit 1
# nová verzia platí, len keď nemá podozrivo málo údajov oproti doterajšej
python3 - "$M/data" "$K" "$V" <<'P' || exit 1
import json, os, shutil, sys
D, K, V = sys.argv[1:4]; p = D + '/riadenie/platne.json'; P = json.load(open(p)) if os.path.exists(p) else {}; s = P.get(K); n = json.load(open(f'{D}/{K}/{V}/info.json'))['pocty']
if s and s != V:
    o = json.load(open(f'{D}/{K}/{s}/info.json'))['pocty']; zle = [k for k in o if n.get(k, 0) < 0.85 * o[k]]
    if zle: print('nová verzia má málo údajov:', zle); sys.exit(1)
P[K] = V; json.dump(P, open(p + '.n', 'w')); os.replace(p + '.n', p)
for v in sorted(os.listdir(f'{D}/{K}')):
    if len(v) == 10 and v not in (V, s): shutil.rmtree(f'{D}/{K}/{v}')
P
