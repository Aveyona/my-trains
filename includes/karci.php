<?php
/**
 * My Trains: štyri Karčiho misie s elektrárňou na koľajniciach. Nie sú povinné ani zvýraznené. Všetky odomkne podiel v stanici Čierny Balog, idú za sebou a elektráreň je v nich požičaná.
 * Kto splní všetky štyri, dostane ju natrvalo. Vo dvojici sa misia ráta Karčimu (vodič) aj Dominovi (pomocník).
 * Postup hráča je v user meta mytn_karci: s = splnené misie, dar = čas, kedy elektráreň dostal.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_KARCI = array( 'hkarci1', 'hkarci2', 'hkarci3', 'hkarci4' ); // poradie misií, rovnaké id sú v data/misie-karci.json

function mytn_karci_stav( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_karci', true ) : array();
	$d = is_array( $d ) ? $d : array();
	return array( 's' => array_values( array_intersect( MYTN_KARCI, (array) ( $d['s'] ?? array() ) ) ), 'dar' => (int) ( $d['dar'] ?? 0 ) );
}

/** Prečo hráč nesmie misiu prijať, prázdne = smie. Treba podiel v stanici (vo dvojici ho má mať vodič) a splnenú predchádzajúcu misiu. Ostatné misie sa tým neriadia. */
function mytn_karci_preco( $uid, $id ) {
	$i = array_search( $id, MYTN_KARCI, true );
	if ( false === $i ) {
		return function_exists( 'mytn_opravar_preco' ) ? mytn_opravar_preco( $id ) : ''; // opravárske misie v Liptovskom Mikuláši
	}
	if ( ! $uid || ! function_exists( 'mytn_podiel_ma' ) || ! mytn_podiel_ma( $uid, 'Čierny Balog' ) ) {
		return 'Karčiho misie sa odomknú kúpou podielu v stanici Čierny Balog.';
	}
	return $i && ! in_array( MYTN_KARCI[ $i - 1 ], mytn_karci_stav( $uid )['s'], true ) ? 'Najprv splň predchádzajúcu Karčiho misiu.' : '';
}

/** Misia je splnená: zapíše ju hráčovi a po štvrtej mu raz pripíše elektráreň. Vráti údaje na kartu alebo null. */
function mytn_karci_hotova( $uid, $id, $now ) {
	if ( ! $uid || ! in_array( $id, MYTN_KARCI, true ) ) {
		return null;
	}
	$d      = mytn_karci_stav( $uid );
	$d['s'] = array_values( array_unique( array_merge( $d['s'], array( $id ) ) ) );
	$dar    = 0;
	if ( ! $d['dar'] && ! array_diff( MYTN_KARCI, $d['s'] ) && function_exists( 'mytn_elektraren_daruj' ) ) {
		$dar      = mytn_elektraren_daruj( $uid ) ? 1 : 0; // kto si ju už kúpil, druhú nedostane
		$d['dar'] = $now;
	}
	update_user_meta( $uid, 'mytn_karci', $d );
	if ( function_exists( 'mytn_pod_misie_odohral' ) ) {
		mytn_pod_misie_odohral( $uid ); // zisk stanice za nového hráča, ráta sa len jeho prvá misia (includes/podiely.php)
	}
	return array( 'n' => count( $d['s'] ), 'z' => count( MYTN_KARCI ), 'dar' => $dar );
}

/** Pomocníci, ktorí robia prácu pri zastávkach vlaku, a misie, v ktorých ju majú. */
function mytn_praca_roly() {
	return array( 'domino' => MYTN_KARCI, 'vozmajster' => defined( 'MYTN_OPRAVAR_DVAJA' ) ? MYTN_OPRAVAR_DVAJA : array() );
}

const MYTN_KARCI_KROKY = 3; // úloh Domina v každej misii, jedna ku každému kroku misie

/** Číslo pomocníka, keď je vo dvojici Domino a $uid vedie; inak 0. */
function mytn_karci_domino( $uid, $now ) {
	$d = mytn_spol( $uid, $now );
	return $d && 'domino' === $d['rola'] && $d['vodic'] === $uid ? (int) $d['s'] : 0;
}

/** Ktoré úlohy už Domino splnil, jeden bit na úlohu. */
function mytn_karci_podiel( $d ) {
	$n = 0;
	for ( $i = 0; $i < MYTN_KARCI_KROKY; $i++ ) {
		$n += (int) ( $d['kar'] ?? 0 ) >> $i & 1;
	}
	return $n / MYTN_KARCI_KROKY;
}

/** Čo má Domino robiť, pre obe hry: misia, koľko úloh je otvorených a kľúč poslednej otvorenej (texty sú v src/karci.js). */
function mytn_karci_uloha( $v ) {
	return array( 'kar' => (int) ( $v['kar'] ?? 0 ), 'karc' => (int) ( $v['karc'] ?? 0 ), 'kark' => (array) ( $v['kark'] ?? array() ) );
}

/** Akcia karstoj: Karči zastavil pri kroku i a Domino má prácu. Akcia karkrok: Domino ju splnil. Ráta sa len v Karčiho misii vodiča a po poradí. */
function mytn_karci_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = fn( $t ) => new WP_Error( 'karci', $t, array( 'status' => 409 ) );
	$d   = mytn_spol( $uid, $now );
	$i   = (int) ( $in['i'] ?? -1 );
	$st  = 'karstoj' === ( $in['akcia'] ?? '' );
	$ids = mytn_praca_roly()[ $d['rola'] ?? '' ] ?? null;
	$dom = 'vozmajster' !== ( $d['rola'] ?? '' );
	if ( ! $d || ! $ids || ( $d['vodic'] === $uid ) !== $st ) {
		return $zle( $st ? ( $dom ? 'Domino s tebou teraz nejde.' : 'Vozmajster s tebou teraz nejde.' ) : ( $dom ? 'Túto úlohu robí Domino.' : 'Túto úlohu robí vozmajster.' ) );
	}
	$m = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' ORDER BY id DESC LIMIT 1", $d['vodic'] ) ), true ); // phpcs:ignore WordPress.DB
	if ( ! is_array( $m ) || ! in_array( $m['vl'] ?? '', $ids, true ) ) {
		return $zle( $dom ? 'Karči teraz nemá žiadnu misiu.' : 'Vodič teraz nemá misiu pre dvoch.' );
	}
	$v = mytn_spol_meta( $d['vodic'] );
	$h = (int) ( $v['kar'] ?? 0 );
	if ( $st ) {
		$k = mytn_misia_kroky( $m )[ $i ] ?? '';
		if ( '' === $k || $i >= MYTN_KARCI_KROKY ) {
			return $zle( 'Taká úloha v misii nie je.' );
		}
		$v['karc']       = max( (int) ( $v['karc'] ?? 0 ), $i + 1 );
		$v['kark'][ $i ] = $k;
		mytn_spol_uloz( $uid, $v );
		return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
	}
	if ( $i >= (int) ( $v['karc'] ?? 0 ) ) {
		return $zle( $dom ? 'Počkaj, kým Karči zastaví.' : 'Počkaj, kým vlak zastaví.' );
	}
	if ( $i < 0 || $i >= MYTN_KARCI_KROKY || ( $h & ( 1 << $i ) - 1 ) !== ( 1 << $i ) - 1 ) {
		return $zle( 'Najprv dokonči predchádzajúcu úlohu.' );
	}
	$v['kar'] = $h | 1 << $i;
	mytn_spol_uloz( $d['vodic'], $v );
	return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
}
