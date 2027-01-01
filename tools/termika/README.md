# Vlastnosti mapy pre počasie (assets/termika)

Podklad, z ktorého hra My Planes ráta počasie pri zemi: kde sa zem prehrieva, kde je voda a les, kde sa odtrhne stúpavý prúd a kde sa drží studený vzduch.
Editor počasia tieto vrstvy ukazuje a dovoľuje ich ručne opraviť.

    python3 tools/termika/vyrob.py                      # celé Slovensko, asi 5 minút, 117 dlaždíc, spolu asi 3 MB
    python3 tools/termika/vyrob.py 19.0,49.0,20.0,49.25 # len výrez (západ, juh, východ, sever)

Treba `numpy` a `Pillow`. Stiahnuté podklady ostávajú v `/tmp/termika-dlazdice` (druhý parameter), ďalší beh ich nesťahuje.

## Zdroje (voľné, bez registrácie)

- výšky: Mapterhorn (ten istý terén ako v hre), číta ich `tools/vietor/teren.py`
- povrch: OpenStreetMap cez vektorové dlaždice OpenFreeMap, priblíženie 11 (čítačka `mvt.py`, bez ďalších knižníc)

Uvedenie zdrojov je v `index.json` v poli `zdroj`.

## Tvar údajov

Delenie je rovnaké ako `assets/vietor`: dlaždica 0,5° × 0,25°, mriežka 160 × 120 bodov (asi 230 m). Súbor `i-j.bin` je gzip, vrstvy idú za sebou, každá 160 × 120 bajtov, riadky od severu na juh.

| vrstva | hodnota |
| --- | --- |
| `povrch` | číslo druhu z `POVRCHY` (0 voda, 1 les, 2 lúka, 3 pole, 4 zástavba, 5 skala, 6 mokraď, 7 sneh a ľad, 8 krovie) |
| `ohrev` | 0 až 200, 100 = lúka. Koľko sa povrch prehreje oproti lúke |
| `spust` | 0 až 255, ako ochotne sa tu odtrhne stúpavý prúd: hrana lesa a poľa, hrebeň, kopček, skala, okraj mesta |
| `dolina` | 0 až 255, hĺbka pod okolím do 2 km (255 = 400 m): studený vzduch, hmla, inverzia |

Hodnoty ohrevu druhov povrchu sú odhad podľa bežných príručiek pre bezmotorové lietanie, nie meranie.
Ktorý svah práve hreje slnko a ktorý je náveterný, sa v dlaždiciach neukladá: hra to ráta sama z terénu, polohy slnka a vetra (`src/stupaky.js`, `src/vzduch.js`).

V hre ich číta `src/planes/mapa-vlastnosti.js` (`Vlastnosti.bod(lon, lat)`), ručné opravy z editora sú objekty `{ t: 'uprava', p, r, vr, h }` (vr: 0 ohrev, 1 spúšťač, 2 povrch).
Zoznam druhov povrchu musí sedieť na troch miestach: `vyrob.py`, `index.json` a `mapa-vlastnosti.js` (stráži skúška `tools/skusky/planes-pocasie-mapa-vlastnosti.mjs`).
