<?php
/**
 * Plugin Name: My Trains
 * Description: 3D simulátor rušňovodiča v prehliadači. Železničná sieť celej SR podľa OpenStreetMap (koľaje, výhybky, stanice, nástupištia, rýchlosti), rušeň rad 350 s kabínou a strojovňou, krajina (terén, hory, lesy, polia, voda, cesty a domy) sa kreslí počas jazdy podľa mapy. Hra je na trains.hedlajner.sk, kým subdoména nie je nastavená, na hedlajner.sk/trains/. Plán vývoja je v administrácii (My Trains).
 * Version: 1.0.36
 * Author: Aveyona, s. r. o.
 * Text Domain: my-trains
 * Requires PHP: 7.4
 * Update URI: false
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VERSION = '1.0.36';
// hosting má serialize_precision 100 a číslo 0.1 by json_encode zapísal na 57 znakov: do krátkych stĺpcov sa nezmestí a odpovede sú zbytočne veľké; -1 je predvolená hodnota PHP
if ( function_exists( 'ini_set' ) ) {
	ini_set( 'serialize_precision', '-1' ); // phpcs:ignore WordPress.PHP.IniSet
}

define( 'MYTN_DIR', plugin_dir_path( __FILE__ ) );
define( 'MYTN_URL', plugin_dir_url( __FILE__ ) );

require_once MYTN_DIR . 'includes/stanice.php';
require_once MYTN_DIR . 'includes/supravy.php';
require_once MYTN_DIR . 'includes/depo.php';
require_once MYTN_DIR . 'includes/peniaze.php';
require_once MYTN_DIR . 'includes/garaz.php';
require_once MYTN_DIR . 'includes/znacky.php'; // vlastné značky na vozidlá
require_once MYTN_DIR . 'includes/pozemky.php'; // vlastné depá hráčov
require_once MYTN_DIR . 'includes/podiely.php'; // podiely hráčov v staniciach
require_once MYTN_DIR . 'includes/sypky.php'; // obilné silá hráčov
require_once MYTN_DIR . 'includes/farmy.php'; // farmy a misie proti nákaze
require_once MYTN_DIR . 'includes/zlato.php'; // misie so zlatom z Kremnice
require_once MYTN_DIR . 'includes/bane.php'; // zlaté bane hráčov
require_once MYTN_DIR . 'includes/priemysel.php'; // priemyselné podniky hráčov
require_once MYTN_DIR . 'includes/letiska.php'; // letiská hráčov, zisk zo skutočných letov
is_file( MYTN_DIR . 'includes/planes-letiska.php' ) && require_once MYTN_DIR . 'includes/planes-letiska.php'; // My Planes: ostatné letiská Slovenska na kúpu
require_once MYTN_DIR . 'includes/urad.php'; // Dopravný úrad v Bratislave, jeho majiteľ je policajt
require_once MYTN_DIR . 'includes/policia.php'; // práca policajta: kontroly, konflikty, vyšetrovanie nehôd
require_once MYTN_DIR . 'includes/policia-misie.php'; // päť policajných misií
require_once MYTN_DIR . 'includes/policia-zbran.php'; // služobná zbraň, vyšetrovanie výstrelov, pokuty a zákaz práce
require_once MYTN_DIR . 'includes/kupaliska.php'; // kúpaliská a aquaparky hráčov, zisk zo vstupného a z vlakov
require_once MYTN_DIR . 'includes/rdepa.php'; // rušňové depá na kúpu
require_once MYTN_DIR . 'includes/stadiony.php'; // futbalové štadióny hráčov, zápasy a ich výsledky
require_once MYTN_DIR . 'includes/stavky.php'; // stávky majiteľov štadiónov na zápasy
require_once MYTN_DIR . 'includes/fanusikovia.php'; // misie s futbalovými fanúšikmi, otvorí ich štadión
require_once MYTN_DIR . 'includes/letiska-jazdy.php'; // taxíkom medzi stanicou a letiskom, misie letísk
is_file( MYTN_DIR . 'includes/planes-let.php' ) && require_once MYTN_DIR . 'includes/planes-let.php'; // My Planes: lietanie bez vlastníctva letiska, vyvezenie na Choč
is_file( MYTN_DIR . 'includes/planes-pocasie-dna.php' ) && require_once MYTN_DIR . 'includes/planes-pocasie-dna.php'; // My Planes: denné a skutočné počasie pre hlásenia v chate
require_once MYTN_DIR . 'includes/letisko-liskova.php'; // letisko Lisková: denná dotácia a misie s rogalom
require_once MYTN_DIR . 'includes/letiska-vlak.php'; // vlakové misie letísk, príchod pred odletom
require_once MYTN_DIR . 'includes/bana-misie.php'; // misie zlatej bane pod zemou
require_once MYTN_DIR . 'includes/restart.php'; // reštart misie za polovicu ceny odomknutia
require_once MYTN_DIR . 'includes/banka.php'; // pôžičky od banky
require_once MYTN_DIR . 'includes/centrala.php'; // centrálna banka v Bratislave, podnik s podielmi
require_once MYTN_DIR . 'includes/centrala-misie.php'; // tri misie s prevozom peňazí a zlata do banky
require_once MYTN_DIR . 'includes/obchod.php'; // obchodovanie medzi hráčmi a posielanie eur
require_once MYTN_DIR . 'includes/biznis.php'; // prehľad majetku hráča
require_once MYTN_DIR . 'includes/bohati.php'; // rebríček najbohatších hráčov
require_once MYTN_DIR . 'includes/nakupy.php'; // história nákupov a kto čo vlastní
require_once MYTN_DIR . 'includes/online.php';
require_once MYTN_DIR . 'includes/misie.php';
require_once MYTN_DIR . 'includes/grafikon.php';
require_once MYTN_DIR . 'includes/preteky.php';
require_once MYTN_DIR . 'includes/sutaz.php';
require_once MYTN_DIR . 'includes/statistika.php';
require_once MYTN_DIR . 'includes/chyby.php'; // hlásenia chýb a FPS z prehliadačov
require_once MYTN_DIR . 'includes/navstevnost.php'; // koľko ľudí hru otvára
require_once MYTN_DIR . 'includes/oznamy.php'; // oznamy hráčom a kto má otvorenú hru
require_once MYTN_DIR . 'includes/akcie.php'; // akcie s vyššou odmenou a darčekové kódy
require_once MYTN_DIR . 'includes/karta.php';
require_once MYTN_DIR . 'includes/udalosti.php';
require_once MYTN_DIR . 'includes/misie-editor.php';
require_once MYTN_DIR . 'includes/misie-dna.php'; // misie dňa podľa podujatí a správ
require_once MYTN_DIR . 'includes/pocasie.php';
require_once MYTN_DIR . 'includes/vietor.php'; // vietor po výškach pre lietanie, SHMÚ
require_once MYTN_DIR . 'includes/lietadla.php';
require_once MYTN_DIR . 'includes/grafikony.php';
require_once MYTN_DIR . 'includes/havarie.php';
require_once MYTN_DIR . 'includes/kanon.php'; // náboje, výstrely a strelec pancierového vlaku
require_once MYTN_DIR . 'includes/nicenie.php'; // zásahy kanónom
require_once MYTN_DIR . 'includes/autovlak.php'; // zrážka vlaku s autom, ktoré šoféruje hráč
require_once MYTN_DIR . 'includes/nehody.php';
require_once MYTN_DIR . 'includes/vozne.php';
require_once MYTN_DIR . 'includes/odtiahni.php'; // misia za odtiahnutie cudzích vozňov z trate
require_once MYTN_DIR . 'includes/mimoriadnosti.php';
require_once MYTN_DIR . 'includes/kariera.php';
require_once MYTN_DIR . 'includes/tresty.php';
require_once MYTN_DIR . 'includes/dychova-skuska.php';
require_once MYTN_DIR . 'includes/rusnovodici.php';
require_once MYTN_DIR . 'includes/vycvik.php';
require_once MYTN_DIR . 'includes/vlastnictvo.php';
require_once MYTN_DIR . 'includes/vlastnictvo-spat.php'; // vozidlá a banka vo Vlastníctve, vrátenie odobratého majetku
require_once MYTN_DIR . 'includes/opotrebenie.php';
require_once MYTN_DIR . 'includes/posun.php'; // odmena za posun v jazde online
require_once MYTN_DIR . 'includes/spolocne.php';
require_once MYTN_DIR . 'includes/pomoc.php'; // výhybky, prehliadky a lístky pomocníka v misiách pre dvoch
require_once MYTN_DIR . 'includes/sprievodca.php';
require_once MYTN_DIR . 'includes/listky.php'; // odmena za odhalené neplatné lístky
require_once MYTN_DIR . 'includes/dvaja.php';
require_once MYTN_DIR . 'includes/opravar.php';
require_once MYTN_DIR . 'includes/pancier.php'; // misie zo Zvolena po stopách pancierových vlakov
require_once MYTN_DIR . 'includes/korytnica.php'; // Korytnička: prepínač a misie
require_once MYTN_DIR . 'includes/korytnica-kupele.php'; // kúpele Korytnica na kúpu
require_once MYTN_DIR . 'includes/cadca.php'; // misie z Čadce, Svetlá na Kysuciach
require_once MYTN_DIR . 'includes/ocel.php'; // misie okolo oceliarní U. S. Steel Košice
require_once MYTN_DIR . 'includes/menaren.php'; // misie okolo meniarne Kráľova Lehota
require_once MYTN_DIR . 'includes/krompachy.php'; // misie do huty v Krompachoch
require_once MYTN_DIR . 'includes/ladce.php'; // misie z cementárne v Ladciach
require_once MYTN_DIR . 'includes/svit.php'; // misie do továrne Chemosvit vo Svite
require_once MYTN_DIR . 'includes/kostolany.php'; // misie zo starej stanice Kostoľany nad Hornádom
require_once MYTN_DIR . 'includes/kosice-dvaja.php'; // misie, v ktorých obaja hráči vedú vlak
require_once MYTN_DIR . 'includes/kosice-nakladna.php'; // misie košickej nákladnej stanice
require_once MYTN_DIR . 'includes/mondi.php'; // misie s drevom do papierne Mondi SCP v Ružomberku
require_once MYTN_DIR . 'includes/krmiva.php'; // misie okolo výrobne krmív Okoličné
require_once MYTN_DIR . 'includes/silo.php'; // misie okolo obilného sila Spišské Vlachy
require_once MYTN_DIR . 'includes/pila.php'; // misie pre pílu v Liptovskom Hrádku
require_once MYTN_DIR . 'includes/kysak.php'; // misie okolo výrobne nosníkov v Kysaku
require_once MYTN_DIR . 'includes/hricov.php'; // misie do terminálu a Prefy pri Hornom Hričove
require_once MYTN_DIR . 'includes/depa-trencin.php'; // misie z rušňových dep pri Trenčíne
require_once MYTN_DIR . 'includes/magnezitka.php'; // misie z areálu bývalej Magnezitky v Ťahanovciach
require_once MYTN_DIR . 'includes/rampova.php'; // misie z Traťových dielní Rampová v Košiciach
require_once MYTN_DIR . 'includes/zilina.php'; // misie okolo papierne a teplárne v Žiline
require_once MYTN_DIR . 'includes/srot.php'; // misie zo šrotoviska Bytča
require_once MYTN_DIR . 'includes/strojarne.php'; // misie zo strojárskeho areálu v Považskej Bystrici
require_once MYTN_DIR . 'includes/prekladisko.php'; // misie z kontajnerového prekladiska v Žiline
require_once MYTN_DIR . 'includes/sklad-pb.php'; // misie okolo skladu dreva v Považskej Bystrici
require_once MYTN_DIR . 'includes/cierna.php'; // misie zo stanice Čierna nad Tisou, Suchý prístav
require_once MYTN_DIR . 'includes/handlova.php'; // misie z baníckej Handlovej, Posledný kahanec
require_once MYTN_DIR . 'includes/vojna.php'; // vojenské misie pre dvoch
require_once MYTN_DIR . 'includes/herna.php'; // herňa v stanici Ružomberok
require_once MYTN_DIR . 'includes/hry-stanice.php'; // snooker a Ružomberský byt v stanici Ružomberok
require_once MYTN_DIR . 'includes/karci.php';
require_once MYTN_DIR . 'includes/zachrana.php'; // misie Záchranná elektráreň po prestavbe na bežné koľaje
require_once MYTN_DIR . 'includes/drezina-misie.php';
require_once MYTN_DIR . 'includes/para-misie.php';
require_once MYTN_DIR . 'includes/misie-stanic.php';
require_once MYTN_DIR . 'includes/posun-dvaja.php'; // posunové misie pre dvoch
require_once MYTN_DIR . 'includes/listok.php';
require_once MYTN_DIR . 'includes/zlatovce-silo.php'; // misie do sila a výrobne krmív v Zlatovciach
require_once MYTN_DIR . 'includes/liehovar.php'; // misie pre liehovar v Trenčíne-Zlatovciach
require_once MYTN_DIR . 'includes/puchov.php'; // misie pre závod na pneumatiky v Púchove
require_once MYTN_DIR . 'includes/vykres.php';
require_once MYTN_DIR . 'includes/turany.php'; // podnik a misie v areáli Drevina Turany
require_once MYTN_DIR . 'includes/sucany.php'; // misie z betonárskeho závodu Prefa Sučany
require_once MYTN_DIR . 'includes/kocka-misia.php'; // Prefa Sučany, Kocka číslo sedem
require_once MYTN_DIR . 'includes/varin.php'; // misie okolo vápenky Varín
require_once MYTN_DIR . 'includes/sladovna.php'; // misie zo sladovne v Trnave
require_once MYTN_DIR . 'includes/opravovne.php'; // misie Železničných opravovní vo Vrútkach
require_once MYTN_DIR . 'includes/cukrovar.php'; // misie pre cukrovar v Trenčianskej Teplej
require_once MYTN_DIR . 'includes/misie-majetok.php'; // misie areálov: len pre vlastníka, raz za deň
require_once MYTN_DIR . 'includes/psychotesty.php';
require_once MYTN_DIR . 'includes/vkostolany.php'; // misie do dvoch areálov pri stanici Veľké Kostoľany
require_once MYTN_DIR . 'includes/pezinok.php'; // misie z drevárskeho závodu Pezinok
require_once MYTN_DIR . 'includes/trnava.php'; // misie opravovne vozňov v Trnave
require_once MYTN_DIR . 'includes/tsk.php'; // misie z dielne vozňov a nákladných skladov v Trnave
require_once MYTN_DIR . 'includes/trnava-zapad.php'; // misie zo strojární a zo sklárne vlákien na západe Trnavy
require_once MYTN_DIR . 'includes/automobilka.php'; // misie z automobilky pri Trnave
require_once MYTN_DIR . 'includes/piestany.php'; // misie zo skladu dreva v Piešťanoch
require_once MYTN_DIR . 'includes/nove-mesto.php'; // misie výhybkárne a obilného sila v Novom Meste nad Váhom
require_once MYTN_DIR . 'includes/raca.php'; // misie z areálov pri stanici Bratislava-Rača
require_once MYTN_DIR . 'includes/trafo.php'; // misie zo závodu na transformátory v Bratislave-Rači
require_once MYTN_DIR . 'includes/hnojiva.php'; // misie pre sklad hnojív v Trenčianskych Bohuslaviciach
require_once MYTN_DIR . 'includes/teplaren.php'; // misie Teplárne Košice
require_once MYTN_DIR . 'includes/devinska.php'; // misie automobilky v Devínskej Novej Vsi
require_once MYTN_DIR . 'includes/dynamitka.php'; // misie z chemickej továrne v Bratislave
require_once MYTN_DIR . 'includes/teplaren-nm.php'; // misie z teplárne pri Novom Meste
require_once MYTN_DIR . 'includes/leopoldov.php'; // misie z areálov v Leopoldove a misie s väzňami pre dvoch
require_once MYTN_DIR . 'includes/policia-pokuty.php'; // pokuty, odobratie preukazu, oddelenie a námietky
require_once MYTN_DIR . 'includes/kufor.php'; // misia Kufor, ktorý nie je môj (Čierna nad Tisou)
require_once MYTN_DIR . 'includes/psychiatria.php'; // vyšetrovňa rušňovodičov v Pezinku, má len jedného majiteľa
require_once MYTN_DIR . 'includes/pokracovanie.php'; // rozohratá misia po obnovení stránky
require_once MYTN_DIR . 'includes/listky.php'; // odmena za odhalené neplatné lístky
require_once MYTN_DIR . 'includes/lod.php'; // lístok na loď po Liptovskej Mare
require_once MYTN_DIR . 'includes/auto.php'; // jazda autom a taxíkom
require_once MYTN_DIR . 'includes/vezie.php';
require_once MYTN_DIR . 'includes/chodec.php'; // kde postava skončila
require_once MYTN_DIR . 'includes/cestujuci.php'; // kontrola lístka a pokuta
require_once MYTN_DIR . 'includes/noviny.php';
require_once MYTN_DIR . 'includes/stali.php';
require_once MYTN_DIR . 'includes/navrat.php';
require_once MYTN_DIR . 'includes/zamknute.php';
require_once MYTN_DIR . 'includes/zmena.php';
require_once MYTN_DIR . 'includes/zaznam.php';
require_once MYTN_DIR . 'includes/upozornenia.php';
require_once MYTN_DIR . 'includes/vysielacka.php';
require_once MYTN_DIR . 'includes/rozhodca.php';
require_once MYTN_DIR . 'includes/trasa.php';
require_once MYTN_DIR . 'includes/rebricek.php';
require_once MYTN_DIR . 'includes/server.php';
require_once MYTN_DIR . 'includes/mapy.php';
require_once MYTN_DIR . 'includes/ucet.php';
require_once MYTN_DIR . 'includes/tester.php';
require_once MYTN_DIR . 'includes/hermes-ai.php'; // spoločný mesačný strop na AI
require_once MYTN_DIR . 'includes/hermes-stav.php';
require_once MYTN_DIR . 'includes/hermes-chat.php'; // výpravca v chate, miestnosti Stanica a Misie
require_once MYTN_DIR . 'includes/hermes-letisko.php'; // Hermes pre pilotov, miestnosti Letisko a Misie v skupine Lietadlá
require_once MYTN_DIR . 'includes/editor.php';
require_once MYTN_DIR . 'includes/editor-misie.php';
require_once MYTN_DIR . 'includes/dennik.php'; // novinky a denník zmien pre hráčov
require_once MYTN_DIR . 'includes/ucet-zmaz.php'; // zrušenie účtu zmaže všetky záznamy hráča
require_once MYTN_DIR . 'includes/ochrana.php'; // ochrana osobných údajov a cookies
require_once MYTN_DIR . 'includes/page.php';
/**
 * Hra My Planes (stránka /my-planes, hangár, záznam letov, editor počasia). Zapína a vypína ju samostatný doplnok My Planes
 * (plugins/my-planes v hedlajner-my), ktorý zavolá túto funkciu. Súbory ostávajú tu, lebo sa zostavujú a skúšajú spolu s enginom.
 */
function mytn_planes_nacitaj() {
	foreach ( array_merge( array( 'planes-ceny', 'planes', 'planes-hangar', 'planes-lety', 'planes-sutaz', 'planes-pocasie' ), is_admin() ? array( 'planes-admin' ) : array() ) as $f ) { // administrácia My Planes len v administrácii
		is_file( MYTN_DIR . "includes/$f.php" ) && require_once MYTN_DIR . "includes/$f.php";
	}
}
if ( ! get_option( 'mypl_doplnok' ) ) {
	mytn_planes_nacitaj(); // poistka: kým doplnok My Planes nikto nezapol, hra beží ako doteraz (voľbu nastaví jeho prvé zapnutie)
}
if ( is_admin() ) {
	require_once MYTN_DIR . 'includes/roadmap.php';
	require_once MYTN_DIR . 'includes/admin.php';
	require_once MYTN_DIR . 'includes/admin-tabulky.php'; // chýbajúce stĺpce v databáze, len číta
	require_once MYTN_DIR . 'includes/admin-teraz.php';
	require_once MYTN_DIR . 'includes/admin-oznamy.php';
	require_once MYTN_DIR . 'includes/admin-ochrana.php';
	require_once MYTN_DIR . 'includes/admin-statistika.php';
	require_once MYTN_DIR . 'includes/admin-navstevnost.php';
	require_once MYTN_DIR . 'includes/admin-chyby.php';
	require_once MYTN_DIR . 'includes/admin-peniaze.php';
	require_once MYTN_DIR . 'includes/admin-banka.php';
	require_once MYTN_DIR . 'includes/admin-centrala.php';
	require_once MYTN_DIR . 'includes/admin-obchod.php';
	require_once MYTN_DIR . 'includes/admin-futbal.php'; // výsledky zápasov
	require_once MYTN_DIR . 'includes/admin-vlastnictvo.php';
	require_once MYTN_DIR . 'includes/admin-vlastnictvo-kto.php'; // kto čo vlastní, história nákupov, vrátenie späť
	require_once MYTN_DIR . 'includes/admin-rusnovodici.php';
	require_once MYTN_DIR . 'includes/admin-misie-zoznam.php'; // misie podľa staníc
	require_once MYTN_DIR . 'includes/admin-misie.php';
	require_once MYTN_DIR . 'includes/admin-misie-dna.php'; // misie dňa
	require_once MYTN_DIR . 'includes/admin-kontrola.php';
	require_once MYTN_DIR . 'includes/admin-garaz.php';
	require_once MYTN_DIR . 'includes/admin-pozemky.php';
	require_once MYTN_DIR . 'includes/admin-stanice.php';
	require_once MYTN_DIR . 'includes/admin-historia.php';
	require_once MYTN_DIR . 'includes/admin-mapy.php';
	require_once MYTN_DIR . 'includes/admin-modely.php';
	require_once MYTN_DIR . 'includes/admin-akcie.php';
	require_once MYTN_DIR . 'includes/admin-ekonomika.php';
	require_once MYTN_DIR . 'includes/admin-kanon.php';
	require_once MYTN_DIR . 'includes/admin-autovlak.php';
	require_once MYTN_DIR . 'includes/admin-dennik.php';
	require_once MYTN_DIR . 'includes/admin-hermes.php';
	require_once MYTN_DIR . 'includes/admin-zvierata.php'; // zvieratá a vtáky, spoločné s My Planes
	require_once MYTN_DIR . 'includes/admin-oblaky.php'; // oblaky spoločnej mapy počasia
	require_once MYTN_DIR . 'includes/admin-ponuka.php';
}
