<?php
/**
 * Skúšobné účty a ich prihlásenie kľúčom (includes/tester.php) na skutočnom kóde servera s napodobneným WordPressom.
 * Spustenie z priečinka my-trains: php tools/skusky/tester.php (treba pdo_sqlite)
 */
$USERS = array( 1 => array( 'administrator', 'majitel' ), 2 => array( 'subscriber', 'hrac' ) ); // číslo => rola, meno
$COOKIE = array(); $VON = array(); $SSL = true; $ROUTES = array(); $HOOK = array(); $PROFIL = array();
function add_action( $k, $f, $p = 10 ) { global $HOOK; $HOOK[ $k ][] = $f; }
function user_can( $u, $p ) { global $USERS; $r = $USERS[ $u->ID ][0]; return 'administrator' === $r || ( 'edit_posts' === $p && 'contributor' === $r ) || in_array( $p, $USERS[ $u->ID ][2] ?? array(), true ); }
function wp_insert_user( $d ) { global $USERS; $id = max( array_keys( $USERS ) ) + 1; $USERS[ $id ] = array( $d['role'], $d['user_login'], array(), $d ); $GLOBALS['MENA'][ $id ] = $d['display_name']; return $id; }
function wp_generate_password( $n ) { return substr( str_repeat( bin2hex( random_bytes( 16 ) ), 3 ), 0, $n ); }
function wp_set_auth_cookie( $u, $r, $s ) { global $COOKIE; $COOKIE[] = array( $u, $r, $s ); }
function register_rest_route( $a, $b, $c ) { global $ROUTES; $ROUTES[] = $a . $b; }
function my_users_get_profile( $u ) { global $PROFIL; return $PROFIL[ $u ] ?? null; }
function my_users_ensure_profile( $u ) { global $PROFIL; $PROFIL[ $u ] = $PROFIL[ $u ] ?? array( 'status' => 'pending' ); }
function my_users_update_profile( $u, $d ) { global $PROFIL; $PROFIL[ $u ] = $d + $PROFIL[ $u ]; }
function nocache_headers() {} function remove_filter() {} function wp_salt() { return 'sol'; } function mytn_server_ohlas() {}
function is_ssl() { global $SSL; return $SSL; }
function delete_option( $k ) { global $OPT; unset( $OPT[ $k ] ); }
class WP_Session_Tokens { public $u; static function get_instance( $u ) { $s = new self(); $s->u = $u; return $s; } function destroy_all() { global $VON; $VON[] = $this->u; } }
class WP_REST_Response { public $data; function __construct( $d = null ) { $this->data = $d; } }
$zaklad = file_get_contents( __DIR__ . '/server-zaklad.php' ); // vlastné add_action a účty s rolami, ostatné zo spoločného základu
$zaklad = preg_replace( array( '/^function add_action.*$/m', '/^function get_userdata.*$/m', '/dirname\( __DIR__, 2 \)/' ), array( '', 'function get_userdata( $u ) { global $USERS; return isset( $USERS[ $u ] ) ? (object) array( "ID" => $u, "display_name" => $GLOBALS["MENA"][ $u ] ?? "Hráč " . $u, "user_login" => $USERS[ $u ][1], "roles" => array( $USERS[ $u ][0] ) ) : false; }', var_export( dirname( __DIR__, 2 ), true ) ), $zaklad );
$docasny = tempnam( sys_get_temp_dir(), "mytn" ); file_put_contents( $docasny, $zaklad ); require $docasny; unlink( $docasny );
class Dopyt extends WP_REST_Request { public $k; function __construct( $b, $k ) { parent::__construct( $b ); $this->k = $k; } function get_header( $h ) { return 'x_mytn_tester' === $h ? $this->k : ''; } }
function prihlas( $ucet, $kluc ) { global $COOKIE; $COOKIE = array(); $r = mytn_tester_rest( new Dopyt( array( 'ucet' => $ucet ), $kluc ) ); return is_wp_error( $r ) ? $r->c : 'prihlásený ' . implode( ',', array_column( $COOKIE, 0 ) ); }
function trasy() { global $HOOK, $ROUTES; $ROUTES = array(); foreach ( $HOOK['rest_api_init'] as $f ) { if ( ( new ReflectionFunction( $f ) )->getFileName() === realpath( MYTN_DIR . 'includes/tester.php' ) ) { $f(); } } return $ROUTES; }
$_SERVER['REMOTE_ADDR'] = '192.0.2.1';

over( 'bez kľúča vstup neexistuje', array( array(), 'rest_no_route' ), array( trasy(), prihlas( 1, '' ) ) );
over( 'založenie', array( null, array( 3, 4 ) ), array( mytn_tester_vytvor(), mytn_testeri() ) );
over( 'obyčajní odberatelia bez e-mailu', array( true, true, 'subscriber', 'subscriber' ), array( str_ends_with( $USERS[3][3]['user_email'], '@example.invalid' ), str_ends_with( $USERS[4][3]['user_email'], '@example.invalid' ), $USERS[3][0], $USERS[4][0] ) );
mytn_tester_vytvor(); over( 'druhé stlačenie nič nepridá', 4, count( $USERS ) );
over( 'založené účty bez kľúča sa neprihlásia', 'rest_no_route', prihlas( 1, '' ) );
$k = mytn_tester_novy_kluc();
over( 'uložený je len odtlačok', array( 64, false, hash( 'sha256', $k ) ), array( strlen( $k ), str_contains( json_encode( $OPT ), $k ), $OPT['mytn_tester_kluc']['h'] ) );
over( 'vstup je zapnutý', array( 'my-trains/v1/tester' ), trasy() );
over( 'účty 1 a 2', array( 'prihlásený 3', 'prihlásený 4' ), array( prihlas( 1, $k ), prihlas( 2, $k ) ) );
over( 'cookie len na sedenie a len cez https', array( array( 4, false, true ) ), $COOKIE );
foreach ( array( 0, 3, 4, -1, '1', true, array( 1 ), null, 'majitel' ) as $x ) { over( 'iný účet ' . json_encode( $x ), array( 'tester', array() ), array( prihlas( $x, $k ), $COOKIE ) ); }
$OPT['mytn_testeri'] = array( 1, 2 ); $PROFIL[1] = $PROFIL[2] = array( 'status' => 'active' );
over( 'správca sa kľúčom neprihlási, ani keby bol v zozname', 'tester', prihlas( 1, $k ) ); $OPT['mytn_testeri'] = array( 3, 4 );
$USERS[3][0] = 'contributor'; over( 'účet s inou rolou', 'tester', prihlas( 1, $k ) ); $USERS[3][0] = 'subscriber';
$USERS[3][2] = array( 'edit_posts' ); over( 'odberateľ s pridaným právom', 'tester', prihlas( 1, $k ) ); $USERS[3][2] = array( 'manage_options' ); over( 'odberateľ s právom správcu', 'tester', prihlas( 1, $k ) ); $USERS[3][2] = array();
$PROFIL[3]['status'] = 'blocked'; over( 'zablokovaný účet', 'tester', prihlas( 1, $k ) ); $PROFIL[3]['status'] = 'active';
$SSL = false; over( 'bez https', 'tester', prihlas( 1, $k ) ); $SSL = true;
$_SERVER['REMOTE_ADDR'] = '192.0.2.2';
foreach ( array( '', 'x', substr( $k, 0, 63 ), $k . '0', hash( 'sha256', $k ) ) as $x ) { over( 'zlý kľúč', array( 'tester', array() ), array( prihlas( 1, $x ), $COOKIE ) ); }
for ( $i = 0; $i < 5; $i++ ) { prihlas( 1, 'zle' ); } over( 'po desiatich zlých pokusoch nepustí ani správny', 'tester', prihlas( 1, $k ) );
$_SERVER['REMOTE_ADDR'] = '192.0.2.1'; over( 'iná adresa tým nie je zablokovaná', 'prihlásený 3', prihlas( 1, $k ) );
over( 'zápis použitia bez kľúča', array( 'prihlásený', true, false ), array( $OPT['mytn_tester_zaznam'][0][2], count( $OPT['mytn_tester_zaznam'] ) > 10, str_contains( json_encode( $OPT['mytn_tester_zaznam'] ), $k ) ) );
$n = mytn_tester_novy_kluc(); over( 'nový kľúč zruší starý', array( 'tester', 'prihlásený 3' ), array( prihlas( 1, $k ), prihlas( 1, $n ) ) );
for ( $i = 0; $i < 45; $i++ ) { $p = prihlas( 1, $n ); } over( 'strop prihlásení za hodinu', 'tester', $p );
delete_option( 'mytn_tester_kluc' ); mytn_tester_odhlas(); over( 'zrušený kľúč', array( 'rest_no_route', array(), array( 3, 4 ) ), array( prihlas( 1, $n ), trasy(), $VON ) );

$now = (int) round( microtime( true ) * 1000 );
over( 'nový tester má všetky oprávnenia', array(), mytn_kariera_zamky( 3, 1 ) );
$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 3, 'druh' => 'naklad', 'zac' => 1, 'ciel' => 2, 'stav' => 'ide' ) ); $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 2, 'druh' => 'naklad', 'zac' => 1, 'ciel' => 2, 'stav' => 'ide' ) );
foreach ( array( 2, 3 ) as $u ) { $META[ $u ]['mytn_tresty'] = json_encode( array( 'b' => 12, 's' => $now + 1e8, 't' => $now ) ); $META[ $u ]['mytn_rv'] = json_encode( array( 'ban' => array( 'od' => $now, 'do' => $now + 1e9, 'dovod' => 'x', 'auto' => 1 ) ) ); $META[ $u ]['ine'] = 'ostane'; }
over( 'vynulovanie', array( true, null, 0, 'ostane', 'zrusena' ), array( mytn_tester_vynuluj( 3 ), mytn_rv_zakaz( 3 ), mytn_tresty( 3, 0 )['s'], $META[3]['ine'], $wpdb->get_var( 'SELECT stav FROM wp_mytn_misie WHERE user_id = 3' ) ) );
over( 'iného hráča vynulovať nejde', array( false, true, 'ide' ), array( mytn_tester_vynuluj( 2 ), (bool) mytn_rv_zakaz( 2 ), $wpdb->get_var( 'SELECT stav FROM wp_mytn_misie WHERE user_id = 2' ) ) );
$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => 2, 'xp' => 100, 'druhy' => '{}' ) ); foreach ( array( 2, 3 ) as $u ) { $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => $u, 'druh' => 'osobak', 'zac' => 1, 'ciel' => 2, 'stav' => 'hotova', 'koniec' => $now, 'xp' => 50 * $u, 'km' => 5 ) ); }
delete_transient( 'mytn_rebricek' ); $r = mytn_rebricek( 2 ); over( 'rebríček bez testerov', array( array( 'Hráč 2' ), array( 'Hráč 2' ) ), array( array_column( $r['tyzden'], 'meno' ), array_column( $r['celkom'], 'meno' ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
