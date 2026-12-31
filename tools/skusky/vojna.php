<?php
// Vojenské misie pre dvoch na serveri: vlastný pancierový vlak a bunker jedného z dvojice, strelec, šiesta po piatich, celá odmena obom. php tools/skusky/vojna.php, sekunda.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array(); $BUNKER = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
if ( ! function_exists( 'mytn_bunker_ma' ) ) { function mytn_bunker_ma( $u, $p = 0 ) { return in_array( $u, $GLOBALS['BUNKER'], true ); } } // kým bunker nie je zlúčený z vetvy vlastných diep
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-bunker.json' ), true );
over( 'kým sada nie je zapnutá, v zozname nič nie je', array(), array_filter( mytn_misie_stanic_cfg( 1 ), fn( $q ) => str_starts_with( $q['id'], 'hbun' ) ) );
$H = mytn_misie_clean( $z ); update_option( 'mytn_misie_moje', $H );
over( 'šesť misií a úlohy prešli celé', array( 6, 30, true ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_column( $z['bocne'], 't' ) === array_column( $H['bocne'], 't' ) && array_column( $z['bocne'], 'u' ) === array_column( $H['bocne'], 'u' ) && array_column( $z['hlavne'], 't' ) === array_column( $H['hlavne'], 't' ) ) );
over( 'stanice existujú', array(), array_filter( $z['hlavne'], fn( $m ) => mytn_stanica_index( $m['zac'] ) < 0 || mytn_stanica_index( $m['ciel'] ) < 0 ) );
$ms  = fn() => (int) round( microtime( true ) * 1000 );
$pon = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( preg_grep( '/^hbun/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ) : 0;
$pre = fn( $u, $id ) => (string) apply_filters( 'mytn_misia_preco', '', $u, $id );
$par = function ( $vodic, $s, $kar = 0, $rola = 'strelec' ) use ( $ms ) { foreach ( array( $vodic => $s, $s => $vodic ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => $vodic, 'rola' => $rola, 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => $kar, 'karn' => 3 ) ); } };
$prijmi = function ( $id, $u = 1 ) use ( $z ) { $GLOBALS['UID'] = $u; $m = $z['hlavne'][ $id ]; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => '', 'vlastna' => $id ) ); return is_wp_error( $r ) ? $r->m : (int) $r['id']; };
over( 'bez vlaku pošle do Zvolena', true, str_contains( $pre( 1, 'hbun1' ), 'zo Zvolena' ) );
$wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 1, 'rusen' => 1, 'typ' => MYTN_PANCIER_RUSEN, 'data' => '{}' ) );
over( 's vlakom chýba bunker', true, str_contains( $pre( 1, 'hbun1' ), 'bunker' ) );
$BUNKER[] = 1; if ( ! mytn_bunker_ma( 1 ) ) { $wpdb->query( 'DELETE FROM ' . mytn_poz_tab() ); $wpdb->insert( mytn_poz_tab(), array( 'poz' => 'TT1', 'user_id' => 1, 'druh' => 'depo', 'data' => '[{"i":1,"t":"bunker"}]' ) ); }
over( 'vlak aj bunker otvoria prvých päť', array( 'hbun1', 'hbun2', 'hbun3', 'hbun4', 'hbun5' ), $pon( 1 ) );
over( 'cudzí hráč nič', array(), $pon( 2 ) );
over( 'sám nezačne', true, str_contains( (string) $prijmi( 'hbun1' ), 'nemôžeš hrať sám' ) );
$par( 1, 2, 0, 'vozmajster' ); $prijmi( 'hbun1' ); over( 'vozmajstrovi misia zmení prácu na strelca', 'strelec', mytn_spol_meta( 2 )['rola'] );
$par( 2, 1 ); over( 'vlak a bunker má strelec, vodič misie vidí', 5, count( $pon( 2 ) ) );
$par( 1, 2 ); $i = $prijmi( 'hbun1' ); over( 'so strelcom ide', true, is_int( $i ) );
$a = function ( $u, $x, $k ) { $GLOBALS['UID'] = $u; $r = rest( array( 'akcia' => $x, 'i' => $k ) ); return is_wp_error( $r ) ? $r->m : $r['spol']['kar']; };
over( 'strelec čaká na zastavenie', 'Počkaj, kým vlak zastaví.', $a( 2, 'karkrok', 0 ) ); over( 'vodič nestrieľa', 'Túto úlohu robí strelec.', $a( 1, 'karkrok', 0 ) );
foreach ( array( 0, 1, 2 ) as $k ) { $a( 1, 'karstoj', $k ); $v = $a( 2, 'karkrok', $k ); } over( 'tri úlohy strelca', 7, $v );
$r = mytn_vojna_koniec( 1, 'hbun1', $ms() ); over( 'ráta sa obom', array( 1, 0, array( 'hbun1' ) ), array( $r['n'], $r['sam'], mytn_vojna_splnene( 2 ) ) );
foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); }
$ma = (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 2' ); $o = mytn_spol_odmena( 1, 6000, 500, 5, $ms() ); over( 'strelec dostane celú odmenu', array( 6000, 0, 6000 ), array( $o['jeho'], $o['eur'], (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 2' ) - $ma ) );
$par( 1, 2, 0 ); over( 'nečinný strelec sa neráta', 1, mytn_vojna_koniec( 1, 'hbun2', $ms() )['sam'] );
over( 'šiesta čaká', true, str_contains( $pre( 1, 'hbun6' ), 'prvých päť' ) ); $par( 1, 2, 7 );
foreach ( array( 'hbun2', 'hbun3', 'hbun4', 'hbun5' ) as $id ) { $r = mytn_vojna_koniec( 1, $id, $ms() ); } over( 'po piatich sa otvorí', array( 5, 6 ), array( $r['n'], count( $pon( 1 ) ) ) );
// celá cesta cez server: bez práce strelca sa misia nezapíše, dá sa ísť hneď znova a vodič odmenu za deň nedostane dvakrát
foreach ( array( 'hbun1' => 'strelec', 'hzvo5' => 'vozmajster' ) as $id => $rola ) {
	if ( 'hzvo5' === $id ) { $zv = json_decode( file_get_contents( MYTN_DIR . 'data/misie-zvolen.json' ), true ); $H2 = mytn_misie_clean( $zv ); $H['hlavne'] += $H2['hlavne']; $H['bocne'] += $H2['bocne']; update_option( 'mytn_misie_moje', $H ); $z['hlavne'] += $zv['hlavne']; add_filter( 'mytn_misia_preco', fn( $p ) => '' ); }
	$wpdb->query( 'DELETE FROM wp_mytn_misie' ); $mp = $z['hlavne'][ $id ]; $cs = mytn_stanica_index( $mp['ciel'] );
	$ide = function ( $kar, $obt = 'normalna', $dvojica = true ) use ( $wpdb, $par, $ms, $mp, $id, $cs, $st, $rola ) {
		$par( 1, 2, 0, $rola ); $GLOBALS['UID'] = 1; $n = $ms(); $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $mp['druh'], 'zac' => mytn_stanica_index( $mp['zac'] ), 'ciel' => $cs, 'co' => '', 'vlastna' => $id, 'plan' => $n + 9e6, 'obt' => $obt ) );
		if ( is_wp_error( $r ) ) { return $r->m; } $wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $n - 7200000 ) . " WHERE id = {$r['id']}" );
		$wpdb->query( 'DELETE FROM wp_mytn_hraci WHERE user_id = 1' ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $n, 'data' => json_encode( array( 'x' => $st[ $cs ][1] / 1e7, 'y' => $st[ $cs ][2] / 1e7, 'v' => 0 ) ) ) );
		$par( 1, 2, $kar, $rola ); if ( ! $dvojica ) { foreach ( array( 1, 2 ) as $u ) { delete_user_meta( $u, 'mytn_spol' ); } } $GLOBALS['UID'] = 1; return rest( array( 'akcia' => 'hotovo', 'id' => $r['id'], 'hod' => array() ) );
	};
	$j1 = $ide( 0 ); over( "$id bez práce pomocníka: nezapíše sa a povie prečo", array( array( 'preco' => 1, 'rola' => $rola ), true, 0, true ), array( $j1['nezap'], $j1['peniaze'] > 0, $j1['uz'], in_array( $id, array_column( $j1['hlavne'], 'id' ), true ) ) );
	over( 'pomocník dostane správu', 1, (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_spravy WHERE komu = 2 AND typ = 'spolnic'" ) ); $wpdb->query( "DELETE FROM wp_mytn_spravy" );
	// po prvej jazde stúpne hráčovi príplatok za úroveň, preto druhá smie pridať pár percent rozdielu
	$j2 = $ide( 0, 'normalna', false ); over( 'hneď znova, odmena druhý raz nie, dvojica sa rozpadla', array( 2, true, 0, $j1['peniaze'] ), array( $j2['nezap']['preco'], $j2['peniaze'] < $j1['peniaze'] * 0.03, $j2['xp'], $j2['uz'] ) );
	$ma = (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 2' ); $j3 = $ide( 7 ); over( 'tretí raz s pomocníkom: zapíše sa, on má celú, vodič nič navyše', array( null, 0, $j1['peniaze'] + $j2['peniaze'] ), array( $j3['nezap'], $j3['peniaze'], (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 2' ) - $ma ) );
	over( 'zapísaná misia je až zajtra', true, str_contains( (string) $ide( 7 ), 'zajtra' ) );
	$wpdb->query( 'UPDATE wp_mytn_misie SET koniec = koniec - 172800000' ); $j4 = $ide( 7 ); over( 'ďalší deň plná odmena', array( $j1['peniaze'] + $j2['peniaze'], 0 ), array( $j4['peniaze'], $j4['uz'] ) );
}
over( 'iná misia nič', null, mytn_vojna_koniec( 1, 'hzvo1', $ms() ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
