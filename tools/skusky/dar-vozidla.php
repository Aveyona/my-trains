<?php
// Vozidlo zadarmo za misie (elektráreň): pripíše sa len raz, nedá sa predať, opravy a cena sa počítajú z cenníka. Databáza je len napodobnená. php tools/skusky/dar-vozidla.php
define( 'ABSPATH', 'x' ); define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' ); define( 'MYTN_MAX_VOZNOV', 24 ); define( 'ARRAY_A', 1 );
$R = array(); $M = array(); $ucet = 0;
function add_action() {} function add_filter() {} function user_can() { return false; } function get_current_user_id() { return 1; } function wp_json_encode( $v, $f = 0 ) { return json_encode( $v, $f ); } function wp_slash( $v ) { return $v; } function sanitize_text_field( $t ) { return trim( $t ); } function is_wp_error( $e ) { return $e instanceof WP_Error; }
function get_user_meta( $u, $k ) { return $GLOBALS['M'][ $u . $k ] ?? ''; } function update_user_meta( $u, $k, $v ) { $GLOBALS['M'][ $u . $k ] = $v; } function delete_user_meta( $u, $k ) { unset( $GLOBALS['M'][ $u . $k ] ); }
function add_user_meta( $u, $k, $v, $j = false ) { if ( $j && isset( $GLOBALS['M'][ $u . $k ] ) ) { return false; } $GLOBALS['M'][ $u . $k ] = $v; return 1; }
function mytn_stanice_siet() { return $GLOBALS['S']; } function mytn_modely_verejne() { return array(); } function mytn_farby() { return array(); } function mytn_profil() { return array(); } function mytn_farby_clean() { return array(); } function mytn_farba_ok() { return false; }
class WP_Error { public $m; function __construct( $k, $t ) { $this->m = $t; } } class WP_REST_Request { public $b; function __construct( $b ) { $this->b = $b; } function get_body() { return json_encode( $this->b ); } }
class DB { public $prefix = ''; public $insert_id = 0; public $zle = false;
	function query() { return 1; }
	function prepare( $q, ...$a ) { return array( $q, $a ); }
	function get_var( $q ) { list( $t, $a ) = $q; if ( false !== strpos( $t, 'COUNT' ) ) { return 0; } foreach ( $GLOBALS['R'] as $r ) { if ( (int) $r->user_id === $a[0] && (int) $r->rusen === $a[1] && $r->typ === $a[2] ) { return $r->id; } } return null; }
	function get_row( $q ) { $r = $GLOBALS['R'][ $q[1][0] ] ?? null; return $r && (int) $r->user_id === $q[1][1] ? $r : null; }
	function get_results( $q ) { return array_values( array_filter( $GLOBALS['R'], fn( $r ) => (int) $r->user_id === $q[1][0] ) ); }
	function insert( $t, $d ) { if ( $this->zle ) { return false; } $d['id'] = ++$this->insert_id; $GLOBALS['R'][ $d['id'] ] = (object) ( $d + array( 'op' => '5000,0,0,0,0,0,0' ) ); return 1; }
	function delete( $t, $w ) { unset( $GLOBALS['R'][ $w['id'] ] ); return 1; } }
$wpdb = new DB(); require MYTN_DIR . 'includes/opotrebenie.php'; function mytn_cvicny_rusen( $uid ) { return 0; } require MYTN_DIR . 'includes/garaz.php'; function mytn_znacky() { return array(); } function mytn_znacky_len_moje( $u, $d ) { return $d; }
$zle = 0; $over = function ( $co, $je, $ma ) use ( &$zle ) { $ok = $je === $ma; $zle += $ok ? 0 : 1; echo $ok ? 'ok   ' : 'ZLE  ', $co, $ok ? '' : ': ' . json_encode( $je ) . ' namiesto ' . json_encode( $ma ), "\n"; };
$wpdb->zle = true; $over( 'zápis zlyhal, nárok ostáva', array( mytn_elektraren_daruj( 1 ), $M ), array( false, array() ) ); $wpdb->zle = false;
$over( 'prvé pripísanie', mytn_elektraren_daruj( 1 ), true ); $over( 'druhé nič nepridá', array( mytn_elektraren_daruj( 1 ), count( $R ) ), array( false, 1 ) );
$v = mytn_garaz_stav( 1 )['vozidla'][0]; $over( 'kód a dar', array( $v['kod'], $v['dar'] ?? 0 ), array( 'elektrarenq1', 1 ) ); $over( 'cena na opravy je z cenníka', $v['cena'], 99000 ); $over( 'oprava niečo stojí', $v['oprava'] > 0, true );
$p = mytn_garaz_rest( new WP_REST_Request( array( 'akcia' => 'predaj', 'kod' => 'elektrarenq1' ) ) ); $over( 'predať sa nedá', array( is_wp_error( $p ), count( $R ) ), array( true, 1 ) );
$R = array(); $over( 'bez vozidla sa druhýkrát nepripíše', mytn_elektraren_daruj( 1 ), false ); $over( 'iný hráč ju dostane', mytn_elektraren_daruj( 2 ), true );
$wpdb->insert( '', array( 'user_id' => 3, 'rusen' => 1, 'typ' => 'elektraren', 'cena' => 99000, 'data' => '{}' ) ); $over( 'kto si ju kúpil, druhú nedostane', mytn_elektraren_daruj( 3 ), false ); $over( 'neznáme vozidlo', mytn_garaz_daruj( 4, 'nic' ), false ); $over( 'neprihlásený', mytn_elektraren_daruj( 0 ), false );
$kup = fn() => mytn_garaz_rest( new WP_REST_Request( array( 'akcia' => 'kup', 'typ' => 'elektraren', 'rusen' => 1, 'cena' => 99000 ) ) );
$S = array( array( 'Poprad' ) ); $over( 'bez trate sa kúpiť nedá', is_wp_error( $kup() ), true ); $S[] = array( 'Čierny Balog' ); $over( 's traťou sa kúpiť dá', is_wp_error( $kup() ), false );
$over( 'drezina sa nepredáva', is_wp_error( mytn_garaz_rest( new WP_REST_Request( array( 'akcia' => 'kup', 'typ' => 'drezina', 'rusen' => 1, 'cena' => 2900 ) ) ) ), true ); $over( 'drezina ako odmena', mytn_garaz_daruj( 5, 'drezina' ), true );
exit( $zle ? 1 : 0 );
