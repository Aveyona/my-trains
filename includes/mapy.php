<?php
/**
 * My Trains: vlastné mapové údaje podľa krajín. Pripravuje ich tools/mapy, dlaždice a vyhľadávanie dáva služba server/mapy
 * na tej istej adrese ako server premávky (…/mapy) a s rovnakým podpisom. Bez nej hra berie mapu z pôvodných služieb.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Adresa služby pre hru alebo ''. Správca ju môže vypnúť. */
function mytn_mapy_url() {
	$c = mytn_server();
	return $c && ! get_option( 'mytn_mapy_vyp' ) ? preg_replace( '~/vlaky/?$~', '/mapy', $c['url'] ) : '';
}

/** Podpísaná požiadavka na službu; null = neodpovedá. */
function mytn_mapy_posli( $cesta, $d = array(), $cas = 10 ) {
	$c = mytn_server();
	if ( ! $c ) {
		return null;
	}
	$t = time();
	$b = wp_json_encode( (object) $d );
	$r = wp_remote_post( preg_replace( '~/vlaky/?$~', '/mapy', $c['url'] ) . $cesta, array( 'timeout' => $cas, 'body' => $b, 'headers' => array( 'Content-Type' => 'application/octet-stream', 'X-Premavka-Cas' => (string) $t, 'X-Premavka-Podpis' => hash_hmac( 'sha256', $t . '.' . $b, $c['kluc'] ) ) ) );
	return is_wp_error( $r ) || 200 !== (int) wp_remote_retrieve_response_code( $r ) ? null : json_decode( wp_remote_retrieve_body( $r ), true );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/mapy', array(
		'methods'             => 'POST',
		'permission_callback' => function () {
			return current_user_can( 'manage_options' );
		},
		'callback'            => function ( WP_REST_Request $q ) {
			$in = json_decode( $q->get_body(), true );
			$in = is_array( $in ) ? $in : array();
			$a  = (string) ( $in['akcia'] ?? '' );
			if ( 'hra' === $a ) {
				update_option( 'mytn_mapy_vyp', empty( $in['on'] ) ? 1 : 0, true );
				return array( 'ok' => 1 );
			}
			$o = 'hladaj' === $a ? mytn_mapy_posli( '/hladaj', $in, 15 ) : ( 'prehlad' === $a ? mytn_mapy_posli( '/prehlad' ) : mytn_mapy_posli( '/riad', array_intersect_key( $in, array_flip( array( 'akcia', 'k', 'v' ) ) ), 20 ) );
			if ( null === $o ) {
				return new WP_Error( 'mapy', 'Služba mapových údajov neodpovedá.', array( 'status' => 502 ) );
			}
			return isset( $o['chyba'] ) ? new WP_Error( 'mapy', $o['chyba'], array( 'status' => 409 ) ) : $o;
		},
	) );
} );
