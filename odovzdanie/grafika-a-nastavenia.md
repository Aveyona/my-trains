# Odovzdanie: grafika, výkon a nastavenia

Stav k 29. 12. 2026. Posledná verzia z tejto časti je 0.468.0, na webe aj v gite je už 0.507.0 od iných vlákien. Všeobecné pravidlá sú v `CLAUDE.md`, plán v My Notes v poznámke `plan-my-trains` (časť „Vyššie FPS“). Tu je len to, čo inde nie je.

Pri každom bode je napísané, či ide o požiadavku majiteľa, alebo len o môj návrh či odhad. Toto vlákno robilo aj online, server premávky, ekonomiku a základ misií. Stručne sú na konci časti 3.

## 1. Čo je hotové
- **Balíky krajiny a trate** (0.439.0, 0.441.0, 0.457.0): povrch zeme, steny, strechy, stromy v diaľke, štrk, koľajnice, podvaly, stožiare, drôty, lampy, rieky, jazerá a domy nablízku aj s tieňmi ležia v spoločných zásobníkoch na karte. Štvorec krajiny sa len pridá alebo odoberie. V Žiline kleslo kreslenie z 579 príkazov na snímku asi na 320 (0.439.0), voda a blízke domy ubrali ďalej v porovnávacej scéne z 342 na 270 (0.457.0).
- **Kreslenie bez čakania** (`src/lenive.js`): vec sa nakreslí, až keď má karta pripravený program. Od 0.468.0 sa každý program raz nanečisto použije už pod obrazovkou načítania.
- **Koniec zamŕzania pri načítaní stanice** (0.450.0, na webe od 0.451.0): časovač pre pozadie (`pozadie` v `src/main.js`) po pomalej snímke dobiehal desiatky krokov naraz a stavbou krajiny hru zastavil až na 21 sekúnd. Po oprave bolo najdlhšie zaseknutie asi 0,6 s.
- **Menej blikania okien a pásov na domoch** (0.424.0), odraz vzdialenej vody sa obnovuje zriedkavejšie (0.430.0), menej druhov programov karty (0.420.0).
- **Nastavenia v menu, karta Grafika:** detaily Nízka, Stredná, Vysoká, Plné a Vlastné (posúvače na dohľad a hustotu stromov), dohľad stromov, ostrosť obrazu, tiene. Na dotykovom zariadení je predvolená Nízka, inak Plné. Bez grafickej karty hra upozorní a zapne Nízku (`src/karta-grafiky.js`).

### Namerané na PC majiteľa (Žilina, 120 km/h, 28. 12.)
| Verzia | Snímka |
|---|---|
| 0.438.0, dopoludnia | 9,6 až 9,9 ms |
| 0.439.0, dopoludnia | 8,1 až 8,8 ms |
| 0.456.0 aj 0.457.0, okolo 13:40 na voľnejšom počítači | 4,8 až 6,1 ms |

Porovnávať sa dajú len merania tesne po sebe. Na vyťaženom počítači mala tá istá hra aj 17 ms. Prínos verzie 0.457.0 sa na tomto PC namerať nedal.

### Pamäť (0.485.0, Žilina, testovací prehliadač v malom okne)
| | Plné | Nízka |
|---|---|---|
| Pamäť karty | asi 1,76 GB | asi 0,62 GB |
| RAM hry (hrubý údaj prehliadača) | asi 1,2 GB | asi 1,1 GB |

## 2. Čo je rozrobené
Nič. Žiadna zmena nečaká na zlúčenie ani na nahratie. Vetvy `fps-baliky`, `fps-rad` a `fps-zahriatie` na GitHube sú celé v hlavnej vetve (overené 28. 12.) a dajú sa zmazať. Z môjho prostredia sa vetvy na GitHube mazať nedajú, majiteľ o nich vie.

## 3. Čo má nasledovať
Nič z toho nie je začaté.

### Dve verzie grafiky, PC a mobil (zadal majiteľ 28. 12.)
**Čo chce majiteľ:** dve verzie grafiky, jednu pre PC a jednu pre mobil, s jednoduchým nastavením. Na PC má byť krásna, napríklad s viac objektmi, a nemá sa obmedzovať kvôli pamäti.

**Môj návrh, na ktorý ešte neodpovedal.** Jedna hra a jedna voľba Grafika: Automaticky, Mobil, Tablet a slabší PC, PC, PC Ultra. Doterajšie nastavenia hráčov previesť, Vlastné posúvače nechať. Hodnoty Ultra sú odhad a treba ich doladiť meraním:

| | Mobil (dnešná Nízka) | PC (dnešné Plné) | PC Ultra |
|---|---|---|---|
| Dohľad krajiny | 800 m | 2,6 km | 4 km |
| Hustota stromov a kríkov | 55 % | 125 % | 180 % |
| Podrobné stromy | do 45 m | do 185 m | do 350 m |
| Povrch zeme pri trati | 512 bodov | 1024 bodov | 2048 bodov |
| Tiene | vypnuté | do 330 m | do 600 m |
| Autá v okolí | 35 | 150 | 220 |
| Ostatné vlaky | 2 | 8 | 12 |

Poradie: 1. nová voľba s automatickým rozpoznaním, 2. Ultra po častiach (stromy a dohľad, potom povrch a tiene) a po každej zmerať, 3. menej RAM pre mobil. Brzdí procesor, karta je skoro nečinná (asi 2 ms), preto pridávať hlavne stromy, tiene a ostrosť, autá a vlaky menej.

### Čo z plánu ostáva pre túto oblasť
1. **Zastavenia obrazu, príčina neznáma.** Za jazdy ojedinele 0,2 až 2 s, na vyťaženom PC až 12 s.
   - V jednom z nich karta neodpovedala skoro 5 s, hoci od poslednej odpovede nedostala nič na kreslenie ani presun údajov (menšie príkazy som nezapisoval).
   - Skúška programov pri načítaní (0.468.0) ich celkom neodstránila a jej prínos nemám dokázaný.
   - Vylúčené: maľovanie obrázkov povrchu a displejov (`src/platno.js` ho necháva na procesor). Prázdna stránka bez hry mala za 100 s jediné zdržanie 0,15 s.
   - Raz zastal na 5,4 s aj samotný výpočet, časť teda môže robiť zaťažený počítač.
   - Ďalší krok: zmerať na voľnom PC bez iných kariet a testov.
2. **Pamäť karty** po balíkoch stúpla. Podľa posledného merania pribudlo asi 260 MB na obrázkoch povrchu a 120 MB na tvaroch. Zásobníky si držia miesto dopredu: `VR`, `HN` a veľkosti pri `new Balik` v `src/baliky.js`. V pláne je číslo 1,37 → 1,84 GB zo staršieho merania.
3. **RAM na mobile:** pri nízkych detailoch takmer rovnaká ako pri plných. Tipujem mapové údaje, overené to nie je.
4. **Kreslenie, 2. časť:** autá, kabína, cesty a priecestia nablízku.
5. **Stavanie krajiny v samostatných vláknach procesora.** Krajina berie asi 1,3 ms z výpočtu 3,7 ms, zisk bude najviac asi 1 ms a menšie výkyvy. Je to veľký zásah do `src/land.js`.
6. **Autá a ľudia na ďalšom jadre:** najmenší zisk, sú prepletené s nehodami, parkovaním a priecestiami.
7. Zmerať prípravu programov karty po reštarte PC. Majiteľ reštart nechcel riešiť, nepýtať si ho.
8. E5 v Map editore spomína meranie výkonu, skúšobnú jazdu z editora majiteľ nechce.

### Online, server a hráči (toto vlákno, okrem grafiky)
- **Neskôr:** spoločné akcie hráčov a kariéra výpravcu. Majiteľ ich chcel len zapísať.
- **Neoverené:** skutočná registrácia nového hráča z hry (e-mail aj Google), dvaja hráči naraz pri jednej točni, či oprava v depe strhne polovičnú cenu.
- **Mobil a tablet** nemám vyskúšané na skutočnom zariadení. Majiteľ povedal, že ich vyskúša sám a napíše.

## 4. Kde čo je
| Súbor | Obsah |
|---|---|
| `src/baliky.js` | balíky: `Baliky` (krajina), `BalikTrate` (trať), `Hladiny` (voda), `Les` (stromy v diaľke), `Hromada` (rovnaké veci) |
| `src/zlej.js` | `kluc()`: ktoré časti sa smú kresliť spolu |
| `src/lenive.js` | čo sa nakreslí, čo počká, skúška programov (`zahrej`) |
| `tools/zostav.mjs` | úpravy knižnice Three.js pri zostavení (zoznam `ZMENY`) |
| `src/land.js` | stavba krajiny, `groundMat` (povrch), `lodOf` (podrobnosť podľa vzdialenosti) |
| `src/voda.js`, `src/prud.js` | hladiny, odraz, prúd |
| `src/tiene.js`, `src/sky.js`, `src/zrkadla.js`, `src/nature.js` | tiene, obloha a svetlo, zrkadlá, stromy a tráva |
| `src/main.js` | `QUAL` (hodnoty detailov), `quality()` (použije ich), `usporit()` (automatické šetrenie), `pozadie` (beh zakrytého okna) |
| `src/menu.js`, `src/karta-grafiky.js` | obrazovka nastavení, rozpoznanie karty |
| `server/premavka/`, `src/online.js`, `includes/online.php`, `includes/server.php` | server premávky a online |
| `server/mapy/`, `tools/mapy/` | vlastné mapové údaje |

Nastavenia hráča sú v prehliadači pod `mytn_` (`detaily`, `vlastne`, `stromyD`, `tiene`, `ostrost`).

**Skripty** sú v súkromnom hedlajner-my v `tools/my-trains-skripty` (README s popisom): `pmx.py` výpočet, `kres.py` kreslenie, `zoz5.py` počet príkazov, `vram2.py` pamäť, `spj.py`, `spl.py`, `spn.py`, `spt.py`, `spw.py` porovnanie obrazu s balíkmi a bez nich, `blik.py` blikanie, `nan3.py` chodci a autá.

## 5. Na čo si dať pozor
- **Skryté originály:** pôvodné objekty v štvorci majú `visible = false` a kreslí ich balík. Kto ich znova zapne, nakreslí ich dvakrát. Ak sa nová vec v štvorci hýbe, svieti alebo mení, do balíka nesmie: vynechajú sa priesvitné veci a vlastné shadery, ostatné ošetri v `dom()` alebo `vezmi()`.
- **Skupina s `nic = true`** sa pri kreslení preskočí celá. Keď do nej za jazdy niečo pridáš mimo `G.add`, nastav `nic = false`, inak sa to ukáže až o chvíľu.
- **Povrch v balíku:** plátna štvorca sa po vložení vynulujú, aby uvoľnili pamäť. Masku potrebuje voda, tá ostáva. Štvorce s tunelom do balíka nejdú.
- **`tools/zostav.mjs`:** po zmene verzie Three.js sa zostavenie zastaví, ak nenájde pôvodný text. Treba upraviť `ZMENY`, nie ich vyhodiť.
- **Map editor** balíky nepoužíva, štvorce v ňom ostávajú samostatné. Zmenu krajiny skontroluj aj tam.
- **Pri zrýchľovaní** skontroluj počet áut a chodcov (`nan3.py`). Vo verziách 0.413 až 0.415 chodci zmizli, lebo som použil názov poľa, ktorý už mal iný význam.
- **Pred novou úpravou over, či ju hra už nemá.** Raz som napísal zlučovanie krajiny, ktoré už existovalo.
- **Meranie FPS:** v testovacom prehliadači bez karty sa FPS zmerať nedá, len počet príkazov a výpočet. Skutočné čísla sú z Chrome na PC majiteľa vo vlastnej karte bez prihlásenia. Zakryté okno snímky nekreslí, výsledok je potom skreslený. Ťažké testy spúšťať po jednom, plné detaily si v testovacom prehliadači vezmú asi 6 GB pamäte.
- **Odhady zrýchlenia** mi vychádzali príliš optimisticky. Sľubovať až po meraní.

## 6. Požiadavky majiteľa, ktoré inde zapísané nie sú
**Grafika a výkon**
- FPS zvyšovať za každú cenu, najlepší možný výkon, najradšej s využitím viacerých jadier procesora.
- Viac pamäte sa použiť môže, ak to zlepší FPS.
- Pekná grafika na PC sa nemá obmedzovať kvôli pamäti ani kvôli mobilu.
- Neriešiť s ním stav jeho počítača, reštarty ani zatváranie okien. Riešiť hru.
- Sneh nechať podľa skutočnosti, tak ako je teraz.

**Hra a ekonomika**
- Misie, XP, body a peniaze len v jazde online. Po použití cheatu (napríklad 666) sa prestanú počítať.
- Farby, texty a graffiti sú platené a každý hráč má vlastný vzhľad vlaku.
- Nechce: školenie rušňovodiča, vlastnú firmu hráča ani ďalšie rebríčky a týždenné výzvy.
- Po zmene ovládania upraviť aj klávesy v pomocníkovi F1.

**Spolupráca**
- Hlavne nič neprepísať, na projekte robí viac vlákien. Rušne, objekty a prírodu, budovy a ľudí robili iné vlákna.
- Otestované zmeny nahrávať hneď, nepýtať sa. Robiť len rýchle kontroly, hru vyskúša sám.
- Pri návrhoch chce očíslovaný zoznam, odporúčanie a často aj odhad času. Postupovať po krokoch.
- Hovoriť pravdivo, čo sa zmeralo a čo je odhad, aj keď zmena nepomohla.
- Pod jeho účtom nejazdiť, nenakupovať a nepísať do chatu.
