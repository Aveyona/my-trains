<?php
/** Misia Výkres z roku 1940 na kóde servera: odmena, pokuta, opakovanie a dvojica. php tools/skusky/vykres.php, pár sekúnd. */
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'drezina-misie', 'vykres' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
if ( ! function_exists( 'add_user_meta' ) ) { function add_user_meta( $u, $k, $v, $j = false ) { global $META; if ( $j && isset( $META[ $u ][ $k ] ) ) { return false; } $META[ $u ][ $k ] = $v; return true; } }
$wpdb->query( 'CREATE UNIQUE INDEX IF NOT EXISTS poh_raz ON wp_mytn_pohyby (raz)' );
foreach ( array( 1, 2 ) as $u ) { mytn_pripis( $u, 0, 5000, 0, false, 'spolu', false ); }
$ms = fn() => (int) round( microtime( true ) * 1000 );
$ch = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';
$eu = fn( $u ) => (int) mytn_profil( $u )['peniaze'];
$r1 = function ( $a, $x = array() ) { if ( 'vykzac' === $a ) { update_user_meta( 1, 'mytn_mj', array() ); } return rest( array( 'akcia' => $a ) + $x ); }; // každý začiatok je v skúške nový deň
$r2 = fn( $a, $x = array() ) => mytn_vykres_rest( 2, array( 'akcia' => $a ) + $x, $ms() );
$daj = function ( $n ) { $m = get_user_meta( 1, 'mytn_vykres', true ); $m['z'] -= $n; update_user_meta( 1, 'mytn_vykres', $m ); };
over( 'bez areálu sa nezačne', true, false !== strpos( $ch( $r1( 'vykzac' ) ), 'Misiu odomkne kúpa' ) );
podnik( 'turany' );
over( 'útek bez začiatku', 'Misia Výkres z roku 1940 už skončila, začni ju znova.', $ch( $r1( 'vykutek' ) ) );
$r1( 'vykzac', array( 'obt' => 'narocna' ) ); over( 'príliš rýchlo', 'Rušeň nemohol byť tak rýchlo preč.', $ch( $r1( 'vykutek' ) ) );
$z = $eu( 1 ); over( 'pokuta', 500, $r1( 'vykchyt', array( 'zle' => 1 ) )['eur'] ); over( 'zopakovaná požiadavka nepokutuje znova', 0, $r1( 'vykchyt' )['eur'] ); over( 'pokuta raz', $z - 500, $eu( 1 ) ); over( 'po chytení je koniec', 'Misia Výkres z roku 1940 už skončila, začni ju znova.', $ch( $r1( 'vykutek' ) ) );
$r1( 'vykzac', array( 'obt' => 'narocna' ) ); $daj( 200000 ); $z = $eu( 1 ); $r = $r1( 'vykutek' ); over( 'prvý útek v náročnej', array( 17500, 300, 1 ), array( $r['eur'], $r['xp'], $r['prvy'] ) ); over( 'peniaze prišli', $z + 17500, $eu( 1 ) ); over( 'údaje pre hru', array( 1, 875, 'Turany' ), array( $r['misie']['vyk']['u'], $r['misie']['vyk']['eur'], $r['misie']['vyk']['st'] ) );
foreach ( array( 4375, 0 ) as $e ) { $r1( 'vykzac', array( 'obt' => 'narocna' ) ); $daj( 200000 ); $r = $r1( 'vykutek' ); over( 'opakovanie za štvrtinu a raz za deň', $e, $r['eur'] ); }
over( 'v ten istý deň sa znova nezačne', 'Dnes si ju už splnil, znova pôjde po polnoci.', $ch( rest( array( 'akcia' => 'vykzac' ) ) ) );
// dvojica: vedie hráč 1
$d = array( 'vodic' => 1, 'rola' => 'pomocnik', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0 ); mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
over( 'druhý sa nemá kam pridať', 'Druhý hráč už misiu Výkres z roku 1940 nehrá.', $ch( $r2( 'vykprid' ) ) ); over( 'začína vodič', true, str_contains( $ch( $r2( 'vykzac' ) ), 'ten povedie rušeň' ) );
$q = $r1( 'vykzac', array( 'obt' => 'normalna' ) ); over( 'výzva pre druhého', $q['z'], mytn_spol_stav( 2, $ms() )['vyk'] ); $p = $r2( 'vykprid' ); over( 'pridal sa', array( $q['z'], 'normalna' ), array( $p['z'], $p['ob'] ) );
$r1( 'vyknoc', array( 'z' => $q['z'], 'd' => array( 'V' => 7, 'S' => array( array( 1.234, 2, 3, 0, 0.5 ) ), 'zlykluc' => 'x', 'R' => array( 9593, 12.5, 1, 0 ) ) ) ); $o = $r2( 'vyknoc', array( 'z' => $q['z'], 'd' => array( 'ja' => array( 1, 2, 3, 0 ), 'd' => 1 ) ) ); over( 'správa vodiča', array( 7, 1.23, 9593, false ), array( (int) $o['d']['V'], $o['d']['S'][0][0], (int) $o['d']['R'][0], isset( $o['d']['zlykluc'] ) ) );
over( 'útek hlási len vodič', 'Rušeň vedie druhý hráč.', $ch( $r2( 'vykutek' ) ) ); $daj( 200000 ); $a = $eu( 2 ); $r1( 'vykutek' ); $o = $r2( 'vyknoc', array( 'z' => $q['z'], 'd' => array() ) ); over( 'druhý má plnú odmenu', array( 7000, $a + 7000 ), array( $o['hotovo']['eur'], $eu( 2 ) ) );
$q = $r1( 'vykzac', array( 'obt' => 'normalna' ) ); $r2( 'vykprid' ); $m = get_user_meta( 1, 'mytn_vykres', true ); $m['ch'] = 0; update_user_meta( 1, 'mytn_vykres', $m ); $a = $eu( 2 ); $r1( 'vykchyt', array( 'zle' => 3 ) ); $o = $r2( 'vyknoc', array( 'z' => $q['z'], 'd' => array() ) ); over( 'chytenie končí obom', array( 3, 500, $a - 500 ), array( $o['zle'], $o['eur'], $eu( 2 ) ) );
$q = $r1( 'vykzac' ); $r2( 'vykprid' ); $r1( 'vykprec', array( 'z' => $q['z'] ) ); $o = $r2( 'vyknoc', array( 'z' => $q['z'], 'd' => array() ) ); over( 'vodič odišiel', 1, $o['koniec'] ?? 0 );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
