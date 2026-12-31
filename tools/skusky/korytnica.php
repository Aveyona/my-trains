<?php
// Korytnička na serveri: vypnutý prepínač, načítanie misií až so stanicami, zámok kúpou, poradie štyroch misií, rušne ku kúpe a za misie. php tools/skusky/korytnica.php, sekunda.
// Kým stanice a rušne Korytničky nie sú v hre, skúška si ich doplní do dočasnej kópie údajov, súbory hry nemení.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
$hra = dirname( __DIR__, 2 ) . '/';
$tmp = sys_get_temp_dir() . '/mytn-korytnica-' . getmypid() . '/';
foreach ( array( '', 'assets', 'assets/siet', 'data' ) as $d ) {
	mkdir( $tmp . $d, 0777, true );
	foreach ( array_diff( scandir( $hra . $d ), array( '.', '..', '.git', 'node_modules' ) ) as $f ) {
		if ( ! in_array( trim( "$d/$f", '/' ), array( 'assets', 'assets/siet', 'data', 'assets/siet/index.json', 'data/cennik.json' ), true ) ) { symlink( "$hra$d/$f", "$tmp$d/$f" ); }
	}
}
register_shutdown_function( fn() => exec( 'rm -rf ' . escapeshellarg( $tmp ) ) );
$z = json_decode( file_get_contents( $hra . 'data/misie-korytnica.json' ), true );
$S = json_decode( file_get_contents( $hra . 'assets/siet/index.json' ), true );
$mena = array_unique( array_filter( array_merge( array_column( $z['hlavne'], 'zac' ), array_column( $z['hlavne'], 'ciel' ), array_column( $z['bocne'], 'stan' ) ) ) );
$chyba = array_diff( $mena, array_column( $S['st'], 0 ) );
if ( ! empty( $argv[1] ) ) { $S['st'] = array_values( array_filter( $S['st'], fn( $s ) => ! in_array( $s[0], $mena, true ) ) ); } else { foreach ( $chyba as $n ) { $S['st'][] = array( $n ) + $S['st'][0]; } }
file_put_contents( $tmp . 'assets/siet/index.json', json_encode( $S ) );
$C = json_decode( file_get_contents( $hra . 'data/cennik.json' ), true );
foreach ( array( 'u37', 't47' ) as $r ) { $C['r'][ $r ] ??= $C['r']['3202']; }
file_put_contents( $tmp . 'data/cennik.json', json_encode( $C ) );
define( 'MYTN_DIR', $tmp );
require __DIR__ . '/server-zaklad.php';
add_filter( 'mytn_korytnica_ma', fn( $m, $uid ) => $m || in_array( $uid, $GLOBALS['KUPILI'] ?? array(), true ) );
$nacitaj = function () { foreach ( $GLOBALS['INIT'][20] as $f ) { if ( str_ends_with( ( new ReflectionFunction( $f ) )->getFileName(), '/korytnica.php' ) ) { $f(); } } return count( preg_grep( '/^hkor/', array_keys( mytn_misie_moje()['hlavne'] ) ) ); };
$pon = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( preg_grep( '/^hkor/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ) : 0;
$zoz = function ( $u ) { $GLOBALS['UID'] = $u; return array_filter( array_column( mytn_misie_stanic_cfg( $u ), null, 'id' ), fn( $k ) => str_starts_with( $k, 'hkor' ), ARRAY_FILTER_USE_KEY ); };
$ks = fn( $t ) => (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_garaz WHERE user_id = 1 AND typ = '$t'" );
if ( ! empty( $argv[1] ) ) { // samostatný beh: sieť bez staníc Korytničky
	update_option( 'mytn_korytnica_zap', 1 );
	over( 'bez staníc sa misie nenačítajú a skúsia sa znova neskôr', array( 0, false ), array( $nacitaj(), get_option( 'mytn_korytnica_misie' ) ) );
	exit( $zle ? 1 : 0 );
}
$KUPILI = array( 1 );
update_option( 'mytn_korytnica_zap', 0 );
over( 'vypnuté: nič sa nenačíta, nikto nič nevlastní a zoznam je prázdny', array( 0, array( 'zap' => 0, 'ma' => 0 ), array() ), array( $nacitaj(), mytn_korytnica_cfg( 1 ), $zoz( 1 ) ) );
update_option( 'mytn_korytnica_zap', 1 );
$KUPILI = array();
over( 'zapnuté: štyri misie', 4, $nacitaj() );
$H = mytn_misie_moje();
over( 'texty a stanice prešli celé', array( array_column( $z['hlavne'], 't' ), array_column( $z['hlavne'], 'ciel' ), array_column( $z['bocne'], 't' ), array_column( $z['bocne'], 'stan' ), array_column( $z['bocne'], 'u' ) ), array( array_column( $H['hlavne'], 't' ), array_column( $H['hlavne'], 'ciel' ), array_column( $H['bocne'], 't' ), array_column( $H['bocne'], 'stan' ), array_column( $H['bocne'], 'u' ) ) );
over( 'každá úloha misie existuje', array(), array_values( array_diff( array_merge( ...array_column( $z['hlavne'], 'bocne' ), ...array_map( fn( $m ) => $m['var'][0]['bocne'], array_values( $z['hlavne'] ) ) ), array_keys( $z['bocne'] ) ) ) );
over( 'druhé načítanie nič nevráti po zmazaní', 3, ( function () use ( $nacitaj ) { $o = mytn_misie_moje(); $q = $o; unset( $q['hlavne']['hkor4'] ); update_option( 'mytn_misie_moje', $q ); $n = $nacitaj(); update_option( 'mytn_misie_moje', $o ); return $n; } )() );
over( 'bez kúpeľov nič', array(), $pon( 1 ) );
over( 'v zozname je povedané, čo treba kúpiť', array( 4, true, false ), array( count( $zoz( 1 ) ), str_contains( $zoz( 1 )['hkor1']['pod'], 'kúpou kúpeľov' ), $zoz( 1 )['hkor1']['ok'] ) );
$KUPILI = array( 1 );
over( 'kúpa dá parný rušeň raz', array( true, false, 1 ), array( mytn_korytnica_kupene( 1 ), mytn_korytnica_kupene( 1 ), $ks( 'u37' ) ) );
over( 'otvorí len prvú misiu', array( 'hkor1' ), $pon( 1 ) );
over( 'cudzie kúpele nestačia', array(), $pon( 2 ) );
$prijmi = function ( $id ) use ( $z ) { $GLOBALS['UID'] = 1; $m = $z['hlavne'][ $id ]; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => $m['co'], 'vlastna' => $id, 'plan' => time() * 1000 + 9e6 ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r['id']; };
over( 'druhú server pred prvou odmietne', true, str_contains( (string) $prijmi( 'hkor2' ), 'predchádzajúcu misiu' ) );
foreach ( array( 1, 2, 3 ) as $i ) { $r = mytn_korytnica_koniec( 1, "hkor$i" ); over( "po $i. sa otvorí ďalšia", array( $i, 0, true ), array( $r['n'], $r['dar'], in_array( 'hkor' . ( $i + 1 ), $pon( 1 ), true ) ) ); }
over( 'pred štvrtou motorový rušeň nemá', 0, $ks( 't47' ) );
$r = mytn_korytnica_koniec( 1, 'hkor4' );
over( 'po štvrtej ho dostane', array( 4, 1, 1 ), array( $r['n'], $r['dar'], $ks( 't47' ) ) );
over( 'druhý už nie', array( 0, 1 ), array( mytn_korytnica_koniec( 1, 'hkor4' )['dar'], $ks( 't47' ) ) );
over( 'iná misia sa neráta', null, mytn_korytnica_koniec( 1, 'hzvo1' ) );
$KUPILI = array();
over( 'po predaji sa misie zamknú, splnené ostanú', array( array(), 4 ), array( $pon( 1 ), count( mytn_korytnica_splnene( 1 ) ) ) );
// Map editor (includes/editor.php): správca vidí stanice aj bez kúpeľov, ostatní ako v hre
preg_match( '/^function mytn_editor_korytnica.*?^}/ms', file_get_contents( MYTN_DIR . 'includes/editor.php' ), $f );
eval( $f[0] );
$UID = 1;
over( 'editor: správca vidí stanice, hráč len koľaje, posiela sa do nastavenia', array( array( 1, 1 ), array( 1, 0 ), 1 ), array( array( mytn_editor_korytnica( true )['zap'], mytn_editor_korytnica( true )['ma'] ), array_values( mytn_editor_korytnica( false ) ), preg_match( "/'korytnica' => mytn_editor_korytnica/", file_get_contents( MYTN_DIR . 'includes/editor.php' ) ) ) );
over( 'hra: bez kúpeľov ma = 0 aj správcovi', array( 'zap' => 1, 'ma' => 0 ), mytn_korytnica_cfg( 1 ) );
update_option( 'mytn_korytnica_zap', 0 ); $KUPILI = array( 1 );
over( 'editor: po vypnutí nič ani pre správcu', array( 'zap' => 0, 'ma' => 0 ), mytn_editor_korytnica( true ) );
over( 'po vypnutí misie aj ich stanice zmiznú', array( array(), array() ), array( $pon( 1 ), $zoz( 1 ) ) );
passthru( PHP_BINARY . ' ' . escapeshellarg( __FILE__ ) . ' bez-stanic', $k );
$zle += $k ? 1 : 0;
echo $chyba ? 'V sieti ešte chýba: ' . implode( ', ', $chyba ) . "\n" : '', $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
