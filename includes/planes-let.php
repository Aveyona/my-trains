<?php
/**
 * My Planes: kto odkiaľ smie lietať a poplatok za vyvezenie na Predný Choč.
 * Motorové rogalo smie v My Planes z letísk Lisková, Košice a Poprad viesť každý prihlásený hráč, letisko vlastniť nemusí. V My Trains platí pôvodné pravidlo: len majiteľ letiska Lisková.
 * Z Choča v My Planes štartuje každý, kto zaplatí vyvezenie, majiteľ letiska Lisková ho má zadarmo. Peniaze sa strhnú raz, až keď sa hráč odlepí od zeme.
 */
defined( 'ABSPATH' ) || exit;

const MYTN_CHOC_POPLATOK  = 50; // € za jedno vyvezenie na Predný Choč, mení sa len tu
/** Štartoviská závesných rogál: cena v €, za čo sa platí a či ho má majiteľ letiska Lisková zadarmo. Poloha (lo, la) je rovnaká ako v src/startoviska.js: cenu určuje miesto, kde pilot naozaj stojí, nie to, čo pošle hra. */
const MYTN_STARTY = array(
	'choc'  => array( 'eur' => MYTN_CHOC_POPLATOK, 'za' => 'Vyvezenie na Predný Choč', 'lisk' => 1, 'lo' => 19.32953, 'la' => 49.11789 ),
	'kopec' => array( 'eur' => 40, 'za' => 'Vyvezenie na Jakubcovú', 'lisk' => 1, 'lo' => 19.32195, 'la' => 49.046926 ),
	'velky' => array( 'eur' => 1200, 'za' => 'Vyvezenie na Veľký Choč', 'lisk' => 0, 'lo' => 19.34338, 'la' => 49.15086 ),
);
const MYTN_START_KM = 0.6; // tak blízko štartoviska musí pilot pri odlepení byť
const MYTN_VLEK_KM  = 4;   // a tak blízko letiska pri aerovleku
const MYTN_VLEK_POPLATOK = 30; // € za jeden aerovlek z letiska, majiteľ toho letiska ho má zadarmo
const MYTN_VLEKY = array( 'liskova', 'poprad' ); // letiská s aerovlekom
const MYTN_PLANES_LETISKA = array( 'liskova', 'kosice', 'poprad' );
const MYTN_PLANES_KM   = 25; // tak ďaleko od letiska smie byť rogalo (hra ho otočí na 20 km)

/** Smie server prijať polohu rogala d hráča, ktorý letisko Lisková nevlastní? pl = hra My Planes, b = bez motora z Choča alebo za vlekom, z = vo vzduchu. */
function mytn_planes_rogalo( $uid, $d, $now ) {
	if ( empty( $d['pl'] ) || ! function_exists( 'mytn_planes_smie' ) || ! mytn_planes_smie() ) {
		return false;
	}
	if ( ! empty( $d['b'] ) && ! empty( $d['z'] ) && (int) get_user_meta( $uid, 'mytn_choc_vyvoz', true ) < intdiv( $now, 1000 ) - 6 * HOUR_IN_SECONDS ) {
		return false; // za vyvezenie nezaplatil
	}
	if ( ! empty( $d['b'] ) ) {
		return true; // bez motora sa lieta po celom Slovensku, hranicu 20 km let z Choča nemá
	}
	foreach ( MYTN_PLANES_LETISKA as $l ) {
		if ( mytn_vzd( (float) $d['x'], (float) $d['y'], MYTN_LETISKA[ $l ]['lo'], MYTN_LETISKA[ $l ]['la'] ) < MYTN_PLANES_KM ) {
			return true;
		}
	}
	return false;
}

/** Zaplatí vyvezenie na Choč alebo aerovlek z letiska l, keď sa hráč odlepil. k = náhodný kľúč letu: tá istá správa druhýkrát nič nestrhne. */
/** Cena štartu z kopca a aerovleku v €. Správca ich mení na stránke My Planes, Ceny (mypl_cena, kľúče start.choc, start.kopec, start.velky, vlek); bez doplnku platia hodnoty z tohto súboru. */
function mytn_start_cena( $id ) {
	$p = (int) ( MYTN_STARTY[ $id ]['eur'] ?? MYTN_CHOC_POPLATOK );
	return function_exists( 'mypl_cena' ) ? max( 0, (int) mypl_cena( 'start.' . $id ) ) : $p;
}
function mytn_vlek_cena() {
	return function_exists( 'mypl_cena' ) ? max( 0, (int) mypl_cena( 'vlek' ) ) : MYTN_VLEK_POPLATOK;
}
function mytn_choc_vyvoz( $uid, $in ) {
	$k = is_string( $in['k'] ?? null ) && preg_match( '/^[a-z0-9]{6,16}$/', $in['k'] ) ? $in['k'] : '';
	if ( '' === $k || ! function_exists( 'mytn_planes_smie' ) || ! mytn_planes_smie() ) {
		return new WP_Error( 'letisko', 'Vyvezenie sa nepodarilo objednať.', array( 'status' => 400 ) );
	}
	$raz = 'vyvoz-' . $uid . '-' . $k;
	$l    = in_array( $in['l'] ?? '', MYTN_VLEKY, true ) ? $in['l'] : '';
	$lo   = is_numeric( $in['lo'] ?? null ) ? (float) $in['lo'] : 0.0;
	$la   = is_numeric( $in['la'] ?? null ) ? (float) $in['la'] : 0.0;
	$m    = '';
	foreach ( MYTN_STARTY as $id => $q ) { // miesto podľa polohy: z Veľkého Choča sa nedá zaplatiť cena Predného
		if ( ! $l && mytn_vzd( $lo, $la, $q['lo'], $q['la'] ) < MYTN_START_KM ) {
			$m = $id;
		}
	}
	// Prechodne (len kým dobehnú otvorené hry 1.0.19, potom zmazať): stará hra polohu neposiela, miesto sa vtedy berie z m ako predtým.
	// Cena Veľkého Choča sa tým obísť nedá: zápis letu (includes/planes-lety.php) porovnáva skutočný štart s miestom platby.
	$stara = ! isset( $in['lo'] ) && ! isset( $in['la'] );
	if ( $stara && ! $l ) {
		$m = isset( MYTN_STARTY[ $in['m'] ?? '' ] ) ? $in['m'] : 'choc';
	}
	if ( $stara ) {
		// bez kontroly vzdialenosti
	} elseif ( $l ? mytn_vzd( $lo, $la, MYTN_LETISKA[ $l ]['lo'], MYTN_LETISKA[ $l ]['la'] ) > MYTN_VLEK_KM : '' === $m ) {
		return new WP_Error( 'letisko', 'Vyvezenie sa nepodarilo objednať, nie si na štartovisku.', array( 'status' => 400 ) );
	}
	$st   = MYTN_STARTY[ $m ?: 'choc' ];
	$cena = $l ? mytn_vlek_cena() : mytn_start_cena( $m ?: 'choc' );
	$za   = $l ? 'Aerovlek, ' . MYTN_LETISKA[ $l ]['n'] : $st['za'];
	if ( $l ? mytn_let_riadok( $l, $uid ) : ( $st['lisk'] && mytn_lis_moje( $uid ) ) ) {
		update_user_meta( $uid, 'mytn_choc_vyvoz', time() );
		update_user_meta( $uid, 'mytn_vyvoz_miesto', $l ? 'vlek-' . $l : $m ); // odkiaľ má zaplatený posledný štart
		return array( 'eur' => 0 );
	}
	if ( ! mytn_zaplat( $uid, $cena, 'ine', $za, $raz ) && ! mytn_pohyb_je( $raz ) ) {
		return new WP_Error( 'letisko', 'Na štart nemáš dosť peňazí.', array( 'status' => 409 ) );
	}
	update_user_meta( $uid, 'mytn_choc_vyvoz', time() );
	update_user_meta( $uid, 'mytn_vyvoz_miesto', $l ? 'vlek-' . $l : $m );
	return array( 'eur' => $cena, 'za' => $za, 'profil' => mytn_profil( $uid ) );
}
