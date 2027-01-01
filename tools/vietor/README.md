# Vietor a prúdenie vzduchu nad Slovenskom

Podklady pre lietanie v My Trains a pre My Planes. Let ich číta cez `src/vietor-let.js`.

## Čo je hotové
- `src/vzduch.js`, bez väzby na vlaky a Three.js:
  - `Vzduch`: `vzduch(lon, lat, nadZemou, zemNadMorom)` vráti `{ v, s, h, t }` = vietor na východ, na sever, zvislý prúd (m/s), turbulencia 0 až 1. Termika nie je zahrnutá, pripočíta sa zo `stupaky.js`.
  - `Predpoved`: načíta skutočný vietor zo servera, `profil(lon, lat)` sa vloží do `Vzduch.profil`. Bez predpovede stačí `juzny(8)`.
  - Pozor na smer: v `lietanie.js` je druhá zložka vetra na JUH, tu na SEVER, treba otočiť znamienko.
- `includes/vietor.php`, adresa `/wp-json/my-trains/v1/vietor`: raz za hodinu stiahne predpoveď SHMÚ pre celé Slovensko (dva súbory, spolu asi 320 kB), všetci hráči dostanú tú istú odpoveď (asi 20 kB po zbalení). Vietor 10 m nad zemou a na hladinách asi 650, 1 350 a 2 900 m n. m., k tomu CAPE pre termiku.
- `src/planes/pocasie-let.js`: zverejnené počasie z editora My Planes pre let, len keď `window.MYTN_HRA.id` je `planes`. Vietor a turbulenciu z neho berie `src/vietor-let.js`, prúdy a oblaky `src/stupaky.js`. Skúška: `node tools/skusky/planes-pocasie-let.mjs`.
- `teren.py`: vplyv kopcov na vietor, výstup `assets/vietor/` (celé Slovensko po 300 m 7,0 MB, okolie Choča po 60 m 0,9 MB, hráč sťahuje len okolie) a `data/vietor-zem.json`.
- `porovnanie.py`: porovnanie s veternou mapou, `skuska.mjs` a `skuska-server.php`: skúšky bez prehliadača a WordPressu.

## Čo je overené (1. 1. 2027)
- Čítanie súboru SHMÚ v PHP dáva pri vetre, teplote a výškach hladín rovnaké čísla ako knižnica ecCodes (27 polí, rozdiel 0).
- Pomer vetra na hrebeňoch a v dolinách sedí v priemere s veternou mapou: 50 m nad zemou má hrebeň (terén +0,15 až +0,30) na mape 1,32, vo výpočte 1,25, dolina (−0,30 až −0,15) 0,67 a 0,73. V jednotlivých bodoch je zhoda stredná (korelácia 0,58). Vzorec bol podľa tej istej mapy doladený, nie je to nezávislá skúška.
- Pri južnom vetre 8 m/s stúpa vzduch nad štartoviskom na Prednom Choči 2,2 m/s (100 m nad zemou).

## Neoverené a odhad
- Zvislé prúdy nie sú porovnané so žiadnym meraním. Odtrhnutie prúdu a víry v závetrí, trenie pri zemi a turbulencia sú odhad. Vlnové prúdenie za horami, inverzie a miestne vetry v dolinách výpočet nemá.
- Či sa hosting dostane na opendata.shmu.sk, sa ukáže až po vydaní. Keď nie, adresa vráti 503.
- Vzhľad v hre, telefón a FPS (jedno čítanie trvá v Node asi 8 µs).

## Zdroje a licencie
- **SHMÚ** (vybraný): ALADIN 4,5 km, hodinové kroky, beh každých 6 hodín, bez registrácie, CC BY 4.0 podľa README.txt na opendata.shmu.sk. Limit požiadaviek tam uvedený nie je. Pri použití v hre treba uviesť zdroj aj v Zdrojoch údajov v menu. Má aj minútové merania z 94 staníc (vietor, teplota, zrážky), každých 5 minút.
- **Global Wind Atlas 4** (dlhodobý priemer, 250 m): použitý len na porovnanie. Verzia 3 je CC BY 4.0, podmienky verzie 4 sa nepodarilo overiť, preto mapa nie je v hre ani v gite.
- **Open-Meteo** (hra ho má na počasie): zadarmo len nekomerčne, menej než 10 000 volaní denne na adresu. Vietor po výškach sme z neho nevyskúšali, z cloudu hlásil vyčerpaný denný limit.
- **DWD**: pôvodný priečinok s ICON-D2 už na serveri nie je, ďalej sme nehľadali.

## Ďalej
2. Uviesť SHMÚ v Zdrojoch údajov v menu.
