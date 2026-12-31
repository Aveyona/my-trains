<?php
/**
 * Misia s viacerými krokmi na skutočnom kóde servera: kroky zapisuje server, za všetky je odmena vyššia, krok sa počíta raz.
 * Spustenie z priečinka my-trains: php tools/skusky/kroky.php (treba pdo_sqlite)
 */
require __DIR__ . '/server-zaklad.php';
foreach ( $INIT[10] as $f ) { if ( 'misie-editor.php' === basename( ( new ReflectionFunction( $f ) )->getFileName() ) ) { $f(); } } // pridá pripravené sady misií
$V = mytn_misie_moje()['hlavne'];
$K = array_filter( $V, fn( $m ) => $m['kroky'] );
over( 'misie s krokmi v pripravenej sade', array(), array_diff( array( 'hzenich', 'hobraz1', 'hzoo001', 'htrafo1', 'hpripoj', 'hprvyde', 'hburka1', 'hzavory', 'hdarca1', 'hvlakved', 'htatran1', 'hdievca1', 'hclovek1', 'hdymrus', 'huzovka1', 'hlavina', 'hujdeny1', 'htaska01', 'hiskry01', 'hkamene1', 'hkable01', 'hvyhybky', 'hspieva1' ), array_keys( $K ) ) );
foreach ( $K as $k => $m ) { over( "$k: všetky úlohy existujú", count( $m['bocne'] ), count( mytn_misia_kroky( array( 'vl' => $k ) ) ) ); }
$z = array_key_first( array_filter( $st, fn( $s ) => 'Ružomberok' === $s[0] ) );
$c = array_key_first( array_filter( $st, fn( $s ) => 'Vrútky' === $s[0] ) );
/** jazda so splnením úloh $U v tomto poradí; vráti odpoveď servera v cieli */
function jazda( $id, $druh, $U, $obt = 'normalna', $noc = 0, $nic = array() ) {
	global $wpdb, $st, $z, $c, $META;
	unset( $META[1] );
	foreach ( array( 'profil', 'misie', 'hraci' ) as $t ) { $wpdb->query( "DELETE FROM wp_mytn_$t" ); }
	$now = (int) round( microtime( true ) * 1000 );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $now, 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0 ) ) ) );
	$p = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $druh, 'zac' => $z, 'ciel' => $c, 'plan' => $now + 9e6, 'vlastna' => $id, 'obt' => $obt, 'noc' => $noc ) + ( empty( $GLOBALS['VA'] ) ? array() : array( 'va' => $GLOBALS['VA'] ) ) );
	$o = array();
	foreach ( $U as $u ) {
		rest( array( 'akcia' => 'udalostzac', 'typ' => $u, 'st' => $c ) );
		$s = json_decode( get_user_meta( 1, 'mytn_udalost', true ), true );
		$s['t'] -= 200;
		update_user_meta( 1, 'mytn_udalost', json_encode( $s ) );
		$o[] = ! is_wp_error( rest( array( 'akcia' => 'udalost', 'typ' => $u ) ) );
	}
	$dl = strlen( (string) $wpdb->get_var( 'SELECT data FROM wp_mytn_misie WHERE id = ' . $p['id'] ) );
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $now - 7200000 ) );
	if ( $noc ) { // začiatok jazdy sa posunie tak, aby bola aspoň polovica v noci
		$od = $now - 7200000;
		while ( mytn_noc_ms( $od, $now ) < ( $now - $od ) * 0.51 && $now - $od < 2e8 ) { $od -= 600000; }
		$q = json_decode( $wpdb->get_var( 'SELECT data FROM wp_mytn_misie WHERE id = ' . $p['id'] ), true );
		$GLOBALS['vnoci'] = ! empty( $q['noc'] ) && mytn_noc_ms( $od, $now ) * 2 >= $now - $od;
		$wpdb->update( 'wp_mytn_misie', array( 'data' => json_encode( array( 'noc' => $od ) + $q ) ), array( 'id' => $p['id'] ) );
	}
	return array( $o, rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array(), 'noc' => $noc, 'nic' => $nic ) ), $dl );
}
$U = $K['hzenich']['bocne'];
$a = jazda( 'hzenich', 'osobak', array() );
over( 'bez úloh', array( 0, 3, 0 ), $a[1]['kroky'] );
$b = jazda( 'hzenich', 'osobak', $U );
over( 'tri úlohy hneď po sebe server uzná', array( true, true, true ), $b[0] );
over( 'všetky splnené', array( 3, 3, 0 ), $b[1]['kroky'] );
echo "bez úloh {$a[1]['peniaze']} €, so všetkými {$b[1]['peniaze']} €, násobky ", $a[1]['mes'], ' ', $b[1]['mes'], "\n";
over( 'odmena za jazdu je o štvrtinu vyššia', true, abs( $b[1]['peniaze'] / ( 1 + $b[1]['priplatok'] / 100 ) - $a[1]['peniaze'] / ( 1 + $a[1]['priplatok'] / 100 ) * 1.25 ) <= 3 );
over( 'údaje misie sa zmestia do stĺpca', true, $b[2] < 150 );
$den = jazda( 'hzenich', 'osobak', array(), 'lahka' );
$noc = jazda( 'hzenich', 'osobak', $U, 'narocna', 1 );
if ( $vnoci ) {
	$cist = fn( $q ) => $q[1]['peniaze'] / ( 1 + $q[1]['priplatok'] / 100 );
	over( 'náročná 5×, všetky úlohy 1,25× a noc 1,4× sa násobia', true, abs( $cist( $noc ) / $cist( $den ) - 5 * 1.25 * 1.4 ) < 0.05 );
	over( 'XP zvýšia len úlohy, obtiažnosť a noc nie', $b[1]['xp'], $noc[1]['xp'] );
}
$b = jazda( 'hzenich', 'osobak', array( $U[0], $U[0] ) );
over( 'ten istý krok dvakrát: druhý raz platí bežný odstup', array( array( true, false ), array( 1, 3, 0 ) ), array( $b[0], $b[1]['kroky'] ) );
over( 'neúplné kroky odmenu nezvyšujú', $a[1]['peniaze'], $b[1]['peniaze'] );
$n = jazda( 'hzenich', 'osobak', array( $U[0], $U[1] ), 'normalna', 0, array( $U[2] ) );
over( 'úloha, ktorá sa nedala zadať, sa neráta a bonus ostane', array( array( 2, 2, 1 ), true ), array( $n[1]['kroky'], abs( $n[1]['peniaze'] / ( 1 + $n[1]['priplatok'] / 100 ) - $a[1]['peniaze'] / ( 1 + $a[1]['priplatok'] / 100 ) * 1.25 ) <= 3 ) );
$n = jazda( 'hzenich', 'osobak', array( $U[0] ), 'normalna', 0, array( $U[0], $U[2] ) );
over( 'splnená sa nevynechá, nesplnená bonus zruší', array( 1, 2, 1 ), $n[1]['kroky'] );
$n = jazda( 'hzenich', 'osobak', array(), 'normalna', 0, $U );
over( 'bez jedinej splnenej úlohy bonus nie je', array( null, $a[1]['peniaze'] ), array( $n[1]['kroky'], $n[1]['peniaze'] ) );
// variácie: každá má existujúce úlohy s porovnateľnou odmenou, server uzná kroky vybranej variácie a jazdu zaplatí ako základnú misiu
$J = array( 'eur' => array_map( fn( $q ) => $q[1], MYTN_UDALOSTI ), 'xp' => array_map( fn( $q ) => $q[0], MYTN_UDALOSTI ) );
$B = mytn_misie_moje()['bocne'];
foreach ( $K as $k => $m ) {
	over( "$k: má aspoň dve variácie bez podmienky času", true, in_array( $k, MYTN_HANDLOVA, true ) || isset( MYTN_LEJ_MISIE[ $k ] ) || isset( MYTN_LEV[ $k ] ) || in_array( $k, MYTN_FAN, true ) || in_array( $k, MYTN_CIERNA, true ) || in_array( $k, MYTN_CADCA, true ) || preg_match( "/^h(hut|men)/", $k ) || 0 === strpos( $k, "hmon" ) || preg_match( "/^h(krm|spv|siz)/", $k ) || 0 === strpos( $k, "hpst" ) || 0 === strpos( $k, "hboh" ) || 0 === strpos( $k, "hvko" ) || 0 === strpos( $k, "hpie" ) || 0 === strpos( $k, "hsvi" ) || 0 === strpos( $k, "hcuk" ) || 0 === strpos( $k, "hlad" ) || 0 === strpos( $k, "hpil" ) || 0 === strpos( $k, "hhri" ) || 0 === strpos( $k, "htep" ) || 0 === strpos( $k, "hkys" ) || 0 === strpos( $k, "hkos" ) || 0 === strpos( $k, "hkro" ) || 0 === strpos( $k, "hmag" ) || 0 === strpos( $k, "hram" ) || 0 === strpos( $k, "hzil" ) || 0 === strpos( $k, "htau" ) || 0 === strpos( $k, "hnm" ) || 0 === strpos( $k, "hbyt" ) || 0 === strpos( $k, "hsla" ) || 0 === strpos( $k, "hkon" ) || 0 === strpos( $k, "hpbs" ) || 0 === strpos( $k, "hkub" ) || 0 === strpos( $k, "hlie" ) || 0 === strpos( $k, "hpuc" ) || 0 === strpos( $k, "htsk" ) || 0 === strpos( $k, "htrf" ) || 0 === strpos( $k, "htur" ) || 0 === strpos( $k, "hsuc" ) || 0 === strpos( $k, "hdnv" ) || 0 === strpos( $k, "hvar" ) || 0 === strpos( $k, "hvru" ) || 0 === strpos( $k, "hpez" ) || 0 === strpos( $k, "htrn" ) || preg_match( "/^h(kov|skl)/", $k ) || 0 === strpos( $k, "hrac" ) || 0 === strpos( $k, "hkna" ) || preg_match( "/^h(dyn|nmt)/", $k ) || preg_match( "/^h(leo|vaz)/", $k ) /* príbeh s pevnými miestami */ || count( array_filter( $m['var'], fn( $v ) => '' === $v['kedy'] ) ) >= 2 );
	foreach ( $m['var'] as $i => $v ) {
		if ( 'hkna2' === $k ) { over( 'hkna2: druhá obmena má navyše povrazy', array( 2, 3, 3 ), array( count( $m['bocne'] ), count( $v['bocne'] ), count( mytn_misia_kroky( array( 'vl' => $k, 'va' => $i + 1 ) ) ) ) ); continue; }
		over( "$k/{$v['n']}: všetky úlohy existujú", array( count( $m['bocne'] ), count( $m['bocne'] ) ), array( count( $v['bocne'] ), count( mytn_misia_kroky( array( 'vl' => $k, 'va' => $i + 1 ) ) ) ) );
		foreach ( array( 'eur', 'xp' ) as $q ) {
			$sum = fn( $l ) => array_sum( array_map( fn( $u ) => $B[ $u ][ $q ] ?? $J[ $q ][ $u ], $l ) );
			over( "$k/{$v['n']}: odmena $q", true, abs( $sum( $v['bocne'] ) - $sum( $m['bocne'] ) ) <= 0.1 * $sum( $m['bocne'] ) );
		}
	}
}
$VA = 1;
$w  = jazda( 'hzenich', 'rychlik', $K['hzenich']['var'][0]['bocne'] );
over( 'variácia: jej úlohy sa počítajú', array( 3, 3, 0 ), $w[1]['kroky'] );
over( 'variácia s iným druhom vlaku zaplatí rovnako', true, abs( $w[1]['peniaze'] / ( 1 + $w[1]['priplatok'] / 100 ) - $a[1]['peniaze'] / ( 1 + $a[1]['priplatok'] / 100 ) * 1.25 ) <= 3 );
over( 'údaje variácie sa zmestia do stĺpca', true, $w[2] < 160 );
over( 'server si pamätá poslednú variáciu', array( 'hzenich' => 1 ), mytn_var_posledne( 1 ) );
over( 'základný druh vlaku vo variácii neprejde', true, is_wp_error( mytn_hlavna_over( 1, 'hzenich', 'osobak', $z, $c, 40, 1 ) ) );
over( 'neznáma variácia neprejde', true, is_wp_error( mytn_hlavna_over( 1, 'hzenich', 'osobak', $z, $c, 40, 9 ) ) );
$VA = 0;
// web, kde už päť sád je a správca misiu upravil: pribudnú len variácie
$q = mytn_misie_moje();
foreach ( $q['hlavne'] as $id => $m ) { unset( $q['hlavne'][ $id ]['var'] ); }
$q['hlavne']['hzenich']['nazov'] = 'Moja svadba';
unset( $q['hlavne']['hzoo001'], $q['bocne']['xprsten'] );
update_option( 'mytn_misie_moje', $q );
update_option( 'mytn_misie_zaklad', 5 ); update_option( 'mytn_misie_sady', '' );
foreach ( $INIT[10] as $f ) { if ( 'misie-editor.php' === basename( ( new ReflectionFunction( $f ) )->getFileName() ) ) { $f(); } }
$q = mytn_misie_moje();
over( 'správcova zmena ostala, variácie pribudli, zmazaná misia sa nevrátila', array( 'Moja svadba', 2, false, true ), array( $q['hlavne']['hzenich']['nazov'], count( $q['hlavne']['hzenich']['var'] ), isset( $q['hlavne']['hzoo001'] ), isset( $q['bocne']['xprsten'] ) ) );
$o = mytn_misie_moje();
$o['hlavne']['hzenich']['bocne'][2] = 'xsrnka';
update_option( 'mytn_misie_moje', $o );
over( 'v ľahkej sa úloha s prekážkou nepočíta', array( 0, 2, 0 ), jazda( 'hzenich', 'osobak', array(), 'lahka' )[1]['kroky'] );
$q = mytn_hlavna_clean( $K['hobraz1'] );
over( 'uloženie v administrácii nič nestratí', $K['hobraz1'], $q );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
