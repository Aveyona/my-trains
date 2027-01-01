<?php
/**
 * My Trains: články o najväčších zmenách pre hráčov (stránka /novinky, includes/dennik.php). Najnovší je hore.
 * Článok sa ukáže, až keď je na webe jeho verzia. Prvé tri sú aj v hlavnom menu hry.
 *   s adresa, v verzia, t nadpis, p úvod, i obrázok z assets/novinky a jeho popis, o odseky (pole = odrážky), k ako to vyskúšať, vv ďalšie verzie, ktorých sa týka
 *   h hra, ktorej sa článok týka: 'planes' = lietanie, bez údaja vlaky. V menu My Planes idú dopredu články o lietaní, vo vlakoch o vlakoch (mytn_novinky_cfg).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function mytn_clanky() {
	return array(
		array( 's' => 'lietanie-kam-smeruje', 'v' => '1.0.23', 'h' => 'planes', 't' => 'Nový míľnik: My Planes a kam lietanie smeruje', 'p' => 'Od 1. januára 2027 sú na mape Slovenska dve hry. Tu je, čo už v lietaní je a čo pripravujeme.', 'i' => array( 'lietat-online', 'Rogalo po štarte z Veľkého Choča.' ), 'o' => array(
			'My Trains začali 24. decembra 2026 jednou stanicou. O osem dní neskôr k vlakom pribudla druhá hra na tej istej mape: My Planes. Je otvorená pre všetkých, lieta sa s rogalami, padákovými klzákmi, vetroňmi, malými lietadlami a vrtuľníkmi, online spolu s vlakmi a v počasí, ktoré vzniká zo skutočnej krajiny.',
			'Mapa ostáva jedna. Čo sa na nej postaví, platí pre vlaky aj pre lietadlá.',
			'Pripravujeme, zatiaľ to v hre nie je:',
			array( 'Malé letiská: v každom si kúpiš podiel. Nebude zarábať, je to príspevok na prevádzku letiska. Získaš ním práva na letisku, napríklad na štarty.', 'Veľké letiská: kupujú sa celé a ako jediné budú prinášať zisk.', 'Pozemky pri letiskách, podobne ako pri tratiach vo vlakoch.', 'Moje impérium pre pilotov: rovnaká mapa ako vo vlakoch, len s inými objektmi a možnosťami.', 'Súťaže namiesto misií: lietanie bude o súťažnom lietaní a o udalostiach, na ktorých sa súťaží. Prvá má byť dolet z Veľkého Choča.' ),
			'Leteckých misií bude len zopár a budú sa spúšťať z hry My Trains. Ceny ani termíny ešte nie sú určené.',
		), 'k' => 'Čo je už hotové, vyskúšaš v My Planes: v hlavnom menu My Trains zvoľ Prejsť do My Planes.', 'vv' => array( '1.0.18', '1.0.21' ) ),
		array( 's' => 'my-planes-otvorena', 'v' => '1.0.21', 'h' => 'planes', 't' => 'My Planes je otvorená pre všetkých', 'p' => 'Druhá hra na tej istej mape Slovenska: namiesto rušňa krídlo. Lietať môže každý, aj bez prihlásenia.', 'i' => array( 'my-planes-otvorena', 'Závesné rogalo nad svahom Predného Choča.' ), 'o' => array(
			'My Planes beží na tej istej mape ako My Trains. Pod tebou sú tie isté stanice, trate a mestá a hráči vlakov ťa vidia na oblohe.',
			'Štartuje sa z letísk alebo z kopca. Závesné rogalo vyvezú na Predný Choč, na Jakubcovú za 40 € alebo až na vrchol Veľkého Choča za 1 200 €. Platí sa až po odlepení od zeme.',
			'Bez prihlásenia sa lieta zadarmo. Prihlásený pilot má kartu pilota s letmi, rekordmi a odznakmi a eurá má spoločné s vlakmi.',
			'Novinky, denník zmien, Mapa aj Moje impérium sú v oboch hrách tie isté. Letisko si kúpiš z ktorejkoľvek z nich.',
		), 'k' => 'V hlavnom menu My Trains zvoľ Prejsť do My Planes, vyber si stroj, miesto štartu a počasie a stlač Letieť.', 'vv' => array( '1.0.18', '1.0.19' ) ),
		array( 's' => 'hangar-nove-stroje', 'v' => '1.0.21', 'h' => 'planes', 't' => 'Plný hangár: vetrone, lietadlá aj vrtuľníky', 'p' => 'K závesným rogalám pribudli motorové rogalá, padákové klzáky, šesť vetroňov, šesť malých lietadiel a šesť vrtuľníkov.', 'i' => array( 'hangar-stroje', 'Vlek za ťahačom nad letiskom Lisková.' ), 'o' => array(
			array( 'Rogalá majú kokpit podľa triedy krídla, od ručičiek na školskom po farebnú mapu na profesionálnom.', 'Malé lietadlá majú v kabíne fungujúce prístroje.', 'Vetroň štartuje vo vleku za lietadlom.', 'Výkonné krídla si klávesom R napneš na rýchlejší let.' ),
			'Stroj sa lietaním opotrebúva. V hangári ho opravíš a umyješ, na krídlo si dáš nápis, značku alebo vlastný obrázok a kúpiš si akrobatický dym.',
		), 'k' => 'V menu My Planes otvor Hangár. Kúpený stroj si potom vyberieš na stránke Hrať.', 'vv' => array( '1.0.16', '1.0.17', '1.0.18' ) ),
		array( 's' => 'lietat-online', 'v' => '1.0.21', 'h' => 'planes', 't' => 'Lietať online: piloti a vlaky na jednej mape', 'p' => 'Prihlásený pilot vidí ostatných pilotov aj vlaky hráčov a oni vidia jeho.', 'i' => array( 'lietat-online', 'Rogalo po štarte z Veľkého Choča.' ), 'o' => array(
			'Mapa ukazuje v oboch hrách všetkých, kto práve lieta alebo jazdí. Mená sú len na Mape, v 3D sú stroje bez menoviek, ako v skutočnosti.',
			'Štart rogala z kopca ide krok za krokom. Držaním W rogalo zdvihneš a rozbehneš sa, bočný vietor nakláňa krídlo a klávesmi A a D ho vyrovnávaš. Kto sa rozbehne s nakloneným krídlom alebo prestane bežať, ostane na štarte a neplatí.',
			'Akrobatický dym zapneš v lete klávesom F a vidia ho aj ostatní piloti.',
		), 'k' => 'Prihlás sa a na stránke Hrať v My Planes zvoľ Lietať online.', 'vv' => array( '1.0.18' ) ),
		array( 's' => 'pocasie-pri-lietani', 'v' => '1.0.21', 'h' => 'planes', 't' => 'Počasie, ktoré vzniká zo skutočnej krajiny', 'p' => 'Stupáky, desať druhov oblakov, rotory a vlna za hrebeňmi. Vzduch sa správa podľa kopcov pod tebou.', 'o' => array(
			'Hra ráta, kde sa zem ohrieva a kde vzduch stúpa, ako vietor obteká kopce a kde sa za hrebeňom láme do rotorov. Druhy oblakov a búrky sa berú zo živej predpovede.',
			'Počasie môže byť skutočné alebo jedno zo siedmich pripravených. Počas letu sa postupne mení a pilot dostane hlásenie vopred.',
			'Mapka vpravo ukazuje výšku, vietor, stúpavé prúdy a kam ešte doletíš. Variometer pípa pri stúpaní a hučí pri silnom klesaní, školské rogalo ho nemá.',
			'Oblohu podľa živej predpovede vidíš aj pri jazde vlakom.',
		), 'k' => 'Na stránke Hrať v My Planes si pri počasí vyber Živé počasie alebo jednu z pripravených možností.', 'vv' => array( '1.0.17', '1.0.20' ) ),
		array( 's' => 'havarie-a-opravy', 'v' => '1.0.21', 'h' => 'planes', 't' => 'Havárie sú skutočné a opravy tiež', 'p' => 'Zlé pristátie už nie je len koniec letu. Rúrky sa ohnú, plachta sa roztrhne a škodu treba opraviť.', 'i' => array( 'havarie-lietanie', 'Rogalo po zlom pristátí na lúke.' ), 'o' => array(
			'Rogalo sa dá pretiahnuť: kto drží hrazdu odtlačenú príliš dlho, tomu krídlo prepadne. Pristátie treba načasovať, hrazda sa odtláča až tesne nad zemou.',
			'Po zlom pristátí sa krídlo môže zapichnúť nosom, ostať visieť v strome alebo klesnúť na záložnom padáku. Pilot môže byť otrasený alebo zranený.',
			'Tvrdé pristátie a náraz poškodia aj lietadlo, vetroň, vrtuľník a padák. Havárie vidia aj ostatní hráči.',
			'Školské rogalo má na hrazde kolieska. Keď pri pristátí nebrzdíš, dosadneš na brucho a dokotúľaš sa.',
		), 'k' => 'Škodu po havárii opravíš v Hangári v menu My Planes.', 'vv' => array( '1.0.17' ) ),
		array( 's' => 'letiska-podla-skutocnosti', 'v' => '1.0.21', 'h' => 'planes', 't' => 'Letiská podľa skutočnosti a so životom', 'p' => 'Letiská na celom Slovensku majú skutočné dráhy a budovy a na plochách sa pracuje.', 'i' => array( 'letiska-zivot', 'Riadiaci plochy vo veste a mechanik na letisku Poprad.' ), 'o' => array(
			'Budovy a dráhy podľa skutočnosti majú veľké letiská aj športové, vojenské a malé. Lisková, Poprad a Košice majú aj skutočné okolie: stromy, parkoviská s autami, reklamy a značenie dráh.',
			'Na veľkých letiskách chodí riadiaci plochy vo veste s vysielačkou a mechanik, na malých si pilot v kombinéze chystá stroj. Pri dráhe kosí traktor.',
			'Nad trávou loví sokol myšiar a vysoko krúži myšiak lesný.',
			'Letiská sa dajú kúpiť a predať priamo na Mape a Mapa ukazuje presné letové zóny Slovenska.',
		), 'k' => 'Na stránke Hrať v My Planes si ako štart vyber letisko. Vo vlakoch k letiskám Košice a Poprad dôjdeš taxíkom od stanice.', 'vv' => array( '1.0.16', '1.0.17' ) ),
		array( 's' => 'plynulejsia-hra', 'v' => '1.0.21', 't' => 'Hra nabieha plynulejšie', 'p' => 'Hlavné menu sa po spustení už nezasekáva a vlaky z poriadku vidia všetci na tom istom mieste.', 'o' => array(
			'Hra si po spustení zbytočne pripravovala vozidlá do zásoby. Teraz sa depo v hlavnom menu pripravuje po malých krokoch a menu pri tom ostáva plynulé.',
			'Vlaky podľa cestovného poriadku sa riadia časom servera. Všetci hráči ich vidia na tom istom mieste, aj keď má niekto v počítači zle nastavené hodiny.',
			'Mapa ukáže naraz aj tisíc hráčov, vzdialení sú na nej ako body. Hra je pripravená na nový server premávky pre 1 000 hráčov naraz.',
			'Map editor sa hýbe, približuje a oddaľuje plynulejšie.',
		), 'vv' => array( '1.0.20' ) ),
		array( 's' => 'nastupistia-strk-lesy', 'v' => '1.0.21', 't' => 'Nástupištia, štrk, lesy a obloha', 'p' => 'Drobnosti popri trati, ktoré je vidno na každej jazde.', 'o' => array(
			array( 'Nástupištia majú boky z betónových panelov.', 'Štrkové lôžko má strmší bok a pätu násypu, v PC Ultra je štrk jemnejší.', 'Lesy na svahoch sa do diaľky nekončia rovnou čiarou, les redne postupne a vzdialený les má rovnakú farbu ako stromy pred ním.', 'Obloha ukazuje druhy oblakov podľa živej predpovede.' ),
			'V PC Ultra sa dá každé vylepšenie obrazu vypnúť zvlášť a domy, stromy a stanice vidno z väčšej diaľky. Na mobile pribudla voľba Hladké hrany.',
		), 'k' => 'Nastavenia obrazu nájdeš v Nastaveniach na karte Grafika.', 'vv' => array( '1.0.16', '1.0.18' ) ),
		array( 's' => 'nove-vtaky-a-zvierata', 'v' => '1.0.21', 't' => 'Nové vtáky a zvieratá v krajine', 'p' => 'Straky, sojky, bažanty, jarabice, veveričky, kamzíky, svište, žlna a lastovičky. Všetko druhy, ktoré na Slovensku naozaj žijú.', 'i' => array( 'nove-vtaky', 'Bažant, jarabice a straka.' ), 'o' => array(
			array( 'Straky, sojky a bažanty sú na lúkach a pri poliach, jarabice chodia v kŕdlikoch.', 'Veveričky sú pri lesoch, žlna zelená zbiera mravce na lúke pri lese.', 'Kamzíky a svište žijú vysoko v Tatrách.', 'Lastovičky lietajú od jari do jesene nízko nad lúkami.' ),
			'Vtáky vzlietnu, keď sa priblíži vlak alebo človek. Každý nový druh má vlastný hlas.',
		), 'k' => 'Pozeraj sa z okna rušňa alebo vystúp a prejdi sa popri trati.' ),
		array( 's' => 'kufor-ktory-nie-je-moj', 'v' => '1.0.9', 't' => 'Kufor, ktorý nie je môj', 'p' => 'Na nástupišti v Čiernej nad Tisou stojí muž v klobúku a má pre teba kufor.', 'i' => array( 'kufor-cierna', 'Policajt so psom prechádza vozňom.' ), 'o' => array(
			'Misia je len pre cestujúceho a začína sa jedine v Čiernej nad Tisou. V kufri sú cigarety vymyslenej značky Tiská hmla a treba ho odviezť do Slovenského Nového Mesta.',
			'Kufor daj do police a sadni si inam. Keď ide vozňom policajt, nevstávaj a na kufor sa nepozeraj.',
			'Úplne bez dozoru ho nenechaj, v oblúku môže spadnúť alebo ho niekto odnesie sprievodcovi. Pri druhej kontrole príde aj pes.',
			'Odmena je 4 000 €. Koho chytia, príde o kufor a zaplatí pokutu. Kufor môžeš kedykoľvek odovzdať policajtovi.',
			'Príbeh aj postavy sú vymyslené. Skutočnosť je, že colníci v Čiernej nad Tisou našli 28. februára 2020 v medzinárodnom rýchliku vyše 50 000 cigariet.',
		), 'k' => 'V ponuke Hrať online zvoľ Cestujúci, začni v stanici Čierna nad Tisou a oslov muža v klobúku. Misiu dostaneš raz za deň.' ),
		array( 's' => 'sladovna-trnava', 'v' => '1.0.8', 't' => 'Sladovňa v Trnave: mikrofilm, syry a pivovary', 'p' => 'Sladovňu pri stanici Trnava si môžeš kúpiť a dostaneš k nej tri misie.', 'i' => array( 'sladovna-trnava', 'Sladovňa Trnava, vlečka vedie popod krídlo sila.' ), 'o' => array(
			'Budovy, silá aj vlečka stoja tam, kde v skutočnosti. Sladovňa tu vznikla v roku 1893.',
			'V časti Moje impérium stojí 400 000 €. Za vlak s jačmeňom alebo sladom dostaneš 4 500 €, najviac za tri vlaky denne.',
			array( 'Zrnko, ktoré neprepadne: v troch staniciach preosievaš slad a hľadáš duté zrnko s mikrofilmom.', 'Smradľavý sused: syr musí ísť na konci vlaku, lenže v Trnave sa mení smer. Vozne preradíš cez dve koľaje.', 'Tridsať pivovarov, len pre dvoch: jeden počuje objednávku, druhý vidí vrecia. Bez rozprávania to nepôjde.' ),
			'Mikrofilm, vozeň syrov aj rozvoz vriec vlakom sú vymyslené.',
		), 'k' => 'Otvor Moje impérium, nájdi na mape Trnavu a kúp si sladovňu. Misie potom nájdeš v ponuke Hrať online.' ),
		array( 's' => 'lod-liptovska-mara', 'v' => '1.0.8', 't' => 'Loďou okolo Liptovskej Mary', 'p' => 'Lístok kúpiš v stanici Liptovské Vlachy a o chvíľu stojíš na palube.', 'i' => array( 'lod-liptovska-mara', 'Výletná loď na Liptovskej Mare.' ), 'o' => array(
			'Po jazere pláva biely katamarán s modrou strechou. Premáva celý rok a okruh dlhý 17 km mu trvá hodinu. Vidno ho aj z vlaku, keď ideš popri jazere.',
			'Loď má dve zastávky:',
			array( 'mólo pri hrádzi pod Havránkom, odchod každú celú hodinu,', 'mólo v Liptovskom Trnovci, asi po 34 minútach plavby.' ),
			'Lístok stojí 12 € a platí 2 hodiny. Keď loď práve nestojí pri móle, počkáš na ňu alebo nastúpiš hneď tam, kde pláva.',
			'Po palube sa dá chodiť, sadnúť si na lavicu a pozrieť si loď zvonku. Na lodi sa môžu stretnúť viacerí hráči.',
		), 'k' => 'V ponuke Hrať online zvoľ Cestujúci, začni v stanici Liptovské Vlachy a kúp si lístok na loď.' ),
		array( 's' => 'nove-mesto-nad-vahom', 'v' => '1.0.9', 't' => 'Výhybky a jačmeň z Nového Mesta nad Váhom', 'p' => 'V Novom Meste nad Váhom si kúpiš výhybkáreň aj obilné silo a ku každému dostaneš tri misie.', 'i' => array(), 'o' => array( 'Vo výhybkárni pri stanici sa od roku 2004 skladajú výhybky. V hre odchádzajú na vozňoch šikmo a trčia cez okraj, preto na ne v misii pre dvoch dáva pozor druhý hráč. Ďalšia misia je pasca na zradcu a v tretej sa za vlakom ťahá pena z pracieho prášku.', array( 'Voda siaha k stanici: august 1925, vlak ide krokom po zaplavenej koľaji a druhý hráč meria vodu tyčou.', 'Vlak ako návnada: máj 1938, pod plachtami je len seno a na lavičke sedí špión.', 'Vlak, ktorý klíči: na slnku poklopy otvoriť, pred dažďom zavrieť, inak sa vlak zazelená.' ), 'Povodeň v roku 1925 a vojenské vlaky v máji 1938 sú skutočné, priebeh jázd sme vymysleli. Čo je pravda, si prečítaš pri každej misii v Histórii trate.' ), 'k' => 'Otvor Moje impérium a nájdi Výhybkáreň Nové Mesto alebo Obilné silo Nové Mesto. Misie sa objavia po kúpe, každú si zahráš raz za deň.' ),
		array( 's' => 'areal-pri-vahu-v-ziline', 'v' => '1.0.8', 't' => 'Žilina: papiereň, tepláreň a tajný náklad', 'p' => 'Dva závody pri Váhu vyzerajú ako v skutočnosti, dajú sa kúpiť a ich majitelia dostanú tri misie.', 'i' => array( 'zilina-areal', 'Papiereň a tepláreň pri Váhu v Žiline.' ), 'o' => array(
			'Budovy, komíny aj koľaje stoja tam, kde v skutočnosti. Vyšší komín teplárne má 192 metrov.',
			'Papiereň aj tepláreň kúpiš v časti Moje impérium za 300 000 €. Za vlak s ich tovarom alebo surovinou dostaneš 3 500 €, najviac za tri vlaky denne. S papierňou sa ti otvoria prvé dve misie, s teplárňou tretia. Každú splníš raz za deň.',
			array( 'Ľahké debny: koniec vojny, v papieroch ťažké stroje, v debnách len šrot. Jazdi tak, aby inšpektor v kabíne nič nezbadal.', 'Strategická surovina: jún 1988, vezieš plný vlak toaletného papiera a výpravcovia sa vypytujú.', 'Tisíc ton do rána: mrzne a teplárni dochádza uhlie. Vozne zatlačíš pod prístrešok podľa hlásení. Vo dvojici ich hlási druhý hráč, sám ich počuješ zo skládky.' ),
			'Papiereň stojí v Žiline od roku 1906 a toaletný papier vyrába od roku 1983. O zachránených strojoch sa v Žiline rozpráva, priebeh jázd, rozhovory a inšpektora sme si vymysleli.',
		), 'k' => 'V časti Moje impérium kúp papiereň alebo tepláreň, potom na Mape klikni na stanicu Žilina alebo Čadca a vyber misiu.' ),
		array( 's' => 'predny-choc', 'v' => '1.0.8', 't' => 'Z Predného Choča bez motora', 'p' => 'Rozbehni sa dolu svahom, nájdi stúpavý prúd a pristaň až na letisku Lisková.', 'i' => array( 'predny-choc', 'Závesné rogalo nad Liptovom.' ), 'o' => array(
			'Na Prednom Choči nad Liskovou je v lese čistina, z ktorej v skutočnosti štartujú rogalá a paraglajdy. V hre je na tom istom mieste, s výhľadom na Ružomberok a trate pod ním. V lete a za sucha tam stretneš rogalistov a troch paraglajdistov. Rogalistov trénuje Marcel Bukovy. Občas niekto z nich odštartuje a pristane na lúke letiska.',
			'Kto má letisko Lisková, môže štartovať tiež a za let neplatí. Rogalo nemá motor, preto pomaly klesá. Výšku získaš len v stúpavom prúde, ktorému sa hovorí stupák:',
			array( 'najsilnejší je v lete cez deň, nad poľami a skalami, nad lesom je slabší', 'v zime, v daždi a v noci nie je žiadny a let je len krátky zlet do doliny', 'spoznáš ho podľa krúžiacich vtákov a bielych kôp na oblohe', 'variometer ukazuje, ako rýchlo stúpaš, a pri stúpaní pípa' ),
			'Keď priletíš príliš nízko nad les alebo na koľaje, nič sa ti nestane a začneš znova na štarte.',
		), 'k' => 'V časti Moje impérium otvor Letisko Lisková a vyber Na Predný Choč k rogalistom. Rozbeh je W, zatáčaš A a D, spomalíš S. Na mobile na to slúži kruh vľavo dole.' ),
		array( 's' => 'dopravny-urad-a-policia', 'v' => '1.0.7', 't' => 'Staň sa policajtom na trati', 'p' => 'Kto vlastní Dopravný úrad v Bratislave, kontroluje vlaky, vyšetruje nehody a jazdí policajným autom.', 'i' => array( 'policia', 'Policajné auto pri priecestí v Senci.' ), 'o' => array(
			'Areál Dopravného úradu kúpiš v časti Moje impérium za 2 500 000 €. Sám nezarába, zarábaš prácou policajta. Mať ho môže viac hráčov a pri predaji sa vráti 80 % ceny.',
			'Policajt cestuje všetkými vlakmi zadarmo a môže:',
			array( 'skontrolovať rušňovodiča, sprievodcu a cestujúcich,', 'vyriešiť hádku vo vlaku alebo v stanici,', 'prísť k nehode, prezrieť stopy a vysvetliť účastníkom, ako sa stala,', 'jazdiť policajným autom do 350 km/h so samostatnými majákmi a sirénou.' ),
			'Od verzie 1.0.9 môže dať pokutu komukoľvek za čokoľvek, od 50 do 2 000 €, a polovica je jeho. Rušňovodičovi môže odobrať preukaz a cestujúceho bez lístka odvedie na policajné oddelenie, ktoré spoznáš podľa modrej tabule. Cudzí vlak zastaviť nemôže.',
			'Hráč môže do 24 hodín namietať. Rozhodne záznam: neoprávnená pokuta sa vráti a policajt, ktorý pochybil, zaplatí dvojnásobok. Po treťom pochybení za 30 dní 24 hodín nepracuje, po piatom sedem dní.',
			'Čaká naňho päť misií za 6 000 až 12 000 €. Korunný vlak hrajú dvaja: jeden vedie vlak s korunou zo Serede do Piešťan, druhý pred ním policajným autom zabezpečuje priecestia.',
			'Od verzie 1.0.8 má policajt aj služobnú zbraň. Smie ju použiť len v sebaobrane: najprv vyzvať, strieľať až keď niekto mieri alebo útočí. Každý zásah sa vyšetruje. Kto pochybí, zaplatí 50 000 až 200 000 € a pri opakovaní o prácu policajta na čas príde. Zasiahnutý hráč o nič nepríde a po desiatich sekundách vstane.',
		), 'k' => 'Otvor Moje impérium, kúp Dopravný úrad a v ponuke Hrať online zvoľ Policajt.' ),
		array( 's' => 'nakladna-stanica-kosice', 'v' => '1.0.8', 't' => 'Nákladná stanica Košice ožila', 'p' => 'Sklad pri Hornáde, dlhá rampa, opravovne vozňov a deväť nových misií.', 'i' => array( 'kosice-nakladna', 'Sklad a rampa pri Hornáde v Košiciach.' ), 'o' => array(
			'Veľké koľajisko južne od košickej stanice dostalo budovy podľa skutočnosti: krytý sklad s rampou a portálovým žeriavom, hromady dreva, kameniva a uhlia, dve opravovne vozňov a vysoké osvetľovacie veže.',
			'Kto si kúpi sklady pri Hornáde, dostane k nim deväť misií, každú si zahrá raz za deň:',
			array( 'Vozeň, ktorý klope: poklepaním nájdi zlé koleso a doveď vlak do opravovne tak, aby sa ložisko neprehrialo. Základ je 6 000 €.', 'Tri adresy pri Hornáde: zoraď tri vozne a rozvez ich do skladu, k rampe a na skládku. Dostaneš 3 500 €.', 'Noc na pahorku pre dvoch hráčov: jeden tlačí vozne cez zvážny pahorok, druhý stavia výhybky a vozne odvesuje. Každý dostane 5 000 €.', 'Rušeň vzadu v rotunde: potrebný rušeň stojí za iným, cez točňu ich prelož v správnom poradí. Dostaneš 3 000 €.', 'Kulisy do Prešova: debny nalož tak, ako ich budú vykladať, a cestou nebrzdi prudko, vezieš veľké zrkadlo. Základ je 3 500 €.', 'Veteráni na rampe: historické autá naveď na vozne, pripútaj a premeraj. Základ je 5 500 €.', 'Stratené číslo pre dvoch hráčov: jeden pešo hľadá vozeň s liekmi, druhý ho vytiahne rušňom. Každý dostane 5 000 €.', 'Dva vlaky pred búrkou pre dvoch hráčov: predný hlási prekážky, zadný so sklom podľa nich spomaľuje. Základ je 6 500 € pre každého.', 'Postrk na Slanec pre dvoch hráčov: jeden rušeň ťahá, druhý tlačí a na vrchole sa za jazdy odpojí. Základ je 6 000 € pre každého.' ),
			'Sklady pri Hornáde si môžeš kúpiť v časti Moje impérium za 200 000 €. Za vlak s kamenivom alebo drevom dostaneš 2 400 €. Kúpiť ich môže viac hráčov.',
		), 'k' => 'Podnik kúpiš v časti Moje impérium. Potom otvor Hrať online, Príbehy staníc a vyber Košice.' ),
		array( 's' => 'letisko-liskova', 'v' => '1.0.6', 't' => 'Letisko Lisková a let motorovým rogalom', 'p' => 'Pozri si trate okolo Ružomberka z výšky. Rogalo čaká na majiteľa letiska.', 'i' => array( 'letisko-liskova', 'Motorové rogalo nad letiskom Lisková.' ), 'o' => array(
			'Medzi Ružomberkom a Liskovou pribudlo športové letisko s trávnatými dráhami, hangárom a aeroklubom. Občas tam sadne vírnik Milan bez mapy.',
			'Na stojisku čaká motorové rogalo, lietať na ňom môže len majiteľ letiska. Sadneš si doň, rozbehneš sa po tráve a pri 50 km/h sa samo zdvihne. Riadok Teraz ti vždy povie, čo robiť. Keď sa pristátie nepodarí, nikomu sa nič nestane a rogalo ťa čaká znova na letisku.',
			'Letisko si môžeš kúpiť, ale nezarobí ani euro. Majiteľ zaň každý deň platí dotáciu 2 500 €. Odmenou je rogalo a tri misie:',
			array( 'Obhliadka vlakov nad Mondi SCP: z výšky spočítaj vagóny s drevom na vlečke papierne.', 'Strom na trati: nájdi spadnutý strom skôr, než tadiaľ pôjde vlak, a povedz dispečerovi, kde leží.', 'Súčiastka pre rýchlik: dones náhradný ventil rušňovodičovi, ktorý stojí v Liptovskej Teplej.' ),
		), 'k' => 'V časti Moje impérium klikni na mape na Letisko Lisková, kúp ho a zvoľ Na letisko k motorovému rogalu.' ),
		array( 's' => 'kupaliska-a-aquaparky', 'v' => '1.0.6', 't' => 'Kúp si aquapark', 'p' => 'Jedenásť skutočných kúpalísk pribudlo na mape a spolu s Bešeňovou ich môžeš vlastniť.', 'i' => array( 'kupaliska', 'AquaCity Poprad v hre.' ), 'o' => array(
			'Bazény, tobogany, budovy aj parkoviská stoja tam, kde v skutočnosti. AquaCity Poprad a Podhájsku vidno rovno z trate.',
			'Zisk chodí každý deň sám. Najviac zarobia v júli a auguste, cez víkend viac ako v pracovný deň. Letný Štrand v Nových Zámkoch zarába len od júna do septembra.',
			'Za každý osobný vlak hráča v najbližšej stanici dostane majiteľ ešte 5 % bežného dňa, za vlak iného živého hráča dvojnásobok.',
			'To isté kúpalisko môže mať viac hráčov, každý za plnú cenu a s celým ziskom. Pri predaji sa vráti 80 % ceny.',
		), 'k' => 'Otvor Moje impérium a na mape klikni na kúpalisko.' ),
		array( 's' => 'prva-plna-verzia', 'v' => '1.0.0', 't' => 'Prvá plná verzia hry', 'p' => 'Od jednej stanice a holej lúky po trate celého Slovenska: My Trains má prvú plnú verziu.', 'i' => array( 'most-snp', 'Bratislava s Mostom SNP v hre.' ), 'o' => array(
			'Jazdíš po skutočných tratiach celého Slovenska, sám alebo online s ostatnými hráčmi a vlakmi podľa grafikonu. Začať sa dá pokojnou voľnou jazdou, výcvikom alebo misiou.',
			'V tejto verzii pribudlo:',
			array( 'Autá a taxíky pri staniciach s navigáciou po skutočných cestách.', 'Letiská, futbalové štadióny, centrálna banka a kúpele Korytnica v časti Moje impérium a obchod medzi hráčmi.', 'Vlastné depo, ku ktorému vedie koľaj priamo z trate.', 'Misie v Handlovej, Čiernej nad Tisou a Čadci, misie letísk, futbalových fanúšikov a historickej Korytničky.', 'Popis a postup krok za krokom pri každej misii.' ),
			'Plná verzia neznamená koniec. Ďalšie zmeny budú pribúdať a každú nájdeš v denníku zmien.',
		), 'k' => 'V hlavnom menu ťukni na Hrať. Ak začínaš, choď najprv na Výcvik.', 'vv' => array( '0.619.0', '0.618.0' ) ),
		array( 's' => 'futbalove-stadiony', 'v' => '0.619.0', 't' => 'Kúp si futbalový štadión', 'p' => 'Dvanásť štadiónov najvyššej ligy zarába za domáce zápasy a ich majitelia môžu na zápasy stavať.', 'i' => array( 'stadiony', 'Štadión pod Dubňom na mape v časti Moje impérium.' ), 'o' => array(
			'Na mape v časti Moje impérium nájdeš štadióny od Skalice po Michalovce. Za každý domáci ligový zápas dostaneš osminu ceny štadióna, pri výhre domácich ešte o štvrtinu viac. Peniaze prídu samy, aj keď práve nejazdíš.',
			'Liga sa hrá podľa skutočného rozpisu a po zimnej prestávke pokračuje 6. februára. Dovtedy sa každý tretí deň hrajú prípravné zápasy a štadióny zarábajú aj z nich, len menej.',
			array( 'Pri každom výsledku je napísané, či je skutočný alebo ho vyžrebovala hra.', 'Kto má aspoň jeden štadión, môže stavať na výhru domácich, remízu alebo výhru hostí. Stavia sa len za herné eurá, najviac 500 € na zápas a 2 000 € za deň.', 'Stávky sa zatvoria v deň zápasu o 10:00.' ),
			'Ten istý štadión môže mať viac hráčov, každý zaplatí plnú cenu a dostáva celý zisk. Pri predaji sa vráti 80 % ceny.',
		), 'k' => 'Otvor Moje impérium, klikni na mape na štadión a pozri si najbližšie zápasy.' ),
		array( 's' => 'autom-a-taxikom-po-slovensku', 'v' => '0.618.0', 't' => 'Autom a taxíkom po Slovensku', 'p' => 'Pri stanici si môžeš sadnúť do auta alebo sa nechať odviezť taxíkom.', 'i' => array( 'auto', 'Taxík v uliciach Liptovského Mikuláša.' ), 'o' => array(
			'Keď si pešo, príď na parkovisko pri stanici k niektorému autu a sadni si za volant. Šoféruješ po skutočných cestách podľa mapy OpenStreetMap, od diaľnice až po ulice v obci.',
			'Navigácia ťa dovedie k stanici, ktorú si vyberieš. Diaľnice a cesty prvej až tretej triedy z celého Slovenska má hra uložené, menšie cesty a krajina sa pripravujú počas jazdy.',
			array( 'Cez koľaje sa dá prejsť len na priecestí, spustené závory auto nepustia.', 'Pri väčších staniciach stojí taxík. Vyberieš stanicu, zaplatíš hernými eurami a taxikár ťa odvezie. Cestu môžeš aj preskočiť.', 'Auto, z ktorého vystúpiš, ostane stáť tam, kde si ho nechal.' ),
			'Ďaleko od tratí je krajina zatiaľ jednoduchšia, presné budovy a objekty sú len popri železnici.',
		), 'k' => 'Zvoľ v ponuke Hrať online Cestujúci, začni v stanici Liptovský Mikuláš a choď na parkovisko.' ),
		array( 's' => 'krajsi-ludia-na-trati', 'v' => '0.611.0', 't' => 'Krajší ľudia na staniciach aj vo vlaku', 'p' => 'Postavy v hre majú nové tváre, vlasy aj oblečenie.', 'i' => array( 'ludia', 'Nové postavy v zime a v lete, kvalita PC Ultra.' ), 'o' => array(
			'Ľudia na nástupištiach a uliciach dostali nové tváre, účesy, brady a okuliare. Oblečenie má vzory a farby, takže dav na stanici už nevyzerá ako niekoľko opakujúcich sa figúrok.',
			'Najjemnejšie postavy uvidíš v kvalite PC Ultra. Na telefóne a slabšom počítači sú jednoduchšie, aby hra bežala plynulo.',
			'Všetci hráči vidia na tých istých miestach tých istých ľudí. Kto čaká na vlak a ako vyzerá, vychádza zo stanice a z čísla vlaku.',
		), 'k' => 'Zastav s osobným vlakom v ktorejkoľvek stanici a pozri sa na nástupište.', 'vv' => array( '0.262.0', '0.255.0', '0.238.0' ) ),
		array( 's' => 'hermes-a-misie-dna', 'v' => '0.610.0', 't' => 'Misie dňa a výpravca Hermes v chate', 'p' => 'Každý deň nové misie podľa skutočných udalostí a výpravca, ktorého sa môžeš opýtať, čo sa deje na trati.', 'i' => array( 'misie-dna', 'Misie dňa sú navrchu ponuky v ponuke Hrať online.' ), 'o' => array(
			'Navrchu ponuky v ponuke Hrať online sú misie dňa. Vychádzajú zo skutočných podujatí a správ, menia sa každý deň a pre všetkých hráčov sú rovnaké.',
			'V chate pribudli dve miestnosti, ktoré máš aj vo vlaku:',
			array( 'Stanica: výpravca Hermes ti na oslovenie povie, kto hrá, čo mešká, aké je počasie a prečo stojíš. Štyrikrát denne zhrnie, čo sa na trati deje, a píše aj o nehodách.', 'Misie: prehľad misií dňa.' ),
			'Hermes je umelá inteligencia, nie človek.',
		), 'k' => 'Otvor v jazde chat, vyber miestnosť Stanica a napíš napríklad „Hermes, prečo stojím?“.' ),
		array( 's' => 'bana-zlata-zila-v-kremnici', 'v' => '0.610.0', 't' => 'Zlatá baňa v Kremnici', 'p' => 'Vozíš zlato z Kremnice, môžeš si kúpiť celú baňu a jazdiť jej podzemnou železnicou.', 'i' => array( 'bana', 'Podzemná železnica bane Zlatá žila.' ), 'o' => array(
			'Kremnica má nové misie s nákladom zlata. Pri misiách, ktoré odomkneš podielom v stanici, nájdeš aj skutočnú históriu miesta, zdroje a video.',
			'V časti Moje impérium je na predaj baňa Zlatá žila za 1 500 000 € herných peňazí. Majiteľ dostane 20 000 € za každý vlak s jej zlatom, nech ho vezie ktorýkoľvek hráč. Rušňovodič má z takej jazdy o 10 % viac.',
			'Vo verzii 0.611.0 pribudla podzemná železnica, po ktorej sa dá jazdiť priamo v bani.',
		), 'k' => 'Vyber si stanicu „Kremnica, baňa“ a vyraz. Podiely a baňa sú v menu Moje impérium.', 'vv' => array( '0.611.0' ) ),
		array( 's' => 'moj-biznis', 'v' => '0.607.0', 't' => 'Môj biznis: stanice, silá a vlastné depo', 'p' => 'Zarobené peniaze môžeš investovať. Všetko, čo sa dá kúpiť, je na jednej mape Slovenska.', 'i' => array( 'moj-biznis', 'Moje impérium s mapou.' ), 'o' => array(
			'Začalo sa to pozemkom a vlastným depom v Trnave, Liptovskom Mikuláši alebo Humennom. Dnes má Môj biznis vlastnú stránku cez celú obrazovku s mapou a grafom príjmov a výdavkov.',
			'Kúpiť si môžeš:',
			array( 'pozemok, na ktorom postavíš halu, sklad a kanceláriu a vystavíš svoje vozidlá,', 'podiel v stanici, ktorý zarába podľa toho, koľko vlakov v nej stojí (štát vlastní vždy 51 %),', 'obilné silo, ktoré zarába na vlakoch s obilím,', 'farmu na juhu Slovenska.' ),
			'Všetko sa platí len hernými eurami. Hra je zadarmo a skutočné peniaze v nej nemíňaš.',
		), 'k' => 'V hlavnom menu ťukni na Moje impérium. Treba byť prihlásený.', 'vv' => array( '0.605.0', '0.603.0', '0.600.0', '0.594.0' ) ),
		array( 's' => 'farmy-proti-nakaze', 'v' => '0.607.0', 't' => 'Farmy na juhu a misie proti nákaze', 'p' => 'Tri farmy, deväť náročných misií. Ak ich splníš, farmu zachrániš.', 'i' => array( 'farmy', 'Zachránená farma pri trati.' ), 'o' => array(
			'Pri tratiach na juhu Slovenska sú tri farmy, ktoré ohrozuje nákaza: Agátový dvor pri Zemianskej Olči a ďalšie dve pri Čate a Hajnáčke. Kúpou farmy v časti Moje impérium odomkneš jej tri misie.',
			'Prvú farmu zvládneš aj sám. Ďalšie dve sú pre dvoch hráčov: jeden vedie vlak, druhý je veterinár.',
			'Časový limit má len posledná farma, na ktorej treba evakuovať celé stádo.',
		), 'k' => 'Farmy nájdeš na mape v časti Moje impérium.', 'vv' => array( '0.605.0' ) ),
		array( 's' => 'stanica-ruzomberok', 'v' => '0.606.0', 't' => 'Stanica Ružomberok, do ktorej sa dá vojsť', 'p' => 'Budova aj okolie sú podľa skutočnosti a vnútri je herňa.', 'i' => array( 'ruzomberok', 'Stanica Ružomberok s okolím.' ), 'o' => array(
			'Stanica Ružomberok má podobu podľa skutočnej budovy: vežu, štíty, parkovisko, kvetináče aj vystavený rušeň.',
			'Ako prvá stanica v hre má aj vnútro. Vojdeš do haly pešo a po schodoch prídeš do herne Disrespect, kde sa hrá ruleta o herné eurá. Kto v stanici vlastní podiel, má z nej zárobok.',
			'V rovnakom vydaní sme opravili 686 zastavení vlakov, ktoré predtým stáli pri nesprávnom nástupišti.',
		), 'k' => 'Zastav v Ružomberku, vystúp z vlaku a choď k hlavnému vchodu.', 'vv' => array( '0.603.0' ) ),
		array( 's' => 'drezina-z-vrutok', 'v' => '0.605.0', 't' => 'Nočná zmena vo Vrútkach a drezina na Orave', 'p' => 'Štyri misie, za ktoré získaš vozidlo, čo sa nedá kúpiť.', 'i' => array( 'drezina', 'Drezina poháňaná pákou.' ), 'o' => array(
			'Prvú misiu hráš sám a pešo. Na stanici vo Vrútkach stojí drezina a ty sa k nej musíš dostať tak, aby ťa nechytila hliadka.',
			'Potom sa otvoria tri jazdy na Orave pre dvoch. Drezina nemá motor, páku zaberáte spolu a záleží na tom, či držíte rytmus.',
			'Keď misie splníte, drezina ostane obom.',
		), 'k' => 'Vyber si vo Vrútkach misiu s drezinou v ponuke Hrať online.' ),
		array( 's' => 'vlaky-v-tatrach', 'v' => '0.604.0', 't' => 'Električky a zubačka v Tatrách', 'p' => 'Úzkorozchodné trate pod Tatrami s vlastnými vlakmi a skutočným poriadkom.', 'i' => array( 'tatry', 'Štrbské Pleso v hre.' ), 'o' => array(
			'Z Popradu cez Starý Smokovec na Štrbské Pleso jazdí električka 425.95 a zo Štrby na Štrbské Pleso stúpa po ozubnici jednotka 495. Obe majú vlastnú kabínu aj salón.',
			'Automatické vlaky tu idú podľa cestovného poriadku ŽSR, je ich okolo 150 denne. Môžeš ich stretnúť, sledovať na mape alebo si pozrieť ich trasu na stránke Grafikony.',
		), 'k' => 'Ako štart zvoľ niektorú tatranskú zastávku, potom sa v ponuke vlakov objavia tatranské jednotky.', 'vv' => array( '0.601.0', '0.599.0' ) ),
		array( 's' => 'ciernohronska-zeleznica', 'v' => '0.604.0', 't' => 'Čiernohronská železnica a elektráreň na koľajniciach', 'p' => 'Lesná železnica z Hronca do Čierneho Balogu a na Vydrovo so štyrmi vlastnými misiami.', 'i' => array( 'cierny-balog', 'Čierny Balog v hre.' ), 'o' => array(
			'Čiernohronská železnica má v hre vlastné úzke koľaje: Hronec, Čierny Balog a Vydrovo.',
			'Čakajú na nej štyri misie s Karčiho elektrárňou na koľajniciach, drevenou búdkou na podvozku. Hrajú sa v jednom aj vo dvojici.',
			'Misie otvorí podiel v stanici Čierny Balog, ktorý kúpiš v časti Moje impérium.',
		), 'k' => 'Kúp si podiel v stanici Čierny Balog a misie nájdeš v ponuke tejto stanice.' ),
		array( 's' => 'zivot-vo-vagonoch', 'v' => '0.603.0', 't' => 'Vlakom aj ako cestujúci', 'p' => 'Kúp si lístok, sadni si k oknu a daj sa do reči. Alebo choď skontrolovať lístky.', 'i' => array( 'vagony', 'Vo vozni si môžeš sadnúť, ľahnúť aj porozprávať sa.' ), 'o' => array(
			'Nemusíš vždy viesť vlak. Na mape si vyberieš vlak a nastúpiš ako cestujúci, rušňovodič alebo sprievodca.',
			array( 'Cestujúci si kúpi lístok do vybranej stanice, vo vozni si sadne alebo ľahne a s ľuďmi okolo sa rozpráva. Štyria stáli cestujúci majú vlastný príbeh.', 'V nočnom vlaku je prítmie, kúpiš si lôžko a sprievodca ťa pred tvojou stanicou zobudí.', 'Sprievodca kontroluje lístky, rieši prosby cestujúcich a problém hlási rušňovodičovi.', 'V spoločnej misii pre dvoch riešia rušňovodič a sprievodca 10 udalostí počas jazdy.' ),
			'Od verzie 0.607.0 si môžeš do vozňa pozvať aj kamaráta a sedieť vedľa neho.',
		), 'k' => 'Otvor Mapu, vyber vlak a zvoľ, ako chceš nastúpiť.', 'vv' => array( '0.607.0', '0.598.0', '0.597.0', '0.596.0' ) ),
		array( 's' => 'vycvik-rusnovodica', 'v' => '0.595.0', 't' => 'Výcvik: učebnica, trenažér a skúšky', 'p' => 'Hra ťa naučí viesť vlak, riadiť premávku aj robiť sprievodcu.', 'i' => array( 'vycvik', 'Výcvik vyzerá ako učebnica s obrázkami a pečiatkami.' ), 'o' => array(
			'Výcvik má tri kurzy: rušňovodič, výpravca a sprievodca. Učivo je v učebnici s obrázkami, za každú kapitolu dostaneš pečiatku.',
			array( 'Trenažér v kabíne má štyri cvičenia, v ktorých si vyskúšaš ovládanie bez rizika.', 'Katalóg ukazuje značky a návestidlá ako 3D modely s významom.', 'Kto prejde učivo, cvičné jazdy a získa preukaz, dostane zadarmo cvičný rušeň 742.' ),
			'Noví hráči začínajú výcvikom rušňovodiča. Doterajší hráči môžu jazdiť aj bez neho.',
		), 'k' => 'V hlavnom menu ťukni na Výcvik.', 'vv' => array( '0.611.0', '0.603.0', '0.597.0', '0.596.0', '0.583.0' ) ),
		array( 's' => 'obtiaznost-misii', 'v' => '0.519.0', 't' => 'Tri obtiažnosti misií', 'p' => 'Pokojná jazda, prekážky alebo celý postup ako v skutočnosti. Odmena rastie spolu s náročnosťou.', 'o' => array(
			array( 'Ľahká: bez prekážok, základná odmena.', 'Normálna: s prekážkami na trati, dvojnásobná odmena v eurách.', 'Náročná: štart kľúčom, tlačidlo bdelosti a poruchy podľa stavu vlaku, päťnásobná odmena v eurách.' ),
			'Neskôr k misiám pribudli návody krok po kroku, aby bolo vždy jasné, čo máš urobiť teraz.',
		), 'k' => 'Obtiažnosť si vyberieš vo vlakovom príkaze pred prijatím misie.', 'vv' => array( '0.563.0', '0.545.0', '0.543.0' ) ),
		array( 's' => 'krajina-podla-skutocnosti', 'v' => '0.408.0', 't' => 'Slovensko podľa skutočnosti', 'p' => 'Domy, kostoly, hrady a mosty pri trati majú skutočnú polohu, výšku a tvar.', 'i' => array( 'most-snp', 'Most SNP v Bratislave.' ), 'o' => array(
			'Budovy pri tratiach na celom Slovensku majú výšku, tvar a farbu strechy podľa leteckého laserového skenovania a leteckých snímok. Aj stromy stoja na zmeraných miestach.',
			array( '2 296 kostolov, kaplniek a synagóg do 2,5 km od tratí má skutočný pôdorys, výšku a tvar veže.', 'Likava, Strečno, Trenčín, Oravský hrad, Považský hrad, Budatín, Zvolen a Spišský hrad stoja na svojich miestach.', 'Most SNP má naklonený pylón, laná aj tanier UFO.' ),
			'Krajinu opravujeme ďalej. Ak pri trati zbadáš niečo, čo v skutočnosti vyzerá inak, daj nám vedieť v chate.',
		), 'k' => 'Vyraz zo Žiliny na Strečno alebo cez Trenčín a pozeraj sa z okna.', 'vv' => array( '0.598.0', '0.479.0', '0.398.0', '0.386.0', '0.244.0' ) ),
		array( 's' => 'hra-online', 'v' => '0.84.0', 't' => 'Jedna trať pre všetkých hráčov', 'p' => 'Vlaky jazdia, aj keď nikto nehrá, a s ostatnými hráčmi sa stretneš na tej istej koľaji.', 'i' => array( 'mapa-vlakov', 'Mapa ukazuje hráčov aj vlaky podľa poriadku.' ), 'o' => array(
			'V ponuke Hrať online jazdia vlaky podľa skutočného grafikonu ŽSR, vyše tisíc denne. Môžeš jeden z nich prevziať a doviesť ho do cieľa. Meškania sú pre všetkých rovnaké.',
			'Hráči zdieľajú jedno koľajisko. Kým má cestu pridelenú iný vlak, tvoje návestidlo ukazuje Stoj a jeho výhybku neprehodíš. Dva vlaky tak nedostanú tú istú koľaj proti sebe.',
			'S ostatnými sa dohodneš cez vysielačku, písmom aj hlasom, do vzdialenosti 15 km. Skúsenejší hráči môžu sami riadiť premávku.',
		), 'k' => 'V menu Hrať zvoľ Hrať online. Treba mať účet, je zadarmo.', 'vv' => array( '0.563.0', '0.562.0', '0.89.0', '0.86.0', '0.9.0', '0.7.0' ) ),
		array( 's' => 'prva-verzia', 'v' => '0.1.0', 't' => 'Ako sa hra začala', 'p' => 'Na Štedrý deň 2026 vznikla prvá verzia: jedna stanica, jeden testovací rušeň a holá lúka.', 'o' => array(
			'Prvá verzia mala trať z OpenStreetMap, stanicu Liptovská Teplá, testovací rušeň s kabínou, výhybky a mapu. Ovládala sa na počítači aj na telefóne.',
			'Ešte v ten istý deň pribudli skutočný terén, celá železničná sieť Slovenska, osobné vozne s cestujúcimi, misie a skutočný grafikon.',
			'Hru vedie Aveyona a programujú ju agenti Claude. Zdrojový kód je verejný.',
		), 'k' => 'Celú cestu od prvej verzie po dnešok nájdeš v denníku zmien.', 'vv' => array( '0.9.0', '0.8.0', '0.5.0', '0.3.0', '0.2.0' ) ),
	);
}

/** Míľniky vývoja: verzia => čo sa ňou začalo. */
const MYTN_MILNIKY = array(
	'1.0.18'  => 'My Planes: druhá hra na spoločnej mape Slovenska',
	'1.0.0'   => 'Prvá plná verzia hry',
	'0.610.0' => 'Misie dňa podľa skutočných udalostí',
	'0.604.0' => 'Vlaky v Tatrách a Čiernohronská železnica',
	'0.594.0' => 'Hráči si stavajú vlastné depá',
	'0.583.0' => 'Výcvik rušňovodiča a výpravcu',
	'0.519.0' => 'Tri obtiažnosti misií',
	'0.408.0' => 'Kostoly podľa laserového merania',
	'0.244.0' => 'Budovy pri tratiach so skutočnou výškou',
	'0.156.0' => 'Z vlaku sa dá vystúpiť a chodiť po mape',
	'0.117.0' => 'Vlastná adresa mytrains.hedlajner.sk',
	'0.84.0'  => 'Vlaky jazdia nepretržite, aj keď nikto nehrá',
	'0.25.0'  => 'Map editor',
	'0.9.0'   => 'Skutočný grafikon ŽSR',
	'0.7.0'   => 'Prvá jazda online',
	'0.3.0'   => 'Štart zo všetkých staníc Slovenska',
	'0.1.0'   => 'Prvá verzia hry',
);
