<?php
// Misie zlatej bane na serveri: kto ich smie hrať, dvojica, kroky, udalosti čerpadiel a telefónu, odmena a opakovanie. php tools/skusky/bana-misie.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 1000, xp = 0 WHERE user_id = $u" ); }
$ma = fn( $u ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$A  = function ( $u, $b ) { $GLOBALS['UID'] = $u; $r = mytn_bm_rest( $u, $b, $GLOBALS['T'] ); return is_wp_error( $r ) ? $r->m : $r; };
$T  = (int) ( microtime( true ) * 1000 );
over( 'bez bane nie', true, str_contains( $A( 1, array( 'akcia' => 'bmzac', 'id' => 'fara' ) ), 'majú jej majitelia' ) );
$wpdb->query( "INSERT INTO wp_mytn_bane (bana, user_id, plat, cas, od) VALUES ('kremnica', 1, 1500000, 1, 1)" );
$c = $A( 1, array( 'akcia' => 'bmcfg' ) )['bm']; over( 'ponuka majiteľa', array( 1, 6000, '', '' ), array( $c['ma'], $c['m'][0]['eur'], $c['m'][0]['zam'], $c['m'][1]['zam'] ) );
over( 'cudzí hráč má misie zamknuté', true, '' !== $A( 2, array( 'akcia' => 'bmcfg' ) )['bm']['m'][0]['zam'] );
over( 'neznáma misia', 'Táto misia v bani nie je.', $A( 1, array( 'akcia' => 'bmzac', 'id' => 'x' ) ) );
$r = $A( 1, array( 'akcia' => 'bmzac', 'id' => 'fara', 'obt' => 'normalna' ) ); over( 'začiatok', array( 0, 1 ), array( $r['bana']['k'], $r['bana']['vedie'] ) );
over( 'krok sa nedá preskočiť', 'Tento krok ešte nie je na rade.', $A( 1, array( 'akcia' => 'bmkrok', 'k' => 2 ) ) );
over( 'ani dva naraz', 'Tento krok ešte nie je na rade.', $A( 1, array( 'akcia' => 'bmkrok', 'k' => 1 ) ) );
for ( $k = 1; $k < 5; $k++ ) { $T += 4000; $r = $A( 1, array( 'akcia' => 'bmkrok', 'k' => $k ) ); } over( 'štyri kroky', 4, $r['bana']['k'] );
$T += 4000; over( 'príliš rýchlo', 'Tak rýchlo sa vozíky odviezť nedali.', $A( 1, array( 'akcia' => 'bmkrok', 'k' => 5 ) ) );
$nas = mytn_obtiaznosti()['normalna'] ?? 1; $T += 420000; $r = $A( 1, array( 'akcia' => 'bmkrok', 'k' => 5 ) ); over( 'odmena podľa obtiažnosti', array( (int) ( 6000 * $nas ), 500, (int) ( 1000 + 6000 * $nas ) ), array( $r['hotovo']['eur'] ?? $r, $r['hotovo']['xp'], $ma( 1 ) ) );
over( 'po skončení sa nedá pokračovať', true, str_contains( $A( 1, array( 'akcia' => 'bmkrok', 'k' => 5 ) ), 'už skončila' ) );
$den = function () { foreach ( array( 1, 2, 3 ) as $u ) { update_user_meta( $u, 'mytn_mj', array() ); } }; // ďalší deň
over( 'v ten istý deň druhýkrát nie', 'Dnes si ju už splnil, znova pôjde po polnoci.', $A( 1, array( 'akcia' => 'bmzac', 'id' => 'fara' ) ) );
$fara = function () use ( $A, $den ) { global $T; $den(); $A( 1, array( 'akcia' => 'bmzac', 'id' => 'fara' ) ); for ( $k = 1; $k < 5; $k++ ) { $T += 4000; $A( 1, array( 'akcia' => 'bmkrok', 'k' => $k ) ); } $T += 420000; return $A( 1, array( 'akcia' => 'bmkrok', 'k' => 5 ) )['hotovo']['eur']; };
over( 'opakovanie: štvrtina a raz za deň', array( 1500, 0 ), array( $fara(), $fara() ) );
// dvojica
over( 'Voda sama nejde', true, str_contains( $A( 1, array( 'akcia' => 'bmzac', 'id' => 'voda' ) ), 'pre dvoch' ) );
foreach ( array( 1 => 2, 2 => 1 ) as $x => $y ) { mytn_spol_uloz( $x, array( 's' => $y, 'vodic' => 2, 'rola' => 'banik', 'od' => $T, 'cis' => 5, 'st' => array(), 'voz' => 0 ) ); }
over( 'začína ten, kto vedie', true, str_contains( $A( 1, array( 'akcia' => 'bmzac', 'id' => 'voda' ) ), 'začína ten' ) );
$r = $A( 2, array( 'akcia' => 'bmzac', 'id' => 'voda' ) ); over( 'vedúci bez bane, baňu má druhý', 'voda', $r['bana']['id'] ?? $r );
$r = $A( 1, array( 'akcia' => 'bmzac', 'id' => 'voda' ) ); over( 'druhý sa pripojí', array( 0, 'Hráč 2' ), array( $r['bana']['vedie'] ?? $r, $r['bana']['druhy']['meno'] ) );
$A( 1, array( 'akcia' => 'bmstav', 'poz' => array( 'u' => 1400, 'f' => 1, 'w' => 1390.4 ), 'ev' => array( array( 'cerp', 1 ), array( 'cerp', 3 ), array( 'zle', 1 ) ) ) ); $T += 1000;
$r = $A( 2, array( 'akcia' => 'bmstav', 'poz' => array( 'u' => 160, 'd' => 1, 'v' => 2.5 ), 'pok' => 1 ) )['bana']; over( 'vedúci vidí čerpadlá a polohu druhého', array( array( 1, 3 ), 0, 1390.4, 1 ), array( array_column( $r['ev'], 2 ), $r['ev'][0][3], $r['druhy']['poz']['w'], $r['pok'] ) );
foreach ( array( 1, 2, 3 ) as $k ) { $T += 4000; $A( 2, array( 'akcia' => 'bmkrok', 'k' => $k ) ); } $T += 420000; $m = $ma( 1 ); $r = $A( 2, array( 'akcia' => 'bmkrok', 'k' => 4 ) );
over( 'obaja dostanú celú odmenu zníženú o štvrtinu', array( 9000, 9000, 1 ), array( $r['hotovo']['eur'] ?? $r, $ma( 1 ) - $m, $r['hotovo']['pok'] ) );
$r = $A( 1, array( 'akcia' => 'bmstav', 'poz' => array() ) ); over( 'druhý sa odmenu dozvie raz', array( 9000, true ), array( $r['hotovo']['eur'] ?? $r, is_string( $A( 1, array( 'akcia' => 'bmstav', 'poz' => array() ) ) ) ) );
over( 'pokus sa ráta majiteľovi bane, vedúcemu bez bane nie', array( true, false ), array( mytn_mj_dnes( 1, 'bm-voda' ), mytn_mj_dnes( 2, 'bm-voda' ) ) );
$A( 2, array( 'akcia' => 'bmzac', 'id' => 'proti' ) ); $A( 2, array( 'akcia' => 'bmkoniec' ) ); over( 'keď vedúci odíde, druhý nemôže pokračovať', 'Druhý hráč z bane odišiel.', $A( 1, array( 'akcia' => 'bmkrok', 'k' => 1 ) ) );
// príbeh: časť pod zemou otvorí nočný vlak
foreach ( $INIT[20] as $f ) { if ( str_contains( ( new ReflectionFunction( $f ) )->getFileName(), 'zlato.php' ) ) { update_option( 'mytn_zlato_misie', 1 ); $f(); } }
over( 'k starším misiám pribudne len nočný vlak', array( array( 'hzlato7' ), array( 'xzla71' ) ), array( array_values( preg_grep( '/^hzlato/', array_keys( mytn_misie_moje()['hlavne'] ) ) ), array_values( preg_grep( '/^xzla/', array_keys( mytn_misie_moje()['bocne'] ) ) ) ) );
over( 'nočný vlak je zamknutý', true, str_contains( apply_filters( 'mytn_misia_preco', '', 1, 'hzlato7' ), 'vyvez zlato' ) );
delete_user_meta( 1, 'mytn_spol' ); delete_user_meta( 2, 'mytn_spol' ); $r = $A( 1, array( 'akcia' => 'bmzac', 'id' => 'vozik' ) ); over( 'príbeh sa dá začať sám', 'vozik', $r['bana']['id'] ?? $r );
for ( $k = 1; $k < 6; $k++ ) { $T += 4000; $A( 1, array( 'akcia' => 'bmkrok', 'k' => $k ) ); } $T += 600000; $r = $A( 1, array( 'akcia' => 'bmkrok', 'k' => 6 ) )['hotovo'];
over( 'odmena a nový vlak v ponuke', array( 12000, true ), array( $r['eur'], in_array( 'hzlato7', array_column( $r['hlavne'], 'id' ), true ) ) ); over( 'nočný vlak je otvorený', '', apply_filters( 'mytn_misia_preco', '', 1, 'hzlato7' ) );
mytn_zlato_dukat( 1, 'hzlato7', $T ); over( 'odznak s dukátom', true, in_array( 'dukat', mytn_profil( 1 )['odznaky'], true ) );
// Hodruša a Pezinok: každá baňa má svoje misie a svojho majiteľa
over( 'majiteľ Kremnice nemá misie Hodruše', true, str_contains( $A( 1, array( 'akcia' => 'bmzac', 'id' => 'spad' ) ), 'Tichý permoník' ) );
$wpdb->query( "INSERT INTO wp_mytn_bane (bana, user_id, plat, cas, od) VALUES ('hodrusa', 3, 900000, 1, 1)" ); $c = $A( 3, array( 'akcia' => 'bmcfg' ) )['bm']; $v = array_values( array_filter( $c['m'], fn( $m ) => '' === $m['zam'] ) );
over( 'ponuka majiteľa Hodruše', array( 1, array( 'spad', 'smena', 'metrov' ), array( 'Hodruša, baňa' ) ), array( $c['ma'], array_column( $v, 'id' ), array_values( array_unique( array_column( $v, 'st' ) ) ) ) );
$r = $A( 3, array( 'akcia' => 'bmzac', 'id' => 'spad' ) ); for ( $k = 1; $k < 5; $k++ ) { $T += 4000; $A( 3, array( 'akcia' => 'bmkrok', 'k' => $k ) ); } $T += 300000; over( 'odmena za Dlhý spád', array( 5000, 400 ), array_values( array_intersect_key( $A( 3, array( 'akcia' => 'bmkrok', 'k' => 5 ) )['hotovo'], array( 'eur' => 1, 'xp' => 1 ) ) ) );
$UID = 3; $P = array_values( array_filter( apply_filters( 'mytn_misie_stanic', array() ), fn( $q ) => 'Misie zlatej bane' === $q['n'] && str_contains( $q['st'], 'baňa' ) ) );
over( 'Príbehy staníc: tri bane, kúpiť sa dá každá, ktorú hráč nemá, aj keď ju má iný', array( array( 'Kremnica, baňa', 1500000, 4 ), array( 'Hodruša, baňa', null, 3 ), array( 'Pezinok, baňa', 1200000, 3 ) ), array_map( fn( $q ) => array( $q['st'], $q['kup'][2] ?? null, count( $q['m'] ) ), $P ) );
foreach ( mytn_bm_misie() as $id => $m ) { over( "údaje misie $id", true, $m['min'] > 0 && $m['k'] > 3 && $m['eur'] >= 5000 && isset( MYTN_BANE[ mytn_bm_bana( $id )['bana'] ] ) ); }
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
