<?php
/** Skúška adries hry My Planes bez WordPressu (/my-planes, stará /planes): php tools/skusky/my-planes-adresy.php, asi 1 s */
if ( isset( $argv[1] ) ) { // jedna požiadavka: hostiteľ, cesta, kto, subdoména
	define( 'ABSPATH', '/' ); define( 'MYTN_VERSION', 't' ); define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' ); define( 'MYTN_URL', '/' );
	list( , $H, $P, $K, $S ) = $argv; $_SERVER['HTTP_HOST'] = $H; $_SERVER['REQUEST_URI'] = $P; $A = array();
	$wpdb = new class() { public $posts = 'p'; function get_var( $q ) { return null; } };
	function add_action( $k, $f, $p = 10 ) { if ( 'wp_loaded' === $k ) { $GLOBALS['A'][ $p ] = $f; } } function add_filter() {}
	function get_option( $k ) { return 'mytn_subdomain_ok' === $k ? $GLOBALS['S'] : ''; } function update_option() {} function is_ssl() { return true; } function nocache_headers() {}
	function is_admin() { return false; } function wp_doing_ajax() { return false; } function wp_doing_cron() { return false; }
	function wp_parse_url( $u, $c = -1 ) { return parse_url( $u, $c ); } function untrailingslashit( $s ) { return rtrim( $s, '/' ); }
	function current_user_can() { return 'spravca' === $GLOBALS['K']; } function wp_redirect( $u ) { echo $u; } function mytn_login_url( $u ) { echo 'MENU ' . $u; exit; }
	function wp_hash( $s ) { return md5( $s ); } function mytn_novinky_cfg() { return array( 'url' => 'https://hra.test/novinky', 'c' => array( array( 't' => 'Novinka', 'p' => 'Popis', 'u' => 'https://hra.test/novinky/a' ) ) ); } function mytn_base_host() { return 'web.test'; } function mytn_hosts() { return array( 'hra.test', 'vlaky.test' ); } function mytn_planes_smie() { return current_user_can(); } function mytn_render( $p = false ) { echo $p ? 'HRA' : 'VLAKY'; }
	foreach ( array( 'mytn_url', 'mytn_novinky_url', 'mytn_ochrana_url', 'mytn_asset', 'mytn_data', 'mytn_mimoriadnosti', 'rest_url', 'wp_make_link_relative', 'get_current_user_id', 'status_header' ) as $f ) { eval( "function $f() { return 'mytn_mimoriadnosti' === '$f' ? array( 'naklad' => 1 ) : null; }" ); } // phpcs:ignore
	require MYTN_DIR . 'includes/planes.php'; ksort( $A ); foreach ( $A as $f ) { $f(); } exit;
}
$H = 'https://hra.test/my-planes/'; $W = 'https://web.test/my-planes/'; $z = 0;
foreach ( array(
	array( 'web.test', '/my-planes', 'spravca', 'hra.test', $H ), array( 'www.web.test', '/my-planes/?a=1', 'spravca', 'hra.test', $H ), array( 'hra.test', '/my-planes/', 'spravca', 'hra.test', 'HRA' ), array( 'vlaky.test', '/my-planes', 'spravca', 'hra.test', $H ),
	array( 'web.test', '/planes/', 'spravca', 'hra.test', $H ), array( 'hra.test', '/planes', 'spravca', 'hra.test', $H ), array( 'web.test', '/planes', 'nikto', 'hra.test', $W ), array( 'hra.test', '/planes', 'nikto', 'hra.test', $H ),
	array( 'web.test', '/my-planes/', 'nikto', 'hra.test', 'MENU ' . $W ), array( 'hra.test', '/my-planes/', 'nikto', 'hra.test', 'MENU ' . $H ), // správca prihlásený len na jednej adrese sa nesmie točiť dookola
	array( 'web.test', '/my-planes/', 'spravca', '', 'HRA' ), array( 'web.test', '/planes', 'spravca', '', $W ), // bez subdomény
	array( 'web.test', '/my-planes/editor', 'spravca', 'hra.test', '' ), array( 'web.test', '/planes/editor', 'spravca', 'hra.test', '' ), array( 'iny.test', '/my-planes', 'spravca', 'hra.test', '' ),
) as $t ) {
	$o = (string) shell_exec( 'php ' . implode( ' ', array_map( 'escapeshellarg', array( __FILE__, $t[0], $t[1], $t[2], $t[3] ) ) ) . ' 2>&1' );
	$ok = $o === $t[4]; $z += $ok ? 0 : 1;
	echo $ok ? 'ok  ' : 'ZLE ', "$t[0]$t[1] $t[2] → $o\n";
}
echo $z ? "$z chýb\n" : "všetko v poriadku\n"; exit( $z ? 1 : 0 );
