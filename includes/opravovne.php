<?php
/**
 * My Trains: štyri misie Železničných opravovní vo Vrútkach (data/misie-opravovne.json, história v data/historia.json).
 * Prvá je povinne pre dvoch, druhý hráč je vozmajster a zapíše sa, len keď urobil aspoň jednu úlohu (mytn_dvaja_povinne v includes/karci.php). Ostatné idú samostatne aj vo dvojici.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_OPRAVOVNE       = array( 'hvru1', 'hvru2', 'hvru3', 'hvru4' );
const MYTN_OPRAVOVNE_DVAJA = 'hvru1';
const MYTN_OPRAVOVNE_ST    = 'Vrútky';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_OPRAVOVNE as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_OPRAVOVNE_DVAJA === $id;
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra, celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_OPRAVOVNE_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_OPRAVOVNE_ST, 'n' => 'Železničné opravovne Vrútky', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
