<?php
/**
 * My Trains: práca pomocníka navyše v misiách pre dvoch: prestaviť výhybku, prezrieť vlak a skontrolovať lístky. Robí ju vlastnou postavou (src/pomoc.js), dvojicu drží includes/spolocne.php.
 * Údaje sú u vodiča v mytn_spol: pom = { id = čas ponuky, k = druh, key = výhybka }, pomv = koľko úloh dostal, pomn = koľko ich urobil, poml = koľko lístkov skontroloval.
 * Výhybka je len práca vo dvojici, jazdnú cestu na serveri premávky nemení.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_POMOC_DRUHY = array( 'vyh', 'preh' );
const MYTN_POMOC_NAJ   = 4;      // úloh na jednu misiu
const MYTN_POMOC_NAJM  = 4000;   // ms, rýchlejšie sa úloha urobiť nedá
const MYTN_POMOC_DO    = 240000; // ms, potom úloha prepadne
const MYTN_POMOC_LIS   = 6;      // toľko lístkov je celá kontrola

/** Podiel práce navyše. Pomocník bez vlastnej práce má z nej celý podiel, ostatným len doplní, čo im chýba. */
function mytn_pomoc_podiel( $d ) {
	$n = (int) ( $d['pomn'] ?? 0 );
	if ( 'pomocnik' === $d['rola'] ) {
		return empty( $d['pomv'] ) ? 0.5 : min( 1, $n / $d['pomv'] ); // vlak cestou nikde nestál a prácu preto nedostal
	}
	return 0.1 * $n + 0.1 * min( 1, (int) ( $d['poml'] ?? 0 ) / MYTN_POMOC_LIS );
}

/** Údaje pre obe hry, $v = údaje vodiča. */
function mytn_pomoc_stav( $v ) {
	return array( 'pom' => $v['pom'] ?? null, 'pomn' => (int) ( $v['pomn'] ?? 0 ), 'pomv' => (int) ( $v['pomv'] ?? 0 ), 'poml' => (int) ( $v['poml'] ?? 0 ) );
}

/** Akcie pomstoj (vodič: vlak stojí a pomocník má prácu), pomhot (pomocník ju urobil), pomkon (vodič: úloha sa skončila bez neho) a pomlis (pomocník skontroloval lístok). */
function mytn_pomoc_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = fn( $t ) => new WP_Error( 'pomoc', $t, array( 'status' => 409 ) );
	$d   = mytn_spol( $uid, $now );
	$a   = $in['akcia'];
	$ved = in_array( $a, array( 'pomstoj', 'pomkon' ), true );
	if ( ! mytn_spol_volna( $d ) || ( $d['vodic'] === $uid ) !== $ved ) {
		return $zle( 'Túto úlohu robí druhý z vás.' );
	}
	$v   = mytn_spol_meta( $d['vodic'] );
	$u   = $v['pom'] ?? null;
	$von = function ( $v ) use ( $d, $uid, $now ) {
		mytn_spol_uloz( $d['vodic'], $v );
		return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
	};
	if ( 'pomkon' === $a ) {
		if ( $u && ! empty( $in['nic'] ) ) { // cestu dostal iný vlak alebo sa miesto nenašlo: pomocníkovi sa úloha neráta
			$v['pomv'] = max( 0, (int) ( $v['pomv'] ?? 0 ) - 1 );
		}
		$v['pom'] = null;
		return $von( $v );
	}
	if ( 'pomlis' === $a ) {
		if ( $now - (int) ( $v['pomt'] ?? 0 ) < 3000 ) {
			return $zle( 'Lístok si ešte ani nestihol prečítať.' );
		}
		$v['pomt'] = $now;
		$v['poml'] = min( 50, (int) ( $v['poml'] ?? 0 ) + 1 );
		return $von( $v );
	}
	$p = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $d['vodic'], $now - 40000 ) ), true ); // phpcs:ignore WordPress.DB
	if ( ! $p || abs( $p['v'] ) > 0.3 ) {
		return $zle( 'Vlak musí stáť.' );
	}
	if ( 'pomstoj' === $a ) {
		$k = (string) ( $in['k'] ?? '' );
		if ( ! in_array( $k, MYTN_POMOC_DRUHY, true ) || (int) ( $v['pomv'] ?? 0 ) >= MYTN_POMOC_NAJ || ( $u && $now - $u['id'] < MYTN_POMOC_DO ) ) {
			return $zle( 'Úloha pre pomocníka teraz nemôže začať.' );
		}
		$v['pom']  = array( 'id' => $now, 'k' => $k, 'key' => max( 0, (int) ( $in['key'] ?? 0 ) ) );
		$v['pomv'] = (int) ( $v['pomv'] ?? 0 ) + 1;
		return $von( $v );
	}
	if ( ! $u || (int) ( $in['id'] ?? 0 ) !== (int) $u['id'] || $now - $u['id'] > MYTN_POMOC_DO ) {
		return $zle( 'Táto úloha sa už skončila.' );
	}
	if ( $now - $u['id'] < MYTN_POMOC_NAJM ) {
		return $zle( 'Príliš rýchlo, skús to znova.' );
	}
	$v['pomn'] = (int) ( $v['pomn'] ?? 0 ) + 1;
	$v['pom']  = null;
	return $von( $v );
}
