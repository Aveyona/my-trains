<?php
/**
 * My Trains: štyri misie z automobilky pri Trnave (data/misie-automobilka.json, história v data/historia.json).
 * Patria k podniku trnava (pole mis v data/priemysel.json), vlastníctvo a denný limit stráži spoločný kód. Krúpy idú aj vo dvojici: druhý hráč je vozmajster, vidí radar a navádza vodiča (akcia zilnav v includes/zilina.php), obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_AUTOMOBILKA       = array( 'htau1', 'htau2', 'htau3', 'htau4' );
const MYTN_AUTOMOBILKA_VOZ   = array( 'htau3' );
const MYTN_AUTOMOBILKA_ST    = 'Trnava';
/** Kroky, ktoré plní sám vodič za jazdy, pomocníkovi sa nerátajú (src/automobilka.js). */
const MYTN_AUTOMOBILKA_VODIC = array( 'tafoto', 'tanavi1', 'tanavi2', 'takrup', 'tarampa', 'tavyh1', 'tavyh2' );

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_AUTOMOBILKA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( in_array( $id, MYTN_AUTOMOBILKA_VOZ, true ) ? ' Najlepšie sa hrá vo dvojici, druhého hráča pozvi na Mape ako vozmajstra. Sám ju zvládneš tiež, radar vidíš v paneli. Celú odmenu dostanete obaja.' : '' ), 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_AUTOMOBILKA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_AUTOMOBILKA_ST, 'n' => 'Automobilka Trnava', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
