<?php
/**
 * My Trains: misie z areálu Drevina Turany (data/misie-turany.json, história v data/historia.json). Podnik je v data/priemysel.json, nočná pešia časť v includes/vykres.php.
 * Hrať ich môže majiteľ podniku, raz za deň (väzba mis v data/priemysel.json, kontrolu robí spoločný kód). Každá ide samostatne aj vo dvojici: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 * Výkres do múzea (htur1) je druhá časť misie Výkres z roku 1940: odomkne sa, keď hráč výkres v noci nájde.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_TURANY    = array( 'htur1', 'htur2', 'htur3', 'htur4' );
const MYTN_TURANY_ST = 'Turany';

add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	return $pre || 'htur1' !== $id || mytn_vykres_stav( $uid )['u'] ? $pre : 'Najprv v noci nájdi starý výkres v areáli v Turanoch.';
}, 10, 3 );

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$H   = mytn_misie_moje()['hlavne'];
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$uz  = mytn_hlavne_hotove( $uid );
	$m   = array();
	if ( mytn_misie_st( MYTN_TURANY_ST ) ) {
		$m[] = array( 'id' => 'vykres', 'n' => 'Výkres z roku 1940', 't' => 'V noci pešo prejdi areál starej píly, podľa opisu nájdi výkres z roku 1940 a potichu s ním odíď po vlečke. Dá sa hrať sám aj vo dvojici.', 'hraci' => 1, 'eur' => array( (int) round( MYTN_VYKRES_EUR * min( $ob ) ), (int) round( MYTN_VYKRES_EUR * max( $ob ) ) ), 'druh' => 'pribeh', 'hot' => mytn_vykres_stav( $uid )['u'] > 0 );
	}
	foreach ( MYTN_TURANY as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.', 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ), 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) + ( MYTN_TURANY_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_TURANY_ST, 'n' => 'Drevina Turany', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );
