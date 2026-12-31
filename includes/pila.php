<?php
/**
 * My Trains: tri misie pre pílu Rettenmeier v Liptovskom Hrádku (data/misie-pila.json, história v data/historia.json).
 * Odomkne ich kúpa areálu, každá ide raz za deň (includes/misie-majetok.php). Vlak dreva a štiepky idú samostatne aj vo dvojici: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 * Ranný posun hrá jeden hráč, koľaje a kroky sú v src/posun-misie.js, odmenu a čas stráži server tu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PILA       = array( 'hpil1', 'hpil2' );
const MYTN_PILA_ST    = 'Liptovský Hrádok';
const MYTN_PILA_POSUN = array( 'id' => 'hpil3', 'n' => 'Ranný posun na píle', 'eur' => 2500, 'xp' => 250, 'limit' => 1500, 'min' => 180, 't' => 'O chvíľu sa na píle začne ranná zmena a prázdne vozne ešte nie sú na mieste. Pristav ich k nakladaniu a naložené vozne so štiepkami priprav na odvoz.' );

/** Má hráč odmenu za ranný posun z posledných 24 hodín? */
function mytn_pila_dnes( $uid, $now ) {
	global $wpdb;
	return $uid && (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND druh = 'posun' AND stav = 'hotova' AND koniec > %d AND data LIKE %s", $uid, $now - 86400000, '%"vl":"' . MYTN_PILA_POSUN['id'] . '"%' ) ) > 0; // phpcs:ignore WordPress.DB
}

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$H   = mytn_misie_moje()['hlavne'];
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$uz  = mytn_hlavne_hotove( $uid );
	$m   = array();
	foreach ( MYTN_PILA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.', 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_PILA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	$p = MYTN_PILA_POSUN;
	if ( mytn_misie_st( MYTN_PILA_ST ) ) {
		$m[] = array( 'id' => $p['id'], 'n' => $p['n'], 't' => $p['t'], 'hraci' => 1, 'eur' => array( $p['eur'], $p['eur'] ), 'druh' => 'posun', 'hot' => mytn_pila_dnes( $uid, (int) round( microtime( true ) * 1000 ) ) );
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_PILA_ST, 'n' => 'Píla Liptovský Hrádok', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
