<?php
/**
 * Stráži, aby poctivo dokončená misia neprišla o odmenu: „Server videl len 0 km“. Skutočný kód servera, čísla sa zapisujú ako na hostingu (serialize_precision 100).
 * Všetky misie aj variácie prejde s rovnakou kontrolou misie-vsetky.php, tu sú výpadky spojenia a podvody.
 * php tools/skusky/trasa.php (treba pdo_sqlite)
 */
require __DIR__ . '/server-zaklad.php';
$zle = 0;
$i   = fn( $n ) => mytn_stanica_index( $n );
/** $body = array( array( sekunda, časť cesty 0 až 1 ), … ); vráti chybu alebo prázdny text */
$jazda = function ( $z, $c, $body ) use ( $wpdb, $st ) {
	$wpdb->query( 'DELETE FROM wp_mytn_misie' );
	$t0 = MYTN_TRASA_OD + 1000;
	$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'start' => $t0, 'stav' => 'ide', 'data' => '{}' ) );
	foreach ( $body as $b ) {
		mytn_trasa_pridaj( 1, array( 'e' => 2000000, 'v' => 9, 'x' => round( ( $st[ $z ][1] + ( $st[ $c ][1] - $st[ $z ][1] ) * $b[1] ) / 1e7, 5 ), 'y' => round( ( $st[ $z ][2] + ( $st[ $c ][2] - $st[ $z ][2] ) * $b[1] ) / 1e7, 5 ) ), $t0 + (int) ( $b[0] * 1000 ) );
	}
	$r = mytn_trasa_over( 1, $wpdb->get_row( 'SELECT * FROM wp_mytn_misie' ), $t0 + 9e6 );
	return $r ? $r->get_error_message() : '';
};
/** plynulá jazda $s sekúnd po 3 s, bez hlásení medzi $od a $do */
$cesta = function ( $s, $od = -1, $do = -1 ) { $o = array(); for ( $t = 0; $t <= $s; $t += 3 ) { if ( $t < $od || $t > $do ) { $o[] = array( $t, $t / $s ); } } return $o; };
$ok = function ( $co, $ma, $r ) use ( &$zle ) { $sedi = $ma === ( '' === $r ); $zle += $sedi ? 0 : 1; echo $sedi ? 'ok   ' : 'ZLE  ', $co, $r ? " ($r)" : '', "\n"; };
$H = $i( 'Vydrovo - Horný tábor' ); $B = $i( 'Čierny Balog' ); $R = $i( 'Ružomberok' ); $V = $i( 'Vrútky' );
$ok( 'Prvé svetlo, 3,5 km rýchlosťou 25 km/h', true, $jazda( $H, $B, $cesta( 500 ) ) );
$ok( 'dlhé státie v stanici na začiatku', true, $jazda( $H, $B, array_merge( array_map( fn( $q ) => array( $q * 3, 0 ), range( 0, 300 ) ), array_map( fn( $q ) => array( $q[0] + 903, $q[1] ), $cesta( 500 ) ) ) ) );
$ok( 'výpadok 2 minúty', true, $jazda( $H, $B, $cesta( 500, 100, 220 ) ) );
$ok( 'výpadok skoro celej cesty, 7 minút', true, $jazda( $H, $B, $cesta( 500, 30, 450 ) ) );
$ok( 'hra na pozadí 20 minút, vlak zatiaľ stál', true, $jazda( $H, $B, array_merge( $cesta( 249 ), array( array( 1449, 0.498 ) ), array_map( fn( $q ) => array( $q * 3 + 1452, 0.5 + $q / 166 ), range( 0, 83 ) ) ) ) );
$ok( 'dlhá trať s výpadkom 20 minút', true, $jazda( $R, $V, $cesta( 2400, 600, 1800 ) ) );
$ok( 'vlak sa nepohol', false, $jazda( $H, $B, array( array( 0, 0 ), array( 10, 0 ), array( 600, 0 ) ) ) );
$ok( 'skok rovno do cieľa', false, $jazda( $H, $B, array( array( 0, 0 ), array( 10, 0 ), array( 20, 1 ), array( 30, 1 ) ) ) );
$ok( 'skok na dlhej trati', false, $jazda( $R, $V, array( array( 0, 0 ), array( 300, 0 ), array( 310, 1 ), array( 330, 1 ) ) ) );
$ok( 'skok po výpadku, rýchlejší než vlak', false, $jazda( $R, $V, array( array( 0, 0 ), array( 300, 0 ), array( 600, 1 ), array( 620, 1 ) ) ) );
$ok( 'skok po hodine bez spojenia', false, $jazda( $R, $V, array( array( 0, 0 ), array( 10, 0 ), array( 3700, 1 ), array( 3720, 1 ) ) ) );
$ok( 'bez jediného hlásenia', false, $jazda( $H, $B, array() ) );
$n = strlen( mytn_trasa_text( array( 19.12345, 48.12345, 1798641600000, 1234.567, 9999.9, 9999, 9999, 1798641600000, 99999 ) ) );
$ok( "najdlhší záznam sa zmestí do stĺpca, $n zo 160 znakov", true, $n <= 160 && ! $wpdb->dlhe ? '' : (string) ( $wpdb->dlhe[0] ?? 'nezmestí sa' ) );
$ok( 'hra zapisuje čísla nakrátko', true, preg_match( "/ini_set\( 'serialize_precision', '-1' \)/", file_get_contents( MYTN_DIR . 'my-trains.php' ) ) ? '' : 'v my-trains.php chýba ini_set' );
echo $zle ? "chýb $zle\n" : "Sedí\n";
exit( $zle ? 1 : 0 );
