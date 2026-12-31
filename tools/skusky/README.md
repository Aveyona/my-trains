# Skúšky hry v prehliadači bez okna

Zoznam skúšok po každom vydaní a pravidlá pre skúšanie na webe: `po-vydani.md`.

Treba Python modul `playwright` a Chrome (premenná `CHROME`, predvolene `/usr/bin/google-chrome`). Najprv `npm ci` a `npm run build`. Obrázky sa ukladajú do priečinka `VYSTUP` (predvolene `/tmp/skusky`). Spúšťaj vždy len jednu skúšku naraz, berú veľa pamäte.

- `odstavene.mjs ["Košice" 48.7125,21.2757 /tmp/ods]`: odstavené súpravy na koľajiskách. Bez parametrov len kontrola údajov (pár sekúnd), s nimi aj v hre: skutočná súprava pred vlakom, uvoľnenie koľaje pre trasu, počet kreslení a obrázky pred a po (asi 1,5 minúty). `TELEFON=1` = telefón. Údaje vyrába `tools/odstavene.py`, po ňom `tools/bocne.py`.
- `posunute.mjs "stanica:hrana,hrana"`: prejde zadané hrany oboma smermi a vypíše skok, zlom a podiel trate s trolejou; s `KOREN` porovná staršiu kópiu hry. Asi 20 sekúnd na hranu.
- `pocasie.mjs dazd|slnko|burina "Stanica" /tmp/obr`: obrázky dažďa, východu a západu slnka alebo buriny pri koľajach. Asi minúta na druh; `HOD=5,20.3` vyberie hodiny.
- `web.mjs [verzia] [priečinok]`: skutočný web bez prihlásenia: verzia, chyby, odmietnuté súbory, menu a formulár prihlásenia. Asi 20 sekúnd, nespúšťať častejšie ako raz za 5 minút.
- `snimka.mjs [priečinok]`: nahlásenie chyby so snímkou zo servisného vlaku: kto má položku v ponuke, náhľad na telefóne, zrušenie, nahratie po častiach a správa v chate (napodobenina servera, asi 40 sekúnd).
- `noviny.php` a `noviny.mjs [pc|sirka|vyska]`: noviny vo vozni a v kabíne: výber správ z My RSS podľa staníc, bez vojny, politiky a útokov na ľudí (pravidlá sú v `mytn_nov_vhodna()`), skloňovanie obcí, čistenie textu, voľné ovládanie počas čítania, výpadok, rozhlas po správe hráča. Server pár milisekúnd, prehliadač asi 40 až 80 sekúnd na zariadenie.
- `lietadla.mjs [dlaždice výšok]` a `lietadla.php`: malé lietadlá, vrtuľníky a vírniky podľa plánu (rovnaké u každého hráča, odstup od terénu), plynulosť skutočných a serverová časť, pár sekúnd. `lietadla-obr.mjs /tmp/obr`: obrázky modelov, stopy a nočných svetiel, `LEN=model,noc` vyberie časť. Údaje letísk a výšok robí `tools/lietadla-udaje.py`, heliporty `tools/heliporty.mjs`.
- `domov.php` a `domov.mjs /tmp/obr`: domáca stanica hráča: uloženie k účtu, zmena na karte, ponuka jázd online z nej, návrat vlaku po jazde (`CAST=1`, `2`, `3` spustí časť).
- `menu-mobil.mjs /tmp/menu`: hlavné menu v 15 rozmeroch telefónov a tabletov, v okne, na celej obrazovke s výrezom aj počas jazdy: čo je orezané, mimo obrazovky alebo cez seba, a skutočné zapnutie celej obrazovky s otočením. `LEN=v`, `s`, `t` vyberie na výšku, naširoko a tablety, `LEN=p` počítač s myšou v 11 veľkostiach, `HOST_=1` neprihláseného a `NOVY=1` hráča bez výcviku (časti sa dajú pustiť naraz, spolu asi pol minúty), `OBR=0` bez obrázkov.
- `tocne.mjs [stanica]`: točne na celej mape: príchod na most, odpojenie vozňov tlačidlom (`VOZ=B`), otočenie a zídenie na inú koľaj; `RUS=742` pre malé točne, `KOLAJE=30` všetky koľaje, `MOBIL=1` telefón. Asi 40 sekúnd na točňu.
- `hra.py`: rýchla kontrola pred vydaním, posledný riadok má byť `[]`.
- `vysky-popri-trati.py výstup.json šírka,dĺžka …`: či stožiare, návestidlá a značky nevisia nad terénom (10 až 20 s na miesto).
- `stoj.mjs "Ružomberok" 08:58:00 15`: hráč medzi vlakmi z poriadku, či nikdy neprejde Stoj a po uvoľnení sa pohne (`presiel` má byť 0).
- `grafika.py`: voľba grafiky v menu na PC, mobile a tablete, prevod starších nastavení (Automaticky, Tablet a slabší PC, Vlastná) a či prepnutie stupňa nemení vzdialenosť, stromy ani tiene (asi minúta).
- `pocty.mjs`: posuvníky počtu ľudí, áut a ostatných objektov pri 100, 30 a 0 % a či ostane auto uviaznuté na priecestí (asi 2 minúty).
- `mobil.mjs`: koľko kreslení, trojuholníkov a času procesora má telefón v kabíne a vonku, zvlášť jeden obraz spätného zrkadla (asi 2 minúty). Najprv `node tools/zostav.mjs --citatelne /tmp/cit`, potom `node tools/skusky/mobil.mjs /tmp/cit/trains.js Kraľovany 754`.
- `stupne.py full,ultra "Kraľovany" 100`: porovná stupne grafiky v jednej stanici: príkazy na kreslenie, trojuholníky, pamäť, čas výpočtu, obrázky (asi 4 minúty).
- `grafika-zvlast.mjs`: nastavenia grafiky zvlášť pre mobil a tablet a zvlášť pre počítač, s prihláseným hráčom. `node tools/skusky/grafika-zvlast.mjs assets/trains.js`, asi 2 minúty.
- `fps.py full,ultra "Kraľovany" 20`: skutočné FPS na počítači s grafickou kartou počas jazdy, podiel procesora a miesta v kóde pri zaseknutiach (asi 1,5 minúty na stupeň).
- `nacitavac.py`: hlavné súbory hry pri chybe servera 502 (opakovanie, správa, tlačidlo; asi pol minúty).
- `siet.py . 15`: sťahovanie súborov pri štarte, aj so serverom, ktorý pri viac ako 15 žiadostiach za sekundu odmieta (asi minúta).
- `zasek.py`: nájde miesta v kóde, ktoré pri jazde zaseknú obraz; potrebuje nezmenšené zostavenie (návod je na začiatku skriptu, asi 2 minúty).
- `zhlavia.mjs STANICA ČAS MINÚTY ODKIAĽ KAM`: jazda hráča cez veľkú stanicu, či sa vlaky na výhybkách nezrazia a nezablokujú, napr. `zhlavia.mjs "Žilina osobná stanica" 07:05:00 30 "Varín" "Dolný Hričov"` (asi 20 s na jednu jazdu).
- `nicenie.mjs /tmp/nic [sily | hra]`: pokrčenie a vykoľajenie vlaku po náraze, zarážadlo, zásahy kanónom a karta zničeného hráča, obrázky pred a po, čas krčenia a návrat pôvodného tvaru (`TELEFON=1` = úsporná podoba). Celé trvá asi 40 sekúnd.
- `zrazky-aut.mjs /tmp/za`: zrážka vlaku s autom, dodávkou, nákladným autom a motorkou pri rôznych rýchlostiach: tvar vraku, strata rýchlosti vlaku podľa hmotnosti, čas krčenia, zrážka auta iného hráča zo servera a zrážka auta tohto hráča (`TELEFON=1` = úsporná podoba). Trvá asi minútu.
- `priecestia.mjs [minút 30] [hodina 15] [stanica…]`: zatvára a otvára priecestia okolo staníc a počíta autá, ktoré vojdú na koľaje pri zatvorenom priecestí alebo idú po koľaji mimo neho. Nepozorný vodič pri priecestí bez závor (asi 3 zo 100) je zámer a ráta sa zvlášť. Dve stanice asi 5 minút.
- `navod-rychlost.mjs`: návod radí nižšiu z rýchlosti trate a rušňa, bez prehliadača.
- `navod-rychlost.mjs`: návod radí nižšiu z rýchlosti trate a rušňa, bez prehliadača.
- `casy.mjs`: poriadok a časy úloh podľa najvyššej rýchlosti rušňa. Rušne od 100 km/h nesmú mať zmenu a zoznam pomalých rušňov na serveri musí sedieť s modelmi.
- `brzdna.mjs`: či rada „brzdi“ príde dosť skoro. Pre pancierový vlak, rýchliky, nákladné vlaky a samotný rušeň porovná radu so skutočnou zábrzdnou dráhou v hre. `SKLON=-0.01` = klesanie 10 promile.
- `kanon.mjs /tmp/k`: kanón pancierového vlaku v hre: sadnutie, mierenie, zásah terča aj vlaku, cvičné náboje, prekážky, delový vozeň, nástup druhého hráča z mapy ako strelec a povolenie rušňovodiča. `TELEFON=1` = veľkosť telefónu. Trvá asi minútu.
- `kanon.php`: náboje na serveri: prvé zadarmo, kúpa, strop, čas nabíjania, kto smie strieľať a kedy sa zásah uzná.
- `nicenie.php`: pravidlá kanóna na serveri: tri pokusy na cudzích hráčov, náhrada 30 000 €, povolenie, odpratanie trate za 1 000 € a trest za prerazené zarážadlo.
- `autovlak.php`: vlak zrazil auto, ktoré šoféruje hráč: overenie polohy, kto je vinný, pokuta, náhrada, zákaz auta, taxík a vyšetrovanie rušňovodiča.
- `havarie-naraz.php`: dvaja hráči nahlásia tú istú zrážku v tej istej chvíli (dva procesy naraz, treba Linux s pcntl): jeden záznam, každému jedna nehoda.
- `stretnutia.mjs`: križovanie vlakov na jednokoľajke Rišňovce – Zbehy podľa poriadku, záchrana pri zaseknutí čelom k sebe nárazy hráča do hráča a do automatického vlaku a jazda po nesprávnej koľaji pri Ivanke pri Dunaji (časti sa dajú spustiť zvlášť a naraz, spolu asi 6 minút).
- `odchod.mjs`: hráč čaká v Šíde na odchod a oproti ide Pn 47650. Odchod sa povolí, až keď je cesta voľná, vlak počká pred vchodovým návestidlom alebo trať uvoľní a za zrážku po povolenom odchode hráč nenesie vinu (asi pol minúty).
- `stretnutie-hracov.mjs`: dvaja hráči proti sebe na jednokoľajke pri Čiernom Balogu, obe hry počítajú naraz s oneskorením ako z webu: kde sa vyhnú, kto ustúpi, odchod, odchod druhého z hry, opustený vlak, dlhý vlak (bez prehliadača, pár sekúnd).
- `nakladne-prejazd.mjs [stanica]`: nákladné vlaky prejdú stanicou bez zastavenia a po hlavnej koľaji (poriadok vyrába `tools/nakladne-prejazd.mjs`).
- `bez-osobnej.mjs`: v staniciach zo zoznamu `assets/bez-osobnej.json` (vyrába ho `tools/bez-osobnej.mjs`) nestojí žiadny vlak s cestujúcimi a nikto tam nečaká.
- `vlaky-skusok.json`: dva vlaky so stálym poriadkom pre `odchod.mjs` a `stretnutia.mjs`, aby nezáviseli od zmien grafikonu.
- `poloha-server.php`: poloha vlaku tak, ako ju server prepíše pre druhého hráča; používajú ju obe skúšky stretnutia.
- `stretnutie-hra.mjs`: to isté z pohľadu jedného hráča v skutočnej hre, s riadkom Teraz a cúvaním do stanice (asi 10 sekúnd).
- `pohlad.py`: záber krajiny zhora; `OKOLIA` pridá okolie stanice, `ROK=leto` zvolí ročné obdobie (popis v hlavičke).
- `z-vlaku.py`: čo vidí hráč z vlaku, pohľad z kabíny a z okien vľavo a vpravo na zadaných miestach a hodinách, počet volaní a trojuholníkov.
- `pas.py`: burina, kamene, žľaby a podvaly pri koľajach: počty, čas prípravy, kreslenie s nimi a bez nich, obrázok z každého druhu.
- `zahrady.py`: záhrady pri domoch: počty podľa druhu, čas prípravy, trojuholníky a fotky (parametre v hlavičke)
- `cierne-stromy.py`: stromy a štrk čierne po zmene stanice: fotka po každom presune a koľko programov karty ešte čaká
- `editor-nac.py`: Map editor, načítavacia obrazovka (skladačka Slovenska): skutočný postup, koniec, telefón, bez pohybu (asi pol minúty).
- `editor-misie.py`: Map editor, vrstva staníc s misiami, otvorenie editora na stanici cez adresu, filter a vypnutie vrstvy.
- `priebeh.php` a `priebeh.py`: priebeh a simulácia misií v Map editore. PHP overí, že údaje dostane len správca, a pripraví ich do `/tmp/pr/`; Python prejde všetkých 49 misií od začiatku po cieľ aj posun a pozrie, že návštevník nemá tlačidlo ani súbor (asi 4 minúty). `OBR=1 priebeh.py hkarci1` = obrázok v krajine.
- `kaplnka.py`: kaplnka sv. Ondreja v Korytnici zo štyroch strán, bez hry (pár sekúnd).
- `mapa-cierna.py`: Mapa krajiny, či stromy a koľajnice nie sú čierne: odfotí okolie stanice a zmeria farbu stromov, povie ok alebo ZLE.
- `strom.py`: jeden druh stromu zblízka: podrobný model, model od strednej vzdialenosti a obrázok do diaľky.
- `blikanie.py PORT Stanica kabina|zvonku KROKY`: blikajú stromy pri pohybe? Skok pri výmene modelu, rozplynutie stromu pred rušňom, chvenie pri posune o 1 cm, čas snímky a trojuholníky. Obrázky do VYSTUP.
- `plochy-stavby.mjs "Stanica" …`: ktoré rôzne farebné plochy stavieb ležia v tej istej rovine a blikajú; vypíše súbor a m², `PODROBNE=1` aj riadky. Asi 15 s na stanicu. Stavby sa pred tým chránia samy: nový súbor so stavbou nech berie `import { Stavbar as Builder } from './build.js'` (vozidlá a kabíny obyčajný `Builder`).
- `okna.mjs "Stanica" …`: neblikajú okná na domoch? Naschvál pridá do shadera malú chybu, akú robí skutočná grafická karta (cloud ju nemá, preto sa blikanie okien inak neukáže), a porovná obraz s ňou a bez nej, v noci aj cez deň. `KOREN` = iná verzia hry, `OBR` = priečinok na obrázky. V shaderi platí: číslo prenesené cez `varying` pred náhodou (`mtH`), `fract` alebo porovnaním vždy zaokrúhliť.
- `koruny.py PORT Stanica meno`: chvenie korún blízkych stromov pri plynulej jazde v číslach, aj ostrosť a jas koruny; pred zmenou a po nej v rovnakom ročnom období (ROK).
- `nadoby.py`: koľko nádob na odpad stojí pri cestách okolo stanice dnes a koľko, keby sa zbieralo na všetkých uliciach naraz.
- `stromy-vysky.py`: stoja stromy, domy a lampy popri trati na zemi? Vlak prejde 1,5 km vo vzorke miest a výšky sa porovnajú s trojuholníkmi terénu, ktoré sa kreslia.
- `kilometre.py`: vzdialenosti staníc po koľaji a v grafe staníc proti kilometrom v poriadku ŽSR.
- `zabradlia.py`: dĺžka zdvojených zábradlí na cestných mostoch okolo zadaných miest.
- `objekty.py`: čoho je pri tratiach na kilometer priveľa a čo stojí na koľaji, na ceste, v dome alebo vo vode.
- `okolie-pocty.py`: koľko zvierat, ľudí a áut je pri trati a z čoho sa skladá obraz (tráva, stromy, domy).
- `pohlad.py`: krajina zhora z Map editora.
- `oceliarne.py`: záber areálu U. S. Steel Košice z ľubovoľného miesta (popis v hlavičke). Údaje hál vyrába `tools/oceliarne.py`. Misie s oceľou skúša `SADA=ocel … karci-jazda.mjs hhut1` až `hhut5`. Drevo do papierne Mondi skúša `SADA=mondi … karci-jazda.mjs hmon1` až `hmon3`.
- Magnezitka Ťahanovce: `SADA=magnezitka VOZIDLO=754 STANICA=Vrútky OB=lahka LAD=250 … karci-jazda.mjs hmag1` až `hmag3` (`ZAC="Košice predmestie"` pri hmag2 skráti jazdu), server `magnezitka.php`, záber areálu `magnezitka.py`, nakladanie `SADA=magnezitka MISIA=hmag1 pila-pohlad.mjs`.
- Opravovňa vozňov Trnava: `SADA=trnava VOZIDLO=754 STANICA=Vrútky OB=lahka LAD=900 node tools/skusky/karci-jazda.mjs htrn1` až `htrn4` (`ZAC=Brestovany` pri htrn1 skráti jazdu; naraz púšťať najviac dve), server `trnava.php`.
- Misie s obilím do Okoličného skúša `SADA=krmiva VOZIDLO=754 STANICA=Vrútky OB=lahka LAD=900 node tools/skusky/karci-jazda.mjs hkrm1` až `hkrm3` (`ZAC=Štrba` začne až od danej stanice).
- Misie s obilím do sila Spišské Vlachy skúša `SADA=silo VOZIDLO=754 STANICA=Vrútky OB=lahka LAD=280 node tools/skusky/karci-jazda.mjs hspv1` až `hspv3` (pri `hspv1` pridaj `ZAC=Spišská Nová Ves`, pri `hspv2` `ZAC=Margecany`).
- Kontajnerové prekladisko Žilina: `SADA=prekladisko VOZIDLO=754 STANICA=Vrútky OB=lahka … karci-jazda.mjs hkon1`, `hkon2` (`ZAC=Bytča` skráti jazdu) a `hkon3` (`CIEL="Kysucké Nové Mesto"`; robot pripojí aj druhú časť vlaku). Číslicu, nenápadnú jazdu a kačičky skúša `K=dvojca,nenapad,kacky radio-misie.mjs`.
- Misie do sila a výrobne krmív Zlatovce: `SADA=zlatovce-silo VOZIDLO=754 STANICA=Vrútky OB=lahka LAD=280 node tools/skusky/karci-jazda.mjs hsiz1` až `hsiz3` (pri `hsiz2` pridaj `ZAC=Trenčianska Teplá`). `areal-obr.mjs` urobí snímky areálu z hry: `node tools/skusky/areal-obr.mjs meno=u,v,výška,cieľ u,cieľ v,cieľ výška,uhol`, iný areál cez `STRED=lat,lon,otočenie,výška`.
- Dielňa vozňov a sklady v Trnave: `SADA=tsk OB=lahka VOZIDLO=754 STANICA=Vrútky node tools/skusky/karci-jazda.mjs htsk1`, `htsk3` a `htsk4`, `tsk.mjs` voda v cisterne, jazda v tieni vlaku a záveje bez prehliadača, hodiny pre dvoch (`htsk2`) skúša `karci.mjs`.
- Závod na pneumatiky v Púchove: `SADA=puchov OB=lahka VOZIDLO=754 STANICA=Vrútky node tools/skusky/karci-jazda.mjs hpuc1` až `hpuc4`, `hlas-puchov.mjs` hlásenie metrov z prvého vozňa. Pohľad na areál: `STRED=49.1025,18.3165,-9,258` a `svit-areal.py`.
- Opravovne Vrútky: `SADA=opravovne VOZIDLO=754 OB=lahka LAD=900 STANICA="Žilina osobná stanica" … karci-jazda.mjs hvru1`, `hvru3` a `hvru4`, pri `hvru2` `STANICA=Vrútky` (`ZAC="Nezbudská Lúčka-Strečno"` skráti jazdu, `CIEL=Kraľovany` skráti hvru3).
- Píla v Liptovskom Hrádku: `SADA=pila … karci-jazda.mjs hpil1` a `hpil2` (`ZAC=Ružomberok` pri hpil1 skráti jazdu), `posun-pila.mjs` ranný posun, `pila-pohlad.mjs` záber nakladača na vlečke, `pila.php` odmena za posun na serveri.
- Terminál a Prefa pri Hornom Hričove: `SADA=hricov VOZIDLO=754 STANICA=Vrútky OB=lahka LAD=200 node tools/skusky/karci-jazda.mjs hhri1` až `hhri3`. Úlohy po vyložení v areáli majú v dátach `kde: "areal"`.
- Liehovar v Zlatovciach: `SADA=lieh VOZIDLO=754 OB=lahka node tools/skusky/karci-jazda.mjs hlie1` až `hlie3`, úlohy cez vysielačku `K=tichy,pena,kotol1,kotol2 ST='Nové Mesto nad Váhom' node tools/skusky/radio-misie.mjs`, záber areálov `STRED=48.8999,18.0322,38.5,209.7 svit-areal.py` (liehovar) a `STRED=48.9022,18.0250,-15.5,209.6` (sklady).
- Sklad hnojív v Trenčianskych Bohuslaviciach: `SADA=hnojiva VOZIDLO=754 OB=lahka node tools/skusky/karci-jazda.mjs hboh1` až `hboh3`.
- Vápenka Varín: `varin.mjs` úlohy druhého hráča v troch misiách proti serveru, `posun-varin.mjs` Biele stopy v hre (`VINA=101` určí, kde je špión), `SADA=varin ROLA=vapenkar … karci-jazda.mjs hvar3`, `ROLA=agent … hvar2`, bez roly `hvar4`, `varin-areal.mjs` pohľady na areál.
- Misie s meniarňou v Kráľovej Lehote: `SADA=menaren OB=lahka node tools/skusky/karci-jazda.mjs hmen2` až `hmen4`, kratšia jazda s `ZAC=Východná`. Slabý prúd (`setrit`) skúša `K=setrit node tools/skusky/radio-misie.mjs`, platby majiteľovi `priemysel.php`.
- Misie okolo PREFA Kysak: `SADA=kysak VOZIDLO=754 OB=lahka node tools/skusky/karci-jazda.mjs hkys1` až `hkys3`. Nosník v oblúkoch a skúšku mosta skúša `K=nosnik,mosttest ST=Kysak node tools/skusky/radio-misie.mjs`, záber areálu `kysak-areal.py`.
- Misie zo starej stanice Kostoľany: `SADA=kostolany OB=lahka VOZIDLO=754 STANICA=Vrútky LAD=280 node tools/skusky/karci-jazda.mjs hkos1` (`CIEL=Ťahanovce`), `hkos2` (`CIEL=Kysak`, koniec cesty cez hory `ZAC="Dobšinská Ľadová Jaskyňa" CIEL=Telgárt … hkos9`), `hkos3` (`ZAC=Ťahanovce`). Robot sám obsluhuje navijak, žeriav aj výkoľajku. Areál odfotí `kostolany-areal.py`, prácu pri rampe premenná `FOTO`. `LAD` je zároveň najdlhší čas jazdy v sekundách.
- `trnava-sklady.py meno=u,v,výška,cu,cv,cvýška,uhol[@hodina] …`: zábery dielne vozňov a nákladných skladov pri stanici Trnava v osiach areálu; `VYSKY=3689,3692` vypíše výšky koľají, `PORT` a `VYSTUP` voliteľné (asi 40 s).
- Misie Traťových dielní Rampová: `SADA=rampova VOZIDLO=754 STANICA=Košice OB=lahka LAD=420 VSETKO=1 node tools/skusky/karci-jazda.mjs hram1` až `hram3`, kratšia jazda s `ZAC=Krompachy` (hram1) a `ZAC='Kostoľany nad Hornádom' STANICA=Barca` (hram2). `FOTO=/priečinok` uloží zábery z práce pri trati (most, stožiare), `BOK=-1` z druhej strany. Vzhľad areálu: `rampova-areal.py`.
- `zboku.py`: stavba z ľubovoľného miesta.
- `jazda.py`: pohľad z kabíny počas jazdy, zoznam viditeľných kostolov a čas stavania modelov.
- `mosty.py`: výšky cestných mostov na skutočnej mape, porovnanie pred zmenou `src/mosty.js` a po nej.
- `uzke.py`: úzkorozchodné trate (Tatry, Čierny Hron) na skutočnej mape, tri obrázky z každého zadaného miesta.
- `rozchod.mjs [priečinok]`: úzka stanica dá do ponuky vozidlo svojho rozchodu a naopak, s OZ=1 jazda jednotkou 495 po ozubnici hore aj dolu, inak jednotkou 425 z Popradu do hôr a elektrárňou z Vydrova na starú trať do Prostrednej doliny. Kontroluje aj, že je Korytnička vypnutá. S KOR=1 ju zapne, vyskúša predaj a kúpu areálu počas hry a prejde celých 23 km tam aj späť (asi 10 min), KOR=cudzia je hráč bez areálu. Kde by trať ležala na dnešnej ceste, vypíše `tools/korytnicka-cesty.py`.
- `korytnicka-prechod.mjs [priečinok]`: vlak Korytničky, prechod cez všetky vozne oboma smermi v stanici, za jazdy aj ako cestujúci, s priečinkom aj obrázky otvorených okien
- `tatry-vlaky.mjs "stanica" čas [minúty] [obrázok]`: automatické vlaky v Tatrách podľa poriadku (vozidlo, rozchod, rýchlosť, meškanie, kde zastavil a ako ďaleko je nástupište; KOREN=iná kópia hry na porovnanie) a či stanica pozná úzkorozchodné vozidlá; s obrázkom trvá v cloude aj niekoľko minút
- `budovy.py`: výška a farby postavených domov, porovnaním pred zmenou a po nej ukáže, ktoré domy sa zmenili.
- `mosty-cas.py`: najdlhší krok pri príprave cestných mostov (zaseknutie obrazu), porovnanie vzdialeností po cestách pred zmenou a po nej.
- `mosty-vypocet.py`: najdlhší krok pri výpočte výšok mostov, výšky pred zmenou a po nej porovná `mosty.py`.
- `cesty.py`: sklon všetkých ciest po 4 m, porovnaním pred zmenou a po nej ukáže, kde schod na ceste zmizol alebo pribudol.
- `troleje.py`: dĺžka drôtov, stožiare a brány okolo zadaných miest; porovnaním výstupu pred zmenou a po nej sa overí, že sa troleje nestratili.
- `priecestia-foto.py`: obrázky priecestí z cesty (obe strany), pozdĺž koľaje a zhora.
- `../kontrola-priecestia.js`: prejde každé priecestie, každý stĺp a koľajnice (stĺp v ceste, vozovka v tráve alebo cez cudziu cestu, nástupište v ceste, zem nad koľajou). Celá trať: `JS=tools/kontrola-priecestia.js R=400 python3 tools/kontrola.py výstup.json $(python3 -I tools/priecestia-miesta.py 400 chz kor)`, asi 7 s na miesto, `všetko` namiesto predpôn dá 2 432 miest celej siete. Treba zostavenú hru.
- `stlpy-foto.py`: každé zadané miesto z dvoch strán a zhora (stožiare, konce koľají).
- `../koniec-v-ceste.py <priečinok na dlaždice> [zapis]`: kusé koľaje, ktoré sa končia uprostred cesty, na celej sieti. `../kusa-priecestia.py`: priecestia do 25 m od konca kusej koľaje.
- `../priecestia-na-cestu.py <priečinok na dlaždice> [zapis]`: posunie priecestia presne na cestu z mapy, po každej zmene siete. `../kontrola-tocne.js`: stĺpy v jame točne.
- `../priecestia-uzke.py`: ručné opravy priecestí a nástupíšť v údajoch Čierneho Hrona a Korytničky, spustiť po každom behu `uzkorozchodne.py`.
- `../zlomy-uzke.py`: plynulosť úzkych koľají (zlomy, polomery, sklon), počty pre Tatry, Čierny Hron, bane a Korytničku. Vyhladenie: `UZKE=chz` alebo `UZKE=tez` `python3 -I tools/vyhlad-kolaje.py assets/siet`, v Tatrách aj sklon `python3 -I tools/vyhlad-sklon.py assets/siet tez`; spustiť po každom behu `uzkorozchodne.py`, potom `tools/zastavenia.mjs` a zvýšiť VERZIA.
- `zlomy-hra.mjs`: zlomy koľají na celej sieti tak, ako ich vidí hra; miesta a stanice vypíše `tools/zlomy.py`, vyhladenie siete robí `tools/vyhlad-kolaje.py`.
- `plan.mjs "Ružomberok" 08:58:00`: koľajový plán stanice v riadení premávky na počítači a mobile, pri Ružomberku aj stavanie cesty, zámky výhybiek a návrat k automatike (asi 20 s). `KROKY=súbor.mjs` pridá vlastné kroky.
- `server-vymena.mjs <starý program> <nový program> <priečinok so starými údajmi>`: výmena programu servera premávky a návrat, všetko len na tomto počítači (asi 30 s).
- `server-zhoda.mjs [program]`: stojí a ide vlak na serveri premávky tam, kde v hre? Skúša hotový zostavený program, so starším ukáže rozdiel (asi 8 s).
- `vyprav-server.mjs`: server premávky bez siete: zmena koľaje automatického vlaku, viac výpravcov naraz (asi 2 s).
- `plan-vlak.mjs`: kroky pre `plan.mjs` (`KROKY=tools/skusky/plan-vlak.mjs`), automatický vlak prejde stanicou po inej koľaji.
- `prednost.mjs`: prednosť pri výhybkách pre najväčší podiel v stanici, odovzdanie po dobehnutí cesty. `KROKY=tools/skusky/prednost.mjs node tools/skusky/plan.mjs "Vrútky" 09:00:00`, asi dve minúty. Časť webu skúša `riadenie-gvd.php`.
- `vynaranie.py`: plynulé vynáranie stavieb v diaľke.
- `galeria.py`: modely kostolov, veží a hradov vedľa seba; hrad sa zadáva skratkou, napríklad `["trencin","orava"]`.
- `jednotka.mjs 661,660`: prechod jednotkou pešo z kabíny do kabíny a späť, aj okolo záchoda v poslednom vozni. Spúšťa sa cez Node (`node tools/skusky/jednotka.mjs 661`) s balíkom `playwright`. Na Windows nastav `CHROME` na `C:/Program Files/Google/Chrome/Application/chrome.exe`. Nespúšťaj dve skúšky naraz: postava sa vtedy nemusela pohnúť a skúška hlásila chybu, ktorá v hre nie je.
- `plocha.py`: Map editor ako správca, vyznačí myšou plochu bez stromov a overí ju, aj sadenie v nej, krok späť a uloženie. V hustom lese trvá dlho.
- `predmety.py`: Map editor: položenie, zmena, posun a odstránenie drobných objektov (lavičky, lampy, tabule), asi 2 minúty
- `predmety-hra.py`: či hra nakreslí zverejnené drobné objekty
- `usadenie-vysky.py`: všetky kostoly, veže a vodojemy naraz proti výškovej mape, bez prehliadača, asi minútu. S voľbou `--zapis` obnoví `tools/kostoly/teren.json`.
- `usadenie.py`: sedia kostoly a veže na teréne hry? K tomu zábery hradov od trate.

Hra kreslí „lenivo“: nové veci pridáva po niekoľko na snímku. Pred uložením obrázka treba nakresliť aspoň 14 snímok, inak na ňom časť stavieb chýba. Čas kreslenia sa tu nedá merať, lebo bez grafickej karty je kreslenie veľmi pomalé.
- `pozeranie.py` (kroky v `pozeranie_kroky.py`): pozeranie vlaku podľa poriadku z Mapy Slovenska, návrat do voľnej jazdy aj do online vlaku a koniec vlaku; hráč a server sú napodobnené, snímky sú v `/tmp/skusky`.
- `sklony.py von.json lat,lon …`: mosty strmšie ako 12 % a prudké cesty do 60 m od mostov.

- `rusen.mjs`: obrázky rušňa v depe zvonku a z kabíny, krátky rozbeh a brzdenie (`node tools/skusky/rusen.mjs 730 x jazda`), meranie stieračov.
- `ostrek.mjs`: ostrekovač čelného skla, špina z jazdy, samočinné stierače, tlačidlo na pulte, kláves aj prst, umytie v stanici (`node tools/skusky/ostrek.mjs 363,350 [/tmp/obr]`, `MOBIL=1` = dotykový displej).
- `zrkadla.mjs`: držiaky spätných zrkadiel, sedia pri každom rade na pevnej stene? `node tools/skusky/zrkadla.mjs [rady]`
- `vlak-obrazky.mjs`: rušeň s celou súpravou na trati zvonku, pri parnom vypíše aj stav kotla. `node tools/skusky/vlak-obrazky.mjs 3202 hurban /tmp/obr "x,y,z,tx,ty,tz;…" [hodina]`
- `kresby.mjs /tmp/kr maskac,hory 754 BDS,EAS`: kresby cez celé vozidlo v depe, na celom vlaku aj na zjednodušenom vlaku v diaľke.
- `spina.mjs /tmp/sp 183 EAS,BDS 0-0,50-30,100-100`: špina a hrdza v depe podľa opotrebenia (čistota-náter v percentách). KRESBA=hory skúša vozidlá s kresbou, CAS=1 porovná čas snímky.
- `depo-cas.mjs [priečinok hry] [hned]`: ako dlho sa otvára depo z menu, najdlhšie zaseknutie a čo píše pásik. V cloude bez grafickej karty je aj samotné kreslenie pomalé, porovnávať len verzie medzi sebou.
- `kresby-cena.php`: ceny kresieb, správca zadarmo a kresba na celú súpravu podľa servera (napodobnená databáza), porovná aj výpočet v hre.
- `nahlady.mjs /tmp/obr`: zoznam v depe s malými obrázkami vozidiel na počítači aj na telefóne. Obrázky vyrába `tools/nahlady.mjs`, po pridaní vozidla ho treba spustiť.
- `odtlacok.mjs`: porovná tvar rušňov s druhou zostavenou kópiou hry, či sa úpravou spoločného základu nezmenili iné rušne.
- `chodza.mjs`: dá sa prejsť celým vozidlom? `node tools/skusky/chodza.mjs 850 "-8,0,9.6"` vypíše, na ktoré miesta sa dá dôjsť. Pri radoch 753 a 756 aj to, či sa neprekrývajú ovládače na pulte.
- `spoluhraci.py` (kroky v `spoluhraci_kroky.py`): dvaja hráči naraz, vidia sa vo vozni, v rušni, počas jazdy aj vonku? Treba aj PHP. `CAST=rusen` preskočí vozne, celá skúška trvá asi 5 minút.
- `odmeny.mjs` a `odmeny.php`: sedí odmena v ponuke s odmenou zo servera? `php tools/skusky/odmeny.php`, pár sekúnd.
- `tresty.php`: pokuty, XP, trestné body, pozastavený preukaz a mazanie bodov na kóde servera. `php tools/skusky/tresty.php`, pár sekúnd. Základ (`server-zaklad.php`) má spoločný s `misie-server.php`.
- `rusnovodici.mjs`: obrázky stránky Rušňovodiči z administrácie a skúška okna Preukaz rušňovodiča v hre. `node tools/skusky/rusnovodici.mjs /tmp/obr`, minúta; `HRA=0` len stránka správcu (`rusnovodici-strana.php`).
- `tester.php`: skúšobné účty a prihlásenie kľúčom: bez kľúča je vstup vypnutý, kľúč nepustí iný účet ani účet s právami, obmedzenie pokusov, vynulovanie, rebríček bez testerov. `php tools/skusky/tester.php`, pár sekúnd.
- `stan-vlak.php` a `stan-vlak.py`: obsadená stanica. Prvá skúša pravidlá servera (prevzatie prázdneho vlaku, žiadosť o prisadnutie, odmietnutie, vypršanie), druhá to isté s dvomi hráčmi v prehliadači, asi dve minúty.
- `rusnovodici.php`: žiadosť o vrátenie preukazu, priepustka, výnimka, zákaz jazdy online s varovaním, nehoda pri posune, pokuta a odmena od správcu. `php tools/skusky/rusnovodici.php`, pár sekúnd.
- `dychova-skuska.mjs`: príklady normálnej, začiatočníckej a chaotickej jazdy a zhoda hraníc hry so serverom, sekunda. `dychova-skuska.php`: dvojnásobná pokuta, 48 hodín, preskúšanie, úplatok a kto trest nedostane, pár sekúnd. `dychova-okna.mjs /tmp/obr`: obrazovka po nehode, preskúšanie, úplatok a preukaz v zostavenej hre, dve minúty. Hranice sa menia naraz v `src/dychova-skuska.js` a `includes/dychova-skuska.php`.
- `chyby.py`: hlásenia chýb a plynulosti a stránka Chyby hry na skutočnom WordPresse. `python3 -I tools/skusky/chyby.py /wordpress /tmp/obr`, do minúty.
- `oznamy.py`: stránky Práve teraz a Oznam hráčom a pruh s oznamom v hre na skutočnom WordPresse. `python3 -I tools/skusky/oznamy.py /wordpress /tmp/obr`, do minúty. Kým v hre nie je includes/misie-majetok.php, údaje o areáloch zastúpi skúšobná náhrada.
- `misie-zoznam.py`: stránka Misie, pohľad Podľa staníc, na skutočnom WordPresse. `python3 -I tools/skusky/misie-zoznam.py /wordpress /tmp/obr`, do minúty.
- `akcie.py`: akcie, darčekové kódy, Rovnováha peňazí, Denník správcu a skupiny v ponuke na skutočnom WordPresse. `python3 -I tools/skusky/akcie.py /wordpress /tmp/obr`, do minúty.
- `znacky-spravca.py`: schvaľovanie značiek hráčov správcom na skutočnom WordPresse. `python3 -I tools/skusky/znacky-spravca.py /wordpress /tmp/obr`, do minúty.
- `statistika.php`: súčty na stránke Štatistika, na Karte rušňovodiča a trojica najlepších a najaktívnejších. `php tools/skusky/statistika.php`, pár sekúnd.
- `mapka.mjs [priečinok] [stanica]`: kruhová mapka a tri tlačidlá v jazde na počítači, notebooku a mobile: prepínanie, zapamätanie, veľká mapa, prekrývanie, čas kreslenia, obrázky. `LEN=pc,vyska` vyberie obrazovky, `HODINA=12` dennú dobu (asi minúta).
- `kamera-tunel.mjs`: vlak prejde tunelom, meria sa poloha vonkajšej kamery (v klenbe, nad terénom, bez skokov). `node tools/skusky/kamera-tunel.mjs /tmp/obr Čremošné vonku` (alebo `trat`, `spredu`), do dvoch minút, ďalší údaj sú metre od portálu pre obrázky.
- `tunely.py`: čo zasahuje do prierezu železničných tunelov (kopec, stromy, domy, ploty, mosty) a kde klenba trčí zo zeme. Bez miest prejde všetky tunely na mape (asi 15 minút), so súradnicami `šírka,dĺžka` trvá pár sekúnd na miesto.
- `oko.mjs priečinok stred=lat,lon meno=lat,lon,výška,lat,lon,výška`: pohľad z ľubovoľnej výšky aj spod mosta, viac záberov z jedného načítania, počty trojuholníkov, porovnanie cez `KOREN`.
- `kamera-mapa.py`: obrázok ktoréhokoľvek miesta mapy z ľubovoľného pohľadu, aj na porovnanie pred a po (`KOREN`). `python3 tools/skusky/kamera-mapa.py /tmp/obr -120_-210_75_60_0_10 49.0572,19.6935`.
- `mosty-tvar.mjs`: celá mapa asi za dve minúty bez kreslenia: hrby a zlomy mostov, schod pri delení a spájaní mostov, piliere nad zemou, lávky končiace vo vzduchu. Zoznam miest vyrobí `MIESTA=miesta.json python3 tools/skusky/mosty-vzduch.py <priečinok na dlaždice>`, potom `node tools/skusky/mosty-tvar.mjs miesta.json`.
- `mosty-vzduch.py`: piliere a konce lávok nad skutočne nakresleným terénom, na jednotlivé miesta.
- `rovnaky-svet.mjs [stanica] [susedná stanica]`: dvaja hráči na tom istom mieste s iným časovým pásmom a začiatkom súradníc vidia tie isté čaty, pochôdzkara, autá a zver.
- `caty.mjs /tmp/obr [zima|leto] [druh,druh] [stanica]`: pracovné čaty pri trati, každý druh postaví na skutočné miesto, odfotí a overí, že do 9 s všetci ustúpia z koľaje.
- `vzad.mjs`: tlačidlo Vzad v prehliadači, podstránky menu, karta, mapa, depo, jazda a otázka na ukončenie, na počítači aj telefóne. `node tools/skusky/vzad.mjs /tmp/obr`, do dvoch minút.
- `statistika.mjs`: obrázky stránky Štatistika, záložiek Štatistika a Kariéra na karte a trojice v hlavnom menu s vymyslenými hráčmi. `node tools/skusky/statistika.mjs /tmp/obr`, do dvoch minút; `HRA=0` len stránka správcu.
- `nova-verzia.py`: prechod na novú verziu na skutočnom WordPresse a MariaDB: desať požiadaviek naraz, pád uprostred, zmenené a ručne upravené stanice, chýbajúca tabuľka. `python3 -I tools/skusky/nova-verzia.py /priečinok/s/wordpressom`, do minúty; databázu `skuska` vymaže.
- `peniaze.py` (obrázky robí `peniaze-obr.mjs`): herné peniaze na skutočnom WordPresse a MariaDB: uvítanie raz, poslanie od správcu, dvojité kliknutie, súčasné platby, oprávnenia a súčet pohybov. `python3 -I tools/skusky/peniaze.py /priečinok/s/wordpressom [/tmp/obr]`, do minúty; databázu `skuska` vymaže.
- `vlastnictvo.py` (obrázky robí `vlastnictvo-obr.mjs`): stránka Vlastníctvo na skutočnom WordPresse a MariaDB: prevod, odobratie a zbúranie depa, vrátenie peňazí, dvojité kliknutie, oprávnenia, záznam. Spúšťa sa ako `peniaze.py`, prípravu má spoločnú.
- `sutaz.php`: preteky Košice – Bratislava ako súťaž na kóde servera (`includes/sutaz.php`): kontrola času, rýchlosti, pobytov a vlaku, víťaz podľa najkratšieho času, bonus len raz, vyradenie jazdy. `php -d memory_limit=1G tools/skusky/sutaz.php`. Overí aj prekážky na trati: prirážku 10 minút za zrazenie, zatajené zrazenie a zvýšenie výhry. `sutaz.mjs` v hre prejde štyri prekážky, na dve zatrúbi a dve zrazí, a uloží ich obrázky.
- `navstevnost.py`: stránka Návštevnosť (`includes/navstevnost.php`): kto sa ráta, denná soľ, polnoc, čas, súčty oproti nezávislému prepočtu, obrázky. `python3 -I tools/skusky/navstevnost.py /priečinok/s/wordpressom [obrázky]`
- `tabulky.py`: karta Tabuľky hry na stránke Prehľad (`includes/admin-tabulky.php`) a zápis výsledku pretekov, keď v tabuľke chýba stĺpec. `python3 -I tools/skusky/tabulky.py /priečinok/s/wordpressom`
- `rychlost-server.php`: rýchlosť podľa servera (`includes/rozhodca.php`). Oneskorené a zhluknuté hlásenia polohy nesmú vyrobiť falošné prekročenie, zamlčané skutočné prekročenie sa musí zachytiť. `php tools/skusky/rychlost-server.php`
- `sutaz.mjs /tmp/obr`: tá istá súťaž v hre: upozornenie v menu na počítači aj telefóne, štart, štart bez siete, výpadok počas jazdy a pokračovanie po zavretí hry. Asi minúta.
- `narocna.mjs 350 /tmp/obr odvolanie`: koniec jazdy po zavinenej nehode a návrat do hlavného menu (`src/odvolanie.js`).
- `narocna.mjs 350 /tmp/obr odvoz`: misijný vlak po zavinenej nehode preberie iný rušeň a odvezie ho. Serverovú časť kontroluje `tresty.php`.
- `chat-wordpress.py <WordPress>`: miestnosť Stanica so skutočným My Chat a My Hermes, dve minúty.
- `ucet-zmaz.py`: zrušenie účtu na dočasnej databáze: záznamy hráča zmiznú, ostatným sa nič nezmení; nahlási novú tabuľku, na ktorú sa zabudlo. `python3 tools/skusky/ucet-zmaz.py <WordPress> ../hedlajner-my/plugins`
- `ochrana.php, ochrana.mjs`: stránka Ochrana osobných údajov, text a vzhľad
- `misie-vsetky.php [začiatok id]`: všetky hlavné misie aj s variáciami na kóde servera v poradí, v akom sa odomykajú: začať, opustiť, začať znova, zavretá hra, dokončiť, výplata len raz vodičovi aj pomocníkovi, opakovanie. Asi 5 sekúnd. `VYPIS=1` vypíše odmeny, `ROZPIS=1` aj ich časti.
- `mimo-pozemkov.mjs`: zvieratá a ohrady nesmú stáť na pozemkoch pre depá (všetky pozemky, bez prehliadača).
- `misie-majetok.php`: misie areálov a dep vidí a hrá len majiteľ, každú raz za deň, vo dvojici sa pokus ráta tomu, kto pozval (`includes/misie-majetok.php`, pár sekúnd). V iných skúškach areál hráčovi kúpi `podnik( 'id' )`.
- `misie-stanic.php`: zoznam misií podľa staníc pre Mapu vlakov a Môj biznis (`includes/misie-stanic.php`), podmienka s podielom, úroveň a doplnenie z iných častí. `php tools/skusky/misie-stanic.php`
- `karci.php`: Karčiho misie na kóde servera (`includes/karci.php`): odomknutie kúpou podielu, poradie, úlohy Domina, odmena vo dvojici a elektráreň raz každému. `php tools/skusky/karci.php`, pár sekúnd.
- `php tools/skusky/zachrana.php`: misie Záchranná elektráreň na kóde servera (odomknutie kúpou prestavby, poradie, úlohy Domina, celá odmena obom), sekunda.
- `restart.php`: reštart misie na kóde servera (`includes/restart.php`): cena, platba len raz, málo peňazí, súhlas dvojice a kto platí, misie bane. Pár sekúnd.
- `restart.mjs /tmp/obr`: reštart misie v hre (`src/restart.js`): panel, karta s cenou, hlavné menu, obrazovky nehody a dohoda dvojice, na počítači aj telefóne (`LEN=pc` alebo `LEN=tel`). Asi minúta. Reštart v bani: `RESTART=1 node tools/skusky/bana-misie.mjs voda`.
- `druhy.mjs`: vidí vodič pomocníka, ktorý sedí v jeho vlaku? Skutočný nástup a hlásenie hry pomocníka, odpoveď servera (`druhy.php`) aj hra vodiča, všetky misie pre dvoch (bez prehliadača, pár sekúnd).
- `vynechana-uloha.php`: misie pre dvoch, zrušená alebo vynechaná úloha nezablokuje pomocníkovi ďalšie a odmena je len za urobené; všetky roly, misie aj variácie na kóde servera (pár sekúnd).
- `kuric.mjs [mobil]`: druhý hráč v elektrárni: pozvánka z príkazu misie, panel Strojník, pumpovanie nafty, jeho postup a dvaja elektrikári vo vlaku, asi minúta. Celá jazda so strojníkom: `KURIC=dobry` alebo `KURIC=lenivy node tools/skusky/karci-jazda.mjs hkarci1`, vypíše najmenej nafty v nádržke a koľkokrát musel pumpovať Fero.
- `karci.mjs`: Karčiho misie pre dvoch v hre proti kódu servera (bez prehliadača, pár sekúnd).
- `kroky.php`: misia s viacerými krokmi na kóde servera, vyššia odmena za všetky úlohy. `php tools/skusky/kroky.php`, pár sekúnd. V hre to isté skúša `narocna.mjs 350 /tmp/obr kroky`. Rozhovory so sprievodcom skúša `narocna.mjs 350 /tmp/obr partak`. Prestup na skutočné vlaky z poriadku skúša `narocna.mjs 350 /tmp/obr pripoj`. Nakládku a vykládku po častiach skúša `narocna.mjs 363 /tmp/obr nakladka`. Režim `baterka` skúša baterku vozmajstra, `navod` návod pri nakládke a `navodmisia` pokyny počas celej misie: robot robí len to, čo píše riadok s pokynom, a musí prísť do cieľa. Režim `dalsia` skúša voľby po skončení misie (ďalšia misia pre ten istý vlak, voľná jazda, iná misia).
- `misie-dna.php [podujatia.json]`: misie dňa podľa podujatí a správ (`includes/misie-dna.php`): záložné misie, kontrola napodobnenej odpovede Hermesa, prijatie, dokončenie, zrušené podujatie a deň bez podujatí. `VYPIS=1` misie vypíše. `php tools/skusky/misie-dna.php`, sekunda.
- `misie-dna.mjs /tmp/obr`: časť „Misie dňa“ vo výbere jazdy na počítači a telefóne, presun do inej stanice a údaje vo vlakovom príkaze. Treba zostavenú hru, asi minúta.
- `odmena-wordpress.py <WordPress> [stará verzia]`: odmena za misiu Prvé svetlo na skutočnom WordPresse s nastavením hostingu, na starej verzii, na tejto a na tejto bez `ini_set`. Asi minúta.
- `dlzky.php`: najdlhšie údaje misie, zásahu kanónom a zrážky s autom sa zmestia do stĺpcov aj so `serialize_precision` 100. Všetky skúšky servera navyše vypíšu `NEZMESTÍ SA`, keď by databáza zápis odmietla. Skutočný WordPress s nastavením hostingu: `PHP_INI_SCAN_DIR=:/priečinok` s ini súborom `serialize_precision=100`.
- `trasa.php`: poctivá jazda nesmie prísť o odmenu („Server videl len 0 km“): výpadky spojenia, hra na pozadí, krátke trasy, a skoky podvodníka, ktoré prejsť nesmú. `php tools/skusky/trasa.php`, sekunda. Pustiť pred každým vydaním spolu s `misie-vsetky.php`, tá prejde so skutočnou kontrolou cesty všetky misie. Základ zapisuje čísla ako hosting (`serialize_precision` 100) a odmietne zápis, ktorý sa nezmestí do stĺpca; `PRESNOST=-1` to vypne.
- `misie-server.php`: prijme a dokončí misie na skutočnom kóde servera s databázou v pamäti, kontroluje násobok obtiažnosti a vlak z poriadku. `php tools/skusky/misie-server.php`, pár sekúnd.
- `miesta-nakladky.mjs`: ponuka nákladných misií nakladá a vykladá len na miestach zo `src/miesta-nakladky.js` a všetky sú v sieti hry. `node tools/skusky/miesta-nakladky.mjs`, pár sekúnd.
- `auta-v-domoch.py`: nestojí zaparkované auto (pri stanici, pri dome) v budove alebo na koľaji, ani keď sa okolie postaví znova? `python3 tools/skusky/auta-v-domoch.py 0/3 4` alebo so súradnicami `šírka,dĺžka`, asi 15 s na miesto.

## Zvuk motorov
`motory.mjs <priečinok src> <rad:voľnobeh:max> ...` vypočíta bez prehliadača zvuk naftových motorov pri voľnobehu a plnom výkone, v kabíne aj vonku, a vypíše hlasitosť (dBA), podiel hĺbok a najsilnejší tón. Spúšťa sa v pomocnom priečinku mimo repozitára po `npm i node-web-audio-api esbuild` (na Linuxe treba balík `libpipewire-0.3`). Viac radov je rýchlejšie spustiť naraz ako samostatné príkazy. Príklad: `node ../my-trains/tools/skusky/motory.mjs ../my-trains/src 850:650:1400`.

- `bdelost-dotyk.mjs`: tlačidlo bdelosti pri pákach na telefóne a tablete (len náročná jazda, rozsvietenie vopred, výzva, zhasnutie, prekrývanie).
- `mapka-tlacidla.mjs`: tri tlačidlá pri kruhovej mapke v trinástich veľkostiach okna, rovnaká medzera od kruhu, žiadne prekrytie s údajmi ani s ponukou Funkcie rušňovodiča.
- `pult-dosah.mjs`: na pulte každého vozidla sa dajú myšou aj prstom (`MOBIL=1`) stlačiť ovládače, ktoré nie sú v ponuke Funkcie rušňovodiča.
- `hukacka-pult.mjs`: húkačka na pulte a pri páke (ťahaním vysoký tón a píšťala), vypínače na pulte, obsah ponuky, klávesy 8 a 9.
- `mapa-dotyk.mjs`: na telefóne a tablete sa mapa zväčší nad jazdou tlačidlom aj ťuknutím, Zmenšiť a Schovať vrátia, aj v jazde online.
- `mapa-ciel.mjs`: trasa na kruhovej aj veľkej mape končí v cieli misie, hore sa v cieli neukáže ďalšia stanica, bez misie a s vlakom z poriadku sa nič nemení.
- `bdelost.mjs`: vypíše rušne, ktoré v kabíne nemajú tlačidlo bdelosti.
- `narocna.mjs 350 /tmp/obr medzernik`: skutočné stlačenia klávesnice a myši: čo potvrdí bdelosť, čo nie, rýchlobrzda, písanie do poľa, zamknuté riadenie premávky a pripravený rušeň vo voľnej jazde.
- `riadenie.php`: server pustí riadiť premávku len hráča s dosť XP alebo správcu, zásah iného nezapíše.
- `narocna.mjs 350 /tmp/obr tratnove uzovka,utek,clovek`: úlohy na trati zo 14 misií podľa skutočných udalostí: karta bez tlačidiel, správne zastavenie, prejdenie bez zastavenia a státie ďaleko. `lavina` a `kamene` skúšať po jednej, terén pri Kraľovanoch sa načíta len pre prvú. `tratobr` s tými istými názvami uloží snímky, `dymy` skúša dym z rušňa a iskry (`dymrus,iskry`). Asi minúta.
- `narocna.mjs 350 /tmp/obr navodmisia za1700`: robot cieľovú stanicu schválne prejde o 1 700 m a potom zase robí, čo píše návod; musí sa vrátiť a zastaviť. S `za1000` zastavuje hneď za stanicou. `presnost` je počet metrov od správneho miesta zastavenia (do 60 bez straty bodov). Asi 4 minúty, dajú sa pustiť naraz.
- `narocna.mjs 350 /tmp/obr variacie`: variácie misií (`src/variacie.js`), 40 prijatí po sebe, či sa tá istá nezopakuje. `misie-admin.mjs /tmp/admin.png`: úprava variácií v administrácii. Údaje a odmeny kontroluje `kroky.php`.
- `narocna.mjs 363 /tmp/obr nakladka`: nakládka a vykládka po častiach vrátane príchodu stroja; `skok` je najväčší posun stroja za 0,1 s (má byť pod 1,5 m), `novy` je, ako ďaleko od ostatných sa objavil ďalší stroj (aspoň 100 m), `cakanie` sekundy, kým vlak čaká na stroj.
- `CAST=0/3 node tools/skusky/narocna.mjs 363 /tmp/obr stroje`: na skutočných miestach nakládky overí, či má stroj vedľa vlaku koľaj. Tri časti (0/3, 1/3, 2/3) môžu bežať naraz, viac nie, spolu pár minút. S `VYCHOD=1` ide vlak opačným smerom. Stanice bez koľaje patria do `BEZ` v `src/miesta-nakladky.js`.
- `MIESTA=Dobšiná,Jasov node tools/skusky/narocna.mjs 363 /tmp/obr zaciatok`: skutočný začiatok misie, vlak sa sám postaví k nakladacej koľaji (`src/miesto-vlaku.js`).
- `narocna.mjs 350 /tmp/obr zver`: nočné zvieratá pri trati na štyroch miestach, prechod cez koľaj s húkaním, bez neho a v ľahkej obtiažnosti (`pozor` 1 = zatrúb, 2 = uteká, za ním metre pred vlakom) a obraz z kabíny s očami v reflektore. Asi minúta.
- `narocna.mjs 350 /tmp/obr navod`: návod pri nakládke (`src/navod-nakladky.js`). Robot robí len to, čo píše panel: vráti sa od návestidla, naloží celý vlak a musí dostať zelenú.
- `narocna.mjs 350 /tmp/obr posun`: návod pri posune a pripájaní vozňov (`src/navod-posun.js`). Robot robí len to, čo píše panel: vezme vozne vo Vrútkach, odstaví ich na vyznačenú koľaj, nesmie tvrdo naraziť. Asi dve minúty.
- `narocna.mjs 350 /tmp/obr baterka`: baterka vozmajstra (`src/baterka.js`) pri skúške brzdy, v noci svieti a cez deň nie. Uloží päť snímok: znamenie z rušňa, pri brzde, pohľad ako v zrkadle, chôdza a deň.
- `narocna.mjs ID /tmp/obr bdelost|start|poruchy`: časti náročnej misie. Kontrolka bdelosti (aj snímky), štart kľúčom bez preskočenia, žreb porúch podľa opotrebenia.
- `vyber.mjs /tmp/obr`: obrazovka Hrať online (`src/jo.js`, `src/jo-mapa.js`) na počítači a telefóne: výber v zozname a na mape, zamknutá misia, obtiažnosť, všetky druhy jazdy, obsadená stanica. Asi 2 minúty, snímky uloží do priečinka.
- `podiel-misie.mjs [/tmp/obr]`: po kúpe podielu v Liptovskom Mikuláši sú opravárske misie v Príbehoch staníc hneď, bez načítania hry. Kúpu robí skutočný kód servera. Asi 10 sekúnd.
- `stanica-ludia.mjs "Liptovská Teplá" "Ružomberok"`: či v stanici nikto nechodí po koľajach mimo priecestia a spevneného prechodu; `PODROBNE=1` vypíše cesty k nástupištiam. Asi minúta na stanicu.
- `vypravca.mjs "Čadca" "Zohor"`: či výpravca vyjde z budovy k prechádzajúcemu vlaku, zakýva mu, vráti sa a nestojí v koľaji; `OBRAZ=/tmp/vy` uloží snímku. Asi minúta na stanicu.
- `chodci-zem.mjs "Čadca" "Zohor"`: či ľudia naozaj chodia (nie na mieste) a či stoja na nakreslenej zemi, aj na nájazdoch priecestí. Asi minúta na stanicu.
- `postup.mjs`: popis a postup misií (`src/postup.js`, texty `src/postup-texty.js`): každá misia má kroky, odmenu aj to, kedy zlyhá, a pri misii pre dvoch správne tlačidlo pozvánky. Bez prehliadača, pár sekúnd. Spusti po pridaní misie.
- `pribehy.mjs /tmp/obr`: Príbehy staníc (`src/pribehy-stanic.js`) v ponuke Hrať online na počítači a telefóne: zoznam po staniciach, vlak a trasa každej misie, zamknuté s cenou a kúpou podielu, spustenie misie. Asi 2 minúty.
## Príprava zvukov
Zvuky, ktorých výpočet trvá viac ako pár milisekúnd, patria do zoznamu v `src/zvuky-vopred.js`. `zvuky-vopred.cjs` (Node s balíkom `playwright`, po `npm ci`) vypíše, koľko milisekúnd zastaví obraz ich príprava a koľko prvé použitie po nej. Prvé použitie (`koleso`, `zver`) má byť pod 2 ms, `chyby` prázdne.

## Tlačidlo bdelosti
`bdelost.cjs [priečinok] [rady]` porovná výstražný tón s hlukom kabíny. Pri plnom ťahu má byť aspoň 8 dB nad hlukom v najpočuteľnejšom pásme, celkovo však nie oveľa hlasnejší než vlak. S priečinkom uloží aj dve ukážky na vypočutie.
- `depo-postava.mjs 350,671,350+A+BMP /tmp/obr [pc|mobil|lezato]`: vlastná postava v depe. Náhodná chôdza (jama, stroje, vlak, kamera), nastúpenie do každého dielu, vystúpenie a snímky.
- `depo-chodza.mjs 350,661 /tmp/obr`: chodia ľudia v depe len po podlahe? Stráži jamy, stroje a vozidlo a nakreslí plán haly s trasami.

## Hudba v menu
`hudba.cjs` (asi 40 s) prehrá konce oboch skladieb a vypíše hlasitosť počas prechodu. Nemá v nej byť diera (hodnota výrazne pod susednými) a po prechode má hrať jeden prvok. Skúša aj odchod z menu počas prechodu a náhradný spôsob pre iPhone.

`smer.mjs` overí vo všetkých kabínach na oboch stanovištiach, že sa dá páka smeru chytiť myšou a prehodiť. `smer.py` pustí dvoch hráčov: prvý vedie, druhý ho pozerá z kabíny a skúša smer myšou aj klávesom. S `KROKY=smer_vodic_kroky` skúša smer u samotného vodiča: po spustení rušňa, za jazdy, v stoji, keď ho niekto pozerá, aj ťahaním páky myšou.

`motor.mjs [rušeň] [FPS] [sekúnd] [rušeň pred ním]`: čo počas jazdy vypne motor. Vypíše každú zmenu motora a ťahu s miestom v kóde. S `NAOZAJ=1` beží hra v skutočnom čase aj s kreslením, bez grafickej karty má asi 1 FPS, a vypíše aj kroky so záporným časom. Tak sa našla chyba, pri ktorej po zaseknutí obrazu zhasol motor.

`rozjazd.mjs [rušne] [priečinok]`: nápoveda k rozjazdu (`src/rozjazd.js`). Vypne a zabrzdí na rušni naraz všetko a rozbehne ho len podľa nápovedy. Overí aj, že nápoveda mlčí pri zámernom státí a v náročnej misii nič neurobí za hráča. `MOBIL=1` skúša dotykový telefón.

`skuska-brzdy.mjs [rušne] [priečinok]`: skúška brzdy v troch obtiažnostiach. Overí, že jej stav vidno aj pri poslednom kroku spúšťania, že nezačne uprostred nakládky a že prejde celá. `MOBIL=1` skúša dotykový telefón. Asi minúta a štvrť na rušeň.

`oznacenie.mjs [vsetky alebo rušne] [začiatok názvu obrázkov]`: či krúžok v každom kroku spúšťania ukazuje na správny prvok kabíny na oboch stanovištiach, či ho klik splní a či žiadny krok nevisí. Nakreslí aj výrezy kabíny na kontrolu okom.

`start-navod.mjs [vsetky alebo rušne] [priečinok]`: návod pri spúšťaní rušňa (`src/start-navod.js`). Vypíše vety ku každému kroku a overí, že nikde nechýba čo urobiť, kde to je a prečo, a že nesprávny úkon dostane vysvetlenie. Asi päť sekúnd na rušeň.

`svetla.mjs [rušne] [začiatok názvu obrázkov]`: nočné svetlá rušňa z kabíny, spredu, zozadu, zboku a koniec vlaku. `CAS=1` zmeria kreslenie. Asi dve minúty na rušeň.
- `pomaly.py [spomalenie] [sekundy]`: jazda bez grafickej karty (asi 1 až 3 FPS), každých 5 s vypíše FPS, ako rýchlo ide čas v hre a či sa sama znížila kvalita.
- `koncovky.mjs [začiatok názvu obrázkov] [druhy, vsetky, vozne alebo rusne] [1 noc, 0 deň]`: prehľad zadných čiel všetkých vozňov a rušňov, či majú dve červené svetlá na správnom mieste. Asi minútu.
- `koniec-vlaku.mjs [začiatok názvu obrázkov] [rušeň]`: červené svieti len na konci vlaku, aj po zmene smeru, odpojení, pripojení a pri cudzom vlaku. `FOTO=0` len skúšky (pol minúty), `FOTO=osobny` jeden nočný obrázok (minúta a pol; druhy: osobny, nakladny, cisterna, zdialky, dazd).
- `kontrolky.mjs [rušne, vsetky alebo časť 2/11] [priečinok na obrázky]`: kontrolky na pultoch svietia podľa stavu, klik na ne aj na každý prístroj niečo povie. Asi 15 sekúnd na rušeň, pusti naraz najviac dve časti.
- `prehlad.mjs [rušne alebo časť 1/3, vozne:1/3] /tmp/obr`: obrázok každého vozidla v depe zvonku a z kabíny, vozne len zvonku. Tri časti naraz sú hotové do dvoch minút.
- `dialka.mjs`: dva rušne s kresbou z diaľky 500 m, kde sa kreslia zlúčené (`src/dialka.js`), obrázok do `/tmp/dialka.png`
- `piesok.mjs [rušne] [priečinok]`: piesok a šmyk. Klik na skutočné miesto prepínača, hlášky, kláves, spotreba, zvuk, zrnká, kontrolky Záver a Prietok a pri akom ťahu sa kolesá šmýkajú na suchu, v daždi a na snehu (vypnutý piesok / automaticky / stále).
- `vysielacka.mjs [priečinok]`: vysielačka. Príkazy a odpovede podľa stavu, hlásenia staníc, správy medzi vlakmi, písanie bez ovládania vlaku, na mobile voľná brzda. `BEZHRY=1` len pravidlá bez prehliadača (sekunda), `MOBIL=1` telefón, s priečinkom aj obrázky (asi pol minúty).
- `vysielacka.php`: správy vysielačkou na serveri. Dosah, čistenie textu, limity, stlmenie, zákaz a nahlásenie.
- `hlas.mjs`: hlas cez vysielačku. Balenie zvuku, pravidlá servera a skutočný prenos medzi dvomi prehliadačmi s umelým mikrofónom. `BEZHRY=1` len pravidlá. Asi desať sekúnd.
- `pult-radio.mjs`: vysielačka na pulte výpravcu. Príkazy s potvrdením, upozornenia, správy, trasa cez stanice, misia a ich prijatie vo vlaku, snímky na počítači a mobile. Asi minútu.
- `vlastne-server.mjs`: vlaky mimo grafikonu na serveri. Druhy, dôvod, prednosť vlakov z poriadku, celá jazda, stiahnutie, polnoc a obnova po reštarte. Asi 30 sekúnd.
- `vlastne-medzery.mjs`: koľko vlakov mimo grafikonu server prijme a ako dlho na trati čakajú.
- `stoj-ai.mjs`: kde v staniciach stoja automatické vlaky a koľko ich prekáža na výhybke. Asi 3 sekundy.
- `server-udaje.php`: serveru premávky sa nový grafikon, trate a zastavenia ohlásia naraz, až keď sa zmení číslo verzie hry.
- `../nastupistia-vlakov.mjs --len-suhrn --podrobne`: vlaky s cestujúcimi pri koľaji bez nástupišťa, vlaky, ktoré v stanici preskočia na inú koľaj, a spojené vlaky zapísané dvakrát. Bez prepínača ich opraví, potom treba `node tools/zastavenia.mjs`.
- `../nastupistia-foto.mjs`: nástupištia, ktoré v OpenStreetMap chýbajú, podľa leteckej snímky. Spúšťa sa po `perony.py`, potom `zastavenia.mjs`.
- `riadenie-gvd.php`: prevzatie, zdržanie a stiahnutie vlaku mimo grafikonu, vlak podľa grafikonu stiahne len správca.
- `vlastny-vlak.mjs`: okno vlaku mimo grafikonu, jeho karta a stiahnutie, nová trasa pre hráča, na počítači a mobile. Púšťa sa cez `plan.mjs`: `KROKY=tools/skusky/vlastny-vlak.mjs node tools/skusky/plan.mjs "Vrútky" 09:00:00`. Asi 15 sekúnd.

## Húkačky a vysielačka
- `hukacky.cjs priečinok [rady]`: húkačka cez zvuk hry: hlboký tón, vysoký (rýchle druhé stlačenie), oba a píšťala. Vypíše hlasitosť, dlhý tón zvonku mal pred 30. 12. 2026 −12 až −14 dB.
- `radio-zvuk.cjs priečinok`: to isté hlásenie cez súčasný zvuk vysielačky a cez `src/radio-zvuk.js`.
- `motor-porovnaj.cjs priečinok rad:otáčky:najviac:ťah:rýchlosť:k|v[:meno] …`: uloží zvuk motora z hry v zadanom stave (k kabína, v vonku), aby sa dal porovnať so skutočnou nahrávkou. `KOLESA=1` pridá hluk kolies.
- `stupne-zvuk.cjs`: o koľko cvaknutie stupňov výkonu prečnieva nad motorom pri plnom ťahu, uloží aj wav (`node tools/skusky/stupne-zvuk.cjs priečinok 754:1000:1000:70`).
- `kladivko-zvuk.mjs`: ukážka poklepu vozmajstra na koleso a klátik pri zabrzdenom a odbrzdenom vlaku (`node tools/skusky/kladivko-zvuk.mjs priečinok`).
- `motor-rady.py`, `motor-tabulka.py`: z nahrávky motora pri známych otáčkach zistia silu zložiek a pripravia tabuľku pre `src/hlasy.js` (použitie je v prvom riadku).
- `pult.mjs [x] [HH:MM:SS]`: pult výpravcu. Schéma tratí so všetkými vlakmi, trasa vlaku, koľajisko pod schémou, filter, hľadanie, návrat na mapu a mobil. Asi 20 sekúnd.
- `kolaje-zvuk.cjs priečinok`: zvuk kolies pred a po na hlavnej a vedľajšej trati, vo vozni a v stanici, vypíše počet stykov a hlasitosť.
- `blikanie-znaciek.py PORT Stanica [druhy]`: koľko percent bodov značky sa mení pri nepatrnom pohybe kamery z 15 až 100 m (`KVALITA=full`, `ultra`, `low`).
- `nastupiste-foto.py PORT Stanica obrázok.jpg`: pohľad pozdĺž najdlhšieho nástupišťa. Všetky stanice naraz bez prehliadača skontroluje `node tools/kontrola-nastupist.mjs` (15 sekúnd).
- `navestidla-pohlad.py výstup.json šírka,dĺžka …`: rozloženie návestidiel zhora a každý druh zblízka. Celú sieť bez prehliadača skontroluje `node tools/kontrola-strany.mjs`; čísla smerov vyrába `node tools/navest-cisla.mjs --zapis`.
- `popri-trati.py výstup.json šírka,dĺžka …`: návestidlá, značky a troleje na skutočnej mape zblízka (obrázky vo `VYSTUP`) a počty: či značka alebo stožiar nestojí v návestidle, zdvojené návestidlá, trojuholníky. `FOTO=0` len počty. Asi minúta na miesto. Celé Slovensko naraz bez prehliadača skontroluje `tools/kontrola-popri-trati.py` (7 sekúnd).
- `navestidla.mjs "Bratislava-Rača" 07:20:00 10`: akú návesť mali hlavné návestidlá, okolo ktorých prešli automatické vlaky, a čas výpočtu. `FOTO=1` uloží aj obrázky stožiarov. Do minúty.
- `pult.mjs [x] [HH:MM:SS]`: pult výpravcu. Schéma tratí so všetkými vlakmi, trasa vlaku, koľajisko pod schémou, filter, hľadanie, návrat na mapu a mobil. Aj návod na pulte a vlak, ktorý už nepôjde ďalej. Asi 40 sekúnd.
- `pohlad.mjs`: živý pohľad na pulte výpravcu (stanica, vlak, kvalita, zväčšenie, mobil, zavretie). `KROKY=tools/skusky/pohlad.mjs node tools/skusky/plan.mjs "Kraľovany" 09:00:00`, asi tri minúty.
- `kamera.mjs`: koľko pult a kamera zaťažujú počítač (vypnutá, zapnutá, prepnutie stanice, najdlhšie zaseknutie). `KROKY=tools/skusky/kamera.mjs node tools/skusky/plan.mjs "Zvolen osobná stanica" 03:15:00`, asi minúta.
- `stanica-pesi.mjs`: telefón cestujúceho a server určia pešiemu hráčovi rovnakú stanicu, aj kde je úzka trať hneď pri veľkej stanici. Treba php, asi 2 sekundy.
- `nastup-uzka.mjs`: cestujúci v Poprade a Ružomberku: odchody z oboch staníc v telefóne, lístok, nástup do električky, do vlaku na hlavnej stanici aj k hráčovi na Korytničke. Asi minútu.
- `plan-trasy.php`: platená okľuka na kóde servera: podvrhnutá dĺžka, vynechaná zastávka, preskočenie do cieľa, úsek platený raz, výplata len raz a rovnaký výpočet v hre (treba node). Asi 3 sekundy.
- `plan-trasy.mjs [tel] [/tmp/obr]`: vlastný vlak v Jazde online: výber začiatku, cieľa, zastávok a smeru v zozname aj na mape, štart podľa plánu a misia so zastávkou (`src/vyber-stanice.js`). Asi minúta.
- `zapisnik.mjs [priečinok]`: zápisník s trasou a plán voľnej jazdy na počítači, mobile a bez prihlásenia: ponuka cieľa, hľadanie, zastávky, výhybky pod cudzím vlakom a v ceste výpravcu, obnovenie stránky, záložný plán, misia len na čítanie. `LEN=pc` spustí len časť.
- `podrzanie.mjs`: dlhé podržanie prsta na telefóne neukáže kontextovú ponuku ani výber textu a nepustí páku či húkačku, v textovom poli ponuka ostáva, panel výhybky nezakrýva tlačidlá pri pákach. `BEZ=1` spustí skúšku bez opravy. Asi pol minúty.
- `pohlad-mapka.mjs`: v zväčšenom živom pohľade sa tlačidlo Späť na pult neprekrýva s mapkou ani s tromi tlačidlami. `KROKY=tools/skusky/pohlad-mapka.mjs node tools/skusky/plan.mjs "Kraľovany" 09:00:00`, asi minútu.
- `mapa-hracov.mjs [HH:MM:SS]`: mapa vlakov. Lišta so stavom a počasím, reliéf, karta vlaku, hráča a stanice, grafikon tratí (časy musia sedieť s polohou vlaku), hľadanie, filtre, kto riadi, oddelenie od pultu, všetko na počítači. Asi 40 sekúnd.
- `mapa-mobil.mjs`: Mapa na telefóne a tablete. Vyťahovanie panela prstom, zoznam vlakov a misií, karta vlaku, stanice a auta, hľadanie s klávesnicou, otočenie a šesť rozmerov. Asi 40 sekúnd. Spoločný základ oboch skúšok je `_mapa.mjs`.
- `grafikony.mjs`: stránka Grafikony (tabuľa stanice, trať, vlak, deň, hodina, hľadanie, meškanie, mobil). `UDAJE` = koreň hry s inými údajmi.
- `mapa-pohlad.mjs`: ten istý živý pohľad v karte mapy hráčov, aj posun na mobile a prevzatie vlaku. `KROKY=tools/skusky/mapa-pohlad.mjs node tools/skusky/plan.mjs "Kraľovany" 09:00:00`, asi dve minúty.
- `stanicne-hodiny.mjs`: hodiny a tabule na staniciach a v halách ukazujú čas jazdy a vlaky podľa grafikonu s koľajou a meškaním, cena kreslenia. `LEN=haly` len haly, `LEN=Bystrica` len Mikuláš a Banská Bystrica. Asi štyri minúty.
- `vycvik.php`: výcvik rušňovodiča aj výpravcu na kóde servera: úplnosť učiva, čítanie, testy, skúšky, zámok misií, hodnotenie úloh na cvičnom pulte. `php tools/skusky/vycvik.php`, pár sekúnd.
- `skusobna-jazda.mjs 350 /tmp/obr cista|zaciatocnik|cervena`: skúšobná jazda výcviku v náročnej, robot jazdí podľa riadku „Teraz“, body a zápis komisie dá kód servera (`skusobna-jazda.php`). Asi 5 minút na jazdu, tri druhy môžu bežať naraz.
- `vycvik-cesta.php`: nový hráč so zapnutým zámkom od učiva po preukaz, aj neúspechy a opakovanie skúšky. `php tools/skusky/vycvik-cesta.php`, pár sekúnd.
- `vycvik.mjs`: to isté v okne prehliadača s obrázkami. `node tools/skusky/vycvik.mjs /tmp/obr`, pol minúty; `HRA=1` overí aj tlačidlo v zostavenej hre.
- `psychotesty.php`: psychotest na kóde servera: náhodné úlohy, body, hranice, čas a akcia pre vyšetrovňu. `php tools/skusky/psychotesty.php`, pár sekúnd.
- `psychotesty.mjs`: celý psychotest v okne prehliadača, robot ho urobí klávesmi na počítači a dotykom na obrazovke telefónu. `SIRKA=1 node tools/skusky/psychotesty.mjs /tmp/obr`, asi 5 minút, úlohy bežia v skutočnom čase; `TEL=1` len telefón.
- `vycvik-kniha.mjs`: každá strana učebnice na šiestich obrazovkách, či má kresbu a zhrnutie a či nič nepretečie. `node tools/skusky/vycvik-kniha.mjs /tmp/kniha pomoc6` odfotí vymenované strany, `HAROK=1` všetky kresby. Asi 15 sekúnd, bez servera.
- `trenazer.mjs`: trenažér v kabíne z učebnice. Robot odjazdí päť cvičení dobre aj zle a overí, že sa vráti pôvodný vlak, denná doba aj uložená jazda. `CAST=1`, `2`, `3` sa dajú pustiť naraz, spolu asi minúta. `CAST=4` skúša obrazovku načítania pred cvičením a skúšobnou jazdou, bez grafickej karty trvá niekoľko minút.
- `skuska-vrutky.mjs`: skúšobná komisia vo Vrútkach. Prihláška vo Výcviku, tlačidlo do stanice, označené vlaky v ponuke Hrať online a vchod do skúšobnej miestnosti. Asi 2 minúty.
- `znacky.mjs`: zoznam značiek a návestí v učebnici, každý 3D model, otáčanie, kapitola a test. `node tools/skusky/znacky.mjs /tmp/obr`, asi minúta, `MOBIL=1` telefón.
- `cvicny-rusen.php`: cvičný rušeň za celý výcvik, raz na účet, nepredajný. `php tools/skusky/cvicny-rusen.php`, sekunda.
- `popisy.mjs`: či má každé vozidlo v depe podrobný popis. `node tools/skusky/popisy.mjs [id]`, s id vypíše celý popis a históriu.
- `sleduj-web.mjs SÚBOR`: počas nahrávania pýta každé 2 s hlavnú stránku a verziu, zapíše časy a chyby. Skončí, keď vznikne `SÚBOR.stop`.
- `agregat.mjs [priečinok]`: naftový agregát elektrárne: spustenie prvkami v kabíne, rozjazd, úbytok nafty, ručná pumpa, dynamo, brzdenie a vypnutie motora (asi minúta)
- `vykolajenie.mjs [priečinok]`: elektráreň v zákrutách na úzkych koľajach (povolenou rýchlosťou nič, pri 38 km/h varovanie a prevrátenie von), karta nehody a prestavba na bežné koľaje v depe aj jazda z Banskej Bystrice. S RYCHLO=1 asi 2 minúty.
- `vylepsenia.php`, `vylepsenia.mjs`: platené vylepšenia vlastných vozidiel. Prvá skúša ceny a pravidlá servera, druhá ponuku v depe, tempomat, ťah v daždi a nočné svetlá. `node tools/skusky/vylepsenia.mjs /tmp/vyl` (`MOBIL=1` pridá obrázky telefónu).
- `vnutro.mjs`: obrázky vnútra vozňov zo štyroch miest, prechod a počet trojuholníkov zvnútra a zvonku. `KUFRE=1 node tools/skusky/vnutro.mjs B,BC /tmp/vn` (najviac 3 vozne naraz, `BEZ=1` bez obrázkov).
- `plochy.mjs`: blikajúce plochy na rušňoch, jednotkách, vozňoch, MUV, drezinách a v kabínach, bez prehliadača. Nájde dve rôzne farebné plochy v tej istej rovine. `node tools/skusky/plochy.mjs [typ …]`, všetky naraz asi 2 minúty, `DETAIL=1` vypíše miesta, `DIEL=0/4` len štvrtinu, `KONCE=1` len čelá. Po každom novom vozidle spustiť.
- `vozne-vnutro.mjs`: vnútra vozňov bez prehliadača: prechod celým vozňom, dvere, dosah na sedadlá a postele, kolená v stole. `node tools/skusky/vozne-vnutro.mjs [typ vozňa … | jednotky]`, všetkých 36 vozňov pol minúty, `DETAIL=1` vypíše miesta.
- `rozhovor.mjs`: rozhovory s policajtom a so strážnikom bez hry, prejde všetky odpovede (sekunda, `VYPIS=1` vypíše vety). `rozhovor-obr.mjs [priečinok] [mobil]`: ukážka kontroly lístka v paneli hry s obrázkami, asi minúta.
- `vagon-zivot.mjs`: rozhovor s cestujúcim, sadnutie, ľahnutie, vlak zvonku a ich tlačidlá v prehliadači. `node tools/skusky/vagon-zivot.mjs /tmp/obr [mobil | postel]`, asi minúta.
- `nastup-mapa.mjs`: nástup z mapy hráčov do vlaku z poriadku, práca sprievodcu (lístky, hlásenie, ohlásenie stanice, pokyn na odchod) alebo cesta cestujúceho; `noc` = lôžko, prítmie, spánok a budenie. `node tools/skusky/nastup-mapa.mjs [mobil | cestujuci | cesta | noc | noc-mobil | stali | stali-mobil | hodnost | hodnost-mobil]`, asi 90 sekúnd.
- `sprievodca-praca.php`: odmena, strop a správy sprievodcu na kóde servera. `php tools/skusky/sprievodca-praca.php`, sekunda.
- `sprievodca-menu.mjs [mobil | stojato]`: položka Sprievodca v ponuke Hrať online, zamknutá bez výcviku, výber vlaku a nástup do služby. Minúta.
- `cestujuci-mapa.mjs [mobil | navrat]`: nástup z Mapy ako cestujúci s lístkom na hodinu a chôdza po vlaku. Asi dve minúty.
- `dvaja.mjs`: misia pre dvoch bez prehliadača: rušňovodič aj sprievodca odohrajú všetkých 10 udalostí proti kódu servera (`dvaja-server.php`). `node tools/skusky/dvaja.mjs`, pár sekúnd.
- `dvaja-hra.mjs`: panely misie pre dvoch a nástup sprievodcu do vlaku hráča v prehliadači. `node tools/skusky/dvaja-hra.mjs [mobil]`, asi minúta.
- `odtiahni.php` a `odtiahni.mjs [stanica]`: odtiahnutie cudzích vozňov ako servisná misia: server (komu a kedy sa ponúkne, odmena, zneužitie) a celá jazda v prehliadači od ponuky po odmenu, asi 90 sekúnd na stanicu. `MOBIL=1` telefón, `RYCHLO=1` bez obrázkov, `BEZNEHODY=1` bez nehody, `UKAZ=1` vypíše kroky riadka Teraz. Odpovede servera dáva `odtiahni-server.php`.
- `posun-dvaja.php`, `posun-dvaja.mjs [stanica alebo vsetky]`: posun vo dvojici: server (`php`) a celá misia s dvoma prehliadačmi od pozvánky po odmenu; `vsetky` prejde šesť staníc asi za 20 minút. Po zmene koľají v staniciach najprv `node tools/posun-dvaja.mjs`
- `mosty-zvuk.cjs priečinok [km/h]`: zvuk oceľového mosta, mosta so štrkom a tunela, vypíše zmenu pásiem v dB oproti trati.
- `chodec.mjs [mobil]` a `chodec.php`: Pokračovať ako postava (miesto pešo, z koľaje na bezpečné miesto, ten istý vlak, vozeň, sedadlo a lístok, vlak, ktorý medzitým skončil, ponuka v menu aj pri Cestujúcom). Asi dve a pol minúty, časť na serveri sekunda.
- `vyhodenie.mjs [mobil]`: hráč bez lístka vyhodený z vlaku zo strany cestujúceho aj sprievodcu. Asi minúta a pol; pravidlá na serveri skúša `cestujuci.php`.
- `cestujuci-obr.mjs`: tri obrázky cestujúcich vo vozni a kontrola, že podrobnejší ľudia sú len v Ultra. `node tools/skusky/cestujuci-obr.mjs /tmp/obr [low | mid | full | ultra]`, asi dve minúty.
- `vagon-vykon.mjs`: koľko sa kreslí v kabíne, vo vozni a pri pohľade na vlak zvonku, a kde ide čas výpočtu. `node tools/skusky/vagon-vykon.mjs [text súpravy] [profil]`, asi minúta. Milisekundy porovnávať len na tom istom stroji.
- `instruktor.mjs`: inštruktor v cvičných jazdách: na čo upozorní a na čo nie, vypnutie, zhrnutie. `node tools/skusky/instruktor.mjs /tmp/obr`, MOBIL=1 = telefón.
- `stavby-zasek.mjs`: najdlhší krok, kým sa postaví čata na trati, rozostavaný dom, cvičenie hasičov a expedícia skladu. `node tools/skusky/stavby-zasek.mjs /tmp/hra/trains.js Vrútky`, pri staniciach bez voľného miesta čatu vynechá.
- `vykon.mjs`: výkon za jazdy cez skutočnú krajinu: čas výpočtu aj kreslenia na snímku, počet kreslení, funkcie s najväčším podielom, zaseky s miestom v kóde, pamäť a chyby v konzole. Najprv `node tools/zostav.mjs --citatelne /tmp/hra` (nezmenšená hra mimo assets), potom `KRESLI=1 node tools/skusky/vykon.mjs /tmp/hra/trains.js "Kraľovany" 1500 12 full 0 33`. Staršia verzia sa porovná cez KOREN. Milisekundy len na tom istom stroji.
- `zoradenie.mjs`: zoradenie a filtre v depe, poradie podľa každého údaja, elektrické a motorové, moje a prenajaté, zapamätanie po obnovení (`MOBIL=1` telefón).
- `biznis.php`: spoločný prehľad majetku v Mojom biznise: zaplatené, zarobené, predaj, návratnosť, príjem podľa dní.
- `sypky.php`: obilné silá na serveri: kúpa, zárobok za odvezený vlak cez skutočnú misiu, zásoba, predaj a zásahy správcu (pár sekúnd). Obrazovku skúša `LEN=sypky moje-depo.mjs`, tabuľu s menom na sile `LEN=silo moje-depo.mjs`. Zoznam síl vyrába `tools/sypky.mjs`.
- `LEN=mapa moje-depo.mjs`: okrem mapy skúša aj potvrdenie nákupu (src/potvrdenie.js): text, Zrušiť, Escape, dvojklik a veľkosť tlačidiel na telefóne. V skúškach sa kúpa potvrdí cez `kl('ano')`.
- `trnava-zapad.mjs`: misie pre dvoch na západe Trnavy (Drôt za rušňom, Mráz 1979) bez prehliadača: napätie drôtu, pece a panely oboch hráčov (sekunda). Celé jazdy: `SADA=trnava-stroje VOZIDLO=754 STANICA=Vrútky OB=lahka LAD=900 node tools/skusky/karci-jazda.mjs hkov1` (aj hkov2, hkov3; `SADA=trnava-sklo` hskl1 až hskl3), príchod do areálu skráti `ZAC=Brestovany`. Naraz najviac dve, inak dôjde pamäť.
- `podnik-historia.mjs`: história podnikov (`data/podniky/<id>.json`): tvar, poradie rokov, zdroje a zobrazenie na karte; vypíše aj podniky, ktorým história chýba (sekunda).
- `vsetko.php`: jeden hráč vlastní všetko (715 staníc, silá, podniky, bane): počet dotazov a čas každej časti Môjho biznisu (sekunda). `LEN=vsetko moje-depo.mjs` s tými istými údajmi meria mapu a skontroluje opis každého miesta na počítači aj na šírke 390.
- `priemysel.php`: priemyselné podniky na serveri: kúpa, zárobok za vlak iného hráča (dvakrát) a vlastný (základ), zásoba, predaj, zásahy správcu a depo so živým hráčom (pár sekúnd). Obrazovku skúša `LEN=mapa moje-depo.mjs`.
- `rdepa.php`: skutočné rušňové depá na serveri: zoznam sedí s halami na mape, kúpa, viac majiteľov, zámok štartu, predaj, obchod a správca (sekunda). Štart z kúpeného depa v hre skúša `KUP="Štrba OŽ" SUPR=0 node tools/skusky/vyjazd.mjs`, Čierny Balog potrebuje aj `RUS=elektraren`.
- `kupaliska.php`: kúpaliská na serveri: kúpa, denný zisk podľa sezóny a víkendu, príplatok za vlaky, viac majiteľov, predaj a správca (sekunda). Obrazovku skúša `LEN=mapa moje-depo.mjs`.
- `kupaliska-obr.mjs`: obrázky modelov kúpalísk bez hry a počet trojuholníkov (všetky asi 5 sekúnd). Modely vyrába `tools/kupaliska-model.py` z údajov, ktoré stiahne `tools/kupaliska.py`; `src/modely/stavby/kupaliska.json` ručne nemeniť.
- `krajina.mjs`: krajina z Map editora bez Pythonu, dve miesta naraz (asi 30 sekúnd na dvojicu).
- `stadiony.php`: futbalové štadióny na serveri: rozpis, prípravné zápasy, výsledok od správcu, žreb, výplata majiteľom, stávky, limity a kurzy, zrušený a preložený zápas, obchod, predaj a správca (sekunda). Obrazovku skúša `LEN=mapa moje-depo.mjs`.
- `letiska.php`: letiská na serveri: skutočné lety z napodobneného zdroja, kúpa, denná výplata každému majiteľovi, odhad pri výpadku, otvorenie Popradu po týždni, obchod, predaj a správca (sekunda). Obrazovku skúša `LEN=mapa moje-depo.mjs`.
- `letiska-jazdy.php`: jazdy taxíkom na letisko a misie letísk na serveri (poloha a čas taxíka, denný limit, zisk majiteľov, odomknutie, dvojica vodič a taxikár), sekunda. `letiska-jazda.mjs`: to isté v prehliadači s napodobeným serverom, asi 3 minúty, SNIM=1 uloží snímky.
- `karci-dvaja.mjs`: misia Prvé svetlo od pozvánky po odmenu, Karči a Domino v dvoch prehliadačoch na skutočnom WordPresse, asi 6 minút (`SKUSKA=karci-dvaja.mjs python3 -I tools/skusky/server-hra.py /priečinok/s/wordpressom [snímky]`).
- Predný Choč: `choc.mjs [mobil]` čistina, rogalisti podľa ročného obdobia a počasia, let bez motora, stupák, variometer, pristátie a núdzové pristátie (asi 3 min), `LEN=obr` len snímky čistiny, vtákov a oblakov.
- Letisko Lisková: `letisko-liskova.php` skúša kúpu, dennú dotáciu, zatvorenie, tri misie a odmeny na serveri (sekunda), `rogalo.mjs [mobil]` vzlet, let, pristátie, núdzové pristátie, dolet a Cessnu v prehliadači (asi minútu), `rogalo-misie.mjs scp|strom|suciast` celú misiu (asi minútu), `LEN=liskova moje-depo.mjs` kartu v Mojom biznise a `letisko-obr.mjs` zábery areálu alebo iného miesta z Map editora. Snímky: SNIM=1, MIERKA=2 ostrejšie.
- `letiska-dvaja.mjs`: misia Hmla nad Tatrami od pozvánky po odmenu, dva prehliadače na skutočnom WordPresse, asi 20 minút (`SKUSKA=letiska-dvaja.mjs python3 -I tools/skusky/server-hra.py /priečinok/s/wordpressom [snímky]`). Vlakové misie letísk odjazdí `SADA=letiska-2 STANICA=Vrútky node tools/skusky/karci-jazda.mjs hlev1`, `odlet` vo výpise je čas do odletu každú minútu. Naraz nespúšťať viac ako dve jazdy, dôjde pamäť.
- `priemysel-tabulka.php`: výmena kľúča tabuliek podnikov na skutočnej MariaDB, doterajší majitelia musia ostať (sekunda, potrebuje prázdnu databázu).
- `banka.php`: pôžičky od banky na serveri: hranica bez príjmu, výpočet príjmu, splátky, omeškanie, predčasné splatenie (pár sekúnd). Obrazovku skúša `LEN=banka moje-depo.mjs`.
- `policia.php`: Dopravný úrad a polícia na kóde servera (kúpa, kontroly, pokuty, konflikty, vyšetrovanie nehôd, päť misií), sekunda.
- `policia.mjs`: policajt v prehliadači, server je napodobený. `LEN=menu|sluzba|zbran|strelba|zasah|zakaz|hpol1|hpol2|hpol3|hpol4|hpol5` jedna časť (asi minúta), `SNIM=1` uloží snímky, `SNIM=z7-hrac` len jednu (snímky skúšku veľmi spomaľujú). Služobná zbraň: `zbran` vzdanie a zadržanie, `strelba` sebaobrana a záchranka, `zasah` zasiahnutý hráč a pokuta, `zakaz` zákaz, skúška z pravidiel a vlastný pád.
- `bohati.php`: rebríček hráčov v Mojom biznise (bohatstvo, denný príjem, poradie, čo ide von). V prehliadači `LEN=hraci node moje-depo.mjs`.
- `nakupy.php`: história nákupov a kto čo vlastní (doplnenie z pohybov, obchodov a zásahov správcu, staré nákupy bez dátumu, hľadanie, čo ide von). V prehliadači je v `LEN=hraci node moje-depo.mjs`, na skutočnej databáze vo `wordpress.py`.
- `centrala.php`: centrálna banka na serveri: kúpa, denná výplata, poplatky z obchodov, presun podielu medzi hráčmi, prehľad transakcií a čo v ňom nesmie byť (pár sekúnd). Obrazovku skúša `LEN=centrala moje-depo.mjs`.
- `centrala-naraz.py`: tá istá banka na skutočnom WordPresse a MariaDB, 12 kúp, výplat a predajov naraz a stránka správcu.
- `biznis-naraz.py`: všetky peniaze v Mojom biznise na skutočnom WordPresse a MariaDB: dvaja prihlásení hráči, kúpa, predaj, obchod, posielanie eur, pôžička, výplaty, stávky a ruleta, každá platba aj 10-krát naraz (asi 90 s)
- `centrala-misie.php` a `centrala-misie.mjs`: tri misie banky: odomknutie podielom, strážca, trasa cez určené stanice, zisk baní, ponuka v hre a vozne, ktoré sa cestou plnia. Zastávky na skutočných koľajach skúša `priebeh.py hcban1 hcban2 hcban3`.
- `obchod.php`: obchodovanie medzi hráčmi a posielanie eur (pravidlá, stropy, dlh, háčiky centrálnej banky, druh majetku z iného súboru). S `MYSQL=/cesta/mysqld.sock` beží na skutočnej MariaDB a navyše skúša dvojklik a kúpy naraz z viacerých procesov. V prehliadači `LEN=obchod node moje-depo.mjs`.
- `farmy.php`: farmy proti nákaze na serveri (kúpa, poradie misií, odmena podľa nákazy, záchrana, denný príjem). `farmy.mjs`: to isté v prehliadači, `LEN=biznis` kúpa v Mojom biznise, `LEN=misia` pečate, rampa a ukazovateľ nákazy, `LEN=ciel` odoslanie nákazy v cieli, `LEN=kupa` karta farmy pre dvoch s návodom na pozvanie, `LEN=dvaja` vodič, veterinár a termín (`OBR=1` aj obrázky), `FARMA=agat|topol|cer LEN=vzhlad` farma počas nákazy a po záchrane (`STAV=nakaza|zachranena POHLAD=den,kolaj,brana,noc K=-86,24`)
- `fanusikovia.php`: misie s futbalovými fanúšikmi na serveri (odomknutie štadiónom, časti tretej misie, dvojica, odmena). `fanusikovia.mjs`: nástup s policajtmi, zablokovaný odchod, plné a prázdne vozne, výstup a usporiadateľ v prehliadači, `OBR=1` uloží aj obrázky (bez nich asi 2 minúty).
- `fanusikovia-dvaja.py`: misia Plný vlak pre dvoch, dvaja prihlásení hráči v dvoch prehliadačoch na skutočnom WordPresse a MariaDB (vlastná dočasná databáza). Kúpa štadióna, pozvánka, celá jazda, odmena obom. `LIMIT=4500 python3 -I tools/skusky/fanusikovia-dvaja.py <priečinok s WordPressom> <priečinok na obrázky>`, asi 40 minút a 9 GB pamäte, treba balík `faketime`. `OBR=1` uloží obrázky, `MOBIL=1` dá druhému hráčovi telefón.
- `[OBT=narocna LIMIT=80 MIESTA=1] bana-misie.mjs <fara|voda|proti|vozik|spad|smena|metrov|vino|nadva|kamen> [priečinok]`: robot prejde celú misiu bane podľa návodu, vo dvojici dve stránky naraz (najviac tri skúšky súčasne, inak dôjde pamäť). MIESTA=1 urobí len obrázky miest. Server skúša `bana-misie.php`.
- `[BANA=Hodruša|Pezinok] bana.mjs [priečinok]`: podzemná železnica, inak Kremnica: ponuka vozidla, celá jazda s vozíkmi k výťahu a návrat na povrch, s priečinkom aj obrázky (asi 40 s).
- `zlato.php`: misie so zlatom na serveri (zlatá baňa, podiel v Kremnici, dvojica, strážca, zisk z vlakov so zlatom). `zlato.mjs`: v prehliadači trasy všetkých misií, história a video v príkaze, kúpa podielu a bane a úlohy strážcu.
- `dar-vozidla.php`: vozidlo zadarmo za misie, len raz a bez možnosti predať. `php tools/skusky/dar-vozidla.php`, sekunda.
- `jednotka-ludia.mjs 660,812`: cestujúci motorových jednotiek zblízka podrobní, ďalej jednoduchší, a počet trojuholníkov. `node tools/skusky/jednotka-ludia.mjs 660`, jednotka asi 20 sekúnd.
- `listok.php`: cesta s cieľom na kóde servera (cena, platba, pečiatky, strop XP). `php tools/skusky/listok.php`, sekunda. V hre ju skúša `nastup-mapa.mjs cesta`, asi minúta.
- `auto.mjs`: jazda autom a taxíkom v celej hre (nástup, jazda, priecestie, navigácia, taxikár, preskočenie cesty), `CAST=auto`, `kolizie` (nárazy áut, premávka obchádza odstavené auto), `vypadok` (vypadne internet), `taxi`, `telefon` (taxík na zavolanie), `zamok` (zamknuté auto a Moje vozidlá), `pozemok` (to isté na vlastnom parkovisku), `MOBIL=1` na telefóne, alebo `tunel` pustí len jednu časť, každá asi 2 minúty. `auto.php`: poloha auta a cena taxíka na kóde servera, sekunda. `ZAVORY=1 CAST=trasa CAS=2 OD=Trebišov DO=Michalovce` skúsi, či taxík pred zatvorenými závorami stojí a potom pokračuje (minúta).
- `auto-mosty.mjs`: prejde auto cestné mosty po vozovke v oboch smeroch a cesty popod ne (prepadnutie, náraz, vyskočenie na most, pilier vo vozovke). Bez údajov mosty nad 400 m, asi 2 minúty; `node tools/skusky/auto-mosty.mjs 49.0833,19.3` len okolie miesta, sekundy; `VSETKO=1 CAST=1/12` dvanástina všetkých mostov diaľnic až ciest III. triedy, asi 2 minúty na časť. `KOREN=<iná kópia hry>` porovná staršiu verziu.
- `parkovanie-cesta.mjs`: zaparkované autá a cesta, rozloží autá pri staniciach a pri domoch funkciami hry a spočíta, koľko ich zasahuje do vozovky. Celá stiahnutá mapa asi 10 minút, `STANICE=1` len stanice (2 minúty), s menami staníc len ich okolie. Nárazy áut skúša `CAST=kolizie auto.mjs`.
- `premavka-plynulost.mjs [minúty] [stanica]`: plynulosť áut pri trati (zákruty, trhnutie nabok, prudké brzdenie, autá v sebe), asi minúta. `KOREN=<iná kópia hry>` porovná staršiu verziu.
- `cestujuci.php`: cestujúci bez lístka na kóde servera (pokuta raz za jazdu, XP rušňovodiča, lístok, kontrola hráčom, ktorý je sprievodca, nastavenie), sekunda. `cestujuci-online.mjs [mobil]`: celá hra ako cestujúci od výberu stanice po výstup, asi minúta; `SNIM=1,7,9` alebo `SNIM=vsetko` uloží obrázky, `LADI=1` vypíše priebeh jazdy.
- `stanice-pesi.mjs "Žilina osobná stanica,Košice" [priečinok]`: prejde stanicu pešo ako cestujúci všade, kam sa dá, a hlási nedostupné nástupištia, chôdzu cez steny, kameru v stene, zlý výstup z vlaku, odchody a lístok v telefóne. Do priečinka uloží plán (zelená = dá sa tam dôjsť, ružová = cez stenu). Asi minúta na stanicu, `PODROBNE=1` vypíše miesta, `LISTKY=1` skúsi len telefón.
- `kamarat.php`: dvaja hráči v jednom vozni na kóde servera (kto sa kde vezie, pozvánka, rozhovor, stlmenie), sekunda. `kamarat.mjs [mobil] [jednotka]`: to isté v dvoch oknách hry, asi minúta až dve, spúšťať samostatne (dve hry berú veľa pamäte).
- `chrapanie.mjs`: ukážka chrápania z nočného vlaku ako WAV na vypočutie. `node tools/skusky/chrapanie.mjs [výstup.wav]`, pár sekúnd.
- `znacky-foto.py`: všetky druhy zarážadiel, námedzník, označník a priecestie bez svetiel zblízka. `navest-miesto.py`: ktoré návestidlo alebo značka stojí na ceste či v dome a kam ju posunúť. Zmysel návestí na celej sieti (predzvesti, rýchlostníky) kontroluje `tools/kontrola-navesti.mjs`.
- `radio-misie.mjs`, `radio-misie.php`: desať bočných misií cez vysielačku v hre (splnenie aj pokazenie) a ich odmeny na serveri. Na jedno spustenie len pár misií (`K=pes,foto ST=Šaľa`), `P=1` ukáže, ako často sa v poriadku nájde vlak oproti a rýchlik.
- `herna.php`: ruleta v stanici Ružomberok na kóde servera: výplaty všetkých polí, stropy, súbežné stávky, stávka na vlak. `php tools/skusky/herna.php`, pár sekúnd.
- `hry-stanice.php`: kúpa Ružomberského bytu, hlavne viac kúp naraz s malým zostatkom. `php tools/skusky/hry-stanice.php`, sekunda. S premennou `MYSQL` skúša aj skutočnú MariaDB (návod je v hlavičke, použi len prázdnu skúšobnú databázu).
- `herna-pozvanka.mjs`: pozvaný hráč k rulete v prehliadači: karta v menu, začiatok v Ružomberku, pozvánka počas jazdy. `node tools/skusky/herna-pozvanka.mjs`, `MOBIL=1` = telefón, asi minútu.
- `herna.mjs`: stanica Ružomberok a herňa v prehliadači proti `includes/herna.php` (cez `herna-rest.php`). `LEN=stol` = rovno k stolu, stávky a točenie, `LEN=pesi` = pešo od koľají do haly, po schodoch do herne, hra a von pred stanicu, bez `LEN` oboje. `node tools/skusky/herna.mjs [priečinok na obrázky]`, `MOBIL=vyska` alebo `MOBIL=sirka` telefón, asi 40 sekúnd.
- `zastavky-ludia.mjs /tmp/obr "Ružomberok" "Žilina osobná stanica"`: ľudia na autobusových zastávkach pri stanici nestoja v rade ani v sebe, obrázok prvej zastávky, asi 40 sekúnd na stanicu.
- `ludia-obraz.mjs`: obrázok ľudí a tvárí bez hry, zima aj leto, stupeň 0 až 3, počet trojuholníkov
- `ludia-hra.mjs`: ľudia v hre na každom stupni kvality: obrázok, kreslenia, trojuholníky, chyby shaderov
- `historia.mjs`: skutočná história pri misiách stanice: zdroje, videá, priznaná vymyslená časť
- `handlova.php`: misie z Handlovej na serveri: podiel, dve misie pre dvoch, šiesta po piatich, kahanec a pamätný vozeň len raz a nikdy na predaj. Celá jazda: `SADA=handlova VOZIDLO=754 STANICA=Vrútky OB=lahka LAD=420 node tools/skusky/karci-jazda.mjs hhan1`, tri až sedem minút.
- `handlova-obrazky.mjs 754 /tmp/obr kabina`: obrázok kahanca v kabíne, `tunel` = voda v Bralskom tuneli, `VOZ=UHP` = pamätný vozeň zvonku. Pol minúty.
- `cadca.php`: misie z Čadce na serveri: podiel, misia pre dvoch, piata po štyroch. `php tools/skusky/cadca.php`, sekunda. Celá jazda: `SADA=cadca VOZIDLO=754 STANICA=Vrútky OB=lahka LAD=540 node tools/skusky/karci-jazda.mjs hcad1 0`.
- `pancier.php`: misie zo Zvolena na serveri: podiel, povinná misia pre dvoch, šiesta po piatich, rušeň len raz a nikdy na predaj. `php tools/skusky/pancier.php`, sekunda.
- `kupele.php`: kúpele Korytnica na serveri: vypnuté, kúpa s rušňom, zárobok z vody a hostí cez skutočnú misiu, denný počet, iný hráč vo vlaku, predaj, správca. Chýbajúcu trať si doplní do dočasnej kópie. `php tools/skusky/kupele.php`, sekunda. Obrazovku skúša `LEN=mapa moje-depo.mjs`.
- `kupele-vlaky.mjs`: vlaky s vodou a hosťami v ponuke misií, bez prehliadača, sekunda.
- `korytnica.php`: Korytnička na serveri: vypnutý prepínač, zámok kúpou kúpeľov, poradie štyroch misií, rušne ku kúpe a za misie. Chýbajúce stanice a rušne si doplní len do dočasnej kópie. `php tools/skusky/korytnica.php`, sekunda.
- `chrapanie.mjs`: ukážka chrápania z nočného vlaku alebo Matejovej pesničky ako WAV na vypočutie. `node tools/skusky/chrapanie.mjs [výstup.wav] [piesen]`, pár sekúnd.
- `stali.php`: stáli cestujúci na kóde servera (poradie krokov, prestávka, odmena). `php tools/skusky/stali.php`, sekunda. Všetky štyri príbehy v hre prejde `nastup-mapa.mjs stali`, asi minúta.
- `sprievodca-ulohy.mjs`: prosby cestujúcich podľa hodnosti sprievodcu, vždy jedna správna odpoveď. `node tools/skusky/sprievodca-ulohy.mjs`, sekunda. V hre ich skúša `nastup-mapa.mjs hodnost`, asi minúta.
- Misie do huty v Krompachoch: `SADA=krompachy OB=lahka VOZIDLO=754 STANICA=Vrútky ZAC=Ružín node tools/skusky/karci-jazda.mjs hkro1` (až `hkro3`), od Ružína po koniec asi 10 minút každá.
- `drezina-misie.php`: misie s drezinou na kóde servera: krádež, pokuta, poradie, úlohy parťáka, odmena obom a drezina raz každému. `php tools/skusky/drezina-misie.php`, sekunda.
- `drezina-hliadka.mjs`: nočná hliadka bez prehliadača: čo vidí a počuje, naháňa a stratí stopu, stály strážnik a rozhovor, polícia pri úteku (sekunda).
- `drezina-cesta.mjs`: výpočet, či sa dá v každej obtiažnosti prejsť pomedzi strážnikov aj sám, od začiatku ku kľúču a k drezine. Pustiť po každej zmene trás a debien v src/drezina-miesta.js.
- `drezina-nocna-dvaja.mjs`: nočná misia pre dvoch v dvoch prehliadačoch so skutočným kódom servera, od výzvy po odmenu obom (asi 3 minúty, `ODISIEL=1` skúsi odchod druhého hráča).
- `drezina-hra.mjs`: ponuka a celá nočná misia v prehliadači, od kľúča po útek cez výhybku (`OBM=0` až `9` miesto kľúča, `ZLE=1` útek bez prehodenia výhybky, `mobil`, asi 5 minút, `BEZ_SNIMOK=1` rýchlejšie).
- `drezina-dvaja.mjs`: jazda na drezine v prehliadači, sám aj vo dvojici: rytmus a rýchlosti, brzda, chôdza po plošine, vypadnutie a návrat, konár na koľaji, úloha parťáka a noc (`BEZ_SNIMOK=1` bez snímok, asi 2 minúty; `mobil`, so `STOJATO=1` nastojato; `KRATKO=1` len začiatok).
- `drezina-misia.mjs`: drezina nie je v ponuke, obchode ani v prenájme, v misii však ide a potom sa vráti pôvodný rušeň. `node tools/skusky/drezina-misia.mjs`, asi pol minúty.
- `para-misie.php`: misia Posledná para na kóde servera: začiatok, dvojica, pokuta, odmena, rušeň 475.1 raz. `php tools/skusky/para-misie.php`, sekunda.
- `para-hra.mjs`: celá misia v prehliadači od páky po útek, asi 5 minút. `CAST=utek` začne až na točni, `VOLNY=0/1/2` vyberie voľný smer (Pravno, Handlová, Chynorany), `ZLE=smer` alebo `ZLE=vozik` skúša chytenie, `BEZ_SNIMOK=1` bez snímok, `mobil`.
- `vykres.php`: misia Výkres z roku 1940 na kóde servera: začiatok, dvojica, pokuta, odmena. `php tools/skusky/vykres.php`, sekunda.
- `vykres-hra.mjs`: tá istá misia v prehliadači od výkresu po odchod z vlečky, asi 2 minúty, skontroluje aj miesta skrýš a strážnikov. `OBM=číslo` vyberie skrýšu, `NAHLAS=1` skúša priveľmi hlasný odchod, `CAST=mapa` vypíše voľné miesta v areáli, `BEZ_SNIMOK=1` bez snímok.
- `para-dvaja.mjs`: tá istá misia vo dvojici, dve hry prepojené v jednom prehliadači.
- `kocka-misia.php`: misia Kocka číslo sedem na kóde servera: začiatok, dvojica, pokuta, odmena. `php tools/skusky/kocka-misia.php`, sekunda.
- `kocka-hra.mjs`: celá misia v prehliadači od dvora po Vrútky, asi 5 minút. `HLUK=1` skúša chytenie, `CAST=scena` len dvor, `CAST=den` dvor cez deň, `BEZ_SNIMOK=1` rýchlejšie.
- `kocka-dvaja.mjs`: tá istá misia vo dvojici, dve hry prepojené v jednom prehliadači.
- Misie Prefy Sučany s nákladom: `LAD=520 SADA=sucany OB=lahka VOZIDLO=754 STANICA=Vrútky node tools/skusky/karci-jazda.mjs hsuc2`, pre `hsuc3` `STANICA=Martin`.
- `depo-ulozenie.mjs`: nákup v obchode depa a uloženie úpravy odošlú požiadavku na server. `node tools/skusky/depo-ulozenie.mjs`, asi pol minúty.
- `vlastne-znacky.php`: nahratie, schválenie a zamietnutie vlastnej značky, výber vzhľadu do misií a pole `vz` v polohe vlaku na kóde servera. `php tools/skusky/vlastne-znacky.php`, sekunda.
- `vlastny-vzhlad.mjs`: riadok Moje vlaky v menu, vlastný vzhľad v misii, cudzí vlak, prepínač v depe a nahratie obrázka. `node tools/skusky/vlastny-vzhlad.mjs /tmp/vz` (`MOBIL=1` telefón, len menu a depo), asi minúta.
- `brzdy-zvuk.cjs priečinok [koreň hry]`: zastavenie a odbrzdenie vlaku so starými, novými a nákladnými vozňami, vypíše hlasitosť a počet syknutí. Druhý údaj umožní porovnať inú kópiu hry.
- `stanica-zvuk.cjs priečinok [nastupiste|hala|noc|dazd]`: ľudia v stanici tak, ako ich hrá hra, uloží mp3 a vypíše hlasitosť po sekundách; `ZDROJ=` iná kópia hry na porovnanie pred a po.
- `okolie-zvuk.cjs priečinok [scéna …]`: ukážky ozveny húkačky (rovina, údolie, mesto), zvukov stanice a noci, vypíše oneskorenie a silu odrazov.
- `depo-kupa.mjs`: animácia po kúpe vozidla v depe (príchod, nápis, preskočenie, mobil). `node tools/skusky/depo-kupa.mjs [priečinok na snímky]`, asi minúta.
- `kupa-zvuk.cjs priečinok [rad alebo vozen …]`: zvuk po kúpe vozidla v hale depa.
- `elektraren-zvuk.cjs priečinok [k alebo v]`: motor Karčiho elektrárne od naštartovania po plný ťah, z kabíny a zvonku. Na porovnanie `HLASY=` iný hlasy.js a `OT=550:1800`.
- `hermes-chat.php`: výpravca Hermes v chate: rozoznanie otázok a príkazov, práva správcu, potvrdenie, strop AI, reporty a komentáre, na kóde servera s napodobneným chatom. `php tools/skusky/hermes-chat.php`, sekunda.
- `dennik.php` a `dennik.mjs`: novinky, články, denník zmien, údaje pre základný kameň a novinky v hlavnom menu. `php tools/skusky/dennik.php /tmp/novinky && node tools/skusky/dennik.mjs /tmp/novinky`, pol minúty.
- `ai-naraz.php`: strop na AI a denný limit otázok pri skutočnom súbehu, 12 procesov naraz nad dočasnou databázou MariaDB, AI je napodobnená. `php tools/skusky/ai-naraz.php`, asi 10 sekúnd, treba balíky mariadb-server a php-mysql.
- `vyjazd-depa.mjs` (`RZ=1000` alebo `RZ=760` pre úzkorozchodné depá, štyri také haly inak hlási ako chybu): výjazd z depa pre všetky haly naraz, bez prehliadača, pár sekúnd: rušeň sa zmestí do haly, nájde sa voľná koľaj pre vozne a po ceste z návodu k nim naozaj dôjde. `node tools/skusky/vyjazd-depa.mjs 17 6` = dĺžka rušňa a počet vozňov. Spustiť po zmene koľajovej siete, hál alebo odstavených vlakov.
- `pripojky.mjs`: koľaje do vlastných diep hráčov, bez prehliadača, pár sekúnd: každý pozemok v ponuke sa pripojí na trať bez zlomu a prudkého sklonu, nemení cudzie výhybky, automatické vlaky doň nezájdu a rušeň prejde do haly aj späť. Spustiť po zmene koľají alebo `assets/pozemky.json`. Celá cesta v hre (presun starého depa, hala, jazda dnu a von, 12 hodín vlakov z grafikonu, asi 3 minúty): `LEN=jazda POZ=LM5 node tools/skusky/moje-depo.mjs /tmp/md`, POZ aj VR1 alebo TT5. Ako depo vyzerá v krajine: `LEN=hra POZ=LM5 UHLY=1 node tools/skusky/moje-depo.mjs /tmp/md`.
- `vyjazd.mjs`: to isté v hre: tlačidlo v úprave rušňa, výber depa, štart v hale, jazda podľa návodu, pripojenie vozňov. `OBR=/tmp/ob node tools/skusky/vyjazd.mjs Trnava`, ďalšie voľby `SUPR=0`, `RUS=350`, `MOBIL=1`, `F5=1`.
- `dvojite.php`: funkcie, triedy a konštanty, ktoré sú v PHP súboroch dvakrát (stránka by spadla). Pustiť pred každým vydaním: `php tools/skusky/dvojite.php ../hedlajner-my/plugins`, sekunda.
- `kabiny.mjs [rušne] [priečinok na obrázky]`: nápisy a prvky vo všetkých kabínach z oboch stanovíšť. Nájde nápis orezaný okrajom, premaľovaný, zrkadlový, zakrytý iným dielom a prvok, ktorý je schovaný, vo vzduchu, nedosiahnuteľný alebo bez popisu. `DIEL=0/3` = len tretina vozidiel, `PRVY=1` = len prvé stanovište, `BLIZKO=1` = aj pohľad zblízka, `PRVKY=1` = zoznam prvkov, `HLADAJ=pistala|autoradio|zapisnik` = nájde na pulte voľné miesto. Všetko v troch procesoch asi 4 minúty. Nemeria ručičky mimo stupnice ani blikanie plôch.
- `kabradio-plochy.mjs`: rádio v kabíne nemá dve prekrývajúce sa plochy v jednej rovine (v hre by blikali). Bez hry, asi sekunda.
- `kabradio.mjs [mobil]`: rádio v kabíne. Kliknutie na rádio, výber stanice, stíšenie rušňa, prednosť vysielačky, hudba vo vozňoch, druhý hráč ju počuje a vypne, stanica bez vysielania, ticho v menu. Stanice aj server sú napodobené, asi dve minúty.
- `wordpress.py`: (`PORADIE=zoznam` skúsi aj nahrávanie po jednom súbore) celý doplnok na skutočnom WordPresse s vlastnou databázou: prechod zo starej verzie, nová databáza, tabuľky, verejné stránky a všetky stránky administrácie. Pustiť pred každým vydaním: `python3 tools/skusky/wordpress.py <priečinok WordPressu> origin/main`, asi minúta. Odkiaľ vziať WordPress, je napísané v súbore.
- `para-zvuk.cjs priečinok [jazda,kabina,pistala,stojky,delo]`: parný rušeň 320.2 a kanón tankového vozňa.

- `dvaja-online/` viac hráčov naraz na skutočnom WordPresse (zrážka, cestujúci, Zvolen pre dvoch, bane), opis je v jeho README.

- `node tools/skusky/presla-stanica.mjs hkarci1`: vlak prejde stanice bez zastavenia; hláška „K ďalšej stanici nevedie cesta týmto smerom“ sa smie ukázať len v opačnom smere a za cieľom (RYCH=km/h, SADA, VOZIDLO, STANICA ako pri karci-jazda.mjs).

- `node tools/skusky/presla-stanica.mjs hkarci1`: vlak prejde stanice bez zastavenia; hláška „K ďalšej stanici nevedie cesta týmto smerom“ sa smie ukázať len v opačnom smere a za cieľom (RYCH=km/h, SADA, VOZIDLO, STANICA ako pri karci-jazda.mjs).
- `hlasenia.mjs [stanica …]`: vety staničného rozhlasu za dve hodiny prevádzky, či majú smer, koľaj a pravidelný odchod podľa tabule a či má každý kúsok vety nahrávku v `tools/hlasy.py`. Bez zvuku, asi minútu a pol. Koľaj bez čísla je tam, kde ju nemá ani mapa.
- `../hlasenia/ukazky.mjs`: vyrobí ukážky staničných hlásení na vypočutie so znelkou a ozvenou ako v hre, bez spustenia hry.
- `telefon.mjs priečinok`: prejde menu, jazdu, chôdzu a depo prstom (`LEN=menu|jazda|pesi|depo`). Spúšťa sa s `telefon-oko.mjs`, ktoré z ľubovoľnej skúšky spraví telefón a pri každom obrázku vypíše prekryté tlačidlá, tlačidlá pod 34 bodov, prvky mimo obrazovky a texty o klávesnici: `TEL=360x660 node --import ./tools/skusky/telefon-oko.mjs tools/skusky/telefon.mjs /tmp/tel`. Naležato 740x340 a 844x360. Skúšky, ktoré merajú šírku na počítači, pod ním skončia chybou.

- `php tools/skusky/cierna.php`: misie Suchý prístav na serveri (podiel, misia pre dvoch, šiesta po piatich, odznak, cena reštartu). Celá jazda: `SADA=cierna VOZIDLO=131 STANICA=Vrútky OB=lahka LAD=700 node tools/skusky/karci-jazda.mjs hcie1`.
- `node tools/skusky/zaciatok-misie.mjs`: začiatok misie v stanici, kde stojí vlak iného hráča: vedľajšia koľaj, opustený vlak, skúšobný účet, voľná jazda, vlak pri ďalšej zastávke a hláška s menom, keď je všetko obsadené. Asi minútu. Uvoľnenie koľaje na serveri skúša `stan-vlak.php`.

`domino.mjs [misia] [variácia] [priečinok na obrázky]`: Domino a ľudia v Karčiho misiách pri stojacom vlaku (vystúpi, obíde miesta, vráti sa, ľudia nastúpia a vystúpia) a druhý hráč v úlohe Domina. `SADA=laznicky`, `UL=xkar21,xkar33` len niektoré úlohy.
`avia.mjs hkarci5 0 [priečinok na obrázky]` so `SADA=laznicky KDE='Čierny Balog,Vydrovo - Koliba'`: modrá Avia s lazníčkami sa zmestí pri koľaji, ženy z nej prestúpia a auto odíde. Celú jazdu overí `SADA=laznicky node tools/skusky/karci-jazda.mjs hkarci5`, vypíše miesto auta a koľko žien nastúpilo.
- `obchadzanie.mjs [stanica …]`: ľudia cez seba neprechádzajú. Najprv pokus na voľnej ploche (`POKUS=1` len ten, sekunda), potom v staniciach porovná, koľko sekúnd sú dvaja ľudia v sebe bez vyhýbania a s ním, či nikto nejde po hrane nástupišťa alebo ku koľaji a koľko ms to stojí. `S=120` sekúnd na stanicu.
- `herna-vstup.mjs` cez `server-hra.py`: dvaja cestujúci vojdú z nástupišťa v Ružomberku do herne a stavia, z iných staníc server nepustí.
- `odmena-poradie.py <WordPress> <poradie.txt> [čo je na webe]`: nahrávanie po jednom súbore, v každom medzistave sa dokončí misia sám aj vo dvojici a hľadajú sa nové funkcie a konštanty použité skôr, než sú na webe. Asi 3 minúty, pred každým vydaním.

`bez-troleja.mjs`: trať bez troleja, ktorý rušeň hra požičia a čo povie riadok Teraz (bez prehliadača). `bez-troleja-hra.mjs [priečinok na obrázky]`: to isté v hre, obchádzka Martin-Sever, Martin, Priekopa a okno Jazdiť aj bez prúdu.

`prekazky-navod.mjs [priečinok na obrázky]`: riadok Teraz pri prekážkach s vlastným oknom (auto na priecestí, chodec, zver, vyšetrovanie zrážky, porucha zo zanedbania so servisom, odpratávanie nehody). Nová prekážka s vlastným oknom musí dostať pokyn v `src/navod-prekazky.js`.

- `php tools/skusky/zataz-menu.php <WordPress> <počet hráčov>`: počet dotazov a čas adries /som a /sync, keď má hru v menu otvorenú veľa hráčov. Počet dotazov nesmie rásť s počtom hráčov.
`php pozvanka.php` a `pozvanka-menu.mjs [priečinok na obrázky] [tel]`: pozvánka do misie pre dvoch. Prvá skúša server (kto je v hre aj bez jazdy, dôvod, prečo sa pozvať nedá, opakovanie splnenej misie na pozvánku za celú odmenu), druhá hru (karta s pozvánkou v hlavnom menu, hráč bez vlaku na mape, Spolujazdci).
- `vrata-hal.mjs [časť stanice]`: vráta všetkých skutočných hál (assets/depa.json) bez prehliadača, asi 20 s. Každá koľaj cez stenu musí mať otvor pre celý vlak, vlak vedľa haly nesmie zavadiť o stenu a každé vráta musia mať koľaj. Po každej zmene `assets/siet` spustiť najprv `python3 -I tools/depa-kontrola.py zapis` (ktoré koľaje vedú do ktorej haly) a `python3 -I tools/depa-vysky.py` (rovnaká výška koľají v hale, s `zapis` ju opraví).
- `vrata-hra.py [číslo haly alebo časť stanice]`: v skutočnej scéne nájde, čo stojí vo vjazde haly (stĺp, návestidlo, dom), jedna hala asi 30 s. `FOTO=dopredu,vbok,výška` uloží obrázok. Kríky a tráva (MeshLambertMaterial) ďalej od haly sú falošný nález.
## Stromy a stožiare
- `JS=tools/kontrola-stoziare.js R=250 python3 tools/kontrola.py výstup.json [diel/počet] [šírka,dĺžka …]`: stromy, ktorých koruna prechádza stožiarom, bránou, lampou, návestidlom alebo vysielačom. Bez miest prejde všetky stanice, asi 10 s na miesto.
- `miesto-obr.py výstup.jpg šírka,dĺžka [diaľka] [sklon] [otočenie]`: obrázok miesta, `KOR=` iná kópia hry na porovnanie pred a po zmene.
- `editor-korytnica.py`: Korytnička v Map editore (koľaje, stanice, hľadanie, kúpele, misie) pre správcu, návštevníka a po vypnutí. Asi 2 minúty.
- `kamene-letanovce.mjs [priečinok na obrázky]`: kamene na koľaji pri Letanovciach, výstraha, servis trate, náraz a oprava podvozka, ľahká misia, dvaja hráči, cudzí vlak. Asi 4 minúty, `LEN=25` spustí len časti 2 a 5, `MIESTO=4,0` jedno miesto.
- `zver-vlaky.mjs`: zver neprebehne cez vozne, tisíce pokusov na rovnej trati bez prehliadača (asi 5 sekúnd). `zver-vlaky-hra.mjs ["Liptovský Hrádok"]`: to isté v hre s jazdou po trati, `JS=/cesta/trains.js` porovná inú zostavu hry.
`tatry-okolie.py '{"meno":[šírka,dĺžka,výška,cieľ šírka,dĺžka,výška,uhol]}' šírka,dĺžka`: zábery krajiny z ľubovoľného miesta (vyrobené pre okolie tatranskej trate), vypíše počet sietí a trojuholníkov. `NOC=22` nočný záber, `KOREN` iná kópia hry na porovnanie pred a po, `VYSTUP` priečinok na obrázky.
- `kominy.mjs`: majú všetky vysoké komíny (od 45 m) červené svetlo? Modely, komíny a chladiace veže z merania aj vysielače, bez prehliadača. `kominy-obr.py výstup šírka,dĺžka`: komín na obrázku cez deň, večer a v noci.
- `hrady-mapa.mjs` (v tools/): zoznam hradov a zámkov pri tratiach z mapy pre nočné nasvietenie (src/hrady-noc.js). Obrázok hradu za šera a v noci: `CASY=21,23 kominy-obr.py výstup šírka,dĺžka`.
- `trnava-opravovna.py`: opravovňa vozňov v Trnave z ľubovoľného miesta. `CHROME=/opt/pw-browsers/chromium python3 tools/skusky/trnava-opravovna.py letecky=-330,420,190,30,60,0,48`, asi dve minúty.
- `stanica-zblizka.py`: snímky stanice z výšky očí, miesto kamery sa zadáva v osiach modelu stanice (príklad na začiatku súboru, `n…` je noc). Asi minúta. Vypíše aj miesta, kde model stanice zasahuje bližšie než 1,8 m k osi koľaje, a okraje nástupíšť uloží do `perony.json` (z nich `tools/stanice/blava-perony.py` píše tvar nástupíšť Bratislavy). Okolie stanice Vrútky vyrába `tools/okolie-vrutky.py`, nákladnej stanice `tools/okolie-vrutky-nakladna.py`.
- `trnava-opravovna.py`: opravovňa vozňov v Trnave z ľubovoľného miesta. `CHROME=/opt/pw-browsers/chromium python3 tools/skusky/trnava-opravovna.py letecky=-330,420,190,30,60,0,48`, asi dve minúty.
- Košická nákladná stanica: `kosice-nakladna.py` záber areálu z ľubovoľného miesta, `RYCHLO=1 CHROME=/opt/pw-browsers/chromium node tools/skusky/posun-dvaja.mjs 'Košice: Hornád'` (sám hráč) a `'Košice: pahorok'` (dvaja, zvážny pahorok), každé asi 2 minúty, `SADA=kosice-nakladna ZAC=Trebišov VOZIDLO=754 STANICA=Vrútky OB=lahka LAD=1100 node tools/skusky/karci-jazda.mjs hkna1` a `K=lozisko node tools/skusky/radio-misie.mjs`. Koľaje a kroky posunu vyrába `tools/posun-kosice.mjs`. Zo Slanca (`ZAC=Slanec`) sa skúšať nedá, vlak sa postaví na širokorozchodnú koľaj.
## Loď na Liptovskej Mare
- `node lod-trasa.mjs`: trasa lode neprejde cez breh, ostrov ani hrádzu, okruh trvá hodinu a loď nepreskočí. Sekunda, bez internetu. Obrys jazera je v `lod-breh.json`, pustiť po každej zmene bodov v `src/lod-plavba.js`.
- `php lod.php`: lístok na loď na serveri (cena, platnosť, dvojitá kúpa).
- `node lod.mjs [mobil]`: v hre lístok v stanici Liptovské Vlachy, mólo, nástup, chôdza a sedenie na palube, výstup, koniec lístka, iný hráč na palube. Asi 2 minúty, `SNIM=1` uloží obrázky.
- Areál v Žiline: `zilina-areal.py uhlie=-120,190,45,-205,60,5,50` (pohľady meno=odkiaľ u,v,výška,kam u,v,výška,uhol) odfotí papiereň a tepláreň. Jazdy: `SADA=zilina OB=lahka VOZIDLO=754 STANICA=Vrútky node tools/skusky/karci-jazda.mjs hzil1|hzil2|hzil3 0|1`. Navádzanie vo dvojici bez prehliadača: `node tools/skusky/zilina-navadzanie.mjs`.
- Šrotovisko Bytča: `srotovisko-bytca.py meno=u,v,výška,cieľ_u,cieľ_v,cieľ_výška,uhol` zábery areálu, misie `SADA=srot VOZIDLO=754 STANICA=Vrútky OB=lahka LAD=560 node tools/skusky/karci-jazda.mjs hbyt1` až `hbyt3` (celá jazda hbyt3 je dlhá, začiatok overí `CIEL=Vrútky`). Polohy a výšky budov: `tools/srotovisko-bytca.py`.
- Automobilka pri Trnave: `automobilka-areal.py meno=E,S,výška,cieľE,cieľS,cieľvýška,uhol` (metre od 48.3620, 17.6300) odfotí areál. Úlohy misií: `K=tafoto,tanavi1,tanavi2,takrup,tavyh1 radio-misie.mjs`. Jazdy: `SADA=automobilka VOZIDLO=754 STANICA=Vrútky OB=lahka … karci-jazda.mjs htau1` až `htau4`, dlhé trasy skráti `CIEL` alebo `ZAC`.
- Sklad dreva Piešťany: `node tools/skusky/piestany.mjs` skúša prácu pri rampe a hale bez prehliadača (pár sekúnd), `piestany-sklad.py meno=u,v,výška,cieľ_u,cieľ_v,cieľ_výška,uhol` zábery areálu, jazda misie `SADA=piestany VOZIDLO=754 STANICA=Vrútky karci-jazda.mjs hpie1` (až hpie4; `ZLE=1` uloží prvý vozeň zle, aby zazvonila obrysnica).
- `ponuka-podniky.mjs`: ponuka nákladných vlakov do stanice každého podniku nespadne na neznámom tovare. Bez prehliadača, pár sekúnd, spustiť po každom novom podniku.
- Sladovňa Trnava: `trnava-sladovna.py meno=u,v,výška,cieľ_u,cieľ_v,cieľ_výška,uhol` zábery areálu (`CHROME=/opt/pw-browsers/chromium`), misie `SADA=sladovna VOZIDLO=754 STANICA=Leopoldov OB=lahka LAD=1600 node tools/skusky/karci-jazda.mjs hsla1` až `hsla3`. Hry s panelom (sitá, posun vozňov, vrecia) rieši `slad-hry.mjs` len z textu, ktorý vidí hráč, používa ho aj `karci.mjs`. Polohy a výšky budov: `tools/trnava-sladovna.py`.
- `vkostolany.mjs`: úlohy misií z Veľkých Kostolian bez hry: banány vo vozni, poradie k rampe, minúta prejazdu a nahrávanie. Pár sekúnd. Celá jazda: `SADA=vkostolany VOZIDLO=754 STANICA=Leopoldov ZAC=Trnava OB=lahka LAD=560 node tools/skusky/karci-jazda.mjs hvko1`, naraz najviac dve.
