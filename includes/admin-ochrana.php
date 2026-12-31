<?php
/** My Trains: stránka Ochrana údajov v administrácii. Údaje prevádzkovateľa a zverejnenie stránky /ochrana-udajov (includes/ochrana.php). */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Ochrana údajov', 'Ochrana údajov', 'manage_options', 'my-trains-ochrana', 'mytn_admin_ochrana' );
} );

add_action( 'admin_post_mytn_ochrana', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_ochrana' );
	$u = array();
	foreach ( MYTN_OCHRANA_POLIA as $k => $p ) {
		$v       = wp_unslash( $_POST[ $k ] ?? '' );
		$v       = is_string( $v ) ? $v : '';
		$u[ $k ] = 'email' === $k ? sanitize_email( $v ) : mb_substr( sanitize_text_field( $v ), 0, 200 );
	}
	$u['verejna'] = empty( $_POST['verejna'] ) ? '' : '1';
	update_option( 'mytn_ochrana', $u, true );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-ochrana&ulozene=1' ) );
	exit;
} );

function mytn_admin_ochrana() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$u = mytn_ochrana_udaje();
	$x = mytn_ochrana_chyba();
	echo '<div class="wrap"><h1>Ochrana údajov</h1>';
	if ( isset( $_GET['ulozene'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification -- len hlásenie
		echo '<div class="notice notice-success"><p>Uložené.' . ( ! empty( $u['verejna'] ) && $x ? ' Stránka sa zverejní, až keď vyplníš všetky povinné údaje.' : '' ) . '</p></div>';
	}
	echo '<p>' . ( mytn_ochrana_verejna() ? 'Stránka je zverejnená a odkaz na ňu je v hlavnom menu hry.' : 'Stránku zatiaľ vidíš len ty.' ) . ' <a href="' . esc_url( mytn_ochrana_adresa() ) . '" target="_blank" rel="noopener">Otvoriť stránku</a></p>';
	echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_ochrana">';
	wp_nonce_field( 'mytn_ochrana' );
	echo '<table class="form-table" role="presentation">';
	foreach ( MYTN_OCHRANA_POLIA as $k => $p ) {
		echo '<tr><th scope="row"><label for="oc-' . esc_attr( $k ) . '">' . esc_html( $p[0] ) . '</label></th><td><input class="regular-text" id="oc-' . esc_attr( $k ) . '" name="' . esc_attr( $k ) . '" type="' . ( 'email' === $k ? 'email' : 'text' ) . '" maxlength="200" value="' . esc_attr( $u[ $k ] ?? '' ) . '"><p class="description">' . ( $p[1] ? 'Povinné. ' : 'Nepovinné. ' ) . 'Uvidia to všetci návštevníci stránky.</p></td></tr>';
	}
	echo '</table><p><label><input type="checkbox" name="verejna" value="1"' . ( empty( $u['verejna'] ) ? '' : ' checked' ) . '> Zverejniť stránku a ukázať odkaz v hre</label></p>';
	submit_button( 'Uložiť' );
	echo '</form></div>';
}
