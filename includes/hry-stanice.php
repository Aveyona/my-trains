<?php
/**
 * My Trains: dvere k iným hrám webu v hale stanice Ružomberok (src/stanica-vnutri.js, src/herna.js).
 * My Snooker je pre všetkých zadarmo. Ružomberský byt (doplnok My Rooms) si prihlásený hráč raz kúpi za herné eurá, potom sa mu dvere otvárajú vždy.
 * Na tabuli medzi oknami je návod k misiám v Čiernom Balogu podľa toho, čo hráč už má (mytn_karci_navod).
 * Kúpu overuje a zapisuje server: vlastníctvo je v mytn_byt pri používateľovi, platba má v pohyboch kľúč byt-ID, preto sa nedá zaplatiť dvakrát.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_BYT_CENA = 1500; // herných €

function mytn_byt_ma( $uid ) {
	return $uid && (bool) get_user_meta( $uid, 'mytn_byt', true );
}

/** Adresy hier dávajú ich doplnky; ak doplnok nie je zapnutý, dvere sú zatvorené. */
function mytn_hry_cfg( $uid ) {
	$byt = function_exists( 'myrm_game_url' ) ? myrm_game_url() : '';
	$ma  = mytn_byt_ma( $uid );
	return array(
		'snooker' => function_exists( 'mysn_url' ) ? mysn_url() : '',
		'byt'     => array( 'je' => '' !== $byt, 'mam' => $ma, 'cena' => MYTN_BYT_CENA, 'url' => $ma ? $byt : '' ),
		'karci'   => mytn_karci_navod( $uid ),
	);
}

/**
 * Údaje na tabuľu s návodom: st = stanica s podielom, cena podielu, zap = podiel sa predáva, ma = hráč ho má, dar = elektráreň už dostal,
 * m = misie v poradí ( n názov, zo = kde začína, eur = [ od, do ] podľa obtiažnosti, ok = splnená ). Null, kým misie v hre nie sú.
 */
function mytn_karci_navod( $uid ) {
	$st = 'Čierny Balog';
	if ( ! function_exists( 'mytn_misie_stanic' ) || ! isset( mytn_pod_misijne()[ $st ] ) ) {
		return null;
	}
	$n  = mytn_pod_nast();
	$s  = mytn_karci_stav( $uid );
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$m  = array();
	foreach ( mytn_misie_stanic() as $q ) {
		foreach ( $st === $q['st'] ? $q['m'] : array() as $x ) {
			if ( in_array( $x['id'] ?? '', MYTN_KARCI, true ) ) {
				$m[] = array( 'n' => $x['n'], 'zo' => $x['zo'] ?? $st, 'eur' => array( (int) round( $x['eur'] * min( $ob ) ), (int) round( $x['eur'] * max( $ob ) ) ), 'ok' => in_array( $x['id'], $s['s'], true ) );
			}
		}
	}
	return $m ? array( 'st' => $st, 'cena' => $n['misie'], 'zap' => (bool) $n['zap'], 'ma' => mytn_podiel_ma( $uid, $st ), 'dar' => $s['dar'] > 0, 'm' => $m ) : null;
}

function mytn_byt_rest() {
	$uid = get_current_user_id();
	$zle = fn( $x ) => new WP_Error( 'byt', $x, array( 'status' => 409 ) );
	if ( ! function_exists( 'myrm_game_url' ) ) {
		return $zle( 'Byt je teraz zatvorený.' );
	}
	if ( ! mytn_byt_ma( $uid ) ) {
		$raz = 'byt-' . $uid;
		// zapísaný pohyb znamená zaplatené: kúpa prerušená pred zápisom vlastníctva sa dokončí bez ďalšej platby
		if ( ! mytn_pohyb_je( $raz ) && ! mytn_zaplat( $uid, MYTN_BYT_CENA, 'byt', 'Kúpa bytu v Ružomberku', $raz ) && ! mytn_pohyb_je( $raz ) ) {
			return $zle( 'Na účte nemáš dosť peňazí. Byt stojí ' . mytn_rv_eur( MYTN_BYT_CENA ) . '.' );
		}
		update_user_meta( $uid, 'mytn_byt', time() );
	}
	return array( 'hry' => mytn_hry_cfg( $uid ), 'profil' => mytn_profil( $uid ) );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/byt', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => 'mytn_byt_rest' ) );
	register_rest_route( 'my-trains/v1', '/navod', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn() => array( 'karci' => mytn_karci_navod( get_current_user_id() ) ) ) );
} );

/** dvere k hrám v zozname staníc, ktoré majú čo ponúknuť (includes/misie-stanic.php) */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$m = array();
	if ( function_exists( 'mysn_url' ) ) {
		$m[] = array( 'id' => 'snooker', 'n' => 'My Snooker', 't' => 'Dvere v hale otvoria 3D snooker v novej karte, zadarmo.', 'hraci' => 1, 'eur' => null, 'druh' => 'ina' );
	}
	if ( function_exists( 'myrm_game_url' ) ) {
		$m[] = array( 'id' => 'byt', 'n' => 'Ružomberský byt', 't' => 'Byt s tajnou miestnosťou. Kúpiš ho raz za ' . mytn_rv_eur( MYTN_BYT_CENA ) . ' v herných eurách.', 'hraci' => 1, 'eur' => null, 'druh' => 'ina' );
	}
	if ( $m ) {
		$o[] = array( 'st' => 'Ružomberok', 'n' => 'Ďalšie hry', 'kto' => '', 'kde' => 'Pešo do stanice, dvere sú v hale pri hlavnom východe', 'm' => $m );
	}
	return $o;
} );
