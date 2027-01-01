<?php
// Súťaž o dolet z Veľkého Choča (includes/planes-sutaz.php) na napodobnenej databáze: prihláška, kategórie, dolet meraný serverom, neplatné lety, rebríček. php tools/skusky/planes-sutaz.php (treba pdo_sqlite)
require __DIR__ . '/server-zaklad.php'; if ( ! function_exists( 'add_filter' ) ) { function add_filter( $k, $f ) { $GLOBALS['FILTRE'][ $k ][] = $f; } } if ( ! function_exists( 'add_option' ) ) { function add_option( $k, $v ) { global $OPT; if ( isset( $OPT[ $k ] ) ) { return false; } $OPT[ $k ] = $v; return true; } } require_once MYTN_DIR . 'includes/planes-sutaz.php'; require_once MYTN_DIR . 'includes/planes-lety.php';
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
// súťaž na čas z Predného Choča: kategória podľa stroja, výsledok sú sekundy
$PC = array( 19.32953, 49.11789 ); update_user_meta( 1, 'mytn_vyvoz_miesto', 'choc' ); je( 'na čas sa s rogalom do padákov neprihlási', is_wp_error( $s( array( 'akcia' => 'prihlas', 'sut' => 'choc', 'kat' => 'padak' ) ) ), ! function_exists( 'mypl_hangar_data' ) || true );
$s( array( 'akcia' => 'prihlas', 'sut' => 'choc', 'kat' => 'rogalo' ) ); $r = $let( 2400, $C, 'choc:rogalo', array(), $PC ); if ( is_wp_error( $r ) ) { var_dump( $r->m ); } je( 'čas vo vzduchu zmeral server', array( $r['sutaz']['plati'], $r['sutaz']['m'], $r['sutaz']['id'], $r['sutaz']['reb']['choc']['rogalo'][0]['m'] ), array( 1, 2400, 'choc', 2400 ) );
$s( array( 'akcia' => 'prihlas', 'sut' => 'choc', 'kat' => 'rogalo' ) ); $r = $let( 40, $PC, 'choc:rogalo', array(), $PC ); je( 'krátky let na čas neplatí', array( $r['sutaz']['plati'], $r['sutaz']['dovod'] ), array( 0, 'Let bol príliš krátky.' ) ); update_user_meta( 1, 'mytn_vyvoz_miesto', 'velky' );
// prelet na čas: otočný bod overí server, cieľ je Košice, vyhráva nižší čas
$LI = array( 19.3686, 49.0855 ); $PP = array( 20.2411, 49.0736 ); $KE = array( 21.2411, 48.6631 ); $prelet = function ( $bolo, $bod, $kam ) use ( $q, $s, $LI, $PP ) {
	$s( array( 'akcia' => 'prihlas', 'sut' => 'prelet', 'kat' => 'motor' ) ); $q( array( 'akcia' => 'start', 'stroj' => 'motor', 'lo' => $LI[0], 'la' => $LI[1], 'nm' => 500, 'sut' => 'prelet:motor' ) );
	$d = json_decode( get_user_meta( 1, 'mypl_let', true ), true ); $d['k'] -= $bolo * 1000; update_user_meta( 1, 'mypl_let', json_encode( $d ) ); $b = $bod ? $s( array( 'akcia' => 'bod', 'lo' => $PP[0], 'la' => $PP[1] ) ) : null;
	return array( $b, $q( array( 'akcia' => 'koniec', 'k' => $d['k'], 'lo' => $kam[0], 'la' => $kam[1], 's' => $bolo, 'm' => 150000, 'nm' => 1500, 'pristal' => 1, 'sut' => 'prelet:motor' ) ) ); };
list( $b, $r ) = $prelet( 7000, 1, $KE ); je( 'prelet s otočným bodom platí, čas meria server', array( $b['bodov'] ?? $b, $r['sutaz']['plati'], abs( $r['sutaz']['m'] - 7000 ) <= 2 ), array( 1, 1, true ) );
list( $b, $r ) = $prelet( 6000, 1, $KE ); je( 'rýchlejší prelet je rekord a vedie', array( $r['sutaz']['rekord'], abs( $r['sutaz']['reb']['prelet']['motor'][0]['m'] - 6000 ) <= 2 ), array( 1, true ) );
list( $b, $r ) = $prelet( 6500, 1, $KE ); je( 'pomalší rekord nie je', $r['sutaz']['rekord'], 0 );
list( $b, $r ) = $prelet( 7000, 0, $KE ); je( 'bez otočného bodu neplatí', $r['sutaz']['dovod'], 'Nepreletel si všetky otočné body.' );
list( $b, $r ) = $prelet( 7000, 1, $PP ); je( 'pristátie mimo cieľa neplatí', $r['sutaz']['dovod'], 'Nepristál si na cieľovom letisku.' );
list( $b, $r ) = $prelet( 600, 1, $KE ); je( 'otočný bod príliš skoro server nepotvrdí', is_wp_error( $b ), true );
// kolá a poháre: tri lety z minulého mesiaca od troch hráčov, uzavretie kola rozdá ocenenia práve raz
$min = mypl_sutaz_kolo_cas( mypl_sutaz_kolo( -1 ) )[0] + 5000; foreach ( array( 1 => 9000, 2 => 30000, 3 => 12000, 4 => 500 ) as $u => $m ) { $wpdb->insert( mypl_sutaz_tab(), array( 'user_id' => $u, 'sut' => 'velky', 'kat' => 'zive', 'cas' => $min, 'm' => $m, 's' => 3000, 'lo' => 19.5, 'la' => 49 ), array( '%d', '%s', '%s', '%d', '%d', '%d', '%f', '%f' ) ); }
delete_transient( 'mypl_sutaz_reb' ); $pred = count( mypl_sutaz_rebricek( 1 )['velky']['zive'] ); mypl_sutaz_uzavri(); mypl_sutaz_uzavri(); $P = mypl_sutaz_pohare( 2 );
je( 'lety z minulého kola nie sú v terajšom rebríčku', $pred, 1 ); je( 'víťaz má zlatý pohár, raz', array( count( $P ), $P[0]['co'] ?? '', $P[0]['m'] ?? 0, $P[0]['n'] ?? '' ), array( 1, 'Zlatý pohár', 30000, 'Zlatý pohár: Dolet z Veľkého Choča, Živé počasie, ' . mypl_sutaz_kolo_n( mypl_sutaz_kolo( -1 ) ) ) );
je( 'druhý a tretí majú ocenenie, štvrtý nič', array( mypl_sutaz_pohare( 3 )[0]['co'], mypl_sutaz_pohare( 1 )[0]['co'], mypl_sutaz_pohare( 4 ) ), array( 'Strieborné ocenenie', 'Bronzové ocenenie', array() ) );
$st = mypl_sutaz_stav( 2 ); je( 'stav pre hru má kolo, poháre a víťazov', array( $st['kolo']['id'], $st['kolo']['min'], count( $st['pohare'] ), $st['vitazi'][0]['m'] ), array( mypl_sutaz_kolo(), mypl_sutaz_kolo_n( mypl_sutaz_kolo( -1 ) ), 1, 30000 ) );
$f = mypl_sutaz_odznaky( array( 'odzn' => array( 'x' => 'Iný' ) ), 2 ); je( 'pohár je aj medzi odznakmi rušňovodiča', array( count( $f['odzn'] ), isset( $f['odzn']['x'] ) ), array( 2, true ) );
mypl_sutaz_zmaz( 1 ); je( 'zrušený účet nemá súťažné lety', (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mypl_sutaz WHERE user_id = 1' ), 0 );
echo $zle ? "\nZLE: $zle\n" : "\nVšetko sedí.\n"; exit( $zle ? 1 : 0 );
