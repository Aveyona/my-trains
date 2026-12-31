<?php
/**
 * My Trains: tri misie zo závodu na transformátory v Bratislave-Rači (data/misie-trafo.json, história v data/historia.json).
 * Patria k areálu z Môjho biznisu (pole mis v data/priemysel.json), kúpu a jednu jazdu denne stráži spoločný kód. Prvé dve sú pre jedného, tretia je pre dvoch: druhý hráč je vozmajster (includes/karci.php) a obaja majú celú odmenu, bez neho čerpadlo ovláda hra.
 * Úlohy cez vysielačku sú v src/trafo.js, spoločné údaje a práca pri vozni v src/trafo-ulohy.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_TRAFO       = array( 'htrf1', 'htrf2', 'htrf3' );
const MYTN_TRAFO_VOZ   = array( 'htrf3' ); // prácu pre druhého hráča má len táto
const MYTN_TRAFO_ST    = 'Bratislava-Rača';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_TRAFO as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( ! in_array( $id, MYTN_TRAFO_VOZ, true ) ? '' : ' Druhého hráča pozvi na Mape ako vozmajstra, celú odmenu dostanete obaja. Keď ideš sám, čerpadlo ovláda obsluha.' ), 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_TRAFO_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_TRAFO_ST, 'n' => 'Závod na transformátory Bratislava-Rača', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
