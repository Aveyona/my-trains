<?php
/** Dobrovoľný výcvik na parný rušeň na skutočnom kóde servera: učivo, test zadarmo, cvičenia a to, že nič iné nemení. Spustenie z priečinka my-trains: php tools/skusky/para.php (treba pdo_sqlite) */
function mytn_server_ohlas() {}
require __DIR__ . '/server-zaklad.php';
$zle = 0;
function ok( $n, $ma, $je ) { global $zle; $d = $ma === $je; $zle += $d ? 0 : 1; echo ( $d ? 'ok   ' : 'ZLE  ' ) . $n . ( $d ? '' : ': ' . json_encode( $je, 256 ) . ' má byť ' . json_encode( $ma, 256 ) ) . "\n"; }
function p( $b, $kz = 'p' ) { $r = mytn_vycvik_rest( new WP_REST_Request( $b + array( 'kurz' => $kz ) ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r; }
function test( $zle ) { // $zle = koľko odpovedí je nesprávnych
	p( array( 'akcia' => 'test', 'k' => 'pis' ) ); $o = array();
	foreach ( mytn_vycvik( 1, 'p' )['q']['q'] as $n => $c ) { $o[] = array_search( $n < $zle ? 1 : 0, $c[3], true ); }
	return p( array( 'akcia' => 'odpovede', 'o' => $o ) );
}
$K = mytn_vycvik_ucivo( 'p' ); $zla = array(); $sch = file_get_contents( MYTN_DIR . 'src/vycvik-schemy.js' );
foreach ( $K as $k => $c ) {
	if ( ! $c['z'] || ! $c['c'] || $c['u'] ) { $zla[] = $k; } // zoradenie v krátkom kurze nemá kde byť
	foreach ( $c['o'] as $q ) { if ( ! $q[2] || 3 !== count( $q[3] ) || 4 !== count( array_unique( array_merge( array( $q[2] ), $q[3] ) ) ) ) { $zla[] = $q[0]; } }
	foreach ( $c['c'] as $x ) { foreach ( $x[1] as $r ) { if ( '% ' === substr( $r, 0, 2 ) && ! str_contains( $sch, '  ' . trim( explode( '|', substr( $r, 2 ) )[0] ) . ': [' ) ) { $zla[] = $r; } } }
}
ok( 'učivo je úplné', array(), $zla );
ok( 'päť lekcií, 32 otázok', array( 5, 32 ), array( count( $K ), array_sum( array_map( fn( $c ) => count( $c['o'] ), $K ) ) ) );
$pred = array( mytn_vycvik( 1 ), mytn_vycvik( 1, 's' ), mytn_vycvik_profil( 1 ) );
$r = p( array( 'akcia' => 'stav' ) ); ok( 'kurz je zadarmo a test sa dá robiť hneď', array( 0, '', array( 12, 10, 10 ) ), array( $r['kolok']['eur'], $r['chyba']['pis'], $r['pisom'] ) );
$r = test( 3 ); ok( '9 z 12 nestačí', array( false, 1, 0 ), array( $r['vysledok']['ok'], $r['n'], $r['ok'] ) );
$r = test( 2 ); ok( '10 z 12 stačí', array( true, true, 'P' ), array( $r['vysledok']['ok'], $r['ok'] > 0, $r['cislo'][0] ) );
ok( 'cvičenie sa nedá splniť hneď', true, is_string( p( array( 'akcia' => 'cvicenie', 'k' => 'j', 'n' => 0 ) ) ) || is_string( p( array( 'akcia' => 'cvicenie', 'k' => 'j', 'n' => 3 ) ) ) );
$s = mytn_vycvik( 1, 'p' ); $s['tz'] = array( 'j', mytn_vycvik_teraz() - 200000 ); mytn_vycvik_uloz( 1, $s );
$r = p( array( 'akcia' => 'cvicenie', 'k' => 'j', 'n' => 3 ) ); ok( 'odjazdené cvičenie sa zapíše', array( 'j' => 3 ), (array) $r['tr'] );
ok( 'cvičenia kurzov sa nemiešajú', array( 'Také cvičenie nie je.', 'Také cvičenie nie je.' ), array( p( array( 'akcia' => 'cvicenie', 'k' => 'j', 'n' => 0 ), 'r' ), p( array( 'akcia' => 'cvicenie', 'k' => 'z', 'n' => 0 ) ) ) );
ok( 'výcvik rušňovodiča, sprievodcu, zámok ani oprávnenia sa nezmenili', $pred, array( mytn_vycvik( 1 ), mytn_vycvik( 1, 's' ), mytn_vycvik_profil( 1 ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
