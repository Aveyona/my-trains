<?php
/**
 * My Trains: misie košickej nákladnej stanice (data/misie-kosice-nakladna.json, história v data/historia.json). Posun s vozňami v tej istej stanici je v includes/posun-dvaja.php.
 * Patria k podniku kosice-hornad (pole mis v data/priemysel.json), kúpu aj limit raz za deň kontroluje spoločný kód. Každá ide samostatne aj vo dvojici: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once __DIR__ . '/kosice-dvaja.php'; // MYTN_KV
const MYTN_KNA    = array( 'hkna1', 'hkna2', 'hkna3' ); // pomocník je vozmajster; misie z MYTN_KV majú vlastnú prácu druhého hráča
const MYTN_KNA_ST = 'Košice';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( array_merge( MYTN_KNA, array_keys( MYTN_KV ) ) as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( isset( MYTN_KV[ $id ] ) ? ' Najprv si na Mape pozvi druhého hráča. Každý z vás vedie vlastný rušeň a má vlastnú odmenu.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ), 'hraci' => isset( MYTN_KV[ $id ] ) ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_KNA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_KNA_ST, 'n' => 'Nákladná stanica Košice', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
