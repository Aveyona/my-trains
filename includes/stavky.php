<?php
/**
 * My Trains: stávky na zápasy, výhradne za herné eurá. Staviť môže len hráč, ktorý vlastní štadión ( includes/stadiony.php ).
 * Kurz = ( 100 − marža ) / šanca, z tých istých šancí sa aj žrebuje, takže stávkami sa dlhodobo zarobiť nedá. Kurz sa pri podaní uloží a už sa nemení.
 * Stávka platí, len keď je k nej zapísaná platba ( pohyb stavka-zápas-hráč ).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_STAVKA_MIN  = 10;  // € najmenšia stávka
const MYTN_STAVKA_KMAX = 800; // najvyšší kurz × 100
const MYTN_STAVKA_TIPY = array( '1', '0', '2' ); // domáci, remíza, hostia, v poradí mytn_sta_sance()

function mytn_stavky_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_stavky';
}

function mytn_stavky_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$c = $wpdb->get_charset_collate();
	dbDelta( 'CREATE TABLE ' . mytn_stavky_tab() . " (
  zapas bigint(20) unsigned NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  tip char(1) NOT NULL,
  eur int(11) NOT NULL DEFAULT 0,
  kurz int(11) NOT NULL DEFAULT 0,
  den char(10) NOT NULL,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  stav tinyint(4) NOT NULL DEFAULT 0,
  vyhra int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (zapas,user_id),
  KEY hrac (user_id,cas)
) $c;" );
}

/** Kurzy × 100 na domácich, remízu a hostí. */
function mytn_stavky_kurzy( $sance, $n ) {
	return array_map( fn( $s ) => min( MYTN_STAVKA_KMAX, max( 101, intdiv( ( 100 - $n['marza'] ) * 10000, $s ) ) ), $sance );
}

/** Zápasy pre hru: vys = [ góly, góly ], skut = 1 skutočný výsledok, k = kurzy, kým sa dá staviť, moja = [ tip, €, kurz, stav, výhra ]; stav 0 čaká, 1 vyhrala, 2 prehrala, 3 vrátená. */
function mytn_stavky_zapasy( $Z, $uid, $n, $now ) {
	global $wpdb;
	$ids = array_map( fn( $z ) => (int) $z->id, $Z );
	$M   = array();
	foreach ( $ids ? (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_stavky_tab() . ' WHERE user_id = %d AND zapas IN (' . implode( ',', $ids ) . ')', $uid ) ) : array() as $r ) { // phpcs:ignore WordPress.DB -- samé celé čísla
		$M[ (int) $r->zapas ] = array( $r->tip, (int) $r->eur, (int) $r->kurz, (int) $r->stav, (int) $r->vyhra );
	}
	$S = mytn_sta_sila();
	return array_map( function ( $z ) use ( $M, $S, $n, $now ) {
		$o = array( 'id' => (int) $z->id, 'l' => 'L' === $z->druh ? 1 : 0, 'kolo' => (int) $z->kolo, 'den' => $z->den, 'd' => $z->dom, 'h' => $z->hos, 'zr' => 2 === (int) $z->stav ? 1 : 0, 'vys' => 1 === (int) $z->stav ? array( (int) $z->gd, (int) $z->gh ) : null, 'skut' => (int) $z->skut, 'moja' => $M[ (int) $z->id ] ?? null );
		return $o + ( 0 === (int) $z->stav && $now < mytn_sta_cas( $z->den, MYTN_STA_UZAV ) ? array( 'k' => mytn_stavky_kurzy( mytn_sta_sance( $z->dom, $z->hos, $S ), $n ) ) : array() );
	}, $Z );
}

/** Koľko dnes hráč stavil, vrátené stávky sa nerátajú. */
function mytn_stavky_dnes( $uid, $now ) {
	global $wpdb;
	return (int) $wpdb->get_var( $wpdb->prepare( 'SELECT SUM(eur) FROM ' . mytn_stavky_tab() . ' WHERE user_id = %d AND cas >= %d AND stav <> 3', $uid, mytn_sta_cas( mytn_sta_den( $now ), 0 ) ) ); // phpcs:ignore WordPress.DB
}

function mytn_stavky_dlh( $uid ) {
	return function_exists( 'mytn_banka_kratko' ) && mytn_banka_kratko( $uid )['dlh'] > 0;
}

function mytn_stavky_pravidla( $uid, $n, $now ) {
	return array( 'zap' => $n['szap'], 'min' => MYTN_STAVKA_MIN, 'max' => $n['smax'], 'den' => $n['sden'], 'rez' => $n['srez'], 'marza' => $n['marza'], 'zost' => max( 0, $n['sden'] - mytn_stavky_dnes( $uid, $now ) ), 'dlh' => mytn_stavky_dlh( $uid ) ? 1 : 0 );
}

/** Podá stávku. Vráti '' alebo dôvod, prečo sa nedá. */
function mytn_stavka( $uid, $in, $n, $now ) {
	global $wpdb;
	$t   = mytn_stavky_tab();
	$id  = (int) ( $in['zapas'] ?? 0 );
	$e   = is_int( $in['eur'] ?? null ) ? $in['eur'] : 0;
	$tip = array_search( (string) ( is_scalar( $in['tip'] ?? null ) ? $in['tip'] : '' ), MYTN_STAVKA_TIPY, true );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	if ( ! $n['szap'] ) {
		return 'Stávky sú teraz vypnuté.';
	}
	if ( ! mytn_sta_ma( $uid ) ) {
		return 'Staviť môže len hráč, ktorý vlastní štadión.';
	}
	if ( mytn_stavky_dlh( $uid ) ) {
		return 'Kým nesplatíš pôžičku v banke, staviť nemôžeš.';
	}
	$z = $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_zap_tab() . ' WHERE id = %d', $id ) ); // phpcs:ignore WordPress.DB
	if ( ! $z || false === $tip ) {
		return 'Tento zápas nie je v ponuke.';
	}
	if ( (int) $z->stav || $now >= mytn_sta_cas( $z->den, MYTN_STA_UZAV ) || $z->den > mytn_sta_posun( mytn_sta_den( $now ), 14 ) ) {
		return 'Na tento zápas sa už staviť nedá.';
	}
	if ( $e < MYTN_STAVKA_MIN || $e > $n['smax'] ) {
		return 'Staviť môžeš od ' . $eur( MYTN_STAVKA_MIN ) . ' do ' . $eur( $n['smax'] ) . '.';
	}
	if ( mytn_profil( $uid )['peniaze'] - $e < $n['srez'] ) {
		return 'Posledných ' . $eur( $n['srez'] ) . ' na účte ti hra nechá, tie sa staviť nedajú.';
	}
	$k = mytn_stavky_kurzy( mytn_sta_sance( $z->dom, $z->hos, mytn_sta_sila() ), $n )[ $tip ];
	if ( $k !== (int) ( $in['kurz'] ?? 0 ) ) {
		return 'Kurz sa medzitým zmenil na ' . number_format( $k / 100, 2, ',', '' ) . '. Potvrď stávku znova.';
	}
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (zapas, user_id, tip, eur, kurz, den, cas) VALUES (%d, %d, %s, %d, %d, %s, %d)", $id, $uid, MYTN_STAVKA_TIPY[ $tip ], $e, $k, $z->den, $now ) ) ) { // phpcs:ignore WordPress.DB
		return 'Na tento zápas už stávku máš.';
	}
	$zmaz = fn() => $wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE zapas = %d AND user_id = %d", $id, $uid ) ); // phpcs:ignore WordPress.DB
	if ( mytn_stavky_dnes( $uid, $now ) > $n['sden'] ) { // ráta sa až so zapísanou stávkou, dve naraz teda strop neprekročia
		$zmaz();
		return 'Za deň môžeš staviť najviac ' . $eur( $n['sden'] ) . '. Zajtra môžeš znova.';
	}
	if ( ! mytn_zaplat( $uid, $e, 'stavka', 'Stávka: ' . mytn_zap_popis( $z ), "stavka-$id-$uid" ) ) {
		$zmaz();
		return 'Stávku sa nepodarilo zaplatiť, nič sme ti nestrhli.';
	}
	return '';
}

/** Vysporiada stávky na uzavretý zápas. Vráti false, keď sa niečo nepodarilo zapísať a treba to skúsiť znova. */
function mytn_stavky_vyplat( $z ) {
	global $wpdb;
	$t  = mytn_stavky_tab();
	$uz = mytn_sta_cas( $z->den, MYTN_STA_UZAV );
	$ok = true;
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE zapas = %d AND stav = 0", $z->id ) ) as $r ) { // phpcs:ignore WordPress.DB
		$kl = (int) $r->zapas . '-' . (int) $r->user_id;
		if ( ! mytn_pohyb_je( 'stavka-' . $kl ) ) {
			$wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE zapas = %d AND user_id = %d AND stav = 0", $r->zapas, $r->user_id ) ); // phpcs:ignore WordPress.DB -- nezaplatená, prerušená pri podaní
			continue;
		}
		$pos  = abs( strtotime( $z->den . ' UTC' ) - strtotime( $r->den . ' UTC' ) ) > 2 * DAY_IN_SECONDS;
		$vrat = 1 !== (int) $z->stav || $pos || (int) $r->cas >= $uz; // zrušený, preložený o viac ako dva dni, alebo sa hral skôr, ako sa čakalo
		$vys  = (int) $z->gd > (int) $z->gh ? '1' : ( (int) $z->gd < (int) $z->gh ? '2' : '0' );
		$e    = $vrat ? (int) $r->eur : ( (string) $r->tip === $vys ? intdiv( $r->eur * $r->kurz, 100 ) : 0 );
		$raz  = 'stavkav-' . $kl;
		if ( $e > 0 && ! mytn_na_ucet( (int) $r->user_id, $e, 'stavka', ( $vrat ? 'Vrátená stávka: ' : 'Výhra zo stávky: ' ) . mytn_zap_popis( $z ), $raz ) && ! mytn_pohyb_je( $raz ) ) {
			$ok = false;
			continue;
		}
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET stav = %d, vyhra = %d WHERE zapas = %d AND user_id = %d", $vrat ? 3 : ( $e > 0 ? 1 : 2 ), $e, $r->zapas, $r->user_id ) ); // phpcs:ignore WordPress.DB
	}
	return $ok;
}
