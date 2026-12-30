<?php
// Stáli cestujúci na serveri: poradie krokov, prestávka, iný vlak, úloha hneď, odmena, zlý vstup. php tools/skusky/stali.php
define( 'ABSPATH', 1 );
$M = array(); $XP = 0; $zle = 0;
class WP_Error { function __construct( $k, $t, $d = null ) {} }
function get_user_meta( $u, $k, $j ) { global $M; return $M[ $k ] ?? ''; }
function update_user_meta( $u, $k, $v ) { global $M; $M[ $k ] = stripslashes( $v ); }
function wp_slash( $v ) { return addslashes( $v ); }
function wp_json_encode( $v ) { return json_encode( $v ); }
function mytn_cheat( $u ) { return false; }
function mytn_pripis( $u, $xp ) { global $XP; $XP += $xp; }
require dirname( __DIR__, 2 ) . '/includes/stali.php';
function ok( $n, $v, $x = null ) { global $zle; if ( ! $v ) { $zle++; } echo $v ? 'ok  ' : 'ZLE ', $n, null === $x ? '' : ' ' . json_encode( $x ), "\n"; }
function k( $id, $k, $tr, $t, $d = array() ) { return mytn_stali_rest( 1, array( 'akcia' => 'stalkrok', 'id' => $id, 'k' => $k, 'tr' => $tr, 'd' => $d ), $t ); }
$e = function ( $r ) { return $r instanceof WP_Error; }; $t = 1000000000000; $m = 600000;
$r = mytn_stali_rest( 1, array( 'akcia' => 'stalinfo' ), $t ); ok( 'nový hráč začína od začiatku', 4 === count( $r['S'] ) && 0 === $r['S']['ema']['k'] && 0 === $r['S']['ema']['cakaj'] );
ok( 'neznámy človek a preskočený krok', $e( k( 'x', 0, 'v1', $t ) ) && $e( k( 'ema', 2, 'v1', $t ) ) && $e( mytn_stali_rest( 1, array( 'akcia' => 'stalkrok', 'id' => array(), 'k' => 0 ), $t ) ) );
$r = k( 'ema', 0, 'v1', $t, array( 1, 99, -5 ) ); ok( 'prvý krok', 1 === $r['S']['ema']['k'] && 20 === $r['xp'] && array( 1, 9, 0 ) === $r['S']['ema']['d'], $r['S']['ema'] );
ok( 'ten istý krok druhýkrát, priskoro, ten istý vlak', $e( k( 'ema', 0, 'v2', $t + 2 * $m ) ) && $e( k( 'ema', 1, 'v2', $t + 1000 ) ) && $e( k( 'ema', 1, 'v1', $t + 2 * $m ) ) );
for ( $i = 1; $i < 4; $i++ ) { $r = k( 'ema', $i, 'v' . ( $i + 1 ), $t + 2 * $i * $m ); } ok( 'koniec príbehu dá 100 XP, spolu 160', 4 === $r['S']['ema']['k'] && 160 === $XP, $XP ); ok( 'po konci nič', $e( k( 'ema', 4, 'v9', $t + 99 * $m ) ) );
k( 'jozef', 0, 'v1', $t ); $r = k( 'jozef', 1, 'v1', $t + 5000 ); ok( 'úloha sa dá splniť hneď aj v tom istom vlaku', ! $e( $r ) && 2 === $r['S']['jozef']['k'] ); ok( 'po úlohe sa čaká', $e( k( 'jozef', 2, 'v2', $t + 9000 ) ) && $r['S']['jozef']['cakaj'] === $m );
echo $zle ? "CHYBA\n" : "bez chýb\n"; exit( $zle ? 1 : 0 );
