<?php
/**
 * Rýchlosť podľa servera (includes/rozhodca.php): oneskorené a zhluknuté hlásenia polohy nesmú nikoho obviniť, skutočné prekročenie sa musí zachytiť.
 * Spustenie z priečinka my-trains: php tools/skusky/rychlost-server.php (treba pdo_sqlite)
 */
require __DIR__ . '/server-zaklad.php';
mt_srand( 7 );
/**
 * Jazda ako v hre: ďalšie hlásenie odíde najskôr 3 s po predošlom a až po odpovedi naň. $rych( s ) = skutočná rýchlosť v km/h, $lim( s ) = povolená,
 * $mes( i ) = o koľko sekúnd sa hlásenie č. i dostane k spracovaniu neskôr, $hra( v ) = čo o rýchlosti tvrdí hra. Vráti array( najvyššie prekročenie, sekúnd, koľkokrát, najvyššia rýchlosť, posledná poloha ).
 */
function jazda( $rych, $lim, $mes, $n = 60, $hra = null, $uid = 1 ) {
	global $wpdb;
	$t = 0; $km = 0; $pr = null; $max = 0; $vm = 0; $T0 = (int) round( microtime( true ) * 1000 ) - 400000; $od = 0;
	for ( $i = 0; $i < $n; $i++ ) {
		for ( ; $t < $od; $t += 0.05 ) { $km += $rych( $t ) / 3600 * 0.05; }
		$v  = $rych( $t );
		$d  = mytn_poloha_clean( array( 'e' => 100, 's' => 0, 'x' => round( 17.5 + $km / 73.2, 5 ), 'y' => 48.2, 'v' => ( $hra ? $hra( $v ) : $v ) / 3.6, 'rus' => '350', 'lim' => $lim( $t ) ) );
		$pri = $t + 0.1 + $mes( $i );
		$pr  = mytn_skrinka_pridaj( $pr, $d, (int) round( $T0 + $pri * 1000 ) );
		$q   = end( $pr['cb'] ); $max = max( $max, $q[7] ); $vm = max( $vm, $q[3] * 3.6 );
		$od  = max( $t + 3, $pri + 0.05 );
	}
	return array( $max, $pr['sk'][0], $pr['sk'][1], $vm, $pr, (int) round( $T0 + $pri * 1000 ) );
}
$st = fn( $k ) => fn() => $k;
$nic = array( 0, 0, 0 );
foreach ( array( 100, 160 ) as $k ) {
	foreach ( array( 0.5, 1, 1.5, 3, 6, 12 ) as $m ) {
		over( "$k km/h na povolenej rýchlosti, jedno hlásenie o $m s neskôr", $nic, array_slice( jazda( $st( $k ), $st( $k ), fn( $i ) => 6 === $i ? $m : 0 ), 0, 3 ) );
	}
	foreach ( array( 1, 2, 5, 9 ) as $m ) {
		over( "$k km/h, pomalý server $m s, potom sa zotaví", $nic, array_slice( jazda( $st( $k ), $st( $k ), fn( $i ) => $i > 5 && $i < 15 || $i > 30 && $i < 45 ? $m : 0 ), 0, 3 ) );
	}
	$fal = 0;
	for ( $r = 0; $r < 300; $r++ ) { $j = jazda( $st( $k ), $st( $k ), fn() => mt_rand( 0, 3 ) ? mt_rand( 0, 400 ) / 1000 : mt_rand( 0, 8000 ) / 1000, 40 ); $fal += $j[0] > 0 || $j[2] || $j[3] > $k + 1; }
	over( "$k km/h, 300 jázd s náhodným meškaním: falošné prekročenia", 0, $fal );
}
over( 'brzdenie pred nižšou rýchlosťou s oneskorením', $nic, array_slice( jazda( fn( $t ) => $t < 60 ? 160 : max( 80, 160 - ( $t - 60 ) * 2 ), fn( $t ) => $t < 100 ? 160 : 80, fn( $i ) => $i % 5 ? 0 : 2 ), 0, 3 ) );
$j = jazda( fn( $t ) => $t < 90 ? 100 : max( 0, 100 - ( $t - 90 ) * 3 ), $st( 100 ), fn( $i ) => $i % 4 ? 0 : 1.5 );
over( 'zastavený vlak server vidí stáť', 0.0, (float) end( $j[4]['cb'] )[3] );
over( 'priznané krátke prekročenie, 118 na stovke 10 s', array( true, 1 ), array( ( $j = jazda( fn( $t ) => $t > 60 && $t < 70 ? 118 : 100, $st( 100 ), $st( 0 ) ) )[0] >= 17, $j[2] ) );
$ako = fn( $m ) => array( 'včasné hlásenia' => $st( 0 ), 'oneskorené hlásenia' => fn( $i ) => $i % 4 ? 0 : 1.5 );
foreach ( $ako( 0 ) as $co => $mes ) {
	foreach ( array( 200, 160, 140 ) as $k ) { // hra tvrdí, že ide 100
		$j = jazda( $st( $k ), $st( 100 ), $mes, 60, $st( 100 ) ); echo "  $k na stovke, $co: {$j[0]} km/h, {$j[1]} s\n";
		over( "zamlčané prekročenie, $k na stovke, $co", array( true, true ), array( $j[0] > 20 && $j[0] <= $k - 100, $j[1] > 60 ) );
	}
}
// celá cesta až k vine pri zrážke
foreach ( array( array( 100, 'oneskorené hlásenie', 0 ), array( 150, 'skutočné prekročenie', 1 ) ) as $u => $q ) {
	$j = jazda( $st( $q[0] ), $st( 100 ), fn( $i ) => 58 === $i ? 1.5 : 0, 60, $st( 100 ) );
	$wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $u + 1, 'rezim' => 'online', 'data' => json_encode( $j[4] ), 'cas' => $j[5] ) );
	$x = mytn_skrinka_sucet( $u + 1, $j[5], 25 );
	over( "vina za rýchlosť pri zrážke: {$q[1]}", $q[2], (int) ( mytn_zrazka_body( array( 'huk' => 1, 'brz' => 1, 'nad' => $x['nad'] ) )[0] >= 2 ) );
}
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
