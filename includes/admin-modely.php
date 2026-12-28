<?php
/** My Trains: administrácia modelov (rušne, vozne) s 3D náhľadom a zostavovanie súprav. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Modely a súpravy', 'Modely a súpravy', 'manage_options', 'my-trains-modely', 'mytn_admin_modely' );
}, 10 );

/** Športoviská a stromy pridané v map editore (zverejnené aj rozpracované), pre prehľad areálov a objektov. */
function mytn_modely_pridane() {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_col( "SELECT koncept FROM {$wpdb->prefix}mytn_mapa" ) as $j ) { // phpcs:ignore WordPress.DB
		foreach ( (array) json_decode( $j, true ) as $u ) {
			if ( isset( $u['t'] ) && in_array( $u['t'], array( 'ihr', 'strom' ), true ) ) {
				$o[] = $u;
			}
		}
	}
	return array_slice( $o, 0, 3000 );
}

add_action( 'admin_enqueue_scripts', function () {
	if ( ! isset( $_GET['page'] ) || 'my-trains-modely' !== $_GET['page'] ) { // phpcs:ignore WordPress.Security.NonceVerification
		return;
	}
	wp_enqueue_script( 'mytn-modely', MYTN_URL . 'assets/modely.js', array(), MYTN_VERSION . '-' . (int) filemtime( MYTN_DIR . 'assets/modely.js' ), true );
	wp_add_inline_script( 'mytn-modely', 'window.MYTN_ADMIN = ' . wp_json_encode( array( 'supravy' => mytn_supravy(), 'modely' => (object) mytn_modely_verejne(), 'max' => MYTN_MAX_VOZNOV, 'okolia' => mytn_okolia(), 'pridane' => mytn_modely_pridane(), 'editor' => mytn_editor_url(), 'track' => wp_make_link_relative( MYTN_URL . 'assets/siet/' ), 'trackVer' => '?ver=' . (int) filemtime( MYTN_DIR . 'assets/siet/index.json' ) ), JSON_HEX_TAG | JSON_UNESCAPED_UNICODE ) . ';', 'before' );
	wp_enqueue_style( 'mytn-modely', MYTN_URL . 'assets/modely.css', array(), MYTN_VERSION );
} );

add_action( 'admin_post_mytn_supravy', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_supravy' );
	$stav = 'ok';
	if ( isset( $_POST['obnovit'] ) ) {
		delete_option( 'mytn_supravy' );
		$stav = 'zaklad';
	} else {
		$s = mytn_supravy_clean( json_decode( isset( $_POST['supravy'] ) ? (string) wp_unslash( $_POST['supravy'] ) : '', true ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- čistí mytn_supravy_clean
		if ( $s ) {
			update_option( 'mytn_supravy', $s, false );
		} else {
			$stav = 'chyba';
		}
	}
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-modely&stav=' . $stav . '#supravy' ) );
	exit;
} );

function mytn_admin_modely() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$stav = isset( $_GET['stav'] ) ? sanitize_key( $_GET['stav'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	$text = array( 'ok' => 'Súpravy sú uložené. V hre sa ukážu po obnovení stránky.', 'zaklad' => 'Súpravy sú späť na predvolených.', 'chyba' => 'Neuložené: aspoň jedna súprava musí mať názov.' );
	?>
	<div class="wrap" id="mytn-modely">
		<h1>My Trains: modely a súpravy</h1>
		<?php if ( isset( $text[ $stav ] ) ) : ?>
			<div class="notice notice-<?php echo 'chyba' === $stav ? 'error' : 'success'; ?>"><p><?php echo esc_html( $text[ $stav ] ); ?></p></div>
		<?php endif; ?>
		<div class="mm-kat" role="group" aria-label="Kategória modelov"><button type="button" data-kat="vlaky" aria-pressed="true">Rušne a vozne <span></span></button><b>Prostredie mapy:</b><button type="button" data-kat="budovy" aria-pressed="false">Budovy <span></span></button><button type="button" data-kat="arealy" aria-pressed="false">Areály a objekty <span></span></button><button type="button" data-kat="vozidla" aria-pressed="false">Vozidlá <span></span></button><button type="button" data-kat="tvory" aria-pressed="false">Živé tvory <span></span></button><button type="button" data-kat="trat" aria-pressed="false">Trať a okolie <span></span></button></div>
		<p class="description" data-k="katpopis">Rušne a vozne, ktorými sa jazdí, a pod nimi súpravy do menu hry.</p>
		<div class="mm-uloz">
			<div><input type="search" class="mm-hladaj" data-k="hladaj" placeholder="Hľadať model" aria-label="Hľadať model"><p data-k="nic" hidden>Nič sa nenašlo.</p><div class="mm-zoznam" data-k="zoznam"><p>Načítavam modely…</p></div></div>
			<div class="mm-nahlad">
				<canvas data-k="platno"></canvas>
				<div class="mm-lista"><button type="button" class="button" data-r="vonku">Zvonku</button> <button type="button" class="button" data-r="vnutri">Vnútri</button> <label>Miesto <input type="range" min="0" max="100" value="12" data-k="miesto"></label> <button type="button" class="button" data-k="stan" hidden>Stanovište 2</button></div>
				<p class="description">Ťahaním otáčaš, kolieskom približuješ.<span data-k="vnpopis"> Vnútri rušňa sedíš na stoličke rušňovodiča, vo vozni sa posúvaš posuvníkom.</span></p>
				<p data-k="stanica" hidden><label>Ukázať stanicu <input type="text" list="mm-stanice" value="Liptovská Teplá" data-k="stvyber"></label><datalist id="mm-stanice" data-k="stlist"></datalist></p>
				<h2 data-k="nazov"></h2>
				<p data-k="namape" hidden><a class="button" target="_blank" rel="noopener">Ukázať na mape</a></p>
				<table class="widefat striped"><tbody data-k="udaje"></tbody></table>
			</div>
		</div>
		<div data-k="cast">
		<h2 id="supravy">Súpravy</h2>
		<p>Vlaky, z ktorých sa vyberá v menu hry. Prvý vozeň je hneď za rušňom, poradie zmeníš šípkami. Najviac <?php echo (int) MYTN_MAX_VOZNOV; ?> vozňov.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" data-k="form">
			<input type="hidden" name="action" value="mytn_supravy"><?php wp_nonce_field( 'mytn_supravy' ); ?>
			<input type="hidden" name="supravy" data-k="supravy">
			<div data-k="editor"></div>
			<p><button type="button" class="button" data-k="nova">Pridať súpravu</button> <button class="button button-primary">Uložiť súpravy</button> <button class="button" name="obnovit" value="1" formnovalidate>Vrátiť predvolené</button></p>
		</form>
		</div>
	</div>
	<?php
}
