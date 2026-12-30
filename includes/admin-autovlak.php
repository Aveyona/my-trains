<?php
/** My Trains: zrážky áut hráčov s vlakmi, kto čo zaplatí. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Autá a vlaky', 'Autá a vlaky', 'manage_options', 'my-trains-autovlak', 'mytn_admin_autovlak' );
} );

add_action( 'admin_post_mytn_autovlak_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_autovlak_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = mytn_av_nast();
	foreach ( MYTN_AV_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $n[ $k ] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_autovlak_nast', $n );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-autovlak&ok=1' ) );
	exit;
} );

function mytn_admin_autovlak() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$n = mytn_av_nast();
	echo '<div class="wrap"><h1>Autá a vlaky</h1>';
	echo isset( $_GET['ok'] ) ? '<div class="notice notice-success"><p>Nastavenia sú uložené.</p></div>' : ''; // phpcs:ignore WordPress.Security.NonceVerification
	echo '<p>Vlak má na priecestí vždy prednosť, preto za zrážku zodpovedá hráč, ktorý šoféruje auto. Rušňovodič len vtedy, keď podľa čiernej skrinky prešiel Stoj alebo išiel prirýchlo, vtedy vodič auta neplatí nič. Sumy sú v herných eurách.</p><form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_autovlak_nast">';
	wp_nonce_field( 'mytn_autovlak_nast' );
	echo '<table class="form-table">';
	foreach ( MYTN_AV_CISLA as $k => $q ) {
		echo '<tr><th><label for="av-' . esc_attr( $k ) . '">' . esc_html( $q[0] ) . '</label></th><td><input type="number" id="av-' . esc_attr( $k ) . '" name="' . esc_attr( $k ) . '" min="' . (int) $q[1] . '" max="' . (int) $q[2] . '" value="' . (int) $n[ $k ] . '"></td></tr>';
	}
	echo '</table>';
	submit_button( 'Uložiť' );
	echo '</form></div>';
}
