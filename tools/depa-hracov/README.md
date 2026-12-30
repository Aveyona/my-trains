# Pozemky pre vlastné depá hráčov

Podklady k plánu, v hre sa zatiaľ nepoužívajú. Spúšťať v tomto priečinku, treba `pip install shapely mapbox-vector-tile`.

1. `python3 pozemky.py` nájde pri skutočných depách (`assets/depa.json`) najbližší voľný pozemok každej veľkosti, výsledok je `v.pkl`. Voľný = bez budov, koľají, ciest, vody, lesa, domov a ihrísk podľa OpenStreetMap (OpenFreeMap).
2. `python3 pocty.py` spočíta viac pozemkov na jednom mieste (`k.pkl`).
3. `python3 obrazky.py 'Liptovský Mikuláš' 40 0 1.0 'Nadpis'` a `python3 nacrt.py` pripravia obrázky ako HTML, `node snim.js 1 2 3` ich uloží ako PNG.

Mapa nemusí mať všetky budovy. Pred predajom treba každý pozemok pozrieť na leteckej snímke a overiť sklon terénu.
