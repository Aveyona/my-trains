<?php
/**
 * My Trains: skutočné lietadlá na oblohe. Polohy berie z doplnku My Map (mymap_planes, zdroj FlyItalyADSB, CC BY-SA 4.0),
 * vlastný kľúč ani vlastné otázky na zdroj nemá. Pamätá si posledné snímky, aby ich mali všetci hráči rovnaké a videli lietadlá na tom istom mieste.
 * Bez doplnku My Map alebo bez kľúča vráti prázdny zoznam a v hre ostanú len malé lietadlá.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_LIET_KROK = 25;  // s, najmenší odstup snímok
const MYTN_LIET_DRZI = 300; // s, ako dlho sa snímka pamätá

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/lietadla', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => 'mytn_lietadla',
	) );
} );

/** Jedno lietadlo pre hru alebo null (na zemi, vojenské, mimo Slovenska a okolia). */
function mytn_lietadlo( $a ) {
	$vy = isset( $a['ag'] ) && is_numeric( $a['ag'] ) ? $a['ag'] - 43 : ( $a['a'] ?? null ); // výška z GPS je nad elipsoidom, na Slovensku o 43 m viac ako nad morom
	if ( ! empty( $a['g'] ) || ! empty( $a['m'] ) || ! is_numeric( $vy ) || empty( $a['h'] ) || ! isset( $a['la'], $a['lo'], $a['s'] ) ) {
		return null;
	}
	if ( $a['la'] < 47.3 || $a['la'] > 50.1 || $a['lo'] < 16.2 || $a['lo'] > 23.2 ) {
		return null;
	}
	return array( (string) $a['h'], (string) ( $a['f'] ?? '' ), (string) ( $a['t'] ?? '' ), (float) $a['la'], (float) $a['lo'], (int) $vy, (int) $a['s'], (int) ( $a['tr'] ?? 0 ), (int) ( $a['v'] ?? 0 ), round( (float) ( $a['z'] ?? 0 ), 1 ), (string) ( $a['r'] ?? '' ) );
}

function mytn_lietadla( WP_REST_Request $q ) {
	$s = get_transient( 'mytn_lietadla' );
	$s = is_array( $s ) ? $s : array();
	$p = $s ? $s[ count( $s ) - 1 ] : null;
	if ( function_exists( 'mymap_planes' ) && ( ! $p || time() - $p[0] >= MYTN_LIET_KROK ) ) {
		$d = mymap_planes();
		$t = (int) ( $d['t'] ?? 0 );
		$l = array_values( array_filter( array_map( 'mytn_lietadlo', (array) ( $d['ac'] ?? array() ) ) ) );
		// pri výpadku zdroja vracia My Map staré polohy s novým časom, tie by lietadlá zastavili
		if ( $l && $t > ( $p ? $p[0] : 0 ) && ( ! $p || $p[1] !== $l ) ) {
			$s[] = array( $t, $l );
			$s   = array_values( array_filter( $s, function ( $x ) {
				return $x[0] > time() - MYTN_LIET_DRZI;
			} ) );
			set_transient( 'mytn_lietadla', $s, MYTN_LIET_DRZI );
		}
	}
	$od = (int) $q->get_param( 'od' );
	$o  = new WP_REST_Response( array( 't' => time(), 's' => array_values( array_filter( $s, function ( $x ) use ( $od ) {
		return $x[0] > $od && $x[0] > time() - MYTN_LIET_DRZI;
	} ) ) ) );
	$o->header( 'Cache-Control', 'no-store' );
	return $o;
}
