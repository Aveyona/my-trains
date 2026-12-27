# Dielňa na prípravu mapových údajov My Trains: osmium (výrezy OSM), planetiler (dlaždice mapy), pmtiles (výšky), Python (vyhľadávanie)
FROM ubuntu:noble AS vyrez
RUN apt-get update && apt-get install -y --no-install-recommends g++ libosmium2-dev libprotozero-dev zlib1g-dev libbz2-dev libexpat1-dev liblz4-dev
COPY vyrez.cpp /
RUN g++ -O2 -std=c++17 -o /vyrez /vyrez.cpp -lz -llz4 -lpthread
FROM eclipse-temurin:25-jre-noble
RUN apt-get update && apt-get install -y --no-install-recommends osmium-tool python3 python3-pip python3-shapely python3-pyproj curl ca-certificates sqlite3 liblz4-1 && pip3 install --break-system-packages --no-cache-dir osmium && rm -rf /var/lib/apt/lists/*
RUN curl -fsSL -o /planetiler.jar https://github.com/onthegomap/planetiler/releases/latest/download/planetiler.jar \
 && T=$(curl -fsSLo /dev/null -w '%{url_effective}' https://github.com/protomaps/go-pmtiles/releases/latest | sed 's|.*/v||') \
 && curl -fsSL "https://github.com/protomaps/go-pmtiles/releases/download/v$T/go-pmtiles_${T}_Linux_x86_64.tar.gz" | tar xz -C /usr/local/bin pmtiles
COPY --from=vyrez /vyrez /usr/local/bin/vyrez
WORKDIR /data
