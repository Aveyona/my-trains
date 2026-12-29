# Odovzdanie: ľudia, autá, zvieratá a misie

Stav k 29. 12. 2026. Posledná verzia z tejto časti je 0.465.0 (skúška brzdy), na webe aj v gite je už 0.507.0 od iných vlákien. Všeobecné pravidlá sú v `CLAUDE.md`, plán v My Notes v poznámke `plan-my-trains`. Tu je len to, čo inde nie je.

Pri návrhoch a pravidlách je napísané, čo chcel majiteľ a čo je len môj návrh alebo odhad.

## 1. Čo je hotové
- **Cestujúci:** čakanie na nástupišti, nástup a výstup, život vo vozni, státie v špičke, revízor, čašník, sprievodca, výpravca, výlety, fotografi, cestujúci na vozíku.
- **Železničiari:** posunovači, vozmajster, striedanie rušňovodičov, upratovačky, pochôdzkar, čata na trati, mechanici a bežný deň v depe.
- **Hráč pešo:** chôdza po mape, pohľad tretej osoby, jazda v cudzom vlaku, prestup do iného rušňa, zrážka pešo s vlakom.
- **Zásahy a nehody:** polícia, hasiči, záchranka, colníci, vrtuľník, odťah, náhradný vlak, vyšetrovanie viny.
- **Autá:** modely, svetlá, prednosti, priecestia, parkovanie, majáky. Všetci hráči vidia tie isté autá a ľudí bez posielania údajov.
- **Zvieratá:** hospodárske, lesné, psy, mačky, vtáky, medvede, vlky, zver na trati, sťahovavé husi.
- **Okolie trate:** pole, les, dvory, poštár, smetiari, areály (Thermal Park, elektrárne, Mondi), sklady, zimné ráno, leto.
- **Posledné vydania:** 0.458.0 pracovné oblečenie postáv, 0.465.0 skúška brzdy s vozmajstrom.
- **Misie:** druhy jázd, náhodné misie s príbehom, 74 hlavných a 8 bočných misií v `data/misie-zaklad*.json`, mimoriadne udalosti, editor v administrácii. Základ misií vznikol v inom vlákne, z tejto časti sú udalosti s postavami. Vylepšenie misií je len naplánované.

## 2. Čo je rozrobené
Nič. Žiadna zmena nečaká na zlúčenie ani na nahratie. Vetvy `auta-a-ludia`, `krajsie-auta`, `peso-po-mape` a `zasahy` na GitHube sú celé v hlavnej vetve.

## 3. Čo má nasledovať
Nič z toho nie je začaté.

### Hráči sa vo vlaku nevidia (nahlásil majiteľ 28. 12.)
Príčina je z kódu, s dvoma účtami naraz sa to neskúšalo. Hra posiela polohu hráča, ktorý vstal alebo vystúpil (`poloha()` v `src/peso.js`, pole `pes` v `includes/online.php`), web ju však používa len na kontrolu vzdialenosti. Druhý hráč z nej nič nekreslí. Rušňovodič v cudzom rušni je len figúrka.

Môj návrh opravy, **majiteľ ho ešte nepotvrdil**:
1. postava hráča s menom, vonku, vo vozni aj v kabíne,
2. poloha vo vlaku podľa vozňa a miesta v ňom, nie podľa mapy, inak by postava v idúcom vlaku poskakovala,
3. keď rušňovodič vstane, figúrka na sedadle zmizne,
4. najprv cez web (poloha asi raz za 3 sekundy, pohyb medzi tým dopočítať), potom cez server premávky (`server/premavka/zive.mjs`), ktorý posiela polohu vlakov štyrikrát za sekundu. Pole `pes` sa doň dnes neposiela, `posliZivo()` v `src/online.js` ho vynecháva.

### Lepšie misie a Hermes (zadal majiteľ 28. 12., zatiaľ len plán)
**Čo chce majiteľ:** misie sa opakujú. Hermes ich má náhodne vytvárať, dohliadať na automatické vlaky a ovládať automatické výhybky. Zároveň chce pridať témy zo zoznamu nižšie.

**Môj návrh, na ktorý ešte neodpovedal:**
- Každá téma je hotová stavebná kocka s postavami a pravidlami. Hermes z nich skladá misiu: trasa, vlak, 2 až 4 udalosti, príbeh, rozhovory a záver.
- Misie sa pripravia dopredu, napríklad v noci. Server skontroluje trasu, vlak a čas a odmenu počíta sám. Keď Hermes nejde, ostanú dnešné misie.
- Hermes ako dispečer rozhoduje len pri meškaní, nehode, výluke alebo plnej stanici. Výhybky stavia server podľa pravidiel a pevná poistka nikdy nepustí dva vlaky proti sebe, ani na príkaz Hermesa. AI je na prestavovanie každej výhybky pomalá a môže sa pomýliť.
- Vzor volania AI je v `includes/havarie.php` (`mytn_hav_gemini()`, cez `function_exists`).
- Poradie: 1. misie s viacerými krokmi a prvé tri kocky (sprievodca, prípojný vlak, nakládka), 2. Hermes skladá misie, 3. strom, priecestie, chorý cestujúci, výluka, 4. lepšie pravidlá pre vlaky a výhybky na serveri, 5. Hermes ako dispečer, 6. ostatné témy.

**Otázky, na ktoré treba odpoveď majiteľa:**
- Má prvé misie schvaľovať on a neskôr pôjdu do hry samy?
- Majú byť spoločné pre všetkých, alebo každému hráčovi na mieru? (navrhol som začať spoločnými)
- Aký je mesačný limit na AI pre hru?
- Majú byť misie skôr pokojné, alebo napínavé?

**Témy:**
| Kam patria | Témy |
|---|---|
| Hlavné misie | nakládka a vykládka s posúvaním vlaku, nebezpečný náklad, poštový vozeň, historický vlak, prevoz zvierat, školský výlet |
| Bočné misie | prípojný vlak a prestup, chorý cestujúci, zabudnutá batožina, oneskorenci, spadnutý strom, ručne riadené priecestie |
| Servis trate | starostlivosť o výhybky, oprava troleje, pomalá jazda pri výluke |
| Stále v hre | sprievodca ako parťák, steward s vozíkom, pomoc pri nástupe |
| Výuka | inštruktor v kabíne |

V jednoduchej podobe už hra má: „Prípoj nečaká“ (`presne`), chorého cestujúceho (`lekar`, `infarkt`), školský výlet (skupina na nástupišti a `plynulo`), dobiehanie vlaku a cestujúceho na vozíku. Tieto treba prerobiť, nie pridať druhýkrát. Poštový vozeň a parný rušeň hra nemá.

### Čo z plánu ostáva pre túto oblasť
- Presun áut a ľudí na ďalšie jadro procesora. Robilo ho vlákno pre výkon a zatiaľ ho odložilo: prínos je malý a autá sú prepletené s nehodami, parkovaním a priecestiami.
- Misie cez hranicu do Česka (bod M10d, spolu s mapou a poriadkom).

### Neoverené v skutočnej hre
- skúška brzdy v jazde online (v skúšobnej kópii prešla celá, aj preskočenie a rozjazd uprostred),
- poštár na skutočnom priecestí, pracovníci v areáloch Mara a Mondi, zastávky smetiarov,
- voda od áut v daždi, posledné dve opravy skladov (0.451.0 a 0.453.0),
- nové oblečenie: v depe a v katalógu áno, lesní robotníci, skladníci a hasiči na cvičení nie.

## 4. Kde čo je
| Súbor | Obsah |
|---|---|
| `src/modely/vagony/ludia.js` | telo, hlava, ruky a odev postáv zblízka, `sprievodca()` |
| `src/dav-model.js` | ľahší model davu na nástupištiach a uliciach |
| `src/clen.js`, `src/odev.js` | postava so zoznamom úloh a postoje `POZY`; pracovné oblečenie, prilba, kukla, metla, papier |
| `src/cestujuci.js`, `vovlaku.js`, `stojaci.js`, `revizor.js`, `casnik.js`, `spolucest.js` | cestujúci a ľudia vo vlaku |
| `src/vypravca.js`, `posunovaci.js`, `skuska-brzdy.js`, `striedanie.js`, `mechanici.js`, `zivot-depa.js`, `cata-trat.js`, `pochodzkar.js` | železničiari |
| `src/peso.js`, `zivot.js`, `reakcie.js` | hráč pešo, rozhovory, reakcie na vlak |
| `src/zasah.js`, `nehody.js`, `nasledky.js`, `odtah.js`, `nahradny.js`, `vrtulnik.js` | zásahy a nehody |
| `src/plan-aut.js`, `premavka.js`, `auta.js`, `vozidla.js`, `chodci.js` | spoločný plán áut, cesty, modely, chodci |
| `src/zver.js`, `zver-model.js`, `zver-trat.js`, `zvierata.js`, `krdel.js`, `modely/zvierata` | zvieratá |
| `src/dedina.js`, `pri-domoch.js`, `dvory.js`, `les-praca.js`, `na-poli.js`, `areal-zivot.js`, `expedicia.js`, `zima-rano.js`, `leto.js` | život v okolí |
| `src/misie.js`, `misie-moje.js`, `udalosti.js`, `bocne.js`, `admin-misie.js` | misie v hre a editor |
| `includes/misie.php`, `misie-editor.php`, `udalosti.php`, `kariera.php`, `rozhodca.php` | misie, odmeny a kontrola na serveri |
| `src/katalog.js`, `src/areal.js` | zoznam modelov a areálov v administrácii |

**Nová udalosť** potrebuje záznam v `UDALOSTI` (`src/udalosti.js`) aj v `MYTN_UDALOSTI` (`includes/udalosti.php`). **Nová postava** patrí aj do `src/katalog.js`, majiteľ chce v administrácii vidieť všetky objekty hry.

Staršie skúšky a skripty sú v súkromnom hedlajner-my v `tools/my-trains-ludia` (README s obnovou). Skúška brzdy: `skb.py`, `skb2.py`, `skb3.py`, postavy v depe: `zd2.py`, katalóg: `kat5b.py`.

## 5. Na čo si dať pozor
- **Rovnaké pre všetkých:** kde kto je, sa počíta cez `nah`, `cislo` a `miesto` z `plan-aut.js` a zo spoločného času `cars.plan.cas()`. `Math.random()` len pri veciach, ktoré vidí jeden hráč.
- **Výkon:** hromadné kreslenie a stropy na počet postáv. Vo verziách 0.413 až 0.415 zrýchľovanie časť chodcov stratilo, po zásahu do výkonu skontroluj ich počet.
- **Oblečenie:** pracovné oblečenie zapína voľba `prac` (1 = bunda s pásmi, 2 = montérky). Výbavu z `odev.js` spájaj cez `spolu()`, inak sa stratí nastavenie odevu v `.o`. Nepridávaj na telo hranaté pásy ani dosky, to majiteľ reklamoval.
- **Skúška brzdy:** beží až pri poslednom kroku spúšťania rušňa (`odchod`) a počas nej sa panel spúšťania schová. Pri odbrzdení drží vlak `S.pb`, po skončení aj zrušení sa musí vrátiť cez `pust()`.
- **`src/katalog.js`:** pred vydaním otvor aj administráciu Modely. Raz vyšla verzia, v ktorej sa katalóg nenačítal, hoci hra fungovala.
- **Obrázky zo skúšok:** pred každým `render` zavolaj `renderer.clear()` a `toDataURL` hneď po kreslení, inak je obrázok čierny.
- **Súbežné vydania:** kolega môže vydať verziu počas nahrávania. Po nahratí porovnaj web s gitom a nahraj aj jeho súbory, ktoré chýbajú.
- Pod účtom majiteľa sa nejazdí a nemíňajú sa jeho peniaze v hre.

## 6. Požiadavky majiteľa, ktoré inde zapísané nie sú
**Čo nerobiť**
- Autobusy, nákladné autá a cestné témy ďalej nerozvíjať: „robíme hru vlaky, nie kamióny“. Čo je hotové, ostáva.
- Silvester a Nový rok nerobiť.
- V tejto časti sa nemeria výkon. Robia sa modely a správanie ľudí, áut a zvierat.

**Ľudia**
- Na nástupišti len vtedy, keď prichádza osobný vlak. Do nákladných a servisných vlakov nikto nenastupuje.
- Nikto nesmie visieť vo vzduchu ani prepadávať cez most.
- Hráč pešo má pohľad tretej osoby a chodí voľne po mape. Dá sa nastúpiť aj do iného vlaku.
- V automatických vlakoch má sedieť rušňovodič.
- V spacom vlaku sa dá ľahnúť, záchod má byť použiteľný vo vozni, ktorý ho má.

**Nehody**
- Odchod z miesta nehody je útek a ďalšia pokuta. Pri zavinenej nehode sa misia skončí.
- Trochu krvi na skle majiteľ chcel. Zranenia a smrť sa neukazujú, to je moje pravidlo.
- Vlaky majú viditeľné poškodenie a opravujú sa v depe.

**Zvuk a rýchlosť**
- Nové zvuky nesmú byť príliš hlasné.
- Nové veci nesmú citeľne spomaliť hru.
- Čo sa dá, má sa generovať na serveri alebo zo spoločných údajov, nie ukladať.

**Spolupráca**
- Hlavne nič neprepísať, na projekte robí viac vlákien.
- Keď sa pýta „čo ďalej?“, chce očíslované návrhy s odporúčaním. Pred návrhom over, či to hra už nemá.
- Keď povie, že sa tvorí len plán, nič neprogramovať.
- Odpovedať krátko, po slovensky a uviesť, čo sa neskúšalo.
