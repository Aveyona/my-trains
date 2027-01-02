<?php
/** Prosba o miesto v rušni iného hráča na skutočnom serveri (mytn_sync): doručí sa aj od cestujúceho, ktorý vlastný vlak nemá, a odpoveď sa mu vráti. php tools/skusky/nastup-ziadost.php */
$JA = 1;
function get_current_user_id() { return $GLOBALS['JA']; }
function mytn_server_ohlas() {}
function update_meta_cache() {}
function user_can() { return false; }
function wp_rand( $a = 0, $b = 9999 ) { return mt_rand( $a, $b ); }
class WP_REST_Response { public $data; function __construct( $d = null ) { $this->data = $d; } function header() {} }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'online', 'vezie', 'sprievodca', 'dvaja', 'vozne' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$zle = 0; $over = function ( $n, $v ) use ( &$zle ) { echo $v ? 'ok   ' : 'ZLE  ', $n, "\n"; $zle += $v ? 0 : 1; };
$vlak = array( 'e' => 5, 's' => 100, 'x' => 19, 'y' => 48.7, 'd' => 1, 'v' => 0, 'voz' => array( 'B' ), 'st' => 3, 'stoji' => 3 );
$sync = function ( $u, $in, $typ = '', $komu = 0 ) { $GLOBALS['JA'] = $u; return mytn_sync( new WP_REST_Request( $in + array( 'rezim' => 'online', 'od' => 0, 'poslat' => $typ ? array( array( 'typ' => $typ, 'komu' => $komu, 'text' => '' ) ) : array() ) ) )->data; };
$dostal = fn( $r, $typ ) => in_array( $typ, array_column( $r['spravy'], 'typ' ), true ); $peso = fn( $x ) => array( 'vez' => array( 'k' => 'n', 'rola' => 'cestujuci', 'p' => array( $x, 48.7, 1 ) ) );
$znova = function () use ( $wpdb ) { $wpdb->query( 'DELETE FROM wp_mytn_spravy' ); };
$sync( 1, array( 'ja' => $vlak ) ); $sync( 2, $peso( 19.001 ), 'nastup', 1 ); $over( 'prosba cestujúceho príde vodičovi', $dostal( $sync( 1, array( 'ja' => $vlak ) ), 'nastup' ) );
$sync( 1, array( 'ja' => $vlak ), 'nastupAno', 2 ); $over( 'súhlas vodiča príde cestujúcemu', $dostal( $sync( 2, $peso( 19.001 ) ), 'nastupAno' ) );
$znova(); $sync( 2, $peso( 19.2 ), 'nastup', 1 ); $over( 'zďaleka prosba neodíde', ! $dostal( $sync( 1, array( 'ja' => $vlak ) ), 'nastup' ) );
$znova(); $sync( 2, array( 'ja' => $vlak ), 'nastup', 1 ); $over( 'prosba hráča s vlastným vlakom príde ako doteraz', $dostal( $sync( 1, array( 'ja' => $vlak ) ), 'nastup' ) );
if ( function_exists( 'mytn_misia_plna' ) ) {
	$znova(); foreach ( array( 1, 3 ) as $q ) { mytn_spol_uloz( $q, array( 's' => 4 - $q, 'vodic' => 1, 'rola' => 'pomocnik', 'od' => (int) round( microtime( true ) * 1000 ), 'cis' => 5, 'st' => array(), 'voz' => 0 ) ); }
	$m = array( 'ja' => $vlak + array( 'misia' => 'Oprava za pár hodín' ) ); $sync( 1, $m ); $r = $sync( 2, $peso( 19.001 ), 'nastup', 1 );
	$over( 'misiu hrajú dvaja: vodiča to neruší a cestujúci dostane hneď odmietnutie', ! $dostal( $sync( 1, $m ), 'nastup' ) && ( $dostal( $r, 'nastupNie' ) || $dostal( $sync( 2, $peso( 19.001 ) ), 'nastupNie' ) ) );
}
echo $zle ? "CHYBY: $zle\n" : "všetko sedí\n"; exit( $zle ? 1 : 0 );
