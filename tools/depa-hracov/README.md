# Pozemky pre vlastné depá hráčov

Spúšťať v tomto priečinku, treba `pip install shapely mapbox-vector-tile`.

1. `python3 pozemky.py` nájde pri skutočných depách (`assets/depa.json`) najbližší voľný pozemok každej veľkosti, výsledok je `v.pkl`. Voľný = bez budov, koľají, ciest, vody, lesa, domov a ihrísk podľa OpenStreetMap (OpenFreeMap).
2. `python3 pocty.py` spočíta viac pozemkov na jednom mieste (`k.pkl`).
3. `python3 obrazky.py 'Liptovský Mikuláš' 40 0 1.0 'Nadpis'` a `python3 nacrt.py` pripravia obrázky ako HTML, `node snim.js 1 2 3` ich uloží ako PNG.

Mapa nemusí mať všetky budovy. Pred predajom treba každý pozemok pozrieť na leteckej snímke a overiť sklon terénu.

## Pozemky v hre

1. `python3 male.py` vyberie pri zvolených mestách malé pozemky a overí sklon terénu (`m.pkl`), `python3 orto.py` ich nakreslí na letecké snímky (potrebuje údaje z `tools/kostoly`).
2. Čísla pozemkov, na ktorých na snímke nič nestojí, zapísať do `VYBER` v `zapis.py` a spustiť `python3 zapis.py m.pkl`. Vznikne `assets/pozemky.json`.
3. Kód už predaného pozemku (napríklad TT1) sa nesmie zmeniť ani použiť inde. Dlhšia strana vedie pozdĺž trate a trať je na strane +z.

Objekty a ceny sú v `data/depo-objekty.json`, pravidlá v `includes/pozemky.php` a rovnaké v `src/depo-pravidla.js`. Skúšky: `php tools/skusky/pozemky.php` a `node tools/skusky/moje-depo.mjs`.
