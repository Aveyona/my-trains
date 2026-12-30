<?php
/** My Trains: garáže hráčov v administrácii. Správca vidí nápisy a kresby na vozidlách a nevhodné zmaže. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	$n = mytn_znacky_caka();
	add_submenu_page( 'my-trains', 'My Trains: Vozidlá hráčov', 'Vozidlá hráčov' . ( $n ? ' <span class="awaiting-mod">' . $n . '</span>' : '' ), 'manage_options', 'my-trains-garaz', 'mytn_admin_garaz' );
} );

add_action( 'admin_post_mytn_garaz_cisti', function () {
	global $wpdb;
	$id = (int) ( $_POST['id'] ?? 0 );
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_garaz_' . $id ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$r = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_garaz WHERE id = %d", $id ) ); // phpcs:ignore WordPress.DB
	if ( $r ) {
		$d = json_decode( $r->data, true );
		unset( $d['v'], $d['m'] );
		$wpdb->update( $wpdb->prefix . 'mytn_garaz', array( 'data' => wp_json_encode( (object) $d ) ), array( 'id' => $id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		mytn_garaz_zmena( (int) $r->user_id );
	}
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-garaz&ok=1' ) );
	exit;
} );

add_action( 'admin_post_mytn_znacka', function () {
	$id = (int) ( $_POST['id'] ?? 0 );
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_znacka_' . $id ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	global $wpdb;
	$ano = 'ok' === ( $_POST['co'] ?? '' );
	$z   = $wpdb->get_row( $wpdb->prepare( "SELECT user_id, stav, nazov FROM {$wpdb->prefix}mytn_znacky WHERE id = %d", $id ) ); // phpcs:ignore WordPress.DB
	if ( $z && (int) $z->stav !== ( $ano ? 1 : 2 ) && mytn_znacka_rozhodni( $id, $ano ? 1 : 2 ) ) { // hráč dostane správu a rozhodnutie ostane v Denníku správcu
		mytn_rv_zapis( (int) $z->user_id, get_current_user_id(), 'znacka', 'Značka „' . $z->nazov . '“ je ' . ( $ano ? 'schválená, vidia ju už všetci hráči.' : 'zamietnutá. Ak bola na tvojich vozidlách, peniaze za ňu máš späť.' ) );
	}
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-garaz&zn=1' ) );
	exit;
} );

/** Značky, ktoré si hráči nahrali: najprv tie, čo čakajú. */
function mytn_admin_znacky() {
	global $wpdb;
	$L = (array) $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}mytn_znacky ORDER BY stav = 0 DESC, id DESC LIMIT 60" ); // phpcs:ignore WordPress.DB
	if ( ! $L ) {
		return;
	}
	?>
	<h2>Značky hráčov <?php $n = mytn_znacky_caka(); echo $n ? '(' . (int) $n . ' čaká na schválenie)' : ''; ?></h2>
	<p>Vlastné obrázky na vozidlá. Kým značku neschváliš, vidí ju len jej autor. Zamietnutá zmizne z vozidiel a hráčovi sa vrátia herné peniaze.</p>
	<table class="widefat striped"><thead><tr><th>Značka</th><th>Názov</th><th>Hráč</th><th>Stav</th><th></th></tr></thead><tbody>
	<?php foreach ( $L as $r ) : $s = (int) $r->stav; ?>
		<tr>
			<td><img alt="" width="96" style="background:#8a8f98;padding:4px" src="data:image/png;base64,<?php echo esc_attr( $r->obr ); ?>"></td>
			<td><?php echo esc_html( $r->nazov ); ?></td>
			<td><?php echo esc_html( mytn_meno( (int) $r->user_id ) ); ?></td>
			<td><?php echo esc_html( array( 'Čaká', 'Schválená', 'Zamietnutá' )[ $s ] ?? '' ); ?></td>
			<td><form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>"><input type="hidden" name="action" value="mytn_znacka"><input type="hidden" name="id" value="<?php echo (int) $r->id; ?>"><?php wp_nonce_field( 'mytn_znacka_' . (int) $r->id ); ?>
				<?php if ( 1 !== $s ) : ?><button class="button button-primary" name="co" value="ok">Schváliť</button><?php endif; ?>
				<?php if ( 2 !== $s ) : ?><button class="button" name="co" value="nie">Zamietnuť</button><?php endif; ?></form></td>
		</tr>
	<?php endforeach; ?>
	</tbody></table>
	<h2>Kúpené vozidlá</h2>
	<?php
}

function mytn_admin_garaz() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$L = (array) $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}mytn_garaz ORDER BY id DESC LIMIT 500" ); // phpcs:ignore WordPress.DB
	?>
	<div class="wrap">
		<h1>Vozidlá hráčov</h1>
		<p>Rušne a vozne, ktoré si hráči kúpili v depe. Nápisy a kresby vidia všetci hráči, nevhodné tu zmažeš.</p>
		<?php if ( isset( $_GET['ok'] ) ) : // phpcs:ignore WordPress.Security.NonceVerification ?>
			<div class="notice notice-success"><p>Nápisy a kresby sú zmazané.</p></div>
		<?php endif; ?>
		<?php if ( isset( $_GET['zn'] ) ) : // phpcs:ignore WordPress.Security.NonceVerification ?>
			<div class="notice notice-success"><p>Rozhodnutie o značke je uložené.</p></div>
		<?php endif; ?>
		<?php mytn_admin_znacky(); ?>
		<table class="widefat striped"><thead><tr><th>Hráč</th><th>Vozidlo</th><th>Názov</th><th>Nápisy</th><th>Kresby</th><th></th></tr></thead><tbody>
		<?php foreach ( $L as $r ) : ?>
			<?php
			$d = json_decode( $r->data, true );
			$v = is_array( $d['v'] ?? null ) ? $d['v'] : array();
			$c = mytn_cennik()[ $r->rusen ? 'r' : 'v' ][ $r->typ ]['n'] ?? $r->typ;
			?>
			<tr>
				<td><?php echo esc_html( mytn_meno( (int) $r->user_id ) ); ?></td>
				<td><?php echo esc_html( $c ); ?></td>
				<td><?php echo esc_html( $d['m'] ?? '' ); ?></td>
				<td><?php echo esc_html( implode( ' · ', array_filter( array_column( $v, 'w' ) ) ) ); ?></td>
				<td><?php echo esc_html( (string) count( array_filter( $v, function ( $q ) { return in_array( $q['t'], array( 'graf', 'sprej', 'znak', 'obr' ), true ); } ) ) ); ?></td>
				<td><?php if ( $v || ! empty( $d['m'] ) ) : ?>
					<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>"><input type="hidden" name="action" value="mytn_garaz_cisti"><input type="hidden" name="id" value="<?php echo (int) $r->id; ?>"><?php wp_nonce_field( 'mytn_garaz_' . (int) $r->id ); ?><button class="button">Zmazať nápisy a kresby</button></form>
				<?php endif; ?></td>
			</tr>
		<?php endforeach; ?>
		<?php if ( ! $L ) : ?><tr><td colspan="6">Zatiaľ si nikto nič nekúpil.</td></tr><?php endif; ?>
		</tbody></table>
	</div>
	<?php
}
