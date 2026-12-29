<?php
/**
 * My Trains: zamknutý vlak. Hráč odstaví vlak na bočnej koľaji, zamkne ho a neskôr sa vráti presne tam, kde stál.
 * Vlak je v tabuľke mytn_vozne aj s rušňom (kód R + typ) a so značkou zam, takže ho vidia všetci; odviezť ho nemôže nikto iný ani posunovač.
 * Uložená jazda (jz) sa posiela len majiteľovi. Misia má dovtedy stav 'caka' a čas státia sa neráta ako meškanie.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ZAM_HRAC = 3; // zamknutých vlakov jedného hráča
const MYTN_ZAM_DNI  = 7;

/** Zamknuté vlaky hráča pre menu. */
function mytn_zamknute( $uid ) {
	global $wpdb;
	$o   = array();
	$now = (int) round( microtime( true ) * 1000 );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, cas, data FROM {$wpdb->prefix}mytn_vozne WHERE user_id = %d AND data LIKE %s ORDER BY id DESC", $uid, '%"zam":1%' ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( $r->data, true );
		$c = $d['jz']['cp'] ?? null;
		if ( (int) $r->cas > $now - MYTN_ZAM_DNI * DAY_IN_SECONDS * 1000 ) {
			$o[] = array( 'id' => (int) $r->id, 'x' => $d['x'], 'y' => $d['y'], 'rus' => (string) ( $d['jz']['rus'] ?? '' ), 'voz' => count( $d['voz'] ) - 1, 'misia' => is_array( $c ) ? (string) ( $c['misia']['nazov'] ?? '' ) : '', 'do' => (int) $r->cas + MYTN_ZAM_DNI * DAY_IN_SECONDS * 1000 );
		}
	}
	return $o;
}

/** Po týždni ide zamknutý vlak do depa a jeho misia sa zruší. */
function mytn_zam_stary( $r, $now ) {
	global $wpdb;
	if ( (int) $r->cas > $now - MYTN_ZAM_DNI * DAY_IN_SECONDS * 1000 ) {
		return;
	}
	if ( 1 === $wpdb->delete( $wpdb->prefix . 'mytn_vozne', array( 'id' => (int) $r->id ), array( '%d' ) ) && ! empty( $r->d['mis'] ) ) { // phpcs:ignore WordPress.DB
		$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'id' => (int) $r->d['mis'], 'stav' => 'caka' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	}
}

/** Akcie zamkni, odomkni a zamzrus. */
function mytn_zam_rest( $uid, $in, $now ) {
	global $wpdb;
	$t   = $wpdb->prefix . 'mytn_vozne';
	$tm  = $wpdb->prefix . 'mytn_misie';
	$zle = function ( $s ) {
		return new WP_Error( 'zamok', $s, array( 'status' => 409 ) );
	};
	if ( 'zamkni' === $in['akcia'] ) {
		$p  = mytn_poloha_clean( $in['d'] ?? null );
		$jz = is_array( $in['jazda'] ?? null ) ? $in['jazda'] : null;
		if ( ! $p || ! $p['voz'] || count( $p['voz'] ) !== count( (array) ( $in['d']['voz'] ?? array() ) ) || ! $p['P'] || ! $jz || strlen( (string) wp_json_encode( $jz ) ) > 120000 ) {
			return $zle( 'Vlak sa nepodarilo prečítať, skús to znova.' );
		}
		$h = $wpdb->get_row( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND rezim = 'online' AND cas > %d", $uid, $now - 40000 ) ); // phpcs:ignore WordPress.DB
		$h = $h ? json_decode( $h->data, true ) : null;
		if ( ! $h || ! mytn_vozne_pri( $uid, $p['x'], $p['y'], $now ) ) {
			return $zle( 'Server práve nevidí tvoj vlak na trati. Počkaj pár sekúnd a skús to znova.' );
		}
		if ( abs( $h['v'] ) > 0.3 ) {
			return $zle( 'Vlak musí stáť. Zastav a skús to o chvíľu.' );
		}
		if ( mytn_cheat( $uid ) ) {
			return $zle( 'So zapnutým cheatom sa vlak zamknúť nedá.' );
		}
		$trat = mytn_bocne()['trat'];
		foreach ( $p['P'] as $q ) {
			if ( isset( $trat[ $q[0] ] ) ) {
				return $zle( 'Vlak stojí na koľaji, po ktorej jazdia iné vlaky. Odstav ho celý na bočnú koľaj.' );
			}
		}
		if ( count( mytn_zamknute( $uid ) ) >= MYTN_ZAM_HRAC ) {
			return $zle( 'Zamknuté môžeš mať najviac ' . MYTN_ZAM_HRAC . ' vlaky. Najprv sa k niektorému vráť alebo ho pošli do depa.' );
		}
		$m = $wpdb->get_row( $wpdb->prepare( "SELECT id, gvd, druh FROM $tm WHERE user_id = %d AND stav = 'ide' ORDER BY id DESC LIMIT 1", $uid ) ); // phpcs:ignore WordPress.DB
		$c = is_array( $jz['cp'] ?? null ) ? $jz['cp'] : null;
		if ( ! $c ) {
			$m = null;
		} elseif ( ! $m || (int) ( $c['misia']['id'] ?? 0 ) !== (int) $m->id ) {
			$jz['cp'] = null; // misia už nebeží
			$m        = null;
		} elseif ( $m->gvd || in_array( $m->druh, array( 'posun', 'preteky' ), true ) ) {
			return $zle( $m->gvd ? 'Vlak podľa cestovného poriadku čakať nemôže. Dovez ho do cieľa alebo ho odovzdaj.' : 'Túto jazdu najprv dokonči.' );
		}
		$d = array_intersect_key( $p, array_flip( array( 'e', 's', 'd', 'x', 'y', 'P', 'voz', 'nl' ) ) ) + array( 'ver' => mb_substr( preg_replace( '/[^0-9a-z?=.]/', '', (string) ( $in['ver'] ?? '' ) ), 0, 40 ), 'zam' => 1, 'mis' => $m ? (int) $m->id : 0, 'jz' => $jz );
		if ( ! $wpdb->insert( $t, array( 'user_id' => $uid, 'cas' => $now, 'data' => wp_json_encode( $d ) ), array( '%d', '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Vlak sa nepodarilo uložiť, skús to znova.' );
		}
		if ( $m ) {
			$wpdb->update( $tm, array( 'stav' => 'caka' ), array( 'id' => (int) $m->id, 'stav' => 'ide' ), array( '%s' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		}
		$wpdb->delete( $wpdb->prefix . 'mytn_hraci', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		return array( 'ok' => true, 'zamknute' => mytn_zamknute( $uid ) );
	}
	$r = $wpdb->get_row( $wpdb->prepare( "SELECT id, cas, data FROM $t WHERE id = %d AND user_id = %d", (int) ( $in['vlak'] ?? 0 ), $uid ) ); // phpcs:ignore WordPress.DB
	$d = $r ? json_decode( $r->data, true ) : null;
	if ( ! $d || empty( $d['zam'] ) || 1 !== $wpdb->delete( $t, array( 'id' => (int) $r->id ), array( '%d' ) ) ) { // phpcs:ignore WordPress.DB
		return $zle( 'Tento vlak tam už nestojí.' );
	}
	$mis = (int) ( $d['mis'] ?? 0 );
	if ( 'zamzrus' === $in['akcia'] ) {
		if ( $mis ) {
			$wpdb->update( $tm, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'id' => $mis, 'stav' => 'caka' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		}
		return array( 'ok' => true, 'zamknute' => mytn_zamknute( $uid ) );
	}
	$wpdb->update( $tm, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $uid, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	if ( $mis ) {
		$x = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM $tm WHERE id = %d AND stav = 'caka'", $mis ) ), true ); // phpcs:ignore WordPress.DB
		if ( is_array( $x ) && ! empty( $x['noc'] ) ) { // státie zamknutého vlaku sa do nočnej jazdy neráta
			$x['stal'][] = array( (int) $r->cas, $now );
			$wpdb->update( $tm, array( 'data' => wp_json_encode( $x ) ), array( 'id' => $mis, 'stav' => 'caka' ), array( '%s' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		}
		$wpdb->query( $wpdb->prepare( "UPDATE $tm SET stav = 'ide', plan = plan + %d WHERE id = %d AND stav = 'caka'", $now - (int) $r->cas + 60000, $mis ) ); // phpcs:ignore WordPress.DB
	}
	return array( 'ok' => true, 'jazda' => $d['jz'], 'stal' => $now - (int) $r->cas, 'zamknute' => mytn_zamknute( $uid ) );
}
