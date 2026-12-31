<?php
// Misie Záchranná elektráreň na serveri: odomknutie kúpou prestavby, poradie, úlohy, celá odmena obom a zápis obom. php tools/skusky/zachrana.php, sekunda.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
$MA = array();
require __DIR__ . '/server-zaklad.php';
if ( ! function_exists( 'mytn_ma_prestavbu' ) ) { function mytn_ma_prestavbu( $u ) { return ! empty( $GLOBALS['MA'][ $u ] ); } $kup = function ( $u ) { $GLOBALS['MA'][ $u ] = 1; }; }
else { $kup = require __DIR__ . '/zachrana-kup.php'; }
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-zachrana.json' ), true );
$H = mytn_misie_clean( $z );
update_option( 'mytn_misie_moje', $H );
over( 'štyri misie a ich úlohy prešli celé', array( 4, count( $z['bocne'] ), array_column( $z['hlavne'], 't' ), array_column( $z['bocne'], 't' ), array_column( $z['bocne'], 'stan' ) ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_column( $H['hlavne'], 't' ), array_column( $H['bocne'], 't' ), array_column( $H['bocne'], 'stan' ) ) );
over( 'stanice existujú', true, ! array_filter( $z['hlavne'], fn( $m ) => mytn_stanica_index( $m['zac'] ) < 0 || mytn_stanica_index( $m['ciel'] ) < 0 ) );
foreach ( MYTN_ZACHRANA as $id ) { foreach ( array( 0, 1, 2 ) as $va ) { over( "$id/$va tri úlohy aj v ľahkej", 3, count( mytn_misia_kroky( array( 'vl' => $id, 'va' => $va, 'ob' => 'lahka' ) ) ) ); } }
$ms  = fn() => (int) round( microtime( true ) * 1000 );
$pon = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( preg_grep( '/^hzach/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ) : 0;
$zoz = function ( $u, $id ) { $GLOBALS['UID'] = $u; return array_column( mytn_misie_stanic_cfg( $u ), null, 'id' )[ $id ]; };
over( 'bez prestavby nič', array(), $pon( 1 ) );
$q = $zoz( 1, 'hzach1' ); over( 'zamknutá povie prečo', array( false, 'specialna', true ), array( $q['ok'], $q['typ'], str_contains( $q['pod'], 'prestavby' ) ) );
$kup( 1 );
over( 'prestavba otvorí prvú', array( 'hzach1' ), $pon( 1 ) );
over( 'inému hráčovi nie', array(), $pon( 2 ) );
over( 'je to mimoriadny vlak', 1, array_column( ( $GLOBALS['UID'] = 1 ) ? mytn_misie_cfg()['hlavne'] : array(), 'mim', 'id' )['hzach1'] ?? 0 );
$prijmi = function ( $id ) use ( $z, $ms ) { $GLOBALS['UID'] = 1; $m = $z['hlavne'][ $id ]; return rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'plan' => $ms() + 9e6, 'vlastna' => $id, 'vl' => $id ) ); };
$r = $prijmi( 'hzach2' ); over( 'druhá pred prvou nejde', true, is_wp_error( $r ) && str_contains( $r->get_error_message(), 'predchádzajúcu' ) );
foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => 'domino', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0 ) ); }
$stan = mytn_stanice_siet();
foreach ( MYTN_ZACHRANA as $j => $id ) {
	$c = mytn_stanica_index( $z['hlavne'][ $id ]['ciel'] );
	$wpdb->query( 'DELETE FROM wp_mytn_hraci' );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $stan[ $c ][1] / 1e7, 'y' => $stan[ $c ][2] / 1e7, 'v' => 0, 'stoji' => $c ) ) ) );
	$p = $prijmi( $id );
	if ( is_wp_error( $p ) ) { over( "$id prijatá", '', $p->get_error_message() ); break; }
	foreach ( array( 0, 1, 2 ) as $i ) { mytn_karci_rest( 1, array( 'akcia' => 'karstoj', 'i' => $i ), $ms() ); $r = mytn_karci_rest( 2, array( 'i' => $i ), $ms() ); }
	over( "$id Domino urobil všetky tri úlohy", 7, is_wp_error( $r ) ? $r->get_error_message() : $r['spol']['kar'] );
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $ms() - 7200000 ) . " WHERE stav = 'ide'" );
	$pred = (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 2' );
	$r = rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array() ) );
	over( "$id dokončená a zapísaná obom", array( $j + 1, 4, $j + 1 ), is_wp_error( $r ) ? $r->get_error_message() : array( $r['zachrana']['n'], $r['zachrana']['z'], count( mytn_zachrana_splnene( 2 ) ) ) );
	$ma = (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 2' ) - $pred;
	over( "$id Domino má celú odmenu, vodič bez príplatku", array( true, 0 ), array( $ma >= $z['hlavne'][ $id ]['eur'], $r['spol']['eur'] ) );
	if ( $j < 3 ) { over( "po $id je v ponuke ďalšia", true, in_array( MYTN_ZACHRANA[ $j + 1 ], array_column( $r['hlavne'], 'id' ), true ) ); }
}
over( 'Domino bez prestavby misiu sám nespustí', array(), $pon( 2 ) );
over( 'Karčiho misie delia odmenu ako doteraz', 1000, ( function () use ( $ms ) { foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => 'domino', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => 7, 'karn' => 3 ) ); } return mytn_spol_odmena( 1, 2000, 100, 3, $ms(), 'hkarci1' )['jeho']; } )() );
over( 'reštart stojí najviac polovicu odmeny', true, mytn_res_cena( 'hzach1' ) > 0 && mytn_res_cena( 'hzach1' ) <= 2000 );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
