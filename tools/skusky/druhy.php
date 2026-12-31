<?php
/** Pre skúšku druhy.mjs: skutočná odpoveď spojenia (mytn_sync) vodičovi a pomocníkovi, kým pomocník čaká, vezie sa a keď odíde. Napodobnený je len WordPress a databáza v pamäti. */
$JA = 1;
function get_current_user_id() { return $GLOBALS['JA']; }
function mytn_server_ohlas() {}
function update_meta_cache() {}
function user_can() { return false; }
function wp_rand( $a = 0, $b = 9999 ) { return mt_rand( $a, $b ); }
class WP_REST_Response { public $data; function __construct( $d = null ) { $this->data = $d; } function header() {} }
ob_start();
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'online', 'vezie', 'sprievodca', 'dvaja' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$vlak = array( 'e' => 5, 's' => 100, 'x' => 19, 'y' => 48.7, 'd' => 1, 'v' => 0, 'voz' => array( 'B' ), 'st' => 3, 'stoji' => 3 );
$sync = function ( $uid, $in ) { $GLOBALS['JA'] = $uid; $r = mytn_sync( new WP_REST_Request( $in + array( 'rezim' => 'online', 'od' => 0 ) ) ); return json_decode( json_encode( $r instanceof WP_REST_Response ? $r->data : $r ), true ); };
$VEZ  = json_decode( (string) ( $argv[1] ?? '' ), true ); // čo posiela hra pomocníka po nástupe, keď sa ostatným ukazuje a keď nie
$von  = array();
foreach ( array_diff( MYTN_SPOL_ROLE, array( 'vypravca', 'posunovac', 'banik' ) ) as $rola ) {
	$META = array(); $wpdb->query( 'DELETE FROM wp_mytn_hraci' );
	$d = array( 'vodic' => 1, 'rola' => $rola, 'od' => (int) round( microtime( true ) * 1000 ), 'cis' => 5, 'st' => array(), 'voz' => 0 );
	mytn_spol_uloz( 1, array( 's' => 2 ) + $d );
	mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
	$sync( 1, array( 'ja' => $vlak ) );
	foreach ( array( 'caka' => array( 'ja' => $vlak ), 'vezie' => array( 'vez' => $VEZ[ $rola ][0] ?? null ), 'skryty' => array( 'vez' => $VEZ[ $rola ][1] ?? null ), 'inde' => array( 'vez' => array( 'k' => 'g345', 'm' => array( 1, 0.7, 2.5, 2.4, 1, 0 ) ) ), 'prec' => array( 'koniec' => 1 ) ) as $k => $in ) {
		$p = $sync( 2, $in );
		$v = $sync( 1, array( 'ja' => $vlak ) );
		$von[ $rola ][ $k ] = array( 'vodic' => array( 'spol' => $v['spol'], 'hraci' => $v['hraci'] ), 'pomocnik' => array( 'spol' => $p['spol'] ?? null, 'hraci' => $p['hraci'] ?? array() ) );
	}
}
$sum = ob_get_clean();
fwrite( STDERR, $sum );
echo json_encode( $von );
