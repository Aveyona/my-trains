<?php
// Skutočný server herne pre skúšku v prehliadači (herna.mjs): každý riadok na vstupe je telo požiadavky, odpoveď je riadok JSON. Riadok {"sql":"…"} zmení databázu v pamäti.
function get_current_user_id() { return 1; }
function user_can( $u, $p ) { return false; }
ob_start(); require __DIR__ . '/server-zaklad.php';
if ( ! function_exists( 'mytn_herna_rest' ) ) { require MYTN_DIR . 'includes/herna.php'; }
function mysn_url() { return 'http://127.0.0.1:' . getenv( 'PORT_HRY' ) . '/snooker'; }
function myrm_game_url() { return 'http://127.0.0.1:' . getenv( 'PORT_HRY' ) . '/byt'; }
if ( ! function_exists( 'mytn_byt_rest' ) ) { require MYTN_DIR . 'includes/hry-stanice.php'; }
mytn_herna_install(); $wpdb->query( 'CREATE UNIQUE INDEX h1 ON wp_mytn_herna (user_id)' ); $wpdb->query( 'CREATE UNIQUE INDEX h2 ON wp_mytn_herna_dni (den, user_id)' ); $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES (1, '{}')" ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000' ); ob_end_clean();
update_option( 'mytn_misie_moje', mytn_misie_clean( json_decode( file_get_contents( MYTN_DIR . 'data/misie-karci.json' ), true ) ) ); // návod na tabuli v hale
while ( false !== ( $l = fgets( STDIN ) ) ) {
	$b = json_decode( $l, true );
	if ( isset( $b['sql'] ) ) { $wpdb->query( $b['sql'] ); echo "{}\n"; continue; }
	if ( isset( $b['q'] ) ) { echo json_encode( $wpdb->get_var( $b['q'] ) ), "\n"; continue; }
	if ( isset( $b['hry'] ) ) { echo json_encode( mytn_hry_cfg( 1 ) ), "\n"; continue; }
	if ( isset( $b['karci'] ) ) { update_user_meta( 1, 'mytn_karci', $b['karci'] ); echo "{}\n"; continue; }
	if ( isset( $b['podiel'] ) ) { $r = mytn_pod_rest( new WP_REST_Request( $b['podiel'] ) ); echo json_encode( is_wp_error( $r ) ? array( 'message' => $r->m ) : $r ), "\n"; continue; }
	if ( isset( $b['navod'] ) ) { echo json_encode( array( 'karci' => mytn_karci_navod( 1 ) ) ), "\n"; continue; }
	$r = 'kup' === ( $b['akcia'] ?? '' ) ? mytn_byt_rest() : mytn_herna_rest( new WP_REST_Request( $b ) ); echo json_encode( is_wp_error( $r ) ? array( 'code' => 'herna', 'message' => $r->m ) : $r ), "\n";
}
