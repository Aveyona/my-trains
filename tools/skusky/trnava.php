<?php
// Misie opravovne vozňov v Trnave na serveri: ponuka, Vozeň vo vzduchu len vo dvojici, príchod sa overuje v hale. php tools/skusky/trnava.php, sekunda.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'mondi', 'opravar', 'trnava' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-trnava.json' ), true );
$H = mytn_misie_clean( $z );
update_option( 'mytn_misie_moje', $H );
over( 'štyri misie a ich úlohy prešli celé', array( 4, count( $z['bocne'] ), array_column( $z['hlavne'], 't' ), array_column( $z['bocne'], 't' ) ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_column( $H['hlavne'], 't' ), array_column( $H['bocne'], 't' ) ) );
over( 'konce a začiatky', array( array( 'Leopoldov', 'Trnava' ), array( 'Pezinok', 'Trnava' ), array( 'Trnava', 'Trnava' ), array( 'Trnava', 'Sereď' ) ), array_values( array_map( fn( $m ) => array( $m['zac'], $m['ciel'] ), $H['hlavne'] ) ) );
$ms = fn() => (int) round( microtime( true ) * 1000 );
over( 'počet hráčov v zozname', array( 1, 1, 2, 1 ), array_column( array_column( apply_filters( 'mytn_misie_stanic', array() ), null, 'n' )['Opravovňa vozňov Trnava']['m'] ?? array(), 'hraci' ) );
$prijmi = function ( $id ) use ( $z ) { $m = $z['hlavne'][ $id ]; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => $m['co'], 'vlastna' => $id, 'plan' => time() * 1000 + 9e6 ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r['id']; };
$kde = function ( $x, $y ) use ( $wpdb, $ms ) { $wpdb->query( 'DELETE FROM wp_mytn_hraci WHERE user_id = 1' ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $x, 'y' => $y, 'v' => 0 ) ) ) ); };
$konci = function ( $i ) { $r = rest( array( 'akcia' => 'hotovo', 'id' => $i ) ); return is_wp_error( $r ) ? $r->get_error_message() : 'ok'; };
over( 'Vozeň vo vzduchu sám nejde', true, str_contains( (string) $prijmi( 'htrn3' ), 'pre dvoch' ) );
over( 'bez podniku je Šatňa na kolesách zamknutá', true, str_contains( (string) $prijmi( 'htrn2' ), 'odomkne kúpa' ) );
podnik( 'opravovna', 1 );
$i = $prijmi( 'htrn2' ); over( 'Šatňa na kolesách sa dá prijať', true, is_int( $i ) );
$kde( 17.6099570, 48.3724590 ); $r = $konci( $i ); over( 'v hale poloha sedí', true, 'Vlak ešte nie je v cieľovej stanici.' !== $r ); echo "     $r\n";
foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => 'vozmajster', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => 0, 'karn' => 3 ) ); }
$wpdb->query( 'DELETE FROM wp_mytn_misie' ); $i = $prijmi( 'htrn3' ); over( 'vo dvojici ide', true, is_int( $i ) );
$kde( 17.6093530, 48.3724450 ); over( 'pod žeriavom poloha sedí', true, 'Vlak ešte nie je v cieľovej stanici.' !== $konci( $i ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
