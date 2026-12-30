<?php
/**
 * My Trains: päť misií z Čadce „Svetlá na Kysuciach“ (data/misie-cadca.json, história v data/historia.json).
 * Odomkne ich vlastný podiel aspoň 1 % v stanici Čadca. Prvé štyri idú v ľubovoľnom poradí, piata až po nich.
 * Štvrtá je pre dvoch: vodič a vozmajster (includes/opravar.php, includes/karci.php). Ráta sa obom a obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_CADCA       = array( 'hcad1', 'hcad2', 'hcad3', 'hcad4', 'hcad5' );
const MYTN_CADCA_DVAJA = 'hcad4';
const MYTN_CADCA_ST    = 'Čadca';

/** Splnené misie hráča. */
function mytn_cadca_splnene( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_cadca', true ) : array();
	return array_values( array_intersect( MYTN_CADCA, is_array( $d ) ? $d : array() ) );
}

function mytn_cadca_podiel( $uid ) {
	return $uid > 0 && count( mytn_pod_cisla( MYTN_CADCA_ST, $uid ) ) > 0;
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || ! in_array( $id, MYTN_CADCA, true ) ) {
		return $pre;
	}
	if ( ! mytn_cadca_podiel( $uid ) ) {
		return 'Odomkne sa, keď máš v stanici Čadca aspoň 1 %.';
	}
	$s = mytn_cadca_splnene( $uid );
	if ( 'hcad5' !== $id || ! array_diff( MYTN_CADCA, $s, array( 'hcad5' ) ) ) {
		return '';
	}
	return 'Najprv splň prvé štyri misie z Čadce.' . ( in_array( MYTN_CADCA_DVAJA, $s, true ) ? '' : ' Tridsať promile je pre dvoch: na Mape klikni na hráča a pozvi ho ako vozmajstra.' );
}, 10, 3 );

/** Misie stanice v spoločnom zozname. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$H   = mytn_misie_moje()['hlavne'];
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$s   = mytn_cadca_splnene( $uid );
	$m   = array();
	foreach ( MYTN_CADCA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_CADCA_DVAJA === $id;
			$t   = $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra. Bez tejto misie sa piata neotvorí, celú odmenu dostanete obaja.' : '' );
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $t, 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => in_array( $id, $s, true ), 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) + ( MYTN_CADCA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	$o[] = array( 'st' => MYTN_CADCA_ST, 'n' => 'Svetlá na Kysuciach', 'kde' => 'Hrať, Jazda online', 'typ' => 'specialna', 'm' => $m, 'kup' => mytn_cadca_podiel( $uid ) ? null : mytn_misie_kup_podiel( MYTN_CADCA_ST, 1 ) );
	return $o;
} );

/**
 * Misia je v cieli: zapíše ju vodičovi, pri misii pre dvoch aj vozmajstrovi. Volá sa pred odmenou, tá prácu dvojice vynuluje.
 * Keď vozmajster neurobil ani jednu úlohu, misia pre dvoch sa neráta nikomu (sam = 1). Vráti údaje na kartu alebo null.
 */
function mytn_cadca_koniec( $uid, $id, $now ) {
	if ( ! $uid || ! in_array( $id, MYTN_CADCA, true ) ) {
		return null;
	}
	$kto = array( (int) $uid );
	if ( MYTN_CADCA_DVAJA === $id ) {
		$d   = mytn_spol( $uid, $now );
		$ok  = $d && 'vozmajster' === $d['rola'] && $d['vodic'] === $uid && mytn_karci_podiel( mytn_spol_meta( $uid ) ) > 0;
		$kto = $ok ? array( (int) $uid, (int) $d['s'] ) : array();
	}
	foreach ( $kto as $u ) {
		update_user_meta( $u, 'mytn_cadca', array_values( array_unique( array_merge( mytn_cadca_splnene( $u ), array( $id ) ) ) ) );
	}
	return array( 'n' => count( mytn_cadca_splnene( $uid ) ), 'z' => count( MYTN_CADCA ), 'sam' => $kto ? 0 : 1 );
}
