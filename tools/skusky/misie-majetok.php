<?php
/** Misie areálov a dep na kúpu: vidí ich a hrá len majiteľ, každú raz za deň, vo dvojici sa pokus ráta tomu, kto pozval. Spustenie: php tools/skusky/misie-majetok.php ( pár sekúnd ) */
$FIL = array();
function add_filter( $k, $f, $p = 10, $n = 1 ) { $GLOBALS['FIL'][ $k ][] = array( $f, $n ); return true; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $q ) { $v = $q[0]( ...array_slice( array( $v, ...$a ), 0, max( 1, $q[1] ) ) ); } return $v; }
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
function maybe_unserialize( $x ) { return is_string( $x ) && preg_match( '/^a:/', $x ) ? unserialize( $x ) : $x; }
require __DIR__ . '/server-zaklad.php';
foreach ( glob( MYTN_DIR . 'includes/*.php' ) as $f ) { if ( str_contains( file_get_contents( $f ), "add_filter( 'mytn_misie_stanic'" ) ) { require_once $f; } } // všetky súbory, ktoré dávajú misie staníc
ksort( $INIT ); foreach ( $INIT as $l ) { foreach ( $l as $f ) { if ( str_contains( ( new ReflectionFunction( $f ) )->getFileName(), 'misie-editor' ) ) { $f(); } } }
foreach ( array( 1, 2, 3 ) as $u ) { mytn_pripis( $u, 9000000, 5000000, 0, false, 'spolu', false ); }
$ms   = fn() => (int) round( microtime( true ) * 1000 );
$ch   = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';
$H    = mytn_misie_moje()['hlavne'];
$zoz  = fn( $u ) => array_column( mytn_misie_stanic_cfg( $u ), null, 'id' );
$hl   = function ( $u ) { $GLOBALS['UID'] = $u; $r = array_column( mytn_misie_cfg()['hlavne'], 'id' ); $GLOBALS['UID'] = 1; return $r; };
$zac  = function ( $u, $id ) use ( $H, $ms ) { $m = $H[ $id ]; $z = mytn_stanica_index( $m['zac'] ); return mytn_misia_akcia( $u, array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => $z, 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => $m['co'], 'plan' => $ms() + 36e6, 'vlastna' => $id, 'rus' => $m['rus'], 'obt' => 'normalna' ) ); };
$kon  = function ( $u, $id, $i ) use ( $H, $ms, $wpdb, $st ) { // vlak prešiel cestu a stojí v cieli
	$a = $st[ mytn_stanica_index( $H[ $id ]['zac'] ) ]; $b = MYTN_AREAL_KONIEC[ $id ] ?? $st[ mytn_stanica_index( $H[ $id ]['ciel'] ) ]; $c = $st[ mytn_stanica_index( $H[ $id ]['ciel'] ) ];
	$n = max( 6, (int) ceil( mytn_vzd( $a[1] / 1e7, $a[2] / 1e7, $c[1] / 1e7, $c[2] / 1e7 ) / 0.2 ) ); $t = $ms() - $n * 10000 - 60000;
	$wpdb->query( "UPDATE wp_mytn_misie SET trasa = '', start = " . ( $t - 1000 ) . " WHERE id = $i" );
	for ( $k = 0; $k <= $n; $k++ ) { $t += 10000; mytn_trasa_pridaj( $u, array( 'e' => 2000000, 'v' => 20, 'x' => round( ( $a[1] + ( $c[1] - $a[1] ) * $k / $n ) / 1e7, 5 ), 'y' => round( ( $a[2] + ( $c[2] - $a[2] ) * $k / $n ) / 1e7, 5 ) ), $t ); }
	foreach ( array( 1, 2, 3 ) as $w ) { $wpdb->query( "DELETE FROM wp_mytn_hraci WHERE user_id = $w" ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $w, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $b[1] / 1e7, 'y' => $b[2] / 1e7, 'v' => 0 ) ) ) ); }
	return mytn_misia_akcia( $u, array( 'akcia' => 'hotovo', 'id' => $i, 'hod' => array(), 'prace' => 5, 'nak' => 0 ) );
};
$dvaja = function ( $v, $d ) use ( $ms ) { foreach ( array( $v => $d, $d => $v ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => $v, 'rola' => 'vozmajster', 'od' => $ms() - 9e6, 'cis' => 5, 'st' => array(), 'voz' => 0, 'poz' => $v, 'kar' => 7, 'karn' => 3 ) ); } };
$zajtra = function () { foreach ( array( 1, 2, 3 ) as $u ) { $d = get_user_meta( $u, 'mytn_mj', true ); if ( is_array( $d ) ) { update_user_meta( $u, 'mytn_mj', array_map( fn() => '20200101', $d ) ); } } };
$predaj = fn( $id, $u ) => $wpdb->query( "DELETE FROM wp_mytn_priemysel WHERE podnik = '$id' AND user_id = $u" );
$SPL  = 'Dnes si ju už splnil, znova pôjde po polnoci.';

// väzby: každá misia v súboroch naozaj je v hre
$vie = array_keys( $zoz( 1 ) ); $V = array_keys( mytn_mj_vazby() );
over( 'každá misia areálu je v zozname misií staníc', array(), array_values( array_diff( $V, $vie, array( 'x' ) ) ) );
over( 'každý areál má misie na svojej karte', array(), array_values( array_diff( array_unique( array_merge( ...array_map( fn( $q ) => array_map( fn( $x ) => $x['druh'] . ':' . $x['id'], $q ), array_values( mytn_mj_vazby() ) ) ) ), array_keys( mytn_mj_karty() ) ) ) );
// kto areál nemá
$z = $zoz( 1 )['hpil1'];
over( 'bez píly: zamknutá, označená ako cudzia, s cenou', array( false, 1, 'priemysel', 'lhradok' ), array( $z['ok'], $z['cudz'] ?? 0, $z['kup'][0], $z['kup'][1] ) );
over( 'bez areálu nie je v ponuke hlavných misií ani jedna', array(), array_values( array_intersect( $V, $hl( 1 ) ) ) );
over( 'bez areálu ju server neprijme', true, str_contains( $ch( $zac( 1, 'hpil1' ) ), 'Misiu odomkne kúpa' ) );
$vidi = fn( $u ) => array_filter( $zoz( $u ), fn( $m ) => $m['hl'] && in_array( $m['druh'], array( 'pribeh', 'posun' ), true ) && ( $m['ok'] || ! ( isset( $m['kup'] ) || isset( $m['cudz'] ) || isset( $m['nema'] ) ) ) ); // to isté čo misieHraca() v src/misie-stanic.js
over( 'kto nič nevlastní, vidí len misie, ktoré sa nekupujú', array( 'drezina', 'hdrez1', 'hdrez2', 'hdrez3', 'kufor', 'para' ), ( function ( $L ) { sort( $L ); return $L; } )( array_keys( $vidi( 1 ) ) ) );
// majiteľ
podnik( 'lhradok', 1 );
over( 'majiteľ má svoje misie a žiadne iné', array( 'hpil1', 'hpil2' ), array_values( array_intersect( $V, $hl( 1 ) ) ) );
over( 'druhý hráč nie', array(), array_values( array_intersect( $V, $hl( 2 ) ) ) );
$a = $zac( 1, 'hpil1' ); over( 'majiteľ ju začne', '', $ch( $a ) );
mytn_misia_akcia( 1, array( 'akcia' => 'zrusit', 'id' => $a['id'] ) ); $a = $zac( 1, 'hpil1' ); over( 'opustená jazda sa neráta', '', $ch( $a ) );
$predaj( 'lhradok', 1 ); $r = $kon( 1, 'hpil1', $a['id'] ); over( 'predaj počas jazdy ju nepreruší', array( '', true ), array( $ch( $r ), ! is_wp_error( $r ) && $r['peniaze'] > 0 ) );
over( 'cieľ vráti novú ponuku', true, isset( $r['misieStanic'], $r['hlavne'] ) );
podnik( 'lhradok', 1 ); over( 'v ten istý deň znova nie, ani po novej kúpe', $SPL, $ch( $zac( 1, 'hpil1' ) ) );
$z = $zoz( 1 ); over( 'v zozname vidno prečo, druhá misia ide', array( false, $SPL, false, true, 1, 1, false ), array( $z['hpil1']['ok'], $z['hpil1']['pod'], isset( $z['hpil1']['cudz'] ), $z['hpil2']['ok'], $z['hpil1']['dnes'] ?? 0, $z['hpil1']['hot'], isset( $z['hpil2']['dnes'] ) ) );
over( 'z ponuky hlavných misií dnes zmizla', false, in_array( 'hpil1', $hl( 1 ), true ) );
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_usermeta (umeta_id INTEGER PRIMARY KEY, user_id INT, meta_key TEXT, meta_value TEXT)' ); $wpdb->insert( 'wp_usermeta', array( 'user_id' => 1, 'meta_key' => 'mytn_mj', 'meta_value' => serialize( get_user_meta( 1, 'mytn_mj', true ) ) ) );
over( 'počet pre správcu', 1, mytn_mj_dnes_pocty()['hpil1'] ?? 0 );
$zajtra(); $z = $zoz( 1 )['hpil1']; over( 'ďalší deň je hraná, ale voľná', array( true, 1, false ), array( $z['ok'], $z['hot'], isset( $z['dnes'] ) ) ); $a = $zac( 1, 'hpil1' ); over( 'ďalší deň ide znova', '', $ch( $a ) ); mytn_misia_akcia( 1, array( 'akcia' => 'zrusit', 'id' => $a['id'] ) );
// dvojica: vedie hráč 2, pozval ho majiteľ 1
$dvaja( 2, 1 ); over( 'pozvaný ju má v ponuke', true, in_array( 'hpil1', $hl( 2 ), true ) );
$a = $zac( 2, 'hpil1' ); over( 'pozvaný ju začne na areál toho, kto pozval', '', $ch( $a ) );
$r = is_wp_error( $a ) ? $a : $kon( 2, 'hpil1', $a['id'] ); over( 'aj dokončí', '', $ch( $r ) );
over( 'pokus sa ráta majiteľovi, pozvanému nie', array( true, false ), array( mytn_mj_dnes( 1, 'hpil1' ), mytn_mj_dnes( 2, 'hpil1' ) ) );
$dvaja( 2, 1 ); // po dokončení je pomocník, ktorý nesedí vo vlaku, voľný; pozval ho znova
over( 'na ten istý areál dnes už nie', true, str_contains( $ch( $zac( 2, 'hpil1' ) ), 'ktorý ťa pozval' ) );
mytn_spol_koniec( 2, $ms() ); podnik( 'lhradok', 2 ); $a = $zac( 2, 'hpil1' ); over( 'na svoj vlastný areál ide aj v ten deň', '', $ch( $a ) ); mytn_misia_akcia( 2, array( 'akcia' => 'zrusit', 'id' => $a['id'] ?? 0 ) );
// depá pri Trenčíne: stačí jedno z troch
foreach ( array( 'trencin-dolne', 'trencin-lesne', 'trencin-horne' ) as $d ) { $wpdb->query( 'DELETE FROM ' . mytn_rdp_tab() ); podnik( $d, 3 ); over( "depo $d odomkne všetky štyri", true, ! array_filter( array( 'hkub1', 'hkub2', 'hkub3', 'hkub4' ), fn( $m ) => '' !== mytn_mj_preco( 3, $m ) ) ); }
over( 'bez depa nič', true, '' !== mytn_mj_preco( 1, 'hkub1' ) );
// posun v areáli
over( 'posun bez areálu nejde', true, str_contains( $ch( mytn_pd_rest( 3, array( 'akcia' => 'pdsam', 'st' => 'Košice: Hornád' ), $ms() ) ), 'Misiu odomkne kúpa' ) );
// kúpa a karta
foreach ( array( 'priemysel' => 'mytn_prm_rest', 'rdepa' => 'mytn_rdp_rest' ) as $f => $q ) { echo function_exists( $q ) ? '' : "     $q sa volá inak\n"; }
$k = mytn_mj_karty()['priemysel:lhradok']; over( 'karta píly ukáže tri misie s odmenou', array( 3, true ), array( count( $k ), $k[0]['eur'][1] > 0 ) );
over( 'ponuka po kúpe', array( 'hlavne', 'misieStanic' ), array_keys( mytn_mj_ponuka( 1 ) ) );
over( 'ostatné misie sa nedotkli', '', mytn_mj_preco( 3, 'hslov1' ) );
echo $zle ? "CHYBY: $zle\n" : "bez chýb\n";
exit( $zle ? 1 : 0 );
