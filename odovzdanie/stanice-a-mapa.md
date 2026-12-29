# Odovzdanie: stanice a mapa

Stav k 28. 12. 2026. Posledná verzia z tejto časti je 0.491.0, v gite je už 0.496.0 od iného vlákna. Všeobecné pravidlá sú v `CLAUDE.md`, plán v My Notes v poznámke `plan-my-trains`. Tu je len to, čo inde nie je.

Pri každom bode je napísané, či ide o požiadavku majiteľa, alebo len o moje rozhodnutie či odhad. „Zmerané 28. 12.“ znamená meranie vo verzii 0.496.0 pri písaní tohto súboru.

## 1. Čo je hotové
- **Stanice:** okolie staníc v `data/stanice/` (806 súborov), okolie všetkých 907 staníc a zastávok prešlo kontrolou objektov (0.360.0).
- **Okolie tratí na celom Slovensku:** druhy, výšky a farby budov, ploty, polia so skutočnými hranicami, priemyselné stavby.
- **Mosty a podjazdy na celej sieti:** cestné mosty plynulo nadväzujú na cestu (0.398.0, 0.423.0), 269 podjazdov, ktoré mapa vedie ako tunel (0.429.0). Trolejový drôt nejde cez cestné mosty (0.417.0).
- **Farby domov podľa skutočnosti (0.434.0 až 0.491.0):** prezreté je celé Slovensko do 60 m od trate.
  - Do 60 m je v hre 21 103 domov, skutočnú farbu má 10 277. Do 30 m je to 1 874 zo 4 330.
  - Ostatných 10 826 má farbu **odhadnutú** podľa overených susedov. 5 069 je na záberoch zakrytých alebo nejasných, 4 351 nemá pri sebe ulicu na pohľad, 349 zakrývajú bližšie domy, zvyšok sa nepodarilo priradiť k domu v mape.
  - Z ulice sa už viac zistiť nedá. Pomohli by len vlastné fotky alebo video z vlaku.
- **Hotové úseky** v Map editore sú tmavomodré (`src/hotove.json`, 74 úsekov).

## 2. Čo je rozrobené
Nič. Žiadna zmena nečaká na zlúčenie ani na nahratie a nevznikla žiadna vlastná vetva.

V pracovnom prostredí ostali len lokálne zvyšky, ktoré netreba: dva odložené balíky zmien (ich obsah už v hlavnej vetve je, overené) a staré vetvy `okolie-trate` a `orto`. `okolie-trate` je prvá verzia okolia tratí z 26. 12., ktorú nahradili neskoršie vydania.

## 3. Čo má nasledovať
Nič z toho nie je začaté. Poradie je môj návrh, majiteľ ho neurčil.

### Most SNP v Bratislave
Pylón, laná a tanier UFO sú hotové z iného vlákna (0.479.0, `src/kostoly.js`, `tools/kostoly/`). Vozovka a piliere ostali na mapu a **nie sú opravené**.
- **Vozovka je nízko.** Podľa laserového skenovania má byť 151 až 152 m n. m. Zadanie hovorí zdvihnúť ju asi o 9 m. Zmerané 28. 12.: v hre je v osi mosta (48.1372 až 48.1400) 144,0 až 144,7 m n. m., teda chýba asi 6 až 8 m. Rozhodujúca je cieľová výška, nie rozdiel.
- **Piliere v Dunaji nemajú byť.** V hre ho tvorí niekoľko súbežných častí, najdlhšie dve majú 630 a 612 m. Kód dáva pri moste nad 150 m pilier asi každých 34 m a vynecháva ich len pri koľajach a cestách. Vodu nekontroluje, hoci to komentár pri tom tvrdí.
- **Kde:** `src/mosty.js`, výška v `profil(M)`, piliere pri komentári „piliere: mimo koľají, ciest a vody“. Nastavenie výšky pre jeden konkrétny most som tam nenašiel, treba ho doplniť.
- **Pozor:** vynechanie pilierov nad vodou by zmenilo všetky mosty cez rieky. Bezpečnejšie je to nastaviť len pre Most SNP. Laná sa výške vozovky prispôsobia samy (`naMost()`), po zmene skontrolovať aj nájazdy na oboch brehoch a cesty pod mostom.

### Kontrola mapy
**29. 12. 2026: opravené, v `assets/kontrola.json` ostalo 9 miest.** Dvojité budovy (aj z dvoch štvorcov) sa nekreslia, stožiare a stĺpy brán sa po načítaní mapy presunú von z domov, koľaj vchádza do haly bránou a cesta popod dom prejazdom (`src/brany.js`). Zostáva: Nováky 48.71798, Podbiel a Spišská Belá (prístavby, vyzerajú správne), Polomka a Tlmače 48.29224 (koľaj zachádza pár metrov do haly), Svrčinovec a Žilina (návestidlo na kraji cesty), Petržalka 48.12134 (návestidlo pod strechou stanice), Lisková (auto v dome, patrí k autám). Ďalej je pôvodný stav z 28. 12.

Stránka v administrácii ukazuje 44 miest a žiadne nie je odškrtnuté. Zoznam je z verzie 0.360.0. Zmerané 28. 12. na všetkých 44 miestach: **38 chýb trvá, 6 sa už nenašlo**. Zoznam `assets/kontrola.json` som neprepisoval.

Už sa nenašli: Bratislava hlavná stanica 48.15547, 17.11087 (budovy cez seba), Zvolenská Slatina 48.55956, 19.25801 (budovy cez seba), Šaštín-Stráže 48.63754, 17.13874 (budovy cez seba), Piešťany 48.59563, 17.81457 (stožiar v budove), Prešov 48.98226, 21.2497 (stožiar v budove), Zvolen nákladná stanica 48.57305, 19.14077 (stožiar v budove). Pred odškrtnutím sa na ne pozrieť v editore.

Trvajú:

| Druh | Miesto | Súradnice | Podrobnosti |
|---|---|---|---|
| Budovy cez seba | Bratislava-Petržalka | 48.1179, 17.10152 | dom, 703 m², prekrytie 100 % |
| Budovy cez seba | Bratislava-Petržalka | 48.12204, 17.09684 | dom, 667 m², prekrytie 100 % |
| Budovy cez seba | Bratislava-Železná studienka | 48.17126, 17.0709 | dom, 2851 m², prekrytie 100 % |
| Budovy cez seba | Humenné mesto | 48.93723, 21.90751 | dom, 1131 m², prekrytie 91 % |
| Budovy cez seba | Humenné mesto | 48.93732, 21.90737 | dom, 1280 m², prekrytie 87 % |
| Budovy cez seba | Nováky | 48.71798, 18.53943 | dom, 293 m², prekrytie 72 % |
| Budovy cez seba | Podbiel | 49.30689, 19.47765 | dom, 23 m², prekrytie 38 % |
| Budovy cez seba | Spišská Belá | 49.18956, 20.45608 | dom, 9 m², prekrytie 33 % |
| Budovy cez seba | Zemianske Kostoľany | 48.68627, 18.52538 | dom, 585 m², prekrytie 100 % |
| Budovy cez seba | Čierna nad Tisou | 48.42146, 22.08823 | dom, 333 m², prekrytie 84 % |
| Budovy cez seba | Čierna nad Tisou | 48.42151, 22.08742 | dom, 377 m², prekrytie 72 % |
| Dom na koľaji | Levoča | 49.01703, 20.58853 | plocha 205 m², 3,5 m |
| Dom na koľaji | Malé Straciny | 48.20303, 19.40415 | plocha 120 m², 4,5 m |
| Dom na koľaji | Nováky | 48.70387, 18.5352 | plocha 5135 m², 153,0 m |
| Dom na koľaji | Podbrezová | 48.81203, 19.53031 | plocha 3495 m², 8,0 m |
| Dom na koľaji | Polomka | 48.84776, 19.86068 | plocha 188 m², 3,1 m |
| Dom na koľaji | Tisovec | 48.69156, 19.93516 | plocha 962 m², 27,2 m |
| Dom na koľaji | Tlmače | 48.29008, 18.54557 | plocha 24189 m², 306,0 m |
| Dom na koľaji | Tlmače | 48.29224, 18.54419 | plocha 3050 m², 7,9 m |
| Dom na koľaji | Vlachovo | 48.79172, 20.35846 | plocha 6700 m², 379,0 m |
| Dom na koľaji | Vlachovo | 48.79213, 20.36091 | plocha 4534 m², 14,7 m |
| Dom na koľaji | Zemianske Kostoľany | 48.69861, 18.49835 | plocha 726 m², 46,3 m |
| Stožiar v budove | Dvory nad Žitavou | 47.96992, 18.24685 | dom, 0,6 m |
| Stožiar v budove | Pezinok | 48.28282, 17.2707 | dom, 0,7 m |
| Stožiar v budove | Trenčianske Bohuslavice | 48.80188, 17.87438 | dom, 0,5 m |
| Stožiar v budove | Trenčín | 48.89655, 18.05027 | dom, 0,7 m |
| Stožiar v budove | Východná | 49.05087, 19.91752 | dom, 0,6 m |
| Dom na ceste | Bratislava predmestie | 48.18292, 17.12702 | plocha 1664 m², 32,0 m |
| Dom na ceste | Poprad-Spišská Sobota | 49.05745, 20.31018 | plocha 44 m², 5,9 m |
| Dom na ceste | Senec | 48.21197, 17.39383 | plocha 304 m², 19,9 m |
| Dom na ceste | Tekovské Lužany | 48.09616, 18.56364 | plocha 77 m², 5,9 m |
| Dom na ceste | Topoľčany | 48.56029, 18.16978 | plocha 109 m², 4,5 m |
| Dom na ceste | Šahy | 48.0582, 18.96474 | plocha 570 m², 24,5 m |
| Návestidlo na ceste | Svrčinovec | 49.48458, 18.79824 | miestna cesta, 0,7 m |
| Návestidlo na ceste | Žilina osobná stanica | 49.22653, 18.7504 | obslužná cesta, 0,7 m |
| Zaparkované auto v budove | Lisková zastávka | 49.08779, 19.35379 | dom, 1,4 m |
| Lampa v budove | Hačava skálie | 48.61268, 19.95968 | Kameňolom Hačava, 5,7 m |
| Návestidlo v budove | Bratislava-Petržalka | 48.12134, 17.09891 | Bratislava-Petržalka, 0,6 m |

Rozdiel medzi skutočnou chybou a chybou mapy som neposudzoval. Veľké plochy na koľaji (Tlmače, Vlachovo, Nováky) môžu byť haly, do ktorých koľaj naozaj vedie, tie sa nemajú mazať.

Nová kontrola: `R=150 python3 tools/kontrola.py vystup.json šírka,dĺžka …` (asi 10 s na miesto), pravidlá sú v `tools/kontrola.js`, zoznam pre administráciu robí `tools/kontrola-vyber.py`.

### Z plánu `plan-my-trains` pre mapu ostáva
- Domy a haly podľa fotografií: Liptovská Teplá smerom na Mikuláš (priemyselná časť), potom ďalšie úseky.
- Map editor, neodškrtnuté E2 (objekty a príroda), E3 (presné modely staníc), E4 (stožiare, návestidlá, značky, priecestia, kontrola chýb), E5, E6 (úprava koľají, viac editorov naraz). Časť z toho už v editore môže byť, pred prácou overiť. Skúšobnú jazdu z editora (súčasť E5) **majiteľ nechce**.
- M9c: po ročnej aktualizácii mapových údajov obnoviť aj okolie tratí, polia a lesy.
- M10 Česko: majiteľ rozhodol, že neskôr. Pred ním treba prídavný disk.
- Tatranská 425.95: hra nemá úzkorozchodné koľaje. Je spoločná s depom.

### Drobnosti mimo plánu
- strmá rampa v Skalitom, 49.48555, 18.78803
- niekoľko obslužných ciest pri mostoch v Bratislave
- zmerať, koľko FPS berie vrstva priemyselných stavieb (`src/priemysel.js`)

## 4. Kde čo je
| Súbor | Obsah |
|---|---|
| `src/mosty.js`, `src/podjazdy.js`, `assets/podjazdy.json` | cestné mosty, podjazdy (`tools/podjazdy.py`, `tools/krizenia.py`) |
| `src/trolej.js`, `src/drot.js` | stožiare, brány, drôty |
| `src/okraj.js`, `assets/okraj/` | budovy, ploty a stromy v páse pri trati (`tools/okraj.py`) |
| `tools/fasady.json`, `fasady.py`, `odhad-farieb.py` | overené farby domov, ich zápis a odhad zvyšku |
| `tools/pomocne/` | celý postup farieb, kontroly siete a mostov, vydanie (návod v `README.md`) |
| `src/priemysel.js`, `assets/priemysel.json` | komíny, nádrže, žeriavy, dopravníky (`tools/priemysel.py`) |
| `src/parcely.js`, `src/polia.js`, `src/travertin.js` | polia, Bešeňovské travertíny |
| `src/okolie.js`, `src/modely/stanice/`, `data/stanice/` | stanice a ich okolie (`tools/stanica.py`) |
| `src/hotove.json`, `tools/hotove.py` | hotové úseky v editore |
| `src/land.js` | krajina okolo trate, upravujú ho viaceré vlákna |
| `tools/mapy/` | vlastné mapové údaje podľa krajín |

## 5. Na čo si dať pozor
- **Farby:** meniť `tools/fasady.json`, nie súbory v `assets/okraj/`. Potom `fasady.py`, `odhad-farieb.py` a zvýšiť `VER` v `src/okraj.js`, inak prehliadač použije staré údaje. Všetko robí `tools/pomocne/fasady/vydaj.sh`.
- **Mosty:** každá zmena v `profil(M)` sa prejaví na celej sieti. Porovnať pred zmenou a po nej na viacerých miestach (`tools/pomocne/siet.py`, `mosty*.js`), hlavne Prešov 48.98847, 21.24744 a Prístavný most v Bratislave 48.13219, 17.13641.
- **Výšky v hre** sú relatívne: nadmorská výška = výška v hre + `raw.h0`, a `h0` závisí od miesta, kde sa mapa otvorila.
- `tools/pomocne/kontrola.sh` potrebuje výrezy OSM v `/tmp/osm`. Bez nich stanicu vypíše ako „bez dat“, nie ako chybu.
- **Nevyskúšané:** `tools/pomocne/fasady/obnov.sh` od začiatku v čistom prostredí a `pohlad.js` (napísaný nanovo podľa postupu).
- `tools/pomocne/vydaj.sh` a `tools/vydaj.sh` sú dva rôzne skripty. Prvý robí aj kontrolu staníc a prevzatie do hedlajner-my, druhý len vydanie v tomto repozitári.

## 6. Požiadavky majiteľa, ktoré inde zapísané nie sú
**Ako má vyzerať okolie trate**
- Čo najskutočnejšie celé budovy blízko trate, nielen strechy. Výšky budov sa už raz pokazili, po zmene ich skontrolovať.
- Stromy len tam, kde naozaj sú: nie v areáloch, na poliach, na kúpalisku ani v budovách.
- Polia majú skutočné hranice, bez vymyslených svetlých kruhov.
- Bešeňovské travertíny sú hladký kopec bez vyčnievajúcich stĺpov.
- Mosty musia súvisle nadväzovať na cestu: rovnaká farba, čiary na seba, bez zlomu.
- Elektrické vedenia nerobiť a neukladať medzi objekty, neskôr sa majú tvoriť z mapy počas jazdy. Troleje a ich stožiare nikdy neodstrániť.
- Pod mostami nedávať stožiare. Ploty idú popri koľaji, nie cez ňu.
- Hotový úsek označiť v editore tmavomodrou.

**Spolupráca**
- Každé vlákno sa drží svojej časti. Stromy, kostoly, hrady a vodojemy, vozidlá, ľudia so zvieratami, FPS a online boli v iných vláknach.
- `src/land.js` majiteľ 28. 12. požiadal nemeniť, lebo na ňom robilo iné vlákno. Pred zmenou sa dohodnúť.
- Pri dlhej práci nečakať na schválenie a vydávať po častiach. Pokyn „sprav celé Slovensko a nič sa nepýtaj“ platil pre farby domov, tie sú hotové.
- Hovoriť jasne, čo je overené a čo odhad.

**Moje pravidlá pri farbách (nie požiadavka majiteľa)**
- Zábery z ulice sa len prezerajú, nesťahujú a neukladajú sa. Do gitu ide iba číslo domu v mape, súradnice a farba.
- Domy rozmazané na žiadosť vlastníka sa vynechávajú. Logá, reklamy, čísla domov a mená sa neprenášajú.
- Overenie proti robotom rieši majiteľ, skript ho neobchádza.
