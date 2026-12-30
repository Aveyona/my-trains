<?php
/**
 * Sedí odmena v ponuke misií s odmenou zo servera? Pre pripravené misie a náhodné dvojice staníc porovná dĺžku trasy z hry (src/misie.js) a zo servera (includes/misie.php).
 * Spustenie z priečinka my-trains: php tools/skusky/odmeny.php (trasy z hry si vypýta od odmeny.mjs sama, dajú sa poslať aj na vstup)
 */
define( 'ABSPATH', '/' );
define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' );
function add_action() {}
require MYTN_DIR . 'includes/misie.php';
$l = json_decode( stream_isatty( STDIN ) ? '' : (string) stream_get_contents( STDIN ), true ) ?: json_decode( (string) shell_exec( 'node ' . escapeshellarg( __DIR__ . '/odmeny.mjs' ) ), true );
if ( ! is_array( $l ) ) {
	echo "Trasy z hry sa nenačítali, skús: node tools/skusky/odmeny.mjs\n";
	exit( 1 );
}
$t = microtime( true );
$zle = 0;
foreach ( $l as $q ) {
	$km = mytn_trasa_km( $q[0], $q[1] );
	$e  = array( 80 + $km * MYTN_MISIE[ $q[2] ][0], 40 + $km * MYTN_MISIE[ $q[2] ][1] );
	if ( $e !== array( $q[3], $q[4] ) ) {
		$zle++;
		echo implode( ' ', $q ), ' server ', implode( ' ', $e ), "\n";
	}
}
printf( "Porovnaných %d trás, nesedí %d, jedna trvá serveru %.1f ms\n", count( $l ), $zle, ( microtime( true ) - $t ) * 1000 / max( 1, count( $l ) ) );
exit( $zle || ! $l ? 1 : 0 );
