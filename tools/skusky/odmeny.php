<?php
/**
 * Sedí odmena v ponuke misií s odmenou zo servera? Pre pripravené misie a náhodné dvojice staníc porovná dĺžku trasy z hry (src/misie.js) a zo servera (includes/misie.php).
 * Spustenie z priečinka my-trains: node tools/skusky/odmeny.mjs | php tools/skusky/odmeny.php
 */
define( 'ABSPATH', '/' );
define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' );
function add_action() {}
require MYTN_DIR . 'includes/misie.php';
$l = json_decode( stream_get_contents( STDIN ), true );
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
