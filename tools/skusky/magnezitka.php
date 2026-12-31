<?php
// Misie z Magnezitky v Ťahanovciach na serveri: ponuka, Hore na úvrať len vo dvojici, príchod sa overuje v areáli. php tools/skusky/magnezitka.php, sekunda.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'mondi', 'opravar', 'magnezitka' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-magnezitka.json' ), true );
$H = mytn_misie_clean( $z );
update_option( 'mytn_misie_moje', $H );
over( 'tri misie a ich úlohy prešli celé', array( 3, count( $z['bocne'] ), array_column( $z['hlavne'], 't' ), array_column( $z['bocne'], 't' ) ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_column( $H['hlavne'], 't' ), array_column( $H['bocne'], 't' ) ) );
over( 'konce a začiatky', array( array( 'Košice', 'Haniska pri Košiciach' ), array( 'Čečejovce', 'Košice' ), array( 'Košice', 'Košice' ) ), array_values( array_map( fn( $m ) => array( $m['zac'], $m['ciel'] ), $H['hlavne'] ) ) );
over( 'bez areálu sa nedá prijať', true, is_wp_error( mytn_misia_rest( new WP_REST_Request( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $z['hlavne']['hmag2']['druh'], 'zac' => mytn_stanica_index( 'Lubeník' ), 'ciel' => mytn_stanica_index( 'Košice' ), 'co' => $z['hlavne']['hmag2']['co'], 'vlastna' => 'hmag2', 'plan' => time() * 1000 + 9e6 ) ) ) ) );
podnik( 'magnezitka' );
$ms = fn() => (int) round( microtime( true ) * 1000 );
over( 'počet hráčov v zozname', array( 1, 1, 2 ), array_column( array_column( apply_filters( 'mytn_misie_stanic', array() ), null, 'n' )['Magnezitka Ťahanovce']['m'] ?? array(), 'hraci' ) );
$prijmi = function ( $id ) use ( $z ) { $m = $z['hlavne'][ $id ]; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => $m['co'], 'vlastna' => $id, 'plan' => time() * 1000 + 9e6 ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r['id']; };
$kde = function ( $x, $y ) use ( $wpdb, $ms ) { $wpdb->query( 'DELETE FROM wp_mytn_hraci WHERE user_id = 1' ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $x, 'y' => $y, 'v' => 0 ) ) ) ); };
$konci = function ( $i ) { $r = rest( array( 'akcia' => 'hotovo', 'id' => $i ) ); return is_wp_error( $r ) ? $r->get_error_message() : 'ok'; };
over( 'Hore na úvrať sám nejde', true, str_contains( (string) $prijmi( 'hmag3' ), 'pre dvoch' ) );
$i = $prijmi( 'hmag2' ); over( 'Kameň, ktorý šumí sa dá prijať', true, is_int( $i ) );
$kde( 21.2692121, 48.7220196 ); over( 'stanica Košice nie je cieľ', 'Vlak ešte nie je v cieľovej stanici.', $konci( $i ) );
$kde( 21.2604804, 48.7498182 ); $r = $konci( $i ); over( 'v areáli poloha sedí', true, 'Vlak ešte nie je v cieľovej stanici.' !== $r ); echo "     $r\n";
foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => 'vozmajster', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => 0, 'karn' => 3 ) ); }
$wpdb->query( 'DELETE FROM wp_mytn_misie' ); $i = $prijmi( 'hmag3' ); over( 'vo dvojici ide', true, is_int( $i ) );
$kde( 21.2606768, 48.7522527 ); over( 'pri hornej hale poloha sedí', true, 'Vlak ešte nie je v cieľovej stanici.' !== $konci( $i ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
