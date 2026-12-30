<?php
/** My Trains: stavby hráčov v administrácii. Ceny, výhody a vypínače, zoznam diep a zásahy správcu. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Stavby hráčov', 'Stavby hráčov', 'manage_options', 'my-trains-pozemky', 'mytn_admin_pozemky' );
} );

function mytn_poz_admin_spat( $co ) {
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-pozemky&ok=' . $co ) );
	exit;
}

/** číselné nastavenia: kľúč => názov, najmenej, najviac */
const MYTN_POZ_CISLA = array(
	'pozemok' => array( 'Cena malého pozemku (€)', 0, 100000000 ),
	'prijem'  => array( 'Denný príjem z kancelárie (€)', 0, 1000000 ),
	'hala'    => array( 'Hala zlacní opravy o (%)', 0, 100 ),
	'sklad'   => array( 'Sklad zlacní opravy ešte o (%)', 0, 100 ),
	'vykup'   => array( 'Pri predaji a zbúraní sa vráti (%)', 0, 100 ),
	'spolu'   => array( 'Najviac objektov na pozemku', 1, 60 ),
);

add_action( 'admin_post_mytn_poz_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_poz_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = mytn_poz_nast();
	foreach ( MYTN_POZ_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $n[ $k ] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	foreach ( array_keys( $n['c'] ) as $k ) {
		$n['c'][ $k ] = mytn_cele( wp_unslash( $_POST['c'][ $k ] ?? '' ), 0, 100000000, $n['c'][ $k ] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	}
	$n['stavat'] = empty( $_POST['stavat'] ) ? 0 : 1;
	$n['vidiet'] = empty( $_POST['vidiet'] ) ? 0 : 1;
	$ano         = array_map( 'sanitize_text_field', (array) wp_unslash( $_POST['miesta'] ?? array() ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	$n['bez']    = array_values( array_diff( array_unique( array_column( mytn_poz_miesta(), 'm' ) ), $ano ) );
	update_option( 'mytn_pozemky_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

add_action( 'admin_post_mytn_poz_zasah', function () {
	global $wpdb;
	$id = (int) ( $_POST['id'] ?? 0 );
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_poz_' . $id ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$t  = mytn_poz_tab();
	$r  = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE id = %d", $id ) ); // phpcs:ignore WordPress.DB
	$co = sanitize_key( $_POST['co'] ?? '' );
	if ( $r && 'nazov' === $co ) {
		$wpdb->update( $t, array( 'nazov' => mb_substr( sanitize_text_field( wp_unslash( $_POST['nazov'] ?? '' ) ), 0, 28 ) ), array( 'id' => $id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	} elseif ( $r && 'skry' === $co ) {
		$wpdb->update( $t, array( 'skry' => $r->skry ? 0 : 1 ), array( 'id' => $id ), array( '%d' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	} elseif ( $r && 'zbur' === $co ) {
		$i = (int) ( $_POST['obj'] ?? 0 );
		$O = array_values( array_filter( mytn_poz_objekty( $r ), fn( $o ) => $o['i'] !== $i ) );
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET data = %s, rev = rev + 1 WHERE id = %d AND rev = %d", wp_json_encode( $O ), $id, $r->rev ) ); // phpcs:ignore WordPress.DB
	} elseif ( $r && in_array( $co, array( 'vezmi', 'vezminah' ), true ) ) {
		$e = $r->plat + array_sum( array_column( mytn_poz_objekty( $r ), 'c' ) );
		if ( 1 === (int) $wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE id = %d AND rev = %d", $id, $r->rev ) ) && 'vezminah' === $co ) { // phpcs:ignore WordPress.DB
			mytn_na_ucet( (int) $r->user_id, (int) $e, 'depo', 'Náhrada za depo od správcu' );
		}
	}
	mytn_poz_admin_spat( 2 );
} );

add_action( 'admin_post_mytn_pod_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_pod_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1 );
	foreach ( MYTN_POD_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_podiely_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

/** Podiely v staniciach: vypínač, výpočet zisku, ceny a stropy. */
function mytn_admin_podiely() {
	$n = mytn_pod_nast();
	?>
		<h2>Podiely v staniciach</h2>
		<p>Štát vlastní v každej stanici vždy <?php echo 100 - MYTN_POD_HRACI; ?> %, hráči spolu najviac <?php echo (int) MYTN_POD_HRACI; ?> %. Hodnota stanice sa ráta z vlakov, ktoré v nej podľa grafikonu zastavia.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_pod_nast">
			<?php wp_nonce_field( 'mytn_pod_nast' ); ?>
			<p><label><input type="checkbox" name="zap" value="1" <?php checked( $n['zap'] ); ?>> Hráči môžu kupovať podiely. Po vypnutí im kúpené ostanú a zarábajú ďalej.</label></p>
			<table class="form-table">
				<?php
				foreach ( MYTN_POD_CISLA as $k => $q ) :
					if ( in_array( $k, array( 'misie', 'novy', 'novymax' ), true ) && ! mytn_pod_misijne() ) {
						continue; // stanica s misiami ešte nie je na trati
					}
					?>
				<tr><th><label for="s_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="s_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Uložiť podiely' ); ?>
		</form>
	<?php
}

function mytn_admin_pozemky() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$n = mytn_poz_nast();
	$M = mytn_poz_miesta();
	$D = mytn_poz_druhy();
	$R = (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_poz_tab() . ' ORDER BY id' ); // phpcs:ignore WordPress.DB
	?>
	<div class="wrap">
		<h1>Stavby hráčov</h1>
		<?php if ( isset( $_GET['ok'] ) ) : // phpcs:ignore WordPress.Security.NonceVerification ?>
			<div class="notice notice-success"><p>Uložené.</p></div>
		<?php endif; ?>
		<h2>Kúpené depá (<?php echo count( $R ); ?> z <?php echo count( $M ); ?> pozemkov)</h2>
		<?php if ( ! $R ) : ?>
			<p>Zatiaľ si nikto depo nekúpil.</p>
		<?php else : ?>
		<table class="widefat striped">
			<thead><tr><th>Pozemok</th><th>Majiteľ</th><th>Názov</th><th>Objekty</th><th>Zaplatené</th><th>Zásah</th></tr></thead>
			<tbody>
			<?php
			foreach ( $R as $r ) :
				$O = mytn_poz_objekty( $r );
				$u = get_userdata( (int) $r->user_id );
				?>
				<tr>
					<td><?php echo esc_html( $M[ $r->poz ]['n'] ?? $r->poz ); ?><?php echo $r->skry ? '<br><strong>Skryté</strong>' : ''; ?></td>
					<td><?php echo esc_html( $u ? $u->display_name : 'Hráč ' . $r->user_id ); ?></td>
					<td colspan="4">
						<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
							<input type="hidden" name="action" value="mytn_poz_zasah"><input type="hidden" name="id" value="<?php echo (int) $r->id; ?>">
							<?php wp_nonce_field( 'mytn_poz_' . $r->id ); ?>
							<input type="text" name="nazov" maxlength="28" value="<?php echo esc_attr( $r->nazov ); ?>" aria-label="Názov depa"><button class="button" name="co" value="nazov">Premenovať</button>
							<?php if ( $O ) : ?>
							<select name="obj" aria-label="Objekt"><?php foreach ( $O as $o ) : ?><option value="<?php echo (int) $o['i']; ?>"><?php echo esc_html( $D[ $o['t'] ]['n'] ?? $o['t'] ); ?></option><?php endforeach; ?></select><button class="button" name="co" value="zbur" onclick="return confirm('Zbúrať vybraný objekt bez náhrady?')">Zbúrať objekt</button>
							<?php endif; ?>
							<span><?php echo esc_html( number_format( $r->plat + array_sum( array_column( $O, 'c' ) ), 0, ',', ' ' ) ); ?> €</span>
							<button class="button" name="co" value="skry"><?php echo $r->skry ? 'Znova ukázať' : 'Skryť v hre'; ?></button>
							<button class="button" name="co" value="vezminah" onclick="return confirm('Zobrať pozemok a vrátiť hráčovi všetky peniaze?')">Zobrať a vrátiť peniaze</button>
							<button class="button button-link-delete" name="co" value="vezmi" onclick="return confirm('Zobrať pozemok bez náhrady?')">Zobrať bez náhrady</button>
						</form>
					</td>
				</tr>
			<?php endforeach; ?>
			</tbody>
		</table>
		<?php endif; ?>
		<h2>Ceny a výhody</h2>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_poz_nast">
			<?php wp_nonce_field( 'mytn_poz_nast' ); ?>
			<p><label><input type="checkbox" name="stavat" value="1" <?php checked( $n['stavat'] ); ?>> Hráči môžu kupovať pozemky a stavať. Po vypnutí ostane všetko postavené.</label></p>
			<p><label><input type="checkbox" name="vidiet" value="1" <?php checked( $n['vidiet'] ); ?>> Depá je v hre vidieť.</label></p>
			<table class="form-table">
				<tr><th>Miesta v ponuke</th><td><?php foreach ( array_unique( array_column( $M, 'm' ) ) as $m ) : ?><label style="margin-right:16px"><input type="checkbox" name="miesta[]" value="<?php echo esc_attr( $m ); ?>" <?php checked( ! in_array( $m, $n['bez'], true ) ); ?>> <?php echo esc_html( $m ); ?></label><?php endforeach; ?></td></tr>
				<?php foreach ( MYTN_POZ_CISLA as $k => $q ) : ?>
				<tr><th><label for="p_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="p_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
				<?php foreach ( $D as $k => $d ) : ?>
				<tr><th><label for="c_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $d['n'] ); ?> (€)</label></th><td><input type="number" id="c_<?php echo esc_attr( $k ); ?>" name="c[<?php echo esc_attr( $k ); ?>]" min="0" value="<?php echo (int) $n['c'][ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<p>Nové ceny platia pre ďalšie nákupy. Pri zbúraní sa vracia podiel z ceny, ktorú hráč naozaj zaplatil.</p>
			<?php submit_button( 'Uložiť' ); ?>
		</form>
		<?php mytn_admin_podiely(); ?>
	</div>
	<?php
}
