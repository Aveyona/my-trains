<?php
/**
 * My Trains: tri misie okolo papierne a teplárne v Žiline (data/misie-zilina.json, história v data/historia.json).
 * Odomkne ich kúpa areálu, každá ide raz za deň (includes/misie-majetok.php). Každá ide samostatne aj vo dvojici: druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ZILINA    = array( 'hzil1', 'hzil2', 'hzil3' );
const MYTN_ZILINA_ST = 'Žilina osobná stanica';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_ZILINA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( 'hzil3' === $id ? ' Najlepšie sa hrá vo dvojici: druhý hráč ťa navádza na skládke a otvára klapky. Sám ju zvládneš tiež, navádza ťa skládka.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster.' ) . ' Celú odmenu dostanete obaja.', 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_ZILINA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_ZILINA_ST, 'n' => 'Papiereň a tepláreň Žilina', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );

/** Kroky misií, ktoré plní sám vodič za jazdy. Pomocník ich nerobí a do jeho úloh sa nerátajú. */
const MYTN_ZILINA_VODIC = array( 'zvaha1', 'zvaha2', 'zvyh1', 'zvyh2', 'zvyh3', 'zsklad' );

/** Akcia zilnav: druhý hráč navádza vlak na skládke. h = 1 pokračuj, 2 spomaľ, 3 krokom, 4 stoj. Uloží sa druhému hráčovi, vodič to dostane so stavom dvojice. */
function mytn_zilina_navadz( $uid, $in, $now ) {
	global $wpdb;
	$d = mytn_spol( $uid, $now );
	$h = (int) ( $in['h'] ?? 0 );
	if ( ! $d || 'vozmajster' !== $d['rola'] || $d['vodic'] === $uid || $h < 1 || $h > 4 ) {
		return new WP_Error( 'zilina', 'Teraz nikoho nenavádzaš.', array( 'status' => 409 ) );
	}
	$m = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' ORDER BY id DESC LIMIT 1", $d['vodic'] ) ), true ); // phpcs:ignore WordPress.DB
	if ( ! in_array( $m['vl'] ?? '', array( 'hzil3', 'hkov3', 'hskl3' ), true, array( 'hzil3', 'htau3' ), true, array( 'hzil3', 'hnmv1' ), true ) ) { // hkov3 drôt pri bubne, hskl3 prúd do pecí (src/trnava-zapad.js) // htau3: druhý hráč hlási podľa radaru (includes/automobilka.php) // hnmv1 = stráž pri výhybkách, src/nove-mesto.js
		return new WP_Error( 'zilina', 'Vodič teraz nemá misiu, v ktorej ho riadiš.', array( 'status' => 409 ) );
	}
	$s = (array) get_user_meta( $uid, 'mytn_zilnav', true );
	update_user_meta( $uid, 'mytn_zilnav', array( (int) ( $s[0] ?? 0 ) % 1000 + 1, $h, $now ) );
	return array( 'ok' => true );
}

/** Posledné hlásenie druhého hráča pre vodiča: číslo hlásenia × 10 + h, 0 = žiadne za poslednú minútu. */
function mytn_zilina_hlasenie( $pomocnik, $now ) {
	$s = (array) get_user_meta( $pomocnik, 'mytn_zilnav', true );
	return (int) ( $s[2] ?? 0 ) > $now - 60000 ? (int) $s[0] * 10 + (int) $s[1] : 0;
}
