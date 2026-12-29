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

### 1. Oprava dnešných chýb [N]
- Odmena v ponuke a odmena zo servera sa budú rátať z rovnakej vzdialenosti. Dnes „Zemplínčania do mesta“ ukazujú 1 800 €, základ zo servera je 1 232 €.
- Dve rôzne udalosti sa volali „Čierny pasažier“. Tá s toaletou bude „Zamknutá toaleta“.
- Pri misii bude napísané, ako dlho trvá.
- **Hráč uvidí:** správnu odmenu a čas ešte pred prijatím misie.
- **Oblasť:** misie.

### 2. Výber obtiažnosti a násobok [Z]
- Prepínač Ľahká, Normálna, Náročná pri výbere misie, hra si zapamätá poslednú voľbu.
- Obtiažnosť sa určí pri prijatí a počas jazdy sa nemení. Uloží ju server a odmenu násobí sám, aby sa nedala podvrhnúť.
- Platí pre misie a vlaky z poriadku. Preteky, posun a zmena ostanú, ako sú. [N]
- Násobí sa odmena za jazdu. Odmeny za udalosti a výzvy ostanú rovnaké. [N]
- Násobky pôjdu zmeniť v administrácii. [N]
- **Hráč uvidí:** pri každej misii odmenu už vynásobenú a krátky popis obtiažnosti.
- **Oblasť:** misie. Kým nie sú hotové kroky 3 až 6, prepínač sa hráčom neukáže, inak by dostali 5× odmenu za dnešnú jazdu.

### 3. Prekážky podľa obtiažnosti [Z]
- Ľahká: žiadny chodec, uviaznuté auto, zver ani pracovná čata. Vypnú sa aj udalosti so srnkami a snehom na trati. Udalosti vo vozňoch ostanú. [N]
- Normálna aj náročná: tak často ako dnes. Viac by bolo podľa majiteľa už extrémne. [Z, 29. 12. 2026]
- Skutočné vlaky, návestidlá a nehody iných hráčov ostanú vždy, sú spoločné pre všetkých.
- Zranenia sa neukazujú, ako doteraz.
- **Oblasť:** ľudia, zvieratá a misie.

### 4. Štart kľúčom [Z]
- Ľahká a normálna: rušeň je pripravený, stačí odbrzdiť a pridať ťah.
- Náročná: hráč otočí kľúčom a prejde celý postup, tlačidlo Preskočiť chýba. Čas na spustenie sa pripočíta k odchodu, aby nevzniklo meškanie. [N]
- **Zasahuje do Depa:** postup spúšťania a kabíny.

### 5. Tlačidlo bdelosti [Z]
- Funguje len v náročnej. Keď sa hráč asi 30 sekúnd nedotkne ovládania, rozsvieti sa kontrolka, po 3 sekundách sa ozve tón a po ďalších 4 vlak zabrzdí rýchlobrzdou. [N, časy sa doladia skúšaním]
- Potvrdí sa klávesom, klikom na tlačidlo v kabíne alebo tlačidlom na mobile. Potvrdením je aj každá zmena ťahu, brzdy a húkanie. Keď vlak stojí, bdelosť čaká. [N]
- Zásah bdelosti zhorší známku ako každá rýchlobrzda. [N]
- **Zasahuje do Depa:** kabíny, kontrolka a chýbajúce tlačidlá. **Do Zvukov:** výstražný tón.

### 6. Poruchy podľa stavu [Z]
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
- Obtiažnosť platí aj pre tieto misie. Spadnutý strom je prekážka na trati, v ľahkej teda nebude.

## Poradie po obtiažnosti [N]
8. Misie s viacerými krokmi a prvé tri kocky: sprievodca ako parťák, prípojný vlak, nakládka a vykládka.
9. Hermes skladá misie z hotových kociek.
10. Spadnutý strom, ručne riadené priecestie, chorý cestujúci, výluka s pomalou jazdou.
11. Lepšie pravidlá pre automatické vlaky a výhybky na serveri.
12. Hermes ako dispečer.
13. Ostatné témy: nebezpečný náklad, poštový vozeň, historický vlak, prevoz zvierat, školský výlet, zabudnutá batožina, oneskorenci, výhybky, trolej, steward, pomoc pri nástupe, inštruktor.

## Otázky k novým misiám
1. Má prvé misie od Hermesa schvaľovať majiteľ a neskôr pôjdu do hry samy?
2. Majú byť spoločné pre všetkých, alebo každému hráčovi na mieru? Odporúčam začať spoločnými.
3. Aký je mesačný limit na AI pre hru?
4. Majú byť misie skôr pokojné, alebo napínavé?
