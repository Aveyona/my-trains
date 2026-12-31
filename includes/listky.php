<?php
/**
 * My Trains: odmena sprievodcu za odhalené neplatné lístky.
 * V misii pre dvoch je zápis u vodiča v mytn_spol: lsd = číslo, z ktorého hra aj server vedia, na ktorom mieste je chybný lístok, lisp = { k = miesta, ktoré sa už rátali, n = odhalené, z = neprávom obvinení, t = kedy naposledy }.
 * Vypláca sa až s odmenou za dokončenú misiu, preto reštart, F5 ani druhé kliknutie nič nepridá. V službe mimo misie je lisp v mytn_spr a platí strop služby za hodinu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_LISTKY      = array( 'eur' => 150, 'vodic' => 50, 'chyba' => 100, 'naj' => 8, 'naj_sluzba' => 40, 'medzi' => 4000 ); // € sprievodcovi, € rušňovodičovi, € za neprávom obvineného, najviac podvodov na misiu a na službu, ms medzi dvomi
const MYTN_LISTKY_ROLE = array( 'sprievodca', 'usporiadatel', 'tunelar', 'agent' ); // tí v misii kontrolujú lístky
const MYTN_LISTKY_PODIEL = 22; // chybných zo sto, rovnako v src/listok-vlak.js

/** Je na mieste ($k = vozeň.sedadlo) chybný lístok? Rovnaký výpočet ako jePodvod() v src/listok-vlak.js. */
function mytn_listky_chybny( $seed, $k ) {
	$h = 2166136261;
	foreach ( str_split( $seed . ':' . $k ) as $c ) {
		$h = ( ( $h ^ ord( $c ) ) * 16777619 ) & 0xFFFFFFFF;
	}
	return ( $h >> 7 ) % 100 < MYTN_LISTKY_PODIEL;
}

/** Zapíše jeden lístok do stavu $d. Vráti nový stav alebo null, keď sa nemá rátať. */
function mytn_listky_zapis( $d, $seed, $k, $zle, $naj, $now ) {
	$l = ( $d['lisp'] ?? array() ) + array( 'k' => array(), 'n' => 0, 'z' => 0, 't' => 0 );
	if ( ! preg_match( '/^\d{1,2}\.\d{1,3}$/', $k ) || in_array( $k, $l['k'], true ) || count( $l['k'] ) >= 90 || $now - $l['t'] < MYTN_LISTKY['medzi'] || mytn_listky_chybny( $seed, $k ) === (bool) $zle ) {
		return null;
	}
	if ( ! $zle && $l['n'] >= $naj ) {
		return null;
	}
	$l['k'][]              = $k;
	$l[ $zle ? 'z' : 'n' ] = $l[ $zle ? 'z' : 'n' ] + 1;
	$l['t']                = $now;
	$d['lisp']             = $l;
	return $d;
}

/** Odmena za lístky: array( n, eur = sprievodcovi (môže byť aj záporná), vodic = rušňovodičovi ). */
function mytn_listky_suma( $d ) {
	$n = (int) ( $d['lisp']['n'] ?? 0 );
	return array( 'n' => $n, 'eur' => $n * MYTN_LISTKY['eur'] - (int) ( $d['lisp']['z'] ?? 0 ) * MYTN_LISTKY['chyba'], 'vodic' => $n * MYTN_LISTKY['vodic'] );
}

/** Akcia lispod: k = miesto, zle = 1 keď hráč obvinil cestujúceho s platným lístkom, misia = 1 keď hra ráta miesta podľa spoločnej misie. */
function mytn_listky_rest( $uid, $in, $now ) {
	$zle = fn( $t ) => new WP_Error( 'listky', $t, array( 'status' => 409 ) );
	$k   = (string) ( $in['k'] ?? '' );
	$z   = ! empty( $in['zle'] );
	if ( ! empty( $in['misia'] ) ) {
		$d = mytn_spol( $uid, $now );
		if ( ! $d || $d['vodic'] === $uid || ! in_array( $d['rola'], MYTN_LISTKY_ROLE, true ) ) {
			return $zle( 'V tejto misii lístky nekontroluješ.' );
		}
		$v = mytn_spol_meta( $d['vodic'] );
		$n = empty( $v['lsd'] ) ? null : mytn_listky_zapis( $v, $v['lsd'], $k, $z, MYTN_LISTKY['naj'], $now );
		if ( ! $n ) {
			return $zle( 'Tento lístok sa nezapočíta.' );
		}
		mytn_spol_uloz( $d['vodic'], $n );
		return array( 'ok' => true, 'misia' => 1, 'eur' => MYTN_LISTKY['eur'], 'naj' => MYTN_LISTKY['naj'], 'n' => $n['lisp']['n'] );
	}
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_spr', true ), true );
	if ( ! is_array( $d ) || empty( $d['od'] ) || $now - $d['od'] > 6 * 3600000 ) {
		return $zle( 'Služba sprievodcu už skončila.' );
	}
	$n = mytn_listky_zapis( $d, $d['od'], $k, $z, MYTN_LISTKY['naj_sluzba'], $now );
	if ( ! $n ) {
		return $zle( 'Tento lístok sa nezapočíta.' );
	}
	update_user_meta( $uid, 'mytn_spr', wp_json_encode( $n ) );
	return array( 'ok' => true, 'misia' => 0, 'eur' => MYTN_LISTKY['eur'], 'naj' => MYTN_LISTKY['naj_sluzba'], 'n' => $n['lisp']['n'] );
}
