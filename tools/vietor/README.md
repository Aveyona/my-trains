# Vietor a prúdenie vzduchu nad Slovenskom (rozpracované, pozastavené 1. 1. 2027 v noci)

V hre zatiaľ nie je nič zapojené. Prácu pozastavil majiteľ, prednosť má Choč.

## Hotové
- `teren.py`: z výšok (Mapterhorn, ako terén v hre) vypočíta vplyv kopcov na vietor, 13 s. Výstup `assets/vietor/`: celé Slovensko po 300 m (117 dlaždíc, 7,0 MB), okolie Choča 19,2–19,6 / 49,05–49,25 po 60 m (16 dlaždíc, 0,9 MB). Päť hladín 50 až 2 500 m nad zemou, platí pre každý smer a silu vetra.
- `src/vzduch.js`: `vzduch(lon, lat, nadZemou, zemNadMorom)` vráti `{ v, s, h, t }` = vietor na východ, na sever, zvislý prúd (m/s) a turbulencia 0 až 1. Termiku nerieši.
- `skuska.mjs`: prvé spustenie malo jednu chybu z piatich overení modulu: stúpanie nad štartoviskom vyšlo 0,51 m/s, čakalo sa viac než 1. Skúška však mala zlú polohu štartoviska (19,3445 / 49,1366). Poloha je opravená na 19,32953 / 49,11789 podľa `src/choc-udaje.js`, po oprave skúška NEBOLA spustená.

## Neoverené
- Prúdenie je zjednodušené (lineárna teória), závetrie, trenie pri zemi a orezania sú odhad. S meraniami ani s veternou mapou neporovnané.
- Údaje o vetre zatiaľ nie sú stiahnuté žiadne.

## Zdroje vetra (podľa ich stránok a vyhľadávania, nič z nich ešte nestiahnuté)
- Open-Meteo, hra ho už používa (`includes/pocasie.php`, iba vietor v 10 m, mriežka asi 15 × 11 km, 30 min): CC BY 4.0, zadarmo na nekomerčné použitie bez reklám a predplatného, menej než 10 000 volaní denne, 5 000 za hodinu, 600 za minútu. Viac než 10 veličín sa ráta ako viac volaní. Má vietor v 10, 80, 120, 180 m a na tlakových hladinách aj s ich výškou nad morom. ICON-D2 2,1 km uvádza Nemecko, Švajčiarsko a Rakúsko, či pokrýva celé Slovensko, treba overiť. ČHMÚ ALADIN 2,3 km pre strednú Európu má 17 tlakových hladín, pokrytie Slovenska treba overiť.
- Global Wind Atlas (veterná mapa, 250 m, výšky 10 až 200 m): verzia 3 je CC BY 4.0, treba uviesť zdroj. Podmienky verzie 4 neoverené.
- SHMÚ opendata.shmu.sk: ALADIN 4,5 km a minútové merania staníc. Presnú licenciu treba nájsť na portáli.
- DWD opendata.dwd.de: ICON-D2 v GRIB2, licencia neoverená.

## Kde pokračovať
1. Spustiť `node tools/vietor/skuska.mjs` s opravenou polohou.
2. Majiteľ povolil v prostredí api.open-meteo.com, globalwindatlas.info, opendata.dwd.de a opendata.shmu.sk: stiahnuť veternú mapu a jednu predpoveď po výškach, overiť pokrytie a licencie.
3. Porovnať výpočet s veternou mapou a doladiť odhady.
4. Napísať `includes/vietor.php` (predpoveď po výškach, uložená na serveri, vlastný denný strop, spolu s počasím pod 10 000) a načítanie dlaždíc zapojiť do letu.
