# My Trains

3D simulátor rušňovodiča v prehliadači (Three.js) ako doplnok pre WordPress. Hrá sa na [hedlajner.sk/trains](https://hedlajner.sk/trains/), mapu krajiny si môžeš prezrieť na [hedlajner.sk/trains/editor](https://hedlajner.sk/trains/editor/).

## O čom je hra

My Trains je hra o vlakoch, ktorá baví a zároveň učí. Je to simulátor na 3D mape Slovenska s horami, mestami, dedinami a celou železničnou sieťou. Sadneš si do kabíny, vezieš ľudí alebo náklad po skutočných tratiach a stretávaš vlaky podľa cestovného poriadku.

- **Výcvik.** Učebnica s obrázkami, trenažér v kabíne a skúšky ťa naučia, ako sa vedie vlak, riadi premávka a pracuje sprievodca.
- **Misie.** Od pokojnej jazdy s cestujúcimi po náročné úlohy s prekážkami, poruchami a vlastným príbehom.
- **Ekonomika.** Za jazdy dostávaš herné peniaze. Kúpiš si za ne podiel v stanici, vlastné depo, rušne alebo farmu a niektoré nákupy ti odomknú špeciálne misie.
- **Hra s priateľmi.** Jazdíte online po tej istej mape, dohovoríte sa vysielačkou a niektoré misie sú priamo pre dvoch.
- **Podľa skutočnosti.** Aktuálne počasie, denný čas a ročné obdobie, rušne a vozne podľa skutočných vzorov. Čo sa z mapy ani z fotografií nedá zistiť, dopĺňame odhadom a postupne spresňujeme.

### Kam hra smeruje

1. **Teraz vlaky.** Sústreďujeme sa na rušne, stanice, prevádzku a detaily popri tratiach, aby cesta vyzerala tak, ako ju poznáš z okna vlaku.
2. **Potom ďalšie hry.** Mapa a hra Vlaky majú byť základom, na ktorom sa dá stavať ďalej.
3. **Raz celá Európska únia.** K mape Slovenska chceme pridať ostatné krajiny a k vlakom lietadlá a ďalšie dopravné prostriedky. Je to zámer, termíny nemáme.

Hra je zadarmo a jej zdrojový kód je otvorený. Eurá v hre sú len herné peniaze.

## Čo vie

- **Trať:** celá železničná sieť Slovenska podľa OpenStreetMap: koľaje, výhybky, rýchlosti, stanice, nástupištia, návestidlá, značky a priecestia.
- **Krajina:** terén, hory, lesy, polia, voda, cesty a domy vznikajú počas jazdy podľa mapy. Ročné obdobia, počasie, deň a noc.
- **Pešo po mape:** kláves O, rušňovodič vystúpi, klávesom E otvára dvere, nastupuje, vchádza do staníc a číta tabule, chodí po okolí, odvezie sa v cudzom vlaku alebo presadne do prázdneho rušňa.
- **Vlaky:** rušne radu 350 „Gorila“, 363 a 362 „Eso“, 163 a 162 „Peršing“ 263 „Princezná“, 361, 381 „Zátopek“ a 383 „Vectron“, 193 „Vectron“ s kresbou slovenských hôr (Kriváň, Lomnický štít, Gerlachovský štít, Vršatec a Veľký Rozsutec), 240 a 230 „Laminátka“, 183 a 181 „Šesťkolák“, 130 „Hrbatá“, 140 „Bobina“, 131, posunovacie 110 a 210 „Žehlička“, dieselové 754 „Okuliarnik“, 750 „Brejlovec“, 753 po prestavbe, 757, 756, 749, 751 a 752 „Bardotka“, 742 „Kocúr“, 742.6 (Kocúr po prestavbe), 735 „Pilštyk“, 736 „Somár“, 730 „Ponorka“, 731, 710 „Rosnička“, 720 „Malý Hektor“, 721 „Veľký Hektor“, 770 a 771 „Čmeliak“, 781 „Sergej“, motorové vozne 810, 811 „Mandarínka“, 812 a rýchlikový 850, motorové jednotky 813 „Bageta“, 813.1 „Mravec“, 840 a 861 a kratšia 861.1 „Húsenica“ a elektrické jednotky 460 „Pantograf“, 671 (poschodová) , 660 a kratší 661 „Panter“ a 561 (poschodová KISS) s cestujúcimi priamo v riadenom vozidle, motorový vozík MUV 69 na servisné misie s vlastnými kabínami, 36 druhov osobných vozňov s dĺžkou 24,5 aj 26,4 m (kupé, veľkopriestorové, prípojný Bdt, Bdgteer s miestnosťou na bicykle, regionálny Bdtmee, oddielový Bmz, veľkopriestorový Bmpz, Bdmpz s miestnosťou na bicykle, Ampz prvej triedy, poschodová súprava push-pull 051 a 951 so stanovišťom na konci vlaku, klimatizované, bistro, jedálny, spací, ležadlový, batožinový a poštový), 38 druhov nákladných s nákladom, ktorý sa nakladá a vykladá (mení sa vzhľad, hmotnosť aj brzdenie), a vozne na údržbu, cestujúci, chôdza po celom vlaku.
- **Prevádzka:** vlaky podľa skutočného cestovného poriadku, prevzatie vlaku, výpravca, misie, preteky, havárie, hra online.
- **Prístroje v kabíne:** kompresor a zásoba vzduchu, prekĺzavanie a pieskovanie, chladenie motorov, kúrenie, rosenie skla, kúrenie a svetlo vo vozňoch, ručná a priamočinná brzda.
- **Depo:** hala, v ktorej si každý prezrie rušeň a vozne, vojde do kabíny a nafarbí si rušeň. Správca tam upravuje modely.
- **Map editor:** správca upravuje vygenerovanú krajinu, ostatní si ju prezerajú.

## Inštalácia

1. Skopíruj repozitár do `wp-content/plugins/my-trains`. Zostavené súbory sú v `assets/`, netreba nič zostavovať.
2. Aktivuj doplnok **My Trains**. Tabuľky v databáze sa vytvoria samy.
3. Hra beží na adrese `/trains/`, editor na `/trains/editor/`.

Potrebuje WordPress a PHP 7.4 alebo novšie. Doplnky My Users a My Hermes sú voliteľné. Hra je písaná pre Hedlajner, texty sú po slovensky.

## Zostavenie

```sh
npm install
npm run build   # src/ → assets/trains.js, modely.js, editor.js
```

Trať zo zdrojových údajov: `sh tools/stiahni-osm.sh osm && python3 -I tools/trat.py osm assets/siet`, potom `tools/perony.py`. Obnova bez zmeny čísel hrán z vlastného skladu: `tools/mapy/zeleznice.py` na serveri a `python3 -I tools/siet-obnova.py zel.json.gz assets/siet --zapis`. Napätie troleja: `python3 -I tools/napatie.py osm/el.json assets/siet assets/napatie.json`. Cestovný poriadok pripraví `tools/grafikon.py`, nákladné a servisné vlaky doň potom doplní `tools/naklad.py assets`.

## Kde čo je

| Súbor | Čo robí |
|---|---|
| `src/main.js` | jazda, ovládanie, kamery, údaje na obrazovke, menu |
| `src/net.js` | koľajová sieť, výhybky, pohyb po koľaji |
| `src/bana.js` | podzemná banská železnica v Kremnici (600 mm): chodba, lampy, násypka, výťah; koľaje robí `tools/bana.py`, štvorce `bana_*` sa načítajú len v podzemí |
| `src/world.js`, `src/znacky.js` | koľajnice, trolej, nástupištia, stanice, návestidlá, značky |
| `src/tiles.js`, `src/paint.js`, `src/land.js`, `src/nature.js` | krajina podľa mapy, stromy, tráva |
| `src/polia.js`, `assets/polia/` | kde sú naozaj polia a stromy, podľa satelitnej mapy porastu (vytvára `tools/polia.py`) |
| `src/stromy.js` | modely 22 druhov stromov: kmeň, konáre, kôra, listy podľa druhu a ročného obdobia |
| `src/les.js`, `assets/les/` | aké druhy stromov rastú v lese podľa Atlasu krajiny SR (vytvára `tools/les.py`) |
| `src/okraj.js`, `assets/okraj/` | okolie trate podľa skutočnosti: garáže, paneláky, haly, maštale, chatky, ploty, múry, stromoradia a sady do 140 m od koľají (vytvára `tools/okraj.py`) |
| `src/arealy-povrch.js`, `assets/arealy/` | povrch areálov do 150 m od koľají (tráva, asfalt, betón, hlina) podľa Ortofotomozaiky SR © GKÚ Bratislava, NLC (vytvára `tools/arealy-plochy.py`) |
| `src/vystrazne.js` | červené svetlá na komínoch a vysielačoch: blikajúce a stále svietiace |
| `src/vysielace.js`, `assets/vysielace.json` | vysielače a stožiare mobilných sietí celého Slovenska (vytvára `tools/vysielace.py`) |
| `src/zvierata.js`, `src/modely/zvierata/` | zvieratá: kde sa pasú a čo robia; tvary tiel vytvára `tools/zvierata.mjs`, srsť a pohyb počíta grafická karta |
| `src/ihriska.js`, `assets/ihriska/` | športoviská: povrch, čiary, bránky, siete, ploty, tribúny, detské ihriská (vytvára `tools/ihriska.py`) |
| `src/modely/stavby/depa.js`, `assets/depa.json` | depá, sklady, prekladiská a výrobné haly, do ktorých vedie koľaj (vytvárajú `tools/depa-hladaj.mjs` a `tools/depa-vyber.py`; po novom vygenerovaní `assets/siet` ich treba spustiť znova) |
| `src/tocne.js`, `src/modely/stavby/tocne.js`, `assets/tocne.json` | točne pri depách: otáčanie rušňa, natočenie mosta k čakajúcemu rušňu (zoznam vytvára `tools/tocne.py`, po novom vygenerovaní `assets/siet` ho treba spustiť pred `tools/depa-vyber.py`) |
| `src/opravy.js` | oprava vlaku v depe pri stanici za polovicu, nakládka a vykládka v skladoch |
| `src/modely/stavby/mara.js` | priehrada Liptovská Mara: hrádza s cestou, vtokový objekt s modrým mostom a elektráreň |
| `src/editor-nac.js` | obrazovka načítania map editora: koľajová sieť Slovenska, kreslí sa vo vlákne na pozadí |
| `src/prud.js` | tečúca rieka: smer a rýchlosť prúdu, pereje podľa spádu, štrkové lavice a balvany |
| `src/voda.js` | jazerá a rieky: vodorovná hladina, dno, vlny, priehľadnosť pri brehu a odraz krajiny podľa kvality |
| `src/trolej.js`, `src/drot.js` | trakčné vedenie, stožiare a tenké drôty |
| `src/hudba.js`, `assets/hudba-menu.mp3`, `assets/hudba-menu-2.mp3` | hudba pri načítaní a v hlavnom menu (samostatný súbor `assets/hudba.js`) |
| `src/klik.js` | zvuk klikania na tlačidlá |
| `src/priestor.js`, `vystupy()` v `src/sound.js` | smer zvuku a surround: 4, 6 alebo 8 kanálov, slúchadlá (HRTF), stereo |
| `src/instalacia.js` | inštalácia hry ako aplikácie z hlavného menu |
| `src/rozhlas.js`, `assets/hlasy/` | rozhlas v stanici a vo vlaku skladaný z nahrávok (vytvára `tools/hlasy.py`) |
| `src/napatie.js`, `assets/napatie.json` | trolej a napätie na každej koľaji, ktorý rušeň po nej môže ísť; úseky bez troleja medzi stanicami dopĺňa `tools/napatie-useky.py` (spustiť po `tools/napatie.py` a `tools/mapa.py`) |
| `src/zarez.js` | cesty zarezané do svahu |
| `src/sky.js`, `src/pocasie.js`, `src/rocne.js` | obloha, počasie, ročné obdobia |
| `src/modely/` | modely rušňov a vozňov, zoznam pre menu |
| `src/modely/stanice/` | preddefinované stanice: presné modely budov podľa fotografií |
| `src/start.js` | spúšťanie rušňa v stanici; kroky určuje pole `start` v súbore rušňa |
| `src/modely/stavby/` | preddefinované stavby mimo staníc (elektrárne, priehrady…), karta Stavby v editore |
| `src/cestujuci.js`, `src/chodci.js`, `src/povrch.js` | ľudia na nástupištiach, chodci na chodníkoch, v uliciach a na zastávkach, výška podlahy pod nohami |
| `src/plan-aut.js`, `src/parkuju.js`, `src/majak.js` | spoločný plán áut (rovnaké u všetkých hráčov, počíta sa z mapy a času servera), zaparkované autá, vozidlo s majákmi |
| `src/premavka.js`, `src/auta.js`, `src/vozidla.js`, `src/mosty.js` | premávka áut, ich hromadné kreslenie, modely vozidiel a cestné mosty |
| `src/depo.js`, `src/hala.js`, `src/farby.js` | depo a farby rušňa |
| `src/upravy-modelov.js`, `includes/depo.php` | úpravy modelov od správcu, farby hráčov |
| `includes/kariera.php`, `includes/opotrebenie.php` | oprávnenia a výzvy, opotrebovanie a oprava vlastných vozidiel |
| `src/upozornenia.js`, `includes/upozornenia.php`, `assets/sw.js` | upozornenia do prehliadača (potrebujú doplnok My Chat) a spolujazdci |
| `src/tiene.js` | tiene slnka v troch pásmach, úprava shaderov three.js |
| `src/zmena.js`, `includes/zmena.php` | zmena rušňovodiča: vlaky, ktoré na seba nadväzujú |
| `includes/zaznam.php` | záznam jazdy poslaný odkazom: overenie, uloženie, zrušenie |
| `src/spajanie.js` | spájanie terénu, budov a stromov v diaľke do väčších celkov, menej kresliacich príkazov |
| `src/telefon.js` | hranie na telefóne: rozloženie hlásení, displej nezhasne, celá obrazovka, texty bez klávesov |
| `src/zaznam.js` | záznam jazdy po misii: ukladanie do prehliadača, prehrávanie, kamery, graf rýchlosti |
| `includes/zamknute.php` | zamknutý vlak na bočnej koľaji |
| `includes/navrat.php` | návrat do online vlaku po páde prehliadača alebo internetu |
| `src/spolocne.js`, `includes/spolocne.php` | spoločné misie dvoch hráčov |
| `src/vyber.js`, `src/misie.js`, `src/praca.js` | výber online jazdy, ponuka misií, nakládka a pracoviská na trati |
| `src/udalosti.js`, `src/zasah.js`, `includes/udalosti.php` | mimoriadne udalosti vo vlaku, zásah polície, colníkov, záchranky a hasičov, odmeny |
| `src/clen.js`, `src/efekty.js`, `src/zrazky.js` | postavy s úlohami pre zásahy, voda, dym a iskry, zrážky vlaku s autami a ľuďmi |
| `src/havarie.js`, `src/odprac.js`, `includes/havarie.php` | nehody, vyšetrovanie a odstraňovanie z trate |
| `src/spriahlo.js`, `includes/vozne.php` | odpojenie a pripojenie vozňov, spoločné odstavené vozne na trati |
| `src/karta-grafiky.js` | zistí, či prehliadač kreslí grafickou kartou, a poradí, kde ju zapnúť |
| `src/posun.js`, `includes/posun.php` | Posunovač v jazde online: úlohy s vozňami, navigátor cez výhybky s úvraťami, odmena na serveri |
| `src/mapa.js`, `src/online.js`, `src/plan.js`, `src/grafikon.js`, `src/ai.js` | mapa, hra online, cestovný poriadok, ostatné vlaky |
| `server/premavka/`, `src/spojenie.js`, `src/kolajisko.js`, `includes/server.php` | nepovinný stály server premávky a spojenie s ním |
| `src/editor.js`, `src/upravy.js` | map editor a úpravy krajiny |
| `src/drobne.js` | drobné objekty z map editora (lavičky, lampy, tabule, koše…): tvary a kreslenie |
| `includes/` | časť pre WordPress: stránka hry, REST, administrácia, plán vývoja (`roadmap.php`) |
| `tools/` | príprava trate, staníc a cestovného poriadku |
| `tools/kostoly/` | výroba kostolov, mestských veží, vodojemov a Mosta SNP aj s medzivýsledkami (návod v `README.md` priečinka) |
| `tools/skusky/` | kontrola hry a obrázky stavieb v prehliadači bez okna |
| `tools/vydaj.sh` | nová verzia: commit, rebase, zostavenie, push |
| `tools/pomocne/` | pracovné skripty: farby domov podľa skutočnosti, kontroly siete a mostov, vydanie (návod je v `tools/pomocne/README.md`) |

## Server premávky (nepovinný)

Malý program v Node.js, ktorý nepretržite počíta vlaky podľa cestovného poriadku, pamätá si nehody, odstavené vozne a meškania, rozdáva živé polohy hráčov a prideľuje im jazdné cesty, aby dvaja nedostali naraz tú istú koľaj. Bez neho si hra všetko počíta sama v prehliadači.

1. `server/premavka/zostav.sh` vytvorí jeden súbor `server/premavka/zostavene/premavka.mjs`.
2. Spusti ho v Node.js 22 s premennými `PREMAVKA_KLUC` (aspoň 32 náhodných znakov), `POVOD` (adresa webu s hrou), `DATA` (priečinok na zápis) a `PORT`. Pred neho daj webový server s HTTPS a cestou `/vlaky/`.
3. Na webe vytvor `wp-content/my-trains-server.php`: `<?php return array( 'url' => 'https://server.example/vlaky', 'kluc' => 'rovnaký kľúč' );`. Cestovný poriadok a trate si server vypýta sám.

## Licencia

Kód je pod licenciou GPL-2.0 (súbor `LICENSE`). Údaje a knižnice majú vlastné licencie, pozri [THIRD-PARTY.md](THIRD-PARTY.md). Názov a logo Hedlajner patria Aveyona, s. r. o. a licencia sa na ne nevzťahuje.
