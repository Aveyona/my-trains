<?php
/**
 * My Trains: šesť misií z dvoch závodov na západe Trnavy, strojárne (data/misie-trnava-stroje.json) a skláreň vlákien (data/misie-trnava-sklo.json), história v data/historia.json.
 * Patria k podnikom trnstroj a trnsklo (pole mis v data/priemysel.json), kto ich vidí a koľkokrát za deň, rozhoduje spoločný kód. hkov3 a hskl3 sú len pre dvoch, ostatné pre jedného aj dvoch: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 * Úlohy cez vysielačku sú v src/trnava-zapad.js, práca pri vozňoch v src/trnava-zapad-ulohy.js. Druhý hráč pri drôte a v sklárni hlási a prepína akciou zilnav (includes/zilina.php).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Misia => podnik, ktorému patrí. */
const MYTN_TRZ = array( 'hkov1' => 'Strojárne Trnava', 'hkov2' => 'Strojárne Trnava', 'hkov3' => 'Strojárne Trnava', 'hskl1' => 'Skláreň vlákien Trnava', 'hskl2' => 'Skláreň vlákien Trnava', 'hskl3' => 'Skláreň vlákien Trnava' );
const MYTN_TRZ_DVAJA = array( 'hkov3', 'hskl3' );
const MYTN_TRZ_ST    = 'Trnava';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_TRZ as $id => $n ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e  = (int) $H[ $id ]['eur'];
			$dv = in_array( $id, MYTN_TRZ_DVAJA, true );
			$t  = $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra, celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' );

			$m[ $n ][] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $t, 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_TRZ_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	foreach ( $m as $n => $L ) {
		$o[] = array( 'st' => MYTN_TRZ_ST, 'n' => $n, 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $L );
	}
	return $o;
} );
