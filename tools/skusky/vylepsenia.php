<?php
// Vylepšenia vlastných vozidiel na serveri: cena, čo kam patrí, raz kúpené ostáva, pomalšie opotrebenie, odmena za zosilnené vozne. Databáza je len napodobnená. php tools/skusky/vylepsenia.php
define( 'ABSPATH', 'x' ); define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' ); define( 'ARRAY_A', 1 ); define( 'MYTN_MAX_VOZNOV', 24 );
$R = array(); $platby = array();
function add_action() {} function add_filter() {} function user_can() { return false; } function get_current_user_id() { return 1; } function wp_json_encode( $v, $f = 0 ) { return json_encode( $v, $f ); } function wp_slash( $v ) { return $v; } function sanitize_text_field( $t ) { return trim( $t ); } function is_wp_error( $e ) { return $e instanceof WP_Error; }
function get_user_meta() { return ''; } function update_user_meta() {} function mytn_stanice_siet() { return array(); } function mytn_modely_verejne() { return array(); } function mytn_farby() { return array(); } function mytn_profil() { return array(); } function mytn_farby_clean() { return array(); } function mytn_farba_ok() { return false; }
class WP_Error { public $m; function __construct( $k, $t ) { $this->m = $t; } } class WP_REST_Request { public $b; function __construct( $b ) { $this->b = $b; } function get_body() { return json_encode( $this->b ); } }
class DB { public $prefix = ''; public $hraci = '{}';
	function query( $q ) { if ( is_array( $q ) && false !== strpos( $q[0], 'peniaze - ' ) ) { $GLOBALS['platby'][] = $q[1][0]; } return 1; } function prepare( $q, ...$a ) { return 0 === strpos( $q, 'INSERT' ) ? $q : array( $q, $a ); }
	function get_var() { return $this->hraci; } function get_row( $q ) { return $GLOBALS['R'][ $q[1][0] ] ?? null; } function get_results() { return array_values( $GLOBALS['R'] ); }
	function get_col( $q ) { if ( false !== strpos( $q[0], "elektraren" ) ) { return array_map( fn( $r ) => $r->data, array_values( array_filter( $GLOBALS["R"], fn( $r ) => "elektraren" === $r->typ ) ) ); } preg_match( '/IN \(([\d,]+)\)/', $q[0], $m ); return array_map( fn( $i ) => $GLOBALS['R'][ $i ]->data, array_filter( explode( ',', $m[1] ), fn( $i ) => isset( $GLOBALS['R'][ $i ] ) && ! $GLOBALS['R'][ $i ]->rusen ) ); }
	function update( $t, $d, $w ) { foreach ( $d as $k => $v ) { $GLOBALS['R'][ $w['id'] ]->$k = $v; } return 1; } }
$wpdb = new DB(); require MYTN_DIR . 'includes/opotrebenie.php'; function mytn_cvicny_rusen( $uid ) { return 0; } require MYTN_DIR . 'includes/garaz.php'; function mytn_znacky() { return array(); } function mytn_znacky_len_moje( $u, $d ) { return $d; }
$zle = 0; $over = function ( $co, $je, $ma ) use ( &$zle ) { $ok = $je === $ma; $zle += $ok ? 0 : 1; echo $ok ? 'ok   ' : 'ZLE  ', $co, $ok ? '' : ': ' . json_encode( $je ) . ' namiesto ' . json_encode( $ma ), "\n"; };
foreach ( array( array( 1, '350' ), array( 0, 'B' ), array( 0, 'EAS' ), array( 0, 'EAS' ), array( 1, 'elektraren' ) ) as $i => $q ) { $R[ $i + 1 ] = (object) array( 'id' => $i + 1, 'user_id' => 1, 'rusen' => $q[0], 'typ' => $q[1], 'cena' => 10000, 'data' => '{}', 'op' => '0,0,0,0,0,0,0,0,0,0,0' ); }
$u = function ( $kod, $x, $cena ) { $GLOBALS['platby'] = array(); $q = mytn_garaz_rest( new WP_REST_Request( array( 'akcia' => 'uprav', 'kod' => $kod, 'd' => array( 'x' => $x ), 'cena' => $cena ) ) ); return is_wp_error( $q ) ? $q->m : array_sum( $GLOBALS['platby'] ); };
$data = fn( $i ) => mytn_vylepsenia( $R[ $i ]->data );
$over( 'LED a tempomat', $u( '350q1', array( 'temp', 'led' ), 7500 ), 7500 ); $over( 'poradie podľa cenníka', $data( 1 ), array( 'led', 'temp' ) );
$p8 = 800; $over( 'podvozok je 8 % ceny rušňa', $u( '350q1', array( 'led', 'temp', 'podv' ), $p8 ), $p8 );
$over( 'vynechané ostáva kúpené, neplatí sa', $u( '350q1', array(), 0 ), 0 ); $over( 'nič sa nestratilo', $data( 1 ), array( 'led', 'temp', 'podv' ) );
$over( 'nesprávna cena neprejde', is_string( $u( '350q1', array( 'huk' ), 1 ) ), true ); $over( 'nezapísalo sa', $data( 1 ), array( 'led', 'temp', 'podv' ) );
$over( 'náklad na osobný vozeň nepatrí', $u( 'BQ2', array( 'nos' ), 2500 ), 'Toto vylepšenie na tento vozeň nepatrí.' ); $over( 'pohodlie na osobný', $u( 'BQ2', array( 'poh' ), 3000 ), 3000 ); $over( 'nosnosť na nákladný', $u( 'EASQ3', array( 'nos' ), 2500 ), 2500 );
$over( 'neznámy kód a nezmysel', array( $u( 'EASQ4', array( 'zle', array( 1 ) ), 0 ), $data( 4 ) ), array( 0, array() ) );
foreach ( array( '["EASQ3","EASQ4"]' => 0.05, '["EASQ3"]' => 0.1, '["EASQ3","EASQ3","EASQ3","EASQ3"]' => 0.025, '["EAS"]' => 0, '["EASQ3x","B"]' => 0 ) as $voz => $ma ) { $wpdb->hraci = '{"voz":' . $voz . '}'; $over( 'odmena navyše ' . $voz, round( (float) mytn_nosnost( 1 ), 4 ), (float) $ma ); }
$j = function ( $x ) { $r = (object) array( 'rusen' => 1, 'typ' => '350', 'data' => json_encode( array( 'x' => $x ) ), 'op' => '0,0,0,0,0,0,0,0,0,0,0' ); mytn_opotrebuj_r( $r, 100, 0, 0, 0 ); return array_map( 'intval', explode( ',', $r->op ) ); };
$a = $j( array() ); $b = $j( array( 'podv', 'nat' ) ); $over( 'podvozok a motor o tretinu menej', array( $b[0], $b[2] ), array( (int) round( $a[0] * 2 / 3 ), (int) round( $a[2] * 2 / 3 ) ) ); $over( 'náter a špina o polovicu menej', array( $b[4], $b[5] ), array( (int) round( $a[4] / 2 ), (int) round( $a[5] / 2 ) ) ); $over( 'elektrina bez zmeny', $a[3], $b[3] );
$over( 'rušňové na vozeň nepatrí', is_string( $u( 'EASQ4', array( 'led' ), 0 ) ), true );
$over( 'prestavba na iný rušeň nepatrí', $u( '350q1', array( 'sir' ), 45000 ), 'Toto vylepšenie na tento rušeň nepatrí.' );
$uz = function ( $x, $n, $cena ) { $q = mytn_garaz_rest( new WP_REST_Request( array( 'akcia' => 'uprav', 'kod' => 'elektrarenq5', 'd' => array( 'x' => $x, 'uz' => $n ), 'cena' => $cena ) ) ); return array( is_wp_error( $q ) ? $q->m : $q['eur'], json_decode( $GLOBALS['R'][5]->data, true )['uz'] ?? 0, mytn_ma_prestavbu( 1 ) ); };
$over( 'bez prestavby sa rozchod neprepne', $uz( array(), 1, 0 ), array( 0, 0, false ) ); $over( 'prestavba stojí 45 000 €', $uz( array( 'sir' ), 0, 45000 ), array( 45000, 0, true ) ); $over( 'späť na úzke zadarmo, prestavba ostáva', $uz( array( 'sir' ), 1, 0 ), array( 0, 1, true ) ); $over( 'znova na bežné zadarmo', $uz( array(), 0, 0 ), array( 0, 0, true ) );
exit( $zle ? 1 : 0 );
