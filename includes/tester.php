<?php
/**
 * My Trains: dva skúšobné účty na skúšanie hry po vydaní a ich prihlásenie kľúčom.
 * Účty zakladá správca v My Trains, Prehľad. Sú to obyčajní hráči, v pretekoch, výhrach a rebríčkoch sa nerátajú (mytn_testeri v includes/online.php).
 * Kľúč vidí správca raz, server si uloží len jeho odtlačok (možnosť mytn_tester_kluc). Bez neho prihlasovacia adresa neexistuje.
 * Kľúč prihlási len účet z mytn_testeri(), ktorý je stále obyčajným odberateľom.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_TESTER_ZLE = 10; // toľko zlých pokusov za hodinu z jednej adresy, potom sa kľúč ani neporovnáva
const MYTN_TESTER_OK  = 40; // toľko prihlásení za hodinu spolu
const MYTN_TESTER_XP  = 30000;
const MYTN_TESTER_EUR = 1000000;

/** Skúšobný účet 1 alebo 2, ktorý sa smie prihlásiť kľúčom, inak null. Účet s inou rolou alebo s akýmkoľvek právom redakcie sa neprihlási. */
function mytn_tester_ucet( $n ) {
	$t = mytn_testeri();
	$u = isset( $t[ $n - 1 ] ) ? get_userdata( $t[ $n - 1 ] ) : false;
	if ( ! $u || array( 'subscriber' ) !== array_values( (array) $u->roles ) || user_can( $u, 'edit_posts' ) || user_can( $u, 'manage_options' ) || user_can( $u, 'list_users' ) ) {
		return null;
	}
	if ( function_exists( 'my_users_get_profile' ) ) {
		$p = my_users_get_profile( $u->ID );
		if ( ! $p || 'active' !== $p['status'] ) {
			return null;
		}
	}
	return $u;
}

/** Odtlačok platného kľúča alebo prázdny text. */
function mytn_tester_odtlacok() {
	$k = get_option( 'mytn_tester_kluc' );
	return is_array( $k ) && preg_match( '/^[a-f0-9]{64}$/', (string) ( $k['h'] ?? '' ) ) ? $k['h'] : '';
}

/** Zapíše použitie: kedy, ktorý účet, ako dopadlo a skrátený odtlačok adresy. Kľúč sa nezapisuje nikdy. */
function mytn_tester_zapis( $n, $ako, $kde ) {
	$z = get_option( 'mytn_tester_zaznam' );
	$z = is_array( $z ) ? $z : array();
	array_unshift( $z, array( time(), $n, $ako, substr( $kde, 0, 8 ) ) );
	update_option( 'mytn_tester_zaznam', array_slice( $z, 0, 40 ), false );
}

/** Pripočíta pokus; vráti true, keď je za poslednú hodinu cez hranicu. $pridaj = 0 len overí. */
function mytn_tester_vela( $co, $naj, $pridaj ) {
	$k = 'mytn_tester_' . $co . '_' . gmdate( 'ymdH' );
	$n = (int) get_transient( $k );
	if ( $pridaj ) {
		set_transient( $k, $n + 1, HOUR_IN_SECONDS );
	}
	return $n >= $naj;
}

/** Overí kľúč a vráti účet, ktorý sa má prihlásiť, alebo chybu. $kde = odtlačok adresy, z ktorej požiadavka prišla. */
function mytn_tester_over( $kluc, $n, $kde ) {
	$h = mytn_tester_odtlacok();
	if ( ! $h ) {
		return new WP_Error( 'rest_no_route', 'Adresa neexistuje.', array( 'status' => 404 ) );
	}
	$ip = 'zle_' . substr( $kde, 0, 16 );
	if ( mytn_tester_vela( $ip, MYTN_TESTER_ZLE, 0 ) ) {
		return new WP_Error( 'tester', 'Priveľa pokusov, skús to o hodinu.', array( 'status' => 429 ) );
	}
	if ( ! is_string( $kluc ) || ! hash_equals( $h, hash( 'sha256', $kluc ) ) ) {
		mytn_tester_vela( $ip, MYTN_TESTER_ZLE, 1 );
		mytn_tester_zapis( 0, 'zlý kľúč', $kde );
		return new WP_Error( 'tester', 'Prihlásenie sa nepodarilo.', array( 'status' => 403 ) );
	}
	$u = in_array( $n, array( 1, 2 ), true ) ? mytn_tester_ucet( $n ) : null;
	if ( ! $u ) {
		mytn_tester_zapis( 0, 'účet sa nesmie prihlásiť', $kde );
		return new WP_Error( 'tester', 'Taký skúšobný účet nie je alebo sa kľúčom nesmie prihlásiť.', array( 'status' => 403 ) );
	}
	if ( mytn_tester_vela( 'ok', MYTN_TESTER_OK, 1 ) ) {
		return new WP_Error( 'tester', 'Priveľa prihlásení, skús to o hodinu.', array( 'status' => 429 ) );
	}
	mytn_tester_zapis( $n, 'prihlásený', $kde );
	return $u;
}

/** POST /my-trains/v1/tester, telo {"ucet":1}, kľúč v hlavičke X-Mytn-Tester. */
function mytn_tester_rest( WP_REST_Request $q ) {
	nocache_headers();
	if ( ! is_ssl() ) {
		return new WP_Error( 'tester', 'Len cez https.', array( 'status' => 403 ) );
	}
	$in = json_decode( $q->get_body(), true );
	$u  = mytn_tester_over( (string) $q->get_header( 'x_mytn_tester' ), is_array( $in ) ? ( $in['ucet'] ?? 0 ) : 0, hash( 'sha256', ( $_SERVER['REMOTE_ADDR'] ?? '' ) . wp_salt( 'auth' ) ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	if ( is_wp_error( $u ) ) {
		return $u;
	}
	$den = function () {
		return DAY_IN_SECONDS;
	};
	add_filter( 'auth_cookie_expiration', $den, 99 );
	wp_set_auth_cookie( $u->ID, false, true );
	remove_filter( 'auth_cookie_expiration', $den, 99 );
	do_action( 'wp_login', $u->user_login, $u );
	return array( 'ok' => true, 'meno' => $u->display_name );
}
add_action( 'rest_api_init', function () {
	if ( mytn_tester_odtlacok() ) {
		register_rest_route( 'my-trains/v1', '/tester', array( 'methods' => 'POST', 'callback' => 'mytn_tester_rest', 'permission_callback' => '__return_true', 'show_in_index' => false ) ); // o prístupe rozhoduje kľúč
	}
} );

// ---------------------------------------------------------------- účty

/** Založí chýbajúce skúšobné účty. Existujúci cudzí účet nikdy neprevezme, meno aj e-mail majú náhodný koniec. Vráti chybu alebo null. */
function mytn_tester_vytvor() {
	$t = mytn_testeri();
	for ( $n = 1; $n <= 2; $n++ ) {
		if ( isset( $t[ $n - 1 ] ) && get_userdata( $t[ $n - 1 ] ) ) {
			continue;
		}
		$k = strtolower( wp_generate_password( 10, false ) );
		$m = 'Tester ' . $n . ' (skúška)';
		$u = wp_insert_user( array( 'user_login' => 'mytn-tester-' . $n . '-' . $k, 'user_email' => 'tester' . $n . '-' . $k . '@example.invalid', 'user_pass' => wp_generate_password( 64, true, true ), 'display_name' => $m, 'nickname' => $m, 'role' => 'subscriber' ) );
		if ( is_wp_error( $u ) ) {
			return $u;
		}
		update_user_meta( $u, 'show_admin_bar_front', 'false' );
		if ( function_exists( 'my_users_ensure_profile' ) && function_exists( 'my_users_update_profile' ) ) {
			my_users_ensure_profile( $u, 'wp' );
			my_users_update_profile( $u, array( 'display_name' => $m, 'status' => 'active' ) );
		}
		$t[ $n - 1 ] = (int) $u;
		update_option( 'mytn_testeri', $t, true );
		mytn_tester_vynuluj( (int) $u );
	}
	delete_transient( 'mytn_rebricek' );
	delete_transient( 'mytn_najlepsi' );
	return null;
}

/** Vráti skúšobný účet do východiskového stavu: bez misie, trestov a zákazov, so všetkými oprávneniami. Iný účet nezmení. */
function mytn_tester_vynuluj( $uid ) {
	global $wpdb;
	$uid = (int) $uid;
	if ( ! in_array( $uid, mytn_testeri(), true ) ) {
		return false;
	}
	$p = $wpdb->prefix;
	$wpdb->update( $p . 'mytn_misie', array( 'stav' => 'zrusena', 'koniec' => (int) round( microtime( true ) * 1000 ) ), array( 'user_id' => $uid, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( $p . 'mytn_hraci', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( $p . 'mytn_pohyby', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( $p . 'mytn_pozicky', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( $p . 'mytn_zasahy_rv', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	foreach ( array_keys( (array) get_user_meta( $uid ) ) as $k ) { // tresty, zákazy, žiadosti, rozrobená zmena a návrat do jazdy
		if ( 0 === strpos( $k, 'mytn_' ) ) {
			delete_user_meta( $uid, $k );
		}
	}
	update_user_meta( $uid, 'mytn_tresty', wp_slash( wp_json_encode( array( 'o' => array_keys( MYTN_OPRAVNENIA ) ) ) ) );
	$wpdb->replace( $p . 'mytn_profil', array( 'user_id' => $uid, 'xp' => MYTN_TESTER_XP, 'peniaze' => MYTN_TESTER_EUR, 'druhy' => '{}' ), array( '%d', '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	return true;
}

/** Odhlási oba skúšobné účty všade. */
function mytn_tester_odhlas() {
	foreach ( mytn_testeri() as $u ) {
		WP_Session_Tokens::get_instance( $u )->destroy_all();
	}
}

/** Nový kľúč: vráti ho raz, uloží len odtlačok. Predošlý kľúč tým prestane platiť. */
function mytn_tester_novy_kluc() {
	$k = bin2hex( random_bytes( 32 ) );
	update_option( 'mytn_tester_kluc', array( 'h' => hash( 'sha256', $k ), 'od' => time() ), false );
	return $k;
}

// ---------------------------------------------------------------- administrácia

add_action( 'admin_post_mytn_tester', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_tester' );
	$co = sanitize_key( $_POST['co'] ?? '' );
	if ( 'vytvor' === $co ) {
		$e = mytn_tester_vytvor();
		if ( $e ) {
			wp_die( esc_html( 'Účty sa nepodarilo založiť: ' . $e->get_error_message() ) );
		}
	} elseif ( 'vynuluj' === $co ) {
		array_map( 'mytn_tester_vynuluj', mytn_testeri() );
	} elseif ( 'zrus' === $co ) {
		delete_option( 'mytn_tester_kluc' );
		mytn_tester_odhlas();
	} elseif ( 'kluc' === $co && count( mytn_testeri() ) === 2 ) { // kľúč ide len do tejto odpovede, nie do adresy ani do databázy
		mytn_tester_odhlas();
		nocache_headers();
		wp_die( '<h1>Kľúč testera</h1><p>Skopíruj ho teraz, znova sa už neukáže.</p><p><input type="text" readonly size="70" onfocus="this.select()" value="' . esc_attr( mytn_tester_novy_kluc() ) . '"></p><p>Nedávaj ho do chatu, poznámok ani gitu. Zrušíš ho v My Trains, Prehľad.</p><p><a href="' . esc_url( admin_url( 'admin.php?page=my-trains' ) ) . '">Späť na Prehľad</a></p>', 'Kľúč testera', array( 'response' => 200 ) );
	}
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains&ulozene=1' ) );
	exit;
} );

function mytn_tester_form() {
	$t  = mytn_testeri();
	$k  = get_option( 'mytn_tester_kluc' );
	$ma = (bool) mytn_tester_odtlacok();
	$tl = function ( $co, $text, $otazka = '' ) {
		echo '<form method="post" style="display:inline-block;margin:0 8px 8px 0" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"' . ( $otazka ? ' onsubmit="return confirm(\'' . esc_js( $otazka ) . '\')"' : '' ) . '><input type="hidden" name="action" value="mytn_tester"><input type="hidden" name="co" value="' . esc_attr( $co ) . '">';
		wp_nonce_field( 'mytn_tester' );
		echo '<button class="button">' . esc_html( $text ) . '</button></form>';
	};
	?>
	<div class="card" style="max-width:900px">
		<h2>Skúšobné účty</h2>
		<p>Dvaja obyčajní hráči, s ktorými sa hra skúša po vydaní. Nemajú práva správcu a nerátajú sa do pretekov, výhier ani rebríčkov.</p>
		<?php if ( $t ) : ?>
			<ul style="list-style:disc;margin-left:20px">
			<?php foreach ( $t as $i => $u ) : ?>
				<li><?php echo esc_html( mytn_meno( $u ) . ( mytn_tester_ucet( $i + 1 ) ? '' : ', kľúčom sa neprihlási: účet chýba, je zablokovaný alebo má iné práva' ) ); ?></li>
			<?php endforeach; ?>
			</ul>
		<?php endif; ?>
		<?php
		count( array_filter( array_map( 'get_userdata', $t ) ) ) < 2 && $tl( 'vytvor', 'Vytvoriť skúšobné účty' );
		$t && $tl( 'vynuluj', 'Vynulovať', 'Zrušiť skúšobným účtom misie, tresty a zákazy a vrátiť im XP a peniaze?' );
		?>
		<h3>Prihlásenie kľúčom</h3>
		<p><?php echo esc_html( $ma ? 'Zapnuté od ' . wp_date( 'j. n. Y G:i', (int) $k['od'] ) . '. Kľúč pustí len tieto dva účty.' : 'Vypnuté, kľúč nie je vytvorený.' ); ?></p>
		<?php
		count( $t ) === 2 && $tl( 'kluc', 'Nový kľúč testera', $ma ? 'Doterajší kľúč prestane platiť. Pokračovať?' : '' );
		$ma && $tl( 'zrus', 'Zrušiť kľúč', 'Zrušiť kľúč a odhlásiť oba skúšobné účty?' );
		$z = get_option( 'mytn_tester_zaznam' );
		if ( is_array( $z ) && $z ) :
			?>
			<details><summary>Posledné použitia kľúča</summary><ul>
			<?php foreach ( array_slice( $z, 0, 20 ) as $q ) : ?>
				<li><?php echo esc_html( wp_date( 'j. n. Y G:i:s', (int) $q[0] ) . ', ' . ( $q[1] ? 'Tester ' . (int) $q[1] . ', ' : '' ) . $q[2] . ', adresa ' . $q[3] ); ?></li>
			<?php endforeach; ?>
			</ul></details>
		<?php endif; ?>
	</div>
	<?php
}
