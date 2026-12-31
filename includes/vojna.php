<?php
/**
 * My Trains: šesť vojenských misií pre dvoch s pancierovým vlakom Hurban (data/misie-bunker.json). Jeden vedie vlak, druhý je strelec.
 * Treba vlastný pancierový vlak (rušeň zo Zvolena, includes/pancier.php) a bunker pri vlastnom depe (includes/pozemky.php). Stačí, že oboje má jeden z dvojice.
 * Šiesta sa otvorí po prvých piatich. Celú odmenu dostanú obaja, strelec podľa toho, koľko úloh urobil. Úlohy strelca: src/strelec-ulohy.js.
 * Kým súbor s misiami nie je v MYTN_MISIE_SADY, hráč ich nevidí.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VOJNA = array( 'hbun1', 'hbun2', 'hbun3', 'hbun4', 'hbun5', 'hbun6' );

/** Splnené misie hráča. */
function mytn_vojna_splnene( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_vojna', true ) : array();
	return array_values( array_intersect( MYTN_VOJNA, is_array( $d ) ? $d : array() ) );
}

function mytn_vojna_vlak( $uid ) {
	global $wpdb;
	return $uid > 0 && (bool) $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_garaz WHERE user_id = %d AND rusen = 1 AND typ = %s LIMIT 1", $uid, MYTN_PANCIER_RUSEN ) ); // phpcs:ignore WordPress.DB
}

/** Čo hráčovi samému chýba; prázdne = má vlak aj bunker. */
function mytn_vojna_chyba( $uid ) {
	if ( ! mytn_vojna_vlak( $uid ) ) {
		return 'Najprv získaj pancierový vlak: splň všetkých šesť misií zo Zvolena.';
	}
	return function_exists( 'mytn_bunker_ma' ) && mytn_bunker_ma( $uid ) ? '' : 'Kúp si bunker pri svojom depe v časti Moje impérium.';
}

/** Dvojica vodiča a strelca z pohľadu hráča alebo null. */
function mytn_vojna_dvojica( $uid, $now ) {
	$d = $uid ? mytn_spol( $uid, $now ) : null;
	return mytn_spol_volna( $d ) ? $d : null;
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || ! in_array( $id, MYTN_VOJNA, true ) ) {
		return $pre;
	}
	$d    = mytn_vojna_dvojica( $uid, (int) round( microtime( true ) * 1000 ) );
	$host = '' === mytn_vojna_chyba( $uid ) ? (int) $uid : ( $d && '' === mytn_vojna_chyba( (int) $d['s'] ) ? (int) $d['s'] : 0 );
	if ( ! $host ) {
		return mytn_vojna_chyba( $uid ) . ' Stačí, že vlak aj bunker má jeden z vás dvoch.';
	}
	return 'hbun6' === $id && array_diff( MYTN_VOJNA, mytn_vojna_splnene( $host ), array( 'hbun6' ) ) ? 'Najprv splňte prvých päť vojenských misií.' : '';
}, 10, 3 );

/** Prečo sa misia teraz nedá začať: treba strelca. V ponuke sa ukáže aj bez neho. */
function mytn_vojna_prijat( $uid, $id, $now ) {
	if ( ! in_array( $id, MYTN_VOJNA, true ) ) {
		return '';
	}
	$d = mytn_vojna_dvojica( $uid, $now );
	return $d && $d['vodic'] === $uid ? '' : 'Túto misiu nemôžeš hrať sám. Pozvi druhého hráča do misie: Karta rušňovodiča, Spolujazdci, alebo klikni na hráča na mape. Keď pozvánku prijme, spusti misiu znova.';
}

/** Misie v spoločnom zozname. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H   = mytn_misie_moje()['hlavne'];
	$uid = get_current_user_id();
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$s   = mytn_vojna_splnene( $uid );
	$m   = array();
	foreach ( MYTN_VOJNA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ' Vlak a bunker stačí jednému z vás.', 'hraci' => 2, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => in_array( $id, $s, true ), 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) + ( MYTN_PANCIER_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_PANCIER_ST, 'n' => 'Vojenské misie s Hurbanom', 'kde' => 'Hrať online', 'typ' => 'specialna', 'nema' => ! ( function_exists( 'mytn_bunker_ma' ) && mytn_bunker_ma( $uid ) ), 'm' => $m, 'kup' => null );
	}
	return $o;
} );

/** Misia je v cieli: zapíše ju obom, ak strelec urobil aspoň jednu úlohu. Volá sa pred odmenou, tá prácu dvojice vynuluje. Vráti údaje na kartu alebo null. */
function mytn_vojna_koniec( $uid, $id, $now ) {
	if ( ! $uid || ! in_array( $id, MYTN_VOJNA, true ) ) {
		return null;
	}
	$d  = mytn_vojna_dvojica( $uid, $now );
	$ok = $d && $d['vodic'] === $uid && mytn_karci_podiel( mytn_spol_meta( $uid ) ) > 0;
	foreach ( $ok ? array( (int) $uid, (int) $d['s'] ) : array() as $u ) {
		update_user_meta( $u, 'mytn_vojna', array_values( array_unique( array_merge( mytn_vojna_splnene( $u ), array( $id ) ) ) ) );
	}
	return array( 'n' => count( mytn_vojna_splnene( $uid ) ), 'z' => count( MYTN_VOJNA ), 'sam' => $ok ? 0 : 1 );
}
