<?php
/**
 * My Trains: tri misie z drevárskeho závodu Pezinok (data/misie-pezinok.json, história v data/historia.json).
 * Patria k podniku pezdrevo (pole mis v data/priemysel.json), kto ich vidí, rozhoduje spoločný kód. Ihla v pilinách a Lepí sa to sú pre jedného, Vydaj z jedného zlatého len pre dvoch: druhý hráč je vozmajster (includes/karci.php) a predáva lístky, obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PEZ       = array( 'hpez1', 'hpez2', 'hpez3' );
const MYTN_PEZ_DVAJA = 'hpez3'; // je aj v MYTN_OPRAVAR_DVAJA
const MYTN_PEZ_ST    = 'Pezinok';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_PEZ as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_PEZ_DVAJA === $id;
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra, celú odmenu dostanete obaja.' : '' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_PEZ_ST, 'n' => 'Drevársky závod Pezinok', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
