<?php
/**
 * My Trains: štyri misie „Záchranná elektráreň“ (data/misie-zachrana.json, história v data/historia.json).
 * Otvorí ich kúpa prestavby elektrárne na bežné koľaje (mytn_ma_prestavbu v includes/garaz.php) a idú za sebou. V misii má elektráreň vždy rozchod 1435 mm.
 * Dajú sa hrať sám aj vo dvojici: vodič je Karči, druhý hráč Domino, úlohy prijíma includes/karci.php. Prestavbu stačí mať vodičovi, celú odmenu dostanú obaja a misia sa zapíše obom.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ZACHRANA    = array( 'hzach1', 'hzach2', 'hzach3', 'hzach4' ); // poradie misií
const MYTN_ZACHRANA_ST = 'Brezno';

/** Splnené misie hráča. */
function mytn_zachrana_splnene( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_zachrana', true ) : array();
	return array_values( array_intersect( MYTN_ZACHRANA, is_array( $d ) ? $d : array() ) );
}

function mytn_zachrana_ma( $uid ) {
	return $uid > 0 && function_exists( 'mytn_ma_prestavbu' ) && mytn_ma_prestavbu( $uid );
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	$i = array_search( $id, MYTN_ZACHRANA, true );
	if ( '' !== $pre || false === $i ) {
		return $pre;
	}
	if ( ! mytn_zachrana_ma( $uid ) ) {
		return 'Odomkne sa kúpou prestavby elektrárne na bežné koľaje. Kúpiš ju v Depe pri vlastnej elektrárni.';
	}
	return $i && ! in_array( MYTN_ZACHRANA[ $i - 1 ], mytn_zachrana_splnene( $uid ), true ) ? 'Najprv splň predchádzajúcu misiu záchrannej elektrárne.' : '';
}, 10, 3 );

/** Misie v spoločnom zozname. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$H   = mytn_misie_moje()['hlavne'];
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$s   = mytn_zachrana_splnene( $uid );
	$m   = array();
	foreach ( MYTN_ZACHRANA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'], 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => in_array( $id, $s, true ), 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) + ( MYTN_ZACHRANA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_ZACHRANA_ST, 'n' => 'Záchranná elektráreň', 'kde' => 'Hrať online', 'typ' => 'specialna', 'nema' => ! mytn_zachrana_ma( $uid ), 'm' => $m );
	}
	return $o;
} );

/** Číslo pomocníka, ktorý vo dvojici urobil aspoň jednu úlohu, inak 0. */
function mytn_zachrana_druhy( $uid, $now ) {
	$d = mytn_spol( $uid, $now );
	return $d && 'domino' === $d['rola'] && $d['vodic'] === $uid && mytn_karci_podiel( mytn_spol_meta( $uid ) ) > 0 ? (int) $d['s'] : 0;
}

/** Misia je v cieli: zapíše ju vodičovi aj pomocníkovi. Volá sa pred odmenou, tá prácu dvojice vynuluje. Vráti údaje na kartu alebo null. */
function mytn_zachrana_koniec( $uid, $id, $now ) {
	if ( ! $uid || ! in_array( $id, MYTN_ZACHRANA, true ) ) {
		return null;
	}
	foreach ( array_filter( array( (int) $uid, mytn_zachrana_druhy( $uid, $now ) ) ) as $u ) {
		update_user_meta( $u, 'mytn_zachrana', array_values( array_unique( array_merge( mytn_zachrana_splnene( $u ), array( $id ) ) ) ) );
	}
	return array( 'n' => count( mytn_zachrana_splnene( $uid ) ), 'z' => count( MYTN_ZACHRANA ) );
}
