<?php
/**
 * My Trains: misie so zlatom z Kremnice (data/misie-zlato.json).
 * Tri bežné misie sú pre každého. Tri misie stanice sú pre dvoch a odomkne ich drahý podiel v Kremnici (MYTN_POD_ZLATO v includes/podiely.php), stačí, že ho má jeden z dvojice.
 * Vodič vedie vlak, druhý hráč je strážca zlata: jeho úlohy prijíma includes/karci.php, texty sú v src/zlato.js.
 * Každý vlak so zlatom, ktorý dôjde do cieľa, hneď zarobí všetkým majiteľom podielov, aj keď ho vedie niekto iný. Tento zisk nepatrí do denného stropu podielov.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ZLATO_BEZNE     = array( 'hzlato1', 'hzlato2', 'hzlato3' );
const MYTN_ZLATO_DVAJA     = array( 'hzlato4', 'hzlato5', 'hzlato6' );
const MYTN_ZLATO_MISIE_VER = 1; // zvýšiť, keď do data/misie-zlato.json pribudnú misie, a pridať len tie nové

/** Pridá misie do nastavenia raz; čo správca neskôr zmení alebo zmaže, ostane podľa neho. */
add_action( 'init', function () {
	if ( (int) get_option( 'mytn_zlato_misie', 0 ) >= MYTN_ZLATO_MISIE_VER ) {
		return;
	}
	update_option( 'mytn_zlato_misie', MYTN_ZLATO_MISIE_VER );
	$z = json_decode( (string) file_get_contents( MYTN_DIR . 'data/misie-zlato.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( is_array( $z ) ) {
		$z            = mytn_misie_clean( $z );
		$o            = mytn_misie_moje();
		$o['hlavne'] += $z['hlavne'];
		$o['bocne']  += $z['bocne'];
		update_option( 'mytn_misie_moje', $o, false );
	}
}, 20 );

/** Má hráč sám dosť percent Kremnice na misie so zlatom? */
function mytn_zlato_podiel( $uid ) {
	return $uid > 0 && count( mytn_pod_cisla( MYTN_POD_ZLATO, $uid ) ) >= mytn_pod_nast()['zlmisie'];
}

/** Dvojica vodiča a strážcu z pohľadu hráča alebo null. */
function mytn_zlato_dvojica( $uid, $now ) {
	$d = $uid ? mytn_spol( $uid, $now ) : null;
	return $d && 'strazca' === $d['rola'] ? $d : null;
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || ! in_array( $id, MYTN_ZLATO_DVAJA, true ) || mytn_zlato_podiel( $uid ) ) {
		return $pre;
	}
	$d = mytn_zlato_dvojica( $uid, (int) round( microtime( true ) * 1000 ) );
	return $d && mytn_zlato_podiel( (int) $d['s'] ) ? '' : 'Odomkne sa, keď máš v stanici Kremnica aspoň ' . mytn_pod_nast()['zlmisie'] . ' %. Stačí, že ich má jeden z vás dvoch.';
}, 10, 3 );

/** Prečo sa misia teraz nedá začať: treba strážcu. V ponuke sa ukáže aj bez neho. */
function mytn_zlato_prijat( $uid, $id, $now ) {
	$d = in_array( $id, MYTN_ZLATO_DVAJA, true ) ? mytn_zlato_dvojica( $uid, $now ) : null;
	return ! in_array( $id, MYTN_ZLATO_DVAJA, true ) || ( $d && $d['vodic'] === $uid ) ? '' : 'Túto misiu nemôžeš hrať sám. Pozvi druhého hráča ako strážcu zlata: Karta rušňovodiča, Spolujazdci, alebo klikni na hráča v Mape vlakov. Keď pozvánku prijme, spusti misiu znova.';
}

/** Misie stanice v spoločnom zozname. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H   = mytn_misie_moje()['hlavne'];
	$uid = get_current_user_id();
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$m   = array();
	foreach ( MYTN_ZLATO_DVAJA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'], 'hraci' => 2, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) );
		}
	}
	$o[] = array( 'st' => MYTN_POD_ZLATO, 'n' => 'Zlato z Kremnice', 'kde' => 'Hrať, Jazda online', 'typ' => 'specialna', 'm' => $m, 'kup' => mytn_zlato_podiel( $uid ) ? null : mytn_misie_kup_podiel( MYTN_POD_ZLATO, mytn_pod_nast()['zlmisie'] ) );
	return $o;
} );

/**
 * Vlak so zlatom je v cieli: každý majiteľ podielu v Kremnici hneď dostane zisk za svoje percentá. Percentá kúpené dnes zarábajú od zajtra.
 * Kľúč s číslom misie nepustí druhú výplatu. Skúšobné účty a hráči s podvodom zisk nevyrobia. Vráti, koľko z toho dostal sám rušňovodič.
 */
function mytn_zlato_odviezol( $uid, $m, $dat ) {
	global $wpdb;
	$e = mytn_pod_nast()['zlvlak'];
	if ( ! in_array( $dat['vl'] ?? '', array_merge( MYTN_ZLATO_BEZNE, MYTN_ZLATO_DVAJA ), true ) || ! $e || mytn_cheat( $uid ) || in_array( (int) $uid, mytn_testeri(), true ) ) {
		return 0;
	}
	$moje = 0;
	$t    = mytn_pod_tab();
	$den  = intdiv( mytn_polnoc(), 1000 );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, COUNT(*) n FROM $t WHERE st = %s AND cas < %d GROUP BY user_id", MYTN_POD_ZLATO, $den ) ) as $r ) { // phpcs:ignore WordPress.DB
		$x = mytn_zivy( $e, $uid, $r->user_id ); // za vlak iného živého hráča viac
		if ( mytn_na_ucet( (int) $r->user_id, $x * $r->n, 'stanica', 'Vlak so zlatom: ' . MYTN_POD_ZLATO, 'stanice-zlato-' . (int) $m->id . '-' . (int) $r->user_id ) ) {
			$wpdb->query( $wpdb->prepare( "UPDATE $t SET zar = zar + %d WHERE st = %s AND user_id = %d AND cas < %d", $x, MYTN_POD_ZLATO, (int) $r->user_id, $den ) ); // phpcs:ignore WordPress.DB
			$moje += (int) $r->user_id === (int) $uid ? $x * $r->n : 0;
		}
	}
	return (int) $moje;
}

/** Ponuka misií po vytvorení dvojice: vodič bez podielu ju dostane od strážcu, ktorý podiel má. */
add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/zlato', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn() => array( 'hlavne' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( get_current_user_id() ) ) ) );
} );
