<?php
/**
 * My Trains: štyri misie okolo vápenky Varín (data/misie-varin.json, história v data/historia.json). Patria k podniku varin (mis v data/priemysel.json), kúpu a denný limit stráži spoločný kód.
 * hvar1 Biele stopy = posun (src/posun-misie.js, odmena v includes/posun.php), sám alebo so stopárom. hvar2 a hvar3 sú len pre dvoch, hvar4 sám alebo s vozmajstrom.
 * Prácu druhého hráča stráži includes/karci.php, texty sú v src/varin-ulohy.js. Celú odmenu dostanú obaja.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VARIN        = array( 'hvar2', 'hvar3', 'hvar4' );
const MYTN_VARIN_ST     = 'Varín';
const MYTN_VARIN_DVAJA  = array( 'hvar2' => 'agent', 'hvar3' => 'vapenkar' ); // bez druhého hráča sa nedajú začať
const MYTN_VARIN_VOZNOV = 6; // koľko vozňov sa v hvar3 plní pod hubicou, rovnaké číslo je v src/hubica.js
/** Biele stopy: posun s pevným plánom, odmena raz za deň; min = najkratší možný čas v sekundách, po limite je odmena polovičná. */
const MYTN_VARIN_POSUN  = array( 'id' => 'hvar1', 'st' => MYTN_VARIN_ST, 'rola' => 'stopar', 'n' => 'Biele stopy', 'eur' => 6000, 'xp' => 480, 'limit' => 1200, 'min' => 150, 't' => 'Vo vápenke niekto tajne odobral vzorky a ukryl sa v jednom z ôsmich vozňov. O dvadsať minút majú vozne odísť. Prezradí ho len vápno na topánkach. Rozdeľ vozne na dve koľaje, pozri, kde pribudli biele stopy, a deľ ďalej, kým neostane jediný vozeň. Ten postav k rampe, kde čaká polícia. Pri tvrdom náraze špión prebehne inam.' );

/** Úlohy druhého hráča podľa misie; kroky z údajov misie idú až za nimi. */
function mytn_varin_ulohy( $rola, $m ) {
	if ( 'agent' === $rola ) {
		return array( 'xvar21', 'xvar22' );
	}
	if ( 'stopar' === $rola ) {
		return array( 'xvar11', 'xvar12', 'xvar13', 'xvar14', 'xvar15', 'xvar16', 'xvar17' );
	}
	$o = array();
	for ( $i = 1; $i <= MYTN_VARIN_VOZNOV; $i++ ) {
		$o[] = 'hub' . $i;
	}
	return array_merge( $o, array_slice( mytn_misia_kroky( $m ), 0, 1 ) );
}

/** Čo vidí stopár: odstavené vozne vodiča (v), pri ktorej časti sú stopy (z) a na ktorej koľaji sa delilo (T). Vracia len čísla a kódy vozňov, inak null. */
function mytn_varin_stopy( $s ) {
	if ( ! is_array( $s ) || strlen( (string) wp_json_encode( $s ) ) > 9000 ) {
		return null;
	}
	$o = array( 'v' => array(), 'z' => max( -1, min( 1, (int) ( $s['z'] ?? -1 ) ) ), 'T' => (int) ( $s['T'] ?? -1 ) );
	foreach ( array_slice( (array) ( $s['v'] ?? array() ), 0, 5 ) as $q ) {
		if ( ! is_array( $q ) || ! is_array( $q['voz'] ?? null ) || ! is_array( $q['P'] ?? null ) ) {
			continue;
		}
		$P = array();
		foreach ( array_slice( $q['P'], -12 ) as $r ) {
			$P[] = array( (int) ( $r[0] ?? 0 ), (int) ( $r[1] ?? 0 ) < 0 ? -1 : 1 );
		}
		$o['v'][] = array( 'voz' => array_map( fn( $v ) => substr( preg_replace( '/[^A-Za-z0-9_-]/', '', is_scalar( $v ) ? (string) $v : '' ), 0, 16 ), array_slice( array_values( $q['voz'] ), 0, 8 ) ), 'P' => $P, 'e' => (int) ( $q['e'] ?? 0 ), 's' => round( (float) ( $q['s'] ?? 0 ), 2 ), 'd' => (int) ( $q['d'] ?? 1 ) < 0 ? -1 : 1 );
	}
	return $o;
}

/** Prečo sa misia teraz nedá začať: treba druhého hráča. V ponuke sa ukáže aj bez neho. */
function mytn_varin_prijat( $uid, $id, $now ) {
	if ( ! isset( MYTN_VARIN_DVAJA[ $id ] ) ) {
		return '';
	}
	$d = mytn_spol( $uid, $now );
	return $d && MYTN_VARIN_DVAJA[ $id ] === $d['rola'] && $d['vodic'] === $uid ? '' : 'Táto misia je pre dvoch. Pozvi druhého hráča do misie: Karta rušňovodiča, Spolujazdci, alebo klikni na hráča na Mape. Keď pozvánku prijme, spusti misiu znova.';
}

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$H   = mytn_misie_moje()['hlavne'];
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$uz  = mytn_hlavne_hotove( $uid );
	$p   = MYTN_VARIN_POSUN;
	$now = (int) round( microtime( true ) * 1000 );
	$m   = array( array( 'id' => $p['id'], 'n' => $p['n'], 't' => $p['t'] . ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude stopár, celú odmenu dostanete obaja.', 'hraci' => 1, 'eur' => array( $p['eur'], $p['eur'] ), 'druh' => 'posun', 'hot' => function_exists( 'mytn_posun_misia_dnes' ) && mytn_posun_misia_dnes( $uid, $p['id'], $now ), 'lim' => $p['limit'] ) );
	foreach ( MYTN_VARIN as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = isset( MYTN_VARIN_DVAJA[ $id ] );
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_VARIN_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	$o[] = array( 'st' => MYTN_VARIN_ST, 'n' => 'Vápenka Varín', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	return $o;
} );
