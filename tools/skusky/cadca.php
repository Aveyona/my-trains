<?php
// Misie z Čadce na serveri: podiel, štyri misie v ľubovoľnom poradí, z nich jedna pre dvoch, piata po štyroch. php tools/skusky/cadca.php, sekunda.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-cadca.json' ), true );
$H = mytn_misie_clean( $z );
update_option( 'mytn_misie_moje', $H );
over( 'päť misií a ich úlohy prešli celé', array( 5, count( $z['bocne'] ), array_column( $z['hlavne'], 't' ), array_column( $z['bocne'], 't' ) ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_column( $H['hlavne'], 't' ), array_column( $H['bocne'], 't' ) ) );
over( 'stanice existujú', true, ! array_filter( $z['hlavne'], fn( $m ) => mytn_stanica_index( $m['zac'] ) < 0 || mytn_stanica_index( $m['ciel'] ) < 0 ) );
$pon = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( preg_grep( '/^hcad/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ) : 0;
$zoz = function ( $u, $id ) { $GLOBALS['UID'] = $u; return array_column( mytn_misie_stanic_cfg( $u ), null, 'id' )[ $id ]; };
$ms  = fn() => (int) round( microtime( true ) * 1000 );
over( 'bez podielu nič', array(), $pon( 1 ) );
$q = $zoz( 1, 'hcad1' ); over( 'zamknutá ukáže podiel a cenu', array( false, 'specialna', 'st', MYTN_CADCA_ST, 1 ), array( $q['ok'], $q['typ'], $q['kup'][0] ?? '', $q['kup'][1] ?? '', $q['kup'][3] ?? 0 ) );
$wpdb->query( 'INSERT INTO ' . mytn_pod_tab() . " (st, c, user_id, plat) VALUES ('" . MYTN_CADCA_ST . "', 1, 1, 1)" );
over( 'podiel otvorí prvé štyri', array( 'hcad1', 'hcad2', 'hcad3', 'hcad4' ), $pon( 1 ) );
over( 'cudzí podiel nestačí', array(), $pon( 2 ) );
$q = $zoz( 1, 'hcad5' ); over( 'pri piatej je vopred napísané, že treba druhého hráča', true, ! $q['ok'] && str_contains( $q['pod'], 'pozvi ho ako vozmajstra' ) );
over( 'štvrtá je označená pre dvoch', array( 2, true ), array( $zoz( 1, 'hcad4' )['hraci'], str_contains( $zoz( 1, 'hcad4' )['t'], 'piata neotvorí' ) ) );
over( 'pri misii z inej stanice je napísaný začiatok', array( true, true ), array( str_contains( $zoz( 1, 'hcad2' )['t'], 'Začína sa v stanici Krásno nad Kysucou.' ), str_contains( $zoz( 1, 'hcad1' )['t'], 'Začína sa v stanici Čadca (Makovské nástupište).' ) ) );
$prijmi = function ( $id ) use ( $z ) { $GLOBALS['UID'] = 1; $m = $z['hlavne'][ $id ]; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => $m['co'], 'vlastna' => $id, 'plan' => time() * 1000 + 9e6 ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r['id']; };
over( 'piatu server pred štyrmi odmietne', true, str_contains( (string) $prijmi( 'hcad5' ), 'prvé štyri' ) );
over( 'štvrtá sama nejde', true, str_contains( (string) $prijmi( 'hcad4' ), 'pre dvoch' ) );
over( 'prvá sa dá prijať', true, is_int( $prijmi( 'hcad1' ) ) );
foreach ( array( 'hcad3', 'hcad1', 'hcad2' ) as $id ) { $r = mytn_cadca_koniec( 1, $id, $ms() ); }
over( 'tri splnené, piata stále zamknutá', array( 3, false ), array( $r['n'], in_array( 'hcad5', $pon( 1 ), true ) ) );
$par = function ( $kar ) use ( $ms ) { foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => 'vozmajster', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => $kar, 'karn' => 3 ) ); } };
over( 'štvrtá bez dvojice sa neráta', array( 3, 1 ), ( fn( $r ) => array( $r['n'], $r['sam'] ) )( mytn_cadca_koniec( 1, 'hcad4', $ms() ) ) );
$par( 0 ); over( 'ani s nečinným vozmajstrom', array( 3, 1 ), ( fn( $r ) => array( $r['n'], $r['sam'] ) )( mytn_cadca_koniec( 1, 'hcad4', $ms() ) ) );
over( 's vozmajstrom sa dá prijať', true, is_int( $prijmi( 'hcad4' ) ) );
$par( 7 ); $r = mytn_cadca_koniec( 1, 'hcad4', $ms() );
over( 'spolu sa ráta obom', array( 4, 0, array( 'hcad4' ) ), array( $r['n'], $r['sam'], mytn_cadca_splnene( 2 ) ) );
over( 'piata je otvorená', true, in_array( 'hcad5', $pon( 1 ), true ) );
$r = mytn_cadca_koniec( 1, 'hcad5', $ms() ); over( 'všetkých päť hotových', array( 5, 5 ), array( $r['n'], $r['z'] ) );
over( 'vozmajster má len tú spoločnú', array( 'hcad4' ), mytn_cadca_splnene( 2 ) );
over( 'iná misia sa neráta', null, mytn_cadca_koniec( 1, 'hmik4', $ms() ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
