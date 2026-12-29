<?php
/**
 * Prijme a dokončí misie na skutočnom kóde servera s napodobneným WordPressom a databázou v pamäti a skontroluje násobok obtiažnosti.
 * Spustenie z priečinka my-trains: php tools/skusky/misie-server.php (treba pdo_sqlite)
 */
require __DIR__ . '/server-zaklad.php';
$z = array_key_first( array_filter( $st, fn( $s ) => 'Ružomberok' === $s[0] ) );
$c = array_key_first( array_filter( $st, fn( $s ) => 'Vrútky' === $s[0] ) );
$km = mytn_trasa_km( $z, $c );
$zakl = 80 + $km * MYTN_MISIE['osobak'][0];
$xp = 40 + $km * MYTN_MISIE['osobak'][1];
echo "Ružomberok – Vrútky $km km, základ $zakl €\n";
/** prijme misiu, presunie vlak do cieľa a dokončí ju; vráti [prijatie, dokončenie] */
function jazda( $obt, $c ) {
	global $wpdb, $st, $z, $META;
	unset( $META[1] );
	foreach ( array( 'profil', 'misie', 'hraci' ) as $t ) { $wpdb->query( "DELETE FROM wp_mytn_$t" ); }
	$now = (int) round( microtime( true ) * 1000 );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $now, 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0 ) ) ) );
	$p = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'plan' => $now + 9e6 ) + ( $obt ? array( 'obt' => $obt ) : array() ) );
	if ( is_wp_error( $p ) ) { return array( $p, null ); }
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $now - 7200000 ) );
	return array( $p, rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array() ) ) );
}
over( 'bez nastavenia je výber zapnutý', MYTN_OBTIAZNOST, mytn_obtiaznosti() );
update_option( 'mytn_misie_moje', array( 'obt' => array( 'zap' => 0, 'normalna' => 3 ) ) ); // tak to ostalo uložené z verzie, v ktorej bol výber vypnutý
$INIT[12][0]();
over( 'uložené vypnutie sa raz zapne, násobky ostanú', array( 1, 3 ), array( mytn_misie_moje()['obt']['zap'], mytn_obtiaznosti()['normalna'] ) );
update_option( 'mytn_misie_moje', mytn_misie_clean( array( 'obt' => array( 'zap' => 0 ) ) ) );
$INIT[12][0]();
over( 'vypnutie správcom platí ďalej', null, mytn_obtiaznosti() );
$r = jazda( 'narocna', $c );
over( 'vypnutý výber, prijatie', array( $zakl, $xp, '' ), array( $r[0]['peniaze'], $r[0]['xp'], $r[0]['ob'] ) );
$e1 = $r[1]['peniaze'];
$x1 = $r[1]['xp'];
over( 'vypnutý výber, dokončenie dá odmenu', true, $e1 > 0 );
update_option( 'mytn_misie_moje', mytn_misie_clean( array( 'obt' => array( 'zap' => 1 ) ) ) );
foreach ( array( '' => 1, 'lahka' => 1, 'normalna' => 2, 'narocna' => 5, 'vymyslena' => 1 ) as $k => $n ) {
	$r = jazda( $k, $c );
	over( "zapnutý výber „{$k}“, prijatie", array( $zakl * $n, $xp ), array( $r[0]['peniaze'], $r[0]['xp'] ) );
	over( "zapnutý výber „{$k}“, dokončenie", array( true, $x1 ), array( abs( $r[1]['peniaze'] - $e1 * $n ) <= $n, $r[1]['xp'] ) );
}
// náročná: čas spúšťania rušňa posunie plán raz a najviac o 10 minút alebo o toľko, koľko od prijatia prešlo
foreach ( array( 'narocna' => array( 90000, 0 ), 'normalna' => array( 0, 0 ) ) as $k => $ma ) {
	unset( $META[1] );
	$p = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'obt' => $k ) );
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = start - 5000000 WHERE id = ' . $p['id'] );
	$a = (int) $wpdb->get_var( 'SELECT plan FROM wp_mytn_misie WHERE id = ' . $p['id'] );
	$r = array( rest( array( 'akcia' => 'nastartovane', 'id' => $p['id'], 'ms' => 90000 ) )['ms'], rest( array( 'akcia' => 'nastartovane', 'id' => $p['id'], 'ms' => 90000 ) )['ms'] );
	over( "čas spúšťania, $k", array( $ma, $ma[0] ), array( $r, (int) $wpdb->get_var( 'SELECT plan FROM wp_mytn_misie WHERE id = ' . $p['id'] ) - $a ) );
}
$p = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'obt' => 'narocna' ) );
$wpdb->query( 'UPDATE wp_mytn_misie SET start = start - 5000000 WHERE id = ' . $p['id'] );
over( 'čas spúšťania má strop', MYTN_START_MS, rest( array( 'akcia' => 'nastartovane', 'id' => $p['id'], 'ms' => 4000000 ) )['ms'] );
// vlak z poriadku, ktorý práve odchádza; počas zmeny sa nenásobí
$now = (int) round( microtime( true ) * 1000 );
$den = (int) floor( ( $now / 1000 - strtotime( mytn_gvd_subor()['od'] . ' 00:00:00 Europe/Bratislava' ) ) / 86400 );
$vl = null;
for ( $i = 0; $i < 10000 && ! $vl; $i++ ) { $v = mytn_gvd( $den * 10000 + $i ); if ( $v && $v['z'][0]['od'] > $now && $v['z'][0]['od'] < $now + 7e6 && 'osobak' === mytn_gvd_druh( $v['typ'] ) ) { $vl = $den * 10000 + $i; } }
if ( $vl ) {
	$p = array( 'akcia' => 'prijat', 'nova' => 1, 'gvd' => $vl, 'od' => 0 );
	$a = rest( $p );
	$b = rest( $p + array( 'obt' => 'narocna' ) );
	over( 'vlak z poriadku, náročná', array( $a['peniaze'] * 5, $a['xp'], 'narocna' ), array( $b['peniaze'], $b['xp'], $b['ob'] ) );
	update_user_meta( 1, 'mytn_zmena', json_encode( array( 'do' => $now + 9e6, 'od' => $now, 'plan' => array(), 'hot' => array(), 'n' => 3, 'st' => 0 ) ) );
	$b = rest( $p + array( 'obt' => 'narocna' ) );
	over( 'vlak počas zmeny bez násobku', $a['peniaze'], $b['peniaze'] ?? null );
} else {
	echo "vlak z poriadku sa nenašiel, táto časť je preskočená\n";
}
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
