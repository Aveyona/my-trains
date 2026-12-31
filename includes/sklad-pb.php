<?php
/**
 * My Trains: tri misie okolo skladu dreva s vlečkou v Považskej Bystrici (data/misie-sklad-pb.json, história v data/historia.json).
 * Patria k podniku pbdrevo (pole mis v data/priemysel.json), kto ich vidí, rozhoduje spoločný kód. Cudzia ciacha je pre jedného, Lopta zo Žiliny pre jedného aj dvoch, Hvizd pre brzdára len pre dvoch: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PBS       = array( 'hpbs1', 'hpbs2', 'hpbs3' );
const MYTN_PBS_SPOLU = array( 'hpbs2' ); // hpbs3 je v MYTN_OPRAVAR_DVAJA
const MYTN_PBS_DVAJA = 'hpbs3';
const MYTN_PBS_ST    = 'Považská Bystrica';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_PBS as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_PBS_DVAJA === $id;
			$t   = $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra, celú odmenu dostanete obaja.' : ( in_array( $id, MYTN_PBS_SPOLU, true ) ? ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' : '' ) );
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $t, 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_PBS_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_PBS_ST, 'n' => 'Sklad dreva Považská Bystrica', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
