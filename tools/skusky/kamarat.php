<?php
// Dvaja hráči v jednom vozni na serveri: zápis miesta, zoznam, pozvánka, odpoveď a rozhovor. php tools/skusky/kamarat.php
define( 'ABSPATH', 1 );
$M = array(); $S = array(); $H = array(); $PUSH = array(); $zle = 0; $TERAZ = 1000000000000;
class WP_Error { public $t; function __construct( $k, $t, $d = null ) { $this->t = $t; } }
function get_user_meta( $u, $k, $j ) { global $M; return $M[ $u ][ $k ] ?? ''; }
function update_user_meta( $u, $k, $v ) { global $M; $M[ $u ][ $k ] = $v; }
function delete_user_meta( $u, $k ) { global $M; unset( $M[ $u ][ $k ] ); }
function wp_json_encode( $v ) { return json_encode( $v ); }
function get_userdata( $u ) { return $u > 0 && $u < 10; }
function mytn_meno( $u ) { return 'Hráč ' . $u; }
function mytn_push_pozvi( $u, $k ) { return 9 === $k ? '' : 'Tento hráč teraz nie je v hre a upozornenie sa mu poslať nedá.'; }
function mytn_push_posli( $k, $o ) { global $PUSH; $PUSH[] = array( $k, $o ); }
function mytn_vys_zakaz() { return ''; }
function mytn_vys_text( $t ) { return trim( strip_tags( (string) $t ) ); }
function mytn_spol_sprava( $od, $komu, $typ, $text, $ciel, $now ) { global $S, $wpdb; $wpdb->insert_id = count( $S ) + 1; $S[ $wpdb->insert_id ] = (object) array( 'id' => $wpdb->insert_id, 'od' => $od, 'komu' => $komu, 'typ' => $typ, 'text' => $text, 'cas' => $now ); }
class DB { // len tie otázky, ktoré súbor kladie
	public $prefix = ''; public $usermeta = 'um'; public $insert_id = 0;
	function prepare( $q, ...$a ) { return array( $q, $a ); }
	function esc_like( $t ) { return $t; }
	function get_results( $q ) { global $M; $o = array(); foreach ( $M as $u => $m ) { if ( isset( $m['mytn_vezie'] ) ) { $o[] = (object) array( 'user_id' => $u, 'meta_value' => $m['mytn_vezie'] ); } } return $o; }
	function get_var( $q ) { global $S, $H; list( $t, $a ) = $q; if ( false !== strpos( $t, 'mytn_hraci' ) ) { $h = $H[ $a[0] ] ?? null; return ! $h ? null : ( false !== strpos( $t, 'SELECT data' ) ? json_encode( $h ) : $a[0] ); }
		if ( false !== strpos( $t, 'COUNT' ) ) { return count( array_unique( array_map( fn( $s ) => $s->cas, array_filter( $S, fn( $s ) => $s->od === $a[0] && 'vezrec' === $s->typ && $s->cas > $a[1] ) ) ) ); }
		foreach ( $S as $s ) { if ( $s->od === $a[0] && $s->komu === $a[1] && 'vezpozvi' === $s->typ && $s->cas > $a[2] ) { return $s->id; } } return null; }
	function get_row( $q ) { global $S; $s = $S[ $q[1][0] ] ?? null; return $s && $s->komu === $q[1][1] && 'vezpozvi' === $s->typ && $s->cas > $q[1][2] ? $s : null; }
	function get_col( $q ) { global $H; return array_keys( array_filter( $H, fn( $h ) => false !== strpos( json_encode( $h ), trim( $q[1][1], '%' ) ) ) ); }
	function delete( $t, $w ) { global $S; if ( ! isset( $S[ $w['id'] ] ) ) { return 0; } unset( $S[ $w['id'] ] ); return 1; }
}
$wpdb = new DB(); $I = dirname( __DIR__, 2 ) . '/includes/';
foreach ( array( 'online.php' => 'mytn_pesi_clean', 'vysielacka.php' => 'mytn_vys_stlmeni', ) as $s => $f ) { preg_match( '/^function ' . $f . '\(.*?^}/ms', file_get_contents( $I . $s ), $m ); eval( $m[0] ); }
preg_match( '/^function mytn_vys_odkaz\(.*?^}/ms', file_get_contents( $I . 'vysielacka.php' ), $m ); eval( $m[0] );
require $I . 'vezie.php';
function mytn_v_hre( $now ) { return array(); } // kto má hru pustenú, skúša pozvanka.php
function ok( $n, $v, $x = null ) { global $zle; if ( ! $v ) { $zle++; } echo $v ? 'ok  ' : 'ZLE ', $n, null === $x ? '' : ' ' . json_encode( $x, JSON_UNESCAPED_UNICODE ), "\n"; }
$t = $TERAZ; $e = fn( $r ) => $r instanceof WP_Error ? $r->t : ''; $posl = fn() => end( $GLOBALS['S'] );
$sedi = fn( $u, $k, $d, $x = 0.7 ) => mytn_vezie_zapis( $u, array( 'k' => $k, 'rola' => 'cestujuci', 'm' => array( $d, $x, 2.5, 2.4, 1, 0 ) ), $GLOBALS['t'] );
$sedi( 1, 'g345', 2 ); $z = mytn_vezie_zoznam( 2, $t ); ok( 'druhý vidí, kde sedím', 1 === count( $z ) && 'g345' === $z[0]['k'] && array( 'g345', 2, 0.7, 2.5, 2.4, 1 ) === array_slice( $z[0]['pes'], 4 ), $z ); ok( 'seba v zozname nemám', ! mytn_vezie_zoznam( 1, $t ) );
mytn_vezie_zapis( 3, array( 'k' => "g1'x", 'm' => array() ), $t ); mytn_vezie_zapis( 3, array( 'k' => 'h3', 'm' => array() ), $t ); ok( 'zlý vlak ani vlastný vlak sa nezapíše', 1 === count( mytn_vezie_vsetci( $t ) ) );
ok( 'kto nie je vo vlaku, nepozýva', $e( mytn_vezie_rest( 2, array( 'akcia' => 'vezpozvi', 'komu' => 1 ), $t ) ) );
ok( 'hráč mimo hry bez upozornení', $e( mytn_vezie_rest( 1, array( 'akcia' => 'vezpozvi', 'komu' => 2 ), $t ) ) && ! $S );
$H[2] = array( 'e' => 1, 'pes' => null ); ok( 'pozvánka odišla', array( 'ok' => true ) === mytn_vezie_rest( 1, array( 'akcia' => 'vezpozvi', 'komu' => 2 ), $t ) && 'g345' === $posl()->text ); ok( 'druhá hneď po nej nie', $e( mytn_vezie_rest( 1, array( 'akcia' => 'vezpozvi', 'komu' => 2 ), $t + 5 ) ) );
$id = $posl()->id; ok( 'cudziu pozvánku nik neprijme', $e( mytn_vezie_rest( 3, array( 'akcia' => 'vezodp', 'pozvanka' => $id, 'ano' => 1 ), $t ) ) ); $r = mytn_vezie_rest( 2, array( 'akcia' => 'vezodp', 'pozvanka' => $id, 'ano' => 1 ), $t ); ok( 'prijal, dostal vlak', 'g345' === $r['k'] && 1 === $r['od'] && 'vezano' === $posl()->typ, $r ); ok( 'dvakrát neplatí', $e( mytn_vezie_rest( 2, array( 'akcia' => 'vezodp', 'pozvanka' => $id, 'ano' => 1 ), $t ) ) );
ok( 'upozornenie mimo hry', array( 'ok' => true ) === mytn_vezie_rest( 1, array( 'akcia' => 'vezpozvi', 'komu' => 9 ), $t ) && 9 === $PUSH[0][0] && $PUSH[0][1]['pozvanka'] === $posl()->id );
ok( 'sám vo vozni nehovorí', $e( mytn_vezie_rest( 1, array( 'akcia' => 'vezrec', 'text' => 'Ahoj' ), $t ) ) ); unset( $H[2] ); $sedi( 2, 'g345', 2, -0.7 ); $sedi( 4, 'g345', 3 ); $sedi( 5, 'g9', 2 ); $n = count( $S );
ok( 'počuje len ten istý vozeň', ! $e( mytn_vezie_rest( 1, array( 'akcia' => 'vezrec', 'text' => '<b>Ahoj</b>' ), $t ) ) && count( $S ) === $n + 1 && 2 === $posl()->komu && 'Ahoj' === $posl()->text );
$H[6] = array( 'e' => 1, 'pes' => array( 20, 48, 0, 1, 'g345', 2, 0, 0, 1, 0 ) ); $n = count( $S ); mytn_vezie_rest( 1, array( 'akcia' => 'vezrec', 'text' => 'Áno' ), $t + 1 ); ok( 'počuje aj ten, kto nastúpil pešo', count( $S ) === $n + 2 );
$M[2]['mytn_stlmeni'] = ',1,'; $n = count( $S ); mytn_vezie_rest( 1, array( 'akcia' => 'vezrec', 'text' => 'Haló' ), $t + 2 ); ok( 'kto si ma stlmil, nepočuje', count( $S ) === $n + 1 && $e( mytn_vezie_rest( 1, array( 'akcia' => 'vezpozvi', 'komu' => 2 ), $t + 99999 ) ) );
ok( 'odkazy nejdú', $e( mytn_vezie_rest( 1, array( 'akcia' => 'vezrec', 'text' => 'pozri www.x.sk' ), $t ) ) ); for ( $i = 3; $i < 30; $i++ ) { $r = mytn_vezie_rest( 1, array( 'akcia' => 'vezrec', 'text' => 'a' ), $t + $i ); } ok( 'najviac 15 viet za minútu', $e( $r ) );
$pes = fn( $u, $lon ) => mytn_vezie_zapis( $u, array( 'k' => 'n', 'rola' => 'cestujuci', 'p' => array( $lon, 49.0, 1.2 ) ), $GLOBALS['t'] + 90000 ); $S = array(); $H = array( 6 => array( 'e' => 1, 'pes' => array( 19.3003, 49.0, 0, 0 ) ), 7 => array( 'e' => 1, 'pes' => null ) ); $pes( 1, 19.3 ); $pes( 4, 19.3004 ); $pes( 5, 19.31 ); $z = mytn_vezie_zoznam( 4, $t + 90000 );
ok( 'na stanici ma vidno', 'n' === $z[0]['k'] && array( 19.3, 49, 1.2, 0 ) == $z[0]['pes'], $z[0] ); ok( 'na nástupišti počujú len blízki', ! $e( mytn_vezie_rest( 1, array( 'akcia' => 'vezrec', 'text' => 'Ahoj' ), $t + 90000 ) ) && array( 4, 6 ) === array_values( array_map( fn( $s ) => $s->komu, $S ) ) ); ok( 'z nástupišťa sa nepozýva', $e( mytn_vezie_rest( 1, array( 'akcia' => 'vezpozvi', 'komu' => 5 ), $t + 90000 ) ) ); mytn_vezie_zapis( 5, array( 'k' => 'n', 'p' => array( 'x', 1 ) ), $t + 90000 ); ok( 'zlé miesto sa nezapíše', ! isset( $M[5]['mytn_vezie'] ) );
function mytn_korytnica_zap() { return true; }
foreach ( array( 'mytn_stanice_siet', 'mytn_vzd' ) as $f ) { preg_match( '/^function ' . $f . '\(.*?^}/ms', file_get_contents( $I . 'misie.php' ), $m ); eval( $m[0] ); } define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' ); $T0 = $t; $rk = current( array_filter( mytn_stanice_siet(), fn( $s ) => 'Ružomberok' === $s[0] ) ); $t = (int) round( microtime( true ) * 1000 ) - 90000; $M2 = $M; $M = array(); $H = array(); mytn_vezie_zapis( 1, array( 'k' => 'n', 'p' => array( $rk[1] / 1e7, $rk[2] / 1e7, 0 ) ), $t + 90000 ); $sedi( 2, 'g345', 2 ); $M[2]['mytn_vezie'] = str_replace( (string) $t, (string) ( $t + 90000 ), $M[2]['mytn_vezie'] );
mytn_vezie_zapis( 1, array( 'k' => 'n', 'taj' => 1, 'p' => array( $rk[1] / 1e7, $rk[2] / 1e7, 0 ) ), $t + 90000 ); ok( 'kto sa nechce ukazovať, toho ostatní nevidia', array() === array_filter( mytn_vezie_zoznam( 7, $t + 90000 ), fn( $q ) => 1 === $q['id'] ) );
ok( 'server vie, že je pešo v Ružomberku', 'Ružomberok' === mytn_cestujuci_kde( 1 ) && '' === mytn_cestujuci_kde( 2 ) && null === mytn_cestujuci_kde( 3 ), array( mytn_cestujuci_kde( 1 ), mytn_cestujuci_kde( 2 ), mytn_cestujuci_kde( 3 ) ) ); $M = $M2; $t = $T0;
// herňa v Ružomberku: úzkorozchodná Korytnička pri stanici nesmie zakryť hlavnú stanicu
$M3 = $M; $tr = $t; $t = $T0; foreach ( array( array( 'z nástupišťa Ružomberka', 'Ružomberok', 19.30989, 49.082249 ), array( 'pri koľaji Korytničky', 'Ružomberok', 19.310286, 49.082013 ), array( 'Malé nádražie', 'Ružomberok - Malé nádražie', 19.3056755, 49.0663432 ), array( 'Rybárpole', 'Ružomberok-Rybárpole', 19.281431, 49.0860594 ), array( 'Lisková', 'Lisková zastávka', 19.353791, 49.0873729 ), array( 'len úzka trať, Biely Potok', 'Biely Potok', 19.297962, 49.0376750 ), array( 'ďaleko od staníc', '', 19.33, 49.12 ) ) as $q ) { mytn_vezie_zapis( 1, array( 'k' => 'n', 'p' => array( $q[2], $q[3], 0 ) ), (int) round( microtime( true ) * 1000 ) ); $r = mytn_cestujuci_kde( 1 ); ok( 'kde je pešo: ' . $q[0], $q[1] === $r, $r ); } $M = $M3; $t = $tr;
mytn_vezie_zapis( 7, array( 'k' => 'h1', 'rola' => 'domino', 'm' => null, 'taj' => 1, 'hr' => array( 2, 1.5, -9999, 1.57, 2, 1 ) ), $t ); $hr = json_decode( $M[7]['mytn_vezie'], true )['hr'] ?? null; mytn_vezie_zapis( 7, array( 'k' => 'h1', 'rola' => 'domino', 'taj' => 1, 'hr' => array( 2, 'x', 1, 1, 1, 1 ) ), $t ); ok( 'poloha druhého hráča v misii sa zapíše orezaná, nezmysel nie', array( 2, 1.5, -500, 1.57, 2, 1 ) == $hr && ! isset( json_decode( $M[7]['mytn_vezie'], true )['hr'] ), $hr ); mytn_vezie_zapis( 7, null, $t );
mytn_vezie_zapis( 5, array( 'k' => 'g77', 'rola' => 'sprievodca', 'm' => null, 'taj' => 1 ), $t ); mytn_vezie_zapis( 4, array( 'k' => 'g78', 'rola' => 'cestujuci', 'm' => null ), $t ); $sv = mytn_vezie_sprievodcovia( $t ); ok( 'vlak so sprievodcom hráčom vedia všetci, aj keď sa neukazuje', in_array( 'g77', $sv, true ) && ! in_array( 'g78', $sv, true ) && ! in_array( 5, array_column( mytn_vezie_zoznam( 2, $t ), 'id' ), true ), $sv );
mytn_vezie_zapis( 5, null, $t ); mytn_vezie_zapis( 4, null, $t ); ok( 'po odchode sa vráti sprievodca hry', ! in_array( 'g77', mytn_vezie_sprievodcovia( $t ), true ) );
ok( 'po zatvorení hry zmizne', ! mytn_vezie_zoznam( 9, $t + 190000 ) ); mytn_vezie_zapis( 1, null, $t ); ok( 'po vystúpení zmizne hneď', ! isset( $M[1]['mytn_vezie'] ) );
echo $zle ? "CHYBA\n" : "bez chýb\n"; exit( $zle ? 1 : 0 );
