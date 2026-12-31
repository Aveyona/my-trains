<?php
/**
 * My Trains: misie z betonárskeho závodu Prefa Sučany (data/misie-sucany.json, história v data/historia.json).
 * Dostane ich majiteľ podniku (pole mis v data/priemysel.json, kúpu aj limitu raz za deň stráži spoločný kód). Kohút v rúre ide sám aj vo dvojici, Dva pásy ponad trať len vo dvojici; druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 * Tretia misia, Kocka číslo sedem, sa hrá pešo a je v includes/kocka-misia.php.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_SUCANY       = array( 'hsuc2', 'hsuc3' );
const MYTN_SUCANY_DVAJA = 'hsuc3'; // zapíše sa, len keď druhý hráč urobil aspoň jednu úlohu
const MYTN_SUCANY_ST    = 'Sučany';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_SUCANY as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_SUCANY_DVAJA === $id;
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra, celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_SUCANY_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_SUCANY_ST, 'n' => 'Prefa Sučany', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
