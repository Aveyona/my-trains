# My Trains ako engine pre ďalšiu hru, rozhranie verzia 1

Iná hra (napríklad My Planes) môže použiť svet, let, účty a eurá z My Trains. Prihlási sa skôr, než sa načíta `assets/trains.js`. Bez prihlásenej hry beží My Trains ako vždy.

```js
window.MYTN_HRA = {
  id: 'planes',
  nacitanie(nac) {},
  menu(el, e) { if (e.verzia !== 1) return null; return { skonci: 'Skončiť lietanie' }; },
};
```

- `nacitanie(nac)`: úprava načítacej obrazovky (trieda `Nacitanie` v `src/nacitanie.js`).
- `menu(el, e)`: volá sa raz, keď je hlavné menu v stránke. Prvky s `data-m` a `data-s` sa smú skryť, nie zmazať, engine ich číta. Vrátiť môže `skonci`, nápis tlačidla na ukončenie jazdy.

- `vzdialenost`: násobok vzdialenosti kreslenia 1 až 4, nižší sa berie ako 1. Použije sa len pri kreslení, do spoločných nastavení sa neuloží, a výsledok je najviac 7 000 m.
- `pohladMenu: 'choc'`: za hlavným menu krúži kamera okolo Predného Choča a z čistiny štartujú rogalisti (`src/choc-menu.js`), hra sa načíta pri stanici Lisková zastávka. Bez poľa je za menu vlak v stanici.
- `sam()`: pravda = jazda alebo let je pre jedného hráča (My Planes: Voľné lietanie áno, Lietať online nie). Engine vtedy neposiela jeho polohu a skutočných hráčov nezobrazí ani na mape; počítačové postavy, vlaky podľa poriadku a platby idú ďalej. Bez prihlásenia sa dá začať pešo na letisku (`e.letisko.letiet`, `e.letisko.choc.letiet`), online časť vtedy nebeží vôbec. Keď hra `sam()` má a vráti nepravdu, hráč hrá online: ostatní ho vidia počas jazdy či letu vždy, aj keď má na mape vypnuté „ukazovať ma“.
- `trojkolka()`: vlastné motorové rogalo na let z letiska, `{ letove: { vz, vl, sto } }` (odlepenie, cestovná rýchlosť a stúpanie v m/s) alebo `null` pre požičané z letiska. Číta ho `Let` v `src/rogalo-let.js`, model v lete je zatiaľ spoločný (`RogaloModel`).
- `stroj()`: vetroň, lietadlo alebo vrtuľník na let z letiska, `{ druh: 'vetron' | 'lietadlo' | 'vrtulnik', id, n, letove, model(scene) }` alebo `null`. `letove`: `pad`, `let`, `vne` v km/h, `sto` a `kles` v m/s, `klz`, `kg`, `mtow`, `hp`, `klapky`, `podvozok` (`'pevny'` alebo `'zatahovaci'`). Model má `G`, `daj(T, dt, zem)`, `uprac()`, voliteľne `oci` [x, y, z] a `kabina(b)` na pohľad pilota; v `T` dostane aj `ot`, `br`, `kl`, `pod`. Vetroň štartuje aerovlekom (`LetVetron`, `src/let-vetron.js`), lietadlo a vrtuľník zo stojiska (`src/let-lietadlo.js`). Klávesom smeru (R) sa vysúvajú brzdy vetroňa, klapky lietadla a prepína visenie a let vpred vrtuľníka.
- `rogalo()`: závesné rogalo na let, `{ letove, kolieska, model(scene) }` alebo `null` pre predvolené. `kolieska` = má kolieska na hrazde: kto pri dosadnutí nedrží brzdu, pristane na brucho (`T.brucho` = 1) a dokotúľa sa. `letove` sú vlastnosti krídla pre `krokKridla` (`src/lietanie.js`), `model` vráti potomka `ZavesModel`. Prístroje v kokpite (`src/let-kokpit.js`) určuje pole `trieda` modelu: 1 až 5, `'retro'` alebo `'motor'`, v kokpite sa ukáže všetko zo skupiny `kr`.
- `predvolba()`: počasie, ktoré platí len tomuto hráčovi, alebo `null` pre živé. Tvar `{ id, rok, den, hod, obl, sivo, vis, dazd, sneh, burka, w: [východ, juh] m/s, hmla: null alebo { nad, hust } }`. Engine ju číta v každom kroku a zmenu spozná podľa toho, že dostal iný objekt, preto rovnaká voľba musí vracať ten istý. Čísla v ňom (okrem `id`, `rok`, `den` a `hod`) sa smú priebežne prepisovať, engine k nim obraz plynulo dotiahne; takto sa počasie mení počas hry. Hodina a obdobie menia len oblohu a krajinu, spoločný čas, ľudia a premávka idú ďalej. Keď hra funkciu má, na Prednom Choči sa nezapína pevné leto ani južný vietor; `e.letisko.choc.vietorStart()` vráti `{ w, text, ok, dovod }`, aby pilot vedel o vetre pred štartom.
- `predvolbaLet()`: to isté pre let v tvare editora počasia (`src/planes/pocasie-mapa.js`): vietor, termika a objekty; `null` = živé počasie.
- `dym()`: farba akrobatického dymu `'#rrggbb'`, alebo `null`, keď ho hráč nemá kúpený. Platí pre každý stroj a farba sa môže medzi letmi zmeniť, preto sa číta pri zapnutí dymu. Zapína sa klávesom F alebo tlačidlom v paneli letu a vidia ho aj ostatní hráči.

- `vopred()`: volá sa pri každej snímke v hlavnom menu, keď sa nič nenačítava. Hra si tu po malých krokoch pripraví vlastnú halu alebo obraz; kedy a ako často, rozhoduje sama. Keď chýba, pripravuje sa vlakové depo.
- `sutaz(id)`: doplnok panela chodca na štartovisku `id` ako `{ text, volby: [{ t, f }] }` alebo `null`. Engine ho pridá k panelu na štarte (src/choc.js, `pesi`). My Planes ním na Veľkom Choči ponúka prihlášku do súťaže o dolet a rebríček (src/planes/sutaz.js, server includes/planes-sutaz.php). Text musí byť ošetrený cez `esc`.
- `poloha(m)`: engine za letu v každom kroku ohlási polohu `{ lo, la, nm }` (src/rogalo-let.js, `ohlas`). My Planes podľa nej potvrdzuje otočné body súťaže na trati.
- `bezDoletu()`: pravda = let z letiska nemá hranicu doletu (súťažný prelet cez letiská), `odLetiska()` vtedy vracia 0.
- `let(co, u)`: engine ohlási let. `('start', { stroj, lo, la, nm })` pri odlepení od zeme, `('koniec', { pristal, lo, la, nm, m, max, s })` po lete: `pristal` 1 = riadne pristátie, `naraz` = prečo sa let skončil núdzovo (`'strom'`, `'les'`, `'dom'`, `'voda'`, `'kolaj'`, `'svah'`, `'rogalo'`) alebo `''`, `m` nalietané metre, `max` najvyššie m n. m., `s` sekundy vo vzduchu. Každý vzlet je nový let.

Funkcie sú nepovinné. Chyba v nich sa vypíše do konzoly a spustenie pokračuje.

Hra môže pred načítaním enginu nastaviť aj `window.MYTN_PRED = (pokracuj) => …`. Engine sa začne sťahovať, až keď hra zavolá `pokracuj()`. My Planes tak na vlastnej adrese najprv prevezme nastavenia z adresy vlakov (`src/planes/most.js`), čaká najviac 1,5 s.

## Čo hra dostane v `e`

| Názov | Čo to je |
|---|---|
| `verzia` | číslo rozhrania |
| `cfg` | údaje stránky a hráča (`window.MYTN_CONFIG`) |
| `cas()` | spoločný čas hry v sekundách (Unix), rovnaký pre všetkých hráčov; pred načítaním hry čas počítača |
| `esc(text)` | text bezpečný do HTML |
| `store.get(kľúč, predvolené)`, `store.set(kľúč, hodnota)` | nastavenia v prehliadači |
| `touch` | dotykové zariadenie |
| `toast(text, druh)` | hláška na obrazovke, druh `bad` je chyba |
| `THREE` | Three.js, ktoré používa engine |
| `stav` | stav hry: `ready` = načítaná, `run` = práve sa hrá |
| `letisko` | `letisko.letiet()` letisko Lisková, `letisko.letiska` zoznam letísk, z ktorých sa dá letieť cez `letisko.letiet(id)` (kým chýba, platí len Lisková bez `id`), `letisko.choc.letiet()` Predný Choč |
| `otvorMenu()`, `zavriMenu()` | hlavné menu |
| `letiska()` | prísľub so zoznamom letísk pre prihláseného hráča: `id`, `n` názov, `cena`, `ja` = je jeho, `caka` = dni do začiatku predaja |
| `imperium(druh, id)` | otvorí Moje impérium na mape pri danom mieste, napríklad `('letisko', 'kosice')`, len pre prihláseného |
| `app`, `renderer`, `cam` | prvok hry, vykresľovač Three.js a kamera |
| `svetla(kamera)` | nastaví svetlá a tiene pre vlastnú scénu |
| `nacitanie` | načítacia obrazovka: `otvor(text)`, `stav(podiel, text)`, `dych()` prísľub po prekreslení, `zavri()`, `on` |
| `posli(url, telo)` | požiadavka na server za prihláseného hráča, chyba má text pre hráča |
| `peniaze(profil)` | prepíše profil hráča a kartu s eurami v menu |
| `suma(eur)` | eurá ako text |
| `snd` | zvuky, platí až po načítaní hry |
| `obraz({ krok(dt), kresli(), zavri() })`, `obraz(null)` | `dt` je najviac 0,1 s; pri chybe engine zavolá nepovinné `zavri()` a vráti hráča do menu; hra preberie celý obraz, engine dovtedy nič nekreslí, neposúva a nečíta klávesy; `null` ho vráti |

## Pravidlá

- Hra skontroluje `e.verzia`. Keď ju nepozná, menu neupraví.
- `e.letisko` čítaj až vtedy, keď platí `e.stav.ready`. Skôr skončí chybou.
- Hra volá engine, engine o konkrétnej hre nič nevie.
- Three.js nebaľ do súboru, ktorý beží v hre, použi `e.THREE`.
- PHP: funkcie `mytn_*` volaj len cez `function_exists()`, vlastné funkcie, tabuľky a voľby nech majú vlastnú predponu.
- Nová vec sa do `e` len pridá a zapíše sem. Číslo rozhrania sa zvýši, keď sa niečo zmení alebo odoberie.
