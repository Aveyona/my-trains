<?php
/**
 * My Trains: kontrola mapy v administrácii. Zoznam miest, kde objekty stoja na koľaji, na ceste alebo cez seba, vytvára tools/kontrola.py
 * (assets/kontrola.json). Každé miesto sa otvorí v Map editore, vybavené sa dajú odškrtnúť.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Kontrola mapy', 'Kontrola mapy', 'manage_options', 'my-trains-kontrola', 'mytn_admin_kontrola' );
}, 12 );

/** Údaje kontroly: { verzia, datum, stanic, druhy: [názov], miesta: [[druh, stanica, šírka, dĺžka, popis], …] }. */
function mytn_kontrola_data() {
	$f = MYTN_DIR . 'assets/kontrola.json';
	$d = is_readable( $f ) ? json_decode( (string) file_get_contents( $f ), true ) : null; // phpcs:ignore WordPress.WP.AlternativeFunctions
	return is_array( $d ) && isset( $d['druhy'], $d['miesta'] ) ? $d : array( 'druhy' => array(), 'miesta' => array(), 'datum' => '', 'stanic' => 0, 'verzia' => '' );
}

add_action( 'admin_post_mytn_kontrola', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_kontrola' );
	$ok  = (array) get_option( 'mytn_kontrola_ok', array() );
	$vid = array_filter( array_map( 'sanitize_text_field', (array) wp_unslash( $_POST['videne'] ?? array() ) ), fn( $k ) => preg_match( '/^[\d.\-]+,[\d.\-]+$/', $k ) );
	$hot = array_map( 'sanitize_text_field', (array) wp_unslash( $_POST['hotove'] ?? array() ) );
	$ok  = array_values( array_unique( array_merge( array_diff( $ok, $vid ), array_intersect( $vid, $hot ) ) ) );
	update_option( 'mytn_kontrola_ok', array_slice( $ok, -5000 ), false );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-kontrola&stav=ok&druh=' . (int) ( $_POST['druh'] ?? -1 ) . '&strana=' . max( 1, (int) ( $_POST['strana'] ?? 1 ) ) ) );
	exit;
} );

function mytn_admin_kontrola() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	// phpcs:disable WordPress.Security.NonceVerification
	$d     = mytn_kontrola_data();
	$ok    = array_flip( (array) get_option( 'mytn_kontrola_ok', array() ) );
	$druh  = isset( $_GET['druh'] ) ? (int) $_GET['druh'] : -1;
	$na    = 100;
	$poc   = array();
	$L     = array();
	foreach ( $d['miesta'] as $m ) {
		$k = $m[2] . ',' . $m[3];
		if ( ! isset( $ok[ $k ] ) ) {
			$poc[ $m[0] ] = ( $poc[ $m[0] ] ?? 0 ) + 1;
		}
		if ( $druh < 0 || $druh === (int) $m[0] ) {
			$L[] = array( $m, $k, isset( $ok[ $k ] ) );
		}
	}
	usort( $L, fn( $a, $b ) => $a[2] <=> $b[2] );
	$stran = max( 1, (int) ceil( count( $L ) / $na ) );
	$str   = max( 1, min( $stran, (int) ( $_GET['strana'] ?? 1 ) ) );
	$url   = admin_url( 'admin.php?page=my-trains-kontrola' );
	?>
	<div class="wrap">
		<h1>My Trains: kontrola mapy</h1>
		<p>Miesta, kde objekt stojí na koľaji, na ceste, v budove alebo cez iný objekt. Skontrolované okolie staníc: <?php echo (int) $d['stanic']; ?>, verzia <?php echo esc_html( $d['verzia'] ); ?>, <?php echo esc_html( $d['datum'] ); ?>. Odkaz otvorí miesto v Map editore. Čo je vybavené alebo má tak zostať, odškrtni a ulož.</p>
		<?php if ( isset( $_GET['stav'] ) ) : ?>
			<div class="notice notice-success"><p>Uložené.</p></div>
		<?php endif; ?>
		<p><a class="button<?php echo $druh < 0 ? ' button-primary' : ''; ?>" href="<?php echo esc_url( $url ); ?>">Všetko (<?php echo (int) array_sum( $poc ); ?>)</a>
		<?php foreach ( $d['druhy'] as $i => $n ) : ?>
			<a class="button<?php echo $druh === $i ? ' button-primary' : ''; ?>" href="<?php echo esc_url( $url . '&druh=' . $i ); ?>"><?php echo esc_html( $n ); ?> (<?php echo (int) ( $poc[ $i ] ?? 0 ); ?>)</a>
		<?php endforeach; ?></p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_kontrola"><input type="hidden" name="druh" value="<?php echo (int) $druh; ?>"><input type="hidden" name="strana" value="<?php echo (int) $str; ?>"><?php wp_nonce_field( 'mytn_kontrola' ); ?>
			<table class="widefat striped" style="max-width:900px"><thead><tr><th>Vybavené</th><th>Stanica</th><th>Čo je zle</th><th>Podrobnosti</th><th>Miesto</th></tr></thead><tbody>
			<?php foreach ( array_slice( $L, ( $str - 1 ) * $na, $na ) as $q ) : ?>
				<?php list( $m, $k, $h ) = $q; ?>
				<tr><td><input type="hidden" name="videne[]" value="<?php echo esc_attr( $k ); ?>"><input type="checkbox" name="hotove[]" value="<?php echo esc_attr( $k ); ?>" aria-label="Vybavené"<?php checked( $h ); ?>></td><td><?php echo esc_html( $m[1] ); ?></td><td><?php echo esc_html( $d['druhy'][ $m[0] ] ?? '' ); ?></td><td><?php echo esc_html( $m[4] ); ?></td><td><a href="<?php echo esc_url( mytn_editor_url() . '#' . $k . ',45,0.40,0.80' ); ?>" target="_blank" rel="noopener">Otvoriť v Map editore</a></td></tr>
			<?php endforeach; ?>
			<?php if ( ! $L ) : ?>
				<tr><td colspan="5">Nič sa nenašlo.</td></tr>
			<?php endif; ?>
			</tbody></table>
			<p><button class="button button-primary">Uložiť</button>
			<?php for ( $i = 1; $stran > 1 && $i <= $stran; $i++ ) : ?>
				<a class="button<?php echo $i === $str ? ' button-primary' : ''; ?>" href="<?php echo esc_url( $url . '&druh=' . $druh . '&strana=' . $i ); ?>"><?php echo (int) $i; ?></a>
			<?php endfor; ?></p>
		</form>
	</div>
	<?php
	// phpcs:enable
}
