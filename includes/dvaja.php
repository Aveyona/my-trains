<?php
/**
 * My Trains: misia pre dvoch, rušňovodič a sprievodca. Dvojicu drží includes/spolocne.php (rola sprievodca), tu sú udalosti, na ktoré reagujú obaja.
 * Priebeh je u vodiča v mytn_spol: ud = { k, i, od, t, seed, zle }, hist = čo už bolo, hot = vyriešené, zleh = vyriešené s chybou, lis = správne lístky.
 * Kroky sú v poradí: s = sprievodca, S = sprievodca a vlak pritom stojí, r = rušňovodič, R = rušňovodič a vlak pritom stojí v stanici. Rovnaké sú v src/dvaja.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_DVAJA      = array(
	'listok'    => 'srRS',
	'zachranna' => 'Sr',
	'lekar'     => 'ssr',
	'dieta'     => 'rssr',
	'dvere'     => 'Sr',
	'kufor'     => 'ssrRS',
	'presne'    => 'srr',
	'svetlo'    => 'srrs',
	'vozik'     => 'SSr',
	'macka'     => 'sssr',
);
const MYTN_DVAJA_NAJ  = 2; // udalostí na jednu misiu
const MYTN_DVAJA_MEDZ = 180000; // ms medzi udalosťami
const MYTN_DVAJA_DO   = 900000; // ms, potom sa nevyriešená udalosť skončí
const MYTN_DVAJA_LIS  = 15; // toľko správnych lístkov je celá kontrola

/** Podiel práce sprievodcu 0 až 1: polovica lístky, polovica udalosti. Keď žiadna udalosť neprišla, rátajú sa len lístky. */
function mytn_dvaja_podiel( $d ) {
	$l = min( 1, (int) ( $d['lis'] ?? 0 ) / MYTN_DVAJA_LIS );
	$n = count( $d['hist'] ?? array() );
	return $n ? 0.5 * $l + 0.5 * min( 1, ( (int) ( $d['hot'] ?? 0 ) - 0.5 * (int) ( $d['zleh'] ?? 0 ) ) / $n ) : $l;
}

/** Údaje pre hru, $v = údaje vodiča. */
function mytn_dvaja_stav( $v, $now ) {
	$u = $v['ud'] ?? null;
	return array( 'ud' => $u && $now - $u['od'] < MYTN_DVAJA_DO ? array( 'k' => $u['k'], 'i' => $u['i'], 'seed' => $u['seed'], 'zle' => $u['zle'], 'id' => $u['od'] ) : null, 'hist' => $v['hist'] ?? array(), 'hot' => (int) ( $v['hot'] ?? 0 ), 'lis' => (int) ( $v['lis'] ?? 0 ), 'tu' => $now - ( $v['tu'] ?? 0 ) < 75000 ? 1 : 0 );
}

/** Nová misia vodiča: všetko sa ráta odznova. */
function mytn_dvaja_nova( $d ) {
	unset( $d['ud'], $d['hist'], $d['hot'], $d['zleh'], $d['lis'], $d['ods'], $d['lisp'], $d['lsd'] );
	return $d;
}

/** Akcie dvudal (vodič: začala sa udalosť), dvkrok (hotový krok), dvchyba (vlak sa pohol, keď nemal) a dvlis (sprievodca je vo vlaku, n = počet správnych lístkov). */
function mytn_dvaja_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'dvaja', $t, array( 'status' => $s ) );
	};
	$d = mytn_spol( $uid, $now );
	if ( ! $d || 'sprievodca' !== $d['rola'] ) {
		return $zle( 'Táto misia je pre rušňovodiča so sprievodcom.' );
	}
	$ved = $d['vodic'];
	$ja  = $ved === $uid;
	$v   = $ja ? $d : mytn_spol_meta( $ved );
	$a   = $in['akcia'];
	$u   = $v['ud'] ?? null;
	if ( $u && $now - $u['od'] >= MYTN_DVAJA_DO ) {
		$u = null;
	}
	$von = function ( $v ) use ( $ved, $uid, $now ) {
		mytn_spol_uloz( $ved, $v );
		return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
	};
	if ( 'dvlis' === $a ) {
		if ( $ja ) {
			return $zle( 'Lístky kontroluje sprievodca.' );
		}
		$v['tu']  = $now; // sprievodca je vo vlaku
		$v['ods'] = $v['ods'] ?? $now;
		$v['lis'] = max( (int) ( $v['lis'] ?? 0 ), min( (int) ( $in['n'] ?? 0 ), 3 + intdiv( $now - max( $v['od'], $v['ods'] ), 5000 ) ) );
		return $von( $v );
	}
	if ( 'dvudal' === $a ) {
		$k = (string) ( $in['typ'] ?? '' );
		$h = $v['hist'] ?? array();
		if ( ! $ja || ! isset( MYTN_DVAJA[ $k ] ) || $u || in_array( $k, $h, true ) || count( $h ) >= MYTN_DVAJA_NAJ || ( $h && $now - ( $v['udk'] ?? 0 ) < MYTN_DVAJA_MEDZ ) ) {
			return $zle( 'Udalosť teraz nemôže začať.' );
		}
		$h[]       = $k;
		$v['hist'] = $h;
		$v['ud']   = array( 'k' => $k, 'i' => 0, 'od' => $now, 't' => $now, 'seed' => wp_rand( 0, 9999 ), 'zle' => 0 );
		return $von( $v );
	}
	if ( ! $u || ( isset( $in['id'] ) && (int) $in['id'] !== $u['od'] ) ) {
		return $zle( 'Táto udalosť sa už skončila.' );
	}
	if ( 'dvchyba' === $a ) {
		$u['zle'] = 1;
		$v['ud']  = $u;
		return $von( $v );
	}
	// dvkrok
	$kr = MYTN_DVAJA[ $u['k'] ];
	$c  = $kr[ $u['i'] ];
	if ( (int) ( $in['i'] ?? -1 ) !== $u['i'] || ( 'r' === strtolower( $c ) ) !== $ja ) {
		return $zle( 'Tento krok robí ' . ( 'r' === strtolower( $c ) ? 'rušňovodič.' : 'sprievodca.' ) );
	}
	if ( $now - $u['t'] < 1200 ) {
		return $zle( 'Príliš rýchlo, skús to znova.' );
	}
	if ( 'R' === $c || 'S' === $c ) {
		$p = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $ved, $now - 40000 ) ), true ); // phpcs:ignore WordPress.DB
		if ( ! $p || abs( $p['v'] ) > 0.3 || ( 'R' === $c && (int) $p['stoji'] < 0 ) ) {
			return $zle( 'R' === $c ? 'Vlak ešte nestojí v stanici.' : 'Vlak musí stáť, počkaj, kým zastaví.' );
		}
	}
	++$u['i'];
	$u['t'] = $now;
	if ( $u['i'] >= strlen( $kr ) ) {
		$v['hot'] = (int) ( $v['hot'] ?? 0 ) + 1;
		$v['zleh'] = (int) ( $v['zleh'] ?? 0 ) + ( $u['zle'] ? 1 : 0 );
		$v['udk'] = $now;
		$v['ud']  = null;
	} else {
		$v['ud'] = $u;
	}
	return $von( $v );
}
