<?php
// Pôžičky od banky na serveri: hranica 50 000 €, príjem bez darov, splátky po dňoch, omeškanie a pokuty, prednosť pred nákupom, predčasné splatenie, nastavenia. php tools/skusky/banka.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX b1 ON wp_mytn_pozicky (aktivna)' ); $wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$P    = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_banka_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma   = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$nast = fn( $u, $e ) => $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = $e WHERE user_id = $u" );
$ber  = fn( $s, $d = 30, $u = 1 ) => $P( array( 'akcia' => 'pozicaj', 'suma' => $s, 'dni' => $d, 'splatka' => mytn_banka_splatka( $s, $d, mytn_banka_nast()['urok'] ) ), $u );
$den  = fn( $d ) => mytn_ms_datum( mytn_polnoc( $d ) );
$posun = fn( $d, $u = 1 ) => $wpdb->query( "UPDATE wp_mytn_pozicky SET den = '" . $den( $d ) . "' WHERE aktivna = $u" ); // posledný zúčtovaný deň bol pred $d dňami
$zar  = function ( $u, $eur, $druh, $raz, $d ) use ( $wpdb ) { $wpdb->insert( 'wp_mytn_pohyby', array( 'user_id' => $u, 'cas' => mytn_polnoc( $d ) + 1000, 'druh' => $druh, 'suma' => $eur, 'popis' => '', 'raz' => $raz ) ); };
foreach ( array( 1, 2, 3, 4 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $nast( $u, 0 ); }
$sucet = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT COALESCE(SUM(suma), 0) FROM wp_mytn_pohyby WHERE user_id = $u AND druh <> 'x'" );

$s = $P( array( 'akcia' => 'stav' ) ); over( 'stav bez pôžičky', array( 1500000, 50000, array( 10, 30, 60, 90 ), 0, null ), array( $s['max'], $s['volne'], $s['lehoty'], $s['unesie'], $s['p'] ) );
over( 'zlé vstupy', array( true, true, true, true ), array( str_contains( $ber( 999 ), 'od 1' ), str_contains( $ber( 1500001 ), 'do 1' ), str_contains( $ber( 5000, 31 ), 'dobu' ), str_contains( $P( array( 'akcia' => 'pozicaj', 'suma' => '5000', 'dni' => 30, 'splatka' => 1 ) ), 'od 1' ) ) );
over( 'zmenené podmienky', true, str_contains( $P( array( 'akcia' => 'pozicaj', 'suma' => 50000, 'dni' => 30, 'splatka' => 1 ) ), 'zmenili' ) );
over( '50 001 € bez príjmu nejde', array( true, 0 ), array( str_contains( $ber( 50001 ), 'dosť vysoký príjem' ), $ma() ) );
$r = $ber( 50000 ); $sp = mytn_banka_splatka( 50000, 30, 2 );
over( '50 000 € bez príjmu ide', array( 50000, 50000, $sp, 30, $den( -3 ) ), array( $ma(), $r['p']['dlh'], $r['p']['splatka'], $r['p']['zostava'], $r['p']['dalsia'] ) );
over( 'druhá pôžička naraz nejde', array( true, 50000 ), array( str_contains( $ber( 1000 ), 'už máš' ), $ma() ) );
over( 'jedinečný kľúč nepustí dve ani mimo kontroly', 0, $wpdb->query( "INSERT IGNORE INTO wp_mytn_pozicky (user_id, aktivna, suma, dni, splatka, istina, den) VALUES (1, 1, 1, 1, 1, 1, '2026-01-01')" ) );
over( 'požičané sa neráta do príjmu', 0, $r['prijem'] );

// splátky: všetkých 30 dní, na účte je dosť
$posun( 1 ); $r = $P( array( 'akcia' => 'stav' ) ); over( 'jeden deň: úrok 100 €', array( 50000 - $sp, 50000 - $sp + 100 ), array( $ma(), $r['p']['dlh'] ) );
$P( array( 'akcia' => 'stav' ) ); over( 'druhý raz v ten istý deň nič', 50000 - $sp, $ma() );
$nast( 1, 100000 ); $posun( 40 ); $r = $P( array( 'akcia' => 'stav' ) ); $q = $wpdb->get_row( 'SELECT * FROM wp_mytn_pozicky WHERE user_id = 1' );
over( 'po 30 splátkach je splatená a nič nechýba', array( null, 0, 0, 0, true ), array( $r['p'], (int) $q->istina, (int) $q->dlzne, (int) $q->pok, $q->koniec > 0 ) );
over( 'zaplatené sedí s účtom', array( 100000 - ( (int) $q->zapl - $sp ), true ), array( $ma(), $q->zapl > 51000 && $q->zapl < 52000 ) );

// omeškanie
$ber( 50000, 30, 2 ); $nast( 2, 1000 ); $posun( 1, 2 ); $r = $P( array( 'akcia' => 'stav' ), 2 );
over( 'na splátku chýba: vezme, čo je', array( 0, $sp - 1000 ), array( $ma( 2 ), $r['p']['dlzne'] ) );
$posun( 1, 2 ); $r = $P( array( 'akcia' => 'stav' ), 2 ); over( 'ďalší deň: pokuta 1 %', ( $sp - 1000 ) + $sp + (int) ceil( ( $sp - 1000 ) / 100 ), $r['p']['dlzne'] );
over( 'správa o omeškaní raz', 1, (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_zasahy_rv WHERE user_id = 2 AND co = 'banka'" ) );
$posun( 400, 2 ); $r = $P( array( 'akcia' => 'stav' ), 2 ); $q = mytn_banka_riadok( 2 ); over( 'rok nečinnosti: pokuty najviac 10 % a dlh sa zastaví', array( 5000, 0, true ), array( (int) $q->pok, (int) $q->istina, $r['p']['dlh'] < 57000 ) );
$dlh = $r['p']['dlh']; $nast( 2, $dlh + 5000 ); over( 'nákup za viac, ako ostane po dlhu, nejde a banka má svoje', array( false, 5000, null ), array( mytn_zaplat( 2, 6000, 'priemysel', 'x' ), $ma( 2 ), mytn_banka_riadok( 2 ) ) );
$ber( 10000, 10, 3 ); $nast( 3, 0 ); $posun( 2, 3 ); $P( array( 'akcia' => 'stav' ), 3 ); $nast( 3, 500 ); over( 'oprava ide aj s omeškaním', array( true, 0 ), array( mytn_zaplat( 3, 500, 'oprava', 'x' ), $ma( 3 ) ) );

// príjem
foreach ( array( array( 1000000, 'uvitanie', null ), array( 1000000, 'spravca', 'spravca-1' ), array( 1000000, 'predaj', null ), array( 1000000, 'priemysel', null ), array( 1000000, 'sutaz', null ), array( 1000000, 'herna', 'herna-v-1' ), array( 1000000, 'pozicka', null ), array( 1000000, 'akcia', null ), array( 1000000, 'kod', 'kod-1' ), array( 1000000, 'jazda', null, 20 ) ) as $x ) { $zar( 4, $x[0], $x[1], $x[2], $x[3] ?? 2 ); }
over( 'dary, predaj, súťaže, výhry, pôžičky a staré jazdy príjem nie sú', 0, mytn_banka_prijem( 4, mytn_banka_nast() ) );
$zar( 4, 70000, 'jazda', null, 0 ); over( 'jeden dobrý deň sa delí siedmimi', 10000, mytn_banka_prijem( 4, mytn_banka_nast() ) );
$zar( 4, 80000, 'priemysel', 'priemysel-1-x', 13 ); $zar( 4, -10000, 'oprava', null, 1 ); $zar( 4, -500000, 'vozidlo', null, 1 ); over( 'podnik sa ráta, oprava odráta, nákup nie: 140 000 / 14', 10000, mytn_banka_prijem( 4, mytn_banka_nast() ) );
over( 'splátka do polovice príjmu', array( true, true ), array( str_contains( $ber( 500000, 90, 4 ), 'dosť vysoký' ), is_array( $ber( 400000, 90, 4 ) ) ) );
over( 'na účet prišlo 400 000 €', 400000, $ma( 4 ) );

// predčasné splatenie
$e = 400000 + 800; over( 'zlá suma a málo peňazí', array( true, 'Na účte nemáš dosť peňazí.' ), array( str_contains( $P( array( 'akcia' => 'splat', 'cena' => 400000 ), 4 ), 'treba' ), $P( array( 'akcia' => 'splat', 'cena' => $e ), 4 ) ) );
$nast( 4, 401000 ); $r = $P( array( 'akcia' => 'splat', 'cena' => $e ), 4 ); over( 'splatené s úrokom za dnešok', array( null, 200 ), array( $r['p'], $ma( 4 ) ) );
over( 'druhé splatenie nič nestrhne', array( 'Pôžička je už splatená.', 200 ), array( $P( array( 'akcia' => 'splat', 'cena' => $e ), 4 ), $ma( 4 ) ) );
$q = mytn_biznis( 4 ); over( 'Môj biznis: dlh a graf', array( 0, true ), array( $q['banka']['dlh'], in_array( 'pozicka', array_column( $q['fin']['p'], 1 ), true ) ) );
$OPT['mytn_banka_nast'] = array( 'zap' => 0, 'dnimax' => 45, 'urok' => 0 ); $s = $P( array( 'akcia' => 'stav' ), 4 ); over( 'vypnuté, iné lehoty, bez úroku', array( 'Banka teraz nové pôžičky nedáva.', array( 10, 30, 45 ), 1000 ), array( $ber( 10000, 30, 4 ), $s['lehoty'], mytn_banka_splatka( 45000, 45, 0 ) ) ); unset( $OPT['mytn_banka_nast'] );
$wpdb->query( 'DROP TABLE wp_mytn_pozicky' ); over( 'chýbajúca tabuľka sa vytvorí sama', true, is_array( $ber( 10000, 10, 4 ) ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
