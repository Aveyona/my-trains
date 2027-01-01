<?php
/** Menšia odpoveď /sync pre hru s novým serverom premávky (okolie: 1): len hráči do 30 km a tí, čo sa pýtajúceho týkajú; bez príznaku všetko ako doteraz. php tools/skusky/okolie.php */
$JA = 1;
function get_current_user_id() { return $GLOBALS['JA']; }
function mytn_server_ohlas() {}
function update_meta_cache() {}
function user_can() { return false; }
function wp_rand( $a = 0, $b = 9999 ) { return mt_rand( $a, $b ); }
class WP_REST_Response { public $data; function __construct( $d = null ) { $this->data = $d; } function header() {} }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'online', 'vezie', 'sprievodca', 'dvaja', 'vozne' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$zle = 0; $over = function ( $n, $v, $d = null ) use ( &$zle ) { echo $v ? 'ok   ' : 'ZLE  ', $n, null === $d ? '' : ' ' . json_encode( $d ), "\n"; $zle += $v ? 0 : 1; };
$vlak = fn( $x ) => array( 'e' => 5, 's' => 100, 'x' => $x, 'y' => 48.7, 'd' => 1, 'v' => 0, 'voz' => array( 'B' ), 'st' => 3, 'stoji' => 3 );
$sync = function ( $u, $in, $typ = '', $komu = 0 ) { $GLOBALS['JA'] = $u; return mytn_sync( new WP_REST_Request( $in + array( 'rezim' => 'online', 'od' => 0, 'poslat' => $typ ? array( array( 'typ' => $typ, 'komu' => $komu, 'text' => 'ahoj' ) ) : array() ) ) )->data; };
$ids = function ( $r ) { $i = array_column( $r['hraci'], 'id' ); sort( $i ); return $i; };
$sync( 2, array( 'ja' => $vlak( 19.1 ) ) );  // 7 km
$sync( 3, array( 'ja' => $vlak( 20.5 ) ) );  // 110 km
$sync( 4, array( 'ja' => $vlak( 21.0 ) ) );  // 146 km
$over( 'stará hra dostane všetkých', array( 1, 2, 3, 4 ) === $ids( $sync( 1, array( 'ja' => $vlak( 19 ) ) ) ) );
$over( 'nová hra dostane len okolie', array( 1, 2 ) === $ids( $sync( 1, array( 'ja' => $vlak( 19 ), 'okolie' => 1 ) ) ) );
$over( 'v aute platí poloha auta', array( 3, 4 ) === $ids( $sync( 5, array( 'okolie' => 1, 'auto' => array( 'x' => 20.7, 'y' => 48.7, 'a' => 0, 'v' => 3, 't' => 'auto', 'k' => 1 ) ) ) ), $ids( $sync( 5, array( 'okolie' => 1, 'auto' => array( 'x' => 20.7, 'y' => 48.7, 'a' => 0, 'v' => 3, 't' => 'auto', 'k' => 1 ) ) ) ) );
$over( 'bez známej polohy dostane všetkých', 4 === count( $sync( 6, array( 'okolie' => 1 ) )['hraci'] ) );
$t = (int) round( microtime( true ) * 1000 );
foreach ( array( 1, 3 ) as $q ) { mytn_spol_uloz( $q, array( 's' => 4 - $q, 'vodic' => 1, 'rola' => 'pomocnik', 'od' => $t, 'cis' => 5, 'st' => array(), 'voz' => 0 ) ); }
$sync( 3, array( 'ja' => $vlak( 20.5 ) ) );
$over( 'spoluhráč je v zozname aj zďaleka', array( 1, 2, 3 ) === $ids( $sync( 1, array( 'ja' => $vlak( 19 ), 'okolie' => 1, 'od' => 999999 ) ) ), $ids( $sync( 1, array( 'ja' => $vlak( 19 ), 'okolie' => 1, 'od' => 999999 ) ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
