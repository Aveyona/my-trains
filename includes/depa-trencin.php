<?php
/**
 * My Trains: štyri misie z rušňových dep pri Trenčíne (data/misie-depa-trencin.json, história v data/historia.json). Ide vždy len samotný rušeň.
 * Prvé tri idú samostatne aj vo dvojici, Stanica, ktorá zhorela od iskry je len pre dvoch (MYTN_OPRAVAR_DVAJA v includes/opravar.php). Druhý hráč robí prácu pri vlaku ako vozmajster (includes/karci.php), obaja majú celú odmenu.
 * Misie otvorí kúpa ktoréhokoľvek z troch dep, väzbu vedie data/rdepa-misie.json.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_KUBRA    = array( 'hkub1', 'hkub2', 'hkub3', 'hkub4' );
const MYTN_KUBRA_ST = 'Trenčín';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_KUBRA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$dv  = in_array( $id, MYTN_OPRAVAR_DVAJA, true );
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Na Mape klikni na hráča a pozvi ho. Celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, celú odmenu dostanete obaja.' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_KUBRA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_KUBRA_ST, 'n' => 'Depá pri Trenčíne', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
