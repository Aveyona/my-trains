<?php
// Kresby cez celé vozidlo na serveri: ceny, správca zadarmo, neznámy kód, málo peňazí a kresba na celú súpravu. Databáza je len napodobnená. Porovná aj výpočet ceny v src/moje.js. php tools/skusky/kresby-cena.php
define( 'ABSPATH', 'x' ); define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' ); define( 'MYTN_MAX_VOZNOV', 24 );
$GLOBALS['spravca'] = false; $GLOBALS['penaze'] = 20000; $GLOBALS['meta'] = array( 'mytn_supravy_moje' => json_encode( array( array( 'id' => 'm1', 'nazov' => 'V', 'rus' => '754q1', 'voz' => array( 'BDSQ2', 'EASQ3', 'EASQ9' ) ) ) ) );
$GLOBALS['riadky'] = array( 1 => array( 1, 1, '754', '{"f":{"hlavna":"#112233"}}' ), 2 => array( 1, 0, 'BDS', '{"k":"hory"}' ), 3 => array( 1, 0, 'EAS', '{}' ), 9 => array( 2, 0, 'EAS', '{}' ) ); // vozeň 9 patrí inému hráčovi
function add_action() {} function user_can( $u, $c ) { return $GLOBALS['spravca']; } function get_current_user_id() { return 1; }
function wp_json_encode( $v, $f = 0 ) { return json_encode( $v, $f ); } function wp_slash( $v ) { return $v; } function sanitize_text_field( $t ) { return trim( strip_tags( $t ) ); }
function get_user_meta( $u, $k ) { return $GLOBALS['meta'][ $k ] ?? ''; } function update_user_meta( $u, $k, $v ) { $GLOBALS['meta'][ $k ] = $v; }
function mytn_farba_ok( $f ) { return is_string( $f ) && preg_match( '/^#[0-9a-f]{6}$/i', $f ); } function mytn_farby_clean( $f ) { return is_array( $f ) ? array_filter( $f, 'mytn_farba_ok' ) : array(); }
function mytn_profil() { return array( 'peniaze' => $GLOBALS['penaze'] ); } function mytn_pozicane() { return array(); } function mytn_zaklad( $r ) { return (int) $r->cena; } function mytn_vozidlo_von( $r ) { return array( 'kod' => mytn_garaz_kod( $r ), 'rusen' => (int) $r->rusen ); }
class WP_Error { public $m; function __construct( $k, $t ) { $this->m = $t; } }
class WP_REST_Request { public $b; function __construct( $b ) { $this->b = $b; } function get_body() { return json_encode( $this->b ); } }
class DB { public $prefix = '';
	function prepare( $q, ...$a ) { return 0 === strpos( $q, 'INSERT' ) ? $q : array( $q, $a ); } // zápis pohybu na účte sa tu len spočíta
	function r( $i ) { $v = $GLOBALS['riadky'][ $i ]; return (object) array( 'id' => $i, 'user_id' => $v[0], 'rusen' => $v[1], 'typ' => $v[2], 'data' => $v[3], 'cena' => 9000, 'op' => '' ); }
	function get_row( $q ) { list( $id, $u ) = $q[1]; return isset( $GLOBALS['riadky'][ $id ] ) && $GLOBALS['riadky'][ $id ][0] === $u ? $this->r( $id ) : null; }
	function get_results( $q ) { return array_map( array( $this, 'r' ), array_keys( array_filter( $GLOBALS['riadky'], function ( $v ) { return 1 === $v[0]; } ) ) ); }
	function query( $q ) { if ( is_string( $q ) ) { $GLOBALS['pohyby'] = ( $GLOBALS['pohyby'] ?? 0 ) + 1; return 1; } if ( $GLOBALS['penaze'] < $q[1][2] ) { return 0; } $GLOBALS['penaze'] -= $q[1][0]; return 1; }
	function update( $t, $d, $w ) { $GLOBALS['riadky'][ $w['id'] ][3] = $d['data']; }
}
$wpdb = new DB(); require MYTN_DIR . 'includes/peniaze.php'; function mytn_cvicny_rusen( $uid ) { return 0; } require MYTN_DIR . 'includes/garaz.php'; function mytn_znacky() { return array(); } function mytn_znacky_len_moje( $u, $d ) { return $d; }
$zle = 0; $ok = function ( $co, $a, $b ) use ( &$zle ) { $d = $a === $b; $zle += $d ? 0 : 1; echo ( $d ? 'ok   ' : 'ZLE  ' ) . $co . ( $d ? '' : ': ' . json_encode( $a ) . ' namiesto ' . json_encode( $b ) ) . "\n"; };
$v = function ( $in ) { $r = mytn_garaz_rest( new WP_REST_Request( $in ) ); return $r instanceof WP_Error ? 'chyba' : $r['eur']; };
$k = function ( $i ) { return json_decode( $GLOBALS['riadky'][ $i ][3], true )['k'] ?? ''; };
$ok( 'hráč neoznačí maskáč za cudziu cenu', $v( array( 'akcia' => 'uprav', 'kod' => '754q1', 'd' => array( 'k' => 'maskac' ), 'cena' => 0 ) ), 'chyba' );
$ok( 'cudzie vozidlo', $v( array( 'akcia' => 'uprav', 'kod' => 'EASQ9', 'd' => array( 'k' => 'maskac' ) ) ), 'chyba' );
$ok( 'neznáma kresba sa zahodí', array( mytn_garaz_clean( array( 'k' => 'xyz' ), 1 ), mytn_garaz_clean( array( 'k' => array( 1 ) ), 1 ) ), array( array(), array() ) );
$ok( 'celý vlak hráčovi, iná cena', $v( array( 'akcia' => 'kresbasupravy', 'id' => 'm1', 'k' => 'maskac', 'cena' => 0 ) ), 'chyba' );
$ok( 'celý vlak hráčovi', $v( array( 'akcia' => 'kresbasupravy', 'id' => 'm1', 'k' => 'maskac', 'cena' => 14000 ) ), 14000 );
$ok( 'peniaze, kresby a pôvodné farby', array( $penaze, $k( 1 ), $k( 2 ), $k( 3 ), $k( 9 ), json_decode( $riadky[1][3], true )['f']['hlavna'] ), array( 6000, 'maskac', 'maskac', 'maskac', '', '#112233' ) );
$ok( 'na ďalší nemá', $v( array( 'akcia' => 'kresbasupravy', 'id' => 'm1', 'k' => 'maskacdig' ) ), 'chyba' );
$ok( 'odstránenie je zadarmo', array( $v( array( 'akcia' => 'kresbasupravy', 'id' => 'm1', 'k' => '' ) ), $k( 1 ) ), array( 0, '' ) );
$spravca = true; $ok( 'správca má maskáč na celý vlak zadarmo', array( $v( array( 'akcia' => 'kresbasupravy', 'id' => 'm1', 'k' => 'maskacdig', 'cena' => 0 ) ), $k( 1 ), $penaze ), array( 0, 'maskacdig', 6000 ) );
$ok( 'správca platí ostatné kresby', $v( array( 'akcia' => 'kresbasupravy', 'id' => 'm1', 'k' => 'retro', 'cena' => 2700 ) ), 2700 );
$ok( 'neznáma súprava', $v( array( 'akcia' => 'kresbasupravy', 'id' => 'zz', 'k' => 'retro' ) ), 'chyba' );
$P = array(); foreach ( array_merge( array( '' ), array_keys( MYTN_CENY_KRESIEB ) ) as $a ) { foreach ( array( '', 'hory' ) as $b ) { foreach ( array( 0, 1 ) as $r ) { foreach ( array( array(), array( 'maskac' ) ) as $z ) { $s = $b ? array( 'k' => $b, 'l' => 1 ) : array(); $n = $a ? array( 'k' => $a ) : array(); $P[] = array( (object) $s, (object) $n, $r, 9000, $z, mytn_garaz_cena( $s, $n, $r, 9000, $z ) ); } } } }
file_put_contents( $f = tempnam( sys_get_temp_dir(), 'kr' ), json_encode( array( mytn_ceny_uprav(), $P ) ) );
$js = "import('" . MYTN_DIR . "src/moje.js').then((m)=>{const [C,P]=JSON.parse(require('fs').readFileSync('$f'));console.log(P.filter(([s,n,r,z,q,e])=>m.cenaUprav(s,n,r,z,C,q)!==e).length)})";
$ok( 'cena v prehliadači a na serveri, ' . count( $P ) . ' porovnaní', trim( (string) shell_exec( 'node -e ' . escapeshellarg( $js ) . ' 2>/dev/null' ) ), '0' ); unlink( $f );
$kj = array(); preg_match_all( "/\['([a-z]+)', '[^']+', /", explode( 'export const KRESBY', file_get_contents( MYTN_DIR . 'src/kresby.js' ) )[1], $kj ); sort( $kj[1] ); $c = array_keys( MYTN_CENY_KRESIEB ); sort( $c ); $ok( 'rovnaké kódy v hre a na serveri', $kj[1], $c );
exit( $zle ? 1 : 0 );
