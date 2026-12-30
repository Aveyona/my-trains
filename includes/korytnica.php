<?php
/**
 * My Trains: Korytnička, prepínač, zámok a štyri misie (data/misie-korytnica.json, história v data/historia.json).
 * Misie odomkne kúpa kúpeľov Korytnica a idú po sebe. Za všetky štyri dostane hráč natrvalo motorový rušeň T 47.020, ku kúpe parný U 37.006.
 * Kúpu a zárobok robí iný súbor: vlastníctvo hlási filtrom mytn_korytnica_ma a po kúpe zavolá mytn_korytnica_kupene().
 * Kým je prepínač vypnutý, hráč nevidí nič a misie sa ani nenačítajú.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_KORYTNICA_HRA    = 0; // 1 = pre všetkých hráčov; voľba mytn_korytnica_zap má prednosť
const MYTN_KORYTNICA        = array( 'hkor1', 'hkor2', 'hkor3', 'hkor4' );
const MYTN_KORYTNICA_ST     = 'Korytnica kúpele';
const MYTN_KORYTNICA_KUPA   = 'u37';
const MYTN_KORYTNICA_ODMENA = 't47';

/** Je Korytnička v hre? */
function mytn_korytnica_zap() {
	return (bool) (int) get_option( 'mytn_korytnica_zap', MYTN_KORYTNICA_HRA );
}

/** Patria kúpele Korytnica hráčovi? */
function mytn_korytnica_ma( $uid ) {
	return $uid > 0 && mytn_korytnica_zap() && (bool) apply_filters( 'mytn_korytnica_ma', false, (int) $uid );
}

/** Údaj pre hru, window.MYTN_CONFIG.korytnica. */
function mytn_korytnica_cfg( $uid ) {
	return array( 'zap' => mytn_korytnica_zap() ? 1 : 0, 'ma' => mytn_korytnica_ma( $uid ) ? 1 : 0 );
}

/** Splnené misie hráča. */
function mytn_korytnica_splnene( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_korytnica', true ) : array();
	return array_values( array_intersect( MYTN_KORYTNICA, is_array( $d ) ? $d : array() ) );
}

/** Hráč práve kúpil kúpele: dostane parný rušeň, druhý raz už nie. */
function mytn_korytnica_kupene( $uid ) {
	return mytn_garaz_daruj( $uid, MYTN_KORYTNICA_KUPA );
}

/** Motorový rušeň za všetky misie; true = práve pribudol. */
function mytn_korytnica_daruj( $uid ) {
	return ! array_diff( MYTN_KORYTNICA, mytn_korytnica_splnene( $uid ) ) && mytn_garaz_daruj( $uid, MYTN_KORYTNICA_ODMENA );
}

/** Pridá misie do nastavenia raz, až keď je Korytnička zapnutá a hra pozná všetky jej stanice: neznáme stanice by sa pri načítaní zmazali. Preto súbor nie je v MYTN_MISIE_SADY. */
add_action( 'init', function () {
	if ( ! mytn_korytnica_zap() || get_option( 'mytn_korytnica_misie' ) ) {
		return;
	}
	$z = json_decode( (string) file_get_contents( MYTN_DIR . 'data/misie-korytnica.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( ! is_array( $z ) ) {
		return;
	}
	$st = array_filter( array_merge( array_column( $z['hlavne'], 'zac' ), array_column( $z['hlavne'], 'ciel' ), array_column( $z['bocne'], 'stan' ) ) );
	foreach ( $st as $s ) {
		if ( mytn_stanica_index( $s ) < 0 ) {
			return;
		}
	}
	update_option( 'mytn_korytnica_misie', 1 );
	$z            = mytn_misie_clean( $z );
	$o            = mytn_misie_moje();
	$o['hlavne'] += $z['hlavne'];
	$o['bocne']  += $z['bocne'];
	update_option( 'mytn_misie_moje', $o, false );
}, 20 );

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	$i = array_search( $id, MYTN_KORYTNICA, true );
	if ( '' !== $pre || false === $i ) {
		return $pre;
	}
	if ( ! mytn_korytnica_zap() ) {
		return 'Korytnička teraz nejazdí.';
	}
	if ( ! mytn_korytnica_ma( $uid ) ) {
		return 'Odomkne sa kúpou kúpeľov Korytnica v Mojom biznise.';
	}
	return $i && ! in_array( MYTN_KORYTNICA[ $i - 1 ], mytn_korytnica_splnene( $uid ), true ) ? 'Najprv splň predchádzajúcu misiu Korytničky.' : '';
}, 10, 3 );

/** Misie stanice v spoločnom zozname. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$H   = mytn_misie_moje()['hlavne'];
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$s   = mytn_korytnica_splnene( $uid );
	$m   = array();
	if ( mytn_korytnica_ma( $uid ) ) { // kto kúpil alebo splnil skôr, než boli rušne v cenníku
		mytn_korytnica_kupene( $uid );
		mytn_korytnica_daruj( $uid );
	}
	foreach ( MYTN_KORYTNICA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'], 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => in_array( $id, $s, true ), 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) + ( MYTN_KORYTNICA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	$o[] = array( 'st' => MYTN_KORYTNICA_ST, 'n' => 'Korytnička', 'kde' => 'Hrať, Jazda online', 'typ' => 'specialna', 'm' => $m, 'kup' => null );
	return $o;
} );

/** Misia je v cieli: zapíše ju hráčovi. Vráti údaje na kartu alebo null. */
function mytn_korytnica_koniec( $uid, $id ) {
	if ( ! $uid || ! in_array( $id, MYTN_KORYTNICA, true ) ) {
		return null;
	}
	update_user_meta( $uid, 'mytn_korytnica', array_values( array_unique( array_merge( mytn_korytnica_splnene( $uid ), array( $id ) ) ) ) );
	$dar = mytn_korytnica_daruj( $uid );
	return array( 'n' => count( mytn_korytnica_splnene( $uid ) ), 'z' => count( MYTN_KORYTNICA ), 'dar' => $dar ? 1 : 0 );
}
