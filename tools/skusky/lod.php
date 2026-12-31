<?php
// Lístok na loď po Liptovskej Mare na serveri: cena, platba, platnosť, dvojitá kúpa. php tools/skusky/lod.php
define( 'ABSPATH', 1 );
$M = array(); $P = 30; $zle = 0;
class WP_Error { public $t; function __construct( $k, $t, $d = null ) { $this->t = $t; } }
function get_user_meta( $u, $k, $j ) { global $M; return $M[ $k ] ?? ''; }
function update_user_meta( $u, $k, $v ) { global $M; $M[ $k ] = $v; }
function mytn_profil_zaloz( $u ) {}
function mytn_profil( $u ) { global $P; return array( 'peniaze' => $P ); }
function mytn_zaplat( $u, $e, $d, $p ) { global $P; if ( $P < $e ) { return false; } $P -= $e; return true; }
require dirname( __DIR__, 2 ) . '/includes/lod.php';
function ok( $n, $v, $x = null ) { global $zle; if ( ! $v ) { $zle++; } echo $v ? 'ok  ' : 'ZLE ', $n, null === $x ? '' : ' ' . json_encode( $x, JSON_UNESCAPED_UNICODE ), "\n"; }
$t = 1000 * 3600000; $l = function ( $n, $k = 0 ) use ( $t ) { return mytn_lod_rest( 1, array( 'akcia' => 'lodlistok', 'kup' => $k ), $t + $n ); };
$r = $l( 0 ); ok( 'bez kúpy len povie cenu', 12 === $r['eur'] && 0 === $r['zost'] && 30 === $P, $r );
$r = $l( 0, 1 ); ok( 'lístok sa zaplatil a platí 2 h', 18 === $P && 7200000 === $r['zost'] && 18 === $r['profil']['peniaze'], $r );
$r = $l( 60000, 1 ); ok( 'platný lístok sa druhýkrát neplatí', 18 === $P && 7140000 === $r['zost'], $r );
$r = $l( 7200001 ); ok( 'po 2 h neplatí', 0 === $r['zost'] ); $l( 7200001, 1 ); ok( 'dá sa kúpiť nový', 6 === $P );
ok( 'bez peňazí lístok nie je', $l( 20000000, 1 ) instanceof WP_Error && 6 === $P );
echo $zle ? "CHYBA\n" : "bez chýb\n"; exit( $zle ? 1 : 0 );
