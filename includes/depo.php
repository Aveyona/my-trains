<?php
/**
 * My Trains depo: farby rušňa každého hráča (user meta mytn_farby) a úpravy modelov od správcu (option mytn_modely).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_FARBY_KLUCE = array( 'hlavna', 'pas', 'kabina', 'ram', 'strecha', 'podvozok', 'doplnky', 'pruh', 'zabradlie', 'zaluzie', 'plosina', 'spodok', 'linka', 'stred' );

function mytn_farba_ok( $f ) {
	return is_string( $f ) && 1 === preg_match( '/^#[0-9a-f]{6}$/i', $f );
}

/** Farby dielov rušňa: len známe diely a platné farby. */
function mytn_farby_clean( $in ) {
	$o = array();
	foreach ( MYTN_FARBY_KLUCE as $k ) {
		if ( is_array( $in ) && isset( $in[ $k ] ) && mytn_farba_ok( $in[ $k ] ) ) {
			$o[ $k ] = strtolower( $in[ $k ] );
		}
	}
	return $o;
}

/** Farby hráča podľa rušňa: array( '350' => array( 'hlavna' => '#…' ) ). */
function mytn_farby( $uid ) {
	$f = get_user_meta( (int) $uid, 'mytn_farby', true );
	return is_array( $f ) ? $f : array();
}

/** Všetky úpravy modelov vrátane knihy údržby (len pre správcu). */
function mytn_modely() {
	$m = get_option( 'mytn_modely' );
	return is_array( $m ) ? $m : array();
}

/** Úpravy modelov pre hru, bez knihy údržby. */
function mytn_modely_verejne() {
	$o = array();
	foreach ( mytn_modely() as $id => $u ) {
		unset( $u['kniha'] );
		if ( $u ) {
			$o[ $id ] = $u;
		}
	}
	return $o;
}

function mytn_model_clean( $in, $rusen ) {
	$o = array();
	foreach ( array( 'nazov' => 60, 'popis' => 120 ) as $k => $max ) {
		$t = mb_substr( sanitize_text_field( is_string( $in[ $k ] ?? null ) ? $in[ $k ] : '' ), 0, $max );
		if ( '' !== $t && ( $rusen || 'nazov' === $k ) ) {
			$o[ $k ] = $t;
		}
	}
	if ( ! empty( $in['udrzba'] ) ) {
		$o['udrzba'] = 1;
	}
	$f = is_array( $in['farby'] ?? null ) ? $in['farby'] : array();
	if ( $rusen ) {
		$f = mytn_farby_clean( $f );
	} else {
		$p = array();
		foreach ( array_slice( $f, 0, 12, true ) as $k => $v ) {
			if ( preg_match( '/^[0-9a-f]{6}$/', (string) $k ) && mytn_farba_ok( $v ) ) {
				$p[ $k ] = strtolower( $v );
			}
		}
		$f = $p;
	}
	if ( $f ) {
		$o['farby'] = $rusen ? $f : (object) $f;
	}
	if ( $rusen && is_array( $in['spec'] ?? null ) ) {
		foreach ( array( 'power' => array( 50000, 12000000 ), 'force' => array( 20000, 800000 ), 'mass' => array( 10000, 250000 ), 'vmax' => array( 20, 350 ) ) as $k => $m ) {
			if ( isset( $in['spec'][ $k ] ) && is_numeric( $in['spec'][ $k ] ) ) {
				$o['spec'][ $k ] = max( $m[0], min( $m[1], round( (float) $in['spec'][ $k ] ) ) );
			}
		}
	}
	foreach ( is_array( $in['kniha'] ?? null ) ? array_slice( $in['kniha'], 0, 60 ) : array() as $z ) {
		$t = is_array( $z ) && is_string( $z['t'] ?? null ) ? mb_substr( sanitize_text_field( $z['t'] ), 0, 200 ) : '';
		if ( '' !== $t ) {
			$o['kniha'][] = array( 't' => $t, 'h' => empty( $z['h'] ) ? 0 : 1 );
		}
	}
	return $o;
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/farba', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => function ( WP_REST_Request $q ) {
			$in = json_decode( $q->get_body(), true );
			$id = is_array( $in ) && isset( $in['rusen'] ) ? (string) $in['rusen'] : '';
			if ( ! preg_match( '/^[a-z0-9]{1,12}$/', $id ) ) {
				return new WP_Error( 'mytn_rusen', 'Neznámy rušeň.', array( 'status' => 400 ) );
			}
			$v = mytn_farby( get_current_user_id() );
			$f = mytn_farby_clean( $in['farby'] ?? null );
			unset( $v[ $id ] );
			if ( $f ) {
				$v         = array_slice( $v, -29, null, true );
				$v[ $id ] = $f;
			}
			update_user_meta( get_current_user_id(), 'mytn_farby', $v );
			return array( 'ok' => true, 'farby' => (object) $v );
		},
	) );
	register_rest_route( 'my-trains/v1', '/model', array(
		'methods'             => 'POST',
		'permission_callback' => function () {
			return current_user_can( 'manage_options' );
		},
		'callback'            => function ( WP_REST_Request $q ) {
			$in = json_decode( $q->get_body(), true );
			$id = is_array( $in ) && isset( $in['id'] ) ? (string) $in['id'] : '';
			if ( ! preg_match( '/^(R[0-9][a-z0-9]{0,11}|[A-Z0-9]{1,6})$/', $id ) ) {
				return new WP_Error( 'mytn_model', 'Neznámy model.', array( 'status' => 400 ) );
			}
			$u = mytn_model_clean( $in, 1 === preg_match( '/^R[0-9]/', $id ) );
			$m = mytn_modely();
			unset( $m[ $id ] );
			if ( $u ) {
				$m[ $id ] = json_decode( wp_json_encode( $u ), true );
			}
			update_option( 'mytn_modely', $m, false );
			return array( 'ok' => true, 'uprava' => (object) ( $m[ $id ] ?? array() ) );
		},
	) );
} );
