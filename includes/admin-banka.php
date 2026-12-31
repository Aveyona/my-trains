<?php
/** My Trains: pôžičky od banky v administrácii, podmienky a zoznam trvajúcich pôžičiek. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Banka', 'Banka', 'manage_options', 'my-trains-banka', 'mytn_admin_banka' );
} );

add_action( 'admin_post_mytn_banka_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_banka_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = mytn_banka_nast();
	foreach ( MYTN_BANKA_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $n[ $k ] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	$n['zap'] = empty( $_POST['zap'] ) ? 0 : 1;
	update_option( 'mytn_banka_nast', $n );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-banka&ok=1' ) );
	exit;
} );

function mytn_admin_banka() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$n = mytn_banka_nast();
	$L = (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_banka_tab() . ' WHERE aktivna IS NOT NULL ORDER BY dlzne DESC, istina DESC LIMIT 200' ); // phpcs:ignore WordPress.DB
	echo '<div class="wrap"><h1>Banka</h1>';
	echo isset( $_GET['ok'] ) ? '<div class="notice notice-success"><p>Nastavenia sú uložené.</p></div>' : ''; // phpcs:ignore WordPress.Security.NonceVerification
	echo '<p>Hráč si v časti Moje impérium požičia herné eurá a banka mu každý deň strhne splátku. Naraz môže mať jednu pôžičku. Zmena podmienok platí pre nové pôžičky, pokuty aj pre trvajúce.</p><h2>Trvajúce pôžičky</h2><table class="widefat striped" style="max-width:900px"><thead><tr><th>Hráč</th><th>Požičané</th><th>Dlhuje</th><th>Splátka za deň</th><th>Zostáva dní</th><th>Omeškané</th></tr></thead><tbody>';
	foreach ( $L as $r ) {
		echo '<tr><td><a href="' . esc_url( mytn_fin_url( (int) $r->user_id ) ) . '">' . esc_html( mytn_meno( (int) $r->user_id ) ) . '</a></td><td>' . esc_html( mytn_rv_eur( (int) $r->suma ) ) . '</td><td>' . esc_html( mytn_rv_eur( $r->istina + $r->dlzne ) ) . '</td><td>' . esc_html( mytn_rv_eur( (int) $r->splatka ) ) . '</td><td>' . (int) max( 0, $r->dni - $r->n ) . '</td><td>' . ( $r->dlzne > 0 ? esc_html( mytn_rv_eur( (int) $r->dlzne ) ) : 'Nič' ) . '</td></tr>';
	}
	echo $L ? '' : '<tr><td colspan="6">Zatiaľ si nikto nepožičal.</td></tr>';
	echo '</tbody></table><h2>Podmienky</h2><form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_banka_nast">';
	wp_nonce_field( 'mytn_banka_nast' );
	echo '<table class="form-table"><tr><th>Nové pôžičky</th><td><label><input type="checkbox" name="zap" value="1"' . checked( 1, $n['zap'], false ) . '> povolené</label></td></tr>';
	foreach ( MYTN_BANKA_CISLA as $k => $q ) {
		echo '<tr><th><label for="mb-' . esc_attr( $k ) . '">' . esc_html( $q[0] ) . '</label></th><td><input type="number" id="mb-' . esc_attr( $k ) . '" name="' . esc_attr( $k ) . '" min="' . (int) $q[1] . '" max="' . (int) $q[2] . '" value="' . (int) $n[ $k ] . '"></td></tr>';
	}
	echo '</table>';
	submit_button( 'Uložiť' );
	echo '</form></div>';
}
