<?php
/**
 * Rušňovodiči s trestnými bodmi na skutočnom kóde servera: žiadosť, priepustka, výnimka, body, zákaz online s varovaním, nehoda pri posune, pokuta a odmena.
 * Spustenie z priečinka my-trains: php tools/skusky/rusnovodici.php (treba pdo_sqlite)
 */
function mytn_server_ohlas() {}
class WP_REST_Response { public $data; function __construct( $d = null ) { $this->data = $d; } }
require __DIR__ . '/server-zaklad.php';
class Dopyt extends WP_REST_Request { public $r; function __construct( $r, $b ) { parent::__construct( $b ); $this->r = $r; } function get_route() { return $this->r; } function set_body( $b ) { $this->b = $b; } }
$teraz = fn() => (int) round( microtime( true ) * 1000 );
const DEN = 86400000;
function novy( $eur = 100000, $xp = 5000 ) {
	global $wpdb, $META, $OPT, $teraz;
	unset( $META[1], $OPT['mytn_rv_nast'] );
	foreach ( array( 'profil', 'misie', 'hraci', 'havarie', 'zasahy_rv' ) as $t ) { $wpdb->query( "DELETE FROM wp_mytn_$t" ); }
	$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => 1, 'xp' => $xp, 'peniaze' => $eur, 'km' => 50, 'misie' => 0, 'druhy' => '{}' ) );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $teraz(), 'data' => json_encode( array( 'x' => 19.3, 'y' => 49.08, 'v' => 0 ) ) ) );
}
/** ako keby prešiel čas: posunie všetky uložené časy hráča dozadu */
function prejde( $ms ) {
	global $META, $wpdb;
	$s = json_decode( $META[1]['mytn_tresty'] ?? '{}', true );
	foreach ( array( 't', 's', 'nt' ) as $k ) { if ( ! empty( $s[ $k ] ) ) { $s[ $k ] -= $ms; } }
	$META[1]['mytn_tresty'] = json_encode( $s );
	$d = mytn_rv( 1 );
	$d['st'] = array_map( fn( $t ) => $t - $ms, $d['st'] );
	foreach ( array( 'ban', 'pp', 'vy' ) as $k ) { foreach ( array( 'od', 'do' ) as $q ) { if ( ! empty( $d[ $k ][ $q ] ) ) { $d[ $k ][ $q ] -= $ms; } } }
	mytn_rv_uloz( 1, $d );
	$wpdb->query( "UPDATE wp_mytn_zasahy_rv SET cas = cas - $ms" );
	$wpdb->query( "UPDATE wp_mytn_misie SET start = start - $ms" );
}
$hra    = fn( $b ) => mytn_rv_rest( new WP_REST_Request( $b ) );
$zasah  = fn( $co, $in = array() ) => mytn_rv_zasah( 1, 7, $co, $in, $teraz() );
$tr     = fn() => mytn_profil( 1 )['tresty'];
$ma     = fn( $k ) => isset( $tr()[ $k ] );
$posled = fn() => mytn_rv_historia( 1, 1 )[0];
$chyba  = fn( $x ) => is_wp_error( $x ) ? $x->get_error_message() : 'bez chyby';
/** pozastaví preukaz dvomi nehodami */
$stop = function () use ( $teraz ) { mytn_potrestaj( 1, 'clovek', false, false, $teraz() ); prejde( 61000 ); $r = mytn_potrestaj( 1, 'clovek', false, false, $teraz() ); prejde( 61000 ); return $r; };
/** ďalšie pozastavenie: po predošlom ostalo 6 bodov, stačí jedna nehoda */
$znova = function () use ( $teraz ) { prejde( DEN + 1000 ); return mytn_potrestaj( 1, 'clovek', false, false, $teraz() ); };
$st   = mytn_stanice_siet();
$zac  = array_key_first( array_filter( $st, fn( $s ) => 'Ružomberok' === $s[0] ) );
$ciel = array_key_first( array_filter( $st, fn( $s ) => 'Vrútky' === $s[0] ) );
$rusen = fn() => mytn_misia_rest( new WP_REST_Request( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'rusen', 'zac' => $zac, 'ciel' => $ciel ) ) );
$text = 'Zaspal som na „návestidle“ "Stoj", \ už sa to nestane.';

// žiadosť
novy();
over( 'bez trestu nie je o čo žiadať', 'Preukaz máš platný, nie je o čo žiadať.', $chyba( $hra( array( 'akcia' => 'ziadost', 'text' => $text ) ) ) );
$stop();
over( 'preukaz je pozastavený', array( 12, true, true ), array( $tr()['b'], $tr()['s'] > 0, is_wp_error( $rusen() ) ) );
over( 'krátky dôvod', 'Napíš aspoň jednou vetou, prečo žiadaš.', $chyba( $hra( array( 'akcia' => 'ziadost', 'text' => 'prosím' ) ) ) );
$r = $hra( array( 'akcia' => 'ziadost', 'text' => $text ) );
over( 'žiadosť čaká a text ostal celý', array( 'caka', $text, 1 ), array( $r['ziadost']['stav'], $r['ziadost']['text'], $r['profil']['tresty']['zi'] ) );
over( 'druhá žiadosť naraz nejde', true, str_contains( $chyba( $hra( array( 'akcia' => 'ziadost', 'text' => $text ) ) ), 'už máš podanú' ) );
over( 'zamietnutie bez odpovede nejde', true, is_wp_error( $zasah( 'zamietni' ) ) );
$zasah( 'zamietni', array( 'text' => 'Skús to zajtra.' ) );
$r = $hra( array( 'akcia' => 'stav' ) );
over( 'zamietnutá s odpoveďou a správou', array( 'nie', 'Skús to zajtra.', 1, 'spravca' ), array( $r['ziadost']['stav'], $r['ziadost']['odp'], $r['profil']['tresty']['sp'], $r['spravy'][0]['kto'] ) );
over( 'cudzie prečítanie staršej správy počítadlo nenuluje', true, ( fn( $q ) => 1 === $q['profil']['tresty']['sp'] )( $hra( array( 'akcia' => 'videl', 'id' => $r['spravy'][0]['id'] - 1 ) ) ) );
over( 'prečítané', false, isset( $hra( array( 'akcia' => 'videl', 'id' => $r['spravy'][0]['id'] ) )['profil']['tresty']['sp'] ) );
$hra( array( 'akcia' => 'ziadost', 'text' => $text ) );
$zasah( 'schval', array( 'text' => 'Dávaj pozor.' ) );
over( 'schválená: 6 bodov a preukaz späť', array( 6, 0, false ), array( $tr()['b'], $tr()['s'], is_wp_error( $rusen() ) ) );
over( 'druhé schválenie nejde', true, is_wp_error( $zasah( 'schval' ) ) );
over( 'zapísané, kto to urobil', array( 7, 'schval', 'Dávaj pozor.' ), array( (int) $posled()->kto, $posled()->co, $posled()->dovod ) );
over( 'schválené pozastavenie sa neráta do zákazu', 0, count( mytn_rv( 1 )['st'] ) );

// priepustka
novy(); $stop();
$zasah( 'priepustka', array( 'n' => 2, 'jed' => 'jazdy' ) );
over( 'priepustka na 2 jazdy', array( 0, 2 ), array( $tr()['s'], $tr()['pp']['n'] ) );
$a = $rusen(); $wpdb->query( "UPDATE wp_mytn_misie SET stav = 'hotova'" );
over( 'po prvej jazde ostáva 1', array( false, 1 ), array( is_wp_error( $a ), $tr()['pp']['n'] ) );
$rusen(); $wpdb->query( "UPDATE wp_mytn_misie SET stav = 'hotova'" );
over( 'po druhej jazde preukaz znova stojí', array( false, true, true ), array( $ma( 'pp' ), $tr()['s'] > 0, is_wp_error( $rusen() ) ) );
$zasah( 'priepustka', array( 'n' => 5, 'jed' => 'hodiny' ) );
$pred = $ma( 'pp' ); prejde( 5 * 3600000 + 1000 );
over( 'priepustka na 5 hodín', array( true, false, true ), array( $pred, $ma( 'pp' ), $tr()['s'] > 0 ) );
$zasah( 'priepustka', array( 'n' => 5, 'jed' => 'hodiny' ) );
mytn_potrestaj( 1, 'auto', false, false, $teraz() );
over( 'nehoda priepustku zruší', array( false, true ), array( $ma( 'pp' ), $tr()['s'] > 0 ) );

// výnimka
novy(); $zasah( 'vynimka', array( 'n' => 0 ) ); $r = $stop();
over( 's výnimkou sa preukaz nepozastaví, body áno', array( 12, 0, 0, 0 ), array( $tr()['b'], $tr()['s'], $r['tb']['s'], count( mytn_rv( 1 )['st'] ) ) );
$zasah( 'vynkoniec' );
over( 'po zrušení výnimky 12 bodov bez pozastavenia', array( 12, 0 ), array( $tr()['b'], $tr()['s'] ) );

// body, pokuta, odmena
novy( 5000 );
$zasah( 'body', array( 'n' => 4 ) ); $a = $tr()['b']; $zasah( 'body', array( 'n' => -3 ) );
over( 'pridať 4 a ubrať 3 body', array( 4, 1 ), array( $a, $tr()['b'] ) );
over( 'pod nulu nejdú', true, 0 === ( fn() => array( $zasah( 'body', array( 'n' => -9 ) ), $tr()['b'] )[1] )() && is_wp_error( $zasah( 'body', array( 'n' => -1 ) ) ) );
$zasah( 'body', array( 'n' => 12 ) );
over( 'správca bodmi preukaz pozastaví', true, $tr()['s'] > 0 );
$zasah( 'body', array( 'n' => -10 ) ); prejde( DEN + 1000 );
over( 'po pozastavení ostanú ubraté body, nie 6', 2, $tr()['b'] );
over( 'pokuta aj odmena chcú dôvod', array( true, true ), array( is_wp_error( $zasah( 'pokuta', array( 'n' => 5 ) ) ), is_wp_error( $zasah( 'odmena', array( 'n' => 5 ) ) ) ) );
over( 'záporná odmena nejde', true, is_wp_error( $zasah( 'odmena', array( 'n' => -5, 'text' => 'x' ) ) ) );
$zasah( 'odmena', array( 'n' => 2500, 'text' => 'Mesiac bez nehody' ) ); $a = mytn_profil( 1 )['peniaze'];
$zasah( 'pokuta', array( 'n' => 999999, 'text' => 'Nedovolená jazda' ) );
over( 'odmena a pokuta, najviac čo má', array( 7500, 0, 'Pokuta od správcu 7 500 €.' ), array( $a, mytn_profil( 1 )['peniaze'], $posled()->text ) );
over( 'pokuta sa ráta na karte', 7500, (int) mytn_tresty_stav( 1 )['e'] );

// varovanie a zákaz od hry
novy(); $co = array();
for ( $i = 0; $i < 4; $i++ ) { $wpdb->query( 'DELETE FROM wp_mytn_zasahy_rv' ); $i ? $znova() : $stop(); $z = mytn_rv_zakaz( 1 ); $co[] = array( (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_zasahy_rv WHERE co = 'varovanie'" ), $z ? (int) round( ( $z['do'] - $teraz() ) / DEN ) : 0 ); }
over( 'nič, varovanie, zákaz 7 dní, potom 30 dní', array( array( 0, 0 ), array( 1, 0 ), array( 0, 7 ), array( 0, 30 ) ), $co );
novy(); $stop(); prejde( 31 * DEN ); $stop(); $znova();
over( 'pozastavenie spred 31 dní sa neráta', null, mytn_rv_zakaz( 1 ) );
novy(); $OPT['mytn_rv_nast'] = array( 'zap' => 0 ); for ( $i = 0; $i < 4; $i++ ) { $i ? $znova() : $stop(); }
over( 'vypnuté zákazy', null, mytn_rv_zakaz( 1 ) );

// zákaz od správcu
novy();
$do = ( new DateTimeImmutable( '+3 days', new DateTimeZone( 'Europe/Bratislava' ) ) )->format( 'Y-m-d\TH:i' );
over( 'zákaz bez dôvodu alebo do minulosti nejde', array( true, true ), array( is_wp_error( $zasah( 'zakaz', array( 'do' => $do ) ) ), is_wp_error( $zasah( 'zakaz', array( 'do' => '2020-01-01T10:00', 'text' => 'Dôvod' ) ) ) ) );
$rusen(); $zasah( 'zakaz', array( 'do' => $do, 'text' => 'Schválne zrážky' ) );
over( 'rozbehnutá misia skončí, hráč zmizne z mapy', array( 'zrusena', 0 ), array( $wpdb->get_var( 'SELECT stav FROM wp_mytn_misie' ), (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_hraci' ) ) );
over( 'koniec zákazu sedí na minútu', $do, ( new DateTimeImmutable( '@' . intdiv( $tr()['zk']['do'], 1000 ) ) )->setTimezone( new DateTimeZone( 'Europe/Bratislava' ) )->format( 'Y-m-d\TH:i' ) );
$brana = fn( $b, $c = 'misia' ) => mytn_rv_brana( null, null, new Dopyt( '/my-trains/v1/' . $c, $b ) );
over( 'server nedá misiu, posun, preteky ani zmenu', array( true, true, true, true, true ), array_map( fn( $a ) => is_wp_error( $brana( array( 'akcia' => $a ) ) ), array( 'prijat', 'posunzac', 'pretekystart', 'zmenaprijat', 'niecovymyslene' ) ) );
over( 'zrážku a zrušenie dokončí', array( null, null ), array( $brana( array( 'akcia' => 'zrazka' ) ), $brana( array( 'akcia' => 'zrusit' ) ) ) );
$q = new Dopyt( '/my-trains/v1/sync', array( 'rezim' => 'dispecer', 'ja' => array( 'x' => 1 ), 'poslat' => array( 1 ), 'od' => 5 ) ); mytn_rv_brana( null, null, $q );
over( 'synchronizácia len ako mapa', array( 'od' => 5, 'rezim' => 'mapa' ), ( function ( $a ) { ksort( $a ); return $a; } )( json_decode( $q->get_body(), true ) ) );
$o = mytn_rv_k_odpovedi( new WP_REST_Response( array( 'hraci' => array() ) ), null, $q );
over( 'odpoveď nesie správy a zákaz', array( 1, true ), array( $o->data['rv']['sp'], $o->data['rv']['zk'] > $teraz() ) );
$hra( array( 'akcia' => 'ziadost', 'text' => $text ) ); $zasah( 'schval' );
over( 'žiadosť o zrušenie zákazu schválená', array( null, null ), array( mytn_rv_zakaz( 1 ), $brana( array( 'akcia' => 'prijat' ) ) ) );
$zasah( 'zakaz', array( 'do' => $do, 'text' => 'Znova' ) ); prejde( 3 * DEN + 60000 );
over( 'zákaz po čase vyprší sám', null, mytn_rv_zakaz( 1 ) );

// nehoda pri posune
novy();
$posun = function () use ( $wpdb, $teraz ) { $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'druh' => 'posun', 'zac' => 1, 'ciel' => 1, 'km' => 0, 'stav' => 'ide', 'start' => $teraz() - 60000 ) ); return $wpdb->insert_id; };
$id = $posun();
over( 'mäkký náraz sa netrestá', array( 'vinny' => false ), $hra( array( 'akcia' => 'posunnehoda', 'id' => $id, 'kmh' => 14 ) ) );
$r = $hra( array( 'akcia' => 'posunnehoda', 'id' => $id, 'kmh' => 22 ) );
over( 'tvrdý náraz', array( true, 3000, 200, 3, 97000, 4800, 'havaria' ), array( $r['vinny'], $r['peniaze'], $r['xp'], $r['tb']['b'], $r['profil']['peniaze'], $r['profil']['xp'], $wpdb->get_var( 'SELECT stav FROM wp_mytn_misie' ) ) );
over( 'to isté hlásenie druhýkrát nič nestrhne', array( true, 97000 ), array( is_wp_error( $hra( array( 'akcia' => 'posunnehoda', 'id' => $id, 'kmh' => 22 ) ) ), mytn_profil( 1 )['peniaze'] ) );
for ( $i = 0; $i < 3; $i++ ) { prejde( 61000 ); $r = $hra( array( 'akcia' => 'posunnehoda', 'id' => $posun(), 'kmh' => 22 ) ); }
over( 'štyri nehody pri posune pozastavia preukaz', array( 12, true, true ), array( $tr()['b'], $tr()['s'] > 0, is_wp_error( mytn_posun_zac( 1, array( 'stanica' => $zac ), $teraz() ) ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
