# Odovzdanie: depo, rušne, jednotky a vozne

Stav k 28. 12. 2026. Posledná verzia z tejto časti je 0.495.0, na webe aj v gite je už 0.496.0 od iného vlákna. Všeobecné pravidlá sú v `CLAUDE.md`, plán v My Notes v poznámke `plan-my-trains`. Tu je len to, čo inde nie je.

Pri každom bode je napísané, či ide o požiadavku majiteľa, alebo len o moje rozhodnutie či odhad.

## 1. Čo je hotové
- **Vozidlá:** 35 rušňov, 12 jednotiek, 2 podoby MUV 69, 36 osobných, 38 nákladných (s autovozňami) a 11 služobných vozňov.
- **Depo:** hala, lietanie, vstup do kabíny a vozňa, farby hráčov, správa modelov pre správcu, výber podľa kategórií a abecedy, záložky Údaje, História a Výrobca.
- **Kabíny:** funkčné prepínače, spúšťanie rušňa, stierače, zrkadlá, rušňovodič, vlastný zvuk radu, poruchy.
- **Vozne:** chôdza, sedadlá, záchody, dvere so zeleným tlačidlom, batožinové dvere BDs a Ds, plošina pre vozíčkarov, reštauračné vozne, nakládka, spájanie a posun.
- **Posledné vydania:** 0.487 staré nákladné vozne a história, 0.492 sedem osobných vozňov, 0.493 poschodový WLABm, stierač 951 a 130 miest vo vozni 051, 0.494 rušne 140, 731 a 710, 0.495 jednotky 661 a 861.1.

## 2. Čo je rozrobené
Nič. Žiadna zmena nečaká na zlúčenie ani na nahratie.

## 3. Čo má nasledovať
Nič z toho nie je začaté.
- **Nočné svetlá:** 30. 12. 2026. Druh svetla podľa radu je v `src/svetla-typy.js`: žiarovka, halogén alebo LED. Zaradenie radov je odhad podľa veku a prestavby vozidla, nie zistený typ svietidla: LED majú 381, 383, 561, 660, 661, 861 a 813.11, žiarovky staršie rady, ostatné halogén. Odhadom je aj sila lúča. Skúška a snímky: `tools/skusky/svetla.mjs`.
- **850:** hotové 29. 12. 2026, vzor je ZSSK 850 039-9. Rozmery a priečky sú z typového výkresu, kabína podľa fotiek vozňov 850 002, 022 a M 286.0044. Predlohy: prototypy.cz (gallery_name=850bo), Wikimedia Commons (kategória CZ Classes 850 and 851), railpictures.net 534014 a 290301. Odhad: hmotnosť brzdenia, výkon na kolesách, červené svetlá v hornom ovále, rozmiestnenie vecí v strojovni a v batožinovom priestore, názvy na prepínačoch. Nástupné dvere sa v hre odsúvajú, skutočné sa otvárajú na pántoch.
- **753:** hotové 29. 12. 2026 ako prestavba 753.7, vzor je 753 706-1 (fotený pri Zvolene). Je v `rad75x.js` spolu s radmi 750, 754, 756 a 757. Predlohy: typový výkres 753.7 a pult 753 723-6 na prototypy.cz (gallery_name=753bo), railpictures.net 367794, 472891 a 618216, údaje loco-info.com 14669 a atlaslokomotiv.net/loko-7537.html. Odhad: výkon na kolesách, brzdenie, presné miesta ovládačov a popisy na pravej strane pultu, sedadlá, zadná stena kabíny a strojovňa (spoločná s radom 754). Ľavý panel s vysielačkou je v skutočnosti natočený k rušňovodičovi, v hre je rovno. Logo dopravcu chýba zámerne. Pôvodný rad 753 pred prestavbou (zelený pult 753 237-7) v hre nie je.
- **813.11 „Mravec“ (hotový 29. 12. 2026, `rad8131.js`, id 8131):** predlohy sú výkres a prospekt ŽOS Zvolen k jednotke 813.110 (vlaky.net, článok 6564, súbory `Technicke_data.jpg` a `Prospekt.jpg`: čelo, pult, predstavok), fotografia 913 111-1 vo Zvolene (zdopravy.cz, článok 676), 813.201 KŽC na Wikimedia Commons (rovnaká skriňa) a vnútro 813.101 (railpage.net). Údaje sú z tlačovej správy ZSSK z 23. 8. 2017.
  Odhad: rozmiestnenie sedadiel (40 a 26 pevných, spolu 6 sklopných), strana záchodu, vzorka látok, význam jednotlivých tlačidiel na pulte, náter pri nízkych dverách, obrazovky kamier v kabíne, sila a zvuk motora. Neskúšané: štart klikaním, chôdza priamo v hre, noc, dážď.
- **746:** majiteľ ho odložil, podklady nie sú úplné.
- **Tatranská 425.95:** hra nemá úzkorozchodné koľaje.
- **350:** hotové 29. 12. 2026, vzor je 350 012-1. Čelo, náter, pravý bok (okná pri chodbičke) aj ľavý (žalúzie) sú podľa fotiek. Predlohy: flickr.com/photos/103686760@N03/galleries/72157713122514873 a galéria vlaky.net č. 7594 (snímky 11 a 30 sú priamo z boku). Odhad: skriňa na streche nad kabínou a drobné rozmery. Predtým mal model číslo 350 001-4, ktoré na fotkách tento náter nemá.
- **Neoverené:** mobil, druhý hráč, stierač 951 online, vozíčkar vo vozni BDsheer, pohľad zvonku počas jazdy na 140, 731, 710, 661 a 861.1. V jednotke 661 test chôdze zastal v poslednom vozni pri záchode (išiel stále rovno), prechod až do zadnej kabíny nie je potvrdený.

## 4. Kde čo je
| Súbor | Obsah |
|---|---|
| `src/modely/rusne/radXXX.js` | rušne a jednotky, zoznam `RUSNE` je v `index.js` |
| `rusne/plast.js`, `podvozok.js`, `stroje.js`, `pultu.js`, `kapota.js`, `wc.js` | spoločné diely rušňov |
| `src/modely/vagony/` | vozne, registrácia v `index.js` |
| `vagony/dvere-von.js`, `dvere-jed.js`, `plosina.js` | dvere vozňov a jednotiek, plošina |
| `src/depo.js`, `hala.js`, `zivot-depa.js`, `admin-modely.js` | depo a správa modelov |
| `src/dvojica.js`, `vlak.js`, `vovlaku.js`, `prvky.js` | viacdielne jednotky, súprava, chôdza, ovládače |
| `src/historia.js` | texty histórie a výrobcov |

**Súbory pre viac radov** (zmena sa prejaví na všetkých):
- `rad183.js`: 183, 181, 130 a 140 (prepínače `N1`, `N3`, `N4`, skrátenie `DZ`)
- `rad660.js`: 660 a 661; `rad861.js`: 861 a 861.1 (zoznam vozňov `T`)
- `rad742.js`: pult aj pre 731; `rad721.js`: stanovište aj pre 710
- `oddielovy.js`: Bmz, Bmeer; `bmpeer.js`: Bmpeer, Bdmpeer; `stredny.js`: Bdgtmee; `bdteer.js`; `wlab.js`

Rad 861.1 má vnútorné označenie `8611`, lebo označenie s bodkou sa neskúšalo.

**Nový rušeň treba doplniť aj sem:** `rusne/index.js`, `stierac.js` a `data/stierace.json` (vyrobí `tools/stierace.py RAD`), `hlasy.js`, `vodic.js`, `misie.js`, `historia.js`, README. Pri elektrických a jednotkách aj `kategorie.js` a `napatie.js`, podľa typu `zrkadla.js`. Ak je rad v súbore iného radu, aj `admin-modely.js`.

**Nový vozeň:** `vagony/index.js`, `historia.js`, `vozne.js`, `praca.js`, `ai.js` a `tools/cennik.mjs`.

## 5. Na čo si dať pozor
- Pri zmene spoločného súboru porovnaj hotové vozidlá pred zmenou a po nej. Skripty `otl.sh` a `otr.mjs` sú v hedlajner-my v `tools/my-trains-pomocne/`. `otr.mjs` sa pri 181, 183 a 130 zasekne, tie porovnaj obrázkom z depa.
- Obrázky z trate sú v testovacom prehliadači čierne: hra dokresľuje materiály postupne. Nie je to chyba hry. Tvar kontroluj v depe (`lk.py`, `jd.py`).
- V triede `Builder` sa `tri` a `quad` nedajú reťaziť, `box`, `rod` a `geo` áno.
- Skripty na vydanie (`vsetko.sh`, `balik.sh`) vracajú kópiu hedlajner-my na stav v gite. Neuložené zmeny v nej by sa stratili.
- Priečinok `odovzdanie/` na web nepatrí. `balik.sh` ho vynecháva, `tools/sync-my-trains.sh` ho do hedlajner-my skopíruje.
- V jednom pracovnom prostredí ostali staré lokálne vetvy s názvom „tmp“ z 25. 12. Sú to pracovné medzistavy z rušňov, ktoré odvtedy vyšli. Do gitu nešli a netreba ich.

**Odhady, nie overené údaje:**
- hmotnosť a brzdenie 861.1 a WLABm; brzdenie 140, 731, 710 a 661; hmotnosť 661, Bdmpeer a Bdteer 22-70
- WLABm: výška a vnútorné rozmery, 24 z približne 30 lôžok; BDsheer má nakreslených menej ako 25 bicyklov
- 051: počet 130 miest sedí, ktoré štyri sedadlá chýbajú, je odhad

## 6. Požiadavky majiteľa, ktoré inde zapísané nie sú
**Čo pridávať**
- Len rušne s úplnými podkladmi, teda model aj kabína.
- Len vozidlá, ktoré jazdia na Slovensku. České vozne Sggmrrs a Smmp nepridávať. Vynechané sú aj WRRm a rušeň 125.
- Najprv overiť podklady. Fotky hľadať na internete.

**Ako to má vyzerať**
- Skutočné rozmiestnenie sedadiel, schodov a záchodov, skutočná hmotnosť a brzdenie.
- Predmety sa nesmú prekrývať. V kabíne skontrolovať, či tlačidlá a páky do ničoho nenarážajú.
- Sklá priehľadné ako v skutočnosti.
- Vozidlá triediť podľa kategórie a abecedy.
- Poruchy len ojedinele a pri dlhých jazdách.
- V depe pri každom vozidle technické údaje, história a výrobca.

**Podklady**
- Majiteľ dovolil použiť stiahnuté modely ako predlohu pre vlastné modely. Pracoval som s nimi tak, že sa z nich nekopíruje tvar, textúra, fotka ani zvuk a nič z nich nejde do gitu ani na web.
- Vlastné pravidlá, ktoré som dodržiaval: žiadne logá firiem, nevymýšľať neoverené čísla vozidiel, nespúšťať programy zo stiahnutých archívov.

**Spolupráca**
- Hlavne nič neprepísať, na projekte robí viac vlákien. Mapu, krajinu, stanice, online, ľudí, zvuky a editor robili iné vlákna.
- Návrhy vzhľadu posielať ako obrázok, nie ako text.
- Odpovedať krátko a jednoducho: čo je hotové, čo je odhad, čo sa neskúšalo.
- 28. 12. dal pokyn dorobiť zvyšné rušne a vozne bez ďalších otázok. Platil pre tú prácu, ktorá je hotová.

**Vectron 193 s kresbou hôr (30. 12. 2026)**
- Päť podôb: 193 Kriváň, 1932 Lomnický štít, 1933 Gerlachovský štít, 1934 Vršatec, 1935 Veľký Rozsutec. Pôvodný 383 ostal bez zmeny. Kabína, strojovňa a jazda sú spoločné s 383.
- Kresba je vlastná, počíta ju `src/modely/rusne/hory193.js` (obrysy hôr, vlny, farby). Na mobile má polovičné rozlíšenie. Logo dopravcu sa nekreslí.
- Zistené: rušne vyšli 8. 7. 2025, Kriváň je na 193 131 a Lomnický štít na 193 132, každý vrch má iné farby.
- Odhad: 193 133 Gerlachovský štít, 193 134 Vršatec a 193 135 Veľký Rozsutec sú priradené podľa poradia, v akom ich vymenúvajú správy. Obrysy hôr, odtiene a druhý koniec rušňa sú približné.
- V depe sa dá zmeniť odtieň celej kresby, rám, strecha a podvozok.
- Neskúšalo sa: jazda v skutočnej hre s ostatnými vlakmi, noc a telefón.

**Rad 742.6, Kocúr po prestavbe (30. 12. 2026)**
- Id `7426`, `src/modely/rusne/rad7426.js`, vzor 742 651-3. Pôvodný 742 ostal bez zmeny.
- Zistené z typového výkresu a listu výrobcu: dĺžka 14,22 m, výška 4,265 m, rázvor 2,4 m, motor CAT 3508C 1 000 kW, 204 kN, 70 t, 100 km/h. Kapoty, kabína, mriežky, nádrž a výfuk sú rozmiestnené podľa výkresu, farby podľa fotografií 742 651, 653 a 666.
- Pult je podľa fotografie z kabíny rušňa pre Cargo: dve obrazovky vľavo, rýchlobrzda SOS, obrazovka riadiaceho systému a krížová páka ťahu.
- Odhad: šírka kapoty, popisy prepínačov, čo presne ukazujú obrazovky, pravý kraj pultu (brzdič, priamočinná brzda), brzdiaca hmotnosť 46 t, otáčky 600 až 1 800 a zadná časť kabíny. Logo dopravcu sa nekreslí.
- Okná na čele môžu byť na každom konci iné: `okna.plneZ` v `kapota.js`.
- Neskúšalo sa: jazda v skutočnej hre s vlakmi, noc a telefón.

**Malé obrázky v zozname depa (30. 12. 2026)**
- `assets/nahlady-r.webp` a `nahlady-v.webp` sú hárky so všetkými vozidlami, poradie je v `data/nahlady.json`. Vyrába ich `tools/nahlady.mjs` z herných modelov, bez parametra doplní len chýbajúce. `npm run build` ohlási vozidlo bez obrázka.
- Hárok sa stiahne až po otvorení zoznamu. Vlastné vozidlo má obrázok v pôvodných farbách, nie vo farbách hráča.

## Kresby cez celé vozidlo (30. 12. 2026)
- Motívy kreslí `src/kresby.js` (vlastné, bez cudzích diel). Nová kresba = riadok v `KRESBY` a cena v `MYTN_CENY_KRESIEB` (`includes/garaz.php`), kódy musia sedieť, kontroluje to `tools/skusky/kresby-cena.php`.
- Vo vzhľade vozidla je kresba pod kľúčom `k`, k ostatným hráčom ide spolu so vzhľadom cez `/vzhlad`. Prekryje sa len to, čo má pôvodnú farbu skrine, maskáč aj strechu a rám.
- Celý vlak naraz: akcia `kresbasupravy`, cenu a správcu overuje server. Ceny sú návrh, majiteľ ich nepotvrdil.
- Opravené pri tom: vlastné vozidlá mali v diaľke sivé boky a bez nápisov (`src/dialka.js`).

**Pult 710 „Rosnička“ (30. 12. 2026)**
- Vlastné stanovište podľa fotografií rušňov 710 003-5, 710 090-2 a 710 655-2: kontrolér na bielom kotúči, zahnutá páčka smeru, brzdič na stojane, zelený kužeľ priamočinnej brzdy, sklonený panel. Prenos je hydrodynamický, preto nemá ampérmeter, ale teplomer oleja prevodovky.
- Zistené: nerovnaký rázvor 2,0 + 2,2 m, voľnobeh 650 a najviac 1 360 otáčok, šesť stupňov kontroléra. Kabína je o 20 cm vyššia než pred tým.
- Odhad: popisy páčok pod prístrojmi, poradie kontroliek, teplota oleja prevodovky sa odvodzuje od teploty oleja motora, sedadlá a zadná stena. Posunovací a traťový režim (30 a 60 km/h) v hre nie je.
- Skúšané: chodza, oznacenie, kontrolky, start-navod a krátka jazda. Neskúšalo sa: telefón a noc v skutočnej hre.

**Pult 731 „Špageta“ (30. 12. 2026)**
- Vlastné stanovište podľa fotografií: archiv.vlaky.net/upload/galeria/004369/112292.jpg a 112293.jpg (731.017), kutiluv-zapisnik.cz/lokomotiva-rady-731/ (druhý rušeň s páčkou smeru a rýchlomerom na stĺpiku, aj typový výkres). Dva brzdiče OBE1 pri okne, kontrolér v tvare T, panel s ôsmimi prístrojmi a pásom LS IV.
- Podľa typového výkresu opravená vzdialenosť otočných čapov na 7,6 m a dĺžka na 15,26 m (atlaslokomotiv.net uvádza 7,2 a 15,28 m).
- Odhad: popisy prepínačov, význam kontroliek, stupnica rýchlomera, palivomer a tlačidlá MAPA, POHĽAD a VSTAŤ v čiernej skrinke, číslo rýchlosti pod svetlami. Automatická regulácia rýchlosti a elektrodynamická brzda v hre samostatne nie sú.
- Skúšané: chodza, oznacenie, kontrolky, start-navod a krátka jazda. Neskúšalo sa: telefón a skutočná hra.

**Pult a strojovňa 140 „Bobina“ (30. 12. 2026)**
- Súbor `src/modely/rusne/pult140.js` (pult, zadná stena, strojovňa), plášť kabíny ostáva v `rad183.js`. Rady 183, 181 a 130 sa nezmenili (odtlacok.mjs).
- Predlohy: prototypy.cz/zobrgal.php?gallery_name=140bo (dve fotografie stanovišťa a typový výkres), atlaslokomotiv.net/loko-140.html, panoráma príbuznej 141.004 na bluetrains.cz (strojovňa, zadná stena).
- Lomený pult z troch častí, volant kontroléra, páčky v oblom kryte, brzdič na červenom stojane. Podľa výkresu má každé stanovište dvere len na ľavej strane, zmenené aj zvonku. V strojovni sú dve uličky, obe prechodné.
- Odhad: popisy prepínačov a ich poradie, stupnice, okrúhly rýchlomer a rádiostanica (podľa 141), rozloženie strojov v strojovni (podľa 141), farba spodku stien. Prístroj STUPEŇ prepočítava desať stupňov ťahu v hre na 48.
- Skúšané: chodza, oznacenie, kontrolky, start-navod a krátka jazda. Neskúšalo sa: telefón a skutočná hra.

**Hrdza a špina (30. 12. 2026)**
- Súbor `src/spina.js`: špina 0 až 6 z čistoty a náteru, hrdza 0 až 4 z náteru od desiatich percent opotrebenia. Kreslí sa na kópii materiálu, umytie a nový náter vrátia pôvodný. Ľudia vo vozidle (materiál HM) sa nešpinia.
- V depe sú vlastné a požičané vozidlá špinavé podľa stavu, v obchode a pri úprave vzhľadu čisté.
- Odhad: hranice stupňov, miesta a farba hrdze. Pri iných hráčoch online vidno len špinu, hrdza sa neposiela.
- Na dotykových zariadeniach ostáva pôvodné jednoduché zosivenie.
- Skúšané: 183, 754 s kresbou, 861, Eas a Bds, čas snímky na softvérovom kreslení asi o 4 % dlhší pri celom špinavom vlaku v zábere. Neskúšalo sa: skutočná grafická karta, telefón, hra online.

**Otváranie depa (30. 12. 2026)**
- `priprav()` v `src/depo.js`: všetky programy grafickej karty sa zadajú naraz (`zadaj()`), karta ich pripravuje súbežne a pásik sa hýbe. Kreslí sa až hotové. Predtým depo čakalo na 19 programov postupne, prvé čakanie bolo na 20 %.
- `vopred()`: keď hráč v hlavnom menu 2,5 s nič nerobí, hala sa pripraví vopred, po jednom kroku za 0,3 s. Na dotykových zariadeniach nie, šetrí pamäť.
- V cloude bez karty, hra ako u hráča (`tools/skusky/depo-cas.mjs`): predtým 5,8 s a zaseknutie 3,7 s, teraz 6,0 s a 3,0 s bez prípravy vopred, 4,0 s a 2,6 s s prípravou. Zvyšok je samotné kreslenie bez grafickej karty. Na skutočnej karte nemerané.

## Zoradenie a filtre v depe
- `src/zoradenie.js`: poradie podľa názvu, výkonu, rýchlosti, roku výroby, hmotnosti, ceny a stavu, voľba sa pamätá v prehliadači (`depoRad`). Rok je prvý rok z overenej histórie vozidla, komu chýba, je na konci.
- V záložke Moje sú oddelene Moje a Prenajaté. Voľba Len prenajaté ukáže všetky vozidlá hry aj s opotrebením, bez nej sú tam len tie, ktoré treba opraviť. Prenájom nič nestojí, platí sa len oprava za polovicu.
- Skúška `tools/skusky/zoradenie.mjs`.

## Elektráreň na koľajniciach (id `elektraren`)
- Model a kabína `src/modely/rusne/elektraren.js` podľa záberov z filmovamista.cz (zábery v gite nie sú). Rozchod 760 mm, dĺžka 5,8 m, 40 km/h, 30 kW a hmotnosť 4,2 t sú odhad. V zadnej stene sú dvere, aby sa dalo jazdiť aj dozadu, vo filme ich nevidno.
- `spec.rozchod` = 760, na bežné koľaje nepatrí. Ponuku podľa rozchodu robí vlákno úzkorozchodných tratí. `lenKupa` = v ponuke ju má len ten, kto ju vlastní (`src/main.js`), v depe v Prenajatých nie je.
- Pohon je naftový agregát (majiteľ 31. 12.: má byť dieselová, nie parná). Podľa záberov z filmu: modrý radový motor so svetlými vekami ventilov, ležatý strieborný tlmič, ohnutý výfuk do červeného stĺpika, modré dynamo, sivá skrinka s prístrojmi, na nej dve červené svetlá a tabuľka. Odhad: počet valcov, 30 kW, nádržka 40 l, sud 200 l s ručnou pumpou, kompresor, pult rušňovodiča. Vo filme je agregát naprieč pri prednom zábradlí, v hre pri pravej stene, aby mal rušňovodič miesto. `spec.agregat = { sud, nadrz }` v litroch, zásoby a teplotu počíta `src/agregat.js` (vlákno ĽUDIA), `AGR.mot` = motor beží. `spec.oblak` zmenšuje dym. Prvok s `pevny` je v kabíne len raz a zo zadného stanoviska sa nezrkadlí.
- Výroba prúdu: `src/elektraren.js`, `zapniPrud(1)` zapne, `prud()` vráti rozbeh 0 až 1, `MIESTA` sú miesta na sedenie. V kabíne červená páka na rozvádzači (prvok `dynamo`).
- Server: `mytn_elektraren_daruj( $uid )` ju pripíše zadarmo a len raz. Cena 0 znamená odmenu: predať sa nedá, opravy sa počítajú z cenníka (`mytn_zaklad`). Skúška `tools/skusky/dar-vozidla.php`.
- Pri vydaní nahrať `includes/opotrebenie.php` pred `includes/garaz.php`.
- Poistka: `stanica: 'Čierny Balog'` v modeli a `MYTN_VOZIDLA_TRATE` v `includes/garaz.php`. Kým stanica v sieti nie je, vozidlo sa v obchode neukáže a server ho nepredá.

- Motor je BENZÍNOVÝ (majiteľ 31. 12. 2026 podľa opisu filmu), `spec.benzin: 1`: svetlý slabý dym, rýchlejšia odozva, 950 až 3 000 ot/min. Že bol benzínový, sa na internete nepodarilo overiť, konkrétny typ motora preto v hre nie je. Počet valcov, karburátor, rozdeľovač a otáčky sú odhad. Ťah, výkon na kolesách a spotreba ostali, aby sa nezmenili schválené misie.
- Texty misií mení raz `mytn_karci_benzin` (includes/karci.php, data/karci-benzin.json), úpravy správcu nechá.
- Hlas motora (`B4` v src/hlasy.js) je odhad, ukážka `tools/skusky/elektraren-zvuk.cjs`.

## Páková drezina (id `drezina`)
- Model a ovládanie `src/modely/rusne/drezina.js`, pohyb páky a človek pri nej `src/drezina.js`. Predloha: fotky dreziny ČHŽ vo Vydrovskej doline a dreziny Rosnička na Wikimedia Commons. Rozmery, hmotnosť 620 kg, výkon 520 W, 25 km/h a cena 2 900 € sú odhad. Predávať ani požičať sa nesmie (MYTN_LEN_ODMENA, m.odmena, m.lenKupa), majiteľ ju chce len ako odmenu za misie, misia ju hráčovi požičia sama; cena slúži na opravy a vylepšenia. Rozchod 1435 mm.
- `spec.rucna` = poháňa ju človek: bez motora, paliva, vzduchu a ich porúch, bez zvuku motora, pri každom zdvihu ticho klepne. Číta to pristroje.js, start.js, start-navod.js, poruchy.js, technika.js, zoradenie.js a depo.js.
- Zvonku sa človek ohýba za pákou (`L.postava`, `L.riadi`), v depe je drezina prázdna. `vlastnyMuz` vypne spoločnú postavu zo `src/zrkadla.js`.
- Kroky v `model.start` môžu mať vlastné `co` a `preco` do návodu.
- Obrázok z jazdy: `OBRAZ=1 POHLAD=1 HODINA=12 node tools/skusky/rusen.mjs drezina /tmp/x jazda`. Neskúšané: online s druhým hráčom, telefón.

## Vnútro vagónov
- `src/modely/vagony/makke.js`: skladačka `Makke` (vracia ju `vnutro()`). Kvádrom vo výške sedadiel sama zaoblí hrany, `kufor()` kreslí batožinu, `cislo()` číslo oddielu. Farby plôch sa nemenia, premaľovanie v depe funguje ďalej.
- Sieť je dvakrát: `t.vn` podrobná pre pohľad zvnútra, `t.vz` jednoduchá pre pohľad zvonku, takže zvonku pribudlo najviac pár percent trojuholníkov.
- Batožina je na konci siete od `userData.bezKufrov`, v depe sa nekreslí (depo.js, kresli). V jedálenskej časti na policiach nie je.
- Nový pomocník, ktorý balí skladačku (ako posun.js), musí mať aj `kufor`.
- Výšky, rozostupy a smer sedadiel a lôžok ostali rovnaké. Obrus v WR visí o 13 cm menej, aby neprechádzal cez kolená.

## Platené vylepšenia vlastných vozidiel
- Platí sa len virtuálnymi hernými eurami. Kódy, ceny a kam patria: `MYTN_VYLEPSENIA` v `includes/garaz.php`, názvy a popisy `src/vylepsenia.js`. Uložené sú v údajoch vozidla ako zoznam `x`. Raz kúpené server nikdy neodoberie. Prenajaté vozidlá ich nemajú.
- Ceny aj sila účinkov sú návrh. Otázka na vylepšenie v hre: `maVyl(kód, 'led')`, v prístrojoch `vyl('sklz')`.
- Účinky: `led` svetla-typy.js a svetla.js (druh led2), `sklz` a `kab` pristroje.js, `temp` trieda Tempomat, `podv`, `nat`, `celo` includes/opotrebenie.php, `huk` hukSila v main.js (zver.js, zver-trat.js, sound.js), `poh` praca.js, `nos` hmotnosť v moje.js a odmena `mytn_nosnost`.
- Tempomat nepotvrdzuje bdelosť. Ovláda sa tlačidlom vľavo, kláves nemá.
- Skúšky `tools/skusky/vylepsenia.php` (server) a `vylepsenia.mjs` (depo, jazda, obrázky v noci a na telefóne). Neskúšané: skutočný server a jazda online.

## Vlastný vzhľad v misiách, značky, kresby (30. 12.)
- Misia s určeným vlakom ho nemení, len ho prekreslí do farieb kúpeného kusu rovnakého typu: `mojeSkiny`, `vSkine`, `skinPre` v `src/moje.js`. Model so vzhľadom má id pôvodného typu a pole `skin`, vozeň `t.skin`, preto výkon, opotrebenie ani odmeny nič nespoznajú. Voľná jazda vzhľad nepoužíva, tam sa jazdí priamo s vlastným kusom.
- Výber kusu: prepínač v depe (Moje), akcia `vzhladmisie`, meta `mytn_vzhlad_misii`. Bez voľby prvý upravený kus typu. Pri vozňoch má vzhľad každý vozeň toho typu.
- Ostatní hráči: pole `vz` v polohe vlaku, čistí ho `mytn_poloha_clean`.
- `sVlastnym` v `src/vyber.js`: misia, ktorá má určený rušeň alebo súpravu, sa vlastným vlakom nenahrádza, v ostatných voľba ostala.
- Vlastné značky: zložená (vrstva `znak`) a obrázok (vrstva `obr`), `src/vlastne-znacky.js`, `includes/znacky.php`. Server obrázok vždy prekreslí do PNG 256 bodov, najviac 6 na hráča a 10 nahratí za deň. Schvaľuje sa v administrácii, Vozidlá hráčov. Zamietnutie značku zloží z vozidiel a vráti herné eurá.
- Ceny nových kresieb, značky 200 € a obrázka 400 € sú návrh.

## Animácia po kúpe (30. 12.)
- `src/depo-kupa.js`: na počítači vozidlo príde 3 s bránou, dvakrát blikne svetlami a 3 s svieti nápis s konfetami. Na mobile, pri nízkej grafike a pri úzkorozchodných vozidlách rovno stojí. Preskočí ju ťuknutie, kláves, výber iného vozidla aj zatvorenie depa.
- Konfety a nápis sú prvky stránky s CSS, scéna sa nemení. Tiene sa počas príchodu počítajú každý druhý snímok.
- Zvuk volá `h.kupa` a `h.kupaStop` (`snd.kupa` v src/sound.js, robia ZVUKY). Bez neho je animácia tichá.

## Pancierový vlak Hurban, rušeň 320.2 (30. 12.)
- **Požiadavka majiteľa:** vzhľad schválil podľa kresby. Rušeň sa získa len misiami vo Zvolene, nedá sa kúpiť ani požičať. Vozne prídu s ním.
- **Súbory:** `src/modely/rusne/rad3202.js` (rušeň a parná kabína), `src/modely/pancier.js` (farby a spoločné diely), `src/modely/vagony/hurban.js` (HTA, HTU, HDE, HGU, HTY), `src/kotol.js` (tlak, voda, oheň, uhlie, dym), súprava `hurban` vo `vagony/index.js`.
- **Doložené:** rad 320.2 (bývalý MÁV 376), dĺžka 9,82 m, usporiadanie 1'C1', kolesá 1 040 mm, 50 km/h, uhlie 2 t, voda 5 m³, tlak 12 až 14 bar, hmotnosť 45 až 46 t.
- **Odhad:** rozmery vozňov, delenie pancierových plechov, odtieň, škvrny a vetvičky, tykadlo na HTY, druhé stanovisko na jazdu vzad, rýchlosť spotreby uhlia a vody, ceny v cenníku (len na výpočet odmeny a opráv).
- **Zjednodušenie:** rušeň stál v skutočnosti uprostred vlaku, v hre ide prvý, lebo hra vie vozne len za rušňom.
- **Kotol:** kurič prikladá a napája sám, len v náročnej je to na hráčovi. V stanici sa zásoby doplnia.
- **Hlaveň a veža:** vozeň má `zbran` a vlak ju vystaví ako `v.zbr` (`otoc`, `dole`, `hore` sú medze v radiánoch, uhol 0 mieri od rušňa).
- **Nové vozidlo, ktoré sa dá len získať:** skúšobné skripty si ho do zoznamu rušňov pridajú samy.
- **Neskúšané:** náročná s ručným prikladaním na dlhej trati, online s dvomi hráčmi, výkon na skutočnej grafickej karte.

### Kanón pancierového vlaku (30. 12.)
- Hra: `src/kanon.js` (mierenie, let strely, dym, terče pre misie), server `includes/kanon.php`, nastavenie `includes/admin-kanon.php` (My Trains, Pancierový vlak). Poškodenie vlakov robí `src/nicenie.js` a `includes/nicenie.php`.
- Strieľa tankový vozeň (HTA, HTU) a delový vozeň (HDE). Kto vedie vlak sám, dostane sa ku kanónu len v stojacom vlaku. Za jazdy strieľa druhý hráč: v mape hráčov ťukne na vlak a vyberie Strelec pri kanóne, rušňovodič ho musí pustiť. Míňajú sa náboje majiteľa vlaku.
- Majiteľ 30. 12.: náboje majú byť dosť drahé, aby na tratiach nebol chaos. Suma je náš výber, mení sa v administrácii: 10 nábojov za 20 000 €, najviac 40, prvých 10 zadarmo, výstrel raz za 4 sekundy.
- Úsťová rýchlosť 675 m/s patrí kanónu vz. 34 (37 mm). Rýchlosť dela 80 mm (500 m/s), otáčanie veže a sila zásahu sú odhad.
- Ľudí, zvieratá a budovy strela nezasiahne. Strelu zastaví terén aj budova, stromy nie.
- Pre misie: `kanon.ciel({ x, z, y, ry, druh, zivot, typ, onZasah })` s druhom terc, skala, lad, vozen alebo rusen vráti `{ O, zivot, zasiahni(), zrus() }`. `kanon.cvicne(n, { slepe, vystrel })` dá náboje, ktoré sa neodpočítajú zo zásoby a vlakom neublížia, `cvicne(0)` ich zruší.
- Výstrel iného hráča vidno až pri najbližšom zosúladení so serverom, teda s oneskorením niekoľko sekúnd. S dvomi skutočnými hráčmi online neskúšané, FPS na skutočnej karte nemerané.

### Rada „brzdi“ podľa skutočného vlaku (30. 12.)
- `src/brzdna.js` dostáva z `Jazda.brzdenie()` (src/jazda.js) spomalenie daného vlaku: brzdiaca hmotnosť, opotrebenie, porucha bŕzd a klesanie. Ráta so šiestym stupňom brzdy z desiatich, v prudkom klesaní nad 40 km/h až s ôsmym. Vlak so silnejšími brzdami má radu rovnakú ako predtým, nikdy nie neskôr.
- Používa ju návod v misii, inštruktor aj trenažér. Skúška `tools/skusky/brzdna.mjs`.
- Návod radí nižšiu z rýchlosti trate a najvyššej rýchlosti rušňa (`hranica` v src/navod.js). Je to len rada: tresty, inštruktor aj ukazovateľ hore ostávajú podľa trate.

### Časy podľa najvyššej rýchlosti rušňa (30. 12., schválil majiteľ)
- `priemer` v src/cestovny.js: rušeň pomalší ako 100 km/h má v poriadku priemer najviac 75 % svojej najvyššej rýchlosti, do 60 km/h 65 % (Hurban 32,5 km/h). Od 100 km/h sa nič nemení. Rušeň do 60 km/h má navyše do cieľa rezervu desatinu času, najmenej 4 minúty, lebo do kopca ide pomalšie, ako smie (Hurban k Starej Kremničke asi 32 km/h na plný výkon). Podiely sú odhad overený jazdou podľa návodu v misiách hzvo1 a hzvo3.
- Server ráta rovnako (`mytn_priemer` v includes/misie.php), zoznam pomalých rušňov je `MYTN_POMALE`. Nový pomalý rušeň treba pridať aj tam, kontroluje to `tools/skusky/casy.mjs`. Kto dlhší čas dostane na pomalý rušeň a príde rýchlejším, tomu platí bežný termín.
- Rovnako úlohy na čas v src/udalosti.js. Misie fariem s limitom majú pre rušeň pomalší ako 80 km/h limit pomerne dlhší (`limitMisie`, `mytn_far_plan`). Skutočné vlaky z grafikonu, preteky a odmeny sa nemenili.

## Vlak na Korytničku (rozchod 760 mm)
- `u37` (src/modely/rusne/u37.js): parný rušeň U 37.006. Doložené (loco-info.com, id 10068): 7,18 m, rázvor 4,0 m, kolesá 800 mm, 24,3 t, 160 kW, 35 km/h, 12 bar, 3,2 m3 vody, 1,4 t uhlia. Tvar je podľa fotografií U 37.002 na Commons. Odhad: rozmery z fotografie, vnútro búdky, vzduchová brzda, druhé stanovisko.
- `KOB` a `KOZ` (src/modely/vagony/korytnicka.js): drevený osobný vozeň 1908 (23 miest, otvorené plošiny, kachle) a krytý vozeň s debnami minerálnej vody (tara 4,8 t, náklad 6,7 t). Rozmery, farby, hmotnosti a vnútro sú odhad.
- `t47` (src/modely/rusne/t47.js): motorový rušeň T 47.020, druhá séria z roku 1958 (neskôr rad 705.9). Doložené (atlaslokomotiv.net loko-705, kutiluv-zapisnik.cz, výkres na prototypy.cz): 12,69 m, otočné čapy 7,0 m, rázvor podvozku 1,8 m, kolesá 760 mm, 32 t, 258 kW, 50 km/h, 38 kN, motor 12 V 170 DR 650 až 1250 otáčok. Tvar je z výkresu, pult z fotografií 705 907. Odhad: strojovňa, sedadlo, rádiostanica s opakovačom, rozsahy prístrojov, výkon na kolesách 205 kW, ventily pieskovania. Hviezda ani značka výrobcu na čele zámerne nie sú.
- `KBA` (korytnicka.js): osobný vozeň Balm/u, ČKD Tatra 1965 až 1966. Doložené (osoblazsko.com, parostroj.net): 14,80 m, čapy 8,50 m, rázvor 1,35 m, 13,2 t, 50 km/h, 46 miest, dva oddiely, predsiene, zelená koženka, krémová s tmavočervenou, vozne jazdili na tejto trati. Odhad: šírka a výška skrine, poloha záchodu a kúrenia, kolesá 700 mm.
- Podvozok `podvozok()` z t47.js má spoločný rušeň aj vozeň.
- Prístrojovú dosku parných rušňov kreslí spoločný src/modely/rusne/pult-para.js, hnacie kolesá s tyčami `pohon()` a zadnú stenu kotla `celoKotla()` z rad3202.js.
- Vozne ťahá len `u37` a `t47` (UZKE v src/kategorie.js). V ponuke ani v obchode nie sú, rušeň vidí len ten, komu ho hra darovala.
- Obrázky aj s vozňami: `VOZ=KOZ,KOB node tools/skusky/rusen.mjs u37 /tmp/w "e:…"`.

## Bočné zrkadlá (30. 12. 2026)
Tvar je v `src/zrkadlo-tvar.js` (oblý kryt, rám, dve ramená, držiak), polohu a obraz robí `src/zrkadla.js`. Miesto držiaka hľadá `kotva()` lúčom na skrini rušňa raz pre každú kabínu. Tvar je všeobecný odhad, nie podľa konkrétneho radu. Skúška `tools/skusky/zrkadla.mjs`.

## Blikajúce plochy (30. 12. 2026)
Blikanie robia dve plochy rôznej farby v tej istej rovine. Skúška `tools/skusky/plochy.mjs` našla pred opravou 5 032 miest (267 m²) na 216 z 294 dielov, po oprave 147 miest (1,1 m²) na 63 dieloch. Zvyšok sú úzke hrany do 3 cm. Pri novom vozidle dávať nápisy, pruhy, lemy a dvere aspoň 2 až 3 mm pred podklad. Najčastejšie príčiny: portál prechodu v rovine čela vozňa, rám dverí v rovine boku (`vagony/dvere-jed.js`), podlaha MUV 69 v rovine rámu.

## Vykoľajenie elektrárne a prestavba na bežné koľaje (30. 12. 2026, želanie majiteľa)
- Vykoľajenie je v `src/vykolajenie.js`, platí len pre `elektraren` s rozchodom pod 1435 mm. Polomer sa ráta zo smeru koľaje 12 m pred a za vlakom. Od bočného zrýchlenia 0,66 m/s² sa vlak nakláňa, škrípe a príde varovanie (aj v riadku „Teraz“), nad 1,21 m/s² dlhšie ako 0,6 s sa prevráti von zo zákruty. Pri polomere 28 m je to 15 a 21 km/h, 50 m 21 a 28 km/h, 100 m 29 a 40 km/h.
- **Odhad:** výška ťažiska 1,15 m a rezerva (19 a 35 % z hodnoty, pri ktorej by sa vozidlo prevrátilo samo). Povolená rýchlosť trate je bezpečná na všetkých miestach Čiernohronskej železnice (7 994 meraných miest).
- Nehoda ide tou istou cestou ako náraz do zarážadla: karta s vinníkom, koniec jazdy, online trest `vykol` 4 000 €, 300 XP a 3 body (includes/tresty.php). Vyšetruje ju len komisia, nie AI.
- Prestavba je vylepšenie `sir` za 45 000 € (cena je návrh, majiteľ chcel aspoň 25 000 €), len pre typ `elektraren` (`MYTN_VYL_TYP`). Kúpená elektráreň má `spec.rozchod` 0, teda bežné koľaje. Údaj `uz: 1` ju prepne späť na 760 mm, prepínanie je zadarmo.
- Či má hráč prestavbu kúpenú: `mytn_ma_prestavbu( $uid )` na serveri, `maPrestavbu( garáž )` v src/moje.js. Misia na bežných koľajach si vypýta požičanú elektráreň cez `zamenRusen('elektraren', { ...skiny, sir: 1 })`, Karčiho misie bez toho ostávajú na 760 mm.
- Kolesá pre oba rozchody sú v modeli, pri cudzích vlakoch sa vyberú podľa koľaje pod nimi. Podoba širokého podvozku je odhad.
- V jazde online na bežných koľajach vezme elektráreň len servisný vlak alebo misiu, vozne neťahá (`lenSama` v src/kategorie.js, platí aj pre drezinu).

## Ostrekovač čelného skla (31. 12. 2026, želanie majiteľa)
- Zoznam a miesto tlačidla: `src/modely/rusne/ostrek.js`. Špina z jazdy a postrek: `src/ostrekovac.js`. Vzhľad vody a špiny: `src/stierace.js` (uG, uW, uJ). Skúška `tools/skusky/ostrek.mjs`.
- Kto ostrekovač na zozname nemá, tomu sa tlačidlo neukáže a z pultu 350, 750, 753, 754 a 756 sa odstránilo, lebo naň nie je doklad. Sklo sa v každom vozidle umyje po 12 s státia v stanici alebo čistením v depe.
- **Doložené:** 163 (atlaslokomotiv.net/page-pulzni.html, prepínač stieračov má polohu OS = ostrek), 363 (bakalárska práca ČVUT FEL 2019 o pulte 363, spínač stieračov a ostrekovačov čelných skiel).
- **Rovnaký pult alebo sesterské vozidlo:** 162, 263, 362, 361; 7426 podľa návodu CZ LOKO k 742.71 (kapitola 3.3 Stierače a ostrekovače).
- **Odhad podľa veku vozidla alebo prestavby:** 381, 383, 193 (1932 až 1935), 425, 495, 561, 660, 661, 671, 757, 813, 8131, 840, 861, 8611. Zdroj sa nenašiel.
- **Bez dokladu, preto bez ostrekovača:** všetky ostatné, aj prestavané 753, 756, 736 a 752. Opis pultu 150 na atlaslokomotiv.net ostrekovač nespomína.
- **Odhad hry:** sklo sa zašpiní naplno za 45 až 70 km podľa ročného obdobia, v skutočnosti to trvá dlhšie. Miesto tlačidla na pulte a dve trysky pod sklom sú odhad.
- Kláves Shift + F je samostatná akcia `ostrek` v `src/klavesy.js`, hráč si ju môže zmeniť. Samotné F pri podržanom Shifte stierače nespustí.

## Drobné chyby v kabínach, píšťala a náter Zelené listy (31. 12. 2026)
- Skúška `tools/skusky/kabiny.mjs` prešla 67 vozidiel, 134 stanovíšť. Známe a ponechané: čísla stupňov za hlavicou kontroléra (110, 210, 720, 721, 749, 751, 752, 770, 771), kontrolér ich zakrýva aj v skutočnosti. Zápisník na 721 (stanovište 2) zakrýva pri pohľade dopredu bubon.
- Tlačidlo píšťaly: `src/modely/rusne/pistala.js`, miesta `pistala-miesta.js`, nové vozidlo potrebuje riadok (miesto nájde `HLADAJ=pistala`). Poloha a tyrkysová farba sú odhad. Parné rušne, elektráreň, drezina a banský rušeň ho nemajú.
- Rádio a zápisník sa nesmú klásť na nápisy, miesto nájde tá istá skúška.
- Náter Zelené listy (`listy` v src/kresby.js): vlastná kresba podľa farieb a rozloženia skutočného rušňa 753 734, bez fotografie a značiek. Štvrtý údaj kresby môže obsahovať farby plôch, ktoré k nej patria (strecha, rám, `lem` čelných okien). Na radoch 750 až 757 je zelený rám okien, inde len strecha. Cena 3 500 / 1 400 € je rovnaká ako pri Štítoch.

## Koľaje a vráta skutočných dep (31. 12. 2026)
- Vráta vznikajú len pre koľaje v kľúči `e` haly v `assets/depa.json`. Keď pribudnú koľaje a zoznam sa neobnoví, koľaj vedie do steny (Poprad po pridaní TEŽ, Bratislava-Rača). Preto po každej zmene `assets/siet`: `tools/depa-kontrola.py zapis`, `tools/depa-vysky.py`, `tools/skusky/vrata-hal.mjs`. Poradie záznamov sa nemení, visia na ňom kúpené depá.
- Kľúč `v` = koľaje tesne popri hale, stena im uhne. Roh haly pri vrátach sa posunie najviac o necelé 3 m, kruhové haly majú vráta aj cez zlom steny. Slepá koľaj, ktorá sa končí do 6 m za stenou, vráta nemá.
- Výšky koľají v halách 1, 4, 5, 6, 47, 52 a 63 sú vyrovnané na stred (údaje z terénu ich mali šikmo, v Poprade o 2 m). Presná výška podlahy je odhad.
- Hala 126 v Čiernom Balogu je to isté depo, pred ktorým stojí garáž elektrárne, preto sa dom z film.js už nekreslí.
- Záznam 96 (Zvolen nákladná stanica) je otvorená posuvňa bez strechy (`t: posuvna`, `m` = koľaj, na ktorej stojí most), kreslí ju `posuvna()` v depa.js. Pôdorys a miesto mosta sú z leteckej snímky, farby, búdka a zábradlie sú odhad, most sa nehýbe. Nie je to depo: neopravuje sa v nej, nezačína sa z nej jazda a nepredáva sa.
- Haly 37 a 98 na snímkach z rokov 2017 až 2019 strechu nemajú. Neopravené.
## Parný rušeň 475.1 „Šľachtičná“ (31. 12. 2026, želanie majiteľa)
- `src/modely/rusne/rad4751.js`, id `4751`, predloha 475.196 s tendrom 932.359. Nedá sa kúpiť ani požičať (`MYTN_LEN_ODMENA` v includes/garaz.php), získa sa len v misii.
- **Doložené:** dĺžka 24,8 m s tendrom, rázvory, priemery kolies, šírka, výška, 16 bar, 1 480 kW, 100 km/h, 168,8 t. Zdroje sú na začiatku súboru. Tvar podľa fotografií na Wikimedia Commons.
- **Odhad:** celá kabína (fotografia sa nenašla), druhé stanovisko na jazdu vzad, presné polohy náprav v rámci doložených rázvorov, výšky plošiny a búdky, prierez tendra, výška zvuku.
- `spec.para.bar` = najvyšší tlak kotla na prístroji (bez údaja 13). `tlakBar()` v src/kotol.js vráti tlak tak, ako ho ukazuje prístroj.
- Rušeň a tender sa v oblúku lámu (funkcia `zlom`), polohu počítajú z natočenia dvoch vodiacich bodov.
## Misia Posledná para, depo Prievidza (31. 12. 2026, príbeh schválil majiteľ)
- Hra: `src/para-misia.js` (páka, hliadka, kúrenie, točňa, dvojica) a `src/para-utek.js` (výhybky, policajný vozík, zatarasené smery). Server: `includes/para-misie.php`, bez neho sa misia neponúkne. Údaje hráča: `mytn_para`, `mytn_paranoc`.
- Schválené: kroky príbehu, chytenie = koniec a 500 €, odmena 475.1 natrvalo a 8 000 / 16 000 / 40 000 €. Každý ďalší historický rušeň má dostať vlastnú misiu.
- **Naša voľba, majiteľ nepotvrdil:** dva z troch smerov sú zatarasené náhodne (na náročnej vždy ostane voľný juh cez stanicu), náskok pred vozíkom 330 / 240 / 170 m (`OBT_PARA`), odchod od 10 barov, najkratší čas misie 150 s, parťák musí pomôcť aspoň raz, opakovanie za štvrtinu odmeny raz za deň.
- Osobný vlak misie: `src/para-vlaky.js` (stavia na `src/drezina-vlaky.js`). Od Handlovej príde po koľaji vedľa trate úteku, stojí 60 s a odíde späť. Pred človekom na koľaji zabrzdí, jeho hluk prekryje kroky. Od začiatku úteku nový vlak nepríde. Rad 813 a časy sú naša voľba.
- Spoločné s misiou vo Vrútkach: `straznici.js`, `Stojan` z `drezina-utek.js`, `Rozhovor` z `drezina-rec.js`, `prehladPara` v `drezina-navod.js`. Zmena v nich sa týka oboch misií.
- Neskúšané: dvaja skutoční hráči, skutočný telefón, zvuk, FPS na skutočnej karte.

## Kvapky dažďa mimo okien (31. 12.)
- Príčina: zadné stanovište malo kvapky ako zrkadlovú kópiu predného okna. Pri 320.2 a U 37 stojí zadná stena o 54 a 44 cm ďalej (za zásobníkom uhlia), kvapky preto viseli v búdke. 475.1 je dozadu otvorená a sklo nemá.
- `cab.celo` môže byť pole [predok, zadok], `{ nie: 1 }` = na tom konci nie je sklo. Bez kvapiek sú aj elektráreň, banský rušeň a drezina, ktoré vpredu sklo nemajú.
- Skúška `tools/skusky/kvapky.mjs`: 69muvr a 731 na stanovišti 2 hlási pre žeriav a kapotu za oknom, na obrázku sú v poriadku.

## Odpojené vozne a rýchlosť rušňa (31. 12.)
- Vozne hráča s bežiacou misiou stoja na trati 10 minút, aj keď od nich odíde (predtým 3), na bočnej koľaji do konca misie. Potom ich posunovač odvezie na bočnú koľaj a hra povie kam. S misiou nezmiznú ani vtedy, keď niet voľnej koľaje. Po vydaní s novými koľajami sa presunú na bočnú koľaj podľa polohy, predtým sa vymazali. Bez misie platí ďalej 3 a 10 minút.
- Vlaky z poriadku odstavené vozne obísť nevedia, čakajú pred nimi (server premávky by sa musel zmeniť).
- Opotrebenie nad rýchlosť rušňa: `src/pretah.js`, do 5 km/h nad hranicu nič, upozornenie po 5 s, ráta sa od 15 s, najviac desaťnásobok. Len podvozok a motor rušňa, bez trestných bodov. Čísla sú návrh.
