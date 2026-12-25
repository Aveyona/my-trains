<?php
/** My Trains: plán vývoja a denník zmien (administrácia My Trains). */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Etapy: status done | now | next; položka = [ text, hotové ]. */
function mytn_roadmap() {
	return array(
		array( 'n' => 1, 'title' => 'Trať, rušeň a holá lúka', 'status' => 'now', 'goal' => 'Dá sa jazdiť po skutočnej trati, hlavná stanica je Liptovská Teplá.', 'items' => array(
			array( 'Koľaje, výhybky, rýchlosti, stanice, nástupištia a návestidlá z OpenStreetMap (Ružomberok-Rybárpole až Okoličné)', 1 ),
			array( 'Koľajová sieť: jazda oboma smermi, stavanie výhybiek, zarážadlá', 1 ),
			array( 'Univerzálna testovacia rušeň bez vozňov: ťah, brzda, rýchlobrzda, dve stanovištia', 1 ),
			array( 'Kabína s budíkmi a displejom, pohľad zvonku a kamera pri trati', 1 ),
			array( 'Štrk, podvaly, koľajnice, trolej, nástupištia a staničné budovy', 1 ),
			array( 'Ovládanie na mobile', 1 ),
			array( 'Doladiť jazdu, zvuky a kabínu', 0 ),
		) ),
		array( 'n' => 2, 'title' => 'Grafický engine pre prírodu', 'status' => 'now', 'goal' => 'Základ, na ktorý sa dá pridávať podrobná krajina.', 'items' => array(
			array( 'Obloha s oblakmi, slnko podľa hodiny, noc so svetlami, tiene', 1 ),
			array( 'Tráva vo vetre okolo kamery, pár stromov s náhradami do diaľky, tri úrovne kvality', 1 ),
			array( 'Skutočný výškový profil terénu a trate (kopce, násypy, zárezy), hory do 36 km', 1 ),
			array( 'Lesy, polia, Váh, Liptovská Mara a cesty podľa mapy, vznikajú počas jazdy', 1 ),
			array( 'Budovy obcí, mosty, priecestia', 1 ),
			array( 'Presné modely staníc podľa fotiek, prvá Liptovská Teplá', 0 ),
			array( 'Počasie a ročné obdobia', 0 ),
		) ),
		array( 'n' => 3, 'title' => 'Prevádzka', 'status' => 'next', 'goal' => 'Jazda podľa pravidiel, nielen voľné jazdenie.', 'items' => array(
			array( 'Funkčné návestidlá a vlakové cesty', 0 ),
			array( 'Osobné vozne: veľkopriestorový, kupé, reštauračný, s cestujúcimi a sprievodcom', 1 ),
			array( 'Nákladné vozne: uhlie, štrk, cisterny, krytý, kontajnery, drevo, autá', 1 ),
			array( 'Spájanie vozňov a posun', 0 ),
			array( 'Cestovný poriadok, cestujúci, hodnotenie jazdy', 0 ),
			array( 'Rušeň rad 350 namiesto testovacej, výber rušňa v menu', 1 ),
			array( 'Chôdza po rušni', 1 ),
			array( 'Chôdza po celom vlaku', 1 ),
			array( 'Vysielačka s hlasmi, hlásenie v staniciach', 0 ),
			array( 'Cesty s premávkou, závory, autá na priecestiach a parkovisku', 1 ),
			array( 'Okolie staníc uložené v databáze, prvá Liptovská Teplá', 1 ),
			array( 'Depo: hala s rušňom a vozňom, lietanie, vstup do kabíny, farba rušňa pre každého hráča, správa modelov', 1 ),
			array( 'Rušeň rad 350 v dnešnej podobe ZSSK, kabína s ETCS', 1 ),
			array( 'Ďalšie rušne', 0 ),
		) ),
		array( 'n' => 4, 'title' => 'Map editor', 'status' => 'now', 'goal' => 'Správca upravuje krajinu a stanice, hra zvyšok generuje podľa mapy.', 'items' => array(
			array( 'Základ: kamera, hľadanie, vrstvy, výber a skrytie objektov, koncept, zverejnenie, história', 1 ),
			array( 'Zoznam staníc a všetkých objektov, stanica ako skupina objektov', 1 ),
			array( 'Objekty a príroda: katalóg, pridať, posunúť, otočiť, kopírovať, štetec, vypínač automatickej prírody', 0 ),
			array( 'Presné modely staníc s nástupišťami, prvá Liptovská Teplá', 0 ),
			array( 'Trať: stožiare, vedenie, návestidlá, značky, rýchlosti, priecestia', 0 ),
			array( 'Skúšobná jazda z editora, porovnanie, meranie výkonu', 0 ),
			array( 'Neskôr: koľaje a výhybky, viac editorov, návrhy hráčov', 0 ),
		) ),
		array( 'n' => 5, 'title' => 'Ďalšie trate a spoločné hranie', 'status' => 'next', 'goal' => 'Predĺženie trate a viac hráčov.', 'items' => array(
			array( 'Celá železničná sieť SR, štart z ktorejkoľvek stanice', 1 ),
			array( 'Účty Hedlajner: ukladanie jázd a rebríček', 0 ),
			array( 'Viac rušňovodičov naraz, výpravca', 0 ),
			array( 'Až na koniec: vlastná subdoména trains.hedlajner.sk', 0 ),
		) ),
	);
}

function mytn_changelog() {
	return array(
		array( '0.28.0', '25. 12. 2026', 'Rušeň 350 v dnešnej podobe ZSSK: nový náter, okná a žalúzie na bokoch, odporníková skriňa a izolátory na streche, plné kolesá, tlmiče, hadice a pieskovače na podvozkoch, žlté stúpadlá, popisy na ráme. Kabína s obrazovkou ETCS: povolená rýchlosť, vzdialenosť k zmene rýchlosti, stanica a stav brzdy. Hnedý pult, zošit s poriadkom, reproduktor. V depe sa dá nafarbiť aj kabína a rám.' ),
		array( '0.27.0', '25. 12. 2026', 'Map editor: vpravo je zoznam staníc podľa vzdialenosti od miesta, na ktoré sa pozeráš, s počtom zmenených objektov a dátumom poslednej zmeny. Stanica je skupina objektov: budova, nástupištia, lavičky, lampy, stromy a blízke okolie. Druhá karta ukazuje všetky druhy objektov krajiny. Skryť sa dajú aj lavičky, lampy, tabule, prístrešky, strechy, zastávky, stĺpy a kontajnery.' ),
		array( '0.26.1', '25. 12. 2026', 'Kabína rušňa 350: uzavretý roh medzi čelným oknom a dverami, stĺpiky s lištami a nitmi podľa skutočnej kabíny, sklo v čelných a bočných oknách, opravené tesnenie. Lišta posuvného okna už nezakrýva výhľad.' ),
		array( '0.26.0', '25. 12. 2026', 'Depo: veľká hala, v ktorej si každý hráč prezrie rušeň a vozne. Lieta sa W A S D, Q hore, E dole, kláves L vstúpi do kabíny a V prejde na druhé stanovište. V menu vľavo sa vyberá rušeň a vozeň a nastavuje vlastná farba rušňa, ktorú v hre vidia aj ostatní. Správca má v depe úpravy modelov a knihu údržby.' ),
		array( '0.25.1', '25. 12. 2026', 'Mapu krajiny si môže otvoriť každý: prezerá zverejnenú verziu, prepína vrstvy, hodinu a pohľad. Upravovať ju môže len správca. Opravený odkaz Map editor v ponuke administrácie.' ),
		array( '0.25.0', '25. 12. 2026', 'Map editor, 1. etapa: samostatná stránka pre správcu s voľnou kamerou, hľadaním staníc a vrstvami vrátane mapy OSM. Domy, staničné budovy, stožiare, značky, lampy a stromy sa dajú vybrať a skryť. Zmeny idú do konceptu, hráči ich uvidia po zverejnení, staršie verzie sa dajú vrátiť.' ),
		array( '0.24.0', '25. 12. 2026', 'Stanica Poprad-Tatry: hala stojí na stĺpoch nad koľajami a vlaky chodia popod ňu. Domy, cez ktoré viedla trať, sa už nekreslia. Veľké staničné budovy majú plochú strechu.' ),
		array( '0.23.1', '24. 12. 2026', 'Vlak pretekára bliká len na mapách, v krajine ho vidno normálne.' ),
		array( '0.23.0', '24. 12. 2026', 'Preteky sa dajú spustiť aj vtedy, keď ešte vedieš iný vlak: druhým ťuknutím ho odovzdáš. Preteky sú vždy cez deň. Pretekár je online ako blikajúci vlak, ktorý nespôsobuje nehody, vidno ho aj na mape dispečingu. Hlásenia vidno aj v menu.' ),
		array( '0.22.2', '24. 12. 2026', 'Tlačidlá + a − na mape sú okrúhle.' ),
		array( '0.22.1', '24. 12. 2026', 'Kláves S a koliesko myši smerom dole po nule začnú pridávať brzdu, W a koliesko hore najprv odbrzdia a potom pridajú ťah.' ),
		array( '0.22.0', '24. 12. 2026', 'Mapa má nočný režim, zapne sa sám, keď sa v hre zotmie. Tlačidlom na veľkej mape sa dá zvoliť aj stále denná alebo nočná. Trasa vlaku ide presne po koľaji.' ),
		array( '0.21.0', '24. 12. 2026', 'Mapa pri jazde je skutočná mapa OpenStreetMap. Koľaje sú zvýraznené modrou, trasa vlaku červenou a všetky stanice a zastávky majú názov. Tmavú mapu zapneš tlačidlom na veľkej mape.' ),
		array( '0.20.0', '24. 12. 2026', 'Nová mapa pri jazde: lesy, voda, cesty a obce, zvýraznená železnica, celá trasa a zastávky s časmi. Malá, veľká alebo schovaná, dá sa približovať a posúvať. Dispečing ukáže vlak, ktorý porušuje pravidlá. Všetky koľaje v krajine majú rovnaké podvaly.' ),
		array( '0.19.0', '24. 12. 2026', 'Kokpit rušňa 350 prerobený podľa fotografie: rýchlomer v paneli, terminál, prepínače, páky, drevené držadlo. Prístroje v noci jemne svietia, jas sa mení gombíkom. Prvky sa dajú klikať myšou, bublina ukáže názov a hodnotu, páky sa ťahajú. Klávesy: W a S ťah, Q a E brzda, A svetlá, D stierače.' ),
		array( '0.18.0', '24. 12. 2026', 'Ovládanie na počítači: E a D alebo koliesko myši pre ťah, Q a W pre brzdu, A svetlá, S stierače, + a − alebo Ctrl s kolieskom približuje. Výhybky sa stavajú samy podľa trasy a polohy vlaku, ručne len na veľkej mape alebo z dispečingu.' ),
		array( '0.17.0', '24. 12. 2026', 'Jednotné ovládanie na počítači, mobile aj tablete: páka brzdy vľavo, páka ťahu vpravo, údaje v tenkom pruhu hore, ostatné príkazy v ponuke. Kabínu nezakrývajú žiadne panely.' ),
		array( '0.16.0', '24. 12. 2026', 'Preteky na čas Košice – Bratislava s rebríčkom: povinné pobyty v staniciach, 4 trestné sekundy za každú sekundu nad povolenou rýchlosťou, pauza. Ovládanie pre mobil a tablet v štyroch vzhľadoch. Tlačidlo svetiel. Opravená prerušená koľaj pri Poprade a výber koľaje podľa viacerých staníc vopred.' ),
		array( '0.15.0', '24. 12. 2026', 'Nástupištia konečne vidno, pribudlo 281 ďalších podľa mapy, s číslami, prístreškami a strechami. Značky pri trati: kilometrovníky, rýchlostníky, predzvestníky, výstražné kolíky, sklonovníky. Osvetlené stanice, lampy na stožiaroch, žiariace návestidlá. Náhodné kvapky na skle. Opravený cieľ misie: už sa nedá prejsť a stratiť.' ),
		array( '0.14.0', '24. 12. 2026', 'Stromy sa už nemenia pred očami: plynulý prechod a krajina 2,6 km dopredu. Osem nových druhov stromov, lesy, polia, aleje a strechy podľa kraja Slovenska. Svetlá áut, predvolený skutočný čas, dlhšie čisté sklo po stieračoch, rampy počuť len zblízka.' ),
		array( '0.13.0', '24. 12. 2026', 'Stierače (J) s dažďom a snehom na čelnom skle, čas, teplota a počasie na obrazovke. Noc: pouličné lampy v obciach, okná domov podľa hodiny, žiara reflektorov a koncoviek, svetlo z okien vozňov na trati.' ),
		array( '0.12.0', '24. 12. 2026', 'Automatika premávky: vlaky sa na jednokoľajkách samy križujú, držia rozostupy a čakajú pred haváriou. Vlaky na trati už pred hráčom nezmiznú, brzdia a čakajú. Funkčné návestidlá na ceste hráča. Zrážky: havária ostane 10 minút na trati, vinu určí AI vyšetrovateľ a zapíše sa do profilu.' ),
		array( '0.11.0', '24. 12. 2026', 'Ostatné vlaky v krajine: na trati a v staniciach stretávaš skutočné vlaky podľa grafikonu ŽSR, na dvojkoľajke jazdia vpravo, počuť ich pri míňaní a zatvárajú sa im priecestia. Hra upozorní na vlak vpredu na tej istej koľaji. Dajú sa vypnúť v menu.' ),
		array( '0.10.1', '24. 12. 2026', 'Počasie sedí s nadmorskou výškou vlaku, nie okolitých kopcov.' ),
		array( '0.10.0', '24. 12. 2026', 'Ročné obdobia, skutočné počasie a čas: sneh podľa nadmorskej výšky, dážď, sneženie, hmla, holé a jesenné stromy, zimné slnko. Online platí skutočnosť, vo voľnej jazde sa dá vybrať. Krajšie polia: plodiny podľa obdobia, riadky, medze s kríkmi, balíky slamy.' ),
		array( '0.9.0', '24. 12. 2026', 'Skutočná premávka: na mape idú vlaky podľa grafikonu ŽSR (vyše tisíc denne). V Jazde online si hráč vyberie vlak, ktorý riadi automatika, prevezme ho a za plnenie rozpisu zbiera body, XP a peniaze. Cestou dostáva bočné misie. Výpravca vie automatické vlaky zadržať a pustiť, meškanie sa prenáša ďalej.' ),
		array( '0.8.1', '24. 12. 2026', 'Nastavenia zvuku: osem skupín zvlášť (motory, kolesá, húkačka, dvere, priecestia, upozornenia, vysielačka, hlas výpravcu) s ukážkou.' ),
		array( '0.8.0', '24. 12. 2026', 'Misie: osobný vlak, rýchlik, InterCity, nočný rýchlik, nákladný vlak a presun rušňa. Za splnenie sú peniaze, XP, úrovne a odznaky. Výpravca môže hráčovi misiu ponúknuť cez vysielačku a dostane pätinu odmeny.' ),
		array( '0.7.1', '24. 12. 2026', 'Administrácia ukazuje všetky modely hry: stanice celej SR, trať, cestné vozidlá, stromy a ľudí.' ),
		array( '0.7.0', '24. 12. 2026', 'Herné režimy: Voľná jazda, Jazda online s cestovným poriadkom, Riadenie premávky. Mapa Slovenska s hráčmi a sledovanie ich vlaku (pre registrovaných). Vysielačka s hlasom. Po F5 vlak pokračuje tam, kde bol, s rovnakou rýchlosťou.' ),
		array( '0.6.2', '24. 12. 2026', 'Nové klávesy: medzerník = rýchlobrzda, K = do vlaku a späť, L = vstať a sadnúť si, P = svetlá.' ),
		array( '0.6.1', '24. 12. 2026', 'Osem druhov nákladných vozňov a nové súpravy: nákladný, uhoľný, kontajnerový, cisternový vlak a dlhý rýchlik (12 vozňov). Osobný vlak má 8 vozňov, súprava môže mať až 24.' ),
		array( '0.6.0', '24. 12. 2026', 'Administrácia Modely a súpravy: zoznam rušňov a vozňov s 3D náhľadom zvonku aj zvnútra, zostavovanie súprav pre hru. Nové borovice. Osobný vlak má 6 vozňov.' ),
		array( '0.5.4', '24. 12. 2026', 'Prechody medzi vozňami s automatickými dverami a zvukom, výhľad do susedného vozňa. Po vstaní sa pozerá pohybom myši bez držania tlačidla. Z rušňa sa dá prejsť do vlaku pešo cez strojovňu. Upozornenie na novú verziu.' ),
		array( '0.5.3', '24. 12. 2026', 'Kabína: lišta nad prístrojmi už nevisí vo výhľade, stĺpik okna a rýchlomer nezakrývajú manometre.' ),
		array( '0.5.2', '24. 12. 2026', 'Vlak ide v reálnom čase aj v zakrytom okne, keď prehliadač obmedzí kreslenie.' ),
		array( '0.5.1', '24. 12. 2026', 'Ďalšie vozne: 1. trieda (veľkopriestorový a kupé), služobný s bicyklami a batožinou, ležadlový a lôžkový. Súprava IC Šariš v skutočnom poradí z roku 2008 a nočný rýchlik. Plynulejší štart.' ),
		array( '0.5.0', '24. 12. 2026', 'Osobné vozne: veľkopriestorový, kupéový a reštauračný, súpravy v menu, cestujúci a sprievodca, chôdza a sedenie vo vlaku (G), rušeň obehne vlak (V). Pult rušňa 350 podľa fotografií, ručičkový rýchlomer. Hra beží aj na pozadí a poslednú jazdu možno obnoviť.' ),
		array( '0.4.0', '24. 12. 2026', 'Cesty s premávkou, závory a výstražníky podľa vlaku, autá čakajúce na priecestiach. Okolie Liptovskej Teplej v databáze (parkovisko s autami, zastávka, chodníky, prechody, stĺpy, nápisy). Kvalita detailov ako prvé nastavenie, nová úroveň Plné. Podrobnejší horizont, vzdialené dediny, tiene oblakov, plodiny na poliach, viac druhov stromov. Nové zvuky kabíny a skúška zvuku. Okná na dverách kabíny a nové vybavenie, krajina a premávka sa pripravujú dopredu podľa trate, počítadlo FPS.' ),
		array( '0.3.1', '24. 12. 2026', 'Kamera zvonku nevojde do budov (zdvihne sa ponad ne) a stromy medzi kamerou a rušňom sa skryjú.' ),
		array( '0.3.0', '24. 12. 2026', 'Rušeň rad 350 podľa výkresu s kabínou a strojovňou, výber rušňa v menu, chôdza po rušni (medzerník), štart zo všetkých staníc SR, tunely, lesy na vzdialených svahoch, základ vysielačky, oprava miznúceho zvuku.' ),
		array( '0.2.0', '24. 12. 2026', 'Krajina podľa mapy vzniká počas jazdy: skutočný terén a výškový profil trate, násypy a zárezy, lesy, polia, rieky, cesty, domy, kostoly, mosty, priecestia so závorami a vzdialené hory do 36 km. Ukladajú sa len koľaje a stanice.' ),
		array( '0.1.1', '24. 12. 2026', 'Oprava: hra nezamrzne, keď prehliadač kreslí veľmi pomaly alebo je okno prekryté.' ),
		array( '0.1.0', '24. 12. 2026', 'Prvá verzia: trať z OpenStreetMap, Liptovská Teplá, testovacia rušeň, kabína, výhybky, mapa, štyri denné doby, tri kvality grafiky, ovládanie na počítači aj mobile.' ),
	);
}
