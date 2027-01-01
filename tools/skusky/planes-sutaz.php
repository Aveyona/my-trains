<?php
// Súťaž o dolet z Veľkého Choča (includes/planes-sutaz.php) na napodobnenej databáze: prihláška, kategórie, dolet meraný serverom, neplatné lety, rebríček. php tools/skusky/planes-sutaz.php (treba pdo_sqlite)
require __DIR__ . '/server-zaklad.php'; require_once MYTN_DIR . 'includes/planes-sutaz.php'; require_once MYTN_DIR . 'includes/planes-lety.php';
mypl_lety_install(); update_option( 'mypl_lety_db', 1 ); mypl_sutaz_install(); update_option( 'mypl_sutaz_db', 1 ); $zle = 0; $V = array( MYPL_SUTAZE['velky']['lo'], MYPL_SUTAZE['velky']['la'] ); $C = array( 19.5, 49.08 ); // cieľ asi 14 km od vrcholu
function je( $co, $je, $ma ) { global $zle; $ok = $je === $ma; $zle += $ok ? 0 : 1; echo $ok ? 'ok   ' : 'ZLE  ', $co, $ok ? '' : ': ' . json_encode( $je, 256 ) . ' namiesto ' . json_encode( $ma, 256 ), "\n"; }
$q = fn( $b ) => mypl_lety_rest( new WP_REST_Request( $b ) ); $s = fn( $b ) => mypl_sutaz_rest( new WP_REST_Request( $b ) );
/** let z miesta $od, ktorý trval $bolo sekúnd a skončil v $kam; $u prepíše údaje konca, $sut je počasie, ktoré hlási hra */
$let = function ( $bolo, $kam, $sut = 'velky:zive', $u = array(), $od = null, $stroj = 'zaves' ) use ( $q, $V ) {
	$od = $od ?? $V; $r = $q( array( 'akcia' => 'start', 'stroj' => $stroj, 'lo' => $od[0], 'la' => $od[1], 'nm' => 1611 ) + ( $sut ? array( 'sut' => $sut ) : array() ) ); if ( is_wp_error( $r ) ) { return $r; }
	$uid = get_current_user_id(); $d = json_decode( get_user_meta( $uid, 'mypl_let', true ), true ); $d['k'] -= $bolo * 1000; update_user_meta( $uid, 'mypl_let', json_encode( $d ) );
	return $q( $u + array( 'akcia' => 'koniec', 'k' => $d['k'], 'lo' => $kam[0], 'la' => $kam[1], 's' => $bolo, 'm' => 20000, 'nm' => 2000, 'pristal' => 1 ) + ( $sut ? array( 'sut' => $sut ) : array() ) );
};
$D = (int) round( mypl_sutaz_vzd( $C, $V ) );
je( 'nezaplatené vyvezenie let nezapíše', is_wp_error( $let( 1800, $C ) ), true ); update_user_meta( 1, 'mytn_choc_vyvoz', time() ); update_user_meta( 1, 'mytn_vyvoz_miesto', 'velky' );
$r = $let( 1800, $C ); je( 'bez prihlášky sa let do súťaže neráta', isset( $r['sutaz'] ), false ); je( 'a let sa zapísal', $r['let']['s'] ?? $r, 1800 );
je( 'neznáma súťaž', is_wp_error( $s( array( 'akcia' => 'prihlas', 'sut' => 'tatry', 'kat' => 'zive' ) ) ), true ); je( 'neznáma kategória', is_wp_error( $s( array( 'akcia' => 'prihlas', 'sut' => 'velky', 'kat' => 'zima' ) ) ), true );
$r = $s( array( 'akcia' => 'prihlas', 'sut' => 'velky', 'kat' => 'zive' ) ); je( 'prihláška', $r['reg'], 'velky:zive' );
$r = $let( 1800, $C ); je( 'súťažný let platí, dolet zmeral server', array( $r['sutaz']['plati'], $r['sutaz']['m'], $r['sutaz']['rekord'], $r['sutaz']['reg'] ), array( 1, $D, 1, '' ) );
je( 'rebríček', array( $r['sutaz']['reb']['velky']['zive'][0]['m'], $r['sutaz']['reb']['velky']['zive'][0]['ja'], $r['sutaz']['reb']['velky']['leto'] ), array( $D, true, array() ) );
$r = $let( 1800, $C ); je( 'prihláška platí len na jeden let', isset( $r['sutaz'] ), false );
$s( array( 'akcia' => 'prihlas', 'sut' => 'velky', 'kat' => 'leto' ) ); $r = $let( 1800, $C, 'velky:zive' ); je( 'iné počasie než v prihláške sa neráta', isset( $r['sutaz'] ), false ); je( 'a prihláška ostáva', mypl_sutaz_prihlaska( 1 ), 'velky:leto' );
$r = $let( 1800, $C, 'velky:leto', array( 'pristal' => 0 ) ); je( 'bez riadneho pristátia neplatí', array( $r['sutaz']['plati'], $r['sutaz']['kat'], count( $r['sutaz']['reb']['velky']['leto'] ) ), array( 0, 'leto', 0 ) );
$s( array( 'akcia' => 'prihlas', 'sut' => 'velky', 'kat' => 'leto' ) ); $r = $let( 1800, $C, 'velky:leto', array( 'naraz' => 'strom' ) ); je( 'náraz neplatí', $r['sutaz']['plati'], 0 );
$s( array( 'akcia' => 'prihlas', 'sut' => 'velky', 'kat' => 'leto' ) ); $r = $let( 400, $C, 'velky:leto' ); je( 'priveľmi rýchly dolet neplatí', array( $r['sutaz']['plati'], $r['sutaz']['dovod'] ), array( 0, 'Dolet nesedí s časom letu.' ) );
$s( array( 'akcia' => 'prihlas', 'sut' => 'velky', 'kat' => 'leto' ) ); $r = $let( 600, array( $V[0] + 0.001, $V[1] ), 'velky:leto' ); je( 'pristátie pri vrchole neplatí', $r['sutaz']['plati'], 0 );
$s( array( 'akcia' => 'prihlas', 'sut' => 'velky', 'kat' => 'leto' ) ); $r = $let( 1800, $C, 'velky:leto', array(), array( 19.32953, 49.11789 ) ); je( 'štart z Predného Choča sa neráta', isset( $r['sutaz'] ), false );
$r = $let( 1800, $C, 'velky:leto', array(), null, 'motor' ); je( 'motorové rogalo sa neráta', isset( $r['sutaz'] ), false );
$r = $let( 1800, $C, 'velky:leto', array( 'sut' => 'velky:zive' ) ); je( 'zmena počasia počas letu neplatí', array( $r['sutaz']['plati'], $r['sutaz']['dovod'] ), array( 0, 'Počas letu sa zmenilo zvolené počasie.' ) );
$s( array( 'akcia' => 'prihlas', 'sut' => 'velky', 'kat' => 'leto' ) ); $r = $let( 1800, array( 19.45, 49.1 ), 'velky:leto' ); $m1 = $r['sutaz']['m']; je( 'kratší platný let v kategórii leto', array( $r['sutaz']['plati'], $r['sutaz']['rekord'] ), array( 1, 1 ) );
$s( array( 'akcia' => 'prihlas', 'sut' => 'velky', 'kat' => 'leto' ) ); $r = $let( 1800, array( 19.4, 49.12 ), 'velky:leto' ); je( 'horší pokus rekord neprepíše', array( $r['sutaz']['rekord'], $r['sutaz']['reb']['velky']['leto'][0]['m'], $r['sutaz']['reb']['velky']['leto'][0]['n'] ), array( 0, $m1, 2 ) );
$p = json_decode( get_user_meta( 1, 'mypl_sutaz', true ), true ); $s( array( 'akcia' => 'prihlas', 'sut' => 'velky', 'kat' => 'zive' ) ); $p = json_decode( get_user_meta( 1, 'mypl_sutaz', true ), true ); $p['k'] -= MYPL_SU_PLATI + 5; update_user_meta( 1, 'mypl_sutaz', json_encode( $p ) ); je( 'stará prihláška vyprší', mypl_sutaz_prihlaska( 1 ), '' );
$s( array( 'akcia' => 'prihlas', 'sut' => 'velky', 'kat' => 'zive' ) ); je( 'odhlásenie', $s( array( 'akcia' => 'odhlas' ) )['reg'], '' );
if ( ! function_exists( 'wp_make_link_relative' ) ) { function wp_make_link_relative( $u ) { return $u; } } if ( ! function_exists( 'rest_url' ) ) { function rest_url( $u ) { return '/wp-json/' . $u; } }
$h = mypl_lety_cfg( array( 'x' => 1 ) ); je( 'údaje pre hru', array( isset( $h['sutaz']['url'] ), $h['sutaz']['zoznam']['velky']['kat'], $h['sutaz']['reb']['velky']['zive'][0]['por'] ), array( true, MYPL_SUTAZE['velky']['kat'], 1 ) );
mypl_sutaz_zmaz( 1 ); je( 'zrušený účet nemá súťažné lety', (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mypl_sutaz' ), 0 );
echo $zle ? "\nZLE: $zle\n" : "\nVšetko sedí.\n"; exit( $zle ? 1 : 0 );
