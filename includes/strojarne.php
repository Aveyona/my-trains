<?php
/**
 * My Trains: tri misie zo strojárskeho areálu v Považskej Bystrici (data/misie-strojarne.json, história v data/historia.json).
 * Patria k areálu z Môjho biznisu (pole mis v data/priemysel.json), kúpu a jednu jazdu denne stráži spoločný kód. Prvá je pre jedného, druhá pre jedného aj dvojicu, tretia len pre dvoch: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 * Úlohy cez vysielačku sú v src/strojarne.js, prácu pri vozňoch má src/strojarne-ulohy.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_STROJ       = array( 'hpst1', 'hpst2', 'hpst3' );
const MYTN_STROJ_VOZ   = array( 'hpst2', 'hpst3' ); // prácu pre vozmajstra majú len tieto dve
const MYTN_STROJ_DVAJA = 'hpst3';
const MYTN_STROJ_ST    = 'Považská Bystrica';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_STROJ as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( ! in_array( $id, MYTN_STROJ_VOZ, true ) ? '' : ( MYTN_STROJ_DVAJA === $id ? ' Druhého hráča pozvi na Mape ako vozmajstra, celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ) ), 'hraci' => MYTN_STROJ_DVAJA === $id ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_STROJ_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_STROJ_ST, 'n' => 'Strojársky areál Považská Bystrica', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
