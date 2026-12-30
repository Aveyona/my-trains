<?php
/**
 * Skúška stropu na AI pri skutočnom súbehu: viac procesov PHP naraz nad skutočnou databázou MariaDB. AI je napodobnená, nič nestojí.
 * Sama si spustí dočasnú databázu (treba balíky mariadb-server a php-mysql). Spustenie: php tools/skusky/ai-naraz.php, asi 10 sekúnd.
 */
error_reporting( E_ALL );
$D = $argv[1] ?? sys_get_temp_dir() . '/mytn-naraz-' . getmypid();
define( 'ABSPATH', $D );
class WP_Error {}
class DB {
	public $options = 'wp_options', $m;
	function __construct( $s ) { $this->m = new mysqli( 'localhost', get_current_user_name(), '', '', 0, $s ); $this->m->query( 'CREATE DATABASE IF NOT EXISTS t' ); $this->m->select_db( 't' ); }
	function prepare( $q, ...$a ) { $i = 0; return preg_replace_callback( '/%([ds])/', function ( $z ) use ( &$i, $a ) { $v = $a[ $i++ ]; return 'd' === $z[1] ? (string) (int) $v : "'" . $this->m->real_escape_string( $v ) . "'"; }, $q ); }
	function query( $q ) { $r = $this->m->query( $q ); return true === $r ? $this->m->affected_rows : $r; }
	function get_var( $q ) { return $this->m->query( $q )->fetch_row()[0] ?? null; }
}
function get_current_user_name() { return posix_getpwuid( posix_geteuid() )['name']; }
function add_action() {}
function mytn_zona() { return new DateTimeZone( 'Europe/Bratislava' ); }
function get_option( $k, $d = false ) { return 'mhr_web_usage' === $k ? $GLOBALS['U'] ?? array() : $d; }
function wp_date( $f ) { return date( $f ); }
function is_wp_error( $x ) { return $x instanceof WP_Error; }
function mhr_opt() { return array( 'text_model' => 'm' ); }
function mhr_gemini( $s, $u, $m, $x, $j, $c, $me ) { usleep( 200000 ); $GLOBALS['U'][ wp_date( 'Y-m-d' ) . '|text|' . $me['uid'] . '||m' ] = array( 1, 2000, 600 ); file_put_contents( ABSPATH . '/volania', 'x', FILE_APPEND | LOCK_EX ); return 'ok'; }
require dirname( __DIR__, 2 ) . '/includes/hermes-ai.php';

if ( isset( $argv[2] ) ) { // jeden hráč: čaká na spoločný štart
	$wpdb = new DB( "$D/s" );
	while ( microtime( true ) < (float) $argv[4] ) { usleep( 200 ); }
	if ( 'misie' === $argv[2] ) {
		$q = mytn_ai_rezervuj( 'misie' );
		echo $q ? 'M' : '-';
	} elseif ( mytn_ai_otazka( (int) $argv[3], (int) $argv[5] ) ) {
		$r = mytn_ai_volaj( 'chat', 's', 'u', 900, false, (int) $argv[3] );
		if ( null === $r ) { mytn_ai_otazka_spat( (int) $argv[3] ); }
		echo null === $r ? '-' : 'C';
	} else {
		echo 'L';
	}
	exit;
}
mkdir( $D );
$u = get_current_user_name();
exec( 'mariadb-install-db --no-defaults --auth-root-authentication-method=normal --user=' . $u . " --datadir=$D/d 2>&1", $o, $e );
$db = proc_open( "exec mariadbd --no-defaults --user=$u --datadir=$D/d --socket=$D/s --pid-file=$D/p --skip-networking --skip-grant-tables", array( 1 => array( 'file', "$D/log", 'w' ), 2 => array( 'file', "$D/log", 'a' ) ), $x );
for ( $i = 0; $i < 100 && ! file_exists( "$D/s" ); $i++ ) { usleep( 100000 ); }
$wpdb = new DB( "$D/s" );
$wpdb->query( "CREATE TABLE wp_options (option_id bigint unsigned AUTO_INCREMENT PRIMARY KEY, option_name varchar(191) NOT NULL DEFAULT '', option_value longtext NOT NULL, autoload varchar(20) NOT NULL DEFAULT 'yes', UNIQUE KEY option_name (option_name)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4" );
$zle = 0;
$over = function ( $co, $ma, $je ) use ( &$zle ) { $zle += $ma === $je ? 0 : 1; echo $ma === $je ? 'ok   ' : 'ZLE  ', $co, ': ', json_encode( $je ), $ma === $je ? '' : ' má byť ' . json_encode( $ma ), "\n"; };
$stav = function ( $chat, $misie ) use ( $wpdb, $D ) { $wpdb->query( 'DELETE FROM wp_options' ); foreach ( array( 'chat' => $chat, 'misie' => $misie ) as $k => $v ) { $wpdb->query( $wpdb->prepare( "INSERT INTO wp_options (option_name, option_value) VALUES (%s, %d)", mytn_ai_kluc( $k ), (int) round( $v * 1e6 ) ) ); } @unlink( "$D/volania" ); };
$naraz = function ( $L ) use ( $D ) { // zoznam array( druh, hráč, denný limit ), vráti výsledky dokopy
	$t = microtime( true ) + 0.6;
	$P = array_map( fn( $q ) => popen( implode( ' ', array_map( 'escapeshellarg', array( PHP_BINARY, __FILE__, $D, $q[0], (string) $q[1], (string) $t, (string) $q[2] ) ) ), 'r' ), $L );
	$o = implode( '', array_map( 'stream_get_contents', $P ) );
	array_map( 'pclose', $P );
	return count_chars( $o, 1 );
};
$volania = fn() => (int) @filesize( "$D/volania" );
for ( $k = 1; $k <= 3; $k++ ) {
	clearstatcache();
	$stav( 3.16, 0 );
	$naraz( array_map( fn( $i ) => array( 'chat', $i, 10 ), range( 1, 12 ) ) );
	$over( "12 hráčov naraz, miesto na dve otázky ($k)", array( 2, 3.175 ), array( $volania(), mytn_ai_minute_usd( 'chat' ) ) );
	clearstatcache();
	$stav( 0, 0 );
	$naraz( array_fill( 0, 12, array( 'chat', 7, 3 ) ) );
	$over( "jeden hráč 12 otázok naraz, limit 3 ($k)", array( 3, 3 ), array( $volania(), mytn_ai_otazok( 7 ) ) );
	$stav( 2.95, 1.75 ); // do 5 $ chýba 0,30: jedna výroba misií, chat smie len po odloženú časť
	$r = $naraz( array_merge( array_fill( 0, 6, array( 'misie', 0, 0 ) ), array_map( fn( $i ) => array( 'chat', $i, 10 ), range( 1, 12 ) ) ) );
	$s = mytn_ai_minute_usd( 'chat' ) + mytn_ai_minute_usd( 'misie' );
	$over( "misie a chat naraz, spolu najviac 5 $ ($k), minuté " . $s, true, $s <= 5 && ( $r[ ord( 'M' ) ] ?? 0 ) <= 1 );
}
proc_terminate( $db );
proc_close( $db );
exec( 'rm -rf -- ' . escapeshellarg( $D ) );
echo $zle ? "\nCHYBY: $zle\n" : "\nvšetko v poriadku\n";
exit( $zle ? 1 : 0 );
