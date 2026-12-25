<?php
/** My Trains: administrácia okolia staníc (zoznam, úprava JSON, nahratie predlohy). */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Okolie staníc', 'Okolie staníc', 'manage_options', 'my-trains-stanice', 'mytn_admin_stanice' );
}, 11 );

add_action( 'admin_post_mytn_stanica', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_stanica' );
	$n = isset( $_POST['nazov'] ) ? sanitize_text_field( wp_unslash( $_POST['nazov'] ) ) : '';
	$d = json_decode( isset( $_POST['data'] ) ? (string) wp_unslash( $_POST['data'] ) : '', true ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- JSON sa overí a uloží znova zakódovaný
	$ok = '' !== $n && is_array( $d ) && mytn_stanica_save( $n, $d, 1 );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-stanice&stav=' . ( $ok ? 'ok' : 'chyba' ) . '&nazov=' . rawurlencode( $n ) ) );
	exit;
} );

function mytn_admin_stanice() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	global $wpdb;
	$rows = (array) $wpdb->get_results( 'SELECT nazov, upravene, zmena, LENGTH(data) AS b FROM ' . mytn_table() . ' ORDER BY nazov' ); // phpcs:ignore WordPress.DB
	$n    = isset( $_GET['nazov'] ) ? sanitize_text_field( wp_unslash( $_GET['nazov'] ) ) : ( $rows ? $rows[0]->nazov : '' ); // phpcs:ignore WordPress.Security.NonceVerification
	$data = $n ? (string) $wpdb->get_var( $wpdb->prepare( 'SELECT data FROM ' . mytn_table() . ' WHERE nazov = %s', $n ) ) : ''; // phpcs:ignore WordPress.DB
	$stav = isset( $_GET['stav'] ) ? sanitize_key( $_GET['stav'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	?>
	<div class="wrap">
		<h1>My Trains: okolie staníc</h1>
		<p>Podrobné okolie staníc uložené v databáze: parkoviská, chodníky, prechody, zastávky, stĺpy, nápisy. Ostatná krajina vzniká počas jazdy podľa mapy.</p>
		<?php if ( $stav ) : ?>
			<div class="notice notice-<?php echo 'ok' === $stav ? 'success' : 'error'; ?>"><p><?php echo 'ok' === $stav ? 'Okolie stanice je uložené.' : 'Neuložené: skontroluj názov a zápis JSON.'; ?></p></div>
		<?php endif; ?>
		<table class="widefat striped" style="max-width:860px"><thead><tr><th>Stanica</th><th>Stav</th><th>Zmena</th><th>Veľkosť</th></tr></thead><tbody>
		<?php foreach ( $rows as $r ) : ?>
			<tr><td><a href="<?php echo esc_url( admin_url( 'admin.php?page=my-trains-stanice&nazov=' . rawurlencode( $r->nazov ) ) ); ?>"><?php echo esc_html( $r->nazov ); ?></a></td><td><?php echo $r->upravene ? 'upravené ručne' : 'z doplnku'; ?></td><td><?php echo esc_html( $r->zmena ); ?></td><td><?php echo esc_html( size_format( (int) $r->b ) ); ?></td></tr>
		<?php endforeach; ?>
		</tbody></table>
		<h2>Úprava</h2>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_stanica"><?php wp_nonce_field( 'mytn_stanica' ); ?>
			<p><label>Názov stanice presne ako v hre<br><input type="text" name="nazov" class="regular-text" value="<?php echo esc_attr( $n ); ?>"></label></p>
			<p><label>Údaje (JSON, súradnice v 1e-7 stupňa: dĺžka, šírka)<br><textarea name="data" rows="18" class="large-text code"><?php echo esc_textarea( $data ); ?></textarea></label></p>
			<p><button class="button button-primary">Uložiť do databázy</button></p>
		</form>
		<p>Novú predlohu z mapy pripraví <code>tools/stanica.py</code>. Ručne upravené okolie aktualizácia doplnku neprepíše.</p>
	</div>
	<?php
}
