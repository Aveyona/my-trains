<?php
/**
 * My Planes: kto odkiaľ smie lietať a poplatok za vyvezenie na Predný Choč.
 * Motorové rogalo smie v My Planes z letísk Lisková, Košice a Poprad viesť každý prihlásený hráč, letisko vlastniť nemusí. V My Trains platí pôvodné pravidlo: len majiteľ letiska Lisková.
 * Z Choča v My Planes štartuje každý, kto zaplatí vyvezenie, majiteľ letiska Lisková ho má zadarmo. Peniaze sa strhnú raz, až keď sa hráč odlepí od zeme.
 */
defined( 'ABSPATH' ) || exit;

const MYTN_CHOC_POPLATOK  = 50; // € za jedno vyvezenie na Predný Choč, mení sa len tu
const MYTN_PLANES_LETISKA = array( 'liskova', 'kosice', 'poprad' );
const MYTN_PLANES_KM   = 25; // tak ďaleko od letiska smie byť rogalo (hra ho otočí na 20 km)

/** Smie server prijať polohu rogala d hráča, ktorý letisko Lisková nevlastní? pl = hra My Planes, b = bez motora z Choča, z = vo vzduchu. */
function mytn_planes_rogalo( $uid, $d, $now ) {
	if ( empty( $d['pl'] ) || ! function_exists( 'mytn_planes_smie' ) || ! mytn_planes_smie() ) {
		return false;
	}
	if ( ! empty( $d['b'] ) && ! empty( $d['z'] ) && (int) get_user_meta( $uid, 'mytn_choc_vyvoz', true ) < intdiv( $now, 1000 ) - 6 * HOUR_IN_SECONDS ) {
		return false; // za vyvezenie nezaplatil
	}
	foreach ( empty( $d['b'] ) ? MYTN_PLANES_LETISKA : array( 'liskova' ) as $l ) {
		if ( mytn_vzd( (float) $d['x'], (float) $d['y'], MYTN_LETISKA[ $l ]['lo'], MYTN_LETISKA[ $l ]['la'] ) < MYTN_PLANES_KM ) {
			return true;
		}
	}
	return false;
}

/** Zaplatí vyvezenie, keď sa hráč odlepil. k = náhodný kľúč letu: tá istá správa druhýkrát nič nestrhne. */
function mytn_choc_vyvoz( $uid, $in ) {
	$k = is_string( $in['k'] ?? null ) && preg_match( '/^[a-z0-9]{6,16}$/', $in['k'] ) ? $in['k'] : '';
	if ( '' === $k || ! function_exists( 'mytn_planes_smie' ) || ! mytn_planes_smie() ) {
		return new WP_Error( 'letisko', 'Vyvezenie sa nepodarilo objednať.', array( 'status' => 400 ) );
	}
	$raz = 'vyvoz-' . $uid . '-' . $k;
	if ( mytn_lis_moje( $uid ) ) {
		return array( 'eur' => 0 );
	}
	if ( ! mytn_zaplat( $uid, MYTN_CHOC_POPLATOK, 'ine', 'Vyvezenie na Predný Choč', $raz ) && ! mytn_pohyb_je( $raz ) ) {
		return new WP_Error( 'letisko', 'Na vyvezenie nemáš dosť peňazí.', array( 'status' => 409 ) );
	}
	update_user_meta( $uid, 'mytn_choc_vyvoz', time() );
	return array( 'eur' => MYTN_CHOC_POPLATOK, 'profil' => mytn_profil( $uid ) );
}
