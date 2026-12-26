<?php
/**
 * My Trains: záznam jazdy poslaný odkazom. Záznam vzniká v prehliadači (src/zaznam.js) a na server ide, až keď hráč klikne na Poslať odkaz.
 * Otvoriť ho môže každý, kto má odkaz; hráč ho môže kedykoľvek zrušiť, inak platí MYTN_ZAZ_DNI dní.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ZAZ_DNI  = 90;
const MYTN_ZAZ_HRAC = 20; // odkazov jedného hráča, najstarší sa nahradí
const MYTN_ZAZ_MAX  = 2000000; // bajtov pred zbalením

function mytn_zaznam_install() {
	global $wpdb;
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_zaznamy (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  kod varchar(20) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  misia bigint(20) unsigned NOT NULL,
  cas bigint(20) unsigned NOT NULL,
  data longtext NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY kod (kod),
  UNIQUE KEY misia (misia),
  KEY user_id (user_id)
) {$wpdb->get_charset_collate()};" );
}

/** Prečíta záznam od hráča a pustí ďalej len to, čo prehrávač pozná; chybný záznam = null. */
function mytn_zaznam_clean( $z ) {
	$cis = function ( $r, $n ) {
		if ( ! is_array( $r ) || count( $r ) !== $n || array_values( $r ) !== $r ) {
			return false;
		}
		foreach ( $r as $v ) {
			if ( ! is_int( $v ) && ! is_float( $v ) ) {
				return false;
			}
		}
		return true;
	};
	$kod = function ( $s ) {
		return is_string( $s ) && preg_match( '/^[\w.\-]{1,40}$/u', $s );
	};
	if ( ! is_array( $z ) || ! is_array( $z['D'] ?? null ) || ! is_array( $z['P'] ?? null ) || ! is_array( $z['V'] ?? null ) || ! is_array( $z['U'] ?? null ) || ! $kod( $z['rus'] ?? null ) ) {
		return null;
	}
	$n = count( $z['D'] );
	if ( $n < 20 || $n > 20000 || ! $z['P'] || count( $z['P'] ) > 20000 || ! $z['V'] || count( $z['V'] ) > 200 || count( $z['U'] ) > 2000 ) {
		return null;
	}
	foreach ( $z['D'] as $d ) {
		if ( ! $cis( $d, 10 ) || abs( $d[4] ) > 120 ) {
			return null;
		}
	}
	$P = array();
	foreach ( $z['P'] as $p ) {
		if ( ! is_array( $p ) || ! is_int( $p[0] ?? null ) || ! is_array( $p[1] ?? null ) || ! $p[1] || count( $p[1] ) > 400 ) {
			return null;
		}
		foreach ( $p[1] as $e ) {
			if ( ! $cis( $e, 2 ) ) {
				return null;
			}
		}
		$P[] = array( $p[0], array_values( $p[1] ) );
	}
	$V = array();
	foreach ( $z['V'] as $v ) {
		if ( ! is_array( $v ) || ! is_int( $v[0] ?? null ) || ! is_array( $v[1] ?? null ) || count( $v[1] ) > 80 || count( array_filter( $v[1], $kod ) ) !== count( $v[1] ) ) {
			return null;
		}
		$V[] = array( $v[0], array_values( $v[1] ), $kod( $v[2] ?? null ) ? $v[2] : '' );
	}
	$U = array();
	foreach ( $z['U'] as $u ) {
		if ( is_array( $u ) && is_int( $u[0] ?? null ) && $kod( $u[1] ?? null ) ) {
			$U[] = array( $u[0], $u[1], mb_substr( sanitize_text_field( (string) ( $u[2] ?? '' ) ), 0, 120 ), empty( $u[3] ) ? 0 : 1 );
		}
	}
	return array(
		'ver'   => mb_substr( preg_replace( '/[^0-9a-z?=.]/', '', (string) ( $z['ver'] ?? '' ) ), 0, 40 ),
		'nazov' => mb_substr( sanitize_text_field( (string) ( $z['nazov'] ?? '' ) ), 0, 120 ),
		'cislo' => mb_substr( sanitize_text_field( (string) ( $z['cislo'] ?? '' ) ), 0, 40 ),
		'rus'   => $z['rus'],
		'D'     => array_values( $z['D'] ),
		'P'     => $P,
		'V'     => $V,
		'U'     => $U,
	);
}

/** Uloží záznam (alebo vráti už hotový odkaz), pri zrus ho zmaže. */
function mytn_zaznam_uloz( WP_REST_Request $q ) {
	global $wpdb;
	$t   = $wpdb->prefix . 'mytn_zaznamy';
	$uid = get_current_user_id();
	$now = (int) round( microtime( true ) * 1000 );
	$zle = function ( $s, $k = 409 ) {
		return new WP_Error( 'zaznam', $s, array( 'status' => $k ) );
	};
	if ( strlen( $q->get_body() ) > MYTN_ZAZ_MAX ) {
		return $zle( 'Táto jazda je na poslanie príliš dlhá.', 413 );
	}
	$in = json_decode( $q->get_body(), true );
	$m  = (int) ( $in['misia'] ?? 0 );
	if ( ! empty( $in['zrus'] ) ) {
		$wpdb->delete( $t, array( 'misia' => $m, 'user_id' => $uid ), array( '%d', '%d' ) ); // phpcs:ignore WordPress.DB
		return array( 'ok' => true );
	}
	if ( 'hotova' !== $wpdb->get_var( $wpdb->prepare( "SELECT stav FROM {$wpdb->prefix}mytn_misie WHERE id = %d AND user_id = %d", $m, $uid ) ) ) { // phpcs:ignore WordPress.DB
		return $zle( 'Poslať sa dá len tvoja dokončená jazda.' );
	}
	$wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE cas < %d", $now - MYTN_ZAZ_DNI * DAY_IN_SECONDS * 1000 ) ); // phpcs:ignore WordPress.DB
	$kod = $wpdb->get_var( $wpdb->prepare( "SELECT kod FROM $t WHERE misia = %d AND user_id = %d", $m, $uid ) ); // phpcs:ignore WordPress.DB
	if ( ! $kod ) {
		$z = mytn_zaznam_clean( $in['z'] ?? null );
		if ( ! $z ) {
			return $zle( 'Záznam sa nepodarilo prečítať.' );
		}
		foreach ( array_slice( (array) $wpdb->get_col( $wpdb->prepare( "SELECT id FROM $t WHERE user_id = %d ORDER BY id DESC", $uid ) ), MYTN_ZAZ_HRAC - 1 ) as $id ) { // phpcs:ignore WordPress.DB
			$wpdb->delete( $t, array( 'id' => (int) $id ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		}
		$kod = strtolower( wp_generate_password( 14, false ) );
		if ( ! $wpdb->insert( $t, array( 'kod' => $kod, 'user_id' => $uid, 'misia' => $m, 'cas' => $now, 'data' => base64_encode( gzcompress( wp_json_encode( $z ), 6 ) ) ), array( '%s', '%d', '%d', '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB, WordPress.PHP.DiscouragedPHPFunctions
			return $zle( 'Záznam sa nepodarilo uložiť, skús to znova.', 500 );
		}
	}
	return array( 'ok' => true, 'url' => mytn_url() . '?zaznam=' . $kod, 'dni' => MYTN_ZAZ_DNI );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/zaznam', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => 'mytn_zaznam_uloz',
	) );
	register_rest_route( 'my-trains/v1', '/zaznam/(?P<kod>[a-z0-9]{14})', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => 'mytn_zaznam_daj',
	) );
} );

/** Záznam pre kohokoľvek s odkazom. */
function mytn_zaznam_daj( WP_REST_Request $q ) {
	global $wpdb;
	$r = $wpdb->get_row( $wpdb->prepare( "SELECT user_id, data FROM {$wpdb->prefix}mytn_zaznamy WHERE kod = %s AND cas > %d", (string) $q['kod'], (int) round( microtime( true ) * 1000 ) - MYTN_ZAZ_DNI * DAY_IN_SECONDS * 1000 ) ); // phpcs:ignore WordPress.DB
	$z = $r ? json_decode( (string) gzuncompress( base64_decode( $r->data ) ), true ) : null; // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions
	if ( ! $z ) {
		return new WP_Error( 'zaznam', 'Tento záznam už neexistuje.', array( 'status' => 404 ) );
	}
	$o = new WP_REST_Response( $z + array( 'meno' => mytn_meno( (int) $r->user_id ) ) );
	$o->header( 'Cache-Control', 'no-store' ); // zrušený odkaz prestane platiť hneď
	return $o;
}

/** Zmazaný účet: s ním aj jeho odkazy. */
add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( $wpdb->prefix . 'mytn_zaznamy', array( 'user_id' => (int) $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );
