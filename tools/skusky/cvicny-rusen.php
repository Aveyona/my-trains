<?php
/** Cvičný rušeň za celý výcvik: učivo + cvičné jazdenie + preukaz v ľubovoľnom poradí, raz na účet, nedá sa predať. php tools/skusky/cvicny-rusen.php */
function mytn_server_ohlas() {}
function user_can() { return false; }
require __DIR__ . '/server-zaklad.php';
$OPT['mytn_uvitanie'] = 0;
$K    = mytn_vycvik_ucivo( 'r' );
$vsetko = array_map( fn( $c ) => count( $c['c'] ), $K );
function c( $b ) { $r = mytn_vycvik_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; }
function nastav( $z ) { mytn_vycvik_uloz( 1, $z + mytn_vycvik( 1 ) ); }
function garaz() { global $wpdb; return (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_garaz WHERE typ = '742' AND user_id = 1" ); }
function cvic( $k, $n, $cas = 200000 ) { c( array( 'akcia' => 'cvicenie', 'k' => $k, 'n' => 0 ) ); $s = mytn_vycvik( 1 ); $s['tz'][1] -= $cas; mytn_vycvik_uloz( 1, $s ); return c( array( 'akcia' => 'cvicenie', 'k' => $k, 'n' => $n ) ); }
over( 'cvičenie bez začiatku', 'Cvičenie sa nerátalo, skús ho ešte raz.', c( array( 'akcia' => 'cvicenie', 'k' => 'o', 'n' => 3 ) ) );
over( 'neznáme cvičenie', 'Také cvičenie nie je.', c( array( 'akcia' => 'cvicenie', 'k' => 'x', 'n' => 3 ) ) );
over( 'priveľmi rýchle cvičenie', 'Cvičenie sa nerátalo, skús ho ešte raz.', cvic( 'r', 3, 0 ) );
nastav( array( 'ok' => 5 ) );
c( array( 'akcia' => 'stav' ) );
over( 'len testy a preukaz: rušeň nie je', 0, garaz() );
nastav( array( 'c' => $vsetko ) );
c( array( 'akcia' => 'stav' ) );
over( 'bez cvičného jazdenia rušeň nie je', 0, garaz() );
foreach ( array( 'o', 'r', 'z', 'b' ) as $k ) { cvic( $k, 2 ); }
cvic( 'r', 1 );
over( 'horší výsledok neprepíše lepší', 2, mytn_vycvik( 1 )['tr']['r'] );
over( 'štyri cvičenia nestačia', 0, garaz() );
$r = cvic( 's', 1 );
over( 'posledné cvičenie prinesie rušeň', array( 1, 1, true ), array( garaz(), $r['novyrusen'] ?? 0, c( array( 'akcia' => 'stav' ) )['rusen']['ma'] ) );
c( array( 'akcia' => 'stav' ) );
over( 'druhý už nepríde', 1, garaz() );
$g = array_values( array_filter( mytn_garaz_stav( 1 )['vozidla'], fn( $v ) => ! empty( $v['cvicny'] ) ) );
over( 'v garáži je označený', array( 1, '742' ), array( count( $g ), $g[0]['typ'] ?? '' ) );
$x = mytn_garaz_rest( new WP_REST_Request( array( 'akcia' => 'predaj', 'kod' => $g[0]['kod'] ?? '' ) ) );
over( 'predať sa nedá', array( 'Cvičný rušeň z výcviku sa predať nedá.', 1 ), array( is_wp_error( $x ) ? $x->m : $x, garaz() ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
