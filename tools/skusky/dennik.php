<?php
/**
 * Novinky a denník zmien: úplnosť údajov, články, míľniky, odznak. php tools/skusky/dennik.php
 * S priečinkom (php tools/skusky/dennik.php /tmp/novinky) uloží aj stránky na snímky, urobí ich dennik.mjs. VERZIA=0.607.0 skúsi inú verziu na webe.
 */
error_reporting( E_ALL );
ob_start();
define( 'ABSPATH', '/' );
define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' );
define( 'MYTN_URL', '/' );
define( 'MYTN_VERSION', getenv( 'VERZIA' ) ?: '9.0.0' );
$META = array();
function add_action() {}
function add_user_meta( $u, $k, $v, $j ) { global $META; if ( isset( $META[ $u ][ $k ] ) ) { return false; } $META[ $u ][ $k ] = $v; return 1; }
function mytn_url() { return '/'; }
function mytn_asset( $f ) { return '/assets/' . $f; }
function esc_html( $s ) { return htmlspecialchars( (string) $s, ENT_QUOTES ); }
function esc_attr( $s ) { return esc_html( $s ); }
function esc_url( $s ) { return esc_html( $s ); }
function status_header() {}
require MYTN_DIR . 'includes/dennik.php';
$zle = 0;
function over( $co, $ok, $x = '' ) { global $zle; $zle += $ok ? 0 : 1; echo $ok ? 'ok   ' : 'ZLE  ', $co, ' ', is_string( $x ) ? $x : json_encode( $x, JSON_UNESCAPED_UNICODE ), "\n"; }
$F = array();
foreach ( glob( MYTN_DIR . 'includes/*.php' ) as $f ) { preg_match_all( '/^function (\w+)/m', file_get_contents( $f ), $x ); $F = array_merge( $F, $x[1] ); }
$F = array_keys( array_filter( array_count_values( $F ), function ( $n ) { return $n > 1; } ) );
over( 'žiadna funkcia nie je v dvoch súboroch', ! $F, $F ? $F : '' ); // administrácia by spadla
$D = mytn_dennik_zmien();
$V = array_column( $D, 'v' );
$vsetky = array_unique( array_column( mytn_changelog(), 0 ) );
$bez = array_values( array_diff( array_filter( $vsetky, 'mytn_na_webe' ), $V ) );
over( 'zmien v denníku, vynechaná je len 0.65.0 o tajnom kóde', ! array_diff( $bez, array( '0.65.0' ) ), count( $V ) . ', bez ' . implode( ' ', $bez ) );
over( 'tajný kód hráči nevidia', ! preg_match( '/\b666\b|cheat/iu', json_encode( array( $D, mytn_clanky(), MYTN_MILNIKY ), JSON_UNESCAPED_UNICODE ) . file_get_contents( MYTN_DIR . 'data/dennik.json' ) ) );
over( 'každá má dátum a nadpis', ! array_filter( $D, function ( $z ) { return ! preg_match( '/^20\d\d-\d\d-\d\d$/', $z['d'] ) || '' === $z['n']; } ) );
over( 'bez vnútorných vecí', ! array_filter( $D, function ( $z ) { return preg_match( '~zneužit|tools/|README|\.js\b|\b(?=[0-9a-f]*[a-f])(?=[0-9a-f]*\d)[0-9a-f]{8}\b~u', $z['n'] . ' ' . $z['t'] ); } ) );
$s = 1; $n = array(); $m = 0; $naj = 0;
do { $q = mytn_dennik_strana( $s ); foreach ( $q['dni'] as $d ) { $n = array_merge( $n, array_column( $d['z'], 'v' ) ); $m += count( $d['m'] ); } $naj = max( $naj, strlen( json_encode( $q ) ) ); if ( 1 === $s ) { over( 'päta len na prvej strane', isset( $q['pata']['github'] ) ); } $s = $q['dalsia']; } while ( $s && $s < 100 );
over( 'strany pre kameň dajú všetko raz', count( $n ) === count( $V ) && ! array_diff( $V, $n ), 'najväčšia strana ' . round( $naj / 1024 ) . ' kB' );
$R = file_get_contents( MYTN_DIR . 'README.md' );
over( 'text o hre je rovnaký v README', false !== strpos( $R, MYTN_O_HRE['uvod'] ) && false !== strpos( $R, MYTN_O_HRE['zaver'] ) && ! array_filter( array_merge( MYTN_O_HRE['body'], MYTN_O_HRE['plan'] ), function ( $b ) use ( $R ) { return false === strpos( $R, '**' . $b[0] . '** ' . $b[1] ); } ) && isset( mytn_dennik_strana( 1 )['oHre'] ) && ! isset( mytn_dennik_strana( 2 )['oHre'] ) );
over( 'míľniky', $m === count( array_filter( array_keys( MYTN_MILNIKY ), 'mytn_na_webe' ) ), (string) $m );
$S = array();
foreach ( mytn_clanky() as $c ) {
	$ch = array_diff( array_merge( array( $c['v'] ), $c['vv'] ?? array() ), $vsetky );
	over( 'článok ' . $c['s'], ! $ch && ! isset( $S[ $c['s'] ] ) && ( empty( $c['i'] ) || is_file( MYTN_DIR . 'assets/novinky/' . $c['i'][0] . '.webp' ) ), $ch );
	$S[ $c['s'] ] = 1;
}
over( 'v menu sú tri', 3 === count( mytn_novinky_cfg()['c'] ), array_column( mytn_novinky_cfg()['c'], 't' ) );
over( 'odznak raz', true === mytn_dennik_precitane( 5 )['novy'] && false === mytn_dennik_precitane( 5 )['novy'] );
over( 'iné adresy nechá tak', ! mytn_novinky_cesta( '/novinkyx' ) && ! mytn_novinky_cesta( '/novinky/../a' ) );
if ( isset( $argv[1] ) ) {
	@mkdir( $argv[1], 0777, true );
	foreach ( array_merge( array( '', 'neznamy' ), array_keys( mytn_clanky_web() ) ) as $a ) { ob_start(); mytn_novinky_cesta( '/novinky' . ( $a ? '/' . $a : '' ) ); file_put_contents( $argv[1] . '/' . ( $a ?: 'novinky' ) . '.html', ob_get_clean() ); }
	file_put_contents( $argv[1] . '/cfg.json', json_encode( mytn_novinky_cfg() ) );
}
echo $zle ? "CHYBY: $zle\n" : "bez chýb\n";
