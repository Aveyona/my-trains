<?php
/**
 * My Trains: šesť misií zo Zvolena „Po stopách pancierových vlakov“ (data/misie-zvolen.json, história v data/historia.json).
 * Odomkne ich vlastný podiel aspoň 1 % v stanici Zvolen osobná stanica. Prvých päť ide v ľubovoľnom poradí, šiesta až po nich.
 * Piata je povinná a len pre dvoch: vodič a vozmajster (includes/opravar.php, includes/karci.php). Ráta sa obom.
 * Za všetkých šesť dostane hráč historický parný rušeň. Kúpiť ani predať sa nedá (MYTN_LEN_ODMENA v includes/garaz.php, cena 0).
 * Kým rušeň v cenníku ešte nie je, dar počká a pripíše sa, len čo tam pribudne.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PANCIER       = array( 'hzvo1', 'hzvo2', 'hzvo3', 'hzvo4', 'hzvo5', 'hzvo6' );
const MYTN_PANCIER_DVAJA = 'hzvo5';
const MYTN_PANCIER_ST    = 'Zvolen osobná stanica';
const MYTN_PANCIER_RUSEN = '3202';

/** Splnené misie hráča. */
function mytn_pancier_splnene( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_pancier', true ) : array();
	return array_values( array_intersect( MYTN_PANCIER, is_array( $d ) ? $d : array() ) );
}

function mytn_pancier_podiel( $uid ) {
	return $uid > 0 && count( mytn_pod_cisla( MYTN_PANCIER_ST, $uid ) ) > 0;
}

/** Pripíše rušeň, keď sú splnené všetky misie; true = práve pribudol. Druhý raz ho nedá mytn_garaz_daruj(). */
function mytn_pancier_daruj( $uid ) {
	return ! array_diff( MYTN_PANCIER, mytn_pancier_splnene( $uid ) ) && mytn_garaz_daruj( $uid, MYTN_PANCIER_RUSEN );
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || ! in_array( $id, MYTN_PANCIER, true ) ) {
		return $pre;
	}
	if ( ! mytn_pancier_podiel( $uid ) ) {
		return 'Odomkne sa, keď máš v stanici Zvolen osobná stanica aspoň 1 %.';
	}
	$s = mytn_pancier_splnene( $uid );
	if ( 'hzvo6' !== $id || ! array_diff( MYTN_PANCIER, $s, array( 'hzvo6' ) ) ) {
		return '';
	}
	return 'Najprv splň prvých päť misií zo Zvolena.' . ( in_array( MYTN_PANCIER_DVAJA, $s, true ) ? '' : ' Oprava za pár hodín je pre dvoch: na Mape klikni na hráča a pozvi ho do misie.' );
}, 10, 3 );

/** Misie stanice v spoločnom zozname. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$H   = mytn_misie_moje()['hlavne'];
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$s   = mytn_pancier_splnene( $uid );
	$m   = array();
	if ( count( $s ) === count( MYTN_PANCIER ) ) {
		mytn_pancier_daruj( $uid ); // kto misie splnil skôr, než bol rušeň v hre
	}
	foreach ( MYTN_PANCIER as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_PANCIER_DVAJA === $id;
			$t   = $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra. Bez tejto misie sa šiesta neotvorí.' : '' );
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $t, 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => in_array( $id, $s, true ), 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) + ( MYTN_PANCIER_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	$o[] = array( 'st' => MYTN_PANCIER_ST, 'n' => 'Po stopách pancierových vlakov', 'kde' => 'Hrať online', 'typ' => 'specialna', 'nema' => ! mytn_pancier_podiel( $uid ), 'm' => $m, 'kup' => mytn_pancier_podiel( $uid ) ? null : mytn_misie_kup_podiel( MYTN_PANCIER_ST, 1 ) );
	return $o;
} );

/**
 * Misia je v cieli: zapíše ju vodičovi, pri misii pre dvoch aj vozmajstrovi. Volá sa pred odmenou, tá prácu dvojice vynuluje.
 * Keď vozmajster neurobil ani jednu úlohu, misia pre dvoch sa neráta nikomu (sam = 1). Vráti údaje na kartu alebo null.
 */
function mytn_pancier_koniec( $uid, $id, $now ) {
	if ( ! $uid || ! in_array( $id, MYTN_PANCIER, true ) ) {
		return null;
	}
	$kto = array( (int) $uid );
	if ( MYTN_PANCIER_DVAJA === $id ) {
		$d   = mytn_spol( $uid, $now );
		$ok  = $d && 'vozmajster' === $d['rola'] && $d['vodic'] === $uid && mytn_karci_podiel( mytn_spol_meta( $uid ) ) > 0;
		$kto = $ok ? array( (int) $uid, (int) $d['s'] ) : array();
	}
	$dar = false;
	foreach ( $kto as $u ) {
		update_user_meta( $u, 'mytn_pancier', array_values( array_unique( array_merge( mytn_pancier_splnene( $u ), array( $id ) ) ) ) );
		$dal = mytn_pancier_daruj( $u );
		$dar = $dar || ( $dal && $u === (int) $uid );
	}
	return array( 'n' => count( mytn_pancier_splnene( $uid ) ), 'z' => count( MYTN_PANCIER ), 'dar' => $dar ? 1 : 0, 'sam' => $kto ? 0 : 1 );
}
