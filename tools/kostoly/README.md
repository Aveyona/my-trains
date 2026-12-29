# Kostoly, mestské veže, vodojemy a Most SNP

Vyrábajú `assets/kostoly.json`, ktorý kreslí `src/kostoly.js`. Pracovný priečinok je v premennej `KOSTOLY` (predvolene `/tmp/kostoly`).

## Najčastejšie: zmena farby alebo ručne opísanej stavby

1. Uprav `steny.json` (stena), `strechy.json` (strecha a veža) alebo `vlastne.py` (katedrály, mestské veže, Most SNP).
2. Spusti `tools/kostoly/obnov.sh`. Medzivýsledky si vezme z `udaje.json.xz`, zvýši `VER` a zostaví hru.
3. Pozri model: `python3 tools/skusky/galeria.py "[dĺžka*1e6]" 0 0.9`.

## Celý postup od začiatku

`zoznam.py`, `osm.py` (zoznam z mapy a Wikidata) → `index.py` a `../vysky.py beh DMP1 8` (laserové výšky) → `veze.py` → `casti.py` → `ortofoto.py`, `vyrezy.py`, `farby.py` (farby striech zo snímok) → `vodojemy.py` → `vystup.py`. Nakoniec `udaje.py zabal`.

Potrebné moduly: numpy, opencv, shapely, pyproj, rasterio.

## Farby z fotografií

`fotky.py` stiahne zmenšeniny, `mriezka.py 48` ich zloží do obrázka, `zapis.py` zapíše farby určené okom. Fotografie do gitu ani do hry nepatria. Hotových je 759 zo 785 kostolov s fotografiou (28. 12. 2026).

## Meranie jedného miesta

`okno.py meno šírka dĺžka polomerX polomerY` stiahne laserové výšky a leteckú snímku. Takto je zmeraný Most SNP: tanier, sklon nôh aj laná sú vidieť priamo vo výškach.

## Poznámky

- Terén pod stavbou je v `teren.json`. Zem odhadnutá z laserového povrchu je medzi stromami, strechami a na zráze zlá, preto `vystup.py` výšky posunie tak, aby strecha ostala v nameranej nadmorskej výške. Po celom postupe od začiatku spusti `../skusky/usadenie-vysky.py --zapis` a potom `obnov.sh`.
- Kaplnky bez veže, pri ktorých laser zmeral stromy, majú výšku odhadnutú podľa veľkosti pôdorysu.
- Tanier UFO je v mape OSM nakreslený asi 25 m vedľa. Preto má Most SNP vo `vlastne.py` tretiu časť, ktorá to miesto zakrýva. Bez nej hra na moste postaví valcovú budovu.
- Laná Mosta SNP sa držia výšky vozovky, akú má most v hre (`naMost()` v `src/kostoly.js`).
- Plynulé vynáranie v diaľke robia `vynaraj()` a `dohlad()` v `src/plochy.js`, používajú ich aj hrady.

Zdroje: © prispievatelia OpenStreetMap (ODbL), ÚGKK SR a GKÚ Bratislava, NLC (CC BY 4.0), Wikidata (CC0).
