<?php
// Misie Suchý prístav (Čierna nad Tisou) na serveri: podiel, päť misií v ľubovoľnom poradí, povinná misia pre dvoch, šiesta po piatich, odznak a cena reštartu. php tools/skusky/cierna.php, sekunda.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-cierna.json' ), true );
$H = mytn_misie_clean( $z );
update_option( 'mytn_misie_moje', $H );
over( 'šesť misií a ich úlohy prešli celé', array( 6, count( $z['bocne'] ), array_column( $z['hlavne'], 't' ), array_column( $z['bocne'], 't' ) ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_column( $H['hlavne'], 't' ), array_column( $H['bocne'], 't' ) ) );
over( 'stanice existujú', true, ! array_filter( $z['hlavne'], fn( $m ) => mytn_stanica_index( $m['zac'] ) < 0 || mytn_stanica_index( $m['ciel'] ) < 0 ) );
$pon = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( preg_grep( '/^hcie/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ) : 0;
$zoz = function ( $u, $id ) { $GLOBALS['UID'] = $u; return array_column( mytn_misie_stanic_cfg( $u ), null, 'id' )[ $id ]; };
$ms  = fn() => (int) round( microtime( true ) * 1000 );
over( 'bez podielu nič', array(), $pon( 1 ) );
$q = $zoz( 1, 'hcie1' ); over( 'zamknutá ukáže podiel a cenu', array( false, 'specialna', 'st', MYTN_CIERNA_ST, 1 ), array( $q['ok'], $q['typ'], $q['kup'][0] ?? '', $q['kup'][1] ?? '', $q['kup'][3] ?? 0 ) );
$wpdb->query( 'INSERT INTO ' . mytn_pod_tab() . " (st, c, user_id, plat) VALUES ('" . MYTN_CIERNA_ST . "', 1, 1, 1)" );
over( 'podiel otvorí prvých päť', array( 'hcie1', 'hcie2', 'hcie3', 'hcie4', 'hcie5' ), $pon( 1 ) );
over( 'cudzí podiel nestačí', array(), $pon( 2 ) );
$q = $zoz( 1, 'hcie6' ); over( 'pri šiestej je vopred napísané, že treba druhého hráča', true, ! $q['ok'] && str_contains( $q['pod'], 'pozvi ho ako vozmajstra' ) );
over( 'piata je označená pre dvoch', array( 2, true ), array( $zoz( 1, 'hcie5' )['hraci'], str_contains( $zoz( 1, 'hcie5' )['t'], 'šiesta neotvorí' ) ) );
$prijmi = function ( $id ) use ( $z ) { $GLOBALS['UID'] = 1; $m = $z['hlavne'][ $id ]; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => $m['co'], 'vlastna' => $id, 'plan' => time() * 1000 + 9e6 ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r['id']; };
over( 'šiestu server pred piatimi odmietne', true, str_contains( (string) $prijmi( 'hcie6' ), 'prvých päť' ) );
over( 'piata sama nejde', true, str_contains( (string) $prijmi( 'hcie5' ), 'pre dvoch' ) );
over( 'prvá sa dá prijať', true, is_int( $prijmi( 'hcie1' ) ) );
foreach ( array( 'hcie4', 'hcie1', 'hcie3', 'hcie2' ) as $id ) { $r = mytn_cierna_koniec( 1, $id, $ms() ); }
over( 'štyri splnené, šiesta stále zamknutá', array( 4, false ), array( $r['n'], in_array( 'hcie6', $pon( 1 ), true ) ) );
$par = function ( $kar ) use ( $ms ) { foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => 'vozmajster', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => $kar, 'karn' => 3 ) ); } };
over( 'piata bez dvojice sa neráta', array( 4, 1 ), ( fn( $r ) => array( $r['n'], $r['sam'] ) )( mytn_cierna_koniec( 1, 'hcie5', $ms() ) ) );
$par( 0 ); over( 'ani s nečinným vozmajstrom', array( 4, 1 ), ( fn( $r ) => array( $r['n'], $r['sam'] ) )( mytn_cierna_koniec( 1, 'hcie5', $ms() ) ) );
over( 's vozmajstrom sa dá prijať', true, is_int( $prijmi( 'hcie5' ) ) );
$par( 7 ); $r = mytn_cierna_koniec( 1, 'hcie5', $ms() );
over( 'spolu sa ráta obom', array( 5, 0, array( 'hcie5' ) ), array( $r['n'], $r['sam'], mytn_cierna_splnene( 2 ) ) );
over( 'šiesta je otvorená', true, in_array( 'hcie6', $pon( 1 ), true ) );
over( 'pred šiestou odznak nemá', false, in_array( 'pristav', mytn_profil( 1 )['odznaky'], true ) );
$r = mytn_cierna_koniec( 1, 'hcie6', $ms() );
over( 'po šiestej ho má', array( 6, 1, true ), array( $r['n'], $r['dar'], in_array( 'pristav', mytn_profil( 1 )['odznaky'], true ) ) );
over( 'druhý raz sa neohlási', 0, mytn_cierna_koniec( 1, 'hcie6', $ms() )['dar'] );
over( 'reštart stojí polovicu šestiny ceny 1 %', true, mytn_res_cena( 'hcie1' ) > 0 && mytn_res_cena( 'hcie1' ) === (int) round( min( 3000, mytn_res_odomknutie()['hcie1'] ) / 2 ) );
$par( 0 ); $GLOBALS['UID'] = 2; over( 'vozmajster s vodičom, ktorý má podiel: misia pre dvoch sa odomkne aj bez vlastného', true, '' === apply_filters( 'mytn_misia_preco', '', 2, 'hcie5' ) && '' !== apply_filters( 'mytn_misia_preco', '', 2, 'hcie1' ) );
over( 'iná misia sa neráta', null, mytn_cierna_koniec( 1, 'hmik4', $ms() ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
