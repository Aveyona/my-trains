#!/bin/sh
# Stiahne železničnú sieť, stanice, nástupištia a priecestia SR z Overpass servera Freemap Slovakia.
# Použitie: sh tools/stiahni-osm.sh <priečinok>
set -e
D="${1:?priečinok}"; mkdir -p "$D"; B="47.7,16.8,49.65,22.6"
q() { curl -fsS -m 300 -o "$D/$1" --data-urlencode "data=[out:xml][timeout:300];$2(._;>;);out body qt;" https://overpass.freemap.sk/api/interpreter; echo "$1"; sleep 3; }
q a_rail.osm "(way[\"railway\"=\"rail\"]($B););"
q b_pl.osm "(way[\"railway\"=\"platform\"]($B);way[\"building\"=\"train_station\"]($B););"
q c_xr.osm "node[\"railway\"=\"level_crossing\"]($B)->.n;way(bn.n)[\"highway\"];"
q z_st.osm "area[\"ISO3166-1\"=\"SK\"][admin_level=2]->.a;(node[\"railway\"~\"^(station|halt)$\"](area.a);way[\"railway\"~\"^(station|halt)$\"](area.a););"
curl -fsS -m 300 -o "$D/el.json" --data-urlencode "data=[out:json][timeout:300];way[\"railway\"=\"rail\"][\"electrified\"]($B);out tags geom qt;" https://overpass.freemap.sk/api/interpreter; echo el.json
