<?php
/**
 * My Trains: šesť misií z baníckej Handlovej „Posledný kahanec“ (data/misie-handlova.json, história v data/historia.json).
 * Prvých päť odomkne podiel aspoň 1 % v stanici Handlová a idú v ľubovoľnom poradí, šiesta je po nich.
 * Štvrtá a piata sú pre dvoch: vodič a pomocník (rola tunelar), v tuneli je z neho tunelár, vo vlaku s ľuďmi sprievodca. Podiel stačí jednému z dvojice,
 * celú odmenu dostanú obaja a misia sa zapíše obom. Prácu pomocníka stráži includes/karci.php, texty sú v src/handlova-ulohy.js.
 * Za všetkých šesť dostane hráč kahanec do kabíny (profil.veci) a pamätný uhoľný vozeň. Kúpiť sa nedajú.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_HANDLOVA       = array( 'hhan1', 'hhan2', 'hhan3', 'hhan4', 'hhan5', 'hhan6' );
const MYTN_HANDLOVA_DVAJA = array( 'hhan4', 'hhan5' );
const MYTN_HANDLOVA_ST    = 'Handlová';
const MYTN_HANDLOVA_VOZEN = 'UHP';

/** Splnené misie hráča. */
function mytn_handlova_splnene( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_handlova', true ) : array();
	return array_values( array_intersect( MYTN_HANDLOVA, is_array( $d ) ? $d : array() ) );
}

function mytn_handlova_vsetko( $uid ) {
	return count( mytn_handlova_splnene( $uid ) ) === count( MYTN_HANDLOVA );
}

function mytn_handlova_podiel( $uid ) {
	return $uid > 0 && count( mytn_pod_cisla( MYTN_HANDLOVA_ST, $uid ) ) > 0;
}

/** Druhý hráč z dvojice vodiča a pomocníka, inak 0. */
function mytn_handlova_druhy( $uid, $now ) {
	$d = $uid ? mytn_spol( $uid, $now ) : null;
	return $d && 'tunelar' === $d['rola'] ? (int) $d['s'] : 0;
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || ! in_array( $id, MYTN_HANDLOVA, true ) ) {
		return $pre;
	}
	$dv = in_array( $id, MYTN_HANDLOVA_DVAJA, true );
	if ( ! mytn_handlova_podiel( $uid ) && ! ( $dv && mytn_handlova_podiel( mytn_handlova_druhy( $uid, (int) round( microtime( true ) * 1000 ) ) ) ) ) {
		return 'Odomkne sa, keď máš v stanici Handlová aspoň 1 %.' . ( $dv ? ' Stačí, že podiel má jeden z vás dvoch.' : '' );
	}
	$s = mytn_handlova_splnene( $uid );
	if ( 'hhan6' !== $id || ! array_diff( MYTN_HANDLOVA, $s, array( 'hhan6' ) ) ) {
		return '';
	}
	return 'Najprv splň prvých päť misií z Handlovej.' . ( array_diff( MYTN_HANDLOVA_DVAJA, $s ) ? ' Voda v tuneli a Kopec, ktorý sa pohol, sú pre dvoch: na Mape klikni na hráča a pozvi ho ako pomocníka z Handlovej.' : '' );
}, 10, 3 );

/** Prečo sa misia teraz nedá začať: treba pomocníka. V ponuke sa ukáže aj bez neho. */
function mytn_handlova_prijat( $uid, $id, $now ) {
	if ( ! in_array( $id, MYTN_HANDLOVA_DVAJA, true ) ) {
		return '';
	}
	$d = mytn_spol( $uid, $now );
	return $d && 'tunelar' === $d['rola'] && $d['vodic'] === $uid ? '' : 'Táto misia je pre dvoch. Pozvi druhého hráča ako pomocníka z Handlovej: Karta rušňovodiča, Spolujazdci, alebo klikni na hráča na Mape. Keď pozvánku prijme, spusti misiu znova.';
}

/** Misie stanice v spoločnom zozname. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$H   = mytn_misie_moje()['hlavne'];
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$s   = mytn_handlova_splnene( $uid );
	$m   = array();
	if ( mytn_handlova_vsetko( $uid ) ) {
		mytn_garaz_daruj( $uid, MYTN_HANDLOVA_VOZEN, 0 ); // druhý raz ho nedá; vráti sa k nemu, keby sa prvý zápis nepodaril
	}
	foreach ( MYTN_HANDLOVA as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$dv  = in_array( $id, MYTN_HANDLOVA_DVAJA, true );
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Druhého hráča pozvi ako pomocníka z Handlovej, celú odmenu dostanete obaja.' : '' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => in_array( $id, $s, true ), 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) + ( MYTN_HANDLOVA_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_HANDLOVA_ST, 'n' => 'Posledný kahanec', 'kde' => 'Hrať, Jazda online', 'typ' => 'specialna', 'm' => $m, 'kup' => mytn_handlova_podiel( $uid ) ? null : mytn_misie_kup_podiel( MYTN_HANDLOVA_ST, 1 ) );
	}
	return $o;
} );

/** Kahanec do kabíny; iné predmety hráča ostanú. */
add_filter( 'mytn_profil_navyse', function ( $o, $uid ) {
	if ( mytn_handlova_vsetko( $uid ) ) {
		$o['veci'] = array_values( array_unique( array_merge( (array) ( $o['veci'] ?? array() ), array( 'kahanec' ) ) ) );
	}
	return $o;
}, 20, 2 );

/**
 * Misia je v cieli: zapíše ju vodičovi, pri misii pre dvoch aj pomocníkovi. Volá sa pred odmenou, tá prácu dvojice vynuluje.
 * Keď pomocník neurobil ani jednu úlohu, misia pre dvoch sa nezapíše nikomu (sam = 1). Vráti údaje na kartu alebo null.
 */
function mytn_handlova_koniec( $uid, $id, $now ) {
	if ( ! $uid || ! in_array( $id, MYTN_HANDLOVA, true ) ) {
		return null;
	}
	$kto = array( (int) $uid );
	if ( in_array( $id, MYTN_HANDLOVA_DVAJA, true ) ) {
		$d   = mytn_spol( $uid, $now );
		$ok  = $d && 'tunelar' === $d['rola'] && $d['vodic'] === $uid && mytn_karci_podiel( mytn_spol_meta( $uid ) ) > 0;
		$kto = $ok ? array( (int) $uid, (int) $d['s'] ) : array();
	}
	$dar = false;
	foreach ( $kto as $u ) {
		$bolo = mytn_handlova_vsetko( $u );
		update_user_meta( $u, 'mytn_handlova', array_values( array_unique( array_merge( mytn_handlova_splnene( $u ), array( $id ) ) ) ) );
		if ( mytn_handlova_vsetko( $u ) ) {
			mytn_garaz_daruj( $u, MYTN_HANDLOVA_VOZEN, 0 );
			$dar = $dar || ( ! $bolo && $u === (int) $uid );
		}
	}
	return array( 'n' => count( mytn_handlova_splnene( $uid ) ), 'z' => count( MYTN_HANDLOVA ), 'dar' => $dar ? 1 : 0, 'sam' => $kto ? 0 : 1 );
}
