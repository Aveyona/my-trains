<?php
/**
 * My Planes: editor počasia (stupáky, oblaky, vietor) na mape Slovenska. Upravuje len správca.
 * Koncept vidí len editor, verejná adresa my-planes/v1/pocasie vracia až zverejnenú verziu. Posledných 20 zverejnení ostáva v histórii.
 * Rozsahy hodnôt sú rovnaké ako v src/planes/pocasie-mapa.js, zhodu stráži tools/skusky/planes-pocasie.mjs.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYPL_POC_ZAKLAD = array( 'ter' => array( 0, 200 ), 'od' => array( 0, 24 ), 'do' => array( 0, 24 ), 'obl' => array( 0, 100 ), 'dno' => array( 300, 4000 ), 'vid' => array( 0.1, 60 ), 'dazd' => array( 0, 100 ) );
const MYPL_POC_HLADINY = array( 300, 1000, 2000, 3500 ); // m n. m.
const MYPL_POC_DRUHY = array(
	'stup'   => array( 'r' => array( 40, 800 ), 'w' => array( -6, 8 ), 'h' => array( 400, 4500 ), 'cyk' => array( 0, 60 ), 'kopa' => array( 0, 1 ) ),
	'oblak'  => array( 'q' => array( 0, 9 ), 'r' => array( 200, 30000 ), 'dno' => array( 200, 12000 ), 'vrch' => array( 300, 14000 ), 'kr' => array( 5, 100 ), 'mn' => array( 0, 100 ) ), // q = druh zo src/planes/oblaky-druhy.js
	'vietor' => array( 'r' => array( 300, 60000 ), 'sm' => array( 0, 359 ), 'v' => array( 0, 30 ), 'turb' => array( 0, 100 ) ),
	'zrazky' => array( 'r' => array( 300, 60000 ), 'dazd' => array( 0, 100 ), 'vid' => array( 0.1, 60 ) ),
	'uprava' => array( 'r' => array( 100, 20000 ), 'vr' => array( 0, 4 ), 'h' => array( 0, 255 ) ), // ručná oprava vlastností mapy (prehrievanie, miesto vzniku stupákov, povrch), platí celý deň
);

function mypl_poc_editor_url() {
	if ( ! mypl_poc_engine() ) {
		return '';
	}
	if ( function_exists( 'mypl_domena' ) && mypl_domena() ) { // vlastná adresa My Planes: editor na /editor ako pri vlakoch
		return 'https://' . mypl_domena() . '/editor/pocasie/';
	}
	return ( get_option( 'mytn_subdomain_ok' ) ? mytn_url() : 'https://' . mytn_base_host() . '/' ) . 'my-planes/editor/pocasie/';
}

/** Stránka editora My Planes (/my-planes/editor/), obdoba mytrains…/editor/: Map editor enginu nad tými istými údajmi mapy, začína sa pri letiskách. Počasie je jej druhá časť. */
function mypl_mapa_editor_url() {
	return ! mypl_poc_engine() ? '' : preg_replace( '#pocasie/$#', '', mypl_poc_editor_url() );
}

/** Dočasný názov, kým ho používa menu My Planes. */
function mytn_poc_editor_url() {
	return mypl_poc_editor_url();
}

/** Je dostupný engine My Trains so všetkým, čo editor potrebuje? */
function mypl_poc_engine() {
	foreach ( array( 'mytn_url', 'mytn_base_host', 'mytn_hosts', 'mytn_login_url', 'mytn_data', 'mytn_okolia', 'mytn_mapa_cfg', 'mytn_asset' ) as $f ) {
		if ( ! function_exists( $f ) ) {
			return false;
		}
	}
	return defined( 'MYTN_VIETOR_MR' );
}

function mypl_poc_prazdne() {
	return array( 'z' => array( 'rezim' => 'skut', 'ter' => 100, 'od' => 10, 'do' => 18, 'obl' => 35, 'dno' => 1800, 'vid' => 40, 'dazd' => 0, 'vie' => array( array( 180, 2 ), array( 180, 5 ), array( 190, 7 ), array( 200, 10 ) ) ), 'o' => array() );
}

/** číslo v rozsahu, alebo null */
function mypl_poc_cislo( $v, $m ) {
	return is_numeric( $v ) && $v >= $m[0] && $v <= $m[1] ? round( (float) $v, 2 ) : null;
}

/**
 * Vlastné počasie v tvare predvoľby z hry (src/planes/predvolby.js) a k tomu smer = odkiaľ fúka v stupňoch.
 * Neplatný údaj = null. vie sú štyri hladiny [stočenie oproti smeru v stupňoch, m/s].
 */
function mypl_poc_vlastne_ocisti( $d ) {
	$d   = is_array( $d ) ? $d : array();
	$rok = isset( $d['rok'] ) ? (string) $d['rok'] : '';
	$dni = array( 'jar' => 100, 'leto' => 190, 'jesen' => 280, 'zima' => 30 );
	$m   = array( 'hod' => array( 5, 21 ), 'obl' => array( 0, 1 ), 'sivo' => array( 0, 1 ), 'vis' => array( 1000, 80000 ), 'dazd' => array( 0, 1 ), 'ter' => array( 0, 200 ), 'dno' => array( 500, 4000 ), 'turb' => array( 0, 100 ), 'smer' => array( 0, 359.99 ) );
	if ( ! isset( $dni[ $rok ] ) || ! isset( $d['vie'] ) || ! is_array( $d['vie'] ) || 4 !== count( $d['vie'] ) ) {
		return null;
	}
	$o = array( 'id' => 'vlastne', 'n' => 'Vlastné počasie', 'rok' => $rok, 'den' => $dni[ $rok ] );
	foreach ( $m as $k => $r ) {
		$c = mypl_poc_cislo( isset( $d[ $k ] ) ? $d[ $k ] : null, $r );
		if ( null === $c ) {
			return null;
		}
		$o[ $k ] = $c;
	}
	$o['vie'] = array();
	foreach ( array_values( $d['vie'] ) as $v ) {
		$a = is_array( $v ) && 2 === count( $v ) ? mypl_poc_cislo( $v[0], array( -180, 180 ) ) : null;
		$b = null === $a ? null : mypl_poc_cislo( $v[1], array( 0, 30 ) );
		if ( null === $b ) {
			return null;
		}
		$o['vie'][] = array( $a, $b );
	}
	return $o;
}

/** Uložené vlastné počasie správcu alebo null, kým žiadne nie je. */
function mypl_poc_vlastne() {
	$v = get_option( 'mypl_poc_vlastne' );
	return is_array( $v ) && isset( $v['vie'] ) ? $v : null;
}

/** Skontroluje a očistí celé počasie; neplatný údaj = chyba. */
function mypl_poc_ocisti( $d ) {
	$zle = fn( $t ) => new WP_Error( 'zle', $t, array( 'status' => 400 ) );
	$z   = is_array( $d ) && is_array( $d['z'] ?? null ) ? $d['z'] : null;
	$L   = is_array( $d ) && is_array( $d['o'] ?? null ) ? array_values( $d['o'] ) : null;
	if ( ! $z || null === $L || ! in_array( $z['rezim'] ?? '', array( 'skut', 'vlastne' ), true ) || ! is_array( $z['vie'] ?? null ) || count( $z['vie'] ) !== count( MYPL_POC_HLADINY ) ) {
		return $zle( 'Neplatné počasie.' );
	}
	if ( count( $L ) > 500 ) {
		return $zle( 'Najviac 500 objektov počasia.' );
	}
	$o = array( 'z' => array( 'rezim' => $z['rezim'] ), 'o' => array() );
	foreach ( MYPL_POC_ZAKLAD as $k => $m ) {
		$o['z'][ $k ] = mypl_poc_cislo( $z[ $k ] ?? null, $m );
	}
	foreach ( array_values( $z['vie'] ) as $v ) {
		$o['z']['vie'][] = array( mypl_poc_cislo( $v[0] ?? null, array( 0, 359 ) ), mypl_poc_cislo( $v[1] ?? null, array( 0, 40 ) ) );
	}
	if ( in_array( null, $o['z'], true ) || in_array( null, array_merge( ...$o['z']['vie'] ), true ) ) {
		return $zle( 'Základné počasie má hodnotu mimo rozsahu.' );
	}
	$kluce = array();
	foreach ( $L as $u ) {
		$t = is_array( $u ) && is_string( $u['t'] ?? null ) ? $u['t'] : '';
		$k = is_array( $u ) && is_string( $u['k'] ?? null ) ? $u['k'] : '';
		if ( ! isset( MYPL_POC_DRUHY[ $t ] ) || ! preg_match( '/^[a-z0-9]{4,24}$/', $k ) || isset( $kluce[ $k ] ) ) {
			return $zle( 'Neplatný objekt počasia.' );
		}
		$kluce[ $k ] = 1;
		$q           = array( 'k' => $k, 't' => $t, 'p' => array( mypl_poc_cislo( $u['p'][0] ?? null, array( 165000000, 230000000 ) ), mypl_poc_cislo( $u['p'][1] ?? null, array( 475000000, 498000000 ) ) ) );
		if ( in_array( null, $q['p'], true ) ) {
			return $zle( 'Objekt je mimo Slovenska.' );
		}
		$q['p'] = array_map( 'intval', $q['p'] );
		foreach ( MYPL_POC_DRUHY[ $t ] + ( 'uprava' === $t ? array() : array( 'od' => array( 0, 24 ), 'do' => array( 0, 24 ) ) ) as $n => $m ) {
			$q[ $n ] = mypl_poc_cislo( $u[ $n ] ?? ( 'mn' === $n ? 100 : null ), $m ); // staršie oblaky množstvo nemajú, sú plné
			if ( null === $q[ $n ] ) {
				return $zle( 'Objekt počasia má hodnotu mimo rozsahu.' );
			}
		}
		if ( 'oblak' === $t && $q['vrch'] <= $q['dno'] ) {
			return $zle( 'Vrch oblaku musí byť nad jeho spodkom.' );
		}
		$n = mb_substr( sanitize_text_field( is_string( $u['n'] ?? null ) ? $u['n'] : '' ), 0, 40 );
		if ( '' !== $n ) {
			$q['n'] = $n;
		}
		$o['o'][] = $q;
	}
	return $o;
}

function mypl_poc_koncept() {
	$k = get_option( 'mypl_poc_koncept' );
	return is_array( $k ) ? $k : array( 'rev' => 0, 'd' => mypl_poc_prazdne() );
}

/** Zverejnené počasie pre hru, null = ešte nič. */
function mypl_poc_verejne() {
	$v = get_option( 'mypl_poc_verejne' );
	return is_array( $v ) ? $v : null;
}

function mypl_poc_stav() {
	$k = mypl_poc_koncept();
	$v = mypl_poc_verejne();
	return array( 'rev' => (int) $k['rev'], 'd' => $k['d'], 'z' => $v && $v['d'] === $k['d'] ? 1 : 0, 'prve' => $v ? 0 : 1 );
}

function mypl_poc_zapis( $d ) {
	$k = mypl_poc_koncept();
	return update_option( 'mypl_poc_koncept', array( 'rev' => (int) $k['rev'] + 1, 'd' => $d ), false );
}

add_action( 'rest_api_init', function () {
	$admin = fn() => current_user_can( 'manage_options' );
	$n     = 'my-planes/v1';
	register_rest_route( $n, '/pocasie', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true', // verejné údaje hry
		'callback'            => function () {
			$v = mypl_poc_verejne();
			$r = new WP_REST_Response( $v ? array( 'ver' => $v['ver'], 'd' => $v['d'] ) : array( 'ver' => 0, 'd' => null ) );
			$r->header( 'Cache-Control', 'public, max-age=60' );
			return $r;
		},
	) );
	// vlastné počasie správcu: jedno, nastavuje sa v Map editore; hra ho smie ponúknuť len pri lietaní osamote vo Voľnom lietaní
	register_rest_route( $n, '/pocasie/vlastne', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true', // verejné údaje hry
		'callback'            => function () {
			$r = new WP_REST_Response( array( 'd' => mypl_poc_vlastne() ) );
			$r->header( 'Cache-Control', 'no-store' );
			return $r;
		},
	) );
	register_rest_route( $n, '/pocasie/vlastne/uloz', array(
		'methods'             => 'POST',
		'permission_callback' => $admin,
		'callback'            => function ( WP_REST_Request $q ) {
			$d = mypl_poc_vlastne_ocisti( $q['d'] );
			if ( ! $d ) {
				return new WP_Error( 'mypl_poc', 'Vlastné počasie má neplatný údaj.', array( 'status' => 400 ) );
			}
			update_option( 'mypl_poc_vlastne', $d, false );
			return array( 'ok' => true, 'd' => $d );
		},
	) );
	register_rest_route( $n, '/pocasie/editor', array(
		'methods'             => 'GET',
		'permission_callback' => $admin,
		'callback'            => function () {
			$r = new WP_REST_Response( mypl_poc_stav() );
			$r->header( 'Cache-Control', 'no-store' );
			return $r;
		},
	) );
	register_rest_route( $n, '/pocasie/uloz', array(
		'methods'             => 'POST',
		'permission_callback' => $admin,
		'callback'            => function ( WP_REST_Request $q ) {
			$d = mypl_poc_ocisti( $q['d'] );
			if ( is_wp_error( $d ) ) {
				return $d;
			}
			$k = mypl_poc_koncept();
			if ( (int) $k['rev'] !== (int) $q['rev'] ) {
				return new WP_Error( 'ine_okno', 'Počasie sa medzitým zmenilo v inom okne. Obnov stránku editora.', array( 'status' => 409 ) );
			}
			if ( ! mypl_poc_zapis( $d ) ) {
				return new WP_Error( 'db', 'Počasie sa nepodarilo zapísať.', array( 'status' => 500 ) );
			}
			$s = mypl_poc_stav();
			return array( 'rev' => $s['rev'], 'z' => $s['z'] );
		},
	) );
	register_rest_route( $n, '/pocasie/zverejni', array(
		'methods'             => 'POST',
		'permission_callback' => $admin,
		'callback'            => function ( WP_REST_Request $q ) {
			$k = mypl_poc_koncept();
			if ( (int) $k['rev'] !== (int) $q['rev'] ) { // zverejní sa presne to, čo má správca pred sebou
				return new WP_Error( 'ine_okno', 'Počasie sa medzitým zmenilo v inom okne. Obnov stránku editora.', array( 'status' => 409 ) );
			}
			$v   = mypl_poc_verejne();
			$ver = max( time(), $v ? (int) $v['ver'] + 1 : 0 );
			if ( ! update_option( 'mypl_poc_verejne', array( 'ver' => $ver, 'd' => $k['d'] ), false ) ) {
				return new WP_Error( 'db', 'Zverejnenie sa nepodarilo.', array( 'status' => 500 ) );
			}
			$h = (array) get_option( 'mypl_poc_historia', array() );
			array_unshift( $h, array( 'id' => $ver, 'kedy' => current_time( 'mysql' ), 'kto' => get_current_user_id(), 'poznamka' => mb_substr( sanitize_text_field( (string) $q['poznamka'] ), 0, 200 ), 'd' => $k['d'] ) );
			update_option( 'mypl_poc_historia', array_slice( $h, 0, 20 ), false );
			return array( 'ver' => $ver );
		},
	) );
	register_rest_route( $n, '/pocasie/historia', array(
		'methods'             => 'GET',
		'permission_callback' => $admin,
		'callback'            => function () {
			$r = new WP_REST_Response( array_map( function ( $h ) {
				$k = get_userdata( (int) $h['kto'] );
				return array( 'id' => (int) $h['id'], 'kedy' => mysql2date( 'j. n. Y H:i', $h['kedy'] ), 'kto' => $k ? $k->display_name : '', 'pocet' => count( $h['d']['o'] ), 'poznamka' => $h['poznamka'] );
			}, (array) get_option( 'mypl_poc_historia', array() ) ) );
			$r->header( 'Cache-Control', 'no-store' );
			return $r;
		},
	) );
	register_rest_route( $n, '/pocasie/vrat', array(
		'methods'             => 'POST',
		'permission_callback' => $admin,
		'callback'            => function ( WP_REST_Request $q ) { // staršia verzia sa načíta do konceptu, v hre sa zmení až po zverejnení
			foreach ( (array) get_option( 'mypl_poc_historia', array() ) as $h ) {
				if ( (int) $h['id'] === (int) $q['id'] ) {
					return mypl_poc_zapis( $h['d'] ) ? mypl_poc_stav() : new WP_Error( 'db', 'Verziu sa nepodarilo vrátiť.', array( 'status' => 500 ) );
				}
			}
			return new WP_Error( 'nie_je', 'Táto verzia už neexistuje.', array( 'status' => 404 ) );
		},
	) );
} );

add_action( 'admin_menu', function () {
	$h = add_submenu_page( 'my-trains', 'My Planes: Editor počasia', 'My Planes: Počasie', 'manage_options', 'my-planes-pocasie', '__return_null' );
	add_action( 'load-' . $h, function () { // editor je samostatná stránka mimo administrácie
		wp_redirect( mypl_poc_editor_url() ); // phpcs:ignore WordPress.Security.SafeRedirect
		exit;
	} );
	$h = add_submenu_page( 'my-trains', 'My Planes: Editor', 'My Planes: Editor', 'manage_options', 'my-planes-mapa', '__return_null' );
	add_action( 'load-' . $h, function () {
		wp_redirect( mypl_mapa_editor_url() ); // phpcs:ignore WordPress.Security.SafeRedirect
		exit;
	} );
}, 20 );

add_action( 'wp_loaded', function () {
	if ( is_admin() || wp_doing_ajax() || wp_doing_cron() || ! mypl_poc_engine() ) {
		return;
	}
	$host = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( preg_replace( '/:\d+$/', '', (string) $_SERVER['HTTP_HOST'] ) ) : ''; // phpcs:ignore
	$path = (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/', PHP_URL_PATH ); // phpcs:ignore
	$path = untrailingslashit( $path );
	$moja = function_exists( 'mypl_host' ) && mypl_host() === $host; // vlastná adresa My Planes, editor je tam na /editor
	$mapa = in_array( $path, $moja ? array( '/editor' ) : array( '/planes/editor', '/my-planes/editor' ), true );
	if ( ! $mapa && ! in_array( $path, $moja ? array( '/editor/pocasie' ) : array( '/planes/editor/pocasie', '/my-planes/editor/pocasie', '/planes/pocasie' ), true ) || ( ! $moja && mytn_hosts()[0] !== $host && preg_replace( '/^www\./', '', $host ) !== mytn_base_host() ) ) {
		return;
	}
	$kam = $mapa ? mypl_mapa_editor_url() : mypl_poc_editor_url();
	if ( ! current_user_can( 'manage_options' ) ) {
		if ( is_user_logged_in() ) {
			return; // hráč dostane obyčajnú stránku Nenájdené
		}
		wp_redirect( mytn_login_url( $kam ) ); // phpcs:ignore WordPress.Security.SafeRedirect
		exit;
	}
	$hra = (string) get_option( 'mytn_subdomain_ok' );
	if ( $moja ) {
		$hra = ''; // na vlastnej adrese sa editor rovno ukáže, aj kým ešte nie je potvrdená
	} elseif ( function_exists( 'mypl_domena' ) && mypl_domena() ) {
		wp_redirect( $kam, 302 ); // phpcs:ignore WordPress.Security.SafeRedirect -- vlastná adresa My Planes
		exit;
	}
	if ( ( ! $moja && 0 !== strpos( $path, '/my-planes/editor' ) ) || ( $hra && $hra === mytn_hosts()[0] && $hra !== $host ) ) { // staré adresy /planes a adresy na hedlajner.sk vedú na hlavnú adresu editora
		wp_redirect( $kam ); // phpcs:ignore WordPress.Security.SafeRedirect
		exit;
	}
	if ( $mapa ) {
		if ( ! function_exists( 'mytn_editor_render' ) ) {
			return;
		}
		add_filter( 'mytn_editor_cfg', function ( $c ) {
			$c['priebeh'] = ''; // misie vlakov sem nepatria
			$c['hra'] = array(
				'nazov'  => 'Editor My Planes',
				'autor'  => 'My Planes',
				'tema'   => 'poc',
				'farba'  => '#041a1e',
				'css'    => mytn_asset( 'planes-pocasie.css' ),
				'tab'    => 'letiska',
				'start'  => array( 20.2411, 49.0735, 3600 ), // Poprad-Tatry
				'dosah'  => 12000,
				'odkazy' => array( array( 'n' => 'Mapa', 'url' => '' ), array( 'n' => 'Počasie', 'url' => wp_make_link_relative( mypl_poc_editor_url() ) ) ),
				// počasie hry v 3D: údaje prúdenia okolo kopcov, predpoveď vetra, smer vetra dňa a zverejnené opravy krajiny
				'pocasie' => array( 'mapa' => wp_make_link_relative( MYTN_URL . 'assets/vietor/' ), 'url' => wp_make_link_relative( rest_url( 'my-trains/v1/vietor' ) ), 'vetry' => function_exists( 'mytn_planes_vetry' ) ? mytn_planes_vetry() : array(), 'api' => wp_make_link_relative( rest_url( 'my-planes/v1/pocasie' ) ), 'vlastne' => mypl_poc_vlastne() ),
			);
			return $c;
		} );
		mytn_editor_render();
	} else {
		mypl_poc_editor_render();
	}
	exit;
}, 0 );

function mypl_poc_editor_render() {
	if ( ! defined( 'DONOTCACHEPAGE' ) ) {
		define( 'DONOTCACHEPAGE', true );
	}
	nocache_headers();
	status_header( 200 );
	header( 'Content-Type: text/html; charset=utf-8' );
	header( 'X-Robots-Tag: noindex, nofollow' );
	$cfg = array(
		'version'  => MYTN_VERSION,
		'api'      => wp_make_link_relative( rest_url( 'my-planes/v1/pocasie' ) ),
		'nonce'    => wp_create_nonce( 'wp_rest' ),
		'vetry'    => function_exists( 'mytn_planes_vetry' ) ? mytn_planes_vetry() : array(),
		'sr'       => mytn_data( 'mapa-sr.json' ),
		'relief'   => mytn_data( 'relief.webp' ),
		'track'    => wp_make_link_relative( MYTN_URL . 'assets/siet/' ),
		'trackVer' => '?ver=' . ( is_file( MYTN_DIR . 'assets/siet/index.json' ) ? filemtime( MYTN_DIR . 'assets/siet/index.json' ) : 0 ),
		'okolia'   => mytn_okolia(),
		'mapa'     => mytn_mapa_cfg(),
		'mapaApi'  => wp_make_link_relative( rest_url( 'my-trains/v1/editor' ) ), // koncept spoločnej mapy, na čítanie
		'mapaUrl'  => wp_make_link_relative( mypl_mapa_editor_url() ),
		'prud'     => wp_make_link_relative( MYTN_URL . 'assets/vietor/' ),
		'termika'  => wp_make_link_relative( MYTN_URL . 'assets/termika/' ),
		'vietor'   => wp_make_link_relative( rest_url( 'my-trains/v1/vietor' ) ),
		'zem'      => json_decode( (string) file_get_contents( MYTN_DIR . 'data/vietor-zem.json' ), true ),
		'mriezka'  => MYTN_VIETOR_MR,
		'js3d'     => mytn_asset( 'planes-pocasie-3d.js' ),
		'adminUrl' => admin_url( 'admin.php?page=my-trains' ),
	);
	?>
<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Editor počasia · My Planes</title>
<meta name="theme-color" content="#041a1e">
<link rel="icon" type="image/svg+xml" href="<?php echo esc_url( mytn_asset( 'icon.svg' ) ); ?>">
<link rel="stylesheet" href="<?php echo esc_url( mytn_asset( 'editor.css' ) ); ?>">
<link rel="stylesheet" href="<?php echo esc_url( mytn_asset( 'planes-pocasie.css' ) ); ?>">
</head>
<body>
<div id="mytn-editor" class="poc"><div class="e-load"><b>Editor My Planes</b><span>Načítavam mapu…</span></div><noscript>Editor potrebuje zapnutý JavaScript.</noscript></div>
<script>window.MYTN_CONFIG = <?php echo wp_json_encode( $cfg, JSON_HEX_TAG | JSON_HEX_AMP ); ?>;</script>
<script src="<?php echo esc_url( mytn_asset( 'planes-pocasie.js' ) ); ?>"></script>
</body>
</html>
	<?php
}
