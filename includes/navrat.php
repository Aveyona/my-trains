<?php
/**
 * My Trains: návrat do online vlaku. Keď hráčovi spadne prehliadač alebo internet, vlak ho 5 minút počká v poslednej stanici, ktorou prešiel.
 * Vlak z grafikonu tam dovtedy drží automatika (zásah v mytn_zasahy), ostatné vlaky sa vrátia do hry až s hráčom. Údaje sú v user meta mytn_odisiel:
 * id = misia, gvd = vlak, i = zastávka, kde čaká, p = pôvodné zadržanie v tej zastávke, t = kedy hráč odišiel.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_NAVRAT_MS = 300000;

function mytn_odisiel( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_odisiel', true ), true );
	return is_array( $d ) ? $d : null;
}

/** Zadrží vlak v zastávke tak, aby odišiel v čase $kedy, najmenej však o $p sekúnd. */
function mytn_navrat_drz( $gvd, $i, $kedy, $p, $now ) {
	$v = mytn_gvd( $gvd );
	if ( $v && isset( $v['z'][ $i ] ) ) {
		$s = (int) ceil( ( $kedy - $v['z'][ $i ]['od'] ) / 1000 ) + (int) ( mytn_zasah( $gvd )[ $i ] ?? 0 );
		mytn_zasah_uloz( $gvd, $i, max( $p, $s ), $now );
		mytn_server_ohlas( true );
	}
}

/** Hráč odišiel uprostred misie; $d = jeho posledná poloha, $t = kedy sa ozval naposledy. */
function mytn_navrat_odchod( $uid, $d, $t, $now ) {
	global $wpdb;
	$m = $wpdb->get_row( $wpdb->prepare( "SELECT id, gvd, data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' AND druh NOT IN ('posun','preteky') ORDER BY id DESC LIMIT 1", $uid ) ); // phpcs:ignore WordPress.DB
	$s = mytn_odisiel( $uid );
	if ( ! $m || ! empty( $d['zav'] ) || ( $s && (int) $m->id === $s['id'] && abs( $s['t'] - $t ) < 60000 ) ) {
		return;
	}
	$o = array( 'id' => (int) $m->id, 'gvd' => 0, 'i' => 0, 'p' => 0, 't' => $t );
	if ( $m->gvd && (int) ( $d['gvd'] ?? 0 ) === (int) $m->gvd ) {
		$v = mytn_gvd( (int) $m->gvd );
		if ( ! $v ) {
			return;
		}
		$o['gvd'] = (int) $m->gvd;
		$md       = json_decode( $m->data, true );
		$od       = (int) ( $md['od'] ?? 0 );
		$o['i']   = max( $od, min( (int) ( $md['do'] ?? count( $v['z'] ) - 1 ) - 1, (int) ( $d['gi'] ?? 0 ) - ( empty( $d['vs'] ) ? 1 : 0 ) ) );
		$o['p']   = (int) ( mytn_zasah( $o['gvd'] )[ $o['i'] ] ?? 0 );
		mytn_navrat_drz( $o['gvd'], $o['i'], $t + MYTN_NAVRAT_MS, $o['p'], $now );
	} elseif ( $m->gvd ) {
		return;
	}
	update_user_meta( $uid, 'mytn_odisiel', wp_json_encode( $o ) );
	mytn_push_odchod( $uid, $o['id'], $t );
}

/** Hráča odvolali z vlaku podľa grafikonu: automatika ho vedie ďalej z miesta, kde stojí, a meškanie mu ostane. Volať, kým misia ešte beží. */
function mytn_navrat_prevezmi( $uid, $now ) {
	global $wpdb;
	$d = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $uid, $now - 150000 ) ), true ); // phpcs:ignore WordPress.DB
	$g = (int) ( $d['gvd'] ?? 0 );
	$v = $g && $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND gvd = %d AND stav = 'ide' LIMIT 1", $uid, $g ) ) ? mytn_gvd( $g ) : null; // phpcs:ignore WordPress.DB
	$i = max( 0, (int) ( $d['gi'] ?? 0 ) - ( empty( $d['vs'] ) ? 1 : 0 ) );
	$s = mytn_stanice_siet();
	if ( ! $v || ! isset( $v['z'][ $i + 1 ], $s[ $v['z'][ $i ]['st'] ], $s[ $v['z'][ $i + 1 ]['st'] ] ) ) {
		return;
	}
	$k = array();
	foreach ( array( 0, 1 ) as $n ) {
		$q   = $s[ $v['z'][ $i + $n ]['st'] ];
		$k[] = mytn_vzd( $q[1] / 1e7, $q[2] / 1e7, $d['x'], $d['y'] );
	}
	$cast = empty( $d['vs'] ) ? $k[0] / max( 0.1, $k[0] + $k[1] ) : 0; // aká časť cesty medzi zastávkami je za vlakom
	$sek  = (int) round( ( $now + 20000 - $cast * ( $v['z'][ $i + 1 ]['pr'] - $v['z'][ $i ]['od'] ) - $v['z'][ $i ]['od'] ) / 1000 );
	if ( $sek > 10 ) {
		mytn_zasah_uloz( $g, $i, $sek + (int) ( mytn_zasah( $g )[ $i ] ?? 0 ), $now );
		mytn_server_ohlas( true );
	}
}

/** Hráč je späť v tom istom vlaku (obnovil stránku alebo mu nabehol internet): vlak už nečaká. */
function mytn_navrat_spat( $uid, $d, $now ) {
	$s = mytn_odisiel( $uid );
	if ( ! $s || ( $s['gvd'] && (int) ( $d['gvd'] ?? 0 ) !== $s['gvd'] ) ) {
		return;
	}
	delete_user_meta( $uid, 'mytn_odisiel' );
	if ( $s['gvd'] ) {
		mytn_zasah_uloz( $s['gvd'], $s['i'], $s['p'], $now );
		mytn_server_ohlas( true );
	}
}

/** Hráči, ktorým spadol internet alebo prehliadač bez rozlúčky. */
function mytn_navrat_spadnuti( $now ) {
	global $wpdb;
	if ( get_transient( 'mytn_navrat' ) ) {
		return;
	}
	set_transient( 'mytn_navrat', 1, 15 );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, data, cas FROM {$wpdb->prefix}mytn_hraci WHERE rezim = 'online' AND cas < %d AND cas > %d LIMIT 10", $now - 30000, $now - 150000 ) ) as $r ) { // phpcs:ignore WordPress.DB
		mytn_navrat_odchod( (int) $r->user_id, (array) json_decode( $r->data, true ), (int) $r->cas, $now );
	}
}

/** Čaká vlak z grafikonu na niektorého z týchto hráčov? */
function mytn_navrat_caka( $gvd, $uid, $now ) {
	global $wpdb;
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_misie WHERE gvd = %d AND stav = 'ide' AND user_id <> %d", $gvd, $uid ) ) as $u ) { // phpcs:ignore WordPress.DB
		$s = mytn_odisiel( (int) $u );
		if ( $s && $s['gvd'] === $gvd && $s['t'] > $now - MYTN_NAVRAT_MS ) {
			return true;
		}
	}
	return false;
}

/** Akcia navrat: len = 1 iba zistí, či vlak ešte čaká; inak ho hráčovi vráti a čas neprítomnosti neráta ako meškanie. */
function mytn_navrat_rest( $uid, $m, $in, $now ) {
	global $wpdb;
	$s = mytn_odisiel( $uid );
	if ( ! $s || $s['id'] !== (int) $m->id ) {
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND rezim = 'online'", $uid ) ); // phpcs:ignore WordPress.DB
		if ( $r ) {
			mytn_navrat_odchod( $uid, (array) json_decode( $r->data, true ), (int) $r->cas, $now );
			$s = mytn_odisiel( $uid );
		}
	}
	if ( ! $s || $s['id'] !== (int) $m->id || $s['t'] < $now - MYTN_NAVRAT_MS || mytn_cheat( $uid ) ) {
		return new WP_Error( 'navrat', 'Vlak už prevzala automatika.', array( 'status' => 409 ) );
	}
	$o = array( 'ok' => true, 'do' => $s['t'] + MYTN_NAVRAT_MS - $now, 'gvd' => $s['gvd'], 'i' => $s['i'] );
	if ( ! empty( $in['len'] ) ) {
		return $o;
	}
	if ( ! delete_user_meta( $uid, 'mytn_odisiel' ) ) {
		return new WP_Error( 'navrat', 'Vlak už prevzala automatika.', array( 'status' => 409 ) );
	}
	$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_misie SET plan = plan + %d WHERE id = %d AND stav = 'ide'", max( 0, $now - $s['t'] ) + 60000, $m->id ) ); // phpcs:ignore WordPress.DB
	if ( $s['gvd'] ) { // odchod minútu po návrate
		mytn_navrat_drz( $s['gvd'], $s['i'], $now + 60000, $s['p'], $now );
		$o['zas'] = array( array( $s['gvd'], (object) mytn_zasah( $s['gvd'] ), $now ) );
	}
	return $o;
}
