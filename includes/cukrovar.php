<?php
/**
 * My Trains: tri misie pre cukrovar v Trenčianskej Teplej (data/misie-cukrovar.json, história v data/historia.json).
 * Patria k podniku ttepla (pole mis v data/priemysel.json). Každá ide samostatne aj vo dvojici: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 * V misii s postrkom druhý hráč tlačí z posledného rušňa: jeho pridania počíta mytn_kuric_rest (includes/karci.php), silu hra vodiča (src/cukrovar-misie.js).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_CUKROVAR    = array( 'hcuk1', 'hcuk2', 'hcuk3' );
const MYTN_CUKROVAR_ST = 'Trenčianska Teplá';
const MYTN_POSTRK      = array( 'hcuk1' ); // misie, v ktorých vozmajster vedie postrk

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_CUKROVAR as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.', 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_CUKROVAR_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_CUKROVAR_ST, 'n' => 'Cukrovar Trenčianska Teplá', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
