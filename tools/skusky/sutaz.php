<?php
/**
 * Súťaž v pretekoch na skutočnom kóde servera: kontrola nahláseného času, poradie, vyradenie jazdy a jednorazový bonus víťaza.
 * Spustenie z priečinka my-trains: php tools/skusky/sutaz.php (treba pdo_sqlite)
 */
require __DIR__ . '/server-zaklad.php';
$P = mytn_pret_trat( 'ke-ba' )['z'];
$S = mytn_stanice_siet();
/** Celá jazda: poloha sa hlási každé 3 s herného času $kr krát zrýchleného; $f upraví nahlásený čas a trest. Vráti odpoveď v cieli. */
function jazda( $uid, $t0, $kmh, $f, $pobyt = 1, $lim = 160, $rus = '350', $prek = null, $hned = array() ) {
	global $wpdb, $P, $S, $META;
	unset( $META[ $uid ]['mytn_pret'] );
	$wpdb->query( "DELETE FROM wp_mytn_hraci WHERE user_id = $uid" );
	$m = mytn_pret_start( $uid, 'ke-ba', $t0 );
	$prek = $prek ?? str_repeat( '0', count( mytn_pret_prek( 'ke-ba' ) ) );
	foreach ( $hned as $n ) { mytn_pret_zrazenie( $wpdb->get_row( "SELECT * FROM wp_mytn_misie WHERE id = {$m['id']}" ), array( 'n' => $n ) ); }
	$t = $t0; $c = 0; $r = 0; $pr = null; $n = count( $P );
	$hlas = function ( $x, $y, $v ) use ( &$pr, &$t, $uid, $lim, $rus ) {
		global $wpdb;
		$d = mytn_poloha_clean( array( 'e' => 1000001, 's' => 0, 'x' => $x, 'y' => $y, 'v' => $v, 'rus' => $rus, 'voz' => MYTN_PRET_VOZ, 'zav' => 1, 'lim' => $lim ) );
		$d = mytn_skrinka_pridaj( $pr, $d, $t );
		$wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $uid, 'rezim' => 'online', 'data' => json_encode( $d ), 'cas' => $t ) );
		mytn_trasa_pridaj( $uid, $d, $t ); mytn_pret_sleduj( $uid, $pr, $d, $t ); $pr = $d;
	};
	for ( $i = 1; $i < $n; $i++ ) {
		$a = $S[ $P[ $i - 1 ]['st'] ]; $b = $S[ $P[ $i ]['st'] ];
		$km = mytn_vzd( $a[1] / 1e7, $a[2] / 1e7, $b[1] / 1e7, $b[2] / 1e7 ); $sek = $km / $kmh * 3600; $krok = (int) ceil( $sek / 3 );
		for ( $k = 0; $k <= $krok; $k++ ) { $q = $k / $krok; $t += 3000; $hlas( ( $a[1] + ( $b[1] - $a[1] ) * $q ) / 1e7, ( $a[2] + ( $b[2] - $a[2] ) * $q ) / 1e7, $k && $k < $krok ? $kmh / 3.6 : 0 ); }
		$c += 3 * ( $krok + 1 ); $o = null;
		list( $hc, $hr ) = $f( $c, $r );
		$mis = $wpdb->get_row( "SELECT * FROM wp_mytn_misie WHERE id = {$m['id']}" );
		$o = mytn_pret_zastavka( $uid, $mis, array( 'i' => $i, 'cas' => $hc, 'trest' => $hr, 'pr' => $prek ), $t );
		if ( is_wp_error( $o ) ) { return $o; }
		if ( 1 === $i ) { over( 'opakované hlásenie zastávky', array( 'ok' => true ), mytn_pret_zastavka( $uid, $wpdb->get_row( "SELECT * FROM wp_mytn_misie WHERE id = {$m['id']}" ), array( 'i' => $i, 'cas' => $hc, 'trest' => $hr, 'pr' => $prek ), $t ) ); }
		for ( $k = 0; $k < $P[ $i ]['pob'] * $pobyt / 3; $k++ ) { $t += 3000; $c += 3; $hlas( $b[1] / 1e7, $b[2] / 1e7, 0 ); }
	}
	return $o;
}
foreach ( array( 1, 2, 3, 4 ) as $u ) { $wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => 100, 'peniaze' => 0, 'druhy' => '{}' ) ); }
$t0 = 1799000000000 - 0; // januárový deň súťaže
$s  = mytn_sutaz();
over( 'súťaž končí 1. 2. 2027 o polnoci', '2027-02-01 00:00', ( new DateTimeImmutable( '@' . $s['kon'] / 1000 ) )->setTimezone( new DateTimeZone( 'Europe/Bratislava' ) )->format( 'Y-m-d H:i' ) );
$t0 = $s['kon'] - 20 * 86400000;
$c  = jazda( 1, $t0, 100, fn( $c, $r ) => array( $c, $r ) );
over( 'poctivá jazda', array( true, 0, 59800, 5000 ), array( $c['ciel'], $c['oprava'], $c['peniaze'] - ( $c['rychlejsi'] ? 2500 : 0 ), $c['xp'] - ( $c['rychlejsi'] ? 1000 : 0 ) ) );
$d  = jazda( 1, $t0 + 86400000, 100, fn( $c, $r ) => array( $c, $r ) );
over( 'druhé dokončenie bez odmeny, čas sa zapíše', array( true, 0, true, 2 ), array( $d['ciel'], $d['peniaze'] - ( $d['rychlejsi'] ? 2500 : 0 ), $d['vyplatene'], (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_preteky WHERE user_id = 1' ) ) );
over( 'ponuka pred jazdou', array( 0, true, 59800, false ), array( mytn_pret_info( 1, 'ke-ba' )['peniaze'], mytn_pret_info( 1, 'ke-ba' )['vyplatene'], mytn_pret_info( 2, 'ke-ba' )['peniaze'], mytn_pret_info( 2, 'ke-ba' )['vyplatene'] ) );
unset( $META[1]['mytn_pret_odmena'] ); over( 'výplata spred tejto verzie platí', 0, mytn_pret_odmena( 1 ) );
$wpdb->query( "DELETE FROM wp_mytn_preteky WHERE user_id = 1 AND kedy > {$t0} + 86400000" );
$p  = jazda( 2, $t0 + 1000, 100, fn( $c, $r ) => array( 0.7 * $c, $r ) );
over( 'skrátené hodiny server dorovná', true, ! is_wp_error( $p ) && $p['oprava'] > 1000 && $p['spolu'] > 0.97 * $c['spolu'] ); echo '  poctivo ', $c['spolu'], ' s, podvod ', $p['spolu'], " s\n";
$p  = jazda( 2, $t0 + 86400000, 150, fn( $c, $r ) => array( $c, 0 ), 1, 100 );
over( 'zamlčaná rýchlosť', true, $p['oprava'] > 5000 );
$p  = jazda( 2, $t0 + 2 * 86400000, 100, fn( $c, $r ) => array( $c, 0 ), 0.3 );
over( 'zamlčaný krátky pobyt', true, $p['oprava'] > 1000 );
over( 'iný rušeň', true, is_wp_error( jazda( 3, $t0, 100, fn( $c, $r ) => array( $c, $r ), 1, 160, '383' ) ) );
$wpdb->query( 'DELETE FROM wp_mytn_preteky WHERE user_id = 2' );
$d  = jazda( 3, $t0 + 90000, 100, fn( $c, $r ) => array( $c, $r ) );
over( 'rovnaký čas, vyhráva skorší dojazd', array( 'Hráč 1', 'Hráč 3' ), array_slice( array_column( mytn_pret_rebricek( 'ke-ba', 1 )['top'], 'meno' ), 0, 2 ) );
$x  = jazda( 4, $s['kon'] - 3600000, 140, fn( $c, $r ) => array( $c, $r ) ); // dojazd až po skončení
over( 'jazda dokončená po konci', true, $x['spolu'] < $c['spolu'] );
$N = count( mytn_pret_prek( 'ke-ba' ) ); $nul = str_repeat( '0', $N ); $f1 = fn( $c, $r ) => array( $c, $r ); $j = fn( $k, $pr, $hned = array() ) => jazda( 5, $t0 + $k * 86400000, 100, $f1, 1, 160, '350', $pr, $hned );
$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => 5, 'xp' => 100, 'peniaze' => 0, 'druhy' => '{}' ) );
$a = $j( 1, $nul ); $b = $j( 2, substr_replace( substr_replace( $nul, '1', 3, 1 ), '1', 9, 1 ) );
over( 'dve zrazenia = +20 minút', array( 0, 2, 1200, 0 ), array( $a['zrazky'], $b['zrazky'], $b['spolu'] - $a['spolu'], $b['trest'] ) );
over( 'za zrazenie sa neberú XP ani peniaze', true, $b['xp'] >= 5000 && $b['peniaze'] >= 0 );
$b = $j( 3, $nul, array( 4, 4, 6 ) ); over( 'nahlásené hneď a potom zatajené, dvakrát to isté len raz', array( 2, 1200 ), array( $b['zrazky'], $b['spolu'] - $a['spolu'] ) );
$b = $j( 4, '' ); over( 'nenahlásené prekážky sú zrazené', array( $N, $N * 600 ), array( $b['zrazky'], $b['spolu'] - $a['spolu'] ) );
$r = array_values( array_filter( mytn_pret_rebricek( 'ke-ba', 5 )['top'], fn( $q ) => $q['ja'] ) )[0]; over( 'rebríček: čas jazdy a prirážka', array( $a['spolu'], $a['jazda'], $a['spolu'] - $a['jazda'], 0 ), array( $r['cas'], $r['jazda'], $r['pri'], $r['zr'] ) );
$wpdb->query( 'DELETE FROM wp_mytn_preteky WHERE user_id = 5' );
$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 5, 'druh' => 'preteky', 'stav' => 'ide', 'data' => '{}', 'start' => $t0, 'zac' => 1, 'ciel' => 2, 'km' => 1, 'peniaze' => 0, 'xp' => 0 ) ); $wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => 5, 'rezim' => 'online', 'data' => '{"zav":1}', 'cas' => $t0 ) );
over( 'v pretekoch, po hodine už nie', array( true, false ), array( (bool) mytn_v_pretekoch( 5, $t0 + 1000 ), (bool) mytn_v_pretekoch( 5, $t0 + 3600000 ) ) );
unset( $OPT['mytn_sutaz_5m'] ); $OPT['mytn_sutaz'] = array( 'bonus' => 5e5, 'eur' => 1234 ); mytn_preteky_install(); over( 'uložená stará výhra sa zvýši raz', array( 5000000, 1234 ), array( mytn_sutaz()['bonus'], mytn_sutaz()['eur'] ) ); $OPT['mytn_sutaz']['bonus'] = 500000; mytn_preteky_install(); over( 'neskoršia voľba správcu ostane', 500000, mytn_sutaz()['bonus'] ); unset( $OPT['mytn_sutaz'] );
over( 'najlepší čas súťaže', 'Hráč 1', mytn_sutaz_cfg( 1 )['naj']['meno'] );
$poradie = fn() => array_map( fn( $r ) => array( $r['meno'], $r['cas'] ), mytn_pret_rebricek( 'ke-ba', 1 )['top'] );
$pred = $poradie(); $moje = mytn_pret_rebricek( 'ke-ba', 3 )['poradie'];
$wpdb->insert( 'wp_mytn_preteky', array( 'user_id' => 9, 'trat' => 'ke-ba', 'spolu' => 100, 'jazda' => 100, 'trest' => 0, 'kedy' => $t0 + 5000 ) );
over( 'bez označenia by bol tester prvý', 'Hráč 9', mytn_sutaz_cfg( 1 )['naj']['meno'] );
$OPT['mytn_testeri'] = array( 9, 10 );
over( 'tester nie je v tabuľke a poradie ostatných sa nezmenilo', $pred, $poradie() ); over( 'poradie hráča', $moje, mytn_pret_rebricek( 'ke-ba', 3 )['poradie'] ); over( 'tabuľka nie je prázdna', true, count( $pred ) > 1 );
over( 'tester nevedie súťaž', 'Hráč 1', mytn_sutaz_cfg( 1 )['naj']['meno'] );
$eur = fn( $u ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$id1 = (int) mytn_sutaz_prvy( $s )->id; $OPT['mytn_sutaz'] = array( 'von' => array( $id1 ) );
over( 'vyradená jazda', 'Hráč 3', mytn_sutaz_cfg( 1 )['naj']['meno'] ); unset( $OPT['mytn_sutaz'] );
$a = $eur( 1 );
mytn_sutaz_vyhodnot( $s['kon'] - 1 ); over( 'pred koncom sa nevypláca', $a, $eur( 1 ) );
mytn_sutaz_vyhodnot( $s['kon'] ); mytn_sutaz_vyhodnot( $s['kon'] + 5000 ); over( 'bonus raz', $a + 5000000, $eur( 1 ) );
over( 'víťaz v hre', array( 'Hráč 1', true, 5000000 ), ( fn( $v ) => array( $v['meno'], $v['ja'], $v['eur'] ) )( mytn_sutaz_cfg( 1 )['vitaz'] ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
