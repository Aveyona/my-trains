<?php
/** Pozvánka do misie pre dvoch na kóde servera: kto je v hre (aj v menu), prečo sa pozvať nedá, opakovanie splnenej misie na pozvánku za celú odmenu. php tools/skusky/pozvanka.php, pár sekúnd. */
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
class WP_REST_Response { public $data; function __construct( $d ) { $this->data = $d; } function header() {} }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'spravy' => 'id INTEGER PRIMARY KEY, od INT, komu INT, typ TEXT, text TEXT, ciel INT, cas INT', 'hraci' => 'user_id INTEGER PRIMARY KEY, data TEXT, cas INT, rezim TEXT', 'tu' => 'kto TEXT PRIMARY KEY, user_id INT, kde TEXT, od INT, cas INT', 'oznamy' => 'id INTEGER PRIMARY KEY', 'oznamy_kto' => 'kto TEXT' ) as $t => $s ) { $wpdb->query( "CREATE TABLE IF NOT EXISTS wp_mytn_$t ($s)" ); }
foreach ( array( 'oznamy', 'upozornenia', 'vezie' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$z = array_key_first( array_filter( $st, fn( $s ) => 'Ružomberok' === $s[0] ) ); $c = array_key_first( array_filter( $st, fn( $s ) => 'Vrútky' === $s[0] ) );
$U = array( 'xkskus1', 'xkskus2', 'xkskus3' ); $B = array_fill_keys( $U, array( 'n' => 'u', 'zap' => 1, 'kde' => 'stanica', 't' => 'x', 'konce' => array( 'ok' ), 'stoj' => 20 ) );
update_option( 'mytn_misie_moje', mytn_misie_clean( array( 'hlavne' => array( 'hkarci1' => array( 'kroky' => 1, 'bocne' => $U, 'nazov' => 'Prvé svetlo', 'druh' => 'osobak', 'zap' => 1, 'zac' => 'Ružomberok', 'ciel' => 'Vrútky', 't' => 'x', 'eur' => 3000, 'xp' => 100, 'opak' => 'den' ) ), 'bocne' => $B ) ) );
foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "INSERT INTO wp_mytn_pod_vstupy (st, user_id, cas, hral) VALUES ('Čierny Balog', $u, 1, 0)" ); }
$ms = fn() => (int) round( microtime( true ) * 1000 ); $ako = function ( $u, $f ) { $GLOBALS['UID'] = $u; $r = $f(); $GLOBALS['UID'] = 1; return is_wp_error( $r ) ? $r->get_error_message() : $r; };
$tu = function ( $u, $vek = 0 ) use ( $wpdb, $ms ) { $wpdb->query( "REPLACE INTO wp_mytn_tu (kto, user_id, kde, od, cas) VALUES ('u$u', $u, 'menu', 1, " . ( $ms() - $vek ) . ')' ); };
$spol = fn( $u, $b ) => $ako( $u, fn() => mytn_spol_rest( $u, $b, $ms() ) ); $som = fn( $u, $od = -1 ) => $ako( $u, fn() => mytn_som_rest( new WP_REST_Request( array( 'od' => $od ) ) )->data );
$ponuka = fn( $u ) => $ako( $u, fn() => array_column( mytn_misie_cfg()['hlavne'], 'id' ) );

update_user_meta( 1, 'mytn_spolujazdci', ',2,' ); $q = mytn_push_stav( 1 )['spolu'][0];
over( 'zatvorená hra: nedá sa pozvať a je napísané prečo', array( 0, true ), array( $q['hra'], (bool) preg_match( '/^Nemá otvorenú hru.*stačí hlavné menu/u', $q['preco'] ) ) );
over( 'server to povie rovnako', true, str_contains( $spol( 1, array( 'akcia' => 'spolpozvi', 'komu' => 2, 'rola' => 'domino' ) ), 'Nemá otvorenú hru' ) );
$tu( 2, 200000 ); over( 'hra zatvorená pred viac ako 2 minútami', 0, mytn_push_stav( 1 )['spolu'][0]['hra'] );
$tu( 2 ); $q = mytn_push_stav( 1 )['spolu'][0]; over( 'v hlavnom menu je v hre a dá sa pozvať', array( 1, 1, '' ), array( $q['hra'], $q['menu'], $q['preco'] ) );
over( 'na mape je bez vlaku, medzi vlakmi nie', array( array( array( 'id' => 2, 'meno' => mytn_meno( 2 ) ) ), 0 ), array( $som( 1 )['bv'], (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_hraci' ) ) );

$hraj = function ( $vod, $pom ) use ( $wpdb, $ms, $z, $c, $st, $ako ) { // celá misia: vodič, pomocník urobí všetky tri úlohy
	$wpdb->query( 'DELETE FROM wp_mytn_hraci' ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $vod, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0 ) ) ) );
	$p = $ako( $vod, fn() => mytn_misia_rest( new WP_REST_Request( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'plan' => $ms() + 9e6, 'vlastna' => 'hkarci1', 'vl' => 'hkarci1' ) ) ) ); if ( ! is_array( $p ) ) { return $p; }
	foreach ( $pom ? range( 0, 2 ) : array() as $i ) { mytn_karci_rest( $vod, array( 'akcia' => 'karstoj', 'i' => $i ), $ms() ); mytn_karci_rest( $pom, array( 'i' => $i ), $ms() ); }
	$wpdb->query( "UPDATE wp_mytn_misie SET start = " . min( MYTN_TRASA_OD - 1000, $ms() - 7200000 ) . " WHERE stav = 'ide'" );
	return $ako( $vod, fn() => mytn_misia_rest( new WP_REST_Request( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array() ) ) ) );
};
$pozvi = function ( $od, $komu, $pomaham ) use ( $spol, $som ) { $spol( $od, array( 'akcia' => 'spolkoniec' ) ); $GLOBALS['wpdb']->query( 'DELETE FROM wp_mytn_spravy' ); $GLOBALS['wpdb']->query( 'DELETE FROM wp_mytn_hraci' ); $r = $spol( $od, array( 'akcia' => 'spolpozvi', 'komu' => $komu, 'rola' => 'domino', 'pomaham' => $pomaham ) ); if ( ! is_array( $r ) ) { return $r; } $S = $som( $komu )['spravy']; return array( $S, $spol( $komu, array( 'akcia' => 'spolano', 'pozvanka' => $S[0]['id'] ?? 0 ) ) ); };

$r = $hraj( 2, 0 ); $jedna = $r['peniaze'] ?? 0; over( 'hráč 2 misiu splnil sám', true, $jedna > 1000 );
over( 'dnes ju už v ponuke nemá', array( array(), true ), array( $ponuka( 2 ), str_contains( (string) ( is_string( $x = $hraj( 2, 0 ) ) ? $x : '' ), 'dnes už splnil' ) ) );
$tu( 1 ); $tu( 2 ); $r = $pozvi( 1, 2, 0 ); over( 'pozvánka prišla do menu hráčovi, ktorý misiu už splnil', 'spolpozvi', $r[0][0]['typ'] ?? $r ); over( 'prijal ju, vedie ten, kto pozval', 0, $r[1]['spol']['vediem'] ?? $r[1] );
over( 'odpoveď prišla do menu tomu, kto pozval', 'spolano', $som( 1 )['spravy'][0]['typ'] ?? '' ); over( 'kto je vo dvojici, má napísaný dôvod', true, str_starts_with( mytn_pozvat_preco( 3, 2, true, $ms() ), 'Práve hrá s iným' ) );
over( 'kto pozval, misiu ešte má', array( 'hkarci1' ), $ponuka( 1 ) ); $pr = mytn_profil( 2 )['peniaze']; $r = $hraj( 1, 2 ); $pom = mytn_profil( 2 )['peniaze'] - $pr;
over( 'pomocník, ktorý misiu už splnil, dostal svoju polovicu', true, is_array( $r ) && $pom > 0 && $pom === $r['spol']['jeho'] );
over( 'kto pozval, ju dnes už znova nevedie', array(), $ponuka( 1 ) );
$r = $pozvi( 1, 2, 1 ); over( 'pozvaný ako vodič má misiu znova', array( 1, array( 'hkarci1' ) ), array( $r[1]['spol']['vediem'] ?? $r, array_column( $r[1]['hlavne'] ?? array(), 'id' ) ) );
over( 'aj medzi príbehmi staníc', true, (bool) array_filter( $ako( 2, fn() => mytn_misie_stanic_cfg( 2 ) ), fn( $q ) => 'hkarci1' === $q['id'] && ! str_contains( $q['pod'], 'už splnil' ) ) );
$pr = array( mytn_profil( 1 )['peniaze'], mytn_profil( 2 )['peniaze'] ); $r = $hraj( 2, 1 ); $prvy = mytn_profil( 1 )['peniaze'] - $pr[0]; over( 'opakovaná jazda dá vodičovi celú odmenu znova', true, is_array( $r ) && $r['peniaze'] >= $jedna * 0.9 );
over( 'pomocník dostal polovicu, ako pomocník ju ešte nemal', true, $prvy > 1000 );
$r = $hraj( 2, 1 ); over( 'ďalšie opakovanie tiež, vodičovi aj pomocníkovi', array( true, $prvy ), array( is_array( $r ) && $r['peniaze'] >= $jedna * 0.9, $r['spol']['jeho'] ?? 0 ) );
$pr = mytn_profil( 2 )['peniaze']; $mid = (int) $wpdb->get_var( "SELECT MAX(id) FROM wp_mytn_misie WHERE user_id = 2 AND stav = 'hotova'" ); $ako( 2, fn() => mytn_misia_rest( new WP_REST_Request( array( 'akcia' => 'hotovo', 'id' => $mid, 'hod' => array() ) ) ) ); over( 'tá istá jazda sa druhýkrát nevyplatí', 0, mytn_profil( 2 )['peniaze'] - $pr );
$spol( 1, array( 'akcia' => 'spolkoniec' ) ); over( 'po skončení dvojice misia znova čaká do zajtra', array(), $ponuka( 2 ) );
// pozvánka sľubuje toľko, koľko sa druhému hráčovi vyplatí (mytn_spol_odmena)
$slub = function ( $rola, $vl ) { global $ms; foreach ( array( 1, 2 ) as $q ) { mytn_spol_uloz( $q, array( 's' => 3 - $q, 'vodic' => 1, 'rola' => $rola, 'od' => $ms(), 'cis' => 1, 'st' => array( 1, 2, 3 ), 'voz' => 3, 'kar' => array( 1, 1, 1, 1, 1, 1 ), 'karn' => 1 ) ); } $o = mytn_spol_odmena( 1, 10000, 100, 1, $ms(), $vl ); return $o && $o['podiel'] ? round( $o['jeho'] / $o['podiel'] / 100, 1 ) : null; };
$ine = array(); $por = 0; foreach ( mytn_dvaja_povinne() + array_fill_keys( MYTN_LAZNICKY, 'domino' ) as $vl => $rola ) { $v = $slub( $rola, $vl ); if ( null === $v ) { continue; } $por++; if ( ( 1.0 === $v ) !== mytn_spol_cela( $rola, $vl ) ) { $ine[] = "$vl $rola $v"; } }
over( "pozvánka sľubuje skutočnú odmenu ($por misií pre dvoch)", array( array(), true ), array( $ine, $por > 10 ) );
over( 'elektráreň polovica, lazníčky celá', array( false, true ), array( mytn_spol_cela( 'domino', 'hkarci1' ), mytn_spol_cela( 'domino', MYTN_LAZNICKY[0] ) ) );
// misiu hrajú dvaja (vodič 1, pomocník 2): tretí sa do vlaku nepridá, ani ako strelec
require_once MYTN_DIR . 'includes/kanon.php'; function_exists( 'mytn_vys_stlmeni' ) || eval( 'function mytn_vys_stlmeni() { return array(); }' ); $vlakD = fn( $m ) => $wpdb->query( $wpdb->prepare( 'REPLACE INTO wp_mytn_hraci (user_id, rezim, cas, data) VALUES (1, %s, %d, %s)', 'online', $ms(), json_encode( array( 'x' => 19, 'y' => 48, 'v' => 0, 'misia' => $m, 'voz' => array( 'HDE' ) ) ) ) );
$dv = function ( $rola ) use ( $ms ) { foreach ( array( 1, 2 ) as $q ) { mytn_spol_uloz( $q, array( 's' => 3 - $q, 'vodic' => 1, 'rola' => $rola, 'od' => $ms(), 'cis' => 1, 'st' => array(), 'voz' => 0 ) ); } };
$sadni = function ( $u, $rola ) use ( $ms ) { mytn_vezie_zapis( $u, array( 'k' => 'h1', 'rola' => $rola, 'm' => null ), $ms() ); return (bool) get_user_meta( $u, 'mytn_vezie', true ); }; $von = function () { delete_user_meta( 2, 'mytn_vezie' ); delete_user_meta( 3, 'mytn_vezie' ); };
$vlakD( 'Oprava za pár hodín' ); $prejde = array(); foreach ( MYTN_SPOL_ROLE as $rola ) { $dv( $rola ); $von(); if ( ! $sadni( 2, $rola ) || $sadni( 3, 'strelec' ) || $sadni( 3, 'cestujuci' ) ) { $prejde[] = $rola; } }
over( 'pri každej práci pomocníka: pomocník vo vlaku je, tretí sa nepridá', array(), $prejde );
$wpdb->query( 'DELETE FROM wp_mytn_spravy' ); $r = $ako( 3, fn() => mytn_kanon_rest( 3, array( 'akcia' => 'kanonziadam' ), $ms() ) ); over( 'tretí si ku kanónu nevypýta miesto', array( 'Najprv nastúp do pancierového vlaku iného hráča.', 0 ), array( $r, (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_spravy' ) ) );
over( 'tretieho nemožno pozvať k sebe do vozňa', 'Túto misiu už hrajú dvaja, ďalší hráč sa pridať nemôže.', $ako( 1, fn() => mytn_vezie_rest( 1, array( 'akcia' => 'vezpozvi', 'komu' => 3 ), $ms() ) ) );
over( 'vodiča ani pomocníka nemožno pozvať', array( true, true ), array_map( fn( $k ) => str_contains( (string) $spol( 3, array( 'akcia' => 'spolpozvi', 'komu' => $k, 'pomaham' => 1 ) ), 'Práve hrá s iným hráčom' ), array( 1, 2 ) ) );
delete_user_meta( 1, 'mytn_spol' ); delete_user_meta( 2, 'mytn_spol' ); $von(); $a = $sadni( 3, 'cestujuci' ); $dv( 'pomocnik' ); over( 'kto v tom vlaku sedel skôr, ostane', array( true, true ), array( $a, $sadni( 3, 'cestujuci' ) ) );
$von(); $vlakD( '' ); over( 'dvojica bez misie cestujúcemu nebráni', true, $sadni( 3, 'cestujuci' ) );
echo $zle ? "CHYBY: $zle\n" : "všetko sedí\n"; exit( $zle ? 1 : 0 );
