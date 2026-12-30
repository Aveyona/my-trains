<?php
/** Výcvik sprievodcu na skutočnom kóde servera: učivo, kolok, test, opravné pokusy, oprávnenie. Spustenie z priečinka my-trains: php tools/skusky/sprievodca.php (treba pdo_sqlite) */
function mytn_server_ohlas() {}
require __DIR__ . '/server-zaklad.php';
$zle = 0;
function ok( $n, $ma, $je ) { global $zle; $d = $ma === $je; $zle += $d ? 0 : 1; echo ( $d ? 'ok   ' : 'ZLE  ' ) . $n . ( $d ? '' : ': ' . json_encode( $je, 256 ) . ' má byť ' . json_encode( $ma, 256 ) ) . "\n"; }
function s( $b ) { $r = mytn_vycvik_rest( new WP_REST_Request( $b + array( 'kurz' => 's' ) ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r; }
$OPT['mytn_uvitanie'] = 0; // uvítacie peniaze by pomýlili zostatky
function peniaze() { global $wpdb; return (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 1' ); }
function test( $pokaz ) {
	s( array( 'akcia' => 'test', 'k' => 'pis' ) );
	$o = array();
	foreach ( mytn_vycvik( 1, 's' )['q']['q'] as $n => $c ) { $o[] = array_search( $n < $pokaz ? 1 : 0, $c[3], true ); }
	return s( array( 'akcia' => 'odpovede', 'o' => $o ) );
}
$K = mytn_vycvik_ucivo( 's' ); $zla = array();
foreach ( $K as $k => $c ) { foreach ( $c['o'] as $q ) { if ( ! $q[2] || 4 !== count( array_unique( array_merge( array( $q[2] ), $q[3] ) ) ) ) { $zla[] = $q[0]; } } if ( ! $c['z'] || ! $c['c'] ) { $zla[] = $k; } }
ok( 'učivo je úplné', array(), $zla );
ok( 'štyri lekcie, dosť otázok', array( 4, true ), array( count( $K ), array_sum( array_map( fn( $c ) => count( $c['o'] ), $K ) ) >= 20 ) );
ok( 'na začiatku oprávnenie nie je', array( false, false, false ), array( mytn_sprievodca_ma( 1 ), mytn_sprievodca_ma( 0 ), mytn_vycvik_profil( 1 )['spr'] ) );
ok( 'test bez kolku nejde ani bez lekcií', 'Najprv zaplať kolok za skúšku.', s( array( 'akcia' => 'test', 'k' => 'pis' ) ) );
ok( 'kolok bez peňazí nejde', true, str_starts_with( s( array( 'akcia' => 'kolok', 'suma' => 20 ) ), 'Na kolok potrebuješ' ) );
ok( 'iné skúšky kurz nemá', array( 'Taký test nie je.', 'Taký test nie je.', 'Taký test nie je.' ), array( s( array( 'akcia' => 'test', 'k' => 'pult' ) ), s( array( 'akcia' => 'test', 'k' => 'ust' ) ), s( array( 'akcia' => 'test', 'k' => 'dvere' ) ) ) );
mytn_vycvik_uloz( 1, array( 'c' => array_map( fn( $c ) => count( $c['c'] ), $K ) ) + mytn_vycvik( 1, 's' ) );
ok( 'test bez kolku nejde', true, is_string( s( array( 'akcia' => 'test', 'k' => 'pis' ) ) ) );
mytn_pripis( 1, 0, 10, 0, false, 'vypravca', false );
ok( 'bez peňazí sa kolok nezaplatí', array( true, 10 ), array( is_string( s( array( 'akcia' => 'kolok', 'suma' => 20 ) ) ), peniaze() ) );
mytn_pripis( 1, 0, 90, 0, false, 'vypravca', false );
ok( 'iná cena sa odmietne', array( true, 100 ), array( is_string( s( array( 'akcia' => 'kolok', 'suma' => 1 ) ) ), peniaze() ) );
$r = s( array( 'akcia' => 'kolok', 'suma' => 20 ) ); ok( 'kolok stojí 20 €', array( true, 80 ), array( $r['kolok']['ma'] ?? $r, peniaze() ) );
ok( 'druhý raz sa neplatí', array( true, 80 ), array( is_string( s( array( 'akcia' => 'kolok', 'suma' => 20 ) ) ), peniaze() ) );
$r = test( 3 ); ok( '9 z 12 nestačí', array( false, false, 1 ), array( $r['vysledok']['ok'], mytn_sprievodca_ma( 1 ), $r['n'] ) );
test( 12 ); $r = test( 12 ); ok( 'po troch neúspechoch treba nový kolok', array( false, 0 ), array( $r['kolok']['ma'], $r['n'] ) );
ok( 'lekcie ostali prečítané', '', $r['chyba']['pis'] );
s( array( 'akcia' => 'kolok', 'suma' => 20 ) );
$r = test( 2 ); ok( '10 z 12 stačí, preukaz hneď', array( true, true, true, 'S', 60 ), array( $r['vysledok']['ok'], mytn_sprievodca_ma( 1 ), mytn_vycvik_profil( 1 )['spr'], $r['cislo'][0], peniaze() ) );
ok( 'preukaz rušňovodiča ani výpravcu tým nevznikol', array( false, 0 ), array( mytn_vycvik_ma( 1 ), mytn_vycvik( 1, 'v' )['ok'] ) );
ok( 'iný hráč oprávnenie nemá', false, mytn_sprievodca_ma( 2 ) );
$OPT['mytn_sprievodca_kolok'] = 0; ok( 'kolok 0 znamená zadarmo', 0, mytn_vycvik_kolok( 's' ) );
$OPT['mytn_vycvik_nast'] = array( 'zap' => 0 ); ok( 'kolok rušňovodiča a výpravcu sa tým nezmenil', array( 66, 77 ), array( mytn_vycvik_kolok( 'r' ), mytn_vycvik_kolok( 'v' ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
