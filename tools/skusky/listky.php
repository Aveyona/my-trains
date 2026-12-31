<?php
/** Odmena za neplatné lístky na kóde servera: overenie miesta, každé raz, strop, neprávom obvinený, reštart, výplata po misii aj v službe mimo nej. php tools/skusky/listky.php */
$JA = 1;
function get_current_user_id() { return $GLOBALS['JA']; }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'sprievodca', 'dvaja' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$META[2]['mytn_sprievodca'] = json_encode( array( 'ok' => 1000 ) );
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_mytn_spravy (id INTEGER PRIMARY KEY, od INT, komu INT, typ TEXT, text TEXT, ciel INT, cas INT)' );
if ( isset( $argv[1] ) ) { $o = ''; for ( $i = 0; $i < 600; $i++ ) { $o .= mytn_listky_chybny( (int) $argv[1], ( $i % 13 ) . '.' . $i ) ? 1 : 0; } echo $o; exit; } // pre listky.mjs: rovnaký výpočet ako v hre
$t = (int) round( microtime( true ) * 1000 );
$dvoj = function ( $rola ) use ( &$t ) { $d = array( 'vodic' => 1, 'rola' => $rola, 'od' => $t, 'cis' => 5, 'st' => array(), 'voz' => 0 ); mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d ); mytn_spol_misia( 1, $t ); };
$miesta = function ( $seed, $ch, $n ) { $L = array(); for ( $i = 0; count( $L ) < $n; $i++ ) { $k = ( 1 + intdiv( $i, 60 ) ) . '.' . ( $i % 60 ); if ( mytn_listky_chybny( $seed, $k ) === $ch ) { $L[] = $k; } } return $L; };
$pod = function ( $k, $zle = 0, $misia = 1, $u = 2 ) use ( &$t ) { $t += 5000; $r = mytn_listky_rest( $u, array( 'k' => $k, 'zle' => $zle, 'misia' => $misia ), $t ); return is_wp_error( $r ) ? $r->get_error_message() : $r['n']; };
$ma  = function ( $u ) { return (int) ( mytn_profil( $u )['peniaze'] ?? 0 ); };
mytn_profil_zaloz( 1 ); mytn_profil_zaloz( 2 );
$dvoj( 'sprievodca' ); $s = mytn_spol_stav( 2, $t ); $seed = $s['lsd'] ?? 0;
over( 'číslo misie vidí len sprievodca', array( true, false ), array( $seed > 0, isset( mytn_spol_stav( 1, $t )['lsd'] ) ) );
$Z = $miesta( $seed, true, 10 ); $D = $miesta( $seed, false, 3 ); $nie = 'Tento lístok sa nezapočíta.';
over( 'odhalený podvod sa ráta, druhýkrát nie', array( 1, $nie ), array( $pod( $Z[0] ), $pod( $Z[0] ) ) );
over( 'platný lístok nie je podvod a podvodník nie je neprávom obvinený', array( $nie, $nie ), array( $pod( $D[0] ), $pod( $Z[1], 1 ) ) );
over( 'neprávom obvinený sa zapíše', 1, $pod( $D[0], 1 ) );
over( 'príliš rýchlo za sebou nie', true, is_wp_error( mytn_listky_rest( 2, array( 'k' => $Z[1], 'misia' => 1 ), $t + 1000 ) ) );
over( 'rušňovodič lístky nekontroluje', 'V tejto misii lístky nekontroluješ.', $pod( $Z[2], 0, 1, 1 ) );
for ( $i = 1; $i < 8; $i++ ) { $pod( $Z[ $i ] ); }
over( 'strop na misiu', array( 8, $nie ), array( mytn_spol_stav( 2, $t )['lisn'], $pod( $Z[8] ) ) );
$a = array( $ma( 1 ), $ma( 2 ) ); $o = mytn_spol_odmena( 1, 4000, 100, 1, $t );
over( 'po misii dostane každý svoje', array( 8, 1100, 400 ), array( $o['lis']['n'], $o['lis']['eur'], $o['lis']['vodic'] ) );
over( 'peniaze sú pripísané', array( $o['eur'] + 400, $o['jeho'] + 1100 ), array( $ma( 1 ) - $a[0], $ma( 2 ) - $a[1] ) );
$dvoj( 'sprievodca' ); $s2 = mytn_spol_stav( 2, $t )['lsd']; $pod( $miesta( $s2, true, 1 )[0] ); mytn_spol_misia( 1, $t );
over( 'reštart misie: iné lístky a od nuly', array( true, 0 ), array( mytn_spol_stav( 2, $t )['lsd'] !== $s2, mytn_spol_stav( 2, $t )['lisn'] ) );
$pod( $miesta( mytn_spol_stav( 2, $t )['lsd'], false, 1 )[0], 1 ); $a = $ma( 2 ); $o = mytn_spol_odmena( 1, 4000, 100, 1, $t ); over( 'len neprávom obvinený nikdy nejde pod nulu', array( true, 0 ), array( $o['jeho'] + $o['lis']['eur'] >= 0, $ma( 2 ) - $a ) );
$dvoj( 'usporiadatel' ); over( 'lístky ráta aj usporiadateľ', 1, $pod( $miesta( mytn_spol_stav( 2, $t )['lsd'], true, 1 )[0] ) );
$dvoj( 'vozmajster' ); over( 'vozmajster nie', 'V tejto misii lístky nekontroluješ.', $pod( '1.1' ) );
// služba mimo misie
mytn_spol_koniec( 1, $t ); $u = 2; $od = $t; update_user_meta( 2, 'mytn_spr', wp_json_encode( array( 'od' => $od, 'vlak' => 'v5', 'body' => 0 ) ) );
$S = $miesta( $od, true, 2 ); over( 'v službe sa ráta podľa služby', array( 1, 2 ), array( $pod( $S[0], 0, 0 ), $pod( $S[1], 0, 0 ) ) ); $pod( $miesta( $od, false, 1 )[0], 1, 0 );
$r = mytn_sprievodca_rest( 2, array( 'akcia' => 'sprkoniec', 'ok' => 4, 'zle' => 1, 'stan' => 0 ), $od + 600000 ); over( 'výplata služby: 4 × 25 + 2 × 150 − 100', array( 300, 2 ), is_wp_error( $r ) ? $r->get_error_message() : array( $r['eur'], $r['pod'] ) );
over( 'po službe už nie', 'Služba sprievodcu už skončila.', $pod( $S[0], 0, 0 ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
