<?php
/** My Trains: centrálna banka v administrácii: majitelia, transakcie, ktoré majitelia označili, a nastavenia. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Centrálna banka', 'Centrálna banka', 'manage_options', 'my-trains-centrala', 'mytn_admin_centrala' );
} );

/** Koľko označených transakcií čaká na správcu. */
function mytn_cb_caka() {
	global $wpdb;
	return (int) $wpdb->get_var( 'SELECT COUNT(*) FROM ' . mytn_cb_tab( '_oznac' ) . ' WHERE stav = 0' ); // phpcs:ignore WordPress.DB
}

/** Vezme hráčovi celý podiel bez náhrady. Skončené dni mu predtým vyplatí. Vráti počet percent. */
function mytn_cb_admin_odober( $uid ) {
	global $wpdb;
	mytn_cb_vyplat( $uid );
	delete_transient( 'mytn_bohati' );
	return 25 * (int) $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_cb_tab() . ' WHERE user_id = %d', $uid ) ); // phpcs:ignore WordPress.DB
}

add_action( 'admin_post_mytn_cbanka', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_cbanka' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	global $wpdb;
	$co = sanitize_key( $_POST['co'] ?? '' );
	$id = (int) ( $_POST['id'] ?? 0 );
	if ( 'nast' === $co ) {
		$n = mytn_cb_nast();
		foreach ( MYTN_CB_CISLA as $k => $q ) {
			$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $n[ $k ] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
		}
		$n['zap'] = empty( $_POST['zap'] ) ? 0 : 1;
		update_option( 'mytn_cbanka_nast', $n );
	} elseif ( 'odober' === $co ) {
		mytn_cb_admin_odober( $id );
	} elseif ( 'vybav' === $co ) {
		$wpdb->update( mytn_cb_tab( '_oznac' ), array( 'stav' => 1 ), array( 'pohyb' => $id ) ); // phpcs:ignore WordPress.DB
	}
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-centrala&ok=1' ) );
	exit;
} );

function mytn_cb_admin_form( $co, $id, $text, $otazka = '' ) {
	return '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"' . ( $otazka ? ' onsubmit="return confirm(\'' . esc_js( $otazka ) . '\')"' : '' ) . '><input type="hidden" name="action" value="mytn_cbanka"><input type="hidden" name="co" value="' . esc_attr( $co ) . '"><input type="hidden" name="id" value="' . (int) $id . '">' . wp_nonce_field( 'mytn_cbanka', '_wpnonce', true, false ) . '<button class="button">' . esc_html( $text ) . '</button></form>';
}

function mytn_admin_centrala() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$n = mytn_cb_nast();
	$t = fn( $u ) => '<a href="' . esc_url( mytn_fin_url( (int) $u ) ) . '">' . esc_html( mytn_meno( (int) $u ) ) . '</a>';
	echo '<div class="wrap"><h1>Centrálna banka</h1>';
	echo isset( $_GET['ok'] ) ? '<div class="notice notice-success"><p>Uložené.</p></div>' : ''; // phpcs:ignore WordPress.Security.NonceVerification
	echo '<p>Podnik v Bratislave, predáva sa po 25 %. Majiteľ dostáva výplatu každý deň sám a vidí všetky transakcie v hre. Cudziu platbu zastaviť ani vrátiť nemôže, len ju označí.</p>';
	echo '<h2>Označené transakcie</h2><table class="widefat striped" style="max-width:1000px"><thead><tr><th>Transakcia</th><th>Hráč</th><th>Suma</th><th>Označil</th><th>Dôvod</th><th></th></tr></thead><tbody>';
	$L = (array) $wpdb->get_results( 'SELECT o.*, p.user_id kto, p.cas kedy, p.druh, p.suma, p.popis FROM ' . mytn_cb_tab( '_oznac' ) . " o LEFT JOIN {$wpdb->prefix}mytn_pohyby p ON p.id = o.pohyb WHERE o.stav = 0 ORDER BY o.cas LIMIT 200" ); // phpcs:ignore WordPress.DB
	foreach ( $L as $r ) {
		echo '<tr><td>' . esc_html( $r->kto ? mytn_ms_datum( (int) $r->kedy, 'j. n. Y H:i' ) . ', ' . ( MYTN_POHYB_DRUH[ $r->druh ] ?? $r->druh ) . ( '' !== $r->popis ? ': ' . $r->popis : '' ) : 'Už neexistuje' ) . '</td><td>' . ( $r->kto ? $t( $r->kto ) : '' ) . '</td><td>' . esc_html( mytn_rv_eur( (int) $r->suma ) ) . '</td><td>' . $t( $r->user_id ) . '</td><td>' . esc_html( $r->text ) . '</td><td>' . mytn_cb_admin_form( 'vybav', $r->pohyb, 'Vybavené' ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput -- odkaz a formulár sú ošetrené
	}
	echo $L ? '' : '<tr><td colspan="6">Nič nečaká.</td></tr>';
	echo '</tbody></table><h2>Majitelia</h2><table class="widefat striped" style="max-width:1000px"><thead><tr><th>Hráč</th><th>Podiel</th><th>Zaplatil</th><th>Vyplatené</th><th></th></tr></thead><tbody>';
	$L = mytn_cb_prehlad();
	foreach ( $L as $r ) {
		echo '<tr><td>' . $t( $r->user_id ) . '</td><td>' . (int) $r->ks . ' %</td><td>' . esc_html( mytn_rv_eur( (int) $r->plat ) ) . '</td><td>' . esc_html( mytn_rv_eur( (int) $r->zar ) ) . '</td><td>' . mytn_cb_admin_form( 'odober', $r->user_id, 'Odobrať podiel', 'Naozaj odobrať celý podiel bez náhrady?' ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput -- odkaz a formulár sú ošetrené
	}
	echo $L ? '' : '<tr><td colspan="5">Banku zatiaľ nikto nevlastní.</td></tr>';
	echo '</tbody></table><h2>Nastavenia</h2><form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_cbanka"><input type="hidden" name="co" value="nast">';
	wp_nonce_field( 'mytn_cbanka' );
	echo '<table class="form-table"><tr><th>Predaj podielov</th><td><label><input type="checkbox" name="zap" value="1"' . checked( 1, $n['zap'], false ) . '> povolený</label></td></tr>';
	foreach ( MYTN_CB_CISLA as $k => $q ) {
		echo '<tr><th><label for="cb-' . esc_attr( $k ) . '">' . esc_html( $q[0] ) . '</label></th><td><input type="number" id="cb-' . esc_attr( $k ) . '" name="' . esc_attr( $k ) . '" min="' . (int) $q[1] . '" max="' . (int) $q[2] . '" value="' . (int) $n[ $k ] . '"></td></tr>';
	}
	echo '</table>';
	submit_button( 'Uložiť' );
	echo '</form></div>';
}
