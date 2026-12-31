<?php
/**
 * My Trains: tri misie zo sladovne v Trnave (data/misie-sladovna.json, história v data/historia.json).
 * Patria k podniku sladovna (pole mis v data/priemysel.json). Prvé dve idú samostatne aj vo dvojici, Tridsať pivovarov je len pre dvoch: vodič a vozmajster (includes/karci.php). Obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_SLAD       = array( 'hsla1', 'hsla2', 'hsla3' );
const MYTN_SLAD_DVAJA = 'hsla3';
const MYTN_SLAD_ST    = 'Trnava';

/** Tridsať pivovarov smie prijať len vodič, s ktorým ide vozmajster. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || MYTN_SLAD_DVAJA !== $id ) {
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
	foreach ( MYTN_SLAD as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = MYTN_SLAD_DVAJA === $id;
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Hráča pozvi na Mape, celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_SLAD_ST, 'n' => 'Sladovňa Trnava', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
