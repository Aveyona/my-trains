# Plán: obtiažnosť misií

Stav k 29. 12. 2026, verzia hry 0.512.0. **Je to len plán, nič z neho nie je naprogramované.** Čaká sa na odpovede majiteľa na konci.
Pri každom bode je napísané, či ho zadal majiteľ **[Z]**, alebo je to návrh **[N]**.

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
| Chodci, autá a zver na trati | nie [Z] | áno [Z] | áno [Z], častejšie [N] |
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
Kroky 1 až 6 tvoria zadanie, každý sa dá vydať samostatne. Krok 7 je návrh navyše.

### 1. Oprava dnešných chýb [N]
- Odmena v ponuke a odmena zo servera sa budú rátať z rovnakej vzdialenosti. Dnes „Zemplínčania do mesta“ ukazujú 1 800 €, základ zo servera je 1 232 €.
- „Čierny pasažier“ bude medzi udalosťami raz.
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
- Normálna: tak často ako dnes. Náročná: asi dvakrát častejšie. [N]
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
- Misie s viacerými krokmi a Hermes majú vlastný plán v `ludia-auta-zvierata-misie.md`.

## Rozdelenie práce
Kroky 1 až 3 patria oblasti Ľudia, autá, zvieratá, misie. Kroky 4 až 6 sa pred začatím dohodnú s Depom cez koordinátora, aby dvaja nemenili ten istý súbor. Mapa sa nemení.

## Otázky pre majiteľa
1. Je odmena 1× pre ľahkú a 2× pre normálnu v poriadku?
2. Má sa násobiť aj XP? Odporúčam len eurá. S päťnásobným XP by hráči veľmi rýchlo získali všetky oprávnenia a rebríček by stratil zmysel.
3. Majú byť poruchy len v náročnej? Odporúčam áno. Opotrebenie sa bude rátať vždy.
4. Má byť náročná dostupná hneď každému? Odporúčam áno, oprávnenia na ťažšie vlaky ostanú.

Na zváženie: najdrahší rušeň stojí 106 200 €. Základ misie „Krížom cez Slovensko“ je dnes 14 000 €, v náročnej by bol 70 000 €, takže na najdrahší rušeň by stačili dve také jazdy. Trvajú však asi 5 a pol hodiny každá.
