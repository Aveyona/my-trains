<?php
/**
 * My Trains: map editor (upravuje len správca, ostatní si zverejnenú mapu prezerajú). Krajinu generuje hra z mapy, tu sa ukladajú len rozdiely po štvorcoch 0,05°.
 * Koncept vidí len editor, hráči až zverejnenú verziu. Každé zverejnenie ostáva v histórii.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_EDITOR_DRUHY = array( 'dom', 'stanica', 'stavba', 'stoziar', 'znacka', 'lampa', 'strom', 'lavicka', 'lampast', 'tabula', 'pristresok', 'strecha', 'zastavka', 'stlp', 'kontajner', 'stojan', 'kos', 'kvetinac', 'zabradlie', 'ihrisko', 'tribuna', 'objekt', 'letisko' );
const MYTN_EDITOR_PREDMETY = 22; // počet drobných objektov v src/drobne.js

function mytn_editor_url( $stanica = '' ) {
	if ( '' !== $stanica ) {
		return mytn_editor_url() . '#stanica=' . rawurlencode( $stanica ) . '&misie=1';
	}
	return get_option( 'mytn_subdomain_ok' ) ? mytn_url() . 'editor/' : 'https://' . mytn_base_host() . '/trains/editor/';
}

function mytn_editor_install() {
	global $wpdb;
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_mapa (
  stvorec varchar(16) NOT NULL,
  koncept longtext NOT NULL,
  rev int(10) unsigned NOT NULL DEFAULT 0,
  zverejnene longtext NOT NULL,
  zver bigint(20) unsigned NOT NULL DEFAULT 0,
  zmena datetime NOT NULL,
  PRIMARY KEY  (stvorec)
) $c;" );
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_mapa_historia (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  kedy datetime NOT NULL,
  kto bigint(20) unsigned NOT NULL DEFAULT 0,
  pocet int(10) unsigned NOT NULL DEFAULT 0,
  poznamka varchar(200) NOT NULL DEFAULT '',
  data longtext NOT NULL,
  PRIMARY KEY  (id)
) $c;" );
}

/** Pre hru: štvorce so zverejnenými úpravami a ich verzie. */
function mytn_mapa_cfg() {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( "SELECT stvorec, zver FROM {$wpdb->prefix}mytn_mapa WHERE zver > 0 AND zverejnene <> '[]'" ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ $r->stvorec ] = (int) $r->zver;
	}
	return array( 'let' => mytn_data( 'letiska.json' ), 'stv' => (object) $o, 'url' => wp_make_link_relative( rest_url( 'my-trains/v1/mapa/' ) ) );
}

/** Skontroluje a očistí zoznam úprav; neplatná úprava = chyba. */
function mytn_editor_upravy( $zoz ) {
	if ( ! is_array( $zoz ) || count( $zoz ) > 5000 ) {
		return new WP_Error( 'zle', 'Priveľa úprav na jednom mieste.', array( 'status' => 400 ) );
	}
	$o = array();
	foreach ( $zoz as $u ) {
		$k = is_array( $u ) && isset( $u['k'] ) ? (string) $u['k'] : '';
		$d = isset( $u['d'] ) ? (string) $u['d'] : '';
		$p = isset( $u['p'] ) && is_array( $u['p'] ) ? array_values( $u['p'] ) : array();
		if ( ! preg_match( '/^[a-z0-9]{4,24}$/', $k ) || ! in_array( $u['t'] ?? '', array( 'skry', 'strom', 'ihr', 'plocha', 'obj', 'let' ), true ) || ( 'ihr' === $u['t'] && ! in_array( $d, array( 'ihrisko', 'tribuna' ), true ) ) || ( in_array( $u['t'], array( 'strom', 'plocha' ), true ) && 'strom' !== $d ) || ( 'obj' === $u['t'] ) !== ( 'objekt' === $d ) || ( 'let' === $u['t'] ) !== ( 'letisko' === $d ) || ! in_array( $d, MYTN_EDITOR_DRUHY, true ) || 2 !== count( $p ) || ! is_numeric( $p[0] ) || ! is_numeric( $p[1] ) ) {
			return new WP_Error( 'zle', 'Neplatná úprava.', array( 'status' => 400 ) );
		}
		$x = (int) $p[0];
		$y = (int) $p[1];
		if ( $x < 165000000 || $x > 230000000 || $y < 475000000 || $y > 498000000 ) {
			return new WP_Error( 'zle', 'Úprava je mimo Slovenska.', array( 'status' => 400 ) );
		}
		$q = array( 'k' => $k, 't' => $u['t'], 'd' => $d, 'p' => array( $x, $y ) );
		$c = (int) ( $u['c'] ?? 0 ); // čas zmeny
		if ( $c > 0 ) {
			$q['c'] = min( $c, time() );
		}
		$st = mb_substr( sanitize_text_field( is_string( $u['st'] ?? null ) ? $u['st'] : '' ), 0, 80 ); // stanica, ku ktorej objekt patrí
		if ( '' !== $st ) {
			$q['st'] = $st;
		}
		if ( 'let' === $u['t'] ) {
			$l = mytn_editor_letisko( $u );
			if ( ! $l ) {
				return new WP_Error( 'zle', 'Neplatný prvok letiska.', array( 'status' => 400 ) );
			}
			$q += $l;
		} elseif ( 'ihr' === $u['t'] ) { // športovisko pridané v editore: druh, rozmery, uhol, povrch
			foreach ( array( 'q' => array( 0, 19 ), 'l' => array( 20, 2500 ), 'w' => array( 15, 1500 ), 'a' => array( 0, 3600 ), 'po' => array( 0, 8 ) ) as $n => $m ) {
				$q[ $n ] = (int) ( $u[ $n ] ?? -1 );
				if ( $q[ $n ] < $m[0] || $q[ $n ] > $m[1] ) {
					return new WP_Error( 'zle', 'Neplatné športovisko.', array( 'status' => 400 ) );
				}
			}
		} elseif ( 'strom' === $u['t'] ) { // strom zasadený v editore: druh, veľkosť, otočenie
			$q['q'] = (int) ( $u['q'] ?? -1 );
			$q['s'] = round( (float) ( $u['s'] ?? 1 ), 2 );
			$q['a'] = max( 0, min( 628, (int) ( $u['a'] ?? 0 ) ) );
			if ( $q['q'] < 0 || $q['q'] > 21 || $q['s'] < 0.2 || $q['s'] > 3 ) {
				return new WP_Error( 'zle', 'Neplatný strom.', array( 'status' => 400 ) );
			}
		} elseif ( 'plocha' === $u['t'] ) { // plocha bez automatických stromov: rohy od stredu v 1e-7 stupňa
			$b = isset( $u['b'] ) && is_array( $u['b'] ) ? array_values( $u['b'] ) : array();
			if ( count( $b ) < 6 || count( $b ) > 120 || count( $b ) % 2 || array_filter( $b, function ( $v ) {
				return ! is_int( $v ) || abs( $v ) > 200000;
			} ) ) {
				return new WP_Error( 'zle', 'Neplatná plocha.', array( 'status' => 400 ) );
			}
			$q['b'] = $b;
			$q['r'] = max( 1, min( 1001, (int) ( $u['r'] ?? 1 ) ) );
		} elseif ( 'obj' === $u['t'] ) { // drobný objekt pridaný v editore: druh, otočenie, nápis na tabuli
			$q['q'] = (int) ( $u['q'] ?? -1 );
			$q['a'] = max( 0, min( 3599, (int) ( $u['a'] ?? 0 ) ) );
			if ( $q['q'] < 0 || $q['q'] >= MYTN_EDITOR_PREDMETY ) {
				return new WP_Error( 'zle', 'Neplatný objekt.', array( 'status' => 400 ) );
			}
			$n = mb_substr( sanitize_text_field( is_string( $u['n'] ?? null ) ? $u['n'] : '' ), 0, 40 );
			if ( '' !== $n ) {
				$q['n'] = $n;
			}
		} elseif ( 'strom' === $d ) {
			$q['r'] = max( 1, min( 100, round( (float) ( $u['r'] ?? 1.6 ), 1 ) ) );
		}
		$o[ $k ] = $q;
	}
	return array_values( $o );
}

/** Prvok letiska (src/letisko-prvky.js): druh, rozmery v decimetroch, uhol, pôdorys, výšky koncov dráhy; x = základný prvok je odstránený. Neplatný = null. */
function mytn_editor_letisko( $u ) {
	if ( ! empty( $u['x'] ) ) {
		return array( 'x' => 1 );
	}
	$o = array();
	foreach ( array( 'q' => array( 0, 8, 1 ), 'l' => array( 10, 45000, 1 ), 'w' => array( 10, 10000, 1 ), 'a' => array( 0, 3599, 1 ), 'h' => array( 5, 1000, 0 ), 'po' => array( 0, 2, 0 ), 'f' => array( 0, 16777215, 0 ), 's' => array( 0, 2, 0 ), 'od' => array( 0, 1, 0 ) ) as $n => $m ) {
		if ( ! isset( $u[ $n ] ) && ! $m[2] ) {
			continue;
		}
		if ( ! is_int( $u[ $n ] ?? null ) || $u[ $n ] < $m[0] || $u[ $n ] > $m[1] ) {
			return null;
		}
		$o[ $n ] = $u[ $n ];
	}
	$n = mb_substr( sanitize_text_field( is_string( $u['n'] ?? null ) ? $u['n'] : '' ), 0, 40 );
	if ( '' !== $n ) {
		$o['n'] = $n;
	}
	if ( is_string( $u['o'] ?? null ) && preg_match( '/^[nwr]\d{1,15}(\.\d{1,3})?$/', $u['o'] ) ) { // číslo prvku v OpenStreetMap
		$o['o'] = $u['o'];
	}
	if ( isset( $u['b'] ) ) { // pôdorys: body [východ, sever] v decimetroch od stredu
		if ( ! is_array( $u['b'] ) || count( $u['b'] ) < 3 || count( $u['b'] ) > 400 ) {
			return null;
		}
		foreach ( array_values( $u['b'] ) as $b ) {
			if ( ! is_array( $b ) || 2 !== count( $b ) || ! is_numeric( $b[0] ?? null ) || ! is_numeric( $b[1] ?? null ) || max( abs( $b[0] ), abs( $b[1] ) ) > 45000 ) {
				return null;
			}
			$o['b'][] = array( (int) round( $b[0] ), (int) round( $b[1] ) );
		}
	}
	if ( isset( $u['vk'] ) ) {
		if ( ! is_array( $u['vk'] ) || 2 !== count( $u['vk'] ) || ! is_numeric( $u['vk'][0] ?? null ) || ! is_numeric( $u['vk'][1] ?? null ) || min( $u['vk'] ) < 50 || max( $u['vk'] ) > 2700 ) {
			return null;
		}
		$o['vk'] = array( round( (float) $u['vk'][0], 2 ), round( (float) $u['vk'][1], 2 ) );
	}
	return $o;
}

function mytn_editor_zapis( $s, $zoz, $rev ) {
	global $wpdb;
	return $wpdb->query( $wpdb->prepare( "INSERT INTO {$wpdb->prefix}mytn_mapa (stvorec, koncept, rev, zverejnene, zver, zmena) VALUES (%s, %s, %d, '[]', 0, %s) ON DUPLICATE KEY UPDATE koncept = VALUES(koncept), rev = VALUES(rev), zmena = VALUES(zmena)", $s, wp_json_encode( $zoz ), $rev, current_time( 'mysql' ) ) ); // phpcs:ignore WordPress.DB
}

function mytn_editor_stav() {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}mytn_mapa" ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ $r->stvorec ] = array( 'u' => json_decode( $r->koncept, true ), 'rev' => (int) $r->rev, 'z' => $r->koncept === $r->zverejnene ? 1 : 0 );
	}
	return array( 'stv' => (object) $o );
}

add_action( 'rest_api_init', function () {
	$admin = function () {
		return current_user_can( 'manage_options' );
	};
	register_rest_route( 'my-trains/v1', '/mapa/(?P<s>\d+_\d+)', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true', // verejné údaje hry
		'callback'            => function ( WP_REST_Request $q ) {
			global $wpdb;
			$j = $wpdb->get_var( $wpdb->prepare( "SELECT zverejnene FROM {$wpdb->prefix}mytn_mapa WHERE stvorec = %s", $q['s'] ) ); // phpcs:ignore WordPress.DB
			$r = new WP_REST_Response( $j ? json_decode( $j, true ) : array() );
			$r->header( 'Cache-Control', 'public, max-age=86400' );
			return $r;
		},
	) );
	register_rest_route( 'my-trains/v1', '/editor', array(
		'methods'             => 'GET',
		'permission_callback' => $admin,
		'callback'            => function () {
			$r = new WP_REST_Response( mytn_editor_stav() );
			$r->header( 'Cache-Control', 'no-store' );
			return $r;
		},
	) );
	register_rest_route( 'my-trains/v1', '/editor/uloz', array(
		'methods'             => 'POST',
		'permission_callback' => $admin,
		'callback'            => function ( WP_REST_Request $q ) {
			global $wpdb;
			$s = (string) $q['s'];
			if ( ! preg_match( '/^\d{3}_\d{3}$/', $s ) ) {
				return new WP_Error( 'zle', 'Neplatné miesto.', array( 'status' => 400 ) );
			}
			$u = mytn_editor_upravy( $q['u'] );
			if ( is_wp_error( $u ) ) {
				return $u;
			}
			$rev = (int) $wpdb->get_var( $wpdb->prepare( "SELECT rev FROM {$wpdb->prefix}mytn_mapa WHERE stvorec = %s", $s ) ); // phpcs:ignore WordPress.DB
			if ( $rev !== (int) $q['rev'] ) {
				return new WP_Error( 'ine_okno', 'Mapa sa medzitým zmenila v inom okne. Obnov stránku editora.', array( 'status' => 409 ) );
			}
			if ( false === mytn_editor_zapis( $s, $u, $rev + 1 ) ) {
				return new WP_Error( 'db', 'Úpravy sa nepodarilo zapísať.', array( 'status' => 500 ) );
			}
			return array( 'rev' => $rev + 1 );
		},
	) );
	register_rest_route( 'my-trains/v1', '/editor/zverejni', array(
		'methods'             => 'POST',
		'permission_callback' => $admin,
		'callback'            => function ( WP_REST_Request $q ) {
			global $wpdb;
			$t = "{$wpdb->prefix}mytn_mapa";
			if ( false === $wpdb->query( $wpdb->prepare( "UPDATE $t SET zverejnene = koncept, zver = GREATEST(zver + 1, %d) WHERE zverejnene <> koncept", time() ) ) ) { // phpcs:ignore WordPress.DB
				return new WP_Error( 'db', 'Zverejnenie sa nepodarilo.', array( 'status' => 500 ) );
			}
			$d = array();
			$n = 0;
			foreach ( (array) $wpdb->get_results( "SELECT stvorec, zverejnene FROM $t WHERE zverejnene <> '[]'" ) as $r ) { // phpcs:ignore WordPress.DB
				$d[ $r->stvorec ] = json_decode( $r->zverejnene, true );
				$n               += count( $d[ $r->stvorec ] );
			}
			$h = "{$wpdb->prefix}mytn_mapa_historia";
			$wpdb->insert( $h, array( 'kedy' => current_time( 'mysql' ), 'kto' => get_current_user_id(), 'pocet' => $n, 'poznamka' => mb_substr( sanitize_text_field( (string) $q['poznamka'] ), 0, 200 ), 'data' => wp_json_encode( (object) $d ) ), array( '%s', '%d', '%d', '%s', '%s' ) ); // phpcs:ignore WordPress.DB
			$min = (int) $wpdb->get_var( "SELECT id FROM $h ORDER BY id DESC LIMIT 1 OFFSET 50" ); // phpcs:ignore WordPress.DB
			if ( $min ) {
				$wpdb->query( $wpdb->prepare( "DELETE FROM $h WHERE id <= %d", $min ) ); // phpcs:ignore WordPress.DB
			}
			return array( 'pocet' => $n );
		},
	) );
	register_rest_route( 'my-trains/v1', '/editor/historia', array(
		'methods'             => 'GET',
		'permission_callback' => $admin,
		'callback'            => function () {
			global $wpdb;
			$o = array();
			foreach ( (array) $wpdb->get_results( "SELECT id, kedy, kto, pocet, poznamka FROM {$wpdb->prefix}mytn_mapa_historia ORDER BY id DESC" ) as $r ) { // phpcs:ignore WordPress.DB
				$k   = get_userdata( (int) $r->kto );
				$o[] = array( 'id' => (int) $r->id, 'kedy' => mysql2date( 'j. n. Y H:i', $r->kedy ), 'kto' => $k ? $k->display_name : '', 'pocet' => (int) $r->pocet, 'poznamka' => $r->poznamka );
			}
			$q = new WP_REST_Response( $o );
			$q->header( 'Cache-Control', 'no-store' );
			return $q;
		},
	) );
	register_rest_route( 'my-trains/v1', '/editor/vrat', array(
		'methods'             => 'POST',
		'permission_callback' => $admin,
		'callback'            => function ( WP_REST_Request $q ) { // staršia verzia sa načíta do konceptu, hráčom sa zmení až po zverejnení
			global $wpdb;
			$j = $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_mapa_historia WHERE id = %d", (int) $q['id'] ) ); // phpcs:ignore WordPress.DB
			if ( null === $j ) {
				return new WP_Error( 'nie_je', 'Táto verzia už neexistuje.', array( 'status' => 404 ) );
			}
			$d = (array) json_decode( $j, true );
			$b = array();
			foreach ( (array) $wpdb->get_results( "SELECT stvorec, rev FROM {$wpdb->prefix}mytn_mapa" ) as $r ) { // phpcs:ignore WordPress.DB
				$b[ $r->stvorec ] = (int) $r->rev;
			}
			foreach ( array_unique( array_merge( array_keys( $d ), array_keys( $b ) ) ) as $s ) {
				mytn_editor_zapis( $s, $d[ $s ] ?? array(), ( $b[ $s ] ?? 0 ) + 1 );
			}
			return mytn_editor_stav();
		},
	) );
} );

/** Korytnička v editore: koľaje a kúpele vidno, keď je zapnutá, rovnako ako v hre. Správca vidí aj jej stanice s menami, hoci kúpele nevlastní; ostatní len vtedy, keď im patria. */
function mytn_editor_korytnica( $spravca ) {
	$k = function_exists( 'mytn_korytnica_cfg' ) ? mytn_korytnica_cfg( get_current_user_id() ) : array( 'zap' => 0, 'ma' => 0 );
	return $spravca && $k['zap'] ? array( 'ma' => 1 ) + $k : $k;
}

function mytn_editor_render() {
	if ( ! defined( 'DONOTCACHEPAGE' ) ) {
		define( 'DONOTCACHEPAGE', true );
	}
	nocache_headers();
	header( 'X-Robots-Tag: noindex, nofollow' );
	$spravca = current_user_can( 'manage_options' );
	status_header( 200 );
	header( 'Content-Type: text/html; charset=utf-8' );
	$cfg = array(
		'version'  => MYTN_VERSION,
		'track'    => wp_make_link_relative( MYTN_URL . 'assets/siet/' ),
		'napatie'  => mytn_data( 'napatie.json' ),
		'sr'       => mytn_data( 'mapa-sr.json' ),
		'relief'   => mytn_asset( 'relief.webp' ),
		'trackVer' => '?ver=' . ( is_file( MYTN_DIR . 'assets/siet/index.json' ) ? filemtime( MYTN_DIR . 'assets/siet/index.json' ) : 0 ),
		'okolia'   => mytn_okolia(),
		'api'      => wp_make_link_relative( rest_url( 'my-trains/v1/editor' ) ),
		'spravca'  => $spravca,
		'priebeh'  => $spravca ? mytn_asset( 'priebeh.js' ) : '',
		'mapa'     => mytn_mapa_cfg(),
		'mapy'     => mytn_mapy_url(),
		'misieStanic' => function_exists( 'mytn_misie_stanic_cfg' ) ? mytn_misie_stanic_cfg( 0 ) : array(), // 0 = podmienky, ako ich vidí nový hráč
		'korytnica' => mytn_editor_korytnica( $spravca ),
		'nonce'    => $spravca ? wp_create_nonce( 'wp_rest' ) : '',
		'loginUrl' => is_user_logged_in() ? '' : mytn_login_url( mytn_editor_url() ),
		'hraUrl'   => mytn_url(),
		'adminUrl' => $spravca ? admin_url( 'admin.php?page=my-trains' ) : '',
	);
	$cfg   = (array) apply_filters( 'mytn_editor_cfg', $cfg ); // iná hra nad tou istou mapou tu pridá pole hra: nazov, autor, css, tema, farba, tab, start, dosah, odkazy
	$hra   = (array) ( $cfg['hra'] ?? array() );
	$nazov = (string) ( $hra['nazov'] ?? ( $spravca ? 'Map editor' : 'Mapa krajiny' ) );
	?>
<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title><?php echo esc_html( $nazov . ' · ' . ( $hra['autor'] ?? 'My Trains' ) ); ?></title>
<meta name="theme-color" content="<?php echo esc_attr( $hra['farba'] ?? '#10150f' ); ?>">
<link rel="icon" type="image/svg+xml" href="<?php echo esc_url( mytn_asset( 'icon.svg' ) ); ?>">
<link rel="stylesheet" href="<?php echo esc_url( mytn_asset( 'editor.css' ) ); ?>">
<?php if ( ! empty( $hra['css'] ) ) { ?>
<link rel="stylesheet" href="<?php echo esc_url( $hra['css'] ); ?>">
<?php } ?>
<?php mytn_bez_ponuky(); ?>
</head>
<body>
<div id="mytn-editor"<?php echo empty( $hra['tema'] ) ? '' : ' class="' . esc_attr( $hra['tema'] ) . '"'; ?>><noscript><style>#mytn-enac{display:none}</style>Editor potrebuje zapnutý JavaScript.</noscript></div>
<div id="mytn-enac" role="progressbar" aria-label="Načítanie mapy" aria-valuemin="0" aria-valuemax="100"><canvas aria-hidden="true"></canvas><div class="en"><b><?php echo esc_html( $nazov ); ?></b><i aria-hidden="true">0 %</i><s aria-hidden="true"><u></u></s><p role="status">Sťahujem editor…</p><small></small></div></div>
<script>window.MYTN_CONFIG = <?php echo wp_json_encode( $cfg, JSON_HEX_TAG | JSON_HEX_AMP ); ?>;</script>
<script src="<?php echo esc_url( mytn_asset( 'editor-nac.js' ) ); ?>"></script>
<script src="<?php echo esc_url( mytn_asset( 'editor.js' ) ); ?>"></script>
</body>
</html>
	<?php
}
