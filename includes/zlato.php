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
const MYTN_ZLATO_PRIBEH    = 'hzlato7'; // druhá časť príbehu Trinásty vozík, prvá je pod zemou (vozik v includes/bana-misie.php)
const MYTN_ZLATO_MISIE_VER = 2; // zvýšiť, keď do data/misie-zlato.json pribudnú misie, a pridať len tie nové

/** Pridá misie do nastavenia raz; čo správca neskôr zmení alebo zmaže, ostane podľa neho. */
add_action( 'init', function () {
	$bolo = (int) get_option( 'mytn_zlato_misie', 0 );
	if ( $bolo >= MYTN_ZLATO_MISIE_VER ) {
		return;
	}
	update_option( 'mytn_zlato_misie', MYTN_ZLATO_MISIE_VER );
	$z = json_decode( (string) file_get_contents( MYTN_DIR . 'data/misie-zlato.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( is_array( $z ) ) {
		if ( $bolo ) { // kto má prvých šesť misií, dostane len novú; čo správca medzitým zmazal, sa nevráti
			$z = array( 'hlavne' => array_intersect_key( $z['hlavne'], array( MYTN_ZLATO_PRIBEH => 1 ) ), 'bocne' => array_intersect_key( $z['bocne'], array( 'xzla71' => 1 ) ) );
		}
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
	return mytn_spol_volna( $d ) ? $d : null;
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || ! in_array( $id, MYTN_ZLATO_DVAJA, true ) || mytn_zlato_podiel( $uid ) ) {
		return $pre;
	}
	$d = mytn_zlato_dvojica( $uid, (int) round( microtime( true ) * 1000 ) );
	return $d && mytn_zlato_podiel( (int) $d['s'] ) ? '' : 'Odomkne sa, keď máš v stanici Kremnica aspoň ' . mytn_pod_nast()['zlmisie'] . ' %. Stačí, že ich má jeden z vás dvoch.';
}, 10, 3 );

/** Nočný vlak sa otvorí tomu, kto má za sebou časť pod zemou; vo dvojici stačí jeden. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || MYTN_ZLATO_PRIBEH !== $id || mytn_zlato_vozik( $uid ) ) {
		return $pre;
	}
	$d = mytn_zlato_dvojica( $uid, (int) round( microtime( true ) * 1000 ) );
	return $d && mytn_zlato_vozik( (int) $d['s'] ) ? '' : 'Najprv vyvez zlato z bane: stanica Kremnica, baňa, misia Trinásty vozík.';
}, 10, 3 );

function mytn_zlato_vozik( $uid ) {
	return $uid > 0 && isset( mytn_bm_stav( $uid )['s']['vozik'] );
}

/** Koniec príbehu: dukát s vozíkom do profilu, aj strážcovi, ktorý niečo urobil. Volá sa pred odmenou dvojice, tá jej stav vynuluje. */
function mytn_zlato_dukat( $uid, $vl, $now ) {
	if ( MYTN_ZLATO_PRIBEH !== $vl || mytn_cheat( $uid ) ) {
		return;
	}
	mytn_pripis( $uid, 0, 0, 0, false, 'dukat', false );
	do_action( 'mytn_zlato_koniec', $uid, $now );
	$d = mytn_zlato_dvojica( $uid, $now );
	if ( $d && $d['vodic'] === $uid && mytn_karci_podiel( mytn_spol_meta( $uid ) ) > 0 ) {
		mytn_pripis( (int) $d['s'], 0, 0, 0, false, 'dukat', false );
	}
}

/** Misie, ktoré sa bez strážcu nedajú začať: zlato z Kremnice a prevoz do centrálnej banky (includes/centrala-misie.php). */
function mytn_zlato_dvaja() {
	return array_merge( MYTN_ZLATO_DVAJA, defined( 'MYTN_CB_DVAJA' ) ? MYTN_CB_DVAJA : array() );
}

/** Prečo sa misia teraz nedá začať: treba strážcu. V ponuke sa ukáže aj bez neho. */
function mytn_zlato_prijat( $uid, $id, $now ) {
	$s = in_array( $id, mytn_zlato_dvaja(), true );
	$d = $s ? mytn_zlato_dvojica( $uid, $now ) : null;
	return ! $s || ( $d && $d['vodic'] === $uid ) ? '' : 'Túto misiu nemôžeš hrať sám. Pozvi druhého hráča do misie: Karta rušňovodiča, Spolujazdci, alebo klikni na hráča v Mape. Keď pozvánku prijme, spusti misiu znova.';
}

/** Nová ponuka hlavných misií, keď sa hráčovi otvorila ďalšia. */
function mytn_zlato_ponuka( $uid ) {
	return array( 'hlavne' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( $uid ) );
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
	$o[] = array( 'st' => MYTN_POD_ZLATO, 'n' => 'Zlato z Kremnice', 'kde' => 'Hrať online', 'typ' => 'specialna', 'nema' => ! mytn_zlato_podiel( $uid ), 'm' => $m, 'kup' => mytn_zlato_podiel( $uid ) ? null : mytn_misie_kup_podiel( MYTN_POD_ZLATO, mytn_pod_nast()['zlmisie'] ) );
	$p   = $H[ MYTN_ZLATO_PRIBEH ] ?? array();
	if ( ! empty( $p['zap'] ) ) {
		$e   = (int) $p['eur'];
		$o[] = array( 'st' => MYTN_POD_ZLATO, 'n' => 'Misie zlatej bane', 'kde' => 'Hrať online', 'typ' => 'specialna', 'nema' => ! mytn_ban_ma( $uid, mytn_bm_bana( 'vozik' )['bana'] ), 'm' => array( array( 'id' => MYTN_ZLATO_PRIBEH, 'n' => $p['nazov'], 't' => $p['t'], 'hraci' => 2, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, MYTN_ZLATO_PRIBEH ) ) ) );
	}
	return $o;
} );

/**
 * Vlak so zlatom je v cieli: každý majiteľ podielu v Kremnici hneď dostane zisk za svoje percentá. Percentá kúpené dnes zarábajú od zajtra.
 * Kľúč s číslom misie nepustí druhú výplatu. Skúšobné účty a hráči s podvodom zisk nevyrobia. Vráti, koľko z toho dostal sám rušňovodič.
 */
function mytn_zlato_odviezol( $uid, $m, $dat ) {
	global $wpdb;
	$e = mytn_pod_nast()['zlvlak'];
	if ( ! in_array( $dat['vl'] ?? '', array_merge( MYTN_ZLATO_BEZNE, MYTN_ZLATO_DVAJA, array( MYTN_ZLATO_PRIBEH ) ), true ) || ! $e || mytn_cheat( $uid ) || in_array( (int) $uid, mytn_testeri(), true ) ) {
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
	register_rest_route( 'my-trains/v1', '/zlato', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn() => mytn_zlato_ponuka( get_current_user_id() ) ) );
} );
