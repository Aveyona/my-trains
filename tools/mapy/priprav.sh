#!/bin/bash
# Pripraví mapové údaje krajiny: surové OSM s pásom za hranicami, dlaždice mapy a výšky terénu.
# Beží v kontajneri z tools/mapy/Dockerfile, pracuje v /data. Použitie: priprav.sh <krajina> <verzia napr. 2026-12-27> [krok]
# Kroky: osm mapa vysky hladaj hotovo (bez kroku všetky). Hotový krok sa preskočí, prerušená príprava sa dá spustiť znova.
set -euo pipefail
K=$1; V=$2; LEN=${3:-}; T=/nastroje; D=/data/$K/$V; P=/data/$K/praca; mkdir -p "$D" "$P"; cd "$P"
cfg() { python3 -c "import json;q=json.load(open('$T/krajiny.json'))['$K']['$1'];print(' '.join(q) if isinstance(q,list) else q)"; }
stav() { python3 - "$D" "$1" "${2:-}" <<'P'
import json,sys,os,time
f=sys.argv[1]+'/stav.json';d=json.load(open(f)) if os.path.exists(f) else {'zac':int(time.time())}
d.update(krok=sys.argv[2],text=sys.argv[3],cas=int(time.time()));json.dump(d,open(f+'.n','w'),ensure_ascii=False);os.replace(f+'.n',f)
P
echo "$(date '+%H:%M:%S') $1 ${2:-}"; }
trap 'stav chyba "Príprava sa prerušila v kroku ${KROK:-?}"' ERR
krok() { KROK=$1; [ -z "$LEN" ] || [ "$LEN" = "$1" ] || return 1; [ ! -e "$D/.$1" ]; }
G=https://download.geofabrik.de
if krok osm; then
  stav osm 'Sťahujem hranice'; curl -fsSL "$G/$(cfg hlavny).poly" -o krajina.poly; python3 $T/hranice.py krajina.poly "$(cfg pas_km)" "$(cfg blizko_km)" "$P"; cp krajina.geojson krajina.poly siroke.geojson blizke.geojson "$D/"
  L=(); for r in $(cfg hlavny) $(cfg okolie); do n=$(basename "$r"); if [ ! -e "$n.vyrez.pbf" ]; then stav osm "Sťahujem $n"; [ -e "$n.pbf" ] || { curl -fsSL --retry 5 "$G/$r-latest.osm.pbf" -o "$n.cast"; mv "$n.cast" "$n.pbf"; }; if [ "$r" = "$(cfg hlavny)" ]; then cp "$n.pbf" "$n.tmp.pbf"; else vyrez "$n.pbf" "$n.tmp.pbf" blizke.poly siroke.poly; fi; osmium fileinfo -g header.option.osmosis_replication_timestamp "$n.pbf" > "$n.cas" || true; mv "$n.tmp.pbf" "$n.vyrez.pbf"; rm -f "$n.pbf"; fi; L+=("$n.vyrez.pbf"); done
  stav osm 'Spájam údaje krajín'; osmium merge --overwrite -o spolu.pbf "${L[@]}"; mv spolu.pbf "$D/osm.pbf"; cp "$(basename "$(cfg hlavny)").cas" "$D/osm.cas"; rm -f ./*.vyrez.pbf; touch "$D/.osm"
fi
if krok mapa; then
  stav mapa 'Vyrábam dlaždice mapy'; java -Xmx${PAMAT:-1000m} -jar /planetiler.jar --osm-path="$D/osm.pbf" --download --download-dir="$P/zdroje" --tmpdir="$P/tmp" --output="$P/mapa.pmtiles" --polygon="$P/siroke.poly" --bounds="$(python3 -c "import json;from shapely.geometry import shape;print(','.join('%.4f'%v for v in shape(json.load(open('$P/siroke.geojson'))['features'][0]['geometry']).bounds))")" --storage=mmap --nodemap-type=sparsearray --threads=${VLAKIEN:-1} --force --languages=sk
  mv "$P/mapa.pmtiles" "$D/mapa.pmtiles"; rm -rf "$P/tmp"; touch "$D/.mapa"
fi
if krok vysky; then python3 $T/vysky.py "$D" "$P" | while read -r l; do stav vysky "$l"; done; touch "$D/.vysky"; fi
if krok hladaj; then stav hladaj 'Pripravujem vyhľadávanie'; python3 $T/hladaj.py "$D"; touch "$D/.hladaj"; fi
if krok hotovo; then python3 $T/suhrn.py "$K" "$D"; rm -rf "$P"; touch "$D/.hotovo"; stav hotovo 'Hotové'; fi
