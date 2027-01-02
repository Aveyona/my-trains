# Odovzdanie: zvuky, hudba a surround

Stav k 29. 12. 2026. Posledná verzia z tejto časti je 0.489.0, na webe aj v gite je už 0.507.0 od iných vlákien. Všeobecné pravidlá sú v `CLAUDE.md`, plán v My Notes v poznámke `plan-my-trains`. Tu je len to, čo inde nie je.

Pri bodoch je napísané, či ide o požiadavku majiteľa, alebo len o moje rozhodnutie či odhad.

## 1. Čo je hotové
- **Rušne:** každý rad má vlastné čísla pre motor, prevody, ventilátory, kompresor a húkačku. V kabíne sa tlmia výšky, v tuneli a pri stenách je ozvena.
- **Trať a vlak:** styky, výhybky, mosty, oblúky, spriahadlá, brzdy, vozne podľa typu, míňanie vlakov.
- **Okolie:** autá, sirény, priecestia, zvieratá, počasie, ľudia, kroky, stierače (aj škrípanie na suchom skle), kostolné zvony, hala, ročné obdobia, posun, poruchy.
- **Stanice:** znelky pred hlásením (ľudové nápevy podľa zbierok z 19. storočia, inak vlastné motívy), malé zastávky majú gong.
- **Hudba v hlavnom menu:** 0.401.0, od začiatku načítania 0.405.0, bez výzvy na kliknutie 0.409.0.
- **Klikanie tlačidiel v celej hre:** 0.405.0, zvuk drevenej marimby 0.407.0. Majiteľ ho schválil („teraz je zvuk dobrý“).
- **Inštalácia ako aplikácia:** posledná položka hlavného menu, 0.410.0.
- **Tichší dážď** 0.411.0 (majiteľ: „už je to dobré“), **tichšie páky Ťah a Brzda** 0.415.0.
- **Surround a vyrovnané hlasitosti:** 0.489.0. Výber Surround (predvolený), Stereo, Slúchadlá a skúška reproduktorov.

## 2. Čo je rozrobené
Nič. Žiadna zmena nečaká na zlúčenie ani na nahratie, žiadna vlastná vetva neostala.

## 3. Čo má nasledovať
Nič z toho nie je začaté.

**Otvorené v `plan-my-trains`:**
- **Zvuky 3, telefón:** samostatné vyváženie pre malý reproduktor. Zvuk na telefóne sa zatiaľ neskúšal vôbec. Predpoklad: hĺbky rušňa zaniknú a syčanie bude ostré.
- **Zvuky 4, hudba v menu:** dve skladby sa striedajú s plynulým prechodom (29. 12. 2026). Ďalšia sa pridá do zoznamu na konci `src/hudba.js` a do `includes/page.php`; `pred` a `stlm` treba nastaviť podľa konca predošlej skladby, aby pri prechode nevznikla diera. Skúška: `tools/skusky/hudba.cjs`. Na iPhone neskúšané, tam druhá skladba môže začať bez prelínania.
- **Doladiť zvuky, znelky a zvuky okolia podľa Roba** (tri body): čaká sa na jeho pripomienky z hrania, nie je čo robiť vopred.

**Čaká na posúdenie majiteľom, spätnú väzbu zatiaľ nedal:**
- Surround na jeho zostave: či hrajú zadné reproduktory a či nie sú vymenené strany.
- Hlasitosti po 0.489.0 a páky po 0.415.0.

**Motory 730, 753, 850 a 813.1 (skontrolované 29. 12. 2026):**
- `valce` v `hlasy.js` je počet zážihov na jednu otáčku. Štvortaktný motor ich má polovicu z počtu valcov, dvojtaktný (781) toľko, koľko má valcov.
- 850 malo 12, správne je 6: K 12 V 170 DR je štvortaktný dvanásťvalec, voľnobeh 650, najviac 1 400 otáčok (atlaslokomotiv.net, kpzs.logout.cz).
- 813.1 malo 6, správne je 3: TEDOM TD310 R6H (railwaygazette.com). Že ide o ležatý radový šesťvalec, je odvodené z označenia motora.
- 730 (K 6 S 230 DR, 510 až 1 150 otáčok) a 753 (Caterpillar 3512 B) boli správne. 730 a 731 majú rovnaký motor, preto rovnaké čísla.
- Húkačky, turbodúchadlá, kompresory a dunenie týchto radov sú stále odhad.
- 810, 811 a 813 mali 6, správne je 3: štvortaktné šesťvalce LIAZ ML 634 (atlaslokomotiv.net), LIAZ (kutiluv-zapisnik.cz; označenie typu sa v zdrojoch líši) a MAN D 2876.
- MUV 69 mal 4, správne je 3: Tatra T-912-3 je štvortaktný šesťvalec (valka.cz).
- Podľa zdrojov sedia: 710, 720, 721, 731, 735, 736, 742, 749, 751, 752, 754, 757, 770, 771, 781 a 840. Pri 735 zdroj neuvádza počet taktov.
- 750, 756 a 812 zdroj priamo overený nemajú, čísla zodpovedajú príbuzným radom 754, 757 a 813.
- Neoverené sú 861 a 861.1: zdroje uvádzajú len MAN 588 kW, počet valcov nie. Ostáva 6 (dvanásťvalec).

**Motory 754, 750, 757 a 753 podľa videí (30. 12. 2026):**
- 754 z kabíny pod výkonom ide na 977 otáčok, zážihy majú 98 Hz, čo potvrdzuje `valce` 6. Zložky po polovici otáčky sú namerané z 32 úsekov videa „ZSSK Class 754, railway line 170, 180“ (14. až 42. sekunda) a uložené ako `K12V230` v `hlasy.js`. 750 má rovnaký motor, preto rovnaké zložky.
- `sum` v `hlasy.js` je ustálený šum sania, výfuku a chladenia okolo 1 500 Hz, ktorý hre chýbal. Pískanie turbodúchadla je tichšie, vo videách ho nepočuť.
- 757 je len podľa pomeru pásiem pri prejazde okolo kamery („ZSSK Class 757“), otáčky sa určiť nedali. 753 má rovnaký typ motora. Voľnobeh nie je porovnaný ani pri jednom.
- Porovnanie: `tools/skusky/motor-porovnaj.cjs`.

**Motory 721, 751, 813, 840 a 861 podľa videí (30. 12. 2026):**
- Rovnaký zdroj (Wikimedia Commons, Karel Furiš): „ZSSK Class 721“ (6. až 20. s, 633 až 650 ot/min), „ČD Class 751“ (3. až 6. s, 430), „ZSSK Class 813“ (7. až 19. s, 1 270 až 1 500), „ZSSK Class 840“ (10. až 16. s, 1 683 a 1 739), „ZSSK Class 861“ (7,5. až 15. s, 1 384 a 891).
- Otáčky sú určené z mriežky násobkov pol otáčky (nie z prístroja). Pri 840 vyšlo 6 zážihov na otáčku, pri 721 a 751 sedí radový šesťvalec. 861 má silné zložky na 3., 9. a 18. násobku otáčky, čo zodpovedá nerovnomerným zážihom vidlicového motora, počet valcov tým nie je dokázaný.
- Tabuľky zložiek sú v `hlasy.js` (`K6S310`, `K6S310_751`, `M813`, `M840`, `M861`). `sila` vyrovnáva hlasitosť na pôvodnú (rozdiel najviac 1 LU).
- Odhad, že znejú rovnako: 749 a 752 ako 751; 720, 770 a 771 ako 721; 811, 812 a 813.1 ako 813; 861.1 ako 861. Z videa 811 sa otáčky určiť nedali. Vo videu „ZSSK Class 810“ je od 12. sekundy historický červený vozeň, 810 je len v prvých ôsmich sekundách, preto sa nemenila.
- V 721 a 751 sú merané nízke otáčky, plný výkon je z nich dopočítaný. Pod nahrávkami je aj hluk kolies a stanice.
- Meranie: `tools/skusky/motor-rady.py` (sila násobkov pri zadaných otáčkach), `motor-tabulka.py` (tabuľka do `hlasy.js`).

**Koľaje bez klopania (30. 12. 2026, majiteľ schválil):**
- `snd.styk()` a `zvarena()` v `src/sound.js`: hlavné trate od 60 km/h a vedľajšie od 80 km/h sú zvarené, neklope tam nič okrem izolovaného styku raz za 700 až 1 600 m. Ostatné trate a staničné koľaje majú koľajnice po 25 m a znejú ako doteraz. Výhybky sa nemenili.
- Hranice rýchlosti sú odhad, mapa druh koľaje nemá a zoznam zvarených tratí ŽSR sa nenašiel. Podklad: vo videu z kabíny 754 (trate 170 a 180) sa pravidelné klopanie nedá namerať.
- Ukážky: `tools/skusky/kolaje-zvuk.cjs`.

**Mosty a tunel (30. 12. 2026, majiteľ schválil):**
- Vzor je video z kabíny 754: oceľový most bez štrku (138. až 141. s) pridá 6 až 10 dB medzi 400 a 1 600 Hz, priehradový so štrkovým lôžkom (170. až 172. s) len 5 až 6 dB pod 63 Hz. Tunel (110. až 116. s a 56. až 66. s) sa z nahrávky meria nepresne, lebo sa zároveň mení ťah motora.
- `Ruch.most()` určí druh a silu (`snd.most`), hrá ho `sound.js` (`mos*`, `tul`, `tuh`, čísla v `MOST`), `tlak()` je tlaková vlna pri vjazde a výjazde.
- Ktorý most je oceľový, je odhad: od 12 m, trať pod 120 km/h, každý druhý. V mape je takých 424 z 1 147 mostov od 12 m. Model mosta v hre je pre všetky rovnaký. Tlaková vlna v tuneli je tiež odhad.
- Skúška: `tools/skusky/mosty-zvuk.cjs priečinok [km/h]`.

**Brzdy (30. 12. 2026, majiteľ schválil):**
- `src/brzdy-zvuk.js` (volá ho `Ruch.krok`): odbrzdenie ide vlakom od rušňa dozadu 180 m/s, každý vozeň vypustí vzduch raz a zo svojho miesta, najviac 14 vozidiel. V kabíne počuť len rušeň.
- Staré brzdy (klátiky) klepnú, dlho syčia a pred zastavením pískajú, kotúčové syknú krátko a takmer nepískajú. Nákladné vozne syčia najdlhšie. Ktorý vozeň má kotúče, je odhad podľa klimatizácie (`kotuce()` vo `vozne.js`), pri rušňoch podľa `novaBdelost()`.
- Pískanie má podľa nahrávok freesound.org 322886 (Vlatko Blažek, Chorvátsko) a 199535 (mlekoman) hlavný tón okolo 4 670 až 4 800 Hz a silnie až do zastavenia (`PISK` v `sound.js`). Syknutie je podľa 231711 (Schiphol). Slovenská nahrávka brzdenia sa nenašla. Pri štvrtine zastavení je pískanie takmer nepočuteľné, aby neobťažovalo (rozhodnutie vlákna).
- Skúška: `tools/skusky/brzdy-zvuk.cjs`.

**Húkačky a vysielačka (30. 12. 2026):**
- `src/hukacka.js`: hlboký tón, vysoký tón a píšťala, každé zvlášť. `snd.horn(1, druh)`: n, v, nv alebo p; bez druhu znie hlboký tón a pri druhom stlačení do 0,4 s vysoký. Iní hráči zatiaľ počujú len hlboký.
- Staré rušne sú podľa slovenských nahrávok na Wikimedia Commons (Karel Furiš, CC BY-SA 3.0): „ZSSK Class 754, railway line 170, 180“ z kabíny, húkanie v 95., 111. a 189. sekunde, hlboký tón 445 Hz; „ZSSK Class 363“ v 3. sekunde, vysoký tón asi 690 Hz. V kategórii „Videos of trains in Slovakia“ je skoro každý rad z hry, hodia sa aj na motory. Server často vracia chybu 429, sťahovať po jednom a s kontaktom v hlavičke (majiteľ dovolil adresu hry).
- Nové vozidlá a motorové vozne: 370 a 660 Hz podľa EN 15153-2 (pásma 320–430 a 590–760 Hz) a katalógu Zöllner, farba podľa freesound.org 157912 (CC0) a 543432 (CC BY 4.0).
- Oddelený nízky tón, vysoký tón a píšťala: návod k 742.71 (zofsmost.mzf.cz), nízky tón pedálom.
- Odhad: výška píšťaly a že ostatné staré rady majú húkačku ako 754 a 363. Nahrávky v hre ani v gite nie sú.
- `src/radio-zvuk.js`: kliknutie, šum počas hovoru, dozvuk a zafarbenie hlasu. Hlas, ktorý číta prehliadač, sa zafarbiť nedá.
- Nahrávky z rozhlasu idú vo vysielačke cez `rz.vstup()`. Kliknutia a šum napája `src/vysielacka.js`.

## 4. Kde čo je
| Súbor | Obsah |
|---|---|
| `src/sound.js` | jadro: skupiny hlasitosti `ZVUKY`, zvuky rušňa, `click`, `hit`, `puff`, `beep`, `stupen` (páky), `vystupy` (4, 6 a 8 kanálov), `skuskaRep` |
| `src/priestor.js` | `smerovac` (smer zvuku), `okolo` (zvuk všade okolo), `doOzveny`, `styri`, ozveny a šum |
| `src/hlasy.js` | čísla zvuku pre každý rad |
| `src/ruch.js` | svet okolo vlaku: mosty, odrazy, príroda, počasie, húkačky ostatných vlakov |
| `src/blizko.js`, `src/zvony.js` | kroky, zásahy, stierače, zvony |
| `src/technika.js` | posun, spájanie, štart, zberač, hlavný vypínač, autá a závory, poruchy, vykoľajenie |
| `src/vozne.js`, `src/miesta.js` | vozne podľa typu; stanice, haly a ročné obdobia |
| `src/znelky.js`, `src/rozhlas.js` | znelky; hlásenia z nahrávok v `assets/hlasy` (rozhlas robilo iné vlákno) |
| `src/klik.js` | klikanie tlačidiel; ďalšie hotové podoby (`sklo`, `bublinka`, `zamat`) sa zapnú zmenou `PODOBA` |
| `src/hudba.js` | hudba v menu, zostavuje sa zvlášť do `assets/hudba.js` a stránka ju načíta pred hrou |
| `src/instalacia.js` | inštalácia; ponuku prehliadača zachytáva `includes/page.php` |
| `src/menu.js`, `src/main.js` | nastavenia zvuku a ich obsluha (`vystup`, `vystText`, `zvRezim`) |

Meracie skripty s návodom sú v hedlajner-my v `tools/my-trains-zvuk/`. Hlasitosť počítajú bez prehliadača: `mx.sh` meria situácie, `ud.sh` všetky krátke zvuky, `KAN=4 VYS=2` jednotlivé kanály, `sur.py` nastavenia.

## 5. Na čo si dať pozor
- **Nový zvuk so smerom** pripájať cez `P.smerovac(c, skupina, snd.sluch)` a `daj(vpravo, vpredu)`, nie cez `createStereoPanner`. Inak hrá len vpredu.
- **Nový zvuk bez smeru** (šum, dážď) pripájať do `snd.o.jazda`, `lok`, `okolie` alebo `priroda`, nie do `snd.g`. Inak ho zadné reproduktory nehrajú.
- **Do ozveny** vždy cez `P.doOzveny`. Prehliadač ju počíta len v stereu a zvuk by bol o polovicu slabší.
- **Dlhší výpočet zvuku nesmie prísť za jazdy**, zastaví obraz. Hotové vzorky sa pripravujú vopred v `src/zvuky-vopred.js` (načítanie a menu), nové treba pridať do jeho zoznamu.
- **Tlačidlo bdelosti:** `snd.bdelost(1)` spustí prerušovaný tón, `snd.bdelost(0)` ho vypne, dá sa volať aj v každej snímke. Pri konci jazdy, nehode a návrate do menu treba zavolať `bdelost(0)`. Druhý údaj vynúti typ (0 bzučiak, 1 novší tón), inak rozhoduje `novaBdelost` v `hlasy.js`. Výšky tónov aj rozdelenie radov sú odhad. Hrá v skupine „Ostatné upozornenia“.
- **Zvuk sa môže postaviť nanovo** (zmena výstupu alebo zvukového zariadenia). Uložené uzly treba porovnať s aktuálnym `snd.c`.
- **Surround sa zapne len pri 4 a viac kanáloch**, inak hrá stereo. Úsporná kvalita zvuku hrá vždy stereo. Pri 4 kanáloch hra basový reproduktor neovláda, to robí zostava.
- **Hudba bez kliknutia:** prehliadač ju môže zablokovať a hra to obísť nevie. Začne pri prvom stlačení myši alebo klávesy. Trvalo pomôže povoliť stránke zvuk v prehliadači. Pri nainštalovanej aplikácii by mala hrať sama, neskúšané.
- **Hudba a klikanie** majú vlastný zvukový kontext, lebo zvuky hry sa v menu zastavujú. Hrajú len vpredu.
- **Zvuky ostatných hráčov a vlakov** (húkačka, zberač) prenáša server premávky v poliach `hk` a `zv`. Pri jeho zmene ich treba zachovať.
- **Skúšky v prehliadači bez okna** bežia asi na jednu snímku za sekundu, časovanie sa z nich nedá posudzovať. Playwright `evaluate` sa počíta ako kliknutie, blokovanie zvuku skúšať cez `hm.py`.
- **Zvuky som nikdy nepočul, len meral.** Či sú pekné, vie posúdiť len majiteľ.

**Odhady, nie overené údaje:** čísla v `hlasy.js` (tóny húkačiek, prevodov, ventilátorov) a pomer hlasitosti predných a zadných reproduktorov. 5.1 a 7.1 sú skúšané len výpočtom.

## 6. Požiadavky majiteľa, ktoré inde zapísané nie sú
**Hlasitosť**
- Najčastejšia výhrada je „príliš silné“: húkačky áut, dážď, páky. Nové zvuky robiť radšej tichšie.
- Žiadne praskanie. Iskrenie zberača v mraze bolo príliš časté, teraz je asi raz za 10 sekúnd a ticho.
- Zvuky nemajú znieť umelo. Tlačidlá majú mať pekný, moderný a solídny zvuk.

**Hudba v menu**
- Spustiť ako úplne prvú vec, už pri načítavaní. Nabehnúť z ticha, nie príliš nahlas.
- Po odchode do hry stíchne a po návrate pokračuje tam, kde skončila. V nastaveniach sa dá vypnúť.
- Na obrazovke načítania nesmie byť výzva na kliknutie, dal ju odstrániť.

**Autorské práva**
- Znelky staníc len vlastné alebo voľné, žiadne prevzaté nahrávky (zvuky z YouTube odmietol).
- Pesničku v menu vytvoril sám v službe Suno, je len pre túto hru a nevzťahuje sa na ňu GPL (`THIRD-PARTY.md`).

**Surround**
- Má zostavu 4+1 (predok a zadok), jeho Chrome hlási 4 kanály. Surround má byť predvolene zapnutý, stereo na výber.

**Spolupráca**
- Toto vlákno malo robiť len zvuky a nesmelo prepísať prácu iných.
- Zvuky skúša sám pri hraní, dlhé skúšky nechce.
- Pri viacerých možnostiach mu poslať krátku ukážku na vypočutie.

## Kladivko vozmajstra (src/kladivko.js, majiteľ schválil, vydať s pohybom vozmajstra)
- `poklep('koleso' | 'klatik', brzdi)` vráti názov zvuku pre `hlasyL.daj(c, názov)`. Pohyb a výber miesta robia ĽUDIA.
- Podľa meraní: tóny kolesa 450, 1 090, 1 900 až 2 000 a 2 380 Hz (správa FRA o akustickej skúške kolies), náraz podľa freesound 219627 (CC0, úder do železného venca kolesa). Nahrávka z hry sa nepoužíva, zvuk sa počíta.
- Odhad: dĺžka doznievania kolesa pod vozňom, umlčanie pritlačeným klátikom, celý zvuk klátika.

## Ozvena húkačky, stanica a noc (30. 12. 2026, majiteľ schválil)
- `src/ozvena.js`: odrazy podľa výšok krajiny do 1,1 km, lesa a domov (najviac 4, úsporný zvuk 2), doznievanie údolia. Spoločná ozvena krajiny v `src/sound.js` sa podľa toho stíši (`snd.kra`). Doznievanie podľa freesound 332072 a 195727.
- `src/stanica-zvuky.js`: píšťalka pri odchode osobného vlaku (cudzí vlak v stanici do 170 m namiesto zahúkania), klapková tabuľa a posun vo veľkých staniciach, staničné hodiny, v noci bzučanie osvetlenia. Podľa freesound 466839 a 23025.
- `src/nocne-zvuky.js`: sova lesná, slávik a žaby na jar, psy v dedine, vzdialený vlak, hukot mesta. Podľa freesound 63220, 454842, 97603, 188619 a 519272.
- Všetko sa počíta, nahrávky v hre nie sú. Tri moduly spúšťa `krok` v `src/ruch.js`.
- Odhad: sila odrazov, ktoré stanice majú klapkovú tabuľu (všetky so štyrmi a viac nástupišťami), ako často sa zvuky ozvú.

## Zvuk po kúpe vozidla (src/kupa-zvuk.js, majiteľ schválil)
- Depo volá `snd.kupa({ rad, rusen, dojazd, spolu })` na začiatku animácie a `snd.kupaStop()` pri preskočení. Zvuk hrá `depo()` v `src/ruch.js` s ozvenou haly.
- Zvonkohra je v tónine húkačky daného radu. Celý zvuk je vymyslený, nie podľa nahrávky, len húkačka je tá z hry.

## Parný rušeň 320.2 a kanón (src/para.js, src/delo.js, čaká na vypočutie majiteľom)
- Rušeň pozná podľa id 3202 (`para` v src/hlasy.js), výfuky idú z rýchlosti: 4 na otáčku, koleso 1 040 mm. Ak `snd.update` dostane `uhol: S.wheel`, sedia s kolesom aj s oblakmi z komína (src/kotol.js). `snd.para.posl` je čas posledného naplánovaného výfuku (na dym).
- Injektor, prikladanie a poistný ventil si robí sám (`snd.para.auto`), dajú sa aj zavolať: `injektor()`, `lopata()`, `ventil()`. Húkačka je parná píšťala cez obvyklé `snd.horn`.
- Kanón: `snd.nabitie()` (1,3 s) a `snd.vystrel({ d, smer, vpred, dnu })`, d = vzdialenosť v metroch, nad 250 m znie ako vzdialený. Ozvenu dá krajina.
- Namerané: priebeh a farba výfuku (freesound 321180, 125211, 453192), státie (752568), píšťala 835 a 906 Hz (453192, 321180), delo (654077, 415293). Odhad: že 320.2 a 37 mm kanón zneli rovnako, pumpa, injektor, prikladanie a nabíjanie.

## Nehody (src/naraz-zvuk.js, majiteľ schválil)
- `snd.naraz(sila, { vozne })`, `plech`, `vykolajenie({ dlzka })`, `prevratenie`, `zasah`, všetky berú aj `sila, d, smer, vpred`. Volá ich vlákno nárazov tam, kde sa vec stane v obraze.
- Úsporný režim (`snd.usp`, najviac 26 zvukov naraz) hrá z každého zvuku len hlavné časti, aby sa pri veľkej zrážke zmestilo aj vykoľajenie a prevrátenie.
- Pri vlastnej nehode hrajú len tieto zvuky. `vykolajenie` v src/technika.js ostalo pre nehody iných hráčov.
- Všetky idú cez spoločný výstup, ktorý sa mäkko nasýti, aby veľká zrážka nepraskala. Skúška: `para-zvuk.cjs priečinok nehoda,naraz,kolaj,zasah`.
- Vzor: náraz nákladných vozňov (freesound 75303) a filmové nárazy plechu (675850, 237375). Nahrávka skutočnej zrážky vlakov nebola, zvyšok je odhad.

## Korytnička (id u37 a t47)
- U 37.0: `para: { koleso: 0.8, vyska: 1.24, sila: 0.8, pist: 1060 }` v src/hlasy.js, stroj počíta src/para.js ako pri 320.2, len vyššie, kratšie a tichšie. Koleso 800 mm a dva valce sú doložené (loco-info.com), výška zvuku a píšťaly je odhad.
- Zvonec nie je: v prameňoch sa o ňom pri U 37.006 nič nenašlo.
- T 47.0: motor 12 V 170 DR bez turba, 650 až 1 250 ot/min, najviac 40 alebo 50 km/h podľa čísla (atlaslokomotiv.net). Farba je podľa nahrávky 754, nahrávka T 47 sa nenašla. Húkačka je spoločná so starými radmi.
- Skúška: `RUSEN=u37 node tools/skusky/para-zvuk.cjs priečinok jazda,pistala`, to isté s `RUSEN=t47`.

## Nahrávky ľudí a psov (src/nahravky.js)
- Majiteľ 30. 12. 2026: umelá vrava a štekot zneli otrasne, schválil všetkých sedem nahrávok. Sú v assets/nahravky, výroba tools/nahravky/priprav.py, zdroje v THIRD-PARTY.md.
- Vzdialený ruch v pozadí (src/nahravky.js): veľká stanica (`snd.miesta.vel` aspoň 2) má halu plnú ľudí, menšia ľudí vonku, vozeň tichý rozhovor a od polovice obsadených miest plný vozeň. Kde sa mení jedno na druhé, je náš odhad.
- Štekot najviac raz za 25 s (v noci pes odpovie skôr), každý pes má jeden z troch hlasov.
- Vypnuté ostávajú počítané rozhovory, smiech a deti pri domoch: zoznam `VYPNUTE` v src/hlasy-zvierat.js. Zapnúť len so skutočnými nahrávkami, ktoré majiteľ schváli.

## Ľudia v stanici (src/stanica-ludia.js)
- Majiteľ 31. 12. 2026: hlasy ľudí v stanici boli moc umelé. Nové ukážky vypočul („zvuky su lepsie“).
- Hlasy idú od dvojíc, ktoré stoja do 2,6 m od seba, najviac tri rozhovory naraz (v noci menej a tichšie). Muž a žena podľa postavy, posledných päť viet sa neopakuje, slová sú poprehadzované, aby sa im nerozumelo. Hlasy sú zo zahraničných nahrávok, slovenské s voľnou licenciou sa nenašli.
- Kroky, kolieska kufra, dvere a dážď na streche sú nahrávky namiesto počítaných zvukov. Výroba `tools/nahravky/stanica.py`, časy viet a krokov sú v tabuľkách HOVOR a KROKY, pri novej výrobe ich treba prepísať.
- Vzdialenosti, hlasitosť a nočné stlmenie sú náš odhad. Skúška `tools/skusky/stanica-zvuk.cjs`.

## Herňa Disrespect
- Majiteľ 30. 12. 2026: v herni má byť ticho a pokoj, okrem jemných zvukov hry sa smú ozývať len hlásenia vlakov zo stanice. Ruch baru ani hudba sa nerobí.
- Súbory v assets/nahravky a návrh sily (0 až 1): herna-koleso 0,25, herna-dopad 0,5, herna-zeton 0,4, herna-zetony 0,4, herna-vyhra 0,25, snooker-ruch 0,2 (slučka 16 s, len v hale pri dverách snookra).
- herna-dopad pustiť tak, aby skončil s guľôčkou: začiatok v čase 0,92 × T mínus 1,55 s. Pri kratšom točení herna-koleso stíšiť do 0,92 × T.
- Hlásenie cez stenu: za terajší reťazec dva dolnopriepustné filtre 750 Hz a 1 100 Hz (Q 0,5) a silu 0,15.
- Samotný snooker (doplnok My Snooker) má vlastné zvuky gulí, mantinelov a jamiek, nové netreba.

## Ticho počas načítavania
- Majiteľ 1. 1. 2027: kým je obrazovka načítania, nemajú hrať zvuky hry ani hlasy, najviac hudba z hlavného menu.
- `Nacitanie` hlási otvorenie a zatvorenie cez `nac.zmena`, `snd.nacitava(on)` stíši celý výstup hry a zruší hlas prehliadača. Vysielačka si hlásenia nechá v poradí a povie ich po načítaní. Hudba menu má vlastný výstup (src/hudba.js), tej sa to netýka. Rádio v kabíne sa riadi hlasitosťou výstupu, stíchne tiež.
- V hre neskúšané, skúša majiteľ.

## Kroky v snehu a skok (src/blizko.js)
- Majiteľ 2. 1. 2027: krok do snehu tichšie a lepší zvuk. Vypočítaný zvuk odmietol, z troch skutočných nahrávok vybral mäkký hlboký sneh (freesound 432285, Nimlos, CC0).
- `assets/nahravky/sneh.mp3`: 8 krokov chôdze po 0,6 s a 8 kratších po 0,4 s pre beh (v nahrávke beh nie je, sú to kratšie kroky chôdze). Výroba `tools/nahravky/sneh.py`, v hre `sneh()`, ten istý krok nejde dvakrát po sebe, sila je konštanta `SNEH`. Merané je chôdza asi o 6 dB tichšia ako predtým. Kým sa súbor nestiahne, kroky v snehu mlčia.
- `blizko.skok(dopad, sila)`: 0 = odraz, 1 = dopad, povrch si zistí sám. Volá ho ten, kto robí skákanie. Hlasitosti sú odhad.
- V hre neskúšané.
