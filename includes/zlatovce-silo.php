<?php
/**
 * My Trains: tri misie do sila a výrobne krmív v Zlatovciach (data/misie-zlatovce-silo.json, história v data/historia.json).
 * Patria k podniku zlatovce (pole mis v data/priemysel.json), kúpu a jednu jazdu za deň stráži spoločný kód. Prvé dve idú samostatne aj vo dvojici, Ani iskra len vo dvojici: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ZLATOVCE       = array( 'hsiz1', 'hsiz2', 'hsiz3' );
const MYTN_ZLATOVCE_DVAJA = 'hsiz3';
const MYTN_ZLATOVCE_ST    = 'Trenčín-Zlatovce';

/** Prečo sa misia pre dvoch teraz nedá začať; prázdne = dá sa. V ponuke sa ukáže aj bez druhého hráča. */
function mytn_zlatovce_prijat( $uid, $id, $now ) {
	if ( MYTN_ZLATOVCE_DVAJA !== $id ) {
		return '';
	}
	$d = mytn_spol( $uid, $now );
	return mytn_spol_volna( $d ) && (int) $d['vodic'] === (int) $uid ? '' : 'Túto misiu nemôžeš hrať sám. Pozvi druhého hráča do misie: Karta rušňovodiča, Spolujazdci, alebo klikni na hráča na mape. Keď pozvánku prijme, spusti misiu znova.';
}

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_ZLATOVCE as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_ZLATOVCE_DVAJA === $id;
			$t   = $dv ? ' Misia je len pre dvoch, druhého hráča pozvi na Mape ako vozmajstra. Celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.';
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . $t, 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_ZLATOVCE_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_ZLATOVCE_ST, 'n' => 'Silo a výrobňa krmív Zlatovce', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
