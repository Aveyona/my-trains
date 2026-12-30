<?php
/**
 * My Trains: hráč ako sprievodca vo vlaku automatiky alebo iného hráča. Služba je v user meta mytn_spr, odmenu ráta server.
 * Lístky a cestujúci sú len v hre, preto server stráži oprávnenie, čas služby a strop odmeny za hodinu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_SPR = array( 'listok_eur' => 25, 'listok_xp' => 3, 'chyba_eur' => 20, 'stan_eur' => 150, 'stan_xp' => 15, 'strop' => 6000, 'na_listok' => 5000, 'na_stan' => 45000 );

/** Smie hráč pracovať ako sprievodca? Kurz je v includes/vycvik.php. */
function mytn_spr_smie( $uid ) {
	return function_exists( 'mytn_sprievodca_ma' ) && mytn_sprievodca_ma( $uid );
}

/** Odmena za službu: ( správne lístky, chyby, stanice, dĺžka v ms ) → array( eur, xp ). */
function mytn_spr_odmena( $ok, $zle, $stan, $ms ) {
	$c    = MYTN_SPR;
	$ok   = max( 0, min( (int) $ok, intdiv( (int) $ms, $c['na_listok'] ) ) );
	$stan = max( 0, min( (int) $stan, intdiv( (int) $ms, $c['na_stan'] ) ) );
	$eur  = max( 0, $ok * $c['listok_eur'] + $stan * $c['stan_eur'] - max( 0, (int) $zle ) * $c['chyba_eur'] );
	return array( $eur, $ok * $c['listok_xp'] + $stan * $c['stan_xp'] );
}

/** Akcie sprstart, sprkoniec, sprhlas (správa rušňovodičovi) a sprodp (jeho odpoveď). */
function mytn_sprievodca_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'spr', $t, array( 'status' => $s ) );
	};
	$a = $in['akcia'];
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_spr', true ), true );
	$d = is_array( $d ) ? $d : array();
	if ( 'sprodp' === $a ) { // rušňovodič odpovedá sprievodcovi, ktorý mu pred chvíľou písal
		$komu = (int) ( $in['komu'] ?? 0 );
		$s    = json_decode( (string) get_user_meta( $komu, 'mytn_spr', true ), true );
		if ( ! is_array( $s ) || ( $s['komu'] ?? 0 ) !== $uid || $now - ( $s['hlas'] ?? 0 ) > 300000 ) {
			return $zle( 'Sprievodca už vo vlaku nie je.' );
		}
		mytn_spol_sprava( $uid, $komu, 'sprodp', mb_substr( sanitize_text_field( (string) ( $in['text'] ?? '' ) ), 0, 200 ), empty( $in['ano'] ) ? 0 : 1, $now );
		return array( 'ok' => true );
	}
	if ( ! mytn_spr_smie( $uid ) ) {
		return $zle( 'Ako sprievodca môžeš pracovať po krátkom výcviku.', 403 );
	}
	if ( 'sprstart' === $a ) {
		$d = array( 'od' => $now, 'vlak' => preg_match( '/^[vh]\d{1,12}$/', (string) ( $in['vlak'] ?? '' ) ) ? $in['vlak'] : '', 'hod' => $d['hod'] ?? 0, 'dal' => $d['dal'] ?? 0 );
		if ( ! $d['vlak'] ) {
			return $zle( 'Tento vlak sa nenašiel.' );
		}
		update_user_meta( $uid, 'mytn_spr', wp_json_encode( $d ) );
		return array( 'ok' => true, 'id' => $now );
	}
	if ( empty( $d['od'] ) || $now - $d['od'] > 6 * 3600000 ) {
		return $zle( 'Služba sprievodcu už skončila.' );
	}
	if ( 'sprhlas' === $a ) {
		$komu = 'h' === $d['vlak'][0] ? (int) substr( $d['vlak'], 1 ) : 0;
		if ( ! $komu || $komu === $uid || $now - ( $d['hlas'] ?? 0 ) < 8000 ) {
			return $zle( 'Rušňovodičovi sa teraz nedá volať, skús to o chvíľu.' );
		}
		$d['hlas'] = $now;
		$d['komu'] = $komu;
		update_user_meta( $uid, 'mytn_spr', wp_json_encode( $d ) );
		mytn_spol_sprava( $uid, $komu, 'sprhlas', mb_substr( sanitize_text_field( (string) ( $in['text'] ?? '' ) ), 0, 200 ), -1, $now );
		return array( 'ok' => true );
	}
	// sprkoniec
	list( $eur, $xp ) = mytn_spr_odmena( $in['ok'] ?? 0, $in['zle'] ?? 0, $in['stan'] ?? 0, $now - $d['od'] );
	$hod = intdiv( $now, 3600000 );
	$dal = (int) ( ( $d['hod'] ?? 0 ) === $hod ? $d['dal'] : 0 );
	$eur = min( $eur, max( 0, MYTN_SPR['strop'] - $dal ) );
	update_user_meta( $uid, 'mytn_spr', wp_json_encode( array( 'hod' => $hod, 'dal' => $dal + $eur ) ) );
	if ( mytn_cheat( $uid ) ) {
		$eur = $xp = 0;
	} elseif ( $eur || $xp ) {
		mytn_pripis( $uid, $xp, $eur, 0, false, 'sprievodca', false );
	}
	return array( 'ok' => true, 'eur' => $eur, 'xp' => $xp );
}
