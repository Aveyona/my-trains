<?php
/**
 * Serverová časť celej jazdy pre skutocne.mjs: na vstupe dostane JSON { volania: [{ t, x, y, v, neskoro, in }] } (t = herný čas v ms, x a y = poloha vlaku, neskoro = ms po pláne),
 * zopakuje ich od začiatku na skutočnom kóde servera s posunutým časom a vypíše odpoveď na posledné volanie.
 */
ob_start();
if ( ! function_exists( 'add_filter' ) ) {
	$FIL = array(); // misie, ktoré sa pridávajú cez filter, napr. farmy
	function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
	function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
}
require __DIR__ . '/server-zaklad.php';
if ( function_exists( 'mytn_far_rest' ) ) { // hráč má farmu, aby sa dali skúsiť jej misie
	foreach ( $INIT[20] ?? array() as $f ) { if ( str_contains( ( new ReflectionFunction( $f ) )->getFileName(), 'farmy.php' ) ) { $f(); } }
	$wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES (1, '{}')" );
	$F = mytn_far_misia( $argv[1] ?? '' ); // misia skúšky: farma je kúpená a predchádzajúce misie splnené
	foreach ( defined( 'MYTN_FARMY' ) ? MYTN_FARMY : array() as $f => $x ) { $wpdb->insert( 'wp_mytn_farmy', array( 'user_id' => 1, 'farma' => $f, 'plat' => 1, 'cas' => 1, 'hotove' => $F && $F[0] === $f ? ( 1 << $F[1] ) - 1 : 0, 'zach' => 0, 'zar' => 0, 'prijem' => '' ) ); }
}
foreach ( $INIT[10] as $f ) { if ( 'misie-editor.php' === basename( ( new ReflectionFunction( $f ) )->getFileName() ) ) { $f(); } } // pridá pripravené sady misií
foreach ( $INIT[20] ?? array() as $f ) { if ( str_contains( ( new ReflectionFunction( $f ) )->getFileName(), 'zlato.php' ) ) { $f(); } } // misie so zlatom
if ( defined( 'MYTN_PANCIER' ) && in_array( $argv[1] ?? '', MYTN_PANCIER, true ) ) { // misie zo Zvolena: podiel v stanici, pri šiestej päť splnených, pri piatej vozmajster, ktorý už niečo opravil
	$wpdb->query( 'INSERT INTO ' . mytn_pod_tab() . " (st, c, user_id, plat) VALUES ('" . MYTN_PANCIER_ST . "', 1, 1, 1)" );
	if ( 'hzvo6' === $argv[1] ) { update_user_meta( 1, 'mytn_pancier', array_slice( MYTN_PANCIER, 0, 5 ) ); }
	if ( MYTN_PANCIER_DVAJA === $argv[1] ) { foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => 'vozmajster', 'od' => (int) round( microtime( true ) * 1000 ), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => 7, 'karn' => 3 ) ); } }
}
if ( defined( 'MYTN_VOJNA' ) && in_array( $argv[1] ?? '', MYTN_VOJNA, true ) ) { // vojenské misie: pancierový vlak, bunker, strelec, ktorý už niečo trafil, pri šiestej päť splnených
	$wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 1, 'rusen' => 1, 'typ' => MYTN_PANCIER_RUSEN, 'cena' => 0, 'cas' => 1, 'data' => '{}' ) );
	$wpdb->query( 'DELETE FROM ' . mytn_poz_tab() );
	$wpdb->insert( mytn_poz_tab(), array( 'poz' => 'TT1', 'user_id' => 1, 'druh' => 'depo', 'data' => '[{"i":1,"t":"bunker"}]' ) );
	if ( 'hbun6' === $argv[1] ) { update_user_meta( 1, 'mytn_vojna', array_slice( MYTN_VOJNA, 0, 5 ) ); }
	foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => 'strelec', 'od' => (int) round( microtime( true ) * 1000 ), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => 7, 'karn' => 3 ) ); }
}
if ( defined( 'MYTN_CADCA' ) && in_array( $argv[1] ?? '', MYTN_CADCA, true ) ) { // misie z Čadce: podiel v stanici, pri piatej štyri splnené, pri štvrtej vozmajster
	$wpdb->query( 'INSERT INTO ' . mytn_pod_tab() . " (st, c, user_id, plat) VALUES ('" . MYTN_CADCA_ST . "', 1, 1, 1)" );
	if ( 'hcad5' === $argv[1] ) { update_user_meta( 1, 'mytn_cadca', array_slice( MYTN_CADCA, 0, 4 ) ); }
	if ( MYTN_CADCA_DVAJA === $argv[1] ) { foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => 'vozmajster', 'od' => (int) round( microtime( true ) * 1000 ), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => 7, 'karn' => 3 ) ); } }
}
$q = json_decode( stream_get_contents( STDIN ), true );
$i = fn( $n ) => (int) array_key_first( array_filter( $st, fn( $s ) => $n === $s[0] ) );
foreach ( array( 'Čierny Balog', 'Liptovský Mikuláš', MYTN_POD_ZLATO, MYTN_PANCIER_ST, MYTN_HANDLOVA_ST ) as $x ) { // podiely, ktoré odomykajú misie staníc
	$wpdb->insert( mytn_pod_tab(), array( 'st' => $x, 'c' => 1, 'user_id' => 1, 'cas' => 1, 'plat' => 0 ) );
	$wpdb->insert( 'wp_mytn_pod_vstupy', array( 'st' => $x, 'user_id' => 1, 'cas' => 1 ) );
}
$r = null;
$id = 0;
$pred = 0;
foreach ( $q['volania'] as $w ) {
	$now = (int) round( microtime( true ) * 1000 );
	$in  = $w['in'];
	$el  = $pred ? (int) round( ( $w['t'] - $pred ) / 1000 ) : 0;
	$pred = $w['t'];
	$s = json_decode( (string) get_user_meta( 1, 'mytn_udalost', true ), true );
	if ( is_array( $s ) ) { // čas medzi volaniami ubehol v hre, nie na serveri
		$s['t'] -= $s['t'] ? $el : 0;
		$s['odm'] -= $s['odm'] ? $el : 0;
		update_user_meta( 1, 'mytn_udalost', wp_json_encode( $s ) );
	}
	$wpdb->query( 'DELETE FROM wp_mytn_hraci' );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $now, 'data' => json_encode( array( 'x' => $w['x'], 'y' => $w['y'], 'v' => $w['v'] ) ) ) );
	foreach ( array( 'zac', 'ciel', 'st' ) as $k ) { if ( isset( $in[ $k ] ) && is_string( $in[ $k ] ) ) { $in[ $k ] = '' === $in[ $k ] ? -1 : $i( $in[ $k ] ); } }
	if ( 'prijat' === $in['akcia'] ) { $in['plan'] = $now + 9e6; }
	if ( 'hotovo' === $in['akcia'] ) {
		$in['id'] = $id;
		$wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $now - 7200000 ) . ', plan = ' . ( $now - (int) $w['neskoro'] ) . ' WHERE id = ' . $id );
	}
	$r = rest( $in );
	if ( 'prijat' === $in['akcia'] && ! is_wp_error( $r ) ) { $id = $r['id']; }
}
$vypis = trim( ob_get_clean() );
echo wp_json_encode( is_wp_error( $r ) ? array( 'chyba' => $r->get_error_message(), 'vypis' => $vypis ) : $r );
