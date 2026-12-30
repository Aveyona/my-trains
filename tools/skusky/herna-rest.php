<?php
// Skutočný server herne pre skúšku v prehliadači (herna.mjs): každý riadok na vstupe je telo požiadavky, odpoveď je riadok JSON. Riadok {"sql":"…"} zmení databázu v pamäti.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$POS = 0; $KDE = 'Ružomberok'; // posun hodín kôl a poloha cestujúceho
function mytn_herna_cas() { return (int) ( microtime( true ) * 1000 ) + $GLOBALS['POS']; }
function mytn_cestujuci_kde( $u ) { return $GLOBALS['KDE']; }
$MENA = array( 1 => 'Aňa', 2 => 'Peter z Vrútok', 3 => 'Dlhé meno hráča, ktoré sa nezmestí' );
function user_can( $u, $p ) { return false; }
ob_start(); require __DIR__ . '/server-zaklad.php'; require __DIR__ . '/herna-pozvanky.php';
if ( ! function_exists( 'mytn_herna_rest' ) ) { require MYTN_DIR . 'includes/herna.php'; }
function mysn_url() { return 'http://127.0.0.1:' . getenv( 'PORT_HRY' ) . '/snooker'; }
function myrm_game_url() { return 'http://127.0.0.1:' . getenv( 'PORT_HRY' ) . '/byt'; }
if ( ! function_exists( 'mytn_byt_rest' ) ) { require MYTN_DIR . 'includes/hry-stanice.php'; }
mytn_herna_install(); $wpdb->query( 'CREATE UNIQUE INDEX h1 ON wp_mytn_herna (user_id)' ); $wpdb->query( 'CREATE UNIQUE INDEX h2 ON wp_mytn_herna_dni (den, user_id)' ); foreach ( array( 'wp_mytn_herna_kola (kolo)', 'wp_mytn_herna_stavky (kolo, user_id)' ) as $i => $x ) { $wpdb->query( "CREATE UNIQUE INDEX hk$i ON $x" ); } foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); } $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000' ); ob_end_clean();
update_option( 'mytn_misie_moje', mytn_misie_clean( json_decode( file_get_contents( MYTN_DIR . 'data/misie-karci.json' ), true ) ) ); // návod na tabuli v hale
while ( false !== ( $l = fgets( STDIN ) ) ) {
	$b = json_decode( $l, true ); $UID = $b['ako'] ?? 1;
	if ( isset( $b['na'] ) ) { $t = mytn_herna_cas(); $POS += ( intdiv( $t, 45000 ) + $b['na'][0] ) * 45000 + $b['na'][1] - $t; echo json_encode( array( 'cas' => mytn_herna_cas(), 'kolo' => intdiv( mytn_herna_cas(), 45000 ) ) ), "\n"; continue; } // hodiny o toľko kôl ďalej, na danú ms kola
	if ( array_key_exists( 'kde', $b ) ) { $KDE = $b['kde']; echo "{}\n"; continue; }
	if ( isset( $b['sql'] ) ) { $wpdb->query( $b['sql'] ); echo "{}\n"; continue; }
	if ( isset( $b['q'] ) ) { echo json_encode( $wpdb->get_var( $b['q'] ) ), "\n"; continue; }
	if ( isset( $b['hry'] ) ) { echo json_encode( mytn_hry_cfg( 1 ) ), "\n"; continue; }
	if ( isset( $b['karci'] ) ) { update_user_meta( 1, 'mytn_karci', $b['karci'] ); echo "{}\n"; continue; }
	if ( isset( $b['podiel'] ) ) { $r = mytn_pod_rest( new WP_REST_Request( $b['podiel'] ) ); echo json_encode( is_wp_error( $r ) ? array( 'message' => $r->m ) : $r ), "\n"; continue; }
	if ( isset( $b['navod'] ) ) { echo json_encode( array( 'karci' => mytn_karci_navod( 1 ) ) ), "\n"; continue; }
	$r = 'kup' === ( $b['akcia'] ?? '' ) ? mytn_byt_rest() : mytn_herna_rest( new WP_REST_Request( $b ) ); echo json_encode( is_wp_error( $r ) ? array( 'code' => 'herna', 'message' => $r->m ) : $r ), "\n";
}
