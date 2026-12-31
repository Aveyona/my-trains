<?php
/**
 * My Trains: tri misie s drevom do papierne Mondi SCP v Ružomberku (data/misie-mondi.json, história v data/historia.json).
 * Odomkne ich kúpa areálu, každá ide raz za deň (includes/misie-majetok.php). Každá ide samostatne aj vo dvojici: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_MONDI    = array( 'hmon1', 'hmon2', 'hmon3' );
const MYTN_MONDI_ST = 'Ružomberok';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_MONDI as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.', 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_MONDI_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_MONDI_ST, 'n' => 'Mondi SCP Ružomberok', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );

/** Misie, ktoré sa začínajú aj končia v tej istej stanici: zo stanice do areálu závodu a späť, id => celá cesta v km. */
const MYTN_OKRUHY = array( 'hmon1' => 4, 'hspv3' => 3.2, 'hmag3' => 4.2, 'hsiz3' => 2, 'hvru4' => 36, 'htrn3' => 1.5, 'hnmt3' => 3.1 );
