<?php
// Misie zo Zvolena na serveri: podiel, päť misií v ľubovoľnom poradí, povinná misia pre dvoch, šiesta po piatich a rušeň raz, aj dodatočne. php tools/skusky/pancier.php, sekunda.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-zvolen.json' ), true );
$H = mytn_misie_clean( $z );
update_option( 'mytn_misie_moje', $H );
over( 'šesť misií a ich úlohy prešli celé', array( 6, count( $z['bocne'] ), array_column( $z['hlavne'], 't' ), array_column( $z['bocne'], 't' ) ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_column( $H['hlavne'], 't' ), array_column( $H['bocne'], 't' ) ) );
over( 'stanice existujú', true, ! array_filter( $z['hlavne'], fn( $m ) => mytn_stanica_index( $m['zac'] ) < 0 || mytn_stanica_index( $m['ciel'] ) < 0 ) );
$pon = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( preg_grep( '/^hzvo/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ) : 0;
$zoz = function ( $u, $id ) { $GLOBALS['UID'] = $u; return array_column( mytn_misie_stanic_cfg( $u ), null, 'id' )[ $id ]; };
$ms  = fn() => (int) round( microtime( true ) * 1000 );
over( 'bez podielu nič', array(), $pon( 1 ) );
$q = $zoz( 1, 'hzvo1' ); over( 'zamknutá ukáže podiel a cenu', array( false, 'specialna', 'st', MYTN_PANCIER_ST, 1 ), array( $q['ok'], $q['typ'], $q['kup'][0] ?? '', $q['kup'][1] ?? '', $q['kup'][3] ?? 0 ) );
$wpdb->query( 'INSERT INTO ' . mytn_pod_tab() . " (st, c, user_id, plat) VALUES ('" . MYTN_PANCIER_ST . "', 1, 1, 1)" );
over( 'podiel otvorí prvých päť', array( 'hzvo1', 'hzvo2', 'hzvo3', 'hzvo4', 'hzvo5' ), $pon( 1 ) );
over( 'cudzí podiel nestačí', array(), $pon( 2 ) );
$q = $zoz( 1, 'hzvo6' ); over( 'pri šiestej je vopred napísané, že treba druhého hráča', true, ! $q['ok'] && str_contains( $q['pod'], 'pozvi ho ako vozmajstra' ) );
over( 'piata je označená pre dvoch', array( 2, true ), array( $zoz( 1, 'hzvo5' )['hraci'], str_contains( $zoz( 1, 'hzvo5' )['t'], 'šiesta neotvorí' ) ) );
$prijmi = function ( $id ) use ( $z ) { $GLOBALS['UID'] = 1; $m = $z['hlavne'][ $id ]; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => $m['co'], 'vlastna' => $id, 'plan' => time() * 1000 + 9e6 ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r['id']; };
over( 'šiestu server pred piatimi odmietne', true, str_contains( (string) $prijmi( 'hzvo6' ), 'prvých päť' ) );
over( 'piata sama nejde', true, str_contains( (string) $prijmi( 'hzvo5' ), 'pre dvoch' ) );
over( 'prvá sa dá prijať', true, is_int( $prijmi( 'hzvo1' ) ) );
foreach ( array( 'hzvo4', 'hzvo1', 'hzvo3', 'hzvo2' ) as $id ) { $r = mytn_pancier_koniec( 1, $id, $ms() ); }
over( 'štyri splnené, šiesta stále zamknutá', array( 4, false ), array( $r['n'], in_array( 'hzvo6', $pon( 1 ), true ) ) );
$par = function ( $kar ) use ( $ms ) { foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => 'vozmajster', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => $kar, 'karn' => 3 ) ); } };
over( 'piata bez dvojice sa neráta', array( 4, 1 ), ( fn( $r ) => array( $r['n'], $r['sam'] ) )( mytn_pancier_koniec( 1, 'hzvo5', $ms() ) ) );
$par( 0 ); over( 'ani s nečinným vozmajstrom', array( 4, 1 ), ( fn( $r ) => array( $r['n'], $r['sam'] ) )( mytn_pancier_koniec( 1, 'hzvo5', $ms() ) ) );
over( 's vozmajstrom sa dá prijať', true, is_int( $prijmi( 'hzvo5' ) ) );
$par( 7 ); $r = mytn_pancier_koniec( 1, 'hzvo5', $ms() );
over( 'spolu sa ráta obom', array( 5, 0, array( 'hzvo5' ) ), array( $r['n'], $r['sam'], mytn_pancier_splnene( 2 ) ) );
over( 'šiesta je otvorená', true, in_array( 'hzvo6', $pon( 1 ), true ) );
$je = ! empty( mytn_cennik()['r'][ MYTN_PANCIER_RUSEN ] );
$ks = fn() => (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_garaz WHERE typ = '" . MYTN_PANCIER_RUSEN . "'" );
over( 'pred šiestou rušeň nemá', 0, $ks() );
$r = mytn_pancier_koniec( 1, 'hzvo6', $ms() );
over( 'po šiestej ho dostane, ak už je v cenníku', array( 6, $je ? 1 : 0, $je ? 1 : 0 ), array( $r['n'], $r['dar'], $ks() ) );
mytn_pancier_koniec( 1, 'hzvo6', $ms() ); $zoz( 1, 'hzvo6' ); over( 'druhý už nie', $je ? 1 : 0, $ks() );
over( 'kúpiť sa nedá', true, in_array( MYTN_PANCIER_RUSEN, MYTN_LEN_ODMENA, true ) );
over( 'iná misia sa neráta', null, mytn_pancier_koniec( 1, 'hmik4', $ms() ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
