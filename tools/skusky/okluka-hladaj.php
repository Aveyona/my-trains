<?php
/** Najkratšie okľuky, ktoré sa dajú naplánovať vlastným vlakom: začiatok, zastávka, cieľ, kde je cesta aspoň o 30 % dlhšia než najkratšia. php tools/skusky/okluka-hladaj.php [najviac km] */
require __DIR__ . '/server-zaklad.php';
$st = mytn_stanice_siet(); $max = ( $argv[1] ?? 25 ) * 1000; $o = array(); $n = count( $st );
mt_srand( 3 ); $t = time();
while ( time() - $t < 60 ) {
	$z = mt_rand( 0, $n - 1 ); $b = array(); foreach ( $st as $i => $s ) { if ( $i !== $z && mytn_vzd( $st[ $z ][1] / 1e7, $st[ $z ][2] / 1e7, $s[1] / 1e7, $s[2] / 1e7 ) < 9 ) { $b[] = $i; } }
	if ( count( $b ) < 3 ) { continue; }
	shuffle( $b ); $c = $b[0]; $p0 = mytn_plan_trasa( $z, array(), $c, null ); if ( ! $p0 ) { continue; }
	foreach ( array_slice( $b, 1, 6 ) as $v ) { $p = mytn_plan_trasa( $z, array( $v ), $c, null ); if ( $p && $p['m'] <= $max && $p['m'] > 1.3 * $p0['m'] ) { $o[ "$z-$v-$c" ] = array( $p['m'], $p0['m'], $p['plat'], $st[ $z ][0], $st[ $v ][0], $st[ $c ][0] ); } }
}
usort( $o, fn( $a, $b ) => $a[0] <=> $b[0] ); foreach ( array_slice( $o, 0, 15 ) as $q ) { echo implode( ' | ', $q ), "\n"; }
