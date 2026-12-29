# Odovzdanie: stromy a objekty

Stav k 29. 12. 2026. Posledná verzia z tejto časti je 0.496.0, na webe aj v gite je už 0.498.0 od iného vlákna. Všeobecné pravidlá sú v `CLAUDE.md`, plán v My Notes v poznámke `plan-my-trains`. Tu je len to, čo inde nie je.

Pri každom bode je napísané, či ide o požiadavku majiteľa, alebo len o moje rozhodnutie či odhad. „Zmerané 29. 12.“ znamená meranie pri písaní tohto súboru.

## 1. Čo je hotové

### Hrady
- **16 hradov pri tratiach:** Likava, Strečno, Trenčín, Orava, Považský, Budatín, Zvolen, Spiš, Bratislava, Bojnice, Beckov, Vígľaš, Fiľakovo, Ľupča, Šášov, Nitra (0.386.0, 0.391.0).
- Nočné nasvietenie, plynulé vynáranie v diaľke (0.427.0).
- Farby stien a striech podľa fotografií (0.496.0). Určené sú okom, nie meraním. Kde fotka odtieň neukázala, ostala spoločná farba.

### Kostoly
- **Asi 2 296 kostolov, kaplniek a synagóg** do 2,5 km od tratí: pôdorys z mapy, výšky z leteckého laserového merania (0.408.0 až 0.418.0). Gotické chrámy (Košice, Levoča, Bardejov, Spišská Nová Ves) sú opísané ručne.
- **Farby z fotografií:** 759 zo 785 kostolov, ktoré fotografiu mali. Ostatných 26 fotiek sa použiť nedalo.
- **Odhadnuté steny** má asi 1 500 kostolov a kaplniek bez fotografie. Majiteľ rozhodol, že sa to **nebude robiť**.

### Vodojemy a veže
- **181 vodojemov** podľa laserového merania (0.421.0), päť podôb: Bellušov, hydroglóbus, kalich, murovaná veža a obyčajný.
- Mestské veže (0.419.0), komíny a vysielače celého Slovenska s červenými svetlami (0.230.0 až 0.234.0). 257 falošných vysielačov je odstránených (0.419.0). Pri tom odišli asi 4 skutočné vysielače a 2 komíny, tie sa nevrátili.
- **Most SNP:** naklonený pylón, laná a tanier UFO (0.479.0). Vozovku a piliere opravilo iné vlákno v 0.498.0. Zmerané 29. 12.: laná na zdvihnutú vozovku sadajú správne.

### Farby domov, stred a východ
Farby domov robilo vlákno máp, nie ja. Stav je tu na žiadosť majiteľa. Prezeranie z ulice je **dokončené** na celom Slovensku do 60 m od trate (0.491.0).

Zmerané 29. 12. z údajov v hre, domy do 60 m od trate:

| Časť | Domov | Skutočná farba | Do 30 m | Z toho skutočná |
|---|---|---|---|---|
| Západ | 7 059 | 3 270 (46 %) | 1 343 | 513 |
| Stred | 8 783 | 4 614 (53 %) | 1 884 | 924 |
| Východ | 4 956 | 2 416 (49 %) | 1 076 | 461 |

Hranice častí som zvolil podľa zemepisnej dĺžky (18,5 a 20,2), nie podľa krajov. Súčet 20 798 sa mierne líši od 21 103 v pláne, príčinu rozdielu som nehľadal. Ostatné domy majú farbu odhadnutú podľa susedov. Podrobnosti sú v `stanice-a-mapa.md`.

### Stromy
- Skutočné druhy a výška, hustota podľa nastavenia, postupný prechod v diaľke (0.376.0, 0.383.0).
- Stromy nerastú na spevnených plochách areálov (0.254.0), v protihlukových stenách, plotoch, na parkoviskách a cestách (0.297.0), v koľajach (0.318.0) a na ihriskách (0.370.0).

### Ďalšie objekty
Depá, točne a sklady (0.265.0, 0.286.0), hotel Akvamarín a strechy v Bešeňovej (0.303.0), múr Liptovskej Mary, tečúce rieky (0.213.0), farba vody v bazénoch (0.219.0), prepínač „Len uložené objekty“ v editore (0.251.0).

## 2. Čo je rozrobené
Nič. Žiadna zmena nečaká na zlúčenie ani na nahratie a nevznikla žiadna vlastná vetva.

## 3. Kde stromy ešte stoja zle
**Presný zoznam zlých miest nemám.** Zmerané 29. 12. nástrojom `tools/kontrola.py`:
- **101 staníc z 907 (každá deviata), okruh 620 m:** ani jeden strom na koľaji, ceste, v budove, vo vode, na ihrisku ani v stĺpe.
- **16 hradov a Košice:** v Trenčíne (9) a Nitre (8) nástroj hlási „strom v budove“. **Je to planý poplach.** Tieto stromy som na nádvoria zasadil zámerne (`stromy=` v `tools/hrady.py`), nemazať ich.

**Čo kontrola nevidí**, tam chyby ešte byť môžu:
- **Areály, polia a kúpaliská:** nástroj nevie, či tam strom naozaj rastie. V areáloch bránia výsadbe len pravidlá podľa mapy a leteckých údajov. Kde mapa areál alebo spevnenú plochu nemá, strom tam môže stáť.
- **Trať medzi stanicami:** vzorka sú len okolia staníc, širá trať sa takto nekontrolovala.
- **Zvyšných asi 800 staníc** sa v tejto verzii znova nemeralo. Úplná kontrola všetkých 907 bola pri 0.360.0.
- **Hradné kopce a okolie kostolov:** či stromy nezakrývajú stavbu od trate, som pozeral len na niekoľkých miestach.

Zoznam v administrácii (Kontrola mapy, 44 miest) stromy neobsahuje, sú v ňom domy, stožiare, návestidlá, lampa a auto. Rozpis je v `stanice-a-mapa.md`.

## 4. Čo má nasledovať
Nič z toho nie je začaté. Poradie je môj návrh, majiteľ ho nepotvrdil.

1. až 3. **Hotové 29. 12.:** výška všetkých 2 484 kostolov, veží a vodojemov je porovnaná s terénom hry. Terén bol správny, zlé boli uložené výšky stavieb; opravených je 384. Kostol vo Vígľaši stojí dobre, základ na zráze siaha až po terén. Kontrola: `tools/skusky/usadenie-vysky.py`.
4. **Stromy na širej trati a v areáloch**, zmerané 29. 12. na 27 náhodných miestach medzi stanicami (`tools/kontrola-stromov.py`, 149-tisíc stromov): na koľaji, ceste, v dome ani vo vode žiadny. Vymyslené kríky a stromy stáli uprostred polí (483), opravuje to `cistePole()` v `src/polia.js`, volá ho `put` v `src/land.js`. Stromy v areáloch, ktoré ostali, sú z mapy, z lasera alebo z lesa a satelit ich zväčša potvrdzuje.

   Druhé meranie 29. 12.: 314 miest (163 na trati, 151 staníc), 1,44 milióna stromov, na koľaji, ceste, v dome, vo vode ani na ihrisku žiadny. Letecké meranie však na poliach označilo za stromy aj stĺpy, stroje či plodiny. `tools/stromy-polia.py` ich z 2,4 milióna vyradilo 73 355 (VER 57); spustiť `stromy-polia.py zapis` po každej novej výrobe `assets/okraj` a zvýšiť `VER` v `src/okraj.js`. Mapa porastov malé stromy často nevidí (do 5 m asi polovicu), preto sa strom vyradí, len keď aj satelit všade dookola vidí pole. Mimo polí sa nič nevyraďuje.
   Neriešené: asi 220 lesných stromov a kríkov na satelitnom poli (les je z mapy), stromy výsadby staníc na spevnenej ploche (108) a 27 stromov z OSM v koľajisku v Komárne (47.7477, 18.1315), pri ktorých mapa porastov nič nevidí.

### Z plánu `plan-my-trains` pre túto oblasť ostáva
- **E2 Objekty a príroda v editore:** štetec, guma, presun, otočenie a kopírovanie stromov sú hotové od 0.134.0, plocha bez automatických stromov pribudla 29. 12. (`t: 'plocha'` v `src/upravy.js`). Drobné objekty (22 druhov, `t: 'obj'`, tvary v `src/drobne.js`) sa od 29. 12. dajú klásť na zem aj na nástupište, otáčať, posúvať, kopírovať a odstrániť; nový druh pridať na koniec `PREDMETY` a zvýšiť `MYTN_EDITOR_PREDMETY` v `includes/editor.php`. Ľudia a hráč cez ne prejdú, nie sú prekážkou. Ostáva: vypnutie prírody pre celú trať naraz, návestidlá, značky a stožiare (majú v hre funkciu). Stromy veľmi ďaleko od kamery (`farT` v `src/land.js`) úpravy z editora neberú do úvahy, vo veľkej ploche preto zmiznú až po priblížení.
- **M9c:** po ročnej aktualizácii mapových údajov obnoviť aj okolie tratí, polia a lesy.
- **Overiť na živom webe**, či oprava v depe strhne polovičnú cenu, a dvoch hráčov naraz pri jednej točni.
- **Odložené, nerobiť:** steny asi 1 500 kaplniek a kostolov bez fotografie.

### Nevyriešená chyba v `src/land.js`
Pri rýchlom presune do Lučenca raz spadlo `objects()`, lebo `this.at(…)[0]` bolo `null` (komín, riadok s `hs.push`). Pri ďalších dvoch pokusoch sa to nezopakovalo. Súbor som nemenil.

## 5. Kde čo je
| Súbor | Obsah |
|---|---|
| `src/modely/stavby/hrady.js`, `udaje-hrady.js` | hrady; údaje vyrába `tools/hrady.py`, ručne ich nemeniť |
| `src/modely/stavby/farby-hradov.js` | farby jednotlivých hradov, tento súbor sa mení ručne |
| `src/kostoly.js`, `assets/kostoly.json` | kostoly, mestské veže, vodojemy a Most SNP (2 484 záznamov) |
| `src/plochy.js` | spoločné steny a strechy, vynáranie (`vynaraj`, `dohlad`), nočné svetlo (`nasviet`) |
| `tools/kostoly/` | celý postup výroby údajov, návod v `README.md` |
| `tools/kostoly/steny.json`, `strechy.json`, `vlastne.py` | farby z fotografií a ručne opísané stavby |
| `assets/vysielace.json`, `tools/vysielace.py` | vysielače |
| `src/land.js` | výsadba stromov a ich vyhýbanie, komíny, vysoké domy (`VYSOKE`, `vysoka()`, `nadstavba()`) |
| `src/nature.js`, `tools/les.py`, `koruny.py`, `riedke.py` | druhy a modely stromov, lesy a stromy z leteckých údajov |
| `tools/arealy/`, `tools/ihriska.py` | areály a ihriská, kde stromy nemajú byť |
| `src/modely/stavby/` | hotel Akvamarín, Bešeňová, Mara, Mních, Mondi, depá, točne |
| `tools/skusky/` | skúšky v prehliadači: `hra.py`, `zboku.py`, `galeria.py`, `usadenie.py`, `vynaranie.py` |

## 6. Na čo si dať pozor
- **Po zmene `assets/kostoly.json` zvýšiť `VER` v `src/kostoly.js`**, inak prehliadač použije staré údaje. Robí to `tools/kostoly/obnov.sh`.
- **Tanier UFO** je v mape OSM asi 25 m vedľa. Tretia časť Mosta SNP vo `vlastne.py` zakrýva jeho pôdorys. Bez nej hra na moste postaví 95 m vysoký valec.
- **Laná Mosta SNP** sa riadia výškou vozovky (`naMost()`). Po zmene mosta pozrieť `tools/skusky/zboku.py`, príklad je v hlavičke skriptu.
- **Skúšobné obrázky** potrebujú aspoň 14 nakreslených snímok, inak na nich časť stavieb chýba. Nie je to chyba hry.
- **`tools/vydaj.sh` vždy zvýši verziu.** Na zmenu, ktorá do hry nepatrí (napríklad tento súbor), stačí obyčajný commit.
- **Wikimedia:** sťahovať len zmenšeniny (`/thumb/`), originály sťahovanie na 10 minút zablokujú. Ako kontakt majiteľ dovolil uviesť len adresu hry.
- **Licencie údajov:** OSM (ODbL), laserové výšky a ortofoto ÚGKK SR, GKÚ a NLC (CC BY 4.0), Wikidata (CC0). Fotografie do gitu ani do hry nepatria, použitá je len farba.

**Neoverené:** plynulosť na počítači majiteľa, mobil, pohľad na kostoly a hrady počas jazdy po celých tratiach (pozeral som len okolie staníc).

**Odhady, nie overené údaje:**
- farby hradov a kostolov sú určené okom z fotografií s rôznym svetlom
- farby striech kostolov bez fotografie sú z leteckej snímky
- sloh a okná malých kaplniek
- nočné svietenie: ktoré hrady a ako silno

## 7. Požiadavky majiteľa, ktoré inde zapísané nie sú
**Stromy**
- Nesmú byť v areáloch, budovách, na cestách, parkoviskách, v koľajach ani v protihlukových stenách. Kontrolovať celú mapu, nie len nahlásené miesto.
- Nastavenie hustoty stromov musí ostať. Výkon sa riadi nastavením kvality, stromy preto neochudobňovať.

**Objekty**
- Podľa skutočnosti: reálne fotografie, pohľad z ulice, meranie. Nevymýšľať stavby, ktoré tam nie sú (vadili mu nereálne vysielače).
- Robiť hrady a kostoly, ktoré sú blízko trate a vidno ich z vlaku.
- Červené svetlá komínov a vysielačov: slabšia žiara, na vysielači Mních blikať len úplne na vrchu.
- Vlastný model podľa predlohy je v poriadku. Nič sa nekopíruje, voľná licencia predlohy preto netreba.

**Depá a sklady**
- Sklady nie sú depá, ostávajú skladmi alebo slúžia na nakládku a vykládku podľa druhu budovy.
- Oprava v depe je o 50 % lacnejšia.
- V online jazde sa vlak klávesom V neotáča, len pri hre jedného hráča.

**Spolupráca**
- Zmeny iných vlákien neprepísať: zlúčiť ich, alebo majiteľa upozorniť na konflikt. Pred každým nahratím skontrolovať git aj web.
- `src/land.js` podľa možnosti nemeniť, robí na ňom iné vlákno.
- Mapu a trať, zvieratá, ľudí a autá robili iné vlákna.
- Stav písať krátko a jednoducho, po slovensky.
