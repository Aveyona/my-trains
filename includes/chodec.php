<?php
/**
 * My Trains: kde hráč naposledy skončil ako postava, aby mohol neskôr pokračovať z toho istého miesta aj na inom zariadení.
 * Stav je v user meta mytn_chodec, zapisuje sa priebežne zo spojenia (kľúč kde) a akciou chodec. V hre je to src/chodec.js.
 * p = dĺžka, šírka, nadmorská výška, natočenie; k = vlak (g345 alebo h12) alebo ''; m = vozeň, x, z, sedí, časť jednotky; gv = vlak z poriadku, ktorý vedie hráč;
 * c = názov vlaku, kon = konečná stanica, lis = lístok do stanice (odkiaľ, kam, príchod, cena, platí v tomto vlaku).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_CHODEC_MS = 10000; // v tom istom vlaku alebo vonku sa zapisuje najviac raz za 10 s

/** Pole n čísel z hry, alebo null. */
function mytn_chodec_cisla( $a, $n ) {
	if ( ! is_array( $a ) || count( $a ) !== $n || array_keys( $a ) !== range( 0, $n - 1 ) ) {
		return null;
	}
	foreach ( $a as $x ) {
		if ( ( ! is_int( $x ) && ! is_float( $x ) ) || ! is_finite( $x ) ) {
			return null;
		}
	}
	return $a;
}

/** Vyčistí stav z hry, alebo vráti null, keď nedáva zmysel. */
function mytn_chodec_cisti( $d ) {
	$p = mytn_chodec_cisla( $d['p'] ?? null, 4 );
	if ( ! $p || $p[0] < 16 || $p[0] > 23.5 || $p[1] < 47 || $p[1] > 50.5 ) {
		return null;
	}
	$k = is_string( $d['k'] ?? null ) && preg_match( '/^[gh][0-9]{1,10}$/D', $d['k'] ) ? $d['k'] : '';
	$m = $k ? mytn_chodec_cisla( $d['m'] ?? null, 5 ) : null;
	$l = mytn_chodec_cisla( $d['lis'] ?? null, 5 );
	$t = function ( $x ) {
		return is_string( $x ) ? mb_substr( sanitize_text_field( $x ), 0, 60 ) : '';
	};
	return array(
		'p'   => array( round( $p[0], 6 ), round( $p[1], 6 ), round( max( -200, min( 3000, $p[2] ) ), 2 ), round( fmod( $p[3], 6.2832 ), 2 ) ),
		'k'   => $k,
		'm'   => $m ? array( max( 0, min( 60, (int) $m[0] ) ), round( max( -3, min( 3, $m[1] ) ), 2 ), round( max( -40, min( 40, $m[2] ) ), 2 ), $m[3] ? 1 : 0, max( 0, min( 9, (int) $m[4] ) ) ) : null,
		'gv'  => $k ? max( 0, (int) ( is_numeric( $d['gv'] ?? null ) ? $d['gv'] : 0 ) ) : 0,
		'c'   => $k ? $t( $d['c'] ?? '' ) : '',
		'kon' => $k ? $t( $d['kon'] ?? '' ) : '',
		'lis' => $l ? array( (int) $l[0], (int) $l[1], (int) $l[2], max( 0, min( 999, (int) $l[3] ) ), $l[4] ? 1 : 0 ) : null,
	);
}

/** Zapíše, kde postava je. Bez zmeny vlaku a lístka najviac raz za MYTN_CHODEC_MS, $hned = hráč práve odchádza. */
function mytn_chodec_zapis( $uid, $d, $now, $hned = false ) {
	$n = is_array( $d ) ? mytn_chodec_cisti( $d ) : null;
	if ( ! $n ) {
		return false;
	}
	$s = json_decode( (string) get_user_meta( $uid, 'mytn_chodec', true ), true );
	if ( ! $hned && is_array( $s ) && $s['k'] === $n['k'] && ( $s['lis'][1] ?? -1 ) === ( $n['lis'][1] ?? -1 ) && $now - $s['t'] < MYTN_CHODEC_MS ) {
		return false;
	}
	update_user_meta( $uid, 'mytn_chodec', wp_slash( wp_json_encode( array( 't' => $now ) + $n, JSON_UNESCAPED_UNICODE ) ) );
	return true;
}

/** Kde postava skončila, alebo null. Lístok sa vráti, len keď ho hráč podľa servera naozaj ešte má. */
function mytn_chodec( $uid, $now ) {
	$s = json_decode( (string) get_user_meta( $uid, 'mytn_chodec', true ), true );
	if ( ! is_array( $s ) || empty( $s['p'] ) ) {
		return null;
	}
	$c = json_decode( (string) get_user_meta( $uid, 'mytn_cesta', true ), true );
	if ( ! empty( $s['lis'] ) && ( ! is_array( $c ) || (int) $c['do'] !== $s['lis'][1] || $now - (int) $c['od'] >= 12 * 3600000 ) ) {
		$s['lis'] = null;
	}
	if ( $s['k'] && function_exists( 'mytn_vyhodeny' ) && mytn_vyhodeny( $uid, $s['k'], $now ) ) {
		$s['vyh'] = 1; // sprievodca ho z tohto vlaku vyhodil
	}
	return $s;
}

/** Akcia chodec: s údajom d ho najprv zapíše, vždy vráti platný stav. */
function mytn_chodec_rest( $uid, $in, $now ) {
	if ( isset( $in['d'] ) ) {
		mytn_chodec_zapis( $uid, $in['d'], $now, true );
	}
	return array( 'ok' => true, 'chodec' => mytn_chodec( $uid, $now ) );
}
