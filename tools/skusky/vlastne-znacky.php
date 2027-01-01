<?php
// Vlastné značky a vzhľad do misií na serveri: prijatie a odmietnutie obrázka, kto značku vidí, schválenie, zamietnutie s vrátením peňazí, zmazanie, výber vzhľadu a poloha vlaku.
// Databáza je napodobnená v SQLite v pamäti. php tools/skusky/vlastne-znacky.php
define( 'ABSPATH', '/tmp/nic/' ); define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' ); define( 'MYTN_MAX_VOZNOV', 24 ); define( 'DAY_IN_SECONDS', 86400 );
$ja = 1; $spravca = array( 9 ); $meta = array(); $tr = array();
function add_action() {} function do_action() {} function user_can( $u ) { return in_array( $u, $GLOBALS['spravca'], true ); } function get_current_user_id() { return $GLOBALS['ja']; }
function wp_json_encode( $v, $f = 0 ) { return json_encode( $v, $f ); } function wp_slash( $v ) { return $v; } function sanitize_text_field( $t ) { return trim( strip_tags( $t ) ); }
function get_user_meta( $u, $k ) { return $GLOBALS['meta'][ $u ][ $k ] ?? ''; } function update_user_meta( $u, $k, $v ) { $GLOBALS['meta'][ $u ][ $k ] = $v; }
function get_transient( $k ) { return $GLOBALS['tr'][ $k ] ?? false; } function set_transient( $k, $v ) { $GLOBALS['tr'][ $k ] = $v; }
function mytn_farba_ok( $f ) { return is_string( $f ) && preg_match( '/^#[0-9a-f]{6}$/i', $f ); } function mytn_farby_clean( $f ) { return is_array( $f ) ? array_filter( $f, 'mytn_farba_ok' ) : array(); }
function mytn_profil( $u ) { return array(); } function mytn_pozicane() { return array(); } function mytn_zaklad( $r ) { return (int) $r->cena; } function mytn_vozidlo_von( $r ) { return array( 'kod' => mytn_garaz_kod( $r ), 'typ' => $r->typ, 'rusen' => (int) $r->rusen ); }
function is_wp_error( $x ) { return $x instanceof WP_Error; } class WP_Error { public $m; function __construct( $k, $t ) { $this->m = $t; } }
class WP_REST_Request { public $b; function __construct( $b ) { $this->b = $b; } function get_body() { return json_encode( $this->b ); } function get_param( $k ) { return $this->b[ $k ] ?? null; } }
class WP_REST_Response { public $data; public $h = array(); function __construct( $d ) { $this->data = $d; } function header( $k, $v ) { $this->h[ $k ] = $v; } }
class DB { public $prefix = ''; public $insert_id = 0; public $p;
	function __construct() { $this->p = new PDO( 'sqlite::memory:' ); $this->p->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION ); foreach ( array( 'mytn_garaz(id integer primary key,user_id int,rusen int,typ text,cena int,cas int,data text,op text default "")', 'mytn_znacky(id integer primary key,user_id int,stav int,nazov text,cas int,obr text)', 'mytn_profil(user_id int,peniaze int)', 'mytn_pohyby(user_id int,cas int,druh text,suma int,popis text,raz text unique)' ) as $t ) { $this->p->exec( 'create table ' . $t ); } }
	function prepare( $q, ...$a ) { return preg_replace_callback( '/%[ds]/', function ( $m ) use ( &$a ) { $v = array_shift( $a ); return '%d' === $m[0] ? (string) (int) $v : $this->p->quote( (string) $v ); }, $q ); }
	function query( $q ) { return $this->p->exec( str_replace( 'INSERT IGNORE', 'INSERT OR IGNORE', $q ) ); }
	function get_results( $q ) { return $this->p->query( $q )->fetchAll( PDO::FETCH_OBJ ); } function get_row( $q ) { return $this->get_results( $q )[0] ?? null; } function get_col( $q ) { return $this->p->query( $q )->fetchAll( PDO::FETCH_COLUMN ); } function get_var( $q ) { return $this->get_col( $q )[0] ?? null; }
	private function par( $d, $s ) { return implode( $s, array_map( function ( $k ) use ( $d ) { return $k . '=' . $this->p->quote( (string) $d[ $k ] ); }, array_keys( $d ) ) ); }
	function insert( $t, $d ) { $this->p->exec( "insert into $t(" . implode( ',', array_keys( $d ) ) . ') values(' . implode( ',', array_map( function ( $v ) { return $this->p->quote( (string) $v ); }, $d ) ) . ')' ); $this->insert_id = (int) $this->p->lastInsertId(); return 1; }
	function update( $t, $d, $w ) { return $this->p->exec( "update $t set " . $this->par( $d, ',' ) . ' where ' . $this->par( $w, ' and ' ) ); } function delete( $t, $w ) { return $this->p->exec( "delete from $t where " . $this->par( $w, ' and ' ) ); }
}
function mytn_cvicny_rusen( $uid ) { return 0; } function mytn_dvojice( $a ) { return array(); } function mytn_praca_clean( $a ) { return null; } function mytn_pesi_clean( $a ) { return null; } function mytn_dvere_clean( $a ) { return null; } function mytn_nehoda_clean( $a ) { return null; }
foreach ( array( 'plan' ) as $f ) { eval( "function mytn_{$f}_clean() { return null; }" ); }
$wpdb = new DB(); foreach ( array( 'peniaze', 'garaz', 'znacky' ) as $f ) { require MYTN_DIR . "includes/$f.php"; }
eval( substr( $s = file_get_contents( MYTN_DIR . 'includes/online.php' ), $i = strpos( $s, 'function mytn_poloha_clean' ), strpos( $s, "\n}\n", $i ) + 3 - $i ) ); // len čistenie polohy
$wpdb->query( "insert into mytn_garaz(id,user_id,rusen,typ,cena,data) values(1,1,1,'754',9000,'{}'),(2,1,1,'754',9000,'{}'),(3,1,0,'GBQ',9000,'{}'),(4,2,1,'754',9000,'{}')" ); $wpdb->query( 'insert into mytn_profil values(1,10000),(2,10000)' );
$zle = 0; $ok = function ( $co, $a, $b = true ) use ( &$zle ) { $d = $a === $b; $zle += $d ? 0 : 1; echo ( $d ? 'ok   ' : 'ZLE  ' ) . $co . ( $d ? '' : ': ' . json_encode( $a ) . ' namiesto ' . json_encode( $b ) ) . "\n"; };
$v = function ( $in, $kto = 1 ) { $GLOBALS['ja'] = $kto; return mytn_garaz_rest( new WP_REST_Request( $in ) ); }; $zla = function ( $r ) { return $r instanceof WP_Error; };
$obr = function ( $w, $h, $druh = 'png' ) { $i = imagecreatetruecolor( $w, $h ); imagefilledrectangle( $i, 0, 0, $w, $h, 0xff8800 ); ob_start(); ( 'image' . $druh )( $i ); return "data:image/$druh;base64," . base64_encode( ob_get_clean() ); };
$vidi = function ( $id, $kto ) { $GLOBALS['ja'] = $kto; $r = mytn_znacka_rest( new WP_REST_Request( array( 'id' => $id ) ) ); return $r instanceof WP_REST_Response && 0 === strpos( $r->data['obr'], 'data:image/png;base64,' ); };
$pen = function ( $u = 1 ) { global $wpdb; return (int) $wpdb->get_var( "select peniaze from mytn_profil where user_id=$u" ); }; $vr = function ( $id ) { global $wpdb; return json_decode( $wpdb->get_var( "select data from mytn_garaz where id=$id" ), true )['v'] ?? array(); };

foreach ( array( 'text' => 'ahoj', 'SVG' => 'data:image/svg+xml;base64,' . base64_encode( '<svg xmlns="http://www.w3.org/2000/svg"/>' ), 'skript v PNG' => 'data:image/png;base64,' . base64_encode( '<?php echo 1;' ), 'GIF' => $obr( 40, 40, 'gif' ), 'GIF vydávaný za PNG' => str_replace( 'gif', 'png', $obr( 40, 40, 'gif' ) ), 'priveľký rozmer' => $obr( 1100, 40 ), 'drobný' => $obr( 8, 8 ), 'pole' => array( 1 ) ) as $co => $d ) { $ok( "odmietne: $co", $zla( $v( array( 'akcia' => 'znacka', 'obr' => $d ) ) ) ); }
$r = $v( array( 'akcia' => 'znacka', 'obr' => $obr( 800, 400 ), 'nazov' => 'Moje <b>logo</b>' ) ); $id = $r['znacka']; $ok( 'prijatá čaká', $r['garaz']['znacky'], array( array( 'id' => 1, 'nazov' => 'Moje logo', 'stav' => 'caka' ) ) );
$i = getimagesizefromstring( base64_decode( $wpdb->get_var( 'select obr from mytn_znacky' ) ) ); $ok( 'zmenšená na 256 bodov v PNG', array( $i[0], $i[1], $i[2] ), array( 256, 128, IMAGETYPE_PNG ) );
foreach ( array( 'jpeg', 'webp' ) as $d ) { $ok( "prijme $d", ! $zla( $v( array( 'akcia' => 'znacka', 'obr' => $obr( 64, 64, $d ) ), 2 ) ) ); }
$ok( 'neschválenú vidí autor a správca, iný hráč a hosť nie', array( $vidi( $id, 1 ), $vidi( $id, 9 ), $vidi( $id, 2 ), $vidi( $id, 0 ) ), array( true, true, false, false ) );
$L = function ( $id ) { return array( 't' => 'obr', 'x' => 500, 'y' => 500, 'h' => 600, 'k' => $id ); };
$ok( 'na vozidlo za 400 €', $v( array( 'akcia' => 'uprav', 'kod' => '754q1', 'd' => array( 'v' => array( $L( $id ) ) ) ) )['eur'], 400 ); $ok( 'peniaze a vrstva', array( $pen(), $vr( 1 )[0]['k'] ), array( 9600, $id ) );
$ok( 'cudzia značka sa nedá použiť', array( $v( array( 'akcia' => 'uprav', 'kod' => '754q4', 'd' => array( 'v' => array( $L( $id ) ) ) ), 2 )['eur'], $vr( 4 ) ), array( 0, array() ) );
$ok( 'počet čakajúcich', mytn_znacky_caka(), 3 ); mytn_znacka_rozhodni( $id, 1 ); $ok( 'schválenú vidí každý', array( $vidi( $id, 2 ), $vidi( $id, 0 ) ), array( true, true ) );
mytn_znacka_rozhodni( $id, 2 ); $ok( 'zamietnutá zmizla, peniaze späť', array( $vr( 1 ), $pen(), $vidi( $id, 2 ) ), array( array(), 10000, false ) );
$ok( 'zamietnutá sa nedá dať znova', $v( array( 'akcia' => 'uprav', 'kod' => '754q1', 'd' => array( 'v' => array( $L( $id ) ) ) ) )['eur'], 0 );
mytn_znacka_rozhodni( $id, 2 ); $ok( 'opakované zamietnutie nič nevráti', $pen(), 10000 );
mytn_znacka_rozhodni( $id, 1 ); foreach ( array( '754q1', '754q2' ) as $k ) { $v( array( 'akcia' => 'uprav', 'kod' => $k, 'd' => array( 'v' => array( $L( $id ) ) ) ) ); } $ok( 'po schválení kúpená znova na dve vozidlá', $pen(), 9200 );
mytn_znacka_rozhodni( $id, 2 ); $ok( 'druhé zamietnutie vráti obe', array( $vr( 1 ), $vr( 2 ), $pen() ), array( array(), array(), 10000 ) ); mytn_znacka_rozhodni( $id, 2 ); $ok( 'a len raz', $pen(), 10000 );
$ok( 'cudziu nezmaže', $zla( $v( array( 'akcia' => 'zmazznacku', 'id' => $id ), 2 ) ) ); $ok( 'svoju zmaže', $v( array( 'akcia' => 'zmazznacku', 'id' => $id ) )['garaz']['znacky'], array() );
for ( $n = 0; $n < 6; $n++ ) { $v( array( 'akcia' => 'znacka', 'obr' => $obr( 32, 32 ) ) ); } $ok( 'najviac 6 značiek', $zla( $v( array( 'akcia' => 'znacka', 'obr' => $obr( 32, 32 ) ) ) ) && 6 === count( mytn_znacky( 1 ) ) );
for ( $n = 0; $n < 9; $n++ ) { $v( array( 'akcia' => 'zmazznacku', 'id' => mytn_znacky( 1 )[0]['id'] ?? 0 ) ); $r = $v( array( 'akcia' => 'znacka', 'obr' => $obr( 32, 32 ) ) ); } $ok( 'najviac 10 nahratí za deň', $zla( $r ) );
$z = mytn_garaz_clean( array( 'v' => array( array( 't' => 'znak', 'k' => 3, 'm' => 99, 'w' => 'dlhé písmená', 'e' => 'zle' ), array( 't' => 'znak', 'w' => 'hitler' ), array( 't' => 'obr', 'k' => 'x' ) ) ), 1 )['v']; $ok( 'zložená značka sa vyčistí', array( count( $z ), $z[0]['w'], $z[0]['m'], $z[0]['e'], $z[1]['w'] ), array( 2, 'dlhé pís', 30, '#ffffff', '' ) );
$ok( 'vzhľad do misií', (array) $v( array( 'akcia' => 'vzhladmisie', 'typ' => '754', 'kod' => '754q2' ) )['garaz']['vzhladm'], array( '754' => '754q2' ) ); $ok( 'cudzí kus nie', $zla( $v( array( 'akcia' => 'vzhladmisie', 'typ' => '754', 'kod' => '754q4' ) ) ) ); $ok( 'vypnutie', (array) $v( array( 'akcia' => 'vzhladmisie', 'typ' => '754', 'kod' => '' ) )['garaz']['vzhladm'], array( '754' => '' ) );
$ok( 'kód vozňa GBQ', array( mytn_garaz_cislo( 'GBQQ3' ), mytn_garaz_cislo( 'GBQ3' ), mytn_garaz_cislo( '754q1' ) ), array( 3, 3, 1 ) );
$ok( 'vzhľady v polohe vlaku', (array) mytn_poloha_clean( array( 'e' => 1, 's' => 1, 'x' => 18, 'y' => 48, 'vz' => array( '754' => '754q1', 'zlý kľúč' => '754q1', 'BDS' => '<b>', 'EAS' => array() ) ) )['vz'], array( 754 => '754q1' ) );
exit( $zle ? 1 : 0 );
