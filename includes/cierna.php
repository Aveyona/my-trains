<?php
/**
 * My Trains: šesť misií zo stanice Čierna nad Tisou „Suchý prístav“ (data/misie-cierna.json, história v data/historia.json).
 * Prvých päť odomkne vlastný podiel aspoň 1 % v stanici a idú v ľubovoľnom poradí, šiesta je po nich.
 * Piata je povinná a len pre dvoch: vodič a vozmajster (includes/opravar.php, includes/karci.php). Podiel stačí jednému z dvojice, ráta sa obom.
 * Za všetkých šesť dostane hráč odznak Majster suchého prístavu (pristav, mytn_profil v includes/misie.php).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_CIERNA       = array( 'hcie1', 'hcie2', 'hcie3', 'hcie4', 'hcie5', 'hcie6' );
const MYTN_CIERNA_DVAJA = 'hcie5';
const MYTN_CIERNA_ST    = 'Čierna nad Tisou';

/** Splnené misie hráča. */
function mytn_cierna_splnene( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_cierna', true ) : array();
	return array_values( array_intersect( MYTN_CIERNA, is_array( $d ) ? $d : array() ) );
}

function mytn_cierna_vsetko( $uid ) {
	return count( mytn_cierna_splnene( $uid ) ) === count( MYTN_CIERNA );
}

function mytn_cierna_podiel( $uid ) {
	return $uid > 0 && count( mytn_pod_cisla( MYTN_CIERNA_ST, $uid ) ) > 0;
}

/** Druhý hráč z dvojice vodiča a vozmajstra, inak 0. */
function mytn_cierna_druhy( $uid, $now ) {
	$d = $uid ? mytn_spol( $uid, $now ) : null;
	return $d && 'vozmajster' === $d['rola'] ? (int) $d['s'] : 0;
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || ! in_array( $id, MYTN_CIERNA, true ) ) {
		return $pre;
	}
	$dv = MYTN_CIERNA_DVAJA === $id;
	if ( ! mytn_cierna_podiel( $uid ) && ! ( $dv && mytn_cierna_podiel( mytn_cierna_druhy( $uid, (int) round( microtime( true ) * 1000 ) ) ) ) ) {
		return 'Odomkne sa, keď máš v stanici Čierna nad Tisou aspoň 1 %.' . ( $dv ? ' Stačí, že podiel má jeden z vás dvoch.' : '' );
	}
	$s = mytn_cierna_splnene( $uid );
	if ( 'hcie6' !== $id || ! array_diff( MYTN_CIERNA, $s, array( 'hcie6' ) ) ) {
		return '';
	}
	return 'Najprv splň prvých päť misií Suchého prístavu.' . ( in_array( MYTN_CIERNA_DVAJA, $s, true ) ? '' : ' Nočná zmena na hranici je pre dvoch: na Mape klikni na hráča a pozvi ho ako vozmajstra.' );
}, 10, 3 );

/** Misie stanice v spoločnom zozname. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$H   = mytn_misie_moje()['hlavne'];
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$s   = mytn_cierna_splnene( $uid );
	$m   = array();
	foreach ( MYTN_CIERNA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_CIERNA_DVAJA === $id;
			$t   = $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra. Bez tejto misie sa šiesta neotvorí.' : '' );
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $t, 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => in_array( $id, $s, true ), 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) + ( MYTN_CIERNA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_CIERNA_ST, 'n' => 'Suchý prístav', 'kde' => 'Hrať, Jazda online', 'typ' => 'specialna', 'm' => $m, 'kup' => mytn_cierna_podiel( $uid ) ? null : mytn_misie_kup_podiel( MYTN_CIERNA_ST, 1 ) );
	}
	return $o;
} );

/**
 * Misia je v cieli: zapíše ju vodičovi, pri misii pre dvoch aj vozmajstrovi. Volá sa pred odmenou, tá prácu dvojice vynuluje.
 * Keď vozmajster neurobil ani jednu úlohu, misia pre dvoch sa nezapíše nikomu (sam = 1). Vráti údaje na kartu alebo null.
 */
function mytn_cierna_koniec( $uid, $id, $now ) {
	if ( ! $uid || ! in_array( $id, MYTN_CIERNA, true ) ) {
		return null;
	}
	$kto = array( (int) $uid );
	if ( MYTN_CIERNA_DVAJA === $id ) {
		$d   = mytn_spol( $uid, $now );
		$ok  = $d && 'vozmajster' === $d['rola'] && $d['vodic'] === $uid && mytn_karci_podiel( mytn_spol_meta( $uid ) ) > 0;
		$kto = $ok ? array( (int) $uid, (int) $d['s'] ) : array();
	}
	$dar = false;
	foreach ( $kto as $u ) {
		$bolo = mytn_cierna_vsetko( $u );
		update_user_meta( $u, 'mytn_cierna', array_values( array_unique( array_merge( mytn_cierna_splnene( $u ), array( $id ) ) ) ) );
		$dar = $dar || ( ! $bolo && $u === (int) $uid && mytn_cierna_vsetko( $u ) );
	}
	return array( 'n' => count( mytn_cierna_splnene( $uid ) ), 'z' => count( MYTN_CIERNA ), 'dar' => $dar ? 1 : 0, 'sam' => $kto ? 0 : 1 );
}
