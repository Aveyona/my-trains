<?php
/** Spoločný základ skúšok servera: napodobnený WordPress, databáza v pamäti a funkcie over() a rest(). Samostatne sa nespúšťa. */
error_reporting( E_ALL & ~E_DEPRECATED );
ini_set( 'serialize_precision', getenv( 'PRESNOST' ) ?: '100' ); // tak to má hosting: 0.051 zapíše na 55 znakov, čo sa nemusí zmestiť do stĺpca
define( 'ABSPATH', sys_get_temp_dir() . '/mytn-skuska/' );
defined( 'MYTN_DIR' ) || define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' );
define( 'MYTN_URL', 'https://example.com/' );
define( 'MYTN_VERSION', 'skuska' );
define( 'HOUR_IN_SECONDS', 3600 );
define( 'DAY_IN_SECONDS', 86400 );
define( 'ARRAY_A', 'ARRAY_A' );
foreach ( array( 'wp-admin/includes/upgrade.php' ) as $f ) {
	@mkdir( dirname( ABSPATH . $f ), 0777, true );
	file_put_contents( ABSPATH . $f, '<?php' );
}
$OPT = array( 'mytn_vycvik_nast' => array( 'zap' => 0, 'kolok' => 0, 'kolokv' => 0 ) ); // zámok výcviku a kolok skúša vycvik.php
$META = array();
$TR = array();
defined( 'DB_NAME' ) || define( 'DB_NAME', 'skuska' );
class WP_Error { public $c, $m; function __construct( $c = '', $m = '', $d = null ) { $this->c = $c; $this->m = $m; } function get_error_message() { return $this->m; } }
class WP_REST_Request { public $b; function __construct( $b ) { $this->b = json_encode( $b ); } function get_body() { return $this->b; } }
class DB {
	public $dlz = array(), $dlhe = array(); // dĺžky stĺpcov varchar a zápisy, ktoré sa nezmestili
	/** WordPress zápis, ktorý sa do stĺpca nezmestí, celý odmietne a vráti false. */
	function zmesti( $t, $d ) { foreach ( $d as $k => $v ) { if ( is_string( $v ) && isset( $this->dlz[ $t ][ $k ] ) && mb_strlen( $v ) > $this->dlz[ $t ][ $k ] ) { $this->dlhe[] = "$t.$k: " . mb_strlen( $v ) . ' z ' . $this->dlz[ $t ][ $k ] . ' znakov ' . $v; return false; } } return true; }
	public $prefix = 'wp_', $users = 'wp_users', $options = 'wp_options', $usermeta = 'wp_usermeta', $insert_id = 0, $last_error = '', $p;
	function __construct() { $this->p = new PDO( 'sqlite::memory:' ); $this->p->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION ); $this->p->sqliteCreateFunction( 'GREATEST', 'max' ); $this->p->sqliteCreateFunction( 'CONCAT', fn( ...$a ) => implode( '', $a ) ); $this->p->sqliteCreateFunction( 'GET_LOCK', fn() => 1 ); $this->p->sqliteCreateFunction( 'RELEASE_LOCK', fn() => 1 ); $this->p->sqliteCreateFunction( 'IF', fn( $a, $b, $c ) => $a ? $b : $c ); }
	function get_charset_collate() { return ''; }
	function prepare( $q, ...$a ) { $a = isset( $a[0] ) && is_array( $a[0] ) ? $a[0] : $a; $i = 0; return preg_replace_callback( '/%([dsf])/', function ( $m ) use ( &$i, $a ) { $v = $a[ $i++ ]; return 's' === $m[1] ? $this->p->quote( (string) $v ) : ( 'd' === $m[1] ? (int) $v : (float) $v ); }, $q ); }
	function query( $q ) { $q = str_replace( array( 'INSERT IGNORE', 'UPDATE IGNORE', 'START TRANSACTION' ), array( 'INSERT OR IGNORE', 'UPDATE OR IGNORE', 'BEGIN' ), $q ); try { return $this->p->exec( $q ); } catch ( Exception $e ) { return $this->zle( $e, $q ); } }
	function zle( $e, $q ) { if ( ! str_contains( $e->getMessage(), 'no such table' ) && ! str_contains( $e->getMessage(), 'already exists' ) ) { echo 'SQL: ', $e->getMessage(), ' ', substr( $q, 0, 160 ), "\n"; } return false; }
	function esc_like( $t ) { return addcslashes( $t, '_%\\' ); }
	function get_results( $q ) { if ( str_starts_with( $q, 'SHOW ' ) ) { return array(); } try { return $this->p->query( $q )->fetchAll( PDO::FETCH_OBJ ); } catch ( Exception $e ) { $this->zle( $e, $q ); return array(); } }
	function get_row( $q ) { return $this->get_results( $q )[0] ?? null; }
	function get_var( $q ) { $r = $this->get_row( $q ); return $r ? array_values( (array) $r )[0] : null; }
	function get_col( $q ) { return array_map( fn( $r ) => array_values( (array) $r )[0], $this->get_results( $q ) ); }
	function h( $v ) { return null === $v ? 'NULL' : ( is_int( $v ) || is_float( $v ) ? $v : $this->p->quote( (string) $v ) ); }
	function insert( $t, $d ) { if ( ! $this->zmesti( $t, $d ) ) { return false; } $r = $this->query( "INSERT INTO $t (" . implode( ',', array_keys( $d ) ) . ') VALUES (' . implode( ',', array_map( array( $this, 'h' ), $d ) ) . ')' ); $this->insert_id = (int) $this->p->lastInsertId(); return $r; }
	function replace( $t, $d ) { return ! $this->zmesti( $t, $d ) ? false : $this->query( "REPLACE INTO $t (" . implode( ',', array_keys( $d ) ) . ') VALUES (' . implode( ',', array_map( array( $this, 'h' ), $d ) ) . ')' ); }
	function kde( $w, $s ) { return implode( $s, array_map( fn( $k, $v ) => "$k = " . $this->h( $v ), array_keys( $w ), $w ) ); }
	function update( $t, $d, $w ) { return ! $this->zmesti( $t, $d ) ? false : $this->query( "UPDATE $t SET " . $this->kde( $d, ', ' ) . ' WHERE ' . $this->kde( $w, ' AND ' ) ); }
	function delete( $t, $w ) { return $this->query( "DELETE FROM $t WHERE " . $this->kde( $w, ' AND ' ) ); }
}
$wpdb = new DB();
register_shutdown_function( function () { global $wpdb; foreach ( array_unique( array_map( fn( $q ) => substr( $q, 0, 260 ), $wpdb->dlhe ) ) as $q ) { fwrite( STDERR, 'NEZMESTÍ SA ' . $q . "\n" ); } } ); // zápis, ktorý by databáza odmietla
$wpdb->query( 'CREATE TABLE wp_options (option_name TEXT PRIMARY KEY, option_value TEXT, autoload TEXT)' );
function dbDelta( $q ) { global $wpdb; $q = is_array( $q ) ? $q : array( $q ); foreach ( $q as $s ) { if ( preg_match( '/TABLE (?:IF NOT EXISTS )?(\w+)/', $s, $x ) && preg_match_all( '/^\s*(\w+) (?:var)?char\((\d+)\)/m', $s, $y ) ) { $wpdb->dlz[ $x[1] ] = array_combine( $y[1], array_map( 'intval', $y[2] ) ); } } if ( isset( $wpdb->mysql ) ) { foreach ( $q as $s ) { $wpdb->query( $s ); } return; } foreach ( $q as $s ) { $s = preg_replace( array( '/\bbigint\(\d+\) unsigned NOT NULL AUTO_INCREMENT/', '/,\s*PRIMARY KEY\s+\(id\)/', '/,\s*(UNIQUE )?KEY [^\n]*?\)(?=,|\s*\n)/', '/unsigned/' ), array( 'integer PRIMARY KEY AUTOINCREMENT', '', '', '' ), $s ); $wpdb->query( $s ); } }
function get_option( $k, $d = false ) { global $OPT, $wpdb; return $OPT[ $k ] ?? ( str_starts_with( $k, 'mytn_sutaz_v_' ) ? $wpdb->get_var( "SELECT option_value FROM wp_options WHERE option_name = '$k'" ) : null ) ?? $d; }
function update_option( $k, $v ) { global $OPT; $OPT[ $k ] = $v; return true; }
if ( ! function_exists( 'user_can' ) ) { function user_can() { return false; } } // nikto nie je správca, kým si to skúška neurčí sama
function get_user_meta( $u, $k = '', $s = false ) { global $META; if ( '' === $k ) { return array_map( fn( $v ) => array( $v ), $META[ $u ] ?? array() ); } return $META[ $u ][ $k ] ?? ( $s ? '' : array() ); }
function update_user_meta( $u, $k, $v ) { global $META; $META[ $u ][ $k ] = $v; return true; }
function delete_user_meta( $u, $k ) { global $META; $j = isset( $META[ $u ][ $k ] ); unset( $META[ $u ][ $k ] ); return $j; }
function get_transient( $k ) { global $TR; return $TR[ $k ] ?? false; }
function set_transient( $k, $v ) { global $TR; $TR[ $k ] = $v; return true; }
function delete_transient( $k ) { global $TR; unset( $TR[ $k ] ); return true; }
if ( ! function_exists( 'get_current_user_id' ) ) { function get_current_user_id() { return 1; } }
function get_userdata( $u ) { return (object) array( 'ID' => $u, 'display_name' => $GLOBALS['MENA'][ $u ] ?? 'Hráč ' . $u, 'user_login' => 'h' . $u, 'user_registered' => $GLOBALS['REG'][ $u ] ?? '2027-01-05 10:00:00' ); }
function cache_users( $u ) {}
function is_wp_error( $x ) { return $x instanceof WP_Error; }
function wp_json_encode( $x, $f = 0 ) { return json_encode( $x, $f ); }
function __return_true() { return true; }
$INIT = array();
function sanitize_key( $s ) { return preg_replace( '/[^a-z0-9_\-]/', '', strtolower( (string) $s ) ); }
function add_action( $k, $f, $p = 10 ) { global $INIT; if ( 'init' === $k && $f instanceof Closure ) { $INIT[ $p ][] = $f; } }
foreach ( array( 'add_action', 'add_filter', 'add_shortcode', 'register_activation_hook', 'register_deactivation_hook', 'do_action', 'wp_next_scheduled', 'wp_schedule_event', 'wp_cache_get', 'wp_cache_set', 'wp_cache_delete', 'is_admin', 'current_user_can' ) as $f ) {
	if ( ! function_exists( $f ) ) { eval( "function $f() { return false; }" ); }
}
if ( ! function_exists( 'add_user_meta' ) ) { function add_user_meta( $u, $k, $v, $j = false ) { if ( $j && ! in_array( get_user_meta( $u, $k, true ), array( '', null, false, array() ), true ) ) { return false; } update_user_meta( $u, $k, $v ); return true; } }
function wp_slash( $x ) { return $x; }
if ( ! function_exists( 'wp_salt' ) ) { eval( 'function wp_salt() { return "skuska"; }' ); }
function sanitize_textarea_field( $s ) { return trim( strip_tags( (string) $s ) ); }
if ( ! function_exists( 'apply_filters' ) ) { function apply_filters( $k, $v ) { return $v; } }
function sanitize_text_field( $s ) { return trim( strip_tags( (string) $s ) ); }
function wp_strip_all_tags( $s ) { return strip_tags( (string) $s ); }
function wp_date( $f, $t = null ) { return gmdate( $f, $t ?? time() ); }
function current_time( $t ) { return 'timestamp' === $t ? time() : gmdate( 'Y-m-d H:i:s' ); }
function wp_timezone() { return new DateTimeZone( 'Europe/Bratislava' ); }
foreach ( explode( ' ', 'stanice posun supravy depo peniaze garaz znacky online misie grafikon preteky sutaz statistika karta udalosti misie-editor havarie nehody vozne odtiahni mimoriadnosti kariera tresty dychova-skuska rusnovodici vycvik psychotesty opotrebenie spolocne pomoc misie-stanic navrat zamknute zmena zaznam rozhodca trasa rebricek upozornenia tester pozemky podiely sprievodca dvaja opravar pancier korytnica cadca cierna handlova ocel silo krmiva mondi svit hricov teplaren kostolany rampova ladce prekladisko automobilka pila sklad-pb magnezitka depa-trencin pila vykres turany vojna fanusikovia karci zachrana drezina-misie sypky farmy zlato bane priemysel korytnica-kupele letiska letisko-liskova planes-let stadiony stavky letiska-jazdy letiska-vlak auto bana-misie restart banka centrala centrala-misie obchod kupaliska rdepa cukrovar kosice-dvaja kosice-nakladna krompachy kysak hnojiva liehovar opravovne puchov sladovna srot strojarne tsk varin vkostolany zilina zlatovce-silo urad psychiatria policia policia-misie policia-pokuty policia-zbran sucany trafo posun-dvaja misie-majetok pezinok dynamitka teplaren-nm leopoldov nove-mesto piestany devinska raca trnava trnava-zapad kufor biznis bohati nakupy pokracovanie' ) as $f ) {
	if ( 'auto' === $f && defined( 'BEZ_AUTA' ) ) { // skúška si polohu auta dáva sama
		continue;
	}
	require_once MYTN_DIR . "includes/$f.php";
}
foreach ( get_defined_functions()['user'] as $f ) {
	if ( preg_match( '/^mytn_\w*install$/', $f ) && ! ( new ReflectionFunction( $f ) )->getNumberOfRequiredParameters() ) { try { $f(); } catch ( Error $e ) { continue; } } // spoločná inštalácia volá aj časti, ktoré tu nie sú
}

$st = mytn_stanice_siet();
$zle = 0;
function over( $co, $ma, $je ) { global $zle; $ok = $ma === $je; $zle += $ok ? 0 : 1; echo $ok ? 'ok   ' : 'ZLE  ', $co, ': ', json_encode( $je ), $ok ? '' : ' má byť ' . json_encode( $ma ), "\n"; }
/** hráč kúpi podnik alebo depo, ktoré odomyká misie ( includes/misie-majetok.php ); bez $ids všetky */
function podnik( $ids = null, $u = 1 ) { global $wpdb; foreach ( mytn_mj_vazby() as $V ) { foreach ( $V as $q ) { if ( null !== $ids && ! in_array( $q['id'], (array) $ids, true ) ) { continue; } $k = 'rdepo' === $q['druh'] ? 'rdepo' : 'podnik'; $t = 'rdepo' === $k ? mytn_rdp_tab() : mytn_prm_tab(); $w = array( $k => $q['id'], 'user_id' => $u ); $wpdb->delete( $t, $w ); $wpdb->insert( $t, $w + array( 'plat' => 1 ) ); } } }
function rest( $b ) { $r = mytn_misia_rest( new WP_REST_Request( $b ) ); if ( is_wp_error( $r ) ) { echo 'odpoveď: ', $r->m, "\n"; } return $r; }
