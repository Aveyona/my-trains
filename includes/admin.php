<?php
/** My Trains: administrácia (pri My Rooms): prehľad a plán vývoja. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_menu_page( 'My Trains', 'My Trains', 'manage_options', 'my-trains', 'mytn_admin_page', 'dashicons-car', '26.45' );
	add_submenu_page( 'my-trains', 'My Trains: Prehľad', 'Prehľad', 'manage_options', 'my-trains', 'mytn_admin_page' );
	$h = add_submenu_page( 'my-trains', 'My Trains: Map editor', 'Map editor', 'manage_options', 'my-trains-editor', '__return_null' );
	add_action( 'load-' . $h, function () { // editor je samostatná stránka mimo administrácie
		wp_redirect( mytn_editor_url( isset( $_GET['stanica'] ) ? sanitize_text_field( wp_unslash( $_GET['stanica'] ) ) : '' ) ); // phpcs:ignore WordPress.Security.SafeRedirect, WordPress.Security.NonceVerification
		exit;
	} );
	add_submenu_page( 'my-trains', 'My Trains: Plán vývoja', 'Plán vývoja', 'manage_options', 'my-trains-plan', 'mytn_admin_plan' );
} );

function mytn_admin_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$ok = (string) get_option( 'mytn_subdomain_ok' );
	?>
	<div class="wrap">
		<h1>My Trains <small style="font-size:13px;color:#646970">v<?php echo esc_html( MYTN_VERSION ); ?></small></h1>
		<div class="card" style="max-width:900px">
			<h2>Hra</h2>
			<p>3D simulátor rušňovodiča. Železničná sieť celej SR podľa OpenStreetMap, začať sa dá z ktorejkoľvek stanice, predvolená je Liptovská Teplá. Krajina vzniká počas jazdy podľa mapy. Hrať môže každý, aj neprihlásený.</p>
			<p><b>Adresa:</b> <a href="<?php echo esc_url( mytn_url() ); ?>" target="_blank" rel="noopener"><?php echo esc_html( mytn_url() ); ?></a></p>
			<?php if ( ! $ok ) : ?>
				<p>Subdoména <code><?php echo esc_html( mytn_hosts()[0] ); ?></code> zatiaľ nie je nastavená. Pridaj ju na hostingu na ten istý WordPress (ako myrooms.hedlajner.sk). Po prvom otvorení cez https sa hra na ňu prepne sama.</p>
			<?php endif; ?>
		</div>
		<div class="card" style="max-width:900px">
			<h2>Sieť</h2>
			<p>Koľaje a stanice sú v priečinku <code>assets/siet</code> (štvorce 8 km, hra načíta len okolie vlaku). Nové sa stiahnu príkazom <code>sh tools/stiahni-osm.sh priečinok</code> a prerobia príkazom <code>python3 -I tools/trat.py priečinok assets/siet</code>.</p>
			<p>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">prispievatelia OpenStreetMap</a>, licencia ODbL. Polia: © ESA WorldCover 2021, upravené údaje Copernicus Sentinel, licencia CC BY 4.0. Druhy stromov v lesoch: © SAŽP, Atlas krajiny SR, upravené, licencia CC BY 4.0. Výšky budov a stromy, zdroj produktov LLS: ÚGKK SR, upravené. Farby striech: Ortofotomozaika SR, © GKÚ Bratislava, NLC, upravené, licencia CC BY 4.0. Uvedenie zdroja v hre musí ostať.</p>
		</div>
		<?php function_exists( 'mytn_tabulky_form' ) && mytn_tabulky_form(); ?>
		<?php mytn_uvitanie_form(); ?>
		<?php mytn_riadenie_form(); ?>
		<?php mytn_dlha_form(); ?>
		<?php mytn_zmena_form(); ?>
		<?php mytn_vycvik_form(); ?>
		<?php mytn_sutaz_form(); ?>
		<?php function_exists( 'mytn_tester_form' ) && mytn_tester_form(); ?>
		<?php mytn_mimoriadnosti_form(); ?>
		<p><a class="button button-primary" href="<?php echo esc_url( mytn_editor_url() ); ?>" target="_blank" rel="noopener">Map editor</a> <a class="button" href="<?php echo esc_url( admin_url( 'admin.php?page=my-trains-modely' ) ); ?>">Modely a súpravy</a> <a class="button" href="<?php echo esc_url( admin_url( 'admin.php?page=my-trains-stanice' ) ); ?>">Okolie staníc</a> <a class="button" href="<?php echo esc_url( admin_url( 'admin.php?page=my-trains-plan' ) ); ?>">Plán vývoja a denník zmien</a></p>
	</div>
	<?php
}

function mytn_admin_plan() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$labels = array( 'done' => array( 'Hotové', '#008a20' ), 'now' => array( 'Práve sa robí', '#996800' ), 'next' => array( 'Čaká', '#646970' ) );
	?>
	<div class="wrap">
		<h1>My Trains: plán vývoja <small style="font-size:13px;color:#646970">v<?php echo esc_html( MYTN_VERSION ); ?></small></h1>
		<?php foreach ( mytn_roadmap() as $st ) : ?>
			<?php $l = $labels[ $st['status'] ]; ?>
			<div class="card" style="max-width:860px;margin:0 0 14px">
				<h2><?php echo esc_html( $st['n'] . '. etapa: ' . $st['title'] ); ?> <span style="font-size:12px;color:<?php echo esc_attr( $l[1] ); ?>"><?php echo esc_html( $l[0] . ', ' . count( array_filter( array_column( $st['items'], 1 ) ) ) . ' z ' . count( $st['items'] ) ); ?></span></h2>
				<p><?php echo esc_html( $st['goal'] ); ?></p>
				<ul>
				<?php foreach ( $st['items'] as $it ) : ?>
					<li><span class="dashicons <?php echo $it[1] ? 'dashicons-yes-alt' : 'dashicons-marker'; ?>" style="color:<?php echo $it[1] ? '#008a20' : '#a7aaad'; ?>"></span> <?php echo esc_html( $it[0] ); ?></li>
				<?php endforeach; ?>
				</ul>
			</div>
		<?php endforeach; ?>
		<h2>Denník zmien</h2>
		<table class="widefat striped" style="max-width:860px"><thead><tr><th style="width:80px">Verzia</th><th style="width:110px">Dátum</th><th>Zmena</th></tr></thead><tbody>
		<?php foreach ( mytn_changelog() as $c ) : ?>
			<tr><td><?php echo esc_html( $c[0] ); ?></td><td><?php echo esc_html( $c[1] ); ?></td><td><?php echo esc_html( $c[2] ); ?></td></tr>
		<?php endforeach; ?>
		</tbody></table>
	</div>
	<?php
}
