<?php
/**
 * My Trains: stáli cestujúci. Kde v príbehu hráč je, je v user meta mytn_stali: { id: { k: krok, t: čas, tr: vlak, d: čísla } }.
 * Texty sú v src/stali-pribehy.js, server stráži poradie krokov, prestávku medzi stretnutiami a odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_STALI = array( 'ludia' => array( 'ema' => -1, 'jozef' => 1, 'matej' => -1, 'hana' => 1 ), 'kroky' => 4, 'pauza' => 600000, 'xp' => 20, 'xp_koniec' => 100 ); // ludia: id => ktorý krok je úloha, -1 = žiadny

function mytn_stali_stav( $uid ) {
	$p = json_decode( (string) get_user_meta( $uid, 'mytn_stali', true ), true );
	$o = array();
	foreach ( MYTN_STALI['ludia'] as $id => $u ) {
		$q         = is_array( $p ) && isset( $p[ $id ] ) && is_array( $p[ $id ] ) ? $p[ $id ] : array();
		$o[ $id ] = array( 'k' => (int) ( $q['k'] ?? 0 ), 't' => (int) ( $q['t'] ?? 0 ), 'tr' => (string) ( $q['tr'] ?? '' ), 'd' => array_map( 'intval', (array) ( $q['d'] ?? array() ) ) );
	}
	return $o;
}

/** Koľko ms ešte treba čakať na ďalšie stretnutie; úloha sa dá robiť hneď. */
function mytn_stali_cakaj( $id, $q, $now ) {
	return ! $q['k'] || MYTN_STALI['ludia'][ $id ] === $q['k'] ? 0 : max( 0, $q['t'] + MYTN_STALI['pauza'] - $now );
}

function mytn_stali_odpoved( $s, $now, $xp = 0 ) {
	foreach ( $s as $id => $q ) {
		$s[ $id ]['cakaj'] = mytn_stali_cakaj( $id, $q, $now );
		unset( $s[ $id ]['t'] );
	}
	return array( 'S' => $s, 'xp' => $xp );
}

/** Akcie stalinfo a stalkrok. */
function mytn_stali_rest( $uid, $in, $now ) {
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'stali', $t, array( 'status' => $s ) );
	};
	$s = mytn_stali_stav( $uid );
	if ( 'stalinfo' === $in['akcia'] ) {
		return mytn_stali_odpoved( $s, $now );
	}
	$id = is_string( $in['id'] ?? null ) ? $in['id'] : '';
	if ( ! isset( $s[ $id ] ) ) {
		return $zle( 'Tento cestujúci sa nenašiel.', 400 );
	}
	$q  = $s[ $id ];
	$tr = is_string( $in['tr'] ?? null ) ? substr( preg_replace( '/[^a-z0-9]/i', '', $in['tr'] ), 0, 24 ) : '';
	if ( (int) ( $in['k'] ?? -1 ) !== $q['k'] || $q['k'] >= MYTN_STALI['kroky'] ) {
		return $zle( 'Tento rozhovor už prebehol.' );
	}
	if ( '' === $tr || mytn_stali_cakaj( $id, $q, $now ) || ( MYTN_STALI['ludia'][ $id ] !== $q['k'] && $q['tr'] === $tr ) ) {
		return $zle( 'Príbeh pokračuje až v inom vlaku, najskôr o desať minút.' );
	}
	foreach ( array_slice( (array) ( $in['d'] ?? array() ), 0, 4 ) as $c ) {
		$q['d'][] = max( 0, min( 9, (int) $c ) );
	}
	$q['k']++;
	$q['t']   = $now;
	$q['tr']  = $tr;
	$s[ $id ] = $q;
	update_user_meta( $uid, 'mytn_stali', wp_slash( wp_json_encode( $s ) ) );
	$xp = mytn_cheat( $uid ) ? 0 : ( $q['k'] >= MYTN_STALI['kroky'] ? MYTN_STALI['xp_koniec'] : MYTN_STALI['xp'] );
	if ( $xp ) {
		mytn_pripis( $uid, $xp, 0, 0, false, 'cesta', false );
	}
	return mytn_stali_odpoved( $s, $now, $xp );
}
