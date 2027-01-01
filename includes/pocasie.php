<?php
/**
 * My Trains: skutočné počasie pre hru. Zdroj Open-Meteo (CC BY 4.0), rovnaký ako v My Weathery.
 * Slovensko je rozdelené na mriežku asi 15 × 11 km a každé políčko sa pýta najviac raz za 30 minút.
 * Výšku posiela hra (po 100 m), aby teplota sedela v údolí, nie na okolitých kopcoch. Za deň najviac 5 000 otázok.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/pocasie', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => 'mytn_pocasie',
	) );
} );

/**
 * Skutočné počasie v bode (dĺžka, šírka, výška v m) alebo null. Rovnaké údaje a rovnaká vyrovnávacia pamäť ako pre hru.
 */
function mytn_pocasie_bod( $x, $y, $v ) {
	$x = round( max( 16.75, min( 22.75, (float) $x ) ) * 5 ) / 5;
	$y = round( max( 47.75, min( 49.75, (float) $y ) ) * 10 ) / 10;
	$v = (int) ( round( max( 100, min( 1400, (float) $v ) ) / 100 ) * 100 );
	$k = 'mytn_poc_' . (int) round( $x * 100 ) . '_' . (int) round( $y * 100 ) . '_' . $v;
	$d = get_transient( $k );
	if ( false === $d ) {
		$dn = 'mytn_poc_den_' . gmdate( 'ymd' );
		$po = (int) get_transient( $dn );
		if ( $po >= 5000 ) {
			return null;
		}
		set_transient( $dn, $po + 1, 2 * DAY_IN_SECONDS );
		$r = wp_remote_get( "https://api.open-meteo.com/v1/forecast?latitude=$y&longitude=$x&elevation=$v&timezone=Europe%2FBerlin&current=temperature_2m,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,visibility,snow_depth,cloud_cover_low,cloud_cover_mid,cloud_cover_high,cape,freezing_level_height,dew_point_2m,showers,wind_gusts_10m", array( 'timeout' => 8 ) );
		$j = is_wp_error( $r ) || 200 !== (int) wp_remote_retrieve_response_code( $r ) ? null : json_decode( wp_remote_retrieve_body( $r ), true );
		$c = is_array( $j ) && is_array( $j['current'] ?? null ) ? $j['current'] : null;
		$n = function ( $m, $z = 0 ) use ( $c ) {
			return isset( $c[ $m ] ) && is_numeric( $c[ $m ] ) ? round( (float) $c[ $m ], 2 ) : $z;
		};
		$d = $c && isset( $c['temperature_2m'] ) ? array(
			't'    => $n( 'temperature_2m' ),
			'kod'  => (int) $n( 'weather_code' ),
			'zr'   => $n( 'precipitation' ),
			'obl'  => $n( 'cloud_cover', 40 ),
			'vie'  => $n( 'wind_speed_10m' ),
			'smer' => $n( 'wind_direction_10m' ),
			'vid'  => $n( 'visibility', 30000 ),
			'sn'   => $n( 'snow_depth' ),
			// druhy oblakov a búrky (src/oblaky-zive.js): oblačnosť v troch patrách, energia pre búrky, rosný bod pre spodok oblakov
			'ol'   => $n( 'cloud_cover_low', -1 ),
			'om'   => $n( 'cloud_cover_mid', -1 ),
			'oh'   => $n( 'cloud_cover_high', -1 ),
			'cape' => $n( 'cape' ),
			'nula' => $n( 'freezing_level_height', 3000 ),
			'rb'   => $n( 'dew_point_2m', -99 ),
			'pre'  => $n( 'showers' ),
			'nar'  => $n( 'wind_gusts_10m' ),
			'h'    => $v,
		) : 'chyba';
		set_transient( $k, $d, is_array( $d ) ? 30 * MINUTE_IN_SECONDS : 5 * MINUTE_IN_SECONDS );
	}
	return is_array( $d ) ? $d : null;
}

function mytn_pocasie( WP_REST_Request $q ) {
	$d = mytn_pocasie_bod( $q->get_param( 'x' ), $q->get_param( 'y' ), $q->get_param( 'v' ) );
	if ( ! is_array( $d ) ) {
		return new WP_Error( 'pocasie', 'Počasie teraz nie je dostupné.', array( 'status' => 503 ) );
	}
	$o = new WP_REST_Response( $d );
	$o->header( 'Cache-Control', 'public, max-age=600' );
	return $o;
}
