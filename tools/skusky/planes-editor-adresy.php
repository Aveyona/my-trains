<?php
/** Skúška adries editora My Planes bez WordPressu: php tools/skusky/planes-editor-adresy.php */
if ( isset( $argv[1] ) ) { // jedna požiadavka: hostiteľ, cesta, kto, subdoména
	define( 'ABSPATH', '/' ); define( 'MYTN_VERSION', 't' ); define( 'MYTN_VIETOR_MR', 1 );
	list( , $H, $P, $K, $S ) = $argv; $_SERVER['HTTP_HOST'] = $H; $_SERVER['REQUEST_URI'] = $P; $A = array();
	function add_action( $k, $f, $p = 10 ) { if ( 'wp_loaded' === $k ) { $GLOBALS['A'][] = $f; } } function add_filter() {}
	function get_option( $k ) { return 'mytn_subdomain_ok' === $k ? $GLOBALS['S'] : ''; }
	function is_admin() { return false; } function wp_doing_ajax() { return false; } function wp_doing_cron() { return false; }
	function wp_parse_url( $u, $c ) { return parse_url( $u, $c ); } function untrailingslashit( $s ) { return rtrim( $s, '/' ); }
	function current_user_can() { return 'spravca' === $GLOBALS['K']; } function is_user_logged_in() { return 'nikto' !== $GLOBALS['K']; }
	function wp_redirect( $u ) { echo $u; } function mytn_editor_render() { echo 'EDITOR'; }
	function mytn_hosts() { return array( 'hra.test' ); } function mytn_base_host() { return 'web.test'; } function mytn_url() { return 'https://' . ( $GLOBALS['S'] ? $GLOBALS['S'] : 'web.test/trains' ) . '/'; }
	function mytn_login_url( $s ) { return 'PRIHLAS ' . $s; } function mytn_data() {} function mytn_okolia() {} function mytn_mapa_cfg() {} function mytn_asset() {}
	require dirname( __DIR__, 2 ) . '/includes/planes-pocasie.php';
	foreach ( $A as $f ) { $f(); }
	exit;
}
$E = 'https://hra.test/my-planes/editor/'; $z = 0;
foreach ( array(
	array( 'web.test', '/my-planes/editor', 'spravca', 'hra.test', $E ), array( 'web.test', '/my-planes/editor/?a=1', 'spravca', 'hra.test', $E ), array( 'www.web.test', '/my-planes/editor/', 'spravca', 'hra.test', $E ),
	array( 'web.test', '/planes/editor', 'spravca', 'hra.test', $E ), array( 'web.test', '/planes/editor/', 'spravca', 'hra.test', $E ), array( 'hra.test', '/planes/editor', 'spravca', 'hra.test', $E ), array( 'hra.test', '/planes/editor/pocasie/', 'spravca', 'hra.test', $E . 'pocasie/' ), array( 'hra.test', '/planes/pocasie', 'spravca', 'hra.test', $E . 'pocasie/' ),
	array( 'web.test', '/my-planes/editor/pocasie', 'spravca', 'hra.test', $E . 'pocasie/' ), array( 'web.test', '/planes/pocasie/', 'spravca', 'hra.test', $E . 'pocasie/' ),
	array( 'hra.test', '/my-planes/editor', 'spravca', 'hra.test', 'EDITOR' ), array( 'hra.test', '/my-planes/editor/', 'spravca', 'hra.test', 'EDITOR' ), // cieľ už nepresmeruje
	array( 'web.test', '/my-planes/editor', 'nikto', 'hra.test', 'PRIHLAS ' . $E ), array( 'hra.test', '/planes/editor/', 'nikto', 'hra.test', 'PRIHLAS ' . $E ),
	array( 'web.test', '/my-planes/editor', 'hrac', 'hra.test', '' ), array( 'web.test', '/my-planes', 'spravca', 'hra.test', '' ), array( 'web.test', '/my-planes/editory', 'spravca', 'hra.test', '' ),
	array( 'web.test', '/planes/editor', 'spravca', '', 'https://web.test/my-planes/editor/' ), array( 'web.test', '/my-planes/editor/', 'spravca', '', 'EDITOR' ), // bez subdomény
) as $t ) {
	$o = (string) shell_exec( 'php ' . implode( ' ', array_map( 'escapeshellarg', array( __FILE__, $t[0], $t[1], $t[2], $t[3] ) ) ) );
	$ok = $o === $t[4]; $z += $ok ? 0 : 1;
	echo $ok ? 'ok  ' : 'ZLE ', "$t[0]$t[1] $t[2] → $o\n";
}
echo $z ? "$z chýb\n" : "všetko v poriadku\n"; exit( $z ? 1 : 0 );
