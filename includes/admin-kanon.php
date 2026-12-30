<?php
/** My Trains: nastavenia kanóna pancierového vlaku v administrácii. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Pancierový vlak', 'Pancierový vlak', 'manage_options', 'my-trains-kanon', 'mytn_admin_kanon' );
} );

add_action( 'admin_post_mytn_kanon_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_kanon_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = mytn_kanon_nast();
	foreach ( MYTN_KANON_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $n[ $k ] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	$n['zap'] = empty( $_POST['zap'] ) ? 0 : 1;
	update_option( 'mytn_kanon_nast', $n );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-kanon&ok=1' ) );
	exit;
} );

function mytn_admin_kanon() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$n = mytn_kanon_nast();
	echo '<div class="wrap"><h1>Pancierový vlak</h1>';
	echo isset( $_GET['ok'] ) ? '<div class="notice notice-success"><p>Nastavenia sú uložené.</p></div>' : ''; // phpcs:ignore WordPress.Security.NonceVerification
	echo '<p>Náboje do kanóna si kupuje hráč v depe, keď pancierový vlak získal. Cena je v herných eurách.</p><form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_kanon_nast">';
	wp_nonce_field( 'mytn_kanon_nast' );
	echo '<table class="form-table"><tr><th>Streľba</th><td><label><input type="checkbox" name="zap" value="1"' . checked( 1, $n['zap'], false ) . '> povolená</label></td></tr>';
	foreach ( MYTN_KANON_CISLA as $k => $q ) {
		echo '<tr><th><label for="mk-' . esc_attr( $k ) . '">' . esc_html( $q[0] ) . '</label></th><td><input type="number" id="mk-' . esc_attr( $k ) . '" name="' . esc_attr( $k ) . '" min="' . (int) $q[1] . '" max="' . (int) $q[2] . '" value="' . (int) $n[ $k ] . '"></td></tr>';
	}
	echo '</table>';
	submit_button( 'Uložiť' );
	echo '</form></div>';
}
