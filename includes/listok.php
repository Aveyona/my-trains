<?php
/**
 * My Trains: cesta s cieľom. Cestujúci si kúpi lístok, po príchode do cieľovej stanice dostane XP a za prvú návštevu pečiatku.
 * Lístok na čas (akcia cescas) platí hodinu v každom vlaku bez ohľadu na smer, jeho koniec v ms je v user meta mytn_listok_cas.
 * Lístok je v user meta mytn_cesta, pečiatky (názvy staníc) v mytn_peciatky. Server ráta cenu a stráži, či cesta mohla toľko trvať.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_CESTA = array( 'zaklad' => 1, 'km_eur' => 0.06, 'xp' => 5, 'xp_km' => 0.2, 'xp_max' => 60, 'xp_nova' => 25, 'xp_miesto' => 5, 'vmax' => 200, 'min' => 60000, 'strop' => 300, 'lozko' => 12, 'hod_eur' => 6, 'hod_max' => 5 ); // hod_eur = lístok na hodinu, hod_max = najviac hodín dopredu, strop = najviac XP za hodinu, lozko = príplatok v €

/** Cena lístka v € podľa kilometrov. */
function mytn_cesta_cena( $km ) {
	return max( 1, (int) round( MYTN_CESTA['zaklad'] + $km * MYTN_CESTA['km_eur'] ) );
}

/** Najkratší možný čas cesty v ms; $km od najbližšej zastávky, lebo nastúpiť sa dá aj uprostred úseku. */
function mytn_cesta_cas( $km ) {
	return max( MYTN_CESTA['min'], (int) ( $km / MYTN_CESTA['vmax'] * 3600000 ) );
}

function mytn_peciatky( $uid ) {
	$p = json_decode( (string) get_user_meta( $uid, 'mytn_peciatky', true ), true );
	return is_array( $p ) ? $p : array();
}

/** Do kedy (ms) platí hráčovi lístok na čas; 0 = žiadny nemá alebo už skončil. */
function mytn_listok_cas( $uid, $now ) {
	$do = (int) get_user_meta( $uid, 'mytn_listok_cas', true );
	return $do > $now ? $do : 0;
}

/** Akcia cescas: s kup = 1 kúpi hodinu jazdy (platný lístok predĺži), bez neho len povie cenu a koľko ms ešte zostáva. */
function mytn_listok_cas_rest( $uid, $in, $now ) {
	$do  = mytn_listok_cas( $uid, $now );
	$eur = MYTN_CESTA['hod_eur'];
	if ( ! empty( $in['kup'] ) ) {
		$do = max( $do, $now ) + 3600000;
		if ( $do - $now > MYTN_CESTA['hod_max'] * 3600000 ) {
			return new WP_Error( 'cesta', 'Lístok na čas máš kúpený na dosť dlho dopredu.', array( 'status' => 409 ) );
		}
		mytn_profil_zaloz( $uid );
		if ( ! mytn_zaplat( $uid, $eur, 'ine', 'Lístok na 1 hodinu jazdy' ) ) {
			return new WP_Error( 'cesta', 'Na lístok nemáš dosť peňazí.', array( 'status' => 409 ) );
		}
		update_user_meta( $uid, 'mytn_listok_cas', (string) $do );
	}
	return array( 'ok' => true, 'eur' => $eur, 'zost' => max( 0, $do - $now ) ) + ( empty( $in['kup'] ) ? array() : array( 'profil' => mytn_profil( $uid ) ) );
}

/** Akcie cesinfo (ceny a pečiatky), cesstart (kúpa lístka) a ceskoniec (príchod do cieľa). */
function mytn_listok_rest( $uid, $in, $now ) {
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'cesta', $t, array( 'status' => $s ) );
	};
	if ( 'cescas' === $in['akcia'] && function_exists( 'mytn_urad_ma' ) && mytn_urad_ma( $uid ) ) { // policajt cestuje zadarmo, lístok na čas má stále
		return array( 'zost' => 86400000, 'eur' => 0, 'pol' => 1, 'ok' => true );
	}
	if ( 'cescas' === $in['akcia'] ) {
		return mytn_listok_cas_rest( $uid, $in, $now );
	}
	$s = mytn_stanice_siet();
	$z = (int) ( $in['z'] ?? -1 );
	$p = mytn_peciatky( $uid );
	if ( 'cesinfo' === $in['akcia'] ) {
		$st = array_slice( array_map( 'intval', (array) ( $in['st'] ?? array() ) ), 0, 4 );
		if ( ! isset( $s[ $z ] ) || ! $st || array_diff( $st, array_keys( $s ) ) ) {
			return $zle( 'Táto stanica sa nenašla.', 400 );
		}
		$bol = array_values( array_filter( $st, function ( $c ) use ( $s, $p ) {
			return isset( $p[ $s[ $c ][0] ] );
		} ) );
		return array( 'ceny' => array_map( function ( $c ) use ( $z ) {
			return mytn_cesta_cena( mytn_trasa_km( $z, $c ) );
		}, $st ), 'bol' => $bol, 'pec' => count( $p ), 'vsetkych' => count( $s ), 'lozko' => MYTN_CESTA['lozko'] );
	}
	$c = (int) ( $in['st'] ?? -1 );
	if ( ! isset( $s[ $c ] ) ) {
		return $zle( 'Táto stanica sa nenašla.', 400 );
	}
	if ( 'cesstart' === $in['akcia'] ) {
		if ( ! isset( $s[ $z ] ) || $z === $c ) {
			return $zle( 'Do tejto stanice sa lístok kúpiť nedá.', 400 );
		}
		$km  = mytn_trasa_km( $z, $c );
		$dal = (int) ( $in['dal'] ?? $z );
		$eur = mytn_cesta_cena( $km ) + ( empty( $in['lozko'] ) ? 0 : MYTN_CESTA['lozko'] );
		mytn_profil_zaloz( $uid );
		if ( ! mytn_zaplat( $uid, $eur, 'ine', 'Lístok ' . $s[ $z ][0] . ' – ' . $s[ $c ][0] ) ) {
			return $zle( 'Na lístok nemáš dosť peňazí.' );
		}
		update_user_meta( $uid, 'mytn_cesta', wp_slash( wp_json_encode( array( 'od' => $now, 'do' => $c, 'km' => $km, 'zv' => $dal === $c ? 0 : mytn_trasa_km( isset( $s[ $dal ] ) ? $dal : $z, $c ) ) ) ) );
		return array( 'ok' => true, 'eur' => $eur );
	}
	// ceskoniec
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_cesta', true ), true );
	if ( ! is_array( $d ) || (int) ( $d['do'] ?? -1 ) !== $c || $now - $d['od'] > 12 * 3600000 ) {
		return $zle( 'Lístok do tejto stanice nemáš.' );
	}
	if ( $now - $d['od'] < mytn_cesta_cas( $d['zv'] ) ) {
		return $zle( 'Táto cesta sa nedala stihnúť tak rýchlo, pečiatka sa nedá.' );
	}
	delete_user_meta( $uid, 'mytn_cesta' );
	$n       = $s[ $c ][0];
	$nova    = ! isset( $p[ $n ] );
	$p[ $n ] = (int) ( $p[ $n ] ?? 0 ) + 1;
	update_user_meta( $uid, 'mytn_peciatky', wp_slash( wp_json_encode( $p, JSON_UNESCAPED_UNICODE ) ) );
	$xp = mytn_cheat( $uid ) ? 0 : min( MYTN_CESTA['xp_max'], (int) round( MYTN_CESTA['xp'] + $d['km'] * MYTN_CESTA['xp_km'] ) ) + ( $nova ? MYTN_CESTA['xp_nova'] : 0 ) + ( empty( $in['miesto'] ) ? 0 : MYTN_CESTA['xp_miesto'] );
	$hod = intdiv( $now, 3600000 );
	$h   = json_decode( (string) get_user_meta( $uid, 'mytn_cesta_hod', true ), true );
	$dal = is_array( $h ) && ( $h['hod'] ?? 0 ) === $hod ? (int) $h['xp'] : 0;
	$xp  = min( $xp, max( 0, MYTN_CESTA['strop'] - $dal ) );
	if ( $xp ) {
		update_user_meta( $uid, 'mytn_cesta_hod', wp_json_encode( array( 'hod' => $hod, 'xp' => $dal + $xp ) ) );
		mytn_pripis( $uid, $xp, 0, 0, false, 'cesta', false );
	}
	return array( 'ok' => true, 'nova' => $nova, 'pec' => count( $p ), 'vsetkych' => count( $s ), 'xp' => $xp );
}
