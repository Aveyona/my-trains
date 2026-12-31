<?php
/**
 * My Trains: štyri misie opravovne vozňov v Trnave (data/misie-trnava.json, história v data/historia.json). K podniku ich viaže pole mis v data/priemysel.json.
 * Prvé dve idú samostatne aj vo dvojici, Vozeň vo vzduchu je len pre dvoch (MYTN_OPRAVAR_DVAJA v includes/opravar.php), Kapela drží takt pre jedného. Druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_TRNAVA    = array( 'htrn1', 'htrn2', 'htrn3', 'htrn4' );
const MYTN_TRNAVA_ST = 'Trnava';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_TRNAVA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$dv  = in_array( $id, MYTN_OPRAVAR_DVAJA, true );
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( 'htrn4' === $id ? '' : ( $dv ? ' Je pre dvoch, na Mape klikni na hráča a pozvi ho. Celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ) ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_TRNAVA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_TRNAVA_ST, 'n' => 'Opravovňa vozňov Trnava', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
