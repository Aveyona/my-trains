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

## Pozemky s prípojkou na trať

Od 0.620.0 sa predávajú len pozemky, ku ktorým sa dá priviesť koľaj (`od` v `assets/pozemky.json`). Staré bez prípojky majú `star`, zostávajú v údajoch kvôli hráčom, ktorí na nich majú depo.

1. `python3 pripojky.py` nájde miesta (z konca kusej koľaje alebo novou výhybkou, bez križovania iných koľají, sklon do 25 promile), `python3 pripojky-vysky.py` spíše ich do `v3.pkl`.
2. `python3 pripojky-foto.py 0 4 7` ich nakreslí na letecké snímky. Miesta, kde niečo stojí, vynechať.
3. Vybrané dať do `pripojky-vyber.json` (kód hrany, stanica, predpona kódu, cena) a spustiť `python3 pripojky-zapis.py v3.pkl`, potom `node tools/pozemky-kolaje.mjs` a `node tools/skusky/pripojky.mjs`.

Polia: `od` konce koľají, na ktoré sa prípojka napojí, `f` a `t` hrana a metre, po ktorých ide najprv spolu s ňou, `d` metre po okraj pozemku, `y` výška koľaje v centimetroch, `sm` smer príchodu, `c` body osi. Poradie pozemkov sa nesmie zmeniť, z neho je číslo hrany v hre.

## Pozemky pri trati po celom Slovensku (od 1.0.5)

1. V prázdnom priečinku s kópiou skriptov spustiť `ROZ=150x70 MENO=-L python3 pripojky.py 1500 vsetky`, potom to isté s `110x56 -M` a `90x40 -S` (spolu asi hodina, `DALEJ=1` pokračuje po prerušení).
2. `python3 nove.py vyber ceny.json` vyberie miesta, ktoré sa neprekrývajú, `python3 nove.py foto` ich nakreslí na letecké snímky (s `PYTHONPATH` na `tools`, asi 25 minút).
3. `python3 nove.py zapis 4 11 …` ich pridá do `assets/pozemky.json`, čísla sú miesta na vynechanie. `python3 nove.py cesty` doplní prístupové cesty (`pr`: strana s bránou a bod na ceste).
4. `python3 tools/depa-hracov/rury.py` ukáže pozemky pod nadzemným potrubím, tie tiež vynechať a zapísať znova. Potom `node tools/pozemky-kolaje.mjs` a `node tools/skusky/pripojky.mjs`.

Ďalšie polia: `nv` nový pozemok s cenou v údajoch, `v` veľkosť m, s, v, `os` vzdialenosť koľaje od stredu.
