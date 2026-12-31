<?php
/**
 * My Trains: štyri misie automobilky v Devínskej Novej Vsi (data/misie-devinska.json, história v data/historia.json).
 * Patria k podniku devinska (pole mis v data/priemysel.json). Každá ide samostatne aj vo dvojici: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_DEVINSKA    = array( 'hdnv1', 'hdnv2', 'hdnv3', 'hdnv4' );
const MYTN_DEVINSKA_ST = 'Devínska Nová Ves';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_DEVINSKA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( 'hdnv3' === $id ? ' Najlepšia je vo dvojici: pozvi hráča na Mape, bude stáť pri linke a hovoriť ti, ktorý vozeň treba prvý. Keď ideš sám, hovorí ti to dispečerka.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ), 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_DEVINSKA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_DEVINSKA_ST, 'n' => 'Automobilka Devínska Nová Ves', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
