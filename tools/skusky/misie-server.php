<?php
/**
 * Prijme a dokončí misie na skutočnom kóde servera s napodobneným WordPressom a databázou v pamäti a skontroluje násobok obtiažnosti.
 * Spustenie z priečinka my-trains: php tools/skusky/misie-server.php (treba pdo_sqlite)
 */
error_reporting( E_ALL & ~E_DEPRECATED );
define( 'ABSPATH', sys_get_temp_dir() . '/mytn-skuska/' );
define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' );
define( 'MYTN_URL', 'https://example.com/' );
define( 'MYTN_VERSION', 'skuska' );
define( 'HOUR_IN_SECONDS', 3600 );
define( 'DAY_IN_SECONDS', 86400 );
define( 'ARRAY_A', 'ARRAY_A' );
foreach ( array( 'wp-admin/includes/upgrade.php' ) as $f ) {
	@mkdir( dirname( ABSPATH . $f ), 0777, true );
	file_put_contents( ABSPATH . $f, '<?php' );
}
$OPT = array();
$META = array();
$TR = array();
class WP_Error { public $c, $m; function __construct( $c = '', $m = '', $d = null ) { $this->c = $c; $this->m = $m; } function get_error_message() { return $this->m; } }
class WP_REST_Request { public $b; function __construct( $b ) { $this->b = json_encode( $b ); } function get_body() { return $this->b; } }
class DB {
	public $prefix = 'wp_', $users = 'wp_users', $usermeta = 'wp_usermeta', $insert_id = 0, $last_error = '', $p;
	function __construct() { $this->p = new PDO( 'sqlite::memory:' ); $this->p->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION ); $this->p->sqliteCreateFunction( 'GREATEST', 'max' ); $this->p->sqliteCreateFunction( 'IF', fn( $a, $b, $c ) => $a ? $b : $c ); }
	function get_charset_collate() { return ''; }
	function prepare( $q, ...$a ) { $a = isset( $a[0] ) && is_array( $a[0] ) ? $a[0] : $a; $i = 0; return preg_replace_callback( '/%([dsf])/', function ( $m ) use ( &$i, $a ) { $v = $a[ $i++ ]; return 's' === $m[1] ? $this->p->quote( (string) $v ) : ( 'd' === $m[1] ? (int) $v : (float) $v ); }, $q ); }
	function query( $q ) { $q = str_replace( 'INSERT IGNORE', 'INSERT OR IGNORE', $q ); try { return $this->p->exec( $q ); } catch ( Exception $e ) { return $this->zle( $e, $q ); } }
	function zle( $e, $q ) { if ( ! str_contains( $e->getMessage(), 'no such table' ) && ! str_contains( $e->getMessage(), 'already exists' ) ) { echo 'SQL: ', $e->getMessage(), ' ', substr( $q, 0, 160 ), "\n"; } return false; }
	function get_results( $q ) { try { return $this->p->query( $q )->fetchAll( PDO::FETCH_OBJ ); } catch ( Exception $e ) { $this->zle( $e, $q ); return array(); } }
	function get_row( $q ) { return $this->get_results( $q )[0] ?? null; }
	function get_var( $q ) { $r = $this->get_row( $q ); return $r ? array_values( (array) $r )[0] : null; }
	function get_col( $q ) { return array_map( fn( $r ) => array_values( (array) $r )[0], $this->get_results( $q ) ); }
	function h( $v ) { return null === $v ? 'NULL' : ( is_int( $v ) || is_float( $v ) ? $v : $this->p->quote( (string) $v ) ); }
	function insert( $t, $d ) { $r = $this->query( "INSERT INTO $t (" . implode( ',', array_keys( $d ) ) . ') VALUES (' . implode( ',', array_map( array( $this, 'h' ), $d ) ) . ')' ); $this->insert_id = (int) $this->p->lastInsertId(); return $r; }
	function replace( $t, $d ) { return $this->query( "REPLACE INTO $t (" . implode( ',', array_keys( $d ) ) . ') VALUES (' . implode( ',', array_map( array( $this, 'h' ), $d ) ) . ')' ); }
	function kde( $w, $s ) { return implode( $s, array_map( fn( $k, $v ) => "$k = " . $this->h( $v ), array_keys( $w ), $w ) ); }
	function update( $t, $d, $w ) { return $this->query( "UPDATE $t SET " . $this->kde( $d, ', ' ) . ' WHERE ' . $this->kde( $w, ' AND ' ) ); }
	function delete( $t, $w ) { return $this->query( "DELETE FROM $t WHERE " . $this->kde( $w, ' AND ' ) ); }
}
$wpdb = new DB();
function dbDelta( $q ) { global $wpdb; $q = is_array( $q ) ? $q : array( $q ); foreach ( $q as $s ) { $s = preg_replace( array( '/\bbigint\(\d+\) unsigned NOT NULL AUTO_INCREMENT/', '/,\s*PRIMARY KEY\s+\(id\)/', '/,\s*(UNIQUE )?KEY [^\n]*?\)(?=,|\s*\n)/', '/unsigned/' ), array( 'integer PRIMARY KEY AUTOINCREMENT', '', '', '' ), $s ); $wpdb->query( $s ); } }
function get_option( $k, $d = false ) { global $OPT; return $OPT[ $k ] ?? $d; }
function update_option( $k, $v ) { global $OPT; $OPT[ $k ] = $v; return true; }
function get_user_meta( $u, $k = '', $s = false ) { global $META; return $META[ $u ][ $k ] ?? ( $s ? '' : array() ); }
function update_user_meta( $u, $k, $v ) { global $META; $META[ $u ][ $k ] = $v; return true; }
function delete_user_meta( $u, $k ) { global $META; $j = isset( $META[ $u ][ $k ] ); unset( $META[ $u ][ $k ] ); return $j; }
function get_transient( $k ) { global $TR; return $TR[ $k ] ?? false; }
function set_transient( $k, $v ) { global $TR; $TR[ $k ] = $v; return true; }
function delete_transient( $k ) { global $TR; unset( $TR[ $k ] ); return true; }
function get_current_user_id() { return 1; }
function get_userdata( $u ) { return (object) array( 'ID' => $u, 'display_name' => 'Hráč ' . $u, 'user_login' => 'h' . $u ); }
function is_wp_error( $x ) { return $x instanceof WP_Error; }
function wp_json_encode( $x, $f = 0 ) { return json_encode( $x, $f ); }
function __return_true() { return true; }
$INIT = array();
function add_action( $k, $f, $p = 10 ) { global $INIT; if ( 'init' === $k && $f instanceof Closure ) { $INIT[ $p ][] = $f; } }
foreach ( array( 'add_action', 'add_filter', 'add_shortcode', 'register_activation_hook', 'register_deactivation_hook', 'do_action', 'wp_next_scheduled', 'wp_schedule_event', 'wp_cache_get', 'wp_cache_set', 'wp_cache_delete', 'is_admin', 'current_user_can' ) as $f ) {
	if ( ! function_exists( $f ) ) { eval( "function $f() { return false; }" ); }
}
function apply_filters( $k, $v ) { return $v; }
function sanitize_text_field( $s ) { return trim( strip_tags( (string) $s ) ); }
function wp_strip_all_tags( $s ) { return strip_tags( (string) $s ); }
function wp_date( $f, $t = null ) { return gmdate( $f, $t ?? time() ); }
function current_time( $t ) { return 'timestamp' === $t ? time() : gmdate( 'Y-m-d H:i:s' ); }
function wp_timezone() { return new DateTimeZone( 'Europe/Bratislava' ); }
foreach ( explode( ' ', 'stanice supravy depo garaz online misie grafikon preteky karta udalosti misie-editor havarie nehody vozne mimoriadnosti kariera opotrebenie spolocne navrat zamknute zmena zaznam rozhodca trasa rebricek upozornenia' ) as $f ) {
	require_once MYTN_DIR . "includes/$f.php";
}
foreach ( get_defined_functions()['user'] as $f ) {
	if ( preg_match( '/^mytn_\w*install$/', $f ) && ! ( new ReflectionFunction( $f ) )->getNumberOfRequiredParameters() ) { try { $f(); } catch ( Error $e ) { continue; } } // spoločná inštalácia volá aj časti, ktoré tu nie sú
}

$st = mytn_stanice_siet();
$zle = 0;
function over( $co, $ma, $je ) { global $zle; $ok = $ma === $je; $zle += $ok ? 0 : 1; echo $ok ? 'ok   ' : 'ZLE  ', $co, ': ', json_encode( $je ), $ok ? '' : ' má byť ' . json_encode( $ma ), "\n"; }
function rest( $b ) { $r = mytn_misia_rest( new WP_REST_Request( $b ) ); if ( is_wp_error( $r ) ) { echo 'odpoveď: ', $r->m, "\n"; } return $r; }
$z = array_key_first( array_filter( $st, fn( $s ) => 'Ružomberok' === $s[0] ) );
$c = array_key_first( array_filter( $st, fn( $s ) => 'Vrútky' === $s[0] ) );
$km = mytn_trasa_km( $z, $c );
$zakl = 80 + $km * MYTN_MISIE['osobak'][0];
$xp = 40 + $km * MYTN_MISIE['osobak'][1];
echo "Ružomberok – Vrútky $km km, základ $zakl €\n";
/** prijme misiu, presunie vlak do cieľa a dokončí ju; vráti [prijatie, dokončenie] */
function jazda( $obt, $c ) {
	global $wpdb, $st, $z, $META;
	unset( $META[1] );
	foreach ( array( 'profil', 'misie', 'hraci' ) as $t ) { $wpdb->query( "DELETE FROM wp_mytn_$t" ); }
	$now = (int) round( microtime( true ) * 1000 );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $now, 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0 ) ) ) );
	$p = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'plan' => $now + 9e6 ) + ( $obt ? array( 'obt' => $obt ) : array() ) );
	if ( is_wp_error( $p ) ) { return array( $p, null ); }
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $now - 7200000 ) );
	return array( $p, rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array() ) ) );
}
over( 'bez nastavenia je výber zapnutý', MYTN_OBTIAZNOST, mytn_obtiaznosti() );
update_option( 'mytn_misie_moje', array( 'obt' => array( 'zap' => 0, 'normalna' => 3 ) ) ); // tak to ostalo uložené z verzie, v ktorej bol výber vypnutý
$INIT[12][0]();
over( 'uložené vypnutie sa raz zapne, násobky ostanú', array( 1, 3 ), array( mytn_misie_moje()['obt']['zap'], mytn_obtiaznosti()['normalna'] ) );
update_option( 'mytn_misie_moje', mytn_misie_clean( array( 'obt' => array( 'zap' => 0 ) ) ) );
$INIT[12][0]();
over( 'vypnutie správcom platí ďalej', null, mytn_obtiaznosti() );
$r = jazda( 'narocna', $c );
over( 'vypnutý výber, prijatie', array( $zakl, $xp, '' ), array( $r[0]['peniaze'], $r[0]['xp'], $r[0]['ob'] ) );
$e1 = $r[1]['peniaze'];
$x1 = $r[1]['xp'];
over( 'vypnutý výber, dokončenie dá odmenu', true, $e1 > 0 );
update_option( 'mytn_misie_moje', mytn_misie_clean( array( 'obt' => array( 'zap' => 1 ) ) ) );
foreach ( array( '' => 1, 'lahka' => 1, 'normalna' => 2, 'narocna' => 5, 'vymyslena' => 1 ) as $k => $n ) {
	$r = jazda( $k, $c );
	over( "zapnutý výber „{$k}“, prijatie", array( $zakl * $n, $xp ), array( $r[0]['peniaze'], $r[0]['xp'] ) );
	over( "zapnutý výber „{$k}“, dokončenie", array( true, $x1 ), array( abs( $r[1]['peniaze'] - $e1 * $n ) <= $n, $r[1]['xp'] ) );
}
// náročná: čas spúšťania rušňa posunie plán raz a najviac o 10 minút alebo o toľko, koľko od prijatia prešlo
foreach ( array( 'narocna' => array( 90000, 0 ), 'normalna' => array( 0, 0 ) ) as $k => $ma ) {
	unset( $META[1] );
	$p = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'obt' => $k ) );
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = start - 5000000 WHERE id = ' . $p['id'] );
	$a = (int) $wpdb->get_var( 'SELECT plan FROM wp_mytn_misie WHERE id = ' . $p['id'] );
	$r = array( rest( array( 'akcia' => 'nastartovane', 'id' => $p['id'], 'ms' => 90000 ) )['ms'], rest( array( 'akcia' => 'nastartovane', 'id' => $p['id'], 'ms' => 90000 ) )['ms'] );
	over( "čas spúšťania, $k", array( $ma, $ma[0] ), array( $r, (int) $wpdb->get_var( 'SELECT plan FROM wp_mytn_misie WHERE id = ' . $p['id'] ) - $a ) );
}
$p = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'obt' => 'narocna' ) );
$wpdb->query( 'UPDATE wp_mytn_misie SET start = start - 5000000 WHERE id = ' . $p['id'] );
over( 'čas spúšťania má strop', MYTN_START_MS, rest( array( 'akcia' => 'nastartovane', 'id' => $p['id'], 'ms' => 4000000 ) )['ms'] );
// vlak z poriadku, ktorý práve odchádza; počas zmeny sa nenásobí
$now = (int) round( microtime( true ) * 1000 );
$den = (int) floor( ( $now / 1000 - strtotime( mytn_gvd_subor()['od'] . ' 00:00:00 Europe/Bratislava' ) ) / 86400 );
$vl = null;
for ( $i = 0; $i < 10000 && ! $vl; $i++ ) { $v = mytn_gvd( $den * 10000 + $i ); if ( $v && $v['z'][0]['od'] > $now && $v['z'][0]['od'] < $now + 7e6 && 'osobak' === mytn_gvd_druh( $v['typ'] ) ) { $vl = $den * 10000 + $i; } }
if ( $vl ) {
	$p = array( 'akcia' => 'prijat', 'nova' => 1, 'gvd' => $vl, 'od' => 0 );
	$a = rest( $p );
	$b = rest( $p + array( 'obt' => 'narocna' ) );
	over( 'vlak z poriadku, náročná', array( $a['peniaze'] * 5, $a['xp'], 'narocna' ), array( $b['peniaze'], $b['xp'], $b['ob'] ) );
	update_user_meta( 1, 'mytn_zmena', json_encode( array( 'do' => $now + 9e6, 'od' => $now, 'plan' => array(), 'hot' => array(), 'n' => 3, 'st' => 0 ) ) );
	$b = rest( $p + array( 'obt' => 'narocna' ) );
	over( 'vlak počas zmeny bez násobku', $a['peniaze'], $b['peniaze'] ?? null );
} else {
	echo "vlak z poriadku sa nenašiel, táto časť je preskočená\n";
}
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
