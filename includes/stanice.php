<?php
/**
 * My Trains: podrobné okolie staníc v databáze (tabuľka mytn_stanice). Zvyšok krajiny si hra generuje podľa mapy počas jazdy.
 * Predlohy sú v data/stanice/*.json; nová verzia doplnku ich načíta, kým okolie nikto neupravil vo WordPresse.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_DB_VERSION = '1';

function mytn_table() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_stanice';
}

/** Stojí v stanici podľa cestovného poriadku aspoň jeden vlak s cestujúcimi? true = nestojí. Zoznam vyrába tools/bez-osobnej.mjs, hra ho číta v src/bez-osobnej.js. */
function mytn_bez_osobnej( $st ) {
	static $z = null;
	if ( null === $z ) {
		$f = MYTN_DIR . 'assets/bez-osobnej.json';
		$j = is_readable( $f ) ? json_decode( (string) file_get_contents( $f ), true ) : null; // phpcs:ignore WordPress.WP.AlternativeFunctions
		$z = is_array( $j ) ? array_flip( array_filter( $j, 'is_string' ) ) : array();
	}
	return isset( $z[ (string) $st ] );
}

/** Vytvorí a doplní všetky tabuľky hry. */
function mytn_db_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_table();
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE $t (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  nazov varchar(120) NOT NULL,
  data longtext NOT NULL,
  upravene tinyint(1) NOT NULL DEFAULT 0,
  zmena datetime NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY nazov (nazov)
) $c;" );
	mytn_online_install();
	mytn_misie_install();
	mytn_grafikon_install();
	mytn_havarie_install();
	mytn_nicenie_install();
	mytn_av_install();
	mytn_vozne_install();
	mytn_garaz_install();
	mytn_znacky_install();
	mytn_pozemky_install();
	mytn_podiely_install();
	mytn_sypky_install();
	mytn_farmy_install();
	mytn_bane_install();
	mytn_priemysel_install();
	mytn_kupele_install();
	mytn_letiska_install();
	mytn_kupaliska_install();
	mytn_rdepa_install();
	mytn_urad_install();
	mytn_pokuty_install();
	mytn_psych_install();
	mytn_stadiony_install();
	mytn_stavky_install();
	mytn_banka_install();
	mytn_centrala_install();
	mytn_obchod_install();
	mytn_nakupy_install();
	mytn_pd_install();
	mytn_preteky_install();
	mytn_editor_install();
	mytn_zaznam_install();
	mytn_vysielacka_install();
	mytn_rv_install();
	mytn_statistika_install();
	mytn_peniaze_install();
	mytn_vlast_install();
	mytn_herna_install();
	mytn_chyby_install();
	mytn_oznamy_install();
	mytn_navst_install();
	mytn_akcie_install();
	mytn_hc_install();
	mytn_push_naplanuj();
}

/**
 * Uloží predlohy staníc, ktoré sa oproti databáze zmenili; ručné úpravy neprepíše. Vráti pozíciu, od ktorej treba pokračovať, alebo -1, keď je hotovo.
 * Najviac $sek sekúnd na jednu požiadavku, zvyšok dokončí ďalšia.
 */
function mytn_stanice_predlohy( $od = 0, $sek = 1.5 ) {
	global $wpdb;
	$t     = mytn_table();
	$start = microtime( true );
	$mam   = array();
	foreach ( (array) $wpdb->get_results( "SELECT nazov, upravene, MD5(data) AS h FROM $t" ) as $r ) { // phpcs:ignore WordPress.DB
		$mam[ $r->nazov ] = $r->upravene ? '' : $r->h;
	}
	$subory = (array) glob( MYTN_DIR . 'data/stanice/*.json' );
	for ( $i = $od, $n = count( $subory ); $i < $n; $i++ ) {
		$d = json_decode( (string) file_get_contents( $subory[ $i ] ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		if ( ! is_array( $d ) || empty( $d['nazov'] ) ) {
			continue;
		}
		$h = $mam[ $d['nazov'] ] ?? null;
		if ( '' === $h || md5( mytn_stanica_json( $d['nazov'], $d ) ) === $h ) {
			continue;
		}
		// medzitým ju mohol niekto upraviť ručne, preto ešte raz priamo z databázy
		if ( ! $wpdb->get_var( $wpdb->prepare( "SELECT upravene FROM $t WHERE nazov = %s", $d['nazov'] ) ) ) { // phpcs:ignore WordPress.DB
			mytn_stanica_save( $d['nazov'], $d, 0 );
		}
		if ( microtime( true ) - $start > $sek ) {
			return $i + 1 < $n ? $i + 1 : -1;
		}
	}
	return -1;
}

/** Hodnota nastavenia priamo z databázy, mimo pamäte tejto požiadavky. */
function mytn_db_stav( $k ) {
	global $wpdb;
	return (string) $wpdb->get_var( $wpdb->prepare( "SELECT option_value FROM {$wpdb->options} WHERE option_name = %s", $k ) ); // phpcs:ignore WordPress.DB
}

/**
 * Po nahratí novej verzie doplní tabuľky a potom zmenené stanice. Robí to naraz len jedna požiadavka, ostatné idú hneď ďalej so starými údajmi.
 * Zámok drží databáza (GET_LOCK) len počas spojenia, takže sa uvoľní aj po páde požiadavky a prácu dokončí ďalšia.
 */
function mytn_nova_verzia() {
	global $wpdb;
	$v = MYTN_DB_VERSION . '-' . MYTN_VERSION;
	if ( get_option( 'mytn_db' ) === $v && get_option( 'mytn_db_st' ) === $v ) {
		return;
	}
	$zamok = 'mytn_' . md5( DB_NAME . $wpdb->prefix );
	if ( '0' === (string) $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, 0)', $zamok ) ) ) {
		return; // už to robí iná požiadavka; keď databáza zámky nepozná (NULL), pokračuje sa bez neho
	}
	ignore_user_abort( true );
	try {
		if ( mytn_db_stav( 'mytn_db' ) !== $v ) {
			mytn_db_install();
			update_option( 'mytn_db', $v, true );
		}
		$st = mytn_db_stav( 'mytn_db_st' );
		if ( $st !== $v ) {
			$p = mytn_stanice_predlohy( 0 === strpos( $st, $v . '|' ) ? (int) substr( $st, strlen( $v ) + 1 ) : 0 );
			update_option( 'mytn_db_st', $p < 0 ? $v : $v . '|' . $p, true );
		}
	} finally {
		$wpdb->query( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $zamok ) );
	}
}

add_action( 'init', function () {
	mytn_nova_verzia();
} );

/** Podoba okolia stanice, v akej je uložená v databáze. */
function mytn_stanica_json( $nazov, array $d ) {
	$d['nazov'] = $nazov;
	return wp_json_encode( $d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES );
}

/** Uloží okolie stanice. Vráti true, ak sa zápis podaril. */
function mytn_stanica_save( $nazov, array $d, $upravene = 1 ) {
	global $wpdb;
	$row = array( 'nazov' => $nazov, 'data' => mytn_stanica_json( $nazov, $d ), 'upravene' => $upravene ? 1 : 0, 'zmena' => current_time( 'mysql' ) );
	$id  = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM ' . mytn_table() . ' WHERE nazov = %s', $nazov ) ); // phpcs:ignore WordPress.DB
	$ok  = $id ? $wpdb->update( mytn_table(), $row, array( 'id' => $id ), array( '%s', '%s', '%d', '%s' ), array( '%d' ) ) : $wpdb->insert( mytn_table(), $row, array( '%s', '%s', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	return false !== $ok;
}

/** Zoznam pre hru: názov => adresa údajov (verzia podľa času zmeny). */
function mytn_okolia() {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( 'SELECT id, nazov, zmena FROM ' . mytn_table() ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ $r->nazov ] = wp_make_link_relative( add_query_arg( 'v', strtotime( $r->zmena ), rest_url( 'my-trains/v1/stanica/' . (int) $r->id ) ) );
	}
	return (object) $o;
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/verzia', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => function () {
			$r = new WP_REST_Response( array( 'v' => MYTN_VERSION ) );
			$r->header( 'Cache-Control', 'no-store' );
			return $r;
		},
	) );
	register_rest_route( 'my-trains/v1', '/stanica/(?P<id>\d+)', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true', // verejné údaje hry
		'callback'            => function ( WP_REST_Request $q ) {
			global $wpdb;
			$j = $wpdb->get_var( $wpdb->prepare( 'SELECT data FROM ' . mytn_table() . ' WHERE id = %d', (int) $q['id'] ) ); // phpcs:ignore WordPress.DB
			if ( ! $j ) {
				return new WP_Error( 'nie_je', 'Okolie tejto stanice nie je uložené.', array( 'status' => 404 ) );
			}
			$r = new WP_REST_Response( json_decode( $j, true ) );
			$r->header( 'Cache-Control', 'public, max-age=86400' );
			return $r;
		},
	) );
} );
