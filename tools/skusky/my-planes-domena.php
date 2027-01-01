<?php
/**
 * Skúška vlastnej adresy My Planes (myplanes.…) bez WordPressu: php tools/skusky/my-planes-domena.php, asi 3 s.
 * Načíta naraz skutočný smerovač z includes/page.php aj includes/planes.php a includes/planes-pocasie.php a ide po presmerovaniach až po stránku,
 * takže zachytí aj presmerovanie dookola (chyba 1.0.18). Stavy: adresa ešte nepotvrdená, potvrdená, hra zavretá, správca, hráč, neprihlásený.
 */
if ( isset( $argv[1] ) ) { // jedna požiadavka: hostiteľ, cesta, kto, subdoména vlakov, adresa lietadiel, zavreté
	define( 'ABSPATH', '/' ); define( 'MYTN_VERSION', 't' ); define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' ); define( 'MYTN_URL', '/' ); define( 'MYTN_VIETOR_MR', 1 );
	list( , $H, $P, $K, $S, $M, $Z ) = $argv; $_SERVER['HTTP_HOST'] = $H; $_SERVER['REQUEST_URI'] = $P; $A = array();
	$wpdb = new class() { public $posts = 'p'; function get_var( $q ) { return null; } };
	function add_action( $k, $f, $p = 10 ) { if ( 'wp_loaded' === $k ) { $GLOBALS['A'][ $p ][] = $f; } } function add_filter() {} function apply_filters( $k, $v ) { return $v; }
	function get_option( $k ) { return 'mytn_subdomain_ok' === $k ? $GLOBALS['S'] : ( 'mypl_subdomain_ok' === $k ? $GLOBALS['M'] : ( 'home' === $k ? 'https://web.test' : '' ) ); }
	function update_option() {} function is_ssl() { return true; } function nocache_headers() {} function wp_json_encode( $v ) { return json_encode( $v ); }
	function is_admin() { return false; } function wp_doing_ajax() { return false; } function wp_doing_cron() { return false; }
	function wp_parse_url( $u, $c = -1 ) { return parse_url( $u, $c ); } function untrailingslashit( $s ) { return rtrim( $s, '/' ); }
	function current_user_can() { return 'spravca' === $GLOBALS['K']; } function is_user_logged_in() { return 'nikto' !== $GLOBALS['K']; } function wp_redirect( $u, $s = 302 ) { echo $s, ' ', $u; }
	function mytn_login_url( $u = '' ) { return 'https://web.test/ucet/?spat=' . rawurlencode( $u ); } function my_users_render_auth() {} function mytn_prihlasenie_stranka() { echo 'PRIHLASENIE'; }
	function mytn_planes_smie() { return current_user_can() || ! $GLOBALS['Z']; } function mytn_render( $p = false ) { echo $p ? 'HRA' : 'VLAKY'; } function mytn_editor_render() { echo 'EDITOR'; }
	function mytn_grafikony_render() { echo 'GRAFIKONY'; } function mytn_ochrana_cesta() { return false; } function mytn_novinky_cesta( $p ) { if ( 0 === strpos( $p, '/novinky' ) ) { echo 'NOVINKY'; return true; } return false; }
	function wp_hash( $s ) { return md5( $s ); } function mytn_novinky_cfg() { return array( 'url' => '', 'c' => array() ); }
	foreach ( array( 'mytn_novinky_url', 'mytn_ochrana_url', 'mytn_asset', 'mytn_data', 'mytn_mimoriadnosti', 'rest_url', 'wp_make_link_relative', 'get_current_user_id', 'status_header', 'mytn_okolia', 'mytn_mapa_cfg', 'mytn_ucet_cfg' ) as $f ) { eval( "function $f() { return 'mytn_mimoriadnosti' === '$f' ? array( 'naklad' => 1 ) : null; }" ); } // phpcs:ignore
	foreach ( array( 'esc_html', 'esc_attr', 'esc_url', 'esc_js', 'wp_create_nonce', 'esc_url_raw', 'wp_strip_all_tags', 'admin_url', 'home_url', 'wp_logout_url', 'get_bloginfo', 'language_attributes' ) as $f ) { eval( "function $f( \$s = '' ) { return (string) \$s; }" ); } // phpcs:ignore
	$page = file_get_contents( MYTN_DIR . 'includes/page.php' ); // phpcs:ignore -- zo stránky hry len adresy a smerovač, vykreslenie hry je podstrčené vyššie
	foreach ( array( 'mytn_base_host', 'mytn_hosts', 'mytn_url' ) as $f ) { preg_match( "/^function $f\\(.*?^}/ms", $page, $m ) || exit( "chýba $f" ); eval( $m[0] ); } // phpcs:ignore
	preg_match( "/^add_action\\( 'wp_loaded', function \\(\\) \\{.*?^}, 1 \\);/ms", $page, $m ) || exit( 'chýba smerovač page.php' ); eval( $m[0] ); // phpcs:ignore
	require MYTN_DIR . 'includes/planes.php'; require MYTN_DIR . 'includes/planes-pocasie.php';
	ksort( $A ); ob_start( function ( $o ) { if ( getenv( 'CELE' ) ) { return $o; } return preg_match( '/^(\d+ https:\S+|[A-Z]+)/', $o, $m ) ? $m[1] : ( false !== strpos( $o, 'addEventListener("message"' ) ? 'MOST' : ( false !== strpos( $o, 'Editor počasia' ) ? 'POCASIE' : ( false !== strpos( $o, 'My Planes' ) ? 'MENU' : substr( $o, 0, 200 ) ) ) ); } );
	foreach ( $A as $L ) { foreach ( $L as $f ) { $f(); } } echo 'WEB'; exit; // nikto sa nechytil: stránku ukáže hlavný web
}
$T = 'mytrains.web.test'; $L = 'myplanes.web.test'; $z = 0;
$ide = function ( $h, $p, $k, $s, $m, $zav = '' ) { // ide po presmerovaniach, vráti [ výsledok, posledná adresa, počet presmerovaní, či bolo trvalé 301 na lietadlá ]
	$bol = array(); $n = 0; $trvale = false;
	while ( true ) {
		$o = (string) shell_exec( 'php ' . implode( ' ', array_map( 'escapeshellarg', array( __FILE__, $h, $p, $k, $s, $m, $zav ) ) ) . ' 2>&1' );
		if ( ! preg_match( '#^(\d+) https://([^/]+)(/\S*)?$#', $o, $r ) ) { return array( $o, $h . $p, $n, $trvale ); }
		if ( isset( $bol[ $r[2] . ( $r[3] ?? '/' ) ] ) || ++$n > 6 ) { return array( 'DOOKOLA', $h . $p, $n, $trvale ); }
		$trvale = $trvale || ( '301' === $r[1] && ( $r[2] === $GLOBALS['L'] || false !== strpos( $p, 'planes' ) ) ); $bol[ $h . $p ] = 1; $h = $r[2]; $p = $r[3] ?? '/';
	}
};
foreach ( array(
	// dnes: adresa lietadiel ešte nepotvrdená, nič sa na ňu neprenáša a hra ostáva tam, kde je
	array( 'web.test', '/my-planes', 'spravca', $T, '', '', 'HRA', "$T/my-planes/" ), array( "$T", '/my-planes/', 'nikto', $T, '', '', 'HRA', "$T/my-planes/" ), array( 'web.test', '/planes', 'hrac', $T, '', '', 'HRA', "$T/my-planes/" ),
	array( $L, '/', 'nikto', $T, '', '', 'HRA', "$L/" ), array( $L, '/editor', 'spravca', $T, '', '', 'EDITOR', "$L/editor" ), array( $T, '/my-planes/editor', 'spravca', $T, '', '', 'EDITOR', "$T/my-planes/editor" ), array( $T, '/', 'nikto', $T, '', '', 'VLAKY', "$T/" ),
	array( 'web.test', '/my-planes', 'nikto', '', '', '', 'HRA', 'web.test/my-planes' ), // bez subdomén
	// adresa lietadiel potvrdená: všetko staré prenesie na ňu
	array( 'web.test', '/my-planes', 'spravca', $T, $L, '', 'HRA', "$L/" ), array( 'www.web.test', '/my-planes/?a=1', 'nikto', $T, $L, '', 'HRA', "$L/" ), array( $T, '/my-planes/', 'hrac', $T, $L, '', 'HRA', "$L/" ), array( "vlaky.web.test", '/my-planes', 'nikto', $T, $L, '', 'HRA', "$L/" ),
	array( 'web.test', '/planes/', 'nikto', $T, $L, '', 'HRA', "$L/" ), array( $T, '/planes', 'nikto', $T, $L, '', 'HRA', "$L/" ), array( $L, '/my-planes/', 'nikto', $T, $L, '', 'HRA', "$L/" ), array( $L, '/planes', 'nikto', $T, $L, '', 'HRA', "$L/" ), array( $L, '/index.php', 'nikto', $T, $L, '', 'HRA', "$L/index.php" ),
	array( $L, '/', 'nikto', $T, $L, '1', 'MENU', "$L/" ), array( 'web.test', '/my-planes', 'nikto', $T, $L, '1', 'MENU', "$L/" ), array( $L, '/', 'spravca', $T, $L, '1', 'HRA', "$L/" ), // hra zavretá pre hráčov
	array( $L, '/editor/', 'spravca', $T, $L, '', 'EDITOR', "$L/editor/" ), array( $L, '/editor/pocasie', 'spravca', $T, $L, '', 'POCASIE', "$L/editor/pocasie" ), array( $T, '/my-planes/editor', 'spravca', $T, $L, '', 'EDITOR', "$L/editor/" ), array( 'web.test', '/planes/editor/', 'spravca', $T, $L, '', 'EDITOR', "$L/editor/" ),
	array( $T, '/my-planes/editor/pocasie/', 'spravca', $T, $L, '', 'POCASIE', "$L/editor/pocasie/" ), array( 'web.test', '/planes/pocasie', 'spravca', $T, $L, '', 'POCASIE', "$L/editor/pocasie/" ), array( $L, '/my-planes/editor', 'spravca', $T, $L, '', 'EDITOR', "$L/editor/" ), array( $L, '/planes/pocasie', 'spravca', $T, $L, '', 'POCASIE', "$L/editor/pocasie/" ),
	array( $L, '/editor', 'hrac', $T, $L, '', 'WEB', "$L/editor" ), array( $L, '/editor', 'nikto', $T, $L, '', 'WEB', 'web.test/ucet/?spat=' . rawurlencode( "https://$L/editor/" ) ), // hráč Nenájdené, neprihlásený na prihlásenie s návratom do editora
	array( $L, '/prihlasenie?okno=1', 'nikto', $T, $L, '', 'PRIHLASENIE', "$L/prihlasenie?okno=1" ), array( $L, '/wp-json/my-planes/v1/pocasie', 'nikto', $T, $L, '', 'WEB', "$L/wp-json/my-planes/v1/pocasie" ), array( $L, '/wp-login.php', 'nikto', $T, $L, '', 'WEB', "$L/wp-login.php" ),
	array( $L, '/novinky/', 'nikto', $T, $L, '', 'NOVINKY', "$T/novinky/" ), array( $L, '/grafikony', 'nikto', $T, $L, '', 'GRAFIKONY', "$T/grafikony" ), array( $L, '/hocico', 'nikto', $T, $L, '', 'WEB', 'web.test/hocico' ),
	array( $T, '/my-planes/most', 'nikto', $T, $L, '', 'MOST', "$T/my-planes/most" ), array( $L, '/my-planes/most', 'nikto', $T, $L, '', 'MOST', "$T/my-planes/most" ), array( 'web.test', '/my-planes/most', 'nikto', $T, $L, '', 'WEB', 'web.test/my-planes/most' ),
	array( $T, '/', 'nikto', $T, $L, '', 'VLAKY', "$T/" ), array( $T, '/editor', 'spravca', $T, $L, '', 'EDITOR', "$T/editor" ), array( 'web.test', '/', 'nikto', $T, $L, '', 'WEB', 'web.test/' ), array( 'iny.test', '/my-planes', 'nikto', $T, $L, '', 'WEB', 'iny.test/my-planes' ),
) as $t ) {
	$o = $ide( $t[0], $t[1], $t[2], $t[3], $t[4], $t[5] ); $ok = $o[0] === $t[6] && $o[1] === $t[7] && ! $o[3]; $z += $ok ? 0 : 1;
	echo $ok ? 'ok  ' : 'ZLE ', "$t[0]$t[1] $t[2]" . ( $t[4] ? '' : ' (nepotvrdená)' ) . ( $t[5] ? ' (zavretá)' : '' ) . " → $o[0] na $o[1]" . ( $o[3] ? ', TRVALÉ presmerovanie 301' : '' ) . ( $ok ? '' : "   čakalo sa $t[6] na $t[7]" ) . "\n";
}
echo $z ? "$z chýb\n" : "všetko v poriadku\n"; exit( $z ? 1 : 0 );
