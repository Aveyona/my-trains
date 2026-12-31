<?php
/** Misia Posledná para na kóde servera: odmena, rušeň raz, pokuta, opakovanie a dvojica. php tools/skusky/para-misie.php, pár sekúnd. */
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'drezina-misie', 'para-misie' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
if ( ! function_exists( 'add_user_meta' ) ) { function add_user_meta( $u, $k, $v, $j = false ) { global $META; if ( $j && isset( $META[ $u ][ $k ] ) ) { return false; } $META[ $u ][ $k ] = $v; return true; } }
$wpdb->query( 'CREATE UNIQUE INDEX IF NOT EXISTS poh_raz ON wp_mytn_pohyby (raz)' );
foreach ( array( 1, 2 ) as $u ) { mytn_pripis( $u, 0, 5000, 0, false, 'spolu', false ); }
$ms = fn() => (int) round( microtime( true ) * 1000 );
$ch = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';
$eu = fn( $u ) => (int) mytn_profil( $u )['peniaze'];
$g  = fn( $u ) => (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_garaz WHERE user_id = $u AND typ = '4751'" );
$r1 = fn( $a, $x = array() ) => rest( array( 'akcia' => $a ) + $x );
$r2 = fn( $a, $x = array() ) => mytn_para_rest( 2, array( 'akcia' => $a ) + $x, $ms() );
$daj = function ( $n ) { $m = get_user_meta( 1, 'mytn_para', true ); $m['z'] -= $n; update_user_meta( 1, 'mytn_para', $m ); };
over( 'útek bez začiatku', 'Misia Posledná para už skončila, začni ju znova.', $ch( $r1( 'parautek' ) ) );
over( 'rušeň sa nedá kúpiť', 'Toto vozidlo sa nepredáva, dá sa získať len za misie.', $ch( mytn_garaz_rest( new WP_REST_Request( array( 'akcia' => 'kup', 'rusen' => 1, 'typ' => '4751' ) ) ) ) );
$r1( 'parazac', array( 'obt' => 'narocna' ) ); over( 'príliš rýchlo', 'Rušeň nemohol byť tak rýchlo preč.', $ch( $r1( 'parautek' ) ) );
$z = $eu( 1 ); over( 'pokuta', 500, $r1( 'parachyt', array( 'zle' => 1 ) )['eur'] ); over( 'zopakovaná požiadavka nepokutuje znova', 0, $r1( 'parachyt' )['eur'] ); over( 'pokuta raz', $z - 500, $eu( 1 ) ); over( 'po chytení je koniec', 'Misia Posledná para už skončila, začni ju znova.', $ch( $r1( 'parautek' ) ) );
$r1( 'parazac', array( 'obt' => 'narocna' ) ); $daj( 200000 ); $z = $eu( 1 ); $r = $r1( 'parautek' ); over( 'prvý útek v náročnej', array( 40000, 500, 1, 1 ), array( $r['eur'], $r['xp'], $r['prvy'], $r['dar'] ) ); over( 'peniaze prišli', $z + 40000, $eu( 1 ) ); over( 'rušeň je v depe', 1, $g( 1 ) ); over( 'údaje pre hru', array( 1, 2000, 'Prievidza' ), array( $r['misie']['para']['u'], $r['misie']['para']['eur'], $r['misie']['para']['st'] ) );
foreach ( array( 10000, 0 ) as $e ) { $r1( 'parazac', array( 'obt' => 'narocna' ) ); $daj( 200000 ); $r = $r1( 'parautek' ); over( 'opakovanie za štvrtinu a raz za deň, rušeň nepribudne', array( $e, 0, 1 ), array( $r['eur'], $r['dar'], $g( 1 ) ) ); }
// dvojica: vedie hráč 1
$d = array( 'vodic' => 1, 'rola' => 'pomocnik', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0 ); mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
over( 'druhý sa nemá kam pridať', 'Druhý hráč už misiu Posledná para nehrá.', $ch( $r2( 'paraprid' ) ) ); over( 'začína vodič', true, str_contains( $ch( $r2( 'parazac' ) ), 'ten povedie rušeň' ) );
$q = $r1( 'parazac', array( 'obt' => 'normalna' ) ); over( 'výzva pre druhého', $q['z'], mytn_spol_stav( 2, $ms() )['para'] ); $p = $r2( 'paraprid' ); over( 'pridal sa', array( $q['z'], 'normalna' ), array( $p['z'], $p['ob'] ) );
$r1( 'paranoc', array( 'z' => $q['z'], 'd' => array( 'V' => 7, 'S' => array( array( 1.234, 2, 3, 0, 0.5 ) ), 'zlykluc' => 'x', 'R' => array( 9593, 12.5, 1, 0 ) ) ) ); $o = $r2( 'paranoc', array( 'z' => $q['z'], 'd' => array( 'ja' => array( 1, 2, 3, 0 ), 'd' => 1 ) ) ); over( 'správa vodiča', array( 7, 1.23, 9593, false ), array( (int) $o['d']['V'], $o['d']['S'][0][0], (int) $o['d']['R'][0], isset( $o['d']['zlykluc'] ) ) );
over( 'útek hlási len vodič', 'Rušeň vedie druhý hráč.', $ch( $r2( 'parautek' ) ) ); $daj( 200000 ); $a = $eu( 2 ); $r1( 'parautek' ); $o = $r2( 'paranoc', array( 'z' => $q['z'], 'd' => array() ) ); over( 'druhý má plnú odmenu a svoj rušeň', array( 16000, 1, 1, $a + 16000 ), array( $o['hotovo']['eur'], $o['hotovo']['dar'], $g( 2 ), $eu( 2 ) ) );
$q = $r1( 'parazac', array( 'obt' => 'normalna' ) ); $r2( 'paraprid' ); $m = get_user_meta( 1, 'mytn_para', true ); $m['ch'] = 0; update_user_meta( 1, 'mytn_para', $m ); $a = $eu( 2 ); $r1( 'parachyt', array( 'zle' => 3 ) ); $o = $r2( 'paranoc', array( 'z' => $q['z'], 'd' => array() ) ); over( 'chytenie končí obom', array( 3, 500, $a - 500 ), array( $o['zle'], $o['eur'], $eu( 2 ) ) );
$q = $r1( 'parazac' ); $r2( 'paraprid' ); $r1( 'paraprec', array( 'z' => $q['z'] ) ); $o = $r2( 'paranoc', array( 'z' => $q['z'], 'd' => array() ) ); over( 'vodič odišiel', 1, $o['koniec'] ?? 0 );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
