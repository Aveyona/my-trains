<?php
/**
 * Prijme a dokončí misie na skutočnom kóde servera s napodobneným WordPressom a databázou v pamäti a skontroluje násobok obtiažnosti a nočný príplatok.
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
// dlhá trasa: násobok podľa plánovaného času jazdy, mení sa v nastavení; meškanie dĺžku nezvýši
over( 'dlhá trasa, pásma', array( 1, 1.5, 2.0, 3.0 ), array_map( fn( $x ) => mytn_dlha( $x * 3600000 ), array( 1, 1.5, 3, 5 ) ) );
delete_user_meta( 1, 'mytn_zmena' );
foreach ( array( 1, 2, 4 ) as $hod ) {
	for ( $i = 0, $vl = null; $i < 10000 && ! $vl; $i++ ) { $v = mytn_gvd( $den * 10000 + $i ); if ( $v && 'osobak' === mytn_gvd_druh( $v['typ'] ) && $v['z'][0]['od'] > $now - 5e4 && $v['z'][0]['od'] < $now + 7.7e6 && mytn_dlha_ms( $den * 10000 + $i, 0, count( $v['z'] ) - 1 ) > $hod * 3600000 ) { $vl = $den * 10000 + $i; } }
	if ( ! $vl ) { echo "vlak nad $hod h teraz neodchádza, preskočené\n"; continue; }
	$p = array( 'akcia' => 'prijat', 'nova' => 1, 'gvd' => $vl, 'od' => 0 ); $r = rest( $p ); if ( is_wp_error( $r ) ) { echo "vlak nad $hod h: " . $r->get_error_message() . "\n"; continue; }
	over( "vlak nad $hod h, eurá", (int) round( ( 80 + $r['km'] * 14 ) * mytn_dlha( $r['dl'][0] ) ), $r['peniaze'] );
}
// nočný príplatok: čas jazdy v noci, zapnutá noc pri prijatí aj dokončení, zamknutý vlak sa neráta
$h = fn( $t ) => ( new DateTimeImmutable( $t, new DateTimeZone( 'Europe/Bratislava' ) ) )->getTimestamp() * 1000;
foreach ( array(
	array( 'celá v noci', '2026-12-29 23:00', '2026-12-30 01:00', 1.4 ),
	array( 'leto, celá v noci', '2026-07-10 22:00', '2026-07-10 23:00', 1.4 ),
	array( 'cez deň', '2026-12-29 12:00', '2026-12-29 14:00', 1 ),
	array( 'presne polovica večer', '2026-12-29 21:00', '2026-12-29 23:00', 1.4 ),
	array( 'menej ako polovica večer', '2026-12-29 20:58', '2026-12-29 23:00', 1 ),
	array( 'polovica ráno', '2026-12-30 05:00', '2026-12-30 07:00', 1.4 ),
	array( 'menej ako polovica ráno', '2026-12-30 05:00', '2026-12-30 07:02', 1 ),
) as $q ) {
	over( 'noc, ' . $q[0], (float) $q[3], (float) mytn_noc_nasobok( array( 'noc' => $h( $q[1] ) ), true, $h( $q[2] ) ) );
}
$d = array( 'noc' => $h( '2026-12-29 18:00' ), 'stal' => array( array( $h( '2026-12-29 19:00' ), $h( '2026-12-30 09:00' ) ) ) );
over( 'noc, vlak stál v noci zamknutý', 1, mytn_noc_nasobok( $d, true, $h( '2026-12-30 10:00' ) ) );
over( 'noc, vypnutá v nastaveniach', array( 1, 1 ), array( mytn_noc_nasobok( array( 'noc' => $h( '2026-12-29 23:00' ) ), false, $h( '2026-12-30 01:00' ) ), mytn_noc_nasobok( array(), true, $h( '2026-12-30 01:00' ) ) ) );
$now = (int) round( microtime( true ) * 1000 );
$x = array();
foreach ( array( 0, 1 ) as $n ) { // rovnaká jazda bez noci a s ňou; začiatok sa posunie tak, aby bola aspoň spolovice v noci
	unset( $META[1] );
	foreach ( array( 'profil', 'misie' ) as $t ) { $wpdb->query( "DELETE FROM wp_mytn_$t" ); }
	$p = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'plan' => $now + 9e6, 'obt' => 'narocna', 'noc' => $n ) );
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $now - 7200000 ) );
	$od = $now - 7200000;
	while ( mytn_noc_ms( $od, $now ) < ( $now - $od ) / 2 && $now - $od < 2e8 ) { $od -= 600000; }
	$o = json_decode( $wpdb->get_var( 'SELECT data FROM wp_mytn_misie WHERE id = ' . $p['id'] ), true );
	over( "noc zapnutá $n, začiatok zapísal server", (bool) $n, abs( ( $o['noc'] ?? 0 ) - $now ) < 60000 );
	if ( $n && mytn_noc_ms( $od, $now ) * 2 >= $now - $od ) { $o['noc'] = $od; $wpdb->update( 'wp_mytn_misie', array( 'data' => json_encode( $o ) ), array( 'id' => $p['id'] ) ); }
	$x[] = rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array(), 'noc' => $n ) );
}
if ( empty( $x[1]['noc'] ) ) {
	echo "o tomto čase sa polovica jazdy v noci nedá nasimulovať, porovnanie odmien je preskočené\n";
} else {
	over( 'náročná v noci: eurá 1,4×, XP rovnaké', array( (int) round( $x[0]['peniaze'] * 1.4 ), $x[0]['xp'], $x[1]['peniaze'] - $x[0]['peniaze'] ), array( $x[1]['peniaze'], $x[1]['xp'], $x[1]['noc']['eur'] ) );
}
$x = $wpdb->get_results( 'SELECT * FROM wp_mytn_misie LIMIT 1', ARRAY_A )[0]; // oprávnenie na nákladné vlaky dajú až hotové misie
$x = (array) $x;
unset( $x['id'] );
foreach ( range( 1, 12 ) as $k ) { $wpdb->insert( 'wp_mytn_misie', array( 'stav' => 'hotova', 'druh' => 'osobak', 'hod' => 90 ) + $x ); }
// nakládka: meškanie, ktoré vznikne po plánovanom odchode, sa neráta, najviac 15 minút a len v nákladnej misii
foreach ( array( array( 'naklad', 14, 900, 0 ), array( 'naklad', 40, 90000, 25 ), array( 'osobak', 14, 900, 14 ) ) as list( $dr, $min, $na, $ma ) ) {
	unset( $META[1] );
	$now = (int) round( microtime( true ) * 1000 );
	$p   = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $dr, 'zac' => $z, 'ciel' => $c ) );
	$wpdb->query( 'UPDATE wp_mytn_misie SET plan = ' . ( $now - $min * 60000 ) . ', start = ' . min( MYTN_TRASA_OD - 1000, $now - 7200000 ) . ' WHERE id = ' . (int) ( $p['id'] ?? 0 ) );
	$r = rest( array( 'akcia' => 'hotovo', 'id' => $p['id'] ?? 0, 'hod' => array(), 'nakl' => $na ) );
	over( "nakládka, $dr, meškanie $min min", $ma, is_wp_error( $r ) ? $r->get_error_message() : $r['mes'] );
}
// pomalý rušeň: neskorší príchod uzná server len jemu, rovnaký priemer ráta hra (src/cestovny.js)
$far = array_key_first( array_filter( $st, fn( $s ) => 'Košice' === $s[0] ) );
$plan = function ( $rus, $ide = null ) use ( $z, $far, $st, $wpdb ) {
	unset( $GLOBALS['META'][1] );
	$now = (int) round( microtime( true ) * 1000 );
	$p   = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'rusen', 'zac' => $z, 'ciel' => $far, 'plan' => $now + 864e5, 'rus' => $rus ) );
	if ( is_wp_error( $p ) ) { return $p->get_error_message(); }
	$min = (int) round( ( $wpdb->get_var( 'SELECT plan FROM wp_mytn_misie WHERE id = ' . (int) $p['id'] ) - $now ) / 60000 );
	if ( null === $ide ) { return $min; }
	$wpdb->query( "DELETE FROM wp_mytn_hraci" );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $now, 'data' => json_encode( array( 'x' => $st[ $far ][1] / 1e7, 'y' => $st[ $far ][2] / 1e7, 'v' => 0, 'rus' => $ide ) ) ) );
	$d = json_decode( $wpdb->get_var( 'SELECT data FROM wp_mytn_misie WHERE id = ' . (int) $p['id'] ), true );
	$wpdb->update( 'wp_mytn_misie', array( 'plan' => $now, 'start' => min( MYTN_TRASA_OD - 1000, $now - 36000000 ), 'data' => json_encode( array( 'bez' => $now - 1800000 ) + $d ) ), array( 'id' => (int) $p['id'] ) );
	$r = rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array() ) );
	return is_wp_error( $r ) ? $r->get_error_message() : $r['mes'];
};
$zk = fn( $v ) => (int) round( mytn_trasa_km( $z, $far ) / $v * 60 * 1.6 + 20 );
over( 'termín: 100 km/h a viac a neznámy rušeň bez zmeny, Hurban a drezina viac', array( $zk( 60 ), $zk( 60 ), $zk( 32.5 ), $zk( 16.25 ) ), array( $plan( '754' ), $plan( 'xyz' ), $plan( '3202' ), $plan( 'drezina' ) ) );
over( 'vlastný kus rušňa', $zk( 39 ), $plan( '710q1a' ) );
over( 'dlhší čas platí drezine, nie tomu, kto pre ňu vzal rýchly rušeň', array( 0, 30 ), array( $plan( 'drezina', 'drezina' ), $plan( 'drezina', '754' ) ) );
over( 'priemer', array( 60, 60, 32.5, 52 ), array( mytn_priemer( 60, mytn_vmax( '754' ) ), mytn_priemer( 60, 80 ), mytn_priemer( 60, 50 ), mytn_priemer( 52, 90 ) ) );
over( 'farma na čas: 45 minút, pre Hurbana 72', array( 45, 45, 72 ), array_map( fn( $x ) => (int) ( mytn_far_plan( 'hfarma7', 0, 0, 0, $x ) / 60000 ), array( 0, 80, 50 ) ) );
// zmena: príplatok podľa dĺžky, bez meškania navyše, len po poslednom vlaku; staršia rozbehnutá zmena bez dĺžky má príplatok za 1 hodinu
$zm = function ( $hod, $mes ) use ( $now ) {
	update_user_meta( 1, 'mytn_zmena', json_encode( array( 'od' => $now, 'do' => $now + 9e6, 'n' => 2, 'st' => 5, 'plan' => array(), 'hot' => array() ) + ( $hod ? array( 'hod' => $hod ) : array() ) ) );
	$m = (object) array( 'gvd' => 1, 'start' => $now, 'zac' => 5, 'ciel' => 5 );
	$a = mytn_zmena_misia( 1, $m, 1000, 100, 80, 0, $now );
	$b = mytn_zmena_misia( 1, $m, 1326, 100, 80, $mes, $now );
	return array( isset( $a['eur'] ), $b['eur'], $b['xp'] );
};
over( 'zmena s meškaním: 1, 2, 3 hodiny, bez dĺžky', array( array( false, 1163, 50 ), array( false, 2326, 50 ), array( false, 4652, 50 ), array( false, 1163, 50 ) ), array( $zm( 1, 9 ), $zm( 2, 9 ), $zm( 3, 9 ), $zm( 0, 9 ) ) );
over( 'zmena bez meškania: 1, 2, 3 hodiny', array( 3489, 4652, 6978 ), array( $zm( 1, 5 )[1], $zm( 2, 5 )[1], $zm( 3, 5 )[1] ) );
for ( $i = 0, $vl = 0; $i < 10000 && ! $vl; $i++ ) { $v = mytn_gvd( $den * 10000 + $i ); if ( $v && end( $v['z'] )['pr'] - $v['z'][0]['od'] > 5e6 && end( $v['z'] )['pr'] - $v['z'][0]['od'] < 7e6 ) { $vl = $den * 10000 + $i; $od = $v['z'][0]['od']; $k = count( $v['z'] ) - 1; } }
over( 'zmena: dĺžka sa overí podľa plánu', array( 2, 2, 1, 1 ), array( mytn_zmena_hod( 3, $od, array( array( $vl, 0, $k ) ) ), mytn_zmena_hod( 2, $od, array( array( $vl, 0, $k ) ) ), mytn_zmena_hod( 1, $od, array( array( $vl, 0, $k ) ) ), mytn_zmena_hod( 3, $od, array( array( $vl, 0, 1 ) ) ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
