<?php
// Skúška includes/vietor.php bez WordPressu. Použitie: php tools/vietor/skuska-server.php [súbor.grb]; bez súboru stiahne skutočnú predpoveď. Vypíše odpoveď servera.
define( 'ABSPATH', '/' ); define( 'HOUR_IN_SECONDS', 3600 ); define( 'MINUTE_IN_SECONDS', 60 ); $T = array();
function add_action() {} function get_transient( $k ) { global $T; return $T[ $k ] ?? false; } function set_transient( $k, $v ) { global $T; $T[ $k ] = $v; } function delete_transient( $k ) { global $T; unset( $T[ $k ] ); }
function is_wp_error( $r ) { return $r instanceof WP_Error; } class WP_Error { function __construct( ...$a ) { $this->a = $a; } public $a; } class WP_REST_Response { public $d; function __construct( $d ) { $this->d = $d; } function header() {} }
function wp_remote_get( $u ) { fwrite( STDERR, "$u\n" ); $c = curl_init( $u ); curl_setopt_array( $c, array( CURLOPT_RETURNTRANSFER => 1, CURLOPT_TIMEOUT => 20 ) ); $b = curl_exec( $c ); return array( 'k' => curl_getinfo( $c, CURLINFO_HTTP_CODE ), 'b' => $b ); }
function wp_remote_retrieve_response_code( $r ) { return $r['k']; } function wp_remote_retrieve_body( $r ) { return $r['b']; }
require dirname( __DIR__, 2 ) . '/includes/vietor.php';
if ( isset( $argv[1] ) ) { echo json_encode( mytn_grib( file_get_contents( $argv[1] ) ) ); exit; }
$t = microtime( true ); $r = mytn_vietor(); fwrite( STDERR, sprintf( "%.1f s, pamäť %d MB\n", microtime( true ) - $t, memory_get_peak_usage() / 1e6 ) ); echo is_wp_error( $r ) ? json_encode( $r->a ) : json_encode( $r->d );
