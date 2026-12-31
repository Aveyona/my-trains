<?php
/**
 * My Trains: tri misie z teplárne pri Novom Meste v Bratislave (data/misie-teplaren-nm.json, história v data/historia.json).
 * Patria k podniku teplaren-nm (pole mis v data/priemysel.json). Prvé dve sú pre jedného hráča, Električka v kroví je len pre dvoch (MYTN_OPRAVAR_DVAJA v includes/opravar.php).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_TEPLAREN_NM    = array( 'hnmt1', 'hnmt2', 'hnmt3' );
const MYTN_TEPLAREN_NM_ST = 'Bratislava predmestie';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_TEPLAREN_NM as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = in_array( $id, MYTN_OPRAVAR_DVAJA, true );
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Misia je len pre dvoch: pozvi hráča na Mape, bude vozmajster a celú odmenu dostanete obaja.' : '' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_TEPLAREN_NM_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_TEPLAREN_NM_ST, 'n' => 'Tepláreň pri Novom Meste', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
