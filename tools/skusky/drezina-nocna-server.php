<?php
/** Server nočnej misie pre dvoch pre skúšku drezina-nocna-dvaja.mjs: číta riadky { uid, b } a odpovedá kódom z includes/drezina-misie.php a spolocne.php. */
$JA = 1;
function get_current_user_id() { return $GLOBALS['JA']; }
function wp_cache_delete( $k, $g = '' ) { return true; }
ob_start();
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX IF NOT EXISTS poh_raz ON wp_mytn_pohyby (raz)' );
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_mytn_spravy (id INTEGER PRIMARY KEY, od INT, komu INT, typ TEXT, text TEXT, ciel INT, cas INT)' );
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_mytn_hraci (user_id INTEGER PRIMARY KEY, data TEXT, cas INT, rezim TEXT)' );
foreach ( array( 1, 2 ) as $u ) { mytn_pripis( $u, 0, 1, 0, false, 'spolu', false ); }
$d = array( 'vodic' => 1, 'rola' => 'pomocnik', 'od' => (int) round( microtime( true ) * 1000 ), 'cis' => 5, 'st' => array(), 'voz' => 0 );
$par = function () use ( $d ) {
	$d['od'] = (int) round( microtime( true ) * 1000 );
	mytn_spol_uloz( 1, array( 's' => 2 ) + $d );
	mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
};
if ( 'po' !== getenv( 'SPOSOB' ) ) {
	$par();
}
ob_end_clean();
while ( $r = fgets( STDIN ) ) {
	$q   = json_decode( $r, true );
	$JA  = (int) $q['uid'];
	$now = (int) round( microtime( true ) * 1000 );
	$a   = $q['b']['akcia'] ?? '';
	if ( 'stav' === $a ) {
		$o = array( 'spol' => mytn_spol_stav( $JA, $now ), 'eur' => (int) mytn_profil( $JA )['peniaze'] );
	} elseif ( 'dvojica' === $a ) { // druhý prijal pozvánku
		$par(); $o = array( 'ok' => 1 );
	} elseif ( 'pumpar' === $a ) {
		mytn_spol_nastav( 1, $now, 'pumpar' ); update_user_meta( 2, 'mytn_vezie', wp_json_encode( array( 'k' => 'h1', 'cas' => $now + 60000 ) ) ); $o = array( 'ok' => 1 );
	} elseif ( 'skor' === $a ) { // misia sa akoby začala skôr, aby skúška nemusela čakať
		$m = get_user_meta( 1, 'mytn_drez', true ); $m['z'] -= 200000; update_user_meta( 1, 'mytn_drez', $m ); $o = array( 'ok' => 1 );
	} elseif ( str_starts_with( $a, 'drez' ) ) {
		ob_start(); $o = mytn_drez_rest( $JA, $q['b'], $now ); ob_end_clean();
	} else {
		$o = array( 'ok' => true );
	}
	echo json_encode( is_wp_error( $o ) ? array( 'chyba' => $o->get_error_message() ) : $o, JSON_UNESCAPED_UNICODE ), "\n";
}
