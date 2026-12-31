<?php
/** Jedna požiadavka na /vycvik pre skúšku v prehliadači (tools/skusky/vycvik.mjs): php vycvik-rest.php súbor-so-stavom < telo. Stav hráča je v súbore, cvičné jazdy sú už splnené. */
function mytn_server_ohlas() {}
defined( 'DB_NAME' ) || define( 'DB_NAME', 'skuska' );
ob_start();
require __DIR__ . '/server-zaklad.php';
$META = json_decode( (string) @file_get_contents( $argv[1] ), true ) ?: array();
foreach ( array( 80, 85, 90 ) as $b ) {
	$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'druh' => 'osobak', 'zac' => 1, 'ciel' => 2, 'km' => 30, 'stav' => 'hotova', 'hod' => $b, 'data' => '', 'gvd' => 0 ) );
}
$OPT['mytn_vycvik_nast']['kolok'] = 66;

$b = json_decode( file_get_contents( 'php://stdin' ), true );
if ( in_array( $b['akcia'] ?? '', array( 'kolok', 'uplatok' ), true ) ) { mytn_pripis( 1, 0, 350000, 0, false, 'vypravca', false ); }
if ( 'skuska-hodnot' === $b['akcia'] ) { // skúšobná jazda sa v skúške neodjazdí, vyhodnotí sa jej výsledok
	$r = mytn_vycvik_po( 1, (object) array( 'zac' => array_search( MYTN_VY_MIESTO, array_column( mytn_stanice_siet(), 0 ), true ), 'druh' => 'osobak', 'km' => 24, 'start' => mytn_vycvik_teraz() + 1 ), array( 'b' => 92, 'c' => array( 'presnost' => 8 ) ), 5, array( 'ob' => 'narocna' ) );
} elseif ( 'skuska-nehoda' === $b['akcia'] ) { // zavinená nehoda s pozitívnou dychovou skúškou
	mytn_pripis( 1, 0, 350000, 0, false, 'vypravca', false );
	$r = mytn_potrestaj( 1, 'auto', false, false, (int) round( microtime( true ) * 1000 ), 0, mytn_dych_vyhodnot( array( 's' => 170, 'str' => 12, 'skok' => 5, 'stoj' => 0, 'nad' => 31, 'ryc' => 0, 'tru' => 0 ) )[1] ) + array( 'profil' => mytn_profil( 1 ) );
} else {
	if ( 'cvicenie' === $b['akcia'] && ! empty( $b['n'] ) ) { $s0 = mytn_vycvik( 1, $b['kurz'] ?? 'r' ); $s0['tz'][1] = ( $s0['tz'][1] ?? 0 ) - 240000; mytn_vycvik_uloz( 1, $s0 ); } // robot jazdí rýchlejšie než skutočný čas
	$r = mytn_vycvik_rest( new WP_REST_Request( $b ) );
}
file_put_contents( $argv[1], json_encode( $META ) );
$x = ob_get_clean();
echo json_encode( is_wp_error( $r ) ? array( 'chyba' => $r->get_error_message() ) : array( 'r' => $r, 'kluc' => $q = mytn_vycvik( 1, $b['kurz'] ?? 'r' )['q'] ?? null, 'dobre' => $q ? array_map( fn( $c ) => 2 === $c[2] ? ( mytn_pult_dobre( $c[1] )[0][0] ?? array( 'cakaj' ) ) : null, $q['q'] ) : null, 'x' => $x ) );
