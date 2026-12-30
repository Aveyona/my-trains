<?php
// Herňa v Ružomberku na serveri: vstup pre každého, prehry pre majiteľov stanice, stropy, výplaty všetkých polí, súčet pohybov, stávka na vlak. php tools/skusky/herna.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
function user_can( $u, $p ) { return false; }
require __DIR__ . '/server-zaklad.php';
if ( ! function_exists( 'mytn_herna_rest' ) ) { require MYTN_DIR . 'includes/herna.php'; }
mytn_herna_install(); $wpdb->query( 'CREATE UNIQUE INDEX h1 ON wp_mytn_herna (user_id)' ); $wpdb->query( 'CREATE UNIQUE INDEX h2 ON wp_mytn_herna_dni (den, user_id)' ); $wpdb->query( 'CREATE UNIQUE INDEX p1 ON wp_mytn_podiely (st, c)' );
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_herna_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$h  = fn( $c ) => $wpdb->get_var( "SELECT $c FROM wp_mytn_herna WHERE user_id = 1" );
foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 1000000 WHERE user_id = $u" ); }
over( 'vojde každý, aj bez podielu', array( 5000, array() ), array( $P( array( 'akcia' => 'stav' ), 2 )['zvysok'], $P( array( 'akcia' => 'stav' ) )['tipy'] ) );
// výplaty: každé pole vracia hráčovi v priemere 36/37 vkladu
$zl = array(); foreach ( array_merge( array_map( fn( $n ) => 'n' . $n, range( 0, 36 ) ), array( 't1', 't2', 't3', 's1', 's2', 's3', 'cervena', 'cierna', 'parne', 'neparne', 'male', 'velke' ) ) as $p ) { $s = 0; for ( $n = 0; $n < 37; $n++ ) { $s += mytn_herna_nasobok( $p, $n ); } if ( 36 !== $s ) { $zl[ $p ] = $s; } }
over( 'každé pole má súčet výplat 36 z 37', array(), $zl );
over( 'konkrétne výplaty', array( 36, 3, 3, 2, 0, 0, 2 ), array( mytn_herna_nasobok( 'n17', 17 ), mytn_herna_nasobok( 't2', 13 ), mytn_herna_nasobok( 's3', 36 ), mytn_herna_nasobok( 'cierna', 17 ), mytn_herna_nasobok( 'parne', 0 ), mytn_herna_nasobok( 'cierna', 0 ), mytn_herna_nasobok( 'velke', 19 ) ) );
foreach ( array( array( 'n37' => 10 ), array( 'n5' => 5 ), array( 'n5' => 15 ), array( 'n5' => -10 ), array( 'n5' => '10' ), array( 'x' => 10 ), array( 'n05' => 10 ) ) as $s ) { over( 'neplatná stávka ' . json_encode( $s ), 'Táto stávka neplatí.', $P( array( 'akcia' => 'tocit', 'stavky' => $s ) ) ); }
over( 'strop na číslo', 'Na jedno číslo môžeš staviť najviac 50 €.', $P( array( 'akcia' => 'tocit', 'stavky' => array( 'n5' => 60 ) ) ) );
over( 'strop na točenie', 'Na jedno točenie môžeš staviť spolu najviac 500 €.', $P( array( 'akcia' => 'tocit', 'stavky' => array( 'cervena' => 500, 'n5' => 10 ) ) ) );
over( 'bez stávky', 'Najprv polož stávku.', $P( array( 'akcia' => 'tocit', 'stavky' => array() ) ) );
over( 'chybné stávky nič nestrhli', 1000000, $ma() );
$z = 1000000; $nes = 0; for ( $i = 0; $i < 300; $i++ ) { $r = $P( array( 'akcia' => 'tocit', 'stavky' => array( 'neparne' => 100, 'n0' => 10 ) ) ); if ( ! is_array( $r ) ) { $wpdb->query( 'UPDATE wp_mytn_herna SET prehra = 0' ); continue; } $c = 110; $v = ( 0 === $r['cislo'] ? 360 : 0 ) + ( $r['cislo'] % 2 ? 200 : 0 ); $z += $v - $c; $nes += (int) ( $v !== $r['vyhra'] || $z !== $r['profil']['peniaze'] ); }
over( '300 točení: výhra a zostatok sedia', 0, $nes );
over( 'súčet pohybov = zmena zostatku', $ma() - 1000000, (int) $wpdb->get_var( "SELECT SUM(suma) FROM wp_mytn_pohyby WHERE user_id = 1 AND (druh = 'herna' OR popis LIKE 'Ruleta%')" ) );
over( 'vsadené a vyhraté v riadku', $ma() - 1000000, (int) $h( 'vyhrate - vsadene' ) );
$dnes = mytn_ms_datum( time() * 1000 ); over( 'čistá prehra dňa pre majiteľov stanice', array( 1 => 1000000 - $ma() ), mytn_herna_prehry( $dnes ) );
update_option( 'mytn_testeri', array( 1 ) ); over( 'skúšobný účet sa neráta', array(), mytn_herna_prehry( $dnes ) ); update_option( 'mytn_testeri', array() ); over( 'iný deň je prázdny', array(), mytn_herna_prehry( '2020-01-01' ) );
// denný strop, rezerva, nový deň
$wpdb->query( 'UPDATE wp_mytn_herna SET prehra = 4950' ); $m = $ma();
over( 'denný strop', array( true, $m ), array( str_contains( $P( array( 'akcia' => 'tocit', 'stavky' => array( 'cervena' => 60 ) ) ), 'Ešte môžeš staviť 50' ), $ma() ) );
$wpdb->query( "UPDATE wp_mytn_herna SET den = '2020-01-01'" ); over( 'nový deň sa ráta od nuly', 5000, $P( array( 'akcia' => 'stav' ) )['zvysok'] );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 5050 WHERE user_id = 1' );
over( 'posledných 5 000 € sa nedá staviť', array( true, 5050 ), array( str_contains( $P( array( 'akcia' => 'tocit', 'stavky' => array( 'cervena' => 60 ) ) ), 'staviť nedajú' ), $ma() ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000 WHERE user_id = 1' );
$r = mytn_herna_riadok( 1 ); over( 'dve stávky naraz: prejde len jedna', array( '', true, 99900 ), array( mytn_herna_vklad( 1, $r, 100, 'Ruleta' ), str_contains( mytn_herna_vklad( 1, $r, 100, 'Ruleta' ), 'ešte spracúva' ), $ma() ) );
// stávka na vlak
over( 'vlak: treba tri čísla', 'Vyber tri čísla od 0 do 36.', $P( array( 'akcia' => 'vlak', 'tipy' => array( 1, 2, 37 ) ) ) );
$r = $P( array( 'akcia' => 'vlak', 'tipy' => array( 7, 8, 9 ) ) ); over( 'vlak: vklad 10 €', array( array( 7, 8, 9 ), 0, 99890 ), array( $r['tipy'], $r['trafene'], $ma() ) );
over( 'vlak: druhá naraz nejde', 'Stávka na vlak už beží, najprv ju dohraj.', $P( array( 'akcia' => 'vlak', 'tipy' => array( 1, 2, 3 ) ) ) );
$g = fn() => (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_garaz WHERE user_id = 1' ); $vid = array( 0, 0, 0 ); $chyb = 0;
for ( $i = 0; $i < 4000 && ! ( $vid[0] && $vid[1] && $vid[2] ); $i++ ) { // stav sa nastaví tesne pred koniec, číslo losuje stále server
	$tr = $i % 3; $wpdb->query( "UPDATE wp_mytn_herna SET tipy = '7,8,9', trafene = $tr" ); $g0 = $g(); $r = $P( array( 'akcia' => 'tocit' ) ); $ok = array( 7, 8, 9 )[ $tr ] === $r['cislo'];
	$cakam = $ok ? ( 2 === $tr ? array( array(), 0, 4 ) : array( array( 7, 8, 9 ), $tr + 1, 0 ) ) : array( array(), 0, 0 ); $chyb += (int) ( $cakam !== array( $r['tipy'], $r['trafene'], $g() - $g0 ) || $r['vlak']['ok'] !== $ok ); $vid[ $tr ] += (int) $ok;
}
over( 'vlak: postup, koniec aj výhra sedia vo všetkých krokoch', array( 0, true ), array( $chyb, $vid[0] && $vid[1] && $vid[2] ) ); echo "skúšaných točení $i\n";
over( 'vyhraný vlak je rušeň 350 a tri vozne', array( '350', 'B', 'B', 'B' ), $wpdb->get_col( 'SELECT typ FROM wp_mytn_garaz WHERE user_id = 1 ORDER BY id LIMIT 4' ) );
$c = array_fill( 0, 37, 0 ); for ( $i = 0; $i < 37000; $i++ ) { ++$c[ random_int( 0, 36 ) ]; } echo 'losovanie, najmenej a najviac z 1 000 očakávaných: ', min( $c ), ' ', max( $c ), "\n";
