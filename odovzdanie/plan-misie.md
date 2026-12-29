# Plán: lepšie misie

Plán má dve časti. **A. Obtiažnosť** sa robí ako prvá. **B. Nové misie, témy a Hermes** idú po nej, zatiaľ sa neprogramujú.

Stav k 29. 12. 2026, verzia hry 0.512.0. Na otázky na konci majiteľ zatiaľ neodpovedal. Kým odpovie, platia odporúčané hodnoty a dajú sa ľahko zmeniť.
Pri každom bode je napísané, či ho zadal majiteľ **[Z]**, alebo je to návrh **[N]**.

# A. Obtiažnosť

## Čo majiteľ zadal
- Hráč si nastaví obtiažnosť a podľa nej sa násobí odmena.
- **Ľahká:** bez prekážok na trati.
- **Normálna:** s prekážkami, ale s jednoduchým ovládaním vlaku a bez tlačidla bdelosti.
- **Náročná:** odmena 5×, treba kľúč aj tlačidlo bdelosti, na trati sa objavia chodci a podobne.
- Poruchy majú prísť len málokedy a podľa stavu vozidla. Na novom rušni sa nestávajú.

## Tri obtiažnosti
| | Ľahká | Normálna | Náročná |
|---|---|---|---|
| Odmena v eurách | 1× (ako dnes) [N] | 2× [N] | 5× [Z] |
| Štart rušňa | pripravený [N] | pripravený [N, vychádza z „jednoduché ovládanie“] | kľúčom a celým postupom [Z kľúč, N celý postup] |
| Tlačidlo bdelosti | nie [N] | nie [Z] | áno [Z] |
| Chodci, autá a zver na trati | nie [Z] | áno [Z] | áno, rovnako často ako v normálnej [Z] |
| Poruchy podľa stavu | nie [N] | nie [N] | zriedka [Z] |

## Čo hra už má
| Vec | Dnes | Čo chýba |
|---|---|---|
| Kľúč a štart rušňa | Rušne a jednotky majú postup spúšťania, začína sa zámkom riadenia. V jazde online sa spúšťa vždy, dá sa preskočiť. | Pri ľahkej a normálnej vynechať, pri náročnej zakázať preskočenie. |
| Tlačidlo bdelosti | V kabínach je nakreslené a cvakne, nič však nerobí. | Celá funkcia. Skontrolovať, či ho majú všetky kabíny, MUV 69 ho nemá. |
| Prekážky | Chodec so slúchadlami, auto uviaznuté na priecestí, zver, pracovná čata. Prvá prekážka s chodcom alebo autom príde asi po 3 až 7 minútach jazdy, ďalšia asi po 7 až 15. | Riadiť ich obtiažnosťou. |
| Náhodné poruchy | 8 druhov, riešia sa ovládačmi v kabíne. Prídu najskôr po 40 km a len so šancou 12 %. **Nezávisia od stavu, môžu prísť aj na novom rušni.** | Naviazať na stav vozidla. |
| Poruchy zo zanedbania | Ložisko, brzdy, motor, elektrina. Prídu od opotrebenia 60 %, pomôže servis alebo odtiahnutie. Pri brzdách a podvozku sa ráta aj stav vozňov. | Zapínať ich podľa obtiažnosti. |
| Stav vozidla | Server ho ukladá pri vlastných aj požičaných vozidlách (podvozok, brzdy, motor, elektrina). Motor sa opotrebuje asi o 5 % za 100 km. | Nič, použije sa. Vek vozidla hra nemá, rozhoduje opotrebenie. |

## Kroky
Kroky 1 až 6 tvoria zadanie, každý sa dá vydať samostatne. Krok 7 je návrh navyše a nadväzuje naň časť B.

### 1. Oprava dnešných chýb [N] (hotové 29. 12. 2026, čaká na vydanie)
- Odmena v ponuke a odmena zo servera sa budú rátať z rovnakej vzdialenosti. Dnes „Zemplínčania do mesta“ ukazujú 1 800 €, základ zo servera je 1 232 €.
- Dve rôzne udalosti sa volali „Čierny pasažier“. Tá s toaletou bude „Zamknutá toaleta“.
- Pri misii bude napísané, ako dlho trvá.
- **Hráč uvidí:** správnu odmenu a čas ešte pred prijatím misie.
- **Oblasť:** misie.

### 2. Výber obtiažnosti a násobok [Z] (hotové, zapnuté pre všetkých)
Majiteľ zapnutie všetkým schválil 29. 12. 2026. Vypnúť sa dá v administrácii: Misie, záložka so sadzbami, „Ukázať výber obtiažnosti hráčom“. Hodnoty sú v `MYTN_OBTIAZNOST` (`includes/misie-editor.php`). Podiel výpravcu a príplatok za zmenu sa rátajú bez násobku.

- Prepínač Ľahká, Normálna, Náročná pri výbere misie, hra si zapamätá poslednú voľbu.
- Obtiažnosť sa určí pri prijatí a počas jazdy sa nemení. Uloží ju server a odmenu násobí sám, aby sa nedala podvrhnúť.
- Platí pre misie a vlaky z poriadku. Preteky, posun a zmena ostanú, ako sú. [N]
- Násobí sa odmena za jazdu. Odmeny za udalosti a výzvy ostanú rovnaké. [N]
- Násobky pôjdu zmeniť v administrácii. [N]
- **Hráč uvidí:** pri každej misii odmenu už vynásobenú a krátky popis obtiažnosti.
- **Oblasť:** misie. Kým nie sú hotové kroky 3 až 6, prepínač sa hráčom neukáže, inak by dostali 5× odmenu za dnešnú jazdu.

### 3. Prekážky podľa obtiažnosti [Z] (hotové 29. 12. 2026)
- Ľahká: žiadny chodec, uviaznuté auto, zver ani pracovná čata. Vypnú sa aj udalosti so srnkami a snehom na trati. Udalosti vo vozňoch ostanú. [N]
- Normálna aj náročná: tak často ako dnes. Viac by bolo podľa majiteľa už extrémne. [Z, 29. 12. 2026]
- Skutočné vlaky, návestidlá a nehody iných hráčov ostanú vždy, sú spoločné pre všetkých.
- Zranenia sa neukazujú, ako doteraz.
- **Oblasť:** ľudia, zvieratá a misie.

### 3b. Väčšie tresty za zavinené nehody [Z] (hotové 29. 12. 2026)
Majiteľ chce za dopravné nehody väčšie tresty: peniaze, XP a trestné body. Čísla schválil 29. 12. 2026. Sú v `MYTN_TRESTY` (`includes/tresty.php`), skúša ich `tools/skusky/tresty.php`.

| Nehoda, ktorú hráč zavinil | Predtým | Teraz | Trestné body |
|---|---|---|---|
| Auto alebo traktor | 1 500 € a 40 XP | 4 000 € a 300 XP | 3 |
| Motorka alebo nákladné auto | 2 000 € a 50 XP | 5 000 € a 400 XP | 4 |
| Autobus | 2 500 € a 60 XP | 7 000 € a 500 XP | 5 |
| Človek | 3 000 € a 80 XP | 8 000 € a 600 XP | 6 |
| Iný vlak alebo odstavené vozne | 3 000 € a 60 XP | 10 000 € a 800 XP | 6 |
| Navyše za útek z miesta | 3 000 € | 6 000 € a 300 XP | 3 |
| Navyše, ak vlak prešiel návestidlo Stoj | nič | nič | 2 |
| Hráč pešo vojde pod vlak | 4 000 € a 100 XP | bez zmeny | 0 |

Pre porovnanie: bežná misia do 50 km dáva dnes asi 500 až 1 100 € a 250 až 570 XP. Trestné body predtým hra nemala.

- **Vina sa určuje ako dnes:** nehúkal, nebrzdil, išiel rýchlo, prešiel Stoj, ušiel. Kto za nehodu nemôže, nedostane nič a misia mu pokračuje.
- Tresty sú pri každej obtiažnosti rovnaké. Peniaze ani XP nejdú pod nulu a získané oprávnenia sa pre stratu XP neodoberú. Hra si ich pred trestom zapamätá.
- **Od 6 bodov** upozornenie pri výbere misie.
- **Pri 12 bodoch** má hráč na 24 hodín pozastavený preukaz: môže jazdiť voľne, osobné vlaky a údržbu trate, ostatné misie, posun ani preteky nie. Potom sa mu body znížia na 6.
- **Mazanie:** jeden bod zmizne za každých 100 km v dokončených misiách bez zavinenej nehody a jeden za každých 7 dní bez zavinenej nehody.
- Body počíta a ukladá server. Hráč ich vidí v profile a v závere vyšetrovania aj s dôvodom.
- Nehody spred vydania sa spätne netrestajú.
- **Oblasť:** misie a nehody.

### 4. Štart kľúčom [Z] (hotové 29. 12. 2026)
- Ľahká a normálna: rušeň je pripravený, stačí odbrzdiť a pridať ťah.
- Náročná: hráč otočí kľúčom a prejde celý postup, tlačidlo Preskočiť chýba. Čas na spustenie sa pripočíta k odchodu, aby nevzniklo meškanie. [N]
- **Zasahuje do Depa:** postup spúšťania a kabíny.

### 5. Tlačidlo bdelosti [Z] (hotové 29. 12. 2026)
Kláves Z, tlačidlo na obrazovke alebo tlačidlo v kabíne. Časy sú v `src/bdelost.js`.
- Funguje len v náročnej. Keď sa hráč asi 30 sekúnd nedotkne ovládania, rozsvieti sa kontrolka, po 3 sekundách sa ozve tón a po ďalších 4 vlak zabrzdí rýchlobrzdou. [N, časy sa doladia skúšaním]
- Potvrdí sa medzerníkom, rýchlobrzda je na X [Z]. Potvrdí ju aj tlačidlo v kabíne alebo na mobile a každý iný úkon na rušni [Z]: ťah, brzda, smer, húkačka, svetlá, stierače, prepínače, výhybky a vysielačka. Držaný kláves ju potvrdí len raz, otáčanie pohľadu nie. Keď vlak stojí, bdelosť čaká. [N]
- Zásah bdelosti zhorší známku ako každá rýchlobrzda. [N]
- **Zasahuje do Depa:** kabíny, kontrolka a chýbajúce tlačidlá. **Do Zvukov:** výstražný tón.

### 6. Poruchy podľa stavu [Z] (hotové 29. 12. 2026)
Šance sú návrh: do 20 % opotrebenia nič, pri 60 % asi 1 zo 6 jázd, pri 100 % asi 1 z 3.
- Nové alebo opravené vozidlo poruchu nemá nikdy. Navrhujem hranicu opotrebenia 20 %, od nej šanca pomaly rastie. [N hranica]
- Porucha príde na časti, ktorá je opotrebovaná: zlý motor znamená poruchu motora. Najviac jedna za jazdu. [N]
- Rozhoduje stav, ktorý pozná server.
- Vo voľnej jazde ostanú poruchy podľa dnešného nastavenia. [N]
- **Hráč uvidí:** pred náročnou misiou stav vlaku a riziko poruchy, aby ho mohol najprv opraviť.
- **Zasahuje do Depa:** poruchy a stav vozidiel.

### 7. Neskôr: príbeh, ktorý niečo mení [N]
- Súrna zásielka má kratší čas a vyššiu odmenu, ranný spoj ide ráno, zamrznutá trolej je len v zime.
- Náhodné misie dostanú vlastný záver a neúspešná udalosť mierny následok.

## Rozdelenie práce
Kroky 1 až 3 patria oblasti Ľudia, autá, zvieratá, misie. Kroky 4 až 6 sa pred začatím dohodnú s Depom cez koordinátora, aby dvaja nemenili ten istý súbor. Mapa sa nemení.

## Otázky k obtiažnosti
1. Je odmena 1× pre ľahkú a 2× pre normálnu v poriadku?
2. Má sa násobiť aj XP? Odporúčam len eurá. S päťnásobným XP by hráči veľmi rýchlo získali všetky oprávnenia a rebríček by stratil zmysel.
3. Majú byť poruchy len v náročnej? Odporúčam áno. Opotrebenie sa bude rátať vždy.
4. Má byť náročná dostupná hneď každému? Odporúčam áno, oprávnenia na ťažšie vlaky ostanú.

Na zváženie: najdrahší rušeň stojí 106 200 €. Základ misie „Krížom cez Slovensko“ je dnes 14 000 €, v náročnej by bol 70 000 €, takže na najdrahší rušeň by stačili dve také jazdy. Trvajú však asi 5 a pol hodiny každá.

# B. Nové misie, témy a Hermes

**Variácie misií, hotové 29. 12. 2026 [Z].** Hlavná misia má v poli `var` variácie, každá mení len to, čo má vyplnené: druh vlaku, trasu, deň alebo noc, počasie, texty, úlohy a ich poradie. Hra vyberá náhodne, tú istú nedá dvakrát po sebe. Odmena za jazdu je rovnaká, úlohy majú vyjsť podobne. Údaje `data/misie-variacie.json`, hra `src/variacie.js`, server `mytn_hlavna_var`. Nové misie majú mať aspoň dve variácie.

Zadanie z 28. 12. 2026: misie sa opakujú. Hermes ich má náhodne vytvárať, dohliadať na automatické vlaky a ovládať automatické výhybky. K tomu majú pribudnúť témy nižšie. **[Z]**

## Témy [Z]
| Kam patria | Témy |
|---|---|
| Hlavné misie | nakládka a vykládka s posúvaním vlaku, nebezpečný náklad, poštový vozeň, historický vlak, prevoz zvierat, školský výlet |
| Bočné misie | prípojný vlak a prestup, chorý cestujúci, zabudnutá batožina, oneskorenci, spadnutý strom, ručne riadené priecestie |
| Servis trate | starostlivosť o výhybky, oprava troleje, pomalá jazda pri výluke |
| Stále v hre | sprievodca ako parťák, steward s vozíkom, pomoc pri nástupe |
| Výuka | inštruktor v kabíne |

V jednoduchej podobe už hra má prípojný vlak, chorého cestujúceho, školský výlet, dobiehanie vlaku a cestujúceho na vozíku. Tieto sa prerobia, nepridajú sa druhýkrát. Poštový vozeň a parný rušeň hra nemá, tie by patrili Depu.

## Ako to bude fungovať [N]
- Každá téma je hotová stavebná kocka s postavami a pravidlami. Hermes z nich zloží misiu: trasu, vlak, 2 až 4 udalosti, príbeh, rozhovory a záver.
- Misie sa pripravia dopredu, napríklad v noci. Server skontroluje trasu, vlak a čas a odmenu počíta sám, aj s násobkom obtiažnosti. Keď Hermes nejde, ostanú dnešné misie.
- Ako dispečer rozhoduje Hermes len pri meškaní, nehode, výluke alebo plnej stanici. Výhybky stavia server podľa pravidiel a pevná poistka nikdy nepustí dva vlaky proti sebe, ani na príkaz Hermesa.
- Prvé misie schvaľuje majiteľ v administrácii: vidí trasu, vlak, udalosti a texty a dá Schváliť, Upraviť alebo Zahodiť. Až potom ich vidia hráči. **[Z]**
- Misie budú pokojné aj napínavé. **[Z]** V každej dávke asi polovica takých a polovica takých, pri misii bude napísané, aká je. [N]
- Misie sú spoločné pre všetkých hráčov, aby stačilo málo volaní AI. [N, vychádza zo „šetrne“]
- Obtiažnosť platí aj pre tieto misie. Spadnutý strom je prekážka na trati, v ľahkej teda nebude.

## Cena AI
Majiteľ chce šetriť, limit neurčil. **[Z]** Výpočet je odhad pre model gemini-3.8-flash, ktorý My Hermes používa dnes. Podľa cenníka Google (ai.google.dev/pricing, pozreté 29. 12. 2026) stojí od 1. 1. 2027 milión vstupných tokenov 1,50 $ a výstupných 7,50 $, do konca roka polovicu.

| Čo | Volaní za mesiac | Odhad za mesiac |
|---|---|---|
| Nové misie: raz týždenne jedno volanie, 5 misií naraz, s rezervou na opravy | 10 (asi 6 000 tokenov dnu, 8 000 von) | 0,70 $ |
| Dispečer pri meškaní a nehodách (až krok 12) | najviac 100 (asi 2 000 dnu, 1 000 von) | 1,10 $ |

- **Pevný strop 3 $ za mesiac** pre misie a dispečera spolu. [N] Pred každým volaním server spočíta, čo sa už minulo. Po dosiahnutí stropu sa AI do konca mesiaca nevolá, hrajú sa už schválené a dnešné misie a vlaky riadia pevné pravidlá.
- Hráč svojou hrou volanie pre misie nikdy nespustí, takže viac hráčov cenu nezvýši.
- Strop pôjde zmeniť v administrácii. Skutočnú spotrebu ukáže prehľad v My Hermes.
- Vyšetrovanie havárií už dnes používa AI s vlastným limitom 150 volaní za deň a do tohto stropu sa neráta.

## Poradie po obtiažnosti [N]
8. Misie s viacerými krokmi a prvé tri kocky: sprievodca ako parťák, prípojný vlak, nakládka a vykládka.
   - **Viac krokov (hotové 29. 12. 2026):** hlavná misia má v administrácii zapínač „Úlohy sú kroky príbehu“, náladu a druhý záver. Úlohy idú po poradí a rozložia sa na celú trasu (`src/kroky.js`). Splnené si zapisuje server, za všetky je odmena za jazdu o 25 % vyššia (`MYTN_KROKY_BONUS`) [N]. Štyri hotové misie sú v `data/misie-kroky.json`. Skúša to `tools/skusky/kroky.php` a `narocna.mjs … kroky`.
   - **Sprievodca ako parťák (hotové 29. 12. 2026):** `src/partak.js`. V osobnej misii online má sprievodca meno, hlási dianie vo vozňoch a pýta sa: počkať na oneskorenca (prerobené dobiehanie vlaku), postáť dlhšie, zahúkať deťom, čo povedať pri meškaní. Odpovede menia odchod a spokojnosť cestujúcich a tá počet ľudí, ktorí ďalej nastúpia. Peniaze navyše nedáva, server stráži najvyšší počet cestujúcich ako doteraz. Skúša to `narocna.mjs … partak`.
   - **Prípojný vlak (hotové 29. 12. 2026):** `src/pripoj.js`. Prerobená úloha „Prípoj nečaká“: prípoj je skutočný osobný vlak z cestovného poriadku, hráč musí prísť aspoň minútu pred jeho odchodom a postáť 20 s, kým ľudia prestúpia. Keď ujde, sprievodca povie, kedy ide ďalší. Naopak, sprievodca sa opýta, či počkať na vlak, z ktorého chcú ľudia prestúpiť k hráčovi. Misie „Posledný prípoj“ a „Prvý deň sprievodcu“ sú v `data/misie-pripoj.json`. Skúša to `narocna.mjs … pripoj`.
   - **Nakládka a vykládka s posúvaním vlaku (hotové 29. 12. 2026):** `src/pristavenie.js`, napojené v `src/praca.js`. Vlak so 4 až 8 nákladnými vozňami sa nakladá na 2 časti, dlhší na 3. Stroj má jedno stanovište, po každej časti hráč popotiahne vlak o dĺžku časti (tolerancia 5 m pred a 4 m za). Ak pred vlakom po návestidlo niet miesta, vlak sa pred začiatkom misie pristaví ďalej vzadu, inak sa nakladá naraz ako predtým. Naraz sa nakladajú aj autá na autovozňoch a vlaky s menej ako 4 vozňami, zásobník na nakladacej koľaji ostal bez zmeny. Skúša to `narocna.mjs … nakladka`.
9. Hermes skladá misie z hotových kociek.
10. Spadnutý strom, ručne riadené priecestie, chorý cestujúci, výluka s pomalou jazdou.
   - **Hotové 29. 12. 2026.** Úlohy na trati sú v `src/trat-ulohy.js` a prídu ako bežné mimoriadne udalosti v každej jazde, dajú sa použiť aj ako krok misie. Miesto si vyberú na ceste vlaku mimo staníc, tunelov a mostov, strom len tam, kde pri koľaji naozaj rastú stromy.
   - Strom: zastaviť najviac 180 m pred ním, čata ho píli 45 s. V ľahkej misii nie je (`PREKAZKY`, `MYTN_PREKAZKY`).
   - Priecestie: zastaviť najviac 150 m pred ním, počkať 9 s na zastavenie áut, zahúkať a prejsť najviac 20 km/h.
   - Výluka: najviac 30 km/h na 700 m, kým úsek neprejde celý vlak. Pri trati sú návesti predzvesť, Z a K.
   - Chorý cestujúci (`src/chory.js`): sprievodca sa opýta, či hľadať lekára vo vlaku (nájde sa v 6 z 10 prípadov), alebo hneď volať sanitku. Prudké brzdenie stav zhoršuje. [N] Čísla sú návrh.
   - Skúša to `narocna.mjs … trat`, `tratobr` (snímky) a `chory`.
11. Lepšie pravidlá pre automatické vlaky a výhybky na serveri.
12. Hermes ako dispečer.
13. Ostatné témy: nebezpečný náklad, poštový vozeň, historický vlak, prevoz zvierat, školský výlet, zabudnutá batožina, oneskorenci, výhybky, trolej, steward, pomoc pri nástupe, inštruktor.

## Otázky k novým misiám
Majiteľ odpovedal 29. 12. 2026: prvé misie chce schvaľovať sám, majú byť pokojné aj napínavé, limit na AI nevie a chce to šetrne. Otvorené ostáva len to, kedy pôjdu misie do hry bez schvaľovania. Kým to nepovie, schvaľuje všetky.
