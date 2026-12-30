<?php
/** My Trains: stránka Misie dňa. Čo je pripravené na dnes a ďalšie dva dni, odstránenie jednej misie a nová výroba. Misie vyrába includes/misie-dna.php. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Misie dňa', 'Misie dňa', 'manage_options', 'my-trains-misie-dna', 'mytn_admin_misie_dna' );
} );

add_action( 'admin_post_mytn_dna', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_dna' );
	$id = isset( $_POST['id'] ) ? sanitize_key( $_POST['id'] ) : '';
	if ( '' !== $id ) {
		mytn_dna_zmaz( $id );
	} else {
		mytn_dna_vyrob( true );
	}
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-misie-dna&stav=' . ( '' !== $id ? 'zmaz' : 'nove' ) ) );
	exit;
} );

function mytn_admin_misie_dna() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	mytn_dna_dnes();
	$s    = get_option( 'mytn_misie_dna_stav' );
	$s    = is_array( $s ) ? $s : array();
	$stav = isset( $_GET['stav'] ) ? sanitize_key( $_GET['stav'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	$tl   = fn( $id, $t, $c ) => '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '">' . wp_nonce_field( 'mytn_dna', '_wpnonce', true, false ) . '<input type="hidden" name="action" value="mytn_dna">' . ( $id ? '<input type="hidden" name="id" value="' . esc_attr( $id ) . '">' : '' ) . '<button class="button' . $c . '">' . esc_html( $t ) . '</button></form>';
	echo '<style>.md .k{overflow-x:auto}.md table{min-width:820px}.md td{overflow-wrap:anywhere}.md td small{display:block;color:#50575e;margin-top:4px}.md .x{white-space:nowrap}</style><div class="wrap md"><h1>Misie dňa</h1>';
	echo 'zmaz' === $stav ? '<div class="notice notice-success"><p>Misia je preč z ponuky. Kto ju už hrá, môže ju dokončiť.</p></div>' : '';
	echo 'nove' === $stav && empty( $s['chyba'] ) ? '<div class="notice notice-success"><p>Misie sú vyrobené nanovo.</p></div>' : '';
	echo empty( $s['chyba'] ) ? '' : '<div class="notice notice-warning"><p>Hermes naposledy misie nedodal, v hre sú záložné. Dôvod: ' . esc_html( $s['chyba'] ) . '</p></div>';
	echo '<p>Každý deň najviac ' . (int) MYTN_DNA_NAJ . ' misií podľa podujatí a správ z webu, pripravené tri dni dopredu a rovnaké pre všetkých hráčov. Vymýšľa ich Hermes, trasu, odmenu a skutočný termín dopĺňa server.</p>' . $tl( '', 'Vyrobiť všetky tri dni znova', ' button-primary' ) . '<p class="description">Výroba môže trvať aj dve minúty.</p>'; // phpcs:ignore WordPress.Security.EscapeOutput -- ošetrené v $tl
	foreach ( range( 0, MYTN_DNA_DNI - 1 ) as $i ) {
		$d = mytn_dna_den( $i );
		echo '<h2>' . esc_html( array( 'Dnes', 'Zajtra', 'Pozajtra' )[ $i ] . ', ' . mytn_dna_datum( $d ) ) . '</h2><div class="k"><table class="widefat striped"><thead><tr><th>Misia</th><th>Trasa</th><th>Odmena</th><th>Naozaj a zdroj</th><th>Autor</th><th></th></tr></thead><tbody>';
		$L = mytn_dna_zoznam( $d );
		foreach ( $L as $m ) {
			echo '<tr><td><b>' . esc_html( $m['n'] ) . '</b><small>' . esc_html( $m['t'] ) . '</small></td><td>' . esc_html( $m['zac'] . ' › ' . $m['ciel'] ) . '<small>' . esc_html( $m['km'] . ' km, ' . array( 'osobak' => 'osobný vlak', 'rychlik' => 'rýchlik', 'naklad' => 'nákladný vlak' )[ $m['druh'] ] . ( $m['co'] ? ', ' . $m['co'] : '' ) ) . '</small></td><td class="x">' . esc_html( number_format( $m['eur'], 0, ',', ' ' ) . ' až ' . number_format( $m['eurdo'], 0, ',', ' ' ) . ' €' ) . '</td><td>' . esc_html( $m['info'] ) . ( $m['zdroj']['url'] ? '<small><a href="' . esc_url( $m['zdroj']['url'] ) . '" target="_blank" rel="noopener noreferrer">' . esc_html( $m['zdroj']['n'] ) . '</a></small>' : '' ) . '</td><td>' . ( 'hermes' === $m['kto'] ? 'Hermes' : 'záložná' ) . '</td><td>' . $tl( $m['id'], 'Odstrániť', '' ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput -- ošetrené v $tl
		}
		echo ( $L ? '' : '<tr><td colspan="6">Na tento deň zatiaľ nie je nič pripravené.</td></tr>' ) . '</tbody></table></div>';
	}
	echo '</div>';
}
