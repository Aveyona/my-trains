<?php
/**
 * My Trains: priebeh a simulácia špeciálnych misií v Map editore. Len pre správcu: údaje idú iba cez túto adresu, nikdy do nastavenia stránky ani do súborov pre hráčov.
 * Nič neodomyká, nespúšťa ani nevypláca. Skúška: php tools/skusky/priebeh.php
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PRIEBEH_BM = array( 'k', 'bana', 'hraci' ); // čo sa z misie bane posiela navyše

/** Má misia priebeh? Špeciálne misie zo spoločného zoznamu a misie s drezinou, ktoré sú medzi základnými. */
function mytn_priebeh_patri( $s, $m ) {
	return 'specialna' === mytn_misia_typ_skupiny( $s, $m ) || preg_match( '/^(drezina|hdrez\d+)$/', (string) ( $m['id'] ?? '' ) );
}

/** Zoznam misií a ich krokov: m = misie ( id, st, n, t, hraci, sk, h = misia z editora, bm = údaje misie bane ), b = kroky podľa kľúča. */
function mytn_priebeh_misie() {
	$M  = mytn_misie_moje();
	$bm = function_exists( 'mytn_bm_misie' ) ? mytn_bm_misie() : array();
	$o  = array();
	$k  = array();
	foreach ( mytn_misie_stanic() as $s ) {
		foreach ( $s['m'] as $m ) {
			$id = (string) ( $m['id'] ?? '' );
			if ( '' === $id || ! mytn_priebeh_patri( $s, $m ) ) {
				continue;
			}
			$r = array( 'id' => $id, 'st' => $s['st'], 'n' => $m['n'], 't' => $m['t'] ?? '', 'hraci' => (int) ( $m['hraci'] ?? 1 ), 'sk' => (string) ( $s['n'] ?? '' ) );
			$h = $M['hlavne'][ $id ] ?? null;
			if ( $h ) {
				$r['h'] = array( 'id' => $id ) + $h;
				$k      = array_merge( $k, (array) ( $h['bocne'] ?? array() ), ...array_map( fn( $v ) => (array) ( $v['bocne'] ?? array() ), array_values( (array) ( $h['var'] ?? array() ) ) ) );
			}
			if ( 0 === strpos( $id, 'bm-' ) && isset( $bm[ substr( $id, 3 ) ] ) ) {
				$r['bm'] = array_intersect_key( $bm[ substr( $id, 3 ) ], array_flip( MYTN_PRIEBEH_BM ) );
			}
			$o[] = $r;
		}
	}
	return array( 'm' => $o, 'b' => (object) array_intersect_key( $M['bocne'], array_flip( $k ) ) );
}

/** Priebeh misií vidí len správca, neplatí tu žiadna iná výnimka. */
function mytn_priebeh_smie() {
	return current_user_can( 'manage_options' );
}

function mytn_priebeh_trasa() {
	register_rest_route( 'my-trains/v1', '/editor/misie', array(
		'methods'             => 'GET',
		'permission_callback' => 'mytn_priebeh_smie',
		'callback'            => function () {
			$r = new WP_REST_Response( mytn_priebeh_misie() );
			$r->header( 'Cache-Control', 'no-store' );
			return $r;
		},
	) );
}
add_action( 'rest_api_init', 'mytn_priebeh_trasa' );
