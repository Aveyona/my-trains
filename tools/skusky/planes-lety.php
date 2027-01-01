<?php
// Zápis letov My Planes (includes/planes-lety.php) na napodobnenej databáze: overenie času, vzdialenosti a výšky, skúsenosti, rekordy, odznaky, rebríček, zrušenie účtu. php tools/skusky/planes-lety.php (treba pdo_sqlite)
require __DIR__ . '/server-zaklad.php'; require_once MYTN_DIR . 'includes/planes-lety.php';
mypl_lety_install(); update_option( 'mypl_lety_db', 1 ); $zle = 0; $K = array( 19.32957, 49.117925 ); $L = array( 19.3616, 49.0813 );
function je( $co, $je, $ma ) { global $zle; $ok = $je === $ma; $zle += $ok ? 0 : 1; echo $ok ? 'ok   ' : 'ZLE  ', $co, $ok ? '' : ': ' . json_encode( $je, 256 ) . ' namiesto ' . json_encode( $ma, 256 ), "\n"; }
$q = fn( $b ) => mypl_lety_rest( new WP_REST_Request( $b ) );
/** let: vzlet sa v databáze posunie o $bolo sekúnd dozadu, akoby toľko trval */
$let = function ( $bolo, $u, $od = null, $stroj = 'zaves' ) use ( $q, $K, $L ) {
	$od = $od ?? $K; $r = $q( array( 'akcia' => 'start', 'stroj' => $stroj, 'lo' => $od[0], 'la' => $od[1], 'nm' => 1180 ) ); if ( is_wp_error( $r ) ) { return $r; }
	$uid = get_current_user_id(); $d = json_decode( get_user_meta( $uid, 'mypl_let', true ), true ); $d['k'] -= $bolo * 1000; update_user_meta( $uid, 'mypl_let', json_encode( $d ) );
	return $q( $u + array( 'akcia' => 'koniec', 'k' => $d['k'], 'lo' => $L[0], 'la' => $L[1], 's' => $bolo, 'm' => 5000, 'nm' => 1300, 'pristal' => 1 ) );
};
if ( isset( $argv[1] ) ) { // prehrá lety zo súboru [ [ start, koniec ], … ] a vypíše odpoveď na posledný, používa ho planes-let.mjs CAST=zapis
	foreach ( json_decode( file_get_contents( $argv[1] ), true ) as $d ) { $s = $q( $d[0] ); if ( is_wp_error( $s ) ) { echo json_encode( array( 'zle' => $s->m ) ); exit; } $m = json_decode( get_user_meta( 1, 'mypl_let', true ), true ); $m['k'] -= (int) $d[1]['s'] * 1000; update_user_meta( 1, 'mypl_let', json_encode( $m ) ); $r = $q( array( 'k' => $m['k'] ) + $d[1] ); }
	echo json_encode( is_wp_error( $r ) ? array( 'zle' => $r->m ) : $r ); exit;
}
$p = mypl_lety_pilot( 1 ); je( 'nový pilot', array( $p['uroven'], $p['n'], $p['odznaky'], $p['do'] ), array( 1, 0, array(), 100 ) );
$r = $let( 600, array() ); je( 'riadny let', $r['let'] ?? $r, array( 's' => 600, 'm' => 5000, 'nm' => 1300, 'pristal' => 1, 'xp' => 40 ) ); je( 'prvý odznak', $r['nove'] ?? 0, array( 'prvy' ) );
je( 'štart z Choča spoznal server', $wpdb->get_var( 'SELECT miesto FROM wp_mypl_lety' ), 'choc' ); je( 'ten istý let druhýkrát neprejde', is_wp_error( $q( array( 'akcia' => 'koniec', 'k' => 1, 'lo' => 19.3, 'la' => 49.1 ) ) ), true );
$r = $let( 200, array( 's' => 99999, 'm' => 9e9, 'nm' => 9e9 ) ); je( 'vymyslené čísla server oreže', array( $r['let']['s'] <= 204, $r['let']['m'] <= 204 * 45, $r['let']['nm'] ), array( true, true, 2600 ) );
je( 'skok cez pol Slovenska', is_wp_error( $let( 60, array( 'lo' => 21.24, 'la' => 48.66 ) ) ), true ); je( 'krátky poskok sa nezapíše', $let( 10, array() ), array( 'kratky' => 1 ) );
je( 'záporné a nečíselné', $let( 100, array( 's' => -5, 'm' => 'x' ) ), array( 'kratky' => 1 ) ); je( 'zlá poloha', is_wp_error( $let( 100, array( 'lo' => 5 ) ) ), true ); je( 'neznámy stroj', is_wp_error( $let( 100, array(), null, 'raketa' ) ), true );
$pred = mypl_lety_pilot( 1 ); $r = $let( 3000, array( 'pristal' => 0, 'm' => 90000 ) ); je( 'núdzové pristátie nedá rekord ani pristátie, hodiny áno', array( $r['pilot']['naj_m'], $r['pilot']['p'], $r['pilot']['s'] - $pred['s'] ), array( $pred['naj_m'], 2, 3000 ) ); je( 'úroveň stúpla', array( $r['vyssie'], $r['pilot']['uroven'] ), array( 1, 2 ) ); je( 'hodina vo vzduchu', $r['nove'], array( 'hodina' ) );
foreach ( array( 'liskova', 'kosice', 'poprad' ) as $k ) { $m = MYPL_LT_MIESTA[ $k ]; $r = $let( 60, array( 'lo' => $m[0], 'la' => $m[1], 'm' => 900 ), array( $m[0], $m[1] ), 'motor' ); } je( 'všetky štarty', $r['nove'], array( 'miesta' ) ); $r = $let( 600, array(), array( 19.5, 49.06 ) ); je( 'vzlet z lúky', $wpdb->get_var( 'SELECT miesto FROM wp_mypl_lety ORDER BY id DESC LIMIT 1' ), '' );
je( 'rebríček', array( count( $r['piloti']['celkom'] ), $r['piloti']['celkom'][0]['ja'], $r['piloti']['celkom'][0]['xp'] ), array( 1, true, $r['pilot']['xp'] ) ); for ( $i = 2; $i < 15; $i++ ) { $wpdb->insert( 'wp_mypl_lety', array( 'user_id' => $i, 'stroj' => 'zaves', 'miesto' => '', 'cas' => 5, 's' => 60, 'm' => 1, 'nm' => 1, 'pristal' => 1, 'xp' => 1000 + $i ) ); }
delete_transient( 'mypl_lety_reb' ); $R = mypl_lety_rebricek( 1 ); je( 'desať najlepších a ja', array( count( $R['celkom'] ), end( $R['celkom'] )['por'], count( $R['tyzden'] ) ), array( 11, 14, 1 ) );
// vlastné rogalo sa po zapísanom lete opotrebuje, náraz ho poškodí, motorové rogalo nie
require_once MYTN_DIR . 'includes/planes-hangar.php'; update_user_meta( 1, 'mypl_hangar', json_encode( array( 'n' => 1, 'vyb' => 'r1', 'dym' => '', 'r' => array( 'r1' => array( 'id' => 'alpha', 'cena' => 5000, 'cas' => 1, 'd' => array() ) ) ) ) ); $op = fn() => mypl_hangar_stav( 1 )['moje'][0]['op'];
$r = $let( 600, array() ); je( 'opotrebenie po lete príde aj do hry', $r['hangar']['moje'][0]['op'] ?? $r, array( 50, 70, 60, 40, 650, 334 ) ); $let( 60, array( 'pristal' => 0, 'naraz' => 1, 'm' => 900 ), $L ); je( 'náraz', $op(), array( 955, 2073, 766, 444, 1500, 367 ) );
$let( 10, array( 'naraz' => 1 ) ); $let( 600, array(), null, 'motor' ); je( 'krátky poskok ani motorové rogalo nič nezmenia', $op(), array( 955, 2073, 766, 444, 1500, 367 ) );
// poistka: let z Veľkého Choča len po zaplatenom vyvezení naň (miesto a čas platby ukladá mytn_choc_vyvoz)
$V = array( 19.3434, 49.1509 ); $u = get_current_user_id(); $zap = fn( $r ) => is_wp_error( $r ) ? 'nie' : ( isset( $r['pilot'] ) ? 'ano' : json_encode( $r ) );
delete_user_meta( $u, 'mytn_choc_vyvoz' ); delete_user_meta( $u, 'mytn_vyvoz_miesto' ); je( 'Veľký Choč bez platby sa nezapíše', $zap( $let( 600, array(), $V ) ), 'nie' ); je( 'iné miesto bez platby áno', $zap( $let( 600, array() ) ), 'ano' );
update_user_meta( $u, 'mytn_choc_vyvoz', time() - 500 ); je( 'platba spred verzie s miestom sa uzná', $zap( $let( 600, array(), $V ) ), 'ano' );
update_user_meta( $u, 'mytn_vyvoz_miesto', 'choc' ); je( 'platba za Predný Choč nestačí', $zap( $let( 600, array(), $V ) ), 'nie' );
update_user_meta( $u, 'mytn_vyvoz_miesto', 'velky' ); je( 'zaplatený Veľký Choč sa zapíše', $zap( $let( 600, array(), $V ) ), 'ano' ); update_user_meta( $u, 'mytn_choc_vyvoz', time() ); je( 'aj keď platba prišla až počas letu', $zap( $let( 600, array(), $V ) ), 'ano' );
update_user_meta( $u, 'mytn_choc_vyvoz', time() - 8 * 3600 ); je( 'stará platba nie', $zap( $let( 600, array(), $V ) ), 'nie' );
echo $zle ? "$zle chýb\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
