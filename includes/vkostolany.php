<?php
/**
 * My Trains: štyri misie do dvoch areálov pri stanici Veľké Kostoľany (data/misie-vkostolany.json, história v data/historia.json).
 * Prvé dve patria k dozrievarni vkbanany, ďalšie dve k stavebnému areálu vkstavby (pole mis v data/priemysel.json), kto ich vidí, rozhoduje spoločný kód. Kto zje vagón banánov je pre jedného aj dvoch, Po troch k rampe len pre dvoch: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 * Úlohy cez vysielačku sú v src/vkostolany.js, prácu pri vozňoch má src/vkostolany-ulohy.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VKO       = array( 'hvko1', 'hvko2', 'hvko3', 'hvko4' );
const MYTN_VKO_VOZ   = array( 'hvko1', 'hvko2' ); // prácu pre vozmajstra majú len tieto dve
const MYTN_VKO_DVAJA = 'hvko2';
const MYTN_VKO_ST    = 'Veľké Kostoľany';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_VKO as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_VKO_DVAJA === $id;
			$t   = $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra, celú odmenu dostanete obaja.' : ( in_array( $id, MYTN_VKO_VOZ, true ) ? ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' : '' ) );
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $t, 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_VKO_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_VKO_ST, 'n' => 'Dva areály vo Veľkých Kostoľanoch', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
