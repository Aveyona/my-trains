<?php
/**
 * My Trains: štyri misie z dielne vozňov a nákladných skladov pri stanici Trnava (data/misie-tsk.json, história v data/historia.json).
 * Patria k podnikom tsdielna a tssklady (pole mis v data/priemysel.json), kto ich vidí, rozhoduje spoločný kód. Kapor v cisterne a Vlak číslo 919 idú sám aj vo dvojici, Noc, keď sa sťahovala stanica len vo dvojici, V tieni vlaku len sám.
 * Druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu. Jazdné úlohy sú v src/tsk.js, práca druhého hráča v src/tsk-ulohy.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_TSK       = array( 'htsk1', 'htsk2', 'htsk3', 'htsk4' );
const MYTN_TSK_VOZ   = array( 'htsk1', 'htsk2', 'htsk4' ); // v týchto má druhý hráč prácu
const MYTN_TSK_DVAJA = 'htsk2';
const MYTN_TSK_ST    = 'Trnava';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_TSK as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_TSK_DVAJA === $id;
			$t   = $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi na Mape ako vozmajstra, celú odmenu dostanete obaja.' : ( in_array( $id, MYTN_TSK_VOZ, true ) ? ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' : '' ) );
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $t, 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_TSK_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_TSK_ST, 'n' => 'Dielňa vozňov a nákladné sklady Trnava', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
