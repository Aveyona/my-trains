<?php
/**
 * Stránka Rušňovodiči z administrácie s vymyslenými hráčmi, vypíše HTML. Spustenie z priečinka my-trains: php tools/skusky/rusnovodici-strana.php [číslo hráča] > strana.html
 * Na obrázky ju používa tools/skusky/rusnovodici.mjs.
 */
function current_user_can() { return true; }
function mytn_server_ohlas() {}
ob_start();
require __DIR__ . '/server-zaklad.php';
ob_end_clean();
$MENA = array( 1 => 'Správca', 2 => 'Rýchly Jožo', 3 => 'Peťo Parný', 4 => 'Zuzka Výhybka', 5 => 'Kolejár 99', 6 => 'Miro Brzdič' );
function esc_html( $s ) { return htmlspecialchars( (string) $s, ENT_QUOTES ); }
function esc_attr( $s ) { return esc_html( $s ); }
function esc_url( $s ) { return esc_html( $s ); }
function admin_url( $s ) { return '/wp-admin/' . $s; }
function wp_nonce_field( $a ) { echo '<input type="hidden" name="_wpnonce" value="x">'; }
function wp_unslash( $s ) { return $s; }
function wp_generate_password() { return bin2hex( random_bytes( 6 ) ); }
function checked( $a, $b ) { echo $a === $b ? ' checked' : ''; }
function cache_users() {}
require MYTN_DIR . 'includes/admin-peniaze.php';
require MYTN_DIR . 'includes/admin-rusnovodici.php';
$now = mytn_rv_teraz();
$wpdb->query( 'CREATE TABLE wp_usermeta (user_id int, meta_key text, meta_value text)' );
foreach ( array( 2 => array( 48200, 6120, 61, 1, 2 ), 3 => array( 12950, 2380, 24, 2, 1 ), 4 => array( 155400, 14100, 140, 0, 1 ), 5 => array( 0, 310, 4, 1, 3 ), 6 => array( 30100, 4025, 37, 0, 1 ) ) as $u => $p ) {
	$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => $p[1], 'peniaze' => $p[0], 'km' => $p[2] * 41, 'misie' => $p[2], 'zavinene' => $p[3], 'havarie' => $p[3], 'druhy' => json_encode( array( 'zrazkavina' => $p[4], 'posunvina' => 4 === $u ? 1 : 0 ) ) ) );
}
$nehoda = function ( $u, $co, $pred ) use ( $now, $wpdb ) { // nehoda pred $pred hodinami
	mytn_potrestaj( $u, $co, false, false, $now - $pred * 3600000 );
	$wpdb->query( 'UPDATE wp_mytn_zasahy_rv SET cas = ' . ( $now - $pred * 3600000 ) . ' WHERE cas >= ' . $now );
};
$nehoda( 2, 'clovek', 9 ); $nehoda( 2, 'vlak', 2 );
$nehoda( 3, 'auto', 50 ); $nehoda( 3, 'clovek', 40 ); $nehoda( 3, 'autobus', 6 );
$nehoda( 4, 'auto', 5 );
foreach ( array( 700, 690, 500, 400, 300, 200, 100, 4 ) as $h ) { $nehoda( 5, 'clovek', $h ); }
$nehoda( 6, 'clovek', 30 ); $nehoda( 6, 'clovek', 8 );
mytn_rv_poziadaj( 2, 'Prehliadol som človeka na priecestí a potom som sa zľakol a narazil do vlaku. Mrzí ma to, odvtedy jazdím opatrne. Prosím o vrátenie preukazu.', $now - 1500000 );
mytn_rv_poziadaj( 5, 'Už nebudem robiť schválne nehody, chcem jazdiť s kamarátmi.', $now - 600000 );
mytn_rv_zasah( 6, 1, 'priepustka', array( 'n' => 3, 'jed' => 'jazdy', 'text' => 'Dokonči si rozrobené jazdy.' ), $now );
mytn_rv_zasah( 2, 1, 'odmena', array( 'n' => 2000, 'text' => 'Mesiac bez nehody' ), $now );
foreach ( $META as $u => $m ) { foreach ( $m as $k => $v ) { $wpdb->insert( 'wp_usermeta', array( 'user_id' => $u, 'meta_key' => $k, 'meta_value' => is_string( $v ) ? $v : '' ) ); } }
$_GET = isset( $argv[1] ) ? array( 'hrac' => $argv[1] ) : array();
echo '<!-- ziadosti:' . mytn_rv_zoznam( true ) . ' -->';
mytn_admin_rusnovodici();
