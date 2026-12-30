<?php
/** My Trains: editor hlavných a bočných misií v administrácii. Formulár kreslí src/admin-misie.js, údaje čistí includes/misie-editor.php. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Misie', 'Misie', 'manage_options', 'my-trains-misie', 'mytn_admin_misie' );
}, 10 );

add_action( 'admin_enqueue_scripts', function () {
	if ( ! isset( $_GET['page'] ) || 'my-trains-misie' !== $_GET['page'] || 'stanice' === ( $_GET['pohlad'] ?? '' ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		return;
	}
	$o = mytn_misie_moje();
	$v = MYTN_VERSION . '-' . (int) filemtime( MYTN_DIR . 'assets/misie.js' );
	wp_enqueue_script( 'mytn-misie', MYTN_URL . 'assets/misie.js', array(), $v, true );
	wp_add_inline_script( 'mytn-misie', 'window.MYTN_MISIE = ' . wp_json_encode( array(
		'hlavne'  => (object) $o['hlavne'],
		'bocne'   => (object) $o['bocne'],
		'druhy'   => (object) $o['druhy'],
		'obt'     => $o['obt'],
		'supravy' => mytn_supravy(),
		'stanice' => array_map( fn( $s ) => array( $s[0], $s[1], $s[2], empty( $s[3] ) ? 0 : 1 ), mytn_stanice_siet() ),
	), JSON_HEX_TAG | JSON_UNESCAPED_UNICODE ) . ';', 'before' );
	wp_enqueue_style( 'mytn-misie', MYTN_URL . 'assets/misie.css', array(), $v );
} );

add_action( 'admin_post_mytn_misie', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_misie' );
	$d    = json_decode( isset( $_POST['misie'] ) ? (string) wp_unslash( $_POST['misie'] ) : '', true ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- čistí mytn_misie_clean
	$stav = 'chyba';
	if ( is_array( $d ) && isset( $d['hlavne'], $d['bocne'] ) ) {
		$o    = mytn_misie_clean( $d );
		$stav = count( $o['hlavne'] ) + count( $o['bocne'] ) < count( (array) $d['hlavne'] ) + count( (array) $d['bocne'] ) ? 'cast' : 'ok';
		update_option( 'mytn_misie_moje', $o, false );
	}
	$k = isset( $_POST['karta'] ) ? sanitize_key( $_POST['karta'] ) : '';
	$v = isset( $_POST['vybrana'] ) ? sanitize_key( $_POST['vybrana'] ) : '';
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-misie&stav=' . $stav . '#' . $k . '/' . $v ) );
	exit;
} );

function mytn_admin_misie() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	if ( 'stanice' === ( $_GET['pohlad'] ?? '' ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		mytn_admin_misie_zoznam();
		return;
	}
	$stav = isset( $_GET['stav'] ) ? sanitize_key( $_GET['stav'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	$text = array( 'ok' => 'Misie sú uložené. V hre platia po obnovení stránky.', 'cast' => 'Uložené, ale misia bez názvu, zadania alebo s rovnakou začiatočnou a cieľovou stanicou sa neuložila.', 'chyba' => 'Neuložené, skús to znova.' );
	?>
	<div class="wrap" id="mytn-misie">
		<h1>My Trains: misie</h1>
		<?php mytn_mz_prepinac( false ); ?>
		<?php if ( isset( $text[ $stav ] ) ) : ?>
			<div class="notice notice-<?php echo 'ok' === $stav ? 'success' : 'warning'; ?>"><p><?php echo esc_html( $text[ $stav ] ); ?></p></div>
		<?php endif; ?>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" data-k="form">
			<input type="hidden" name="action" value="mytn_misie"><?php wp_nonce_field( 'mytn_misie' ); ?>
			<input type="hidden" name="misie"><input type="hidden" name="karta"><input type="hidden" name="vybrana">
			<div data-k="obsah"><p>Načítavam misie…</p></div>
			<div class="mi-ulozit"><button class="button button-primary button-large">Uložiť misie</button> <span data-k="stav" role="status"></span></div>
		</form>
	</div>
	<?php
}
