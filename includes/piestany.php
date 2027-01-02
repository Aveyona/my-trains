<?php
/**
 * My Trains: štyri misie zo skladu dreva pri stanici Piešťany (data/misie-piestany.json, história v data/historia.json).
 * Patria k podniku piestany (pole mis v data/priemysel.json). Tri idú samostatne aj vo dvojici, Dvadsaťdva ton ticha je len pre dvoch: vodič a vozmajster (includes/karci.php). Obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PIESTANY       = array( 'hpie1', 'hpie2', 'hpie3', 'hpie4' );
const MYTN_PIESTANY_DVAJA = 'hpie3';
const MYTN_PIESTANY_ST    = 'Piešťany';
const MYTN_PIESTANY_TRAMY = array( 'xpie34', 'xpie35', 'xpie36' ); // trámy pod sochu, dáva ich src/piestany.js po zdvihu žeriava

/** Dvadsaťdva ton ticha smie prijať len vodič, s ktorým ide vozmajster. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || MYTN_PIESTANY_DVAJA !== $id ) {
		return $pre;
	}
	$d = mytn_spol( $uid, (int) round( microtime( true ) * 1000 ) );
	return $d && 'vozmajster' === $d['rola'] && $d['vodic'] === $uid ? '' : 'Táto misia je pre dvoch. Na Mape klikni na hráča a pozvi ho do misie.';
}, 10, 3 );

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_PIESTANY as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_PIESTANY_DVAJA === $id;
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Hráča pozvi na Mape, celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_PIESTANY_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_PIESTANY_ST, 'n' => 'Sklad dreva Piešťany', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
