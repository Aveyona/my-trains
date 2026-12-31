<?php
/**
 * My Trains: tri misie z areálov pri stanici Bratislava-Rača (data/misie-raca.json, história v data/historia.json).
 * Patria k mäsokombinátu, terminálu a veľkoskladu železa z Môjho biznisu (pole mis v data/priemysel.json), kúpu a jednu jazdu denne stráži spoločný kód. Klobásový sprievod a Stratené litre idú sám aj vo dvojici, Farebné konce len vo dvojici; druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 * Úlohy cez vysielačku a triedenie farieb sú v src/raca.js, práca pri vozňoch v src/raca-ulohy.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_RACA       = array( 'hrac1', 'hrac2', 'hrac3' );
const MYTN_RACA_DVAJA = 'hrac3'; // zapíše sa, len keď druhý hráč urobil aspoň jednu úlohu
const MYTN_RACA_VODIC = array( 'racpsy', 'racklob', 'raclit1' ); // úlohy samotného rušňovodiča, druhému hráčovi sa nerátajú
const MYTN_RACA_ST    = 'Bratislava-Rača';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_RACA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_RACA_DVAJA === $id;
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra, celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_RACA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_RACA_ST, 'n' => 'Areály pri stanici Rača', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
