<?php
/**
 * My Trains: podrobné okolie staníc v databáze (tabuľka mytn_stanice). Zvyšok krajiny si hra generuje podľa mapy počas jazdy.
 * Predlohy sú v data/stanice/*.json; nová verzia doplnku ich načíta, kým okolie nikto neupravil vo WordPresse.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_DB_VERSION = '1';

function mytn_table() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_stanice';
}

function mytn_db_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_table();
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE $t (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  nazov varchar(120) NOT NULL,
  data longtext NOT NULL,
  upravene tinyint(1) NOT NULL DEFAULT 0,
  zmena datetime NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY nazov (nazov)
) $c;" );
	mytn_online_install();
	mytn_misie_install();
	mytn_grafikon_install();
	mytn_havarie_install();
	mytn_vozne_install();
	mytn_garaz_install();
	mytn_preteky_install();
	mytn_editor_install();
	mytn_zaznam_install();
	mytn_vysielacka_install();
	mytn_rv_install();
	mytn_statistika_install();
	mytn_push_naplanuj();
	foreach ( (array) glob( MYTN_DIR . 'data/stanice/*.json' ) as $f ) {
		$raw = (string) file_get_contents( $f ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$d   = json_decode( $raw, true );
		if ( ! is_array( $d ) || empty( $d['nazov'] ) ) {
			continue;
		}
		$row = $wpdb->get_row( $wpdb->prepare( "SELECT id, upravene FROM $t WHERE nazov = %s", $d['nazov'] ) ); // phpcs:ignore WordPress.DB
		if ( $row && $row->upravene ) {
			continue; // ručné úpravy sa neprepisujú
		}
		mytn_stanica_save( $d['nazov'], $d, 0 );
	}
	update_option( 'mytn_db', MYTN_DB_VERSION . '-' . MYTN_VERSION, true );
}

add_action( 'init', function () {
	if ( get_option( 'mytn_db' ) !== MYTN_DB_VERSION . '-' . MYTN_VERSION ) {
		mytn_db_install();
	}
} );

/** Uloží okolie stanice. Vráti true, ak sa zápis podaril. */
function mytn_stanica_save( $nazov, array $d, $upravene = 1 ) {
	global $wpdb;
	$d['nazov'] = $nazov;
	$row        = array( 'nazov' => $nazov, 'data' => wp_json_encode( $d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ), 'upravene' => $upravene ? 1 : 0, 'zmena' => current_time( 'mysql' ) );
	$id         = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM ' . mytn_table() . ' WHERE nazov = %s', $nazov ) ); // phpcs:ignore WordPress.DB
	$ok         = $id ? $wpdb->update( mytn_table(), $row, array( 'id' => $id ), array( '%s', '%s', '%d', '%s' ), array( '%d' ) ) : $wpdb->insert( mytn_table(), $row, array( '%s', '%s', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	return false !== $ok;
}

/** Zoznam pre hru: názov => adresa údajov (verzia podľa času zmeny). */
function mytn_okolia() {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( 'SELECT id, nazov, zmena FROM ' . mytn_table() ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ $r->nazov ] = wp_make_link_relative( add_query_arg( 'v', strtotime( $r->zmena ), rest_url( 'my-trains/v1/stanica/' . (int) $r->id ) ) );
	}
	return (object) $o;
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/verzia', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => function () {
			$r = new WP_REST_Response( array( 'v' => MYTN_VERSION ) );
			$r->header( 'Cache-Control', 'no-store' );
			return $r;
		},
	) );
	register_rest_route( 'my-trains/v1', '/stanica/(?P<id>\d+)', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true', // verejné údaje hry
		'callback'            => function ( WP_REST_Request $q ) {
			global $wpdb;
			$j = $wpdb->get_var( $wpdb->prepare( 'SELECT data FROM ' . mytn_table() . ' WHERE id = %d', (int) $q['id'] ) ); // phpcs:ignore WordPress.DB
			if ( ! $j ) {
				return new WP_Error( 'nie_je', 'Okolie tejto stanice nie je uložené.', array( 'status' => 404 ) );
			}
			$r = new WP_REST_Response( json_decode( $j, true ) );
			$r->header( 'Cache-Control', 'public, max-age=86400' );
			return $r;
		},
	) );
} );
