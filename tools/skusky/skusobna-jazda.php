<?php
/**
 * Serverová časť skúšobnej jazdy pre skusobna-jazda.mjs: na vstupe dostane JSON { zac, ciel, neskoro, in } (mená staníc, ms po pláne, požiadavka hotovo z hry),
 * prihlási hráča na skúšobnú jazdu, dokončí misiu na skutočnom kóde servera a vypíše odpoveď a stav výcviku.
 */
ob_start();
require __DIR__ . '/server-zaklad.php';
$q  = json_decode( stream_get_contents( STDIN ), true );
$i  = fn( $n ) => array_key_first( array_filter( $st, fn( $s ) => $n === $s[0] ) );
$z  = $i( $q['zac'] );
$c  = $i( $q['ciel'] );
$K  = mytn_vycvik_ucivo();
$s  = mytn_vycvik( 1 );
$s['j'] = 1; // prihlásený; učivo, testy a cvičné jazdy skúša vycvik-cesta.php
mytn_vycvik_uloz( 1, $s );
$now = (int) round( microtime( true ) * 1000 );
$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $now, 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0 ) ) ) );
$p = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'plan' => $now + 9e6, 'obt' => 'narocna' ) );
if ( ! is_wp_error( $p ) ) {
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $now - 7200000 ) . ', plan = ' . ( $now - (int) $q['neskoro'] ) . ' WHERE id = ' . $p['id'] );
	$r = rest( array( 'id' => $p['id'] ) + $q['in'] );
} else { $r = $p; }
$v = mytn_vycvik( 1 );
ob_end_clean();
echo wp_json_encode( array( 'odpoved' => is_wp_error( $r ) ? array( 'chyba' => $r->get_error_message() ) : $r, 'preukaz' => $v['ok'] > 0, 'neuspechov' => $v['n'] ) );
