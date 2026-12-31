<?php
/** Priebeh misií v Map editore (includes/editor-misie.php): práva správcu, ktoré misie sa posielajú a že sa neposiela nič navyše. php tools/skusky/priebeh.php [súbor pre priebeh.py] */
function get_current_user_id() { return 1; }
function current_user_can( $p ) { return 'manage_options' === $p && ! empty( $GLOBALS['SPR'] ); }
function register_rest_route( $a, $b, $c ) { $GLOBALS['R'][ $a . $b ] = $c; }
class WP_REST_Response { public $d, $h = array(); function __construct( $d ) { $this->d = $d; } function header( $k, $v ) { $this->h[ $k ] = $v; } }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'zlato', 'bane', 'bana-misie', 'farmy', 'drezina-misie', 'pancier', 'cadca', 'posun-dvaja', 'herna', 'editor-misie' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$O = array( 'hlavne' => array(), 'bocne' => array() );
foreach ( glob( MYTN_DIR . 'data/misie-*.json' ) as $f ) { $j = json_decode( file_get_contents( $f ), true ); $j = isset( $j['hlavne'] ) ? mytn_misie_clean( $j ) : array( 'hlavne' => array(), 'bocne' => array() ); $O['hlavne'] += $j['hlavne']; $O['bocne'] += $j['bocne']; }
$OPT['mytn_misie_moje'] = $O;
mytn_priebeh_trasa(); $r = $R['my-trains/v1/editor/misie'];
over( 'bežný hráč a neprihlásený nesmie', false, (bool) $r['permission_callback']() ); $SPR = 1; over( 'správca smie', true, $r['permission_callback']() );
$o = $r['callback'](); over( 'odpoveď sa neukladá do medzipamäte', 'no-store', $o->h['Cache-Control'] ); $o = $o->d; $id = array_column( $o['m'], 'id' );
foreach ( array( 'drezina', 'hdrez1', 'hkarci1', 'hmik4', 'hzvo5', 'hfarma5', 'hzlato4', 'hzlato7', 'bm-fara', 'pd:Ružomberok' ) as $q ) { over( "misia $q", true, in_array( $q, $id, true ) ); }
over( 'základné misie a herňa v zozname nie sú', array(), array_values( array_intersect( $id, array( 'hzlato1', 'hzlato2', 'hzlato3', 'herna', 'hlavina' ) ) ) ); over( 'každá misia len raz', count( $id ), count( array_unique( $id ) ) );
// zabudované kroky misií z Handlovej majú texty v src/handlova-ulohy.js
preg_match_all( "/^  (\w+): \{ n: '[^']+', t: \w+\[/m", file_get_contents( MYTN_DIR . 'src/handlova-ulohy.js' ), $H );
preg_match_all( "/^  (\w+): \{ n: '[^']+', v: /m", file_get_contents( MYTN_DIR . 'src/udalosti.js' ), $H2 ); // a zabudované úlohy z src/udalosti.js
$b = (array) $o['b'] + array_flip( $H[1] ) + array_flip( $H2[1] ) + array_flip( array( 'mostdiel1', 'mostdiel2', 'mostdiel3', 'stoz1', 'stoz2', 'stoz3', 'zvaha1', 'zvaha2', 'zvyh1', 'zvyh2', 'zvyh3', 'tanavi1', 'tanavi2', 'tavyh1', 'tavyh2', 'bohhad1', 'bohhad2', 'bohhad3' ) ); // posledné vyrába udalosti.js v cykle
 $chyba = array(); foreach ( $o['m'] as $m ) { foreach ( $m['h']['bocne'] ?? array() as $k ) { if ( ! isset( $b[ $k ] ) ) { $chyba[] = $k; } } } over( 'každý krok má text', array(), $chyba );
over( 'polia misie', array( 'bm', 'h', 'hraci', 'id', 'n', 'sk', 'st', 't' ), ( function () use ( $o ) { $k = array_keys( array_merge( ...$o['m'] ) ); sort( $k ); return $k; } )() );
// počet krokov bane v src/priebeh-misie.js musí sedieť so serverom
preg_match_all( '/^  (\w+): \[\[(.*)\]\],?$/m', substr( $s = file_get_contents( MYTN_DIR . 'src/priebeh-misie.js' ), strpos( $s, 'export const BANA' ) ), $B, PREG_SET_ORDER ); $n = array(); foreach ( $B as $q ) { $n[ $q[1] ] = substr_count( $q[2], '], [' ) + 1; }
over( 'kroky baní', array_map( fn( $q ) => $q['k'], mytn_bm_misie() ), $n );
// správcovské údaje a súbor sa nesmú dostať do hry ani do zobrazenia mapy pre hráčov
over( 'súbor len pre správcu', 1, preg_match( "/'priebeh'\s*=> \\\$spravca \? mytn_asset\( 'priebeh\.js' \) : ''/", file_get_contents( MYTN_DIR . 'includes/editor.php' ) ) );
over( 'hra súbor nepozná', false, str_contains( file_get_contents( MYTN_DIR . 'includes/page.php' ) . file_get_contents( MYTN_DIR . 'assets/trains.js' ), 'MYTN_PRIEBEH' ) );
if ( isset( $argv[1] ) ) { file_put_contents( $argv[1], json_encode( $o ) ); }
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n"; exit( $zle ? 1 : 0 );
