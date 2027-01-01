<?php
// Vykreslí stránku /my-planes skutočným súborom includes/planes.php s náhradami funkcií WordPressu. php tools/skusky/my-planes.php [hrac] [obsadene] [cesta] [host]
error_reporting( E_ALL ); $A = array_slice( $argv, 1 ); define( 'ABSPATH', '/' ); define( 'MYTN_VERSION', 't' ); define( 'MYTN_URL', '/' );
$_SERVER['REQUEST_URI'] = $A[2] ?? '/my-planes/'; $_SERVER['HTTP_HOST'] = $A[3] ?? 'hra.test'; $HOOK = null;
$wpdb = new class( ! empty( $A[1] ) ) { public $posts = 'wp_posts'; private $o; function __construct( $o ) { $this->o = $o; } function get_var( $q ) { return $this->o ? 5 : null; } };
function add_action( $n, $f ) { global $HOOK; $HOOK = $f; } function is_admin() { return false; } function wp_doing_ajax() { return false; } function wp_doing_cron() { return false; } function wp_parse_url( $u, $c ) { return parse_url( $u, $c ); }
function untrailingslashit( $s ) { return rtrim( $s, '/' ); } function mytn_base_host() { return 'hra.test'; } function mytn_url() { return 'https://mytrains.hra.test/'; } function mytn_ochrana_url() { return '#'; } function mytn_asset( $f ) { return '/assets/' . $f; }
function get_current_user_id() { global $A; return empty( $A[0] ) ? 0 : 1; } function mytn_meno() { return 'Skúšobný hráč'; } function mytn_profil() { return array( 'xp' => 10, 'od' => 0, 'do' => 100, 'uroven' => 1, 'peniaze' => 83155, 'misie' => 0, 'km' => 0 ); } function mytn_ucet_cfg() { return array( 'odhlas' => 'zle', 'ucet' => '#ucet' ); } function wp_logout_url( $u ) { return '/odhlas?a=1&amp;redirect_to=' . rawurlencode( $u ); }
function nocache_headers() {} function status_header() {} function esc_html( $s ) { return htmlspecialchars( $s ); } function esc_attr( $s ) { return htmlspecialchars( $s ); } function esc_url( $s ) { return htmlspecialchars( $s ); } function wp_json_encode( $a, $f = 0 ) { return json_encode( $a, $f ); }
require __DIR__ . '/../../includes/planes.php'; $HOOK(); echo 'NEOBSLÚŽENÉ';
