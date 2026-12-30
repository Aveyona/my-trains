<?php
// Misie z Handlovej na serveri: podiel, päť misií v ľubovoľnom poradí, dve pre dvoch, šiesta po piatich, celá odmena obom, kahanec a vozeň. php tools/skusky/handlova.php, sekunda.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f, $p = 10 ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-handlova.json' ), true );
$H = mytn_misie_clean( $z );
update_option( 'mytn_misie_moje', $H );
$st6 = array( 'hhan1', 'hhan2', 'hhan3', 'hhan4', 'hhan5', 'hhan6' );
over( 'šesť misií a ich úlohy prešli celé', array( $st6, array_column( $z['hlavne'], 't' ), array_column( $z['bocne'], 't' ), array_column( $z['hlavne'], 'bocne' ) ), array( array_keys( $H['hlavne'] ), array_column( $H['hlavne'], 't' ), array_column( $H['bocne'], 't' ), array_column( $H['hlavne'], 'bocne' ) ) );
over( 'stanice existujú', true, ! array_filter( $z['hlavne'], fn( $m ) => mytn_stanica_index( $m['zac'] ) < 0 || mytn_stanica_index( $m['ciel'] ) < 0 ) );
$pon = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( preg_grep( '/^hhan/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ) : 0;
$zoz = function ( $u, $id ) { $GLOBALS['UID'] = $u; return array_column( mytn_misie_stanic_cfg( $u ), null, 'id' )[ $id ]; };
$ms  = fn() => (int) round( microtime( true ) * 1000 );
$par = function ( $kar, $n = 5 ) use ( $ms ) { foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => 'tunelar', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => $kar, 'karn' => $n ) ); } };
over( 'bez podielu nič', array(), $pon( 1 ) );
$q = $zoz( 1, 'hhan1' ); over( 'zamknutá ukáže podiel a cenu', array( false, 'specialna', 'st', MYTN_HANDLOVA_ST, 1 ), array( $q['ok'], $q['typ'], $q['kup'][0] ?? '', $q['kup'][1] ?? '', $q['kup'][3] ?? 0 ) );
$wpdb->query( 'INSERT INTO ' . mytn_pod_tab() . " (st, c, user_id, plat) VALUES ('" . MYTN_HANDLOVA_ST . "', 1, 2, 1)" );
over( 'cudzí podiel nestačí', array(), $pon( 1 ) );
$par( 0 ); over( 'podiel pomocníka otvorí misie pre dvoch', array( 'hhan4', 'hhan5' ), $pon( 1 ) );
$wpdb->query( 'INSERT INTO ' . mytn_pod_tab() . " (st, c, user_id, plat) VALUES ('" . MYTN_HANDLOVA_ST . "', 2, 1, 1)" );
over( 'vlastný podiel otvorí prvých päť', array_slice( $st6, 0, 5 ), $pon( 1 ) );
$prijmi = function ( $id ) use ( $z ) { $GLOBALS['UID'] = 1; $m = $z['hlavne'][ $id ]; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => $m['co'], 'vlak' => 'Skúška', 'vlastna' => $id, 'rychlost' => 80 ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r['id']; };
over( 'šiestu server pred piatimi odmietne', true, str_contains( (string) $prijmi( 'hhan6' ), 'prvých päť' ) );
over( 's pomocníkom sa tunel dá prijať', true, is_int( $prijmi( 'hhan4' ) ) );
$k = mytn_misia_kroky( array( 'vl' => 'hhan4' ) + array( 'va' => 0 ) ); over( 'tunel má päť úloh aj pre pomocníka', array( 5, 5 ), array( count( $k ), count( mytn_karci_ulohy( 'tunelar', array( 'vl' => 'hhan4', 'va' => 0 ) ) ) ) );
over( 'úlohy v tuneli server pozná', true, ! array_filter( array( 'pramen1', 'pramen5', 'kahan1', 'kahan3' ), fn( $u ) => ! mytn_udalost_def( $u ) ) );
foreach ( array( 1, 2 ) as $u ) { delete_user_meta( $u, 'mytn_spol' ); }
over( 'bez pomocníka tunel nejde', true, str_contains( (string) $prijmi( 'hhan4' ), 'pre dvoch' ) );
over( 'prvá sa dá prijať', true, is_int( $prijmi( 'hhan1' ) ) );
foreach ( array( 'hhan3', 'hhan1', 'hhan2' ) as $id ) { $r = mytn_handlova_koniec( 1, $id, $ms() ); }
over( 'tri splnené', 3, $r['n'] );
$skr = fn( $r ) => array( $r['n'], $r['sam'] );
over( 'tunel bez dvojice sa neráta', array( 3, 1 ), $skr( mytn_handlova_koniec( 1, 'hhan4', $ms() ) ) );
$par( 0 ); over( 'ani s nečinným pomocníkom', array( 3, 1 ), $skr( mytn_handlova_koniec( 1, 'hhan4', $ms() ) ) );
over( 'dôvod nezapísania', array( 1, 'tunelar' ), array( mytn_dvaja_nezapise( 1, 'hhan4', $ms() ), mytn_dvaja_povinne()['hhan4'] ) );
$par( 31 ); over( 'spolu sa ráta obom', array( 4, 0, array( 'hhan4' ) ), array_merge( $skr( mytn_handlova_koniec( 1, 'hhan4', $ms() ) ), array( mytn_handlova_splnene( 2 ) ) ) );
over( 'pomocník má celú odmenu', array( 8000, 0 ), ( fn( $o ) => array( $o['jeho'], $o['eur'] ) )( mytn_spol_odmena( 1, 8000, 100, 1, $ms() ) ) );
$par( 7, 3 ); mytn_handlova_koniec( 1, 'hhan5', $ms() );
over( 'šiesta je otvorená', true, in_array( 'hhan6', $pon( 1 ), true ) );
$ks = fn() => (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_garaz WHERE typ = 'UHP' AND rusen = 0 AND user_id = 1" );
$veci = fn( $o = array() ) => apply_filters( 'mytn_profil_navyse', $o, 1 )['veci'] ?? array();
over( 'pred šiestou bez darov', array( 0, false ), array( $ks(), in_array( 'kahanec', $veci(), true ) ) );
$r = mytn_handlova_koniec( 1, 'hhan6', $ms() );
over( 'po šiestej kahanec a vozeň', array( 6, 1, 1, true ), array( $r['n'], $r['dar'], $ks(), in_array( 'kahanec', $veci(), true ) ) );
$r = mytn_handlova_koniec( 1, 'hhan6', $ms() ); $zoz( 1, 'hhan6' ); over( 'druhý raz už nie', array( 0, 1 ), array( $r['dar'], $ks() ) );
over( 'iné predmety v kabíne ostanú', array( 'x', 'kahanec' ), array_values( array_intersect( $veci( array( 'veci' => array( 'x' ) ) ), array( 'x', 'kahanec' ) ) ) );
over( 'kúpiť sa nedajú', true, in_array( 'UHP', MYTN_LEN_ODMENA, true ) && in_array( 'BLO', MYTN_LEN_ODMENA, true ) );
over( 'iná misia sa neráta', null, mytn_handlova_koniec( 1, 'hmik4', $ms() ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
