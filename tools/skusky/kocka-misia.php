<?php
/** Misia Kocka číslo sedem na kóde servera: odmena, pokuta, opakovanie a dvojica. php tools/skusky/kocka-misia.php, pár sekúnd. */
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, max( 1, $n ) ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'drezina-misie', 'sucany', 'kocka-misia' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
if ( ! function_exists( 'add_user_meta' ) ) { function add_user_meta( $u, $k, $v, $j = false ) { global $META; if ( $j && isset( $META[ $u ][ $k ] ) ) { return false; } $META[ $u ][ $k ] = $v; return true; } }
$wpdb->query( 'CREATE UNIQUE INDEX IF NOT EXISTS poh_raz ON wp_mytn_pohyby (raz)' );
foreach ( array( 1, 2 ) as $u ) { mytn_pripis( $u, 0, 5000, 0, false, 'spolu', false ); }
$ms = fn() => (int) round( microtime( true ) * 1000 );
$ch = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';
$eu = fn( $u ) => (int) mytn_profil( $u )['peniaze'];
$r1 = function ( $a, $x = array() ) { if ( 'kockazac' === $a ) { update_user_meta( 1, 'mytn_mj', array() ); } return rest( array( 'akcia' => $a ) + $x ); }; // každý začiatok je v skúške nový deň
$r2 = fn( $a, $x = array() ) => mytn_kocka_rest( 2, array( 'akcia' => $a ) + $x, $ms() );
$daj = function ( $n ) { $m = get_user_meta( 1, 'mytn_kocka', true ); $m['z'] -= $n; update_user_meta( 1, 'mytn_kocka', $m ); };
over( 'bez areálu sa nezačne', true, false !== strpos( $ch( $r1( 'kockazac' ) ), 'Misiu odomkne kúpa' ) );
podnik( 'sucany' );
over( 'útek bez začiatku', 'Misia Kocka číslo sedem už skončila, začni ju znova.', $ch( $r1( 'kockautek' ) ) );
$r1( 'kockazac', array( 'obt' => 'narocna' ) ); over( 'príliš rýchlo', 'Do Vrútok sa tak rýchlo prísť nedá.', $ch( $r1( 'kockautek' ) ) );
$z = $eu( 1 ); over( 'pokuta', 500, $r1( 'kockachyt', array( 'zle' => 1 ) )['eur'] ); over( 'zopakovaná požiadavka nepokutuje znova', 0, $r1( 'kockachyt' )['eur'] ); over( 'pokuta raz', $z - 500, $eu( 1 ) ); over( 'po chytení je koniec', 'Misia Kocka číslo sedem už skončila, začni ju znova.', $ch( $r1( 'kockautek' ) ) );
$r1( 'kockazac', array( 'obt' => 'narocna' ) ); $daj( 200000 ); $z = $eu( 1 ); $r = $r1( 'kockautek' ); over( 'prvý útek v náročnej', array( 25000, 300, 1 ), array( $r['eur'], $r['xp'], $r['prvy'] ) ); over( 'peniaze prišli', $z + 25000, $eu( 1 ) ); over( 'údaje pre hru', array( 1, 1250, 'Sučany' ), array( $r['misie']['kocka']['u'], $r['misie']['kocka']['eur'], $r['misie']['kocka']['st'] ) );
foreach ( array( 6250, 0 ) as $e ) { $r1( 'kockazac', array( 'obt' => 'narocna' ) ); $daj( 200000 ); $r = $r1( 'kockautek' ); over( 'opakovanie za štvrtinu a raz za deň', $e, $r['eur'] ); }
over( 'v ten istý deň sa znova nezačne', 'Dnes si ju už splnil, znova pôjde po polnoci.', $ch( rest( array( 'akcia' => 'kockazac' ) ) ) );
// dvojica: vedie hráč 1
$d = array( 'vodic' => 1, 'rola' => 'pomocnik', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0 ); mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
over( 'druhý sa nemá kam pridať', 'Druhý hráč už misiu Kocka číslo sedem nehrá.', $ch( $r2( 'kockaprid' ) ) ); over( 'začína vodič', true, str_contains( $ch( $r2( 'kockazac' ) ), 'ten povedie rušeň' ) );
$q = $r1( 'kockazac', array( 'obt' => 'normalna' ) ); over( 'výzva pre druhého', $q['z'], mytn_spol_stav( 2, $ms() )['kocka'] ); $p = $r2( 'kockaprid' ); over( 'pridal sa', array( $q['z'], 'normalna' ), array( $p['z'], $p['ob'] ) );
$r1( 'kockanoc', array( 'z' => $q['z'], 'd' => array( 'V' => 7, 'S' => array( array( 1.234, 2, 3, 0, 0.5 ) ), 'zlykluc' => 'x', 'R' => array( 9593, 12.5, 1, 0 ) ) ) ); $o = $r2( 'kockanoc', array( 'z' => $q['z'], 'd' => array( 'ja' => array( 1, 2, 3, 0 ), 'd' => 1 ) ) ); over( 'správa vodiča', array( 7, 1.23, 9593, false ), array( (int) $o['d']['V'], $o['d']['S'][0][0], (int) $o['d']['R'][0], isset( $o['d']['zlykluc'] ) ) );
over( 'útek hlási len vodič', 'Rušeň vedie druhý hráč.', $ch( $r2( 'kockautek' ) ) ); $daj( 200000 ); $a = $eu( 2 ); $r1( 'kockautek' ); $o = $r2( 'kockanoc', array( 'z' => $q['z'], 'd' => array() ) ); over( 'druhý má plnú odmenu', array( 10000, $a + 10000 ), array( $o['hotovo']['eur'], $eu( 2 ) ) );
$q = $r1( 'kockazac', array( 'obt' => 'normalna' ) ); $r2( 'kockaprid' ); $m = get_user_meta( 1, 'mytn_kocka', true ); $m['ch'] = 0; update_user_meta( 1, 'mytn_kocka', $m ); $a = $eu( 2 ); $r1( 'kockachyt', array( 'zle' => 3 ) ); $o = $r2( 'kockanoc', array( 'z' => $q['z'], 'd' => array() ) ); over( 'chytenie končí obom', array( 3, 500, $a - 500 ), array( $o['zle'], $o['eur'], $eu( 2 ) ) );
$q = $r1( 'kockazac' ); $r2( 'kockaprid' ); $r1( 'kockaprec', array( 'z' => $q['z'] ) ); $o = $r2( 'kockanoc', array( 'z' => $q['z'], 'd' => array() ) ); over( 'vodič odišiel', 1, $o['koniec'] ?? 0 );
$S = array_values( array_filter( apply_filters( 'mytn_misie_stanic', array() ), fn( $q ) => 'Prefa Sučany' === $q['n'] ) ); over( 'je v zozname misií stanice', array( 1, 'kocka' ), array( count( $S ), $S[0]['m'][0]['id'] ?? '' ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
