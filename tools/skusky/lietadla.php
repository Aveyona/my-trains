<?php
/** Lietadlá na kóde servera: orez, výška z GPS, odstup snímok, výpadok zdroja (staré polohy s novým časom), parameter od. php tools/skusky/lietadla.php, chvíľa. */
define( 'ABSPATH', '/' ); $TR = array(); $VOL = 0; $D = array();
function add_action() {} function get_transient( $k ) { global $TR; return $TR[ $k ] ?? false; } function set_transient( $k, $v, $s ) { global $TR; $TR[ $k ] = $v; }
class WP_REST_Request { function __construct( public $p = array() ) {} function get_param( $k ) { return $this->p[ $k ] ?? null; } }
class WP_REST_Response { function __construct( public $d ) {} function header() {} }
function mymap_planes() { global $VOL, $D; $VOL++; return $D; }
require dirname( __DIR__, 2 ) . '/includes/lietadla.php';
$zle = 0; function over( $c, $n ) { global $zle; echo $c ? 'OK  ' : 'ZLE ', $n, "\n"; $zle += ! $c; }
$a = array( 'h' => 'a1', 'f' => 'RYR1', 'r' => 'EI-AAA', 't' => 'B738', 'la' => 48.7, 'lo' => 19.5, 'a' => 10000, 'ag' => 10143, 'g' => false, 's' => 800, 'tr' => 90, 'v' => 0, 'm' => false, 'z' => 1.2 ); $t = time();
$D = array( 't' => $t - 60, 'ac' => array( $a, array( 'g' => true, 'h' => 'zem' ) + $a, array( 'm' => 1, 'h' => 'voj' ) + $a, array( 'la' => 46.0, 'h' => 'von' ) + $a, array( 'ag' => null, 'h' => 'bar' ) + $a ) );
$r = mytn_lietadla( new WP_REST_Request() )->d; over( 1 === count( $r['s'] ) && 2 === count( $r['s'][0][1] ), 'zem, vojenské a vzdialené vynechané' ); over( 10100 === $r['s'][0][1][0][5] && 10000 === $r['s'][0][1][1][5], 'výška z GPS aj barometrická' );
$D['t'] = $t - 5; $r = mytn_lietadla( new WP_REST_Request() )->d; over( 1 === count( $r['s'] ), 'staré polohy s novým časom sa nepridajú' );
$D['ac'][0]['la'] = 48.71; $r = mytn_lietadla( new WP_REST_Request( array( 'od' => $t - 60 ) ) )->d; over( 1 === count( $r['s'] ) && $t - 5 === $r['s'][0][0], 'len novšie snímky' );
$v = $VOL; mytn_lietadla( new WP_REST_Request() ); over( $v === $VOL, 'čerstvá snímka, zdroja sa nepýta' ); exit( $zle ? 1 : 0 );
