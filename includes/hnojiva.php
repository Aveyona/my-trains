<?php
/**
 * My Trains: tri misie pre sklad hnojív v Trenčianskych Bohuslaviciach (data/misie-hnojiva.json, história v data/historia.json).
 * Patria k podniku v data/priemysel.json (pole mis), kúpu a jednu jazdu denne stráži spoločný kód. Prvé dve idú samostatne aj vo dvojici, tretia len vo dvojici: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 * Úlohy cez vysielačku sú v src/hnojiva.js, prácu pri vozňoch má src/hnojiva-ulohy.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_HNOJ       = array( 'hboh1', 'hboh2', 'hboh3' );
const MYTN_HNOJ_DVAJA = 'hboh3';
const MYTN_HNOJ_ST    = 'Trenčianske Bohuslavice';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_HNOJ as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_HNOJ_DVAJA === $id;
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra, celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_HNOJ_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_HNOJ_ST, 'n' => 'Sklad hnojív Trenčianske Bohuslavice', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
