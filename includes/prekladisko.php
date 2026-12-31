<?php
/**
 * My Trains: tri misie z kontajnerového prekladiska v Žiline (data/misie-prekladisko.json, história v data/historia.json).
 * Patria k podniku zakont (pole mis v data/priemysel.json), vlastníctvo a denný limit stráži spoločný kód. Prvé dve idú samostatne aj vo dvojici, tretia je len pre dvoch: druhý hráč je vozmajster (includes/karci.php, includes/opravar.php), obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PREKLAD       = array( 'hkon1', 'hkon2', 'hkon3' );
const MYTN_PREKLAD_DVAJA = 'hkon3';
const MYTN_PREKLAD_ST    = 'Žilina osobná stanica';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_PREKLAD as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_PREKLAD_DVAJA === $id;
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster.' ) . ' Celú odmenu dostanete obaja.', 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_PREKLAD_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_PREKLAD_ST, 'n' => 'Kontajnerové prekladisko Žilina', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
