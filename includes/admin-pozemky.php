<?php
/** My Trains: stavby hráčov v administrácii. Ceny, výhody a vypínače diep, podielov v staniciach a síl. Zoznam a zásahy správcu sú v admin-vlastnictvo.php. */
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
	'hala'    => array( 'Hala zlacní opravy o (%)', 0, 100 ),
	'sklad'   => array( 'Sklad zlacní opravy ešte o (%)', 0, 100 ),
	'vykup'   => array( 'Pri predaji a zbúraní sa vráti (%)', 0, 100 ),
	'stavieb' => array( 'Najviac stavieb na malom pozemku, na strednom o polovicu viac, na veľkom dvakrát toľko', 1, 80 ),
	'pct'     => array( 'Ceny nových pozemkov pri trati (% základnej ceny)', 1, 1000 ),
);

/** Miesta, kde sa pozemky predávajú. */
function mytn_poz_mesta() {
	return array_values( array_unique( array_column( array_filter( mytn_poz_miesta(), fn( $m ) => empty( $m['star'] ) && empty( $m['nv'] ) ), 'm' ) ) );
}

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
	foreach ( array_keys( $n['ceny'] ) as $k ) {
		$n['ceny'][ $k ] = mytn_cele( wp_unslash( $_POST['ceny'][ md5( $k ) ] ?? '' ), 0, 100000000, $n['ceny'][ $k ] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	}
	$n['stavat'] = empty( $_POST['stavat'] ) ? 0 : 1;
	$n['vidiet'] = empty( $_POST['vidiet'] ) ? 0 : 1;
	$ano         = array_map( 'sanitize_text_field', (array) wp_unslash( $_POST['miesta'] ?? array() ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	$n['bez']    = array_values( array_diff( mytn_poz_mesta(), $ano ) );
	update_option( 'mytn_pozemky_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

add_action( 'admin_post_mytn_poz_text', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_poz_text' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$ok = mytn_poz_zmaz_text( absint( $_POST['id'] ?? 0 ), absint( $_POST['i'] ?? 0 ), (string) base64_decode( sanitize_text_field( wp_unslash( $_POST['b'] ?? '' ) ) ), get_current_user_id() ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions -- presný text, aby sa nezmazal medzitým zmenený
	mytn_poz_admin_spat( $ok ? 1 : 2 );
} );

/** Texty hráčov na billboardoch s tlačidlom Zmazať. */
function mytn_admin_billboardy() {
	$T = mytn_poz_texty();
	?>
		<h2>Texty na billboardoch</h2>
		<?php if ( ! $T ) : ?>
			<p>Žiadny hráč zatiaľ nenapísal vlastný text.</p>
		<?php else : ?>
			<table class="widefat striped"><thead><tr><th>Text</th><th>Hráč</th><th>Pozemok</th><th></th></tr></thead><tbody>
			<?php foreach ( $T as $q ) : ?>
				<tr><td><b><?php echo esc_html( $q['b'] ); ?></b></td><td><?php echo esc_html( mytn_meno( $q['uid'] ) ); ?></td><td><?php echo esc_html( mytn_poz_miesta()[ $q['poz'] ]['n'] ?? $q['poz'] ); ?></td><td><form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>"><input type="hidden" name="action" value="mytn_poz_text"><input type="hidden" name="id" value="<?php echo (int) $q['id']; ?>"><input type="hidden" name="i" value="<?php echo (int) $q['i']; ?>"><input type="hidden" name="b" value="<?php echo esc_attr( base64_encode( $q['b'] ) ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions ?>"><?php wp_nonce_field( 'mytn_poz_text' ); ?><button class="button">Zmazať text</button></form></td></tr>
			<?php endforeach; ?>
			</tbody></table>
			<p>Billboard hráčovi ostane, len bude prázdny. Hráč dostane v hre správu.</p>
		<?php endif; ?>
	<?php
}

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

add_action( 'admin_post_mytn_syp_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_syp_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1 );
	foreach ( MYTN_SYP_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_sypky_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

/** Sýpky: vypínač, cena, zárobok a zásoba. */
function mytn_admin_sypky() {
	$n = mytn_syp_nast();
	?>
		<h2>Sýpky</h2>
		<p>Hráč si kúpi obilné silo a dostane peniaze za každý vlak hráča, ktorý z neho dovezie obilie do cieľa. To isté silo si môže kúpiť viac hráčov, každý za plnú cenu a s vlastným zárobkom. V ponuke je <?php echo count( mytn_syp_miesta()['s'] ); ?> skutočných síl.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_syp_nast">
			<?php wp_nonce_field( 'mytn_syp_nast' ); ?>
			<p><label><input type="checkbox" name="zap" value="1" <?php checked( $n['zap'] ); ?>> Hráči môžu kupovať silá. Po vypnutí im kúpené ostanú a zarábajú ďalej.</label></p>
			<table class="form-table">
				<?php foreach ( MYTN_SYP_CISLA as $k => $q ) : ?>
				<tr><th><label for="y_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="y_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Uložiť sýpky' ); ?>
		</form>
	<?php
}

function mytn_admin_pozemky() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$n = mytn_poz_nast();
	$M = mytn_poz_miesta();
	$D = mytn_poz_druhy();
	?>
	<div class="wrap">
		<h1>Stavby hráčov</h1>
		<?php if ( isset( $_GET['ok'] ) ) : // phpcs:ignore WordPress.Security.NonceVerification ?>
			<div class="notice notice-success"><p><?php echo 2 === absint( $_GET['ok'] ) ? 'Billboard sa medzitým zmenil, nič sa nestalo.' : 'Uložené.'; // phpcs:ignore WordPress.Security.NonceVerification ?></p></div>
		<?php endif; ?>
		<p>Kto čo vlastní, prevod, odobratie a zbúranie nájdeš na stránke <a href="<?php echo esc_url( admin_url( 'admin.php?page=my-trains-vlastnictvo' ) ); ?>">Vlastníctvo</a>. Tu sa nastavujú len ceny, výhody a vypínače.</p>
		<h2>Ceny a výhody</h2>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_poz_nast">
			<?php wp_nonce_field( 'mytn_poz_nast' ); ?>
			<p><label><input type="checkbox" name="stavat" value="1" <?php checked( $n['stavat'] ); ?>> Hráči môžu kupovať pozemky a stavať. Po vypnutí ostane všetko postavené.</label></p>
			<p><label><input type="checkbox" name="vidiet" value="1" <?php checked( $n['vidiet'] ); ?>> Depá je v hre vidieť.</label></p>
			<table class="form-table">
				<tr><th>Miesta v ponuke</th><td><?php foreach ( mytn_poz_mesta() as $m ) : ?><label style="margin-right:16px"><input type="checkbox" name="miesta[]" value="<?php echo esc_attr( $m ); ?>" <?php checked( ! in_array( $m, $n['bez'], true ) ); ?>> <?php echo esc_html( $m ); ?></label><?php endforeach; ?></td></tr>
				<?php foreach ( mytn_poz_mesta() as $m ) : ?>
				<tr><th><label for="m_<?php echo esc_attr( md5( $m ) ); ?>">Pozemok, <?php echo esc_html( $m ); ?> (€)</label></th><td><input type="number" id="m_<?php echo esc_attr( md5( $m ) ); ?>" name="ceny[<?php echo esc_attr( md5( $m ) ); ?>]" min="0" max="100000000" value="<?php echo (int) $n['ceny'][ $m ]; ?>"></td></tr>
				<?php endforeach; ?>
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
		<?php mytn_admin_billboardy(); ?>
		<?php mytn_admin_podiely(); ?>
		<?php mytn_admin_sypky(); ?>
		<?php mytn_admin_farmy(); ?>
		<?php mytn_admin_bane(); ?>
		<?php mytn_admin_priemysel(); ?>
		<?php mytn_admin_kupele(); ?>
		<?php mytn_admin_letiska(); ?>
		<?php mytn_admin_kupaliska(); ?>
		<?php mytn_admin_rdepa(); ?>
		<?php mytn_admin_psych(); ?>
		<?php mytn_admin_urad(); ?>
		<?php mytn_admin_zivy(); ?>
	</div>
	<?php
}
