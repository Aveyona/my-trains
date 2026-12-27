#!/bin/sh
# Všetky zvyšné kroky po sebe na serveri: vsetko.sh <krajina> <verzia> <priečinok mapy>. Každý krok beží v obmedzenom kontajneri, pri málo mieste na disku sa skončí.
K=$1; V=$2; M=$3; cd "$M" || exit 1
docker wait mapy-praca >/dev/null 2>&1
for S in osm mapa vysky hladaj hotovo; do
  [ -f "data/$K/$V/.$S" ] && continue
  F=$(df -Pm "$M" | tail -1 | awk '{print $4}'); [ "$F" -lt 3500 ] && { echo "$(date +%T) málo miesta: $F MB, krok $S sa nespustil"; exit 2; }
  echo "$(date +%T) krok $S, voľných $F MB"; docker rm -f mapy-praca >/dev/null 2>&1
  docker run -d --name mapy-praca --cpus=1.2 --cpu-shares=128 --memory=1500m --memory-swap=1700m --blkio-weight=100 -v "$M/data:/data" -v "$M/nastroje:/nastroje:ro" -e PAMAT=1000m mapy-dielna bash /nastroje/priprav.sh "$K" "$V" $S >/dev/null || exit 1
  while [ "$(docker inspect -f '{{.State.Running}}' mapy-praca)" = true ]; do F=$(df -Pm "$M" | tail -1 | awk '{print $4}'); [ "$F" -lt 1800 ] && { docker stop mapy-praca >/dev/null; echo "$(date +%T) zastavené, voľných len $F MB"; exit 2; }; sleep 10; done
  docker logs mapy-praca > "log-$S.txt" 2>&1; [ -f "data/$K/$V/.$S" ] || { echo "$(date +%T) krok $S zlyhal"; tail -5 "log-$S.txt"; exit 1; }
done
echo "$(date +%T) hotovo"
