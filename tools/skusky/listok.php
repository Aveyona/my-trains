<?php
// Cesta s cieľom na serveri: cena, platba, skorý príchod, cudzí cieľ, pečiatka, strop XP. php tools/skusky/listok.php
define( 'ABSPATH', 1 );
define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' );
$M = array(); $P = 10; $XP = 0; $zle = 0;
class WP_Error { public $t; function __construct( $k, $t, $d = null ) { $this->t = $t; } }
function get_user_meta( $u, $k, $j ) { global $M; return $M[ $k ] ?? ''; }
function update_user_meta( $u, $k, $v ) { global $M; $M[ $k ] = stripslashes( $v ); }
function delete_user_meta( $u, $k ) { global $M; unset( $M[ $k ] ); }
function wp_slash( $v ) { return addslashes( $v ); }
function wp_json_encode( $v, $o = 0 ) { return json_encode( $v, $o ); }
function mytn_cheat( $u ) { return false; }
function mytn_profil_zaloz( $u ) {}
function mytn_zaplat( $u, $e, $d, $p ) { global $P; if ( $P < $e ) { return false; } $P -= $e; return true; }
function mytn_pripis( $u, $xp ) { global $XP; $XP += $xp; }
$s = file_get_contents( MYTN_DIR . 'includes/misie.php' ); // len funkcie so sieťou staníc
foreach ( array( 'mytn_stanice_siet', 'mytn_vzd', 'mytn_trasa_km' ) as $f ) { preg_match( '/^function ' . $f . '\(.*?^}/ms', $s, $m ); eval( $m[0] ); }
require MYTN_DIR . 'includes/listok.php';
function ok( $n, $v, $x = null ) { global $zle; if ( ! $v ) { $zle++; } echo $v ? 'ok  ' : 'ZLE ', $n, null === $x ? '' : ' ' . json_encode( $x, JSON_UNESCAPED_UNICODE ), "\n"; }
$N = array_column( mytn_stanice_siet(), 0 ); $i = function ( $n ) use ( $N ) { return array_search( $n, $N, true ); };
$a = $i( 'Trenčín' ); $b = $i( 'Púchov' ); $c = $i( 'Žilina osobná stanica' ); $t = 1000 * 3600000;
$r = mytn_listok_rest( 1, array( 'akcia' => 'cesinfo', 'z' => $a, 'st' => array( $b, $c ) ), $t ); ok( 'ceny rastú so vzdialenosťou', $r['ceny'][0] < $r['ceny'][1] && $r['ceny'][0] > 0, $r );
ok( 'neznáma stanica', mytn_listok_rest( 1, array( 'akcia' => 'cesinfo', 'z' => $a, 'st' => array( 99999 ) ), $t ) instanceof WP_Error );
$r = mytn_listok_rest( 1, array( 'akcia' => 'cesstart', 'z' => $a, 'dal' => $b, 'st' => $c ), $t ); ok( 'lístok sa zaplatil', ! empty( $r['ok'] ) && $P === 10 - $r['eur'], array( $r, $P ) );
ok( 'priskorý príchod server odmietne', mytn_listok_rest( 1, array( 'akcia' => 'ceskoniec', 'st' => $c ), $t + 120000 ) instanceof WP_Error );
ok( 'iná stanica ako na lístku', mytn_listok_rest( 1, array( 'akcia' => 'ceskoniec', 'st' => $b ), $t + 3000000 ) instanceof WP_Error );
$r = mytn_listok_rest( 1, array( 'akcia' => 'ceskoniec', 'st' => $c, 'miesto' => 1 ), $t + 3000000 ); ok( 'nová pečiatka a XP', $r['nova'] && 1 === $r['pec'] && $r['xp'] === $XP && $XP > 30, $r );
ok( 'druhýkrát sa ten istý lístok neuzná', mytn_listok_rest( 1, array( 'akcia' => 'ceskoniec', 'st' => $c ), $t + 3000001 ) instanceof WP_Error ); $P = 9999; $XP = 0; $t += 2 * 3600000;
$r = null; for ( $k = 0; $k < 20; $k++ ) { mytn_listok_rest( 1, array( 'akcia' => 'cesstart', 'z' => $a, 'dal' => $c, 'st' => $c ), $t + $k * 90000 ); $r = mytn_listok_rest( 1, array( 'akcia' => 'ceskoniec', 'st' => $c ), $t + $k * 90000 + 61000 ); } ok( 'strop XP za hodinu, stará pečiatka nie je nová', 300 === $XP && ! $r['nova'] && 1 === $r['pec'], array( $XP, $r ) );
$P = 100; $r0 = mytn_listok_rest( 1, array( 'akcia' => 'cesstart', 'z' => $a, 'st' => $c ), $t )['eur']; ok( 'lôžko stojí príplatok', $r0 + 12 === mytn_listok_rest( 1, array( 'akcia' => 'cesstart', 'z' => $a, 'st' => $c, 'lozko' => 1 ), $t )['eur'] );
$P = 0; ok( 'bez peňazí lístok nie je', mytn_listok_rest( 1, array( 'akcia' => 'cesstart', 'z' => $a, 'st' => $c ), $t ) instanceof WP_Error );
echo $zle ? "CHYBA\n" : "bez chýb\n"; exit( $zle ? 1 : 0 );
