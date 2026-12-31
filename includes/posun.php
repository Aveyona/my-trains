<?php
/**
 * My Trains: odmena za posun v stanici. Posun sa hrá v jazde online, ale vozne úlohy vidí len hráč a server ich nepozná:
 * úlohu si zapíše na začiatku, odmenu určí sám podľa počtu vozňov a krokov a pri dokončení overí najkratší možný čas.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_POSUN_DENNE = 30; // najviac toľko platených posunov za 24 hodín

/** Odmena za úlohu: array( €, XP ). */
function mytn_posun_odmena( $voz, $kroky ) {
	return array( 60 + 30 * $voz + 40 * ( $kroky - 1 ), 30 + 10 * $voz + 10 * $kroky );
}

/** Koľko posunov má hráč zaplatených za posledný deň. */
function mytn_posun_dnes( $uid, $now ) {
	global $wpdb;
	return (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND druh = 'posun' AND stav = 'hotova' AND koniec > %d", $uid, $now - 86400000 ) ); // phpcs:ignore WordPress.DB
}

/** Misia posunu s pevným plánom podľa id alebo null: array( id, st, n, eur, xp, limit, min, t, prípadne rola druhého hráča ). */
function mytn_posun_misia( $id ) {
	foreach ( array( 'MYTN_PILA_POSUN', 'MYTN_VARIN_POSUN' ) as $k ) {
		if ( defined( $k ) && constant( $k )['id'] === $id ) {
			return constant( $k );
		}
	}
	return null;
}

/** Má hráč odmenu za túto misiu posunu z posledných 24 hodín? */
function mytn_posun_misia_dnes( $uid, $id, $now ) {
	global $wpdb;
	return $uid && (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND druh = 'posun' AND stav = 'hotova' AND koniec > %d AND data LIKE %s", $uid, $now - 86400000, '%"vl":"' . $id . '"%' ) ) > 0; // phpcs:ignore WordPress.DB
}

/** Splnil hráč misiu posunu niekedy? */
function mytn_posun_misia_uz( $uid, $id ) {
	return mytn_posun_misia_dnes( $uid, $id, 86400000 );
}

/** Začiatok úlohy: { stanica, vozne, kroky }. */
function mytn_posun_zac( $uid, $in, $now ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_misie';
	$s = (int) ( $in['stanica'] ?? -1 );
	if ( ! isset( mytn_stanice_siet()[ $s ] ) ) {
		return new WP_Error( 'posun', 'Takúto stanicu server nepozná.', array( 'status' => 400 ) );
	}
	$x = mytn_preukaz_chyba( $uid, 'posun' );
	if ( $x ) {
		return $x;
	}
	$p = mytn_posun_misia( $in['misia'] ?? '' ); // misia s pevným plánom, odmena raz za deň
	if ( $p && $p['st'] !== mytn_stanice_siet()[ $s ][0] ) {
		return new WP_Error( 'posun', 'Táto misia sa hrá v stanici ' . $p['st'] . '.', array( 'status' => 400 ) );
	}
	if ( $p && function_exists( 'mytn_mj_preco' ) && '' !== mytn_mj_preco( $uid, $p['id'] ) ) { // areál patrí inému alebo je misia dnes už splnená
		return new WP_Error( 'posun', mytn_mj_preco( $uid, $p['id'] ), array( 'status' => 409 ) );
	}
	if ( mytn_posun_dnes( $uid, $now ) >= MYTN_POSUN_DENNE ) {
		return new WP_Error( 'posun', 'Dnes máš zaplatených už ' . MYTN_POSUN_DENNE . ' posunov, ďalší je bez odmeny.', array( 'status' => 409 ) );
	}
	$v = max( 1, min( 4, (int) ( $in['vozne'] ?? 1 ) ) );
	$k = max( 2, min( 3, (int) ( $in['kroky'] ?? 2 ) ) );
	$o = $p ? array( $p['eur'], $p['xp'] ) : mytn_posun_odmena( $v, $k );
	$wpdb->update( $t, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $uid, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	$wpdb->insert( $t, array( 'user_id' => $uid, 'druh' => 'posun', 'zac' => $s, 'ciel' => $s, 'start' => $now, 'peniaze' => $o[0], 'xp' => $o[1], 'data' => wp_json_encode( array( 'v' => $v, 'k' => $k ) + ( $p ? array( 'vl' => $p['id'] ) + mytn_mj_data( $uid, $p['id'] ) : array() ) ) ), array( '%d', '%s', '%d', '%d', '%d', '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	$id = (int) $wpdb->insert_id;
	if ( $p && ! empty( $p['rola'] ) && function_exists( 'mytn_spol_nastav' ) ) { // druhý hráč dostane prácu z tejto misie a začína od prvej úlohy
		mytn_spol_nastav( $uid, $now, $p['rola'] );
		mytn_spol_misia( $uid, $now, $p['id'] );
	}
	return array( 'id' => $id, 'peniaze' => $o[0], 'xp' => $o[1] );
}

/** Koniec úlohy $m: { narazy }. Za každý tvrdý náraz je odmena o 15 % nižšia, najmenej 40 %. */
function mytn_posun_hotovo( $uid, $m, $in, $now ) {
	global $wpdb;
	$d = json_decode( (string) $m->data, true );
	$p = mytn_posun_misia( $d['vl'] ?? '' );
	if ( ! empty( $d['odt'] ) ) { // odtiahnutie vozňov sa uzavrie, keď ich hráč odstaví (includes/odtiahni.php)
		return new WP_Error( 'posun', 'Vozne ešte nie sú odstavené.', array( 'status' => 409 ) );
	}
	if ( $now - (int) $m->start < 1000 * ( $p ? $p['min'] : 25 + 20 * (int) ( $d['k'] ?? 2 ) ) ) {
		return new WP_Error( 'posun', 'Posun skončil príliš rýchlo, odmenu nemožno pripísať.', array( 'status' => 409 ) );
	}
	$n   = max( 0, min( 50, (int) ( $in['narazy'] ?? 0 ) ) );
	$k   = max( 0.4, 1 - 0.15 * $n ) * ( $p && $now - (int) $m->start > 1000 * ( $p['limit'] + 15 ) ? 0.5 : 1 ); // po začiatku zmeny polovica
	$eur = (int) round( $m->peniaze * $k );
	$xp  = (int) round( $m->xp * $k );
	if ( ! $wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'hotova', 'koniec' => $now, 'peniaze' => $eur, 'xp' => $xp ), array( 'id' => $m->id, 'stav' => 'ide' ), array( '%s', '%d', '%d', '%d' ), array( '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'posun', 'Posun už bol započítaný.', array( 'status' => 409 ) );
	}
	mytn_mj_zapis( (int) ( $d['mj'] ?? 0 ), (string) ( $d['vl'] ?? '' ) );
	$pred = mytn_profil( $uid );
	mytn_pripis( $uid, $xp, $eur, 0, false, 'posun', true );
	$sp = $p && ! empty( $p['rola'] ) && function_exists( 'mytn_spol_odmena' ) && $p['rola'] === ( mytn_spol( $uid, $now )['rola'] ?? '' ) ? mytn_spol_odmena( $uid, $eur, $xp, 0, $now, $p['id'] ) : null;
	$po = mytn_profil( $uid );
	return array( 'spol' => $sp, 'peniaze' => $eur, 'xp' => $xp, 'profil' => $po, 'nova' => $po['uroven'] > $pred['uroven'], 'noveOdznaky' => array_values( array_diff( $po['odznaky'], $pred['odznaky'] ) ) ) + ( empty( $d['mj'] ) ? array() : mytn_mj_ponuka( $uid ) );
}
