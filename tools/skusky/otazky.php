<?php
/** Otázky všetkých testov: jedna správna odpoveď, žiadna možnosť dvakrát, žiadna otázka dvakrát v kurze; odovzdanie testu dvakrát. php tools/skusky/otazky.php */
function mytn_server_ohlas() {}
defined( 'DB_NAME' ) || define( 'DB_NAME', 'skuska' );
require __DIR__ . '/server-zaklad.php';
$mm = fn( $x ) => mb_strtolower( trim( $x, " .!?" ) );
$sada = array();
foreach ( array( 'r' => 'rušňovodič a preskúšanie', 'v' => 'výpravca', 's' => 'sprievodca', 'p' => 'parný rušeň' ) as $kz => $n ) {
	foreach ( mytn_vycvik_ucivo( $kz ) as $c ) {
		foreach ( $c['o'] as $o ) { $sada[ $n ][] = array( $o[0], $o[1], $o[2], $o[3] ); }
		foreach ( $c['u'] as $u ) { $sada[ "$n, ústna" ][] = array( $u[0], '', 'x', $u[1] ); }
	}
}
foreach ( MYTN_PSY_SITUACIE as $o ) { $sada['psychotest'][] = array( $o[0], '', $o[1], array_slice( $o, 2 ) ); }
foreach ( MYTN_PSYCH_OT as $o ) { $sada['vyšetrovňa'][] = array( $o[0], '', $o[1], array_slice( $o, 2 ) ); }
foreach ( $sada as $n => $L ) {
	$chyby = array();
	$videl = array();
	foreach ( $L as $o ) {
		$m = array_map( $mm, array_merge( array( $o[2] ), $o[3] ) );
		$q = $mm( $o[0] ) . '|' . $o[1];
		if ( '' === $o[2] || count( $m ) < 3 || count( array_unique( $m ) ) < count( $m ) || in_array( '', $m, true ) || isset( $videl[ $q ] ) ) { $chyby[] = $o[0]; }
		$videl[ $q ] = 1;
	}
	over( "$n: " . count( $L ) . ' otázok', array(), $chyby );
}

// preskúšanie: odovzdanie dvakrát, starý test, obrázky
$v = function ( $b ) { $r = mytn_vycvik_rest( new WP_REST_Request( $b + array( 'kurz' => 'x' ) ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r; };
mytn_presk_zacni( 1, 5 );
$dobre = fn() => array_map( fn( $c ) => $c[2] ? array_map( fn( $j ) => array_search( $j, $c[3], true ), range( 0, count( $c[3] ) - 1 ) ) : array_search( 0, $c[3], true ), mytn_vycvik( 1, 'x' )['q']['q'] );
$t = $v( array( 'akcia' => 'test', 'k' => 'pis' ) );
over( 'rozrobený test hra vidí', $t['id'], $v( array( 'akcia' => 'stav' ) )['test'] );
$o = array( 'akcia' => 'odpovede', 'id' => $t['id'], 'o' => $dobre() );
$a = $v( $o );
over( 'písomný test prešiel', array( true, 30 ), array( $a['vysledok']['ok'], $a['vysledok']['spravne'] ) );
$b = $v( array( 'o' => array() ) + $o );
over( 'druhé odovzdanie vráti ten istý výsledok', array( $a['vysledok'], $a['pis'] ), array( $b['vysledok'], $b['pis'] ) );
over( 'cudzí test sa neprijme', true, is_string( $v( array( 'id' => 'abc' ) + $o ) ) );
$t = $v( array( 'akcia' => 'test', 'k' => 'ust' ) );
$o = array( 'akcia' => 'odpovede', 'id' => $t['id'], 'o' => $dobre() );
$a = $v( $o );
$b = $v( $o );
over( 'ústna skúška vybaví preskúšanie aj na dvakrát', array( true, true, false ), array( $a['vysledok']['ok'], $b['vysledok']['ok'], mytn_presk_treba( 1 ) ) );
mytn_presk_zacni( 1, 6 );
$t = $v( array( 'akcia' => 'test', 'k' => 'pis' ) );
over( 'hra spred opravy odovzdá test bez čísla', true, $v( array( 'akcia' => 'odpovede', 'o' => $dobre() ) )['vysledok']['ok'] );
mytn_presk_zacni( 1, 7 );
$t = $v( array( 'akcia' => 'test', 'k' => 'pis' ) );
mytn_presk_zrus( 1 );
over( 'preukaz vrátený počas testu', array( 'Preskúšanie už nepotrebuješ, tento test netreba odovzdať.', false ), array( $v( array( 'akcia' => 'odpovede', 'id' => $t['id'], 'o' => array() ) ), $v( array( 'akcia' => 'stav' ) )['presk']['treba'] ) );
$n = 0;
for ( $i = 0; $i < 150; $i++ ) { foreach ( mytn_vycvik_vyber( 'znacky', 'r', array( 'zar', 'zv' ) ) as $c ) { $n += in_array( mytn_vycvik_ucivo( 'r' )['znacky']['o'][ $c[1] ][1], array( 'zar', 'zv' ), true ) ? 1 : 0; } }
over( 'otázka bez obrázka sa nedá', 0, $n );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
