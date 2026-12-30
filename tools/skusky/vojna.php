<?php
// Vojenské misie pre dvoch na serveri: vlastný pancierový vlak a bunker jedného z dvojice, strelec, šiesta po piatich, celá odmena obom. php tools/skusky/vojna.php, sekunda.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array(); $BUNKER = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
if ( ! function_exists( 'mytn_bunker_ma' ) ) { function mytn_bunker_ma( $u, $p = 0 ) { return in_array( $u, $GLOBALS['BUNKER'], true ); } } // kým bunker nie je zlúčený z vetvy vlastných diep
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-bunker.json' ), true );
over( 'kým sada nie je zapnutá, v zozname nič nie je', array(), array_filter( mytn_misie_stanic_cfg( 1 ), fn( $q ) => str_starts_with( $q['id'], 'hbun' ) ) );
$H = mytn_misie_clean( $z ); update_option( 'mytn_misie_moje', $H );
over( 'šesť misií a úlohy prešli celé', array( 6, 24, true ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_column( $z['bocne'], 't' ) === array_column( $H['bocne'], 't' ) && array_column( $z['bocne'], 'u' ) === array_column( $H['bocne'], 'u' ) && array_column( $z['hlavne'], 't' ) === array_column( $H['hlavne'], 't' ) ) );
over( 'stanice existujú', array(), array_filter( $z['hlavne'], fn( $m ) => mytn_stanica_index( $m['zac'] ) < 0 || mytn_stanica_index( $m['ciel'] ) < 0 ) );
$ms  = fn() => (int) round( microtime( true ) * 1000 );
$pon = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( preg_grep( '/^hbun/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ) : 0;
$pre = fn( $u, $id ) => (string) apply_filters( 'mytn_misia_preco', '', $u, $id );
$par = function ( $vodic, $s, $kar = 0, $rola = 'strelec' ) use ( $ms ) { foreach ( array( $vodic => $s, $s => $vodic ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => $vodic, 'rola' => $rola, 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => $kar, 'karn' => 3 ) ); } };
$prijmi = function ( $id, $u = 1 ) use ( $z ) { $GLOBALS['UID'] = $u; $m = $z['hlavne'][ $id ]; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => '', 'vlastna' => $id ) ); return is_wp_error( $r ) ? $r->m : (int) $r['id']; };
over( 'bez vlaku pošle do Zvolena', true, str_contains( $pre( 1, 'hbun1' ), 'zo Zvolena' ) );
$wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 1, 'rusen' => 1, 'typ' => MYTN_PANCIER_RUSEN, 'data' => '{}' ) );
over( 's vlakom chýba bunker', true, str_contains( $pre( 1, 'hbun1' ), 'bunker' ) );
$BUNKER[] = 1; if ( ! mytn_bunker_ma( 1 ) ) { $wpdb->query( 'DELETE FROM ' . mytn_poz_tab() ); $wpdb->insert( mytn_poz_tab(), array( 'poz' => 'TT1', 'user_id' => 1, 'druh' => 'depo', 'data' => '[{"i":1,"t":"bunker"}]' ) ); }
over( 'vlak aj bunker otvoria prvých päť', array( 'hbun1', 'hbun2', 'hbun3', 'hbun4', 'hbun5' ), $pon( 1 ) );
over( 'cudzí hráč nič', array(), $pon( 2 ) );
over( 'sám nezačne', true, str_contains( (string) $prijmi( 'hbun1' ), 'ako strelca' ) );
$par( 1, 2, 0, 'vozmajster' ); over( 'ani s vozmajstrom', true, str_contains( (string) $prijmi( 'hbun1' ), 'ako strelca' ) );
$par( 2, 1 ); over( 'vlak a bunker má strelec, vodič misie vidí', 5, count( $pon( 2 ) ) );
$par( 1, 2 ); $i = $prijmi( 'hbun1' ); over( 'so strelcom ide', true, is_int( $i ) );
$a = function ( $u, $x, $k ) { $GLOBALS['UID'] = $u; $r = rest( array( 'akcia' => $x, 'i' => $k ) ); return is_wp_error( $r ) ? $r->m : $r['spol']['kar']; };
over( 'strelec čaká na zastavenie', 'Počkaj, kým vlak zastaví.', $a( 2, 'karkrok', 0 ) ); over( 'vodič nestrieľa', 'Túto úlohu robí strelec.', $a( 1, 'karkrok', 0 ) );
foreach ( array( 0, 1, 2 ) as $k ) { $a( 1, 'karstoj', $k ); $v = $a( 2, 'karkrok', $k ); } over( 'tri úlohy strelca', 7, $v );
$r = mytn_vojna_koniec( 1, 'hbun1', $ms() ); over( 'ráta sa obom', array( 1, 0, array( 'hbun1' ) ), array( $r['n'], $r['sam'], mytn_vojna_splnene( 2 ) ) );
foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); }
$ma = (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 2' ); $o = mytn_spol_odmena( 1, 6000, 500, 5, $ms() ); over( 'strelec dostane celú odmenu', array( 6000, 0, 6000 ), array( $o['jeho'], $o['eur'], (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 2' ) - $ma ) );
$par( 1, 2, 0 ); over( 'nečinný strelec sa neráta', 1, mytn_vojna_koniec( 1, 'hbun2', $ms() )['sam'] );
over( 'šiesta čaká', true, str_contains( $pre( 1, 'hbun6' ), 'prvých päť' ) ); $par( 1, 2, 7 );
foreach ( array( 'hbun2', 'hbun3', 'hbun4', 'hbun5' ) as $id ) { $r = mytn_vojna_koniec( 1, $id, $ms() ); } over( 'po piatich sa otvorí', array( 5, 6 ), array( $r['n'], count( $pon( 1 ) ) ) );
over( 'iná misia nič', null, mytn_vojna_koniec( 1, 'hzvo1', $ms() ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
