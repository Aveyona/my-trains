<?php
/**
 * My Trains: tri misie okolo Teplárne Košice (data/misie-teplaren.json, história v data/historia.json).
 * Patria k podniku teplaren-kosice (pole mis v data/priemysel.json). Každá ide samostatne aj vo dvojici: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 * Koniec htep1 a htep3 je od stanice Košice ďalej než 2,5 km, ich miesta sú v MYTN_AREAL_KONIEC (includes/magnezitka.php).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_TEPLAREN       = array( 'htep1', 'htep2', 'htep3' );
const MYTN_TEPLAREN_ST    = 'Košice';
/** Kroky, ktoré plní sám vodič, rovnako VODIC_TEPLAREN v src/teplaren.js. */
const MYTN_TEPLAREN_VODIC = array( 'tepvaha', 'tepkvas', 'tepmost', 'tepznac' );

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_TEPLAREN as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.', 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_TEPLAREN_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_TEPLAREN_ST, 'n' => 'Tepláreň Košice', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
