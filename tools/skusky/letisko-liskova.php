<?php
// Letisko Lisková na serveri: kúpa, denná dotácia raz za deň, zatvorenie bez dlhu, znovuotvorenie, tri misie s rogalom (poloha, čas, odpoveď, odmena raz denne), rogalo nie je auto. php tools/skusky/letisko-liskova.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
if ( ! function_exists( 'wp_rand' ) ) { function wp_rand( $a, $b ) { return mt_rand( $a, $b ); } }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_let_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$L  = fn( $r ) => array_column( $r['p'], null, 'id' )['liskova'];
$daj = fn( $e, $u = 1 ) => $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = $e WHERE user_id = $u" );
foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $daj( 1000000, $u ); }
$t = time(); $D = 86400;
over( 'bez kúpy misie nie', true, str_contains( $P( array( 'akcia' => 'rzac', 'm' => 'scp' ) ), 'odomkne kúpa' ) );
$k = array( 'akcia' => 'kup', 'letisko' => 'liskova', 'cena' => 400000 ); $r = $P( $k );
over( 'kúpa: cena, dotácia, nulový zisk, tri misie, predaj 80 %', array( true, 600000, 2500, 0, 3, 320000, false ), array( $L( $r )['ja'], $ma(), $L( $r )['dot'], $L( $r )['bezny'], count( $L( $r )['mis'] ), $L( $r )['vykup'], $L( $r )['zatv'] ) );
mytn_lis_dotacie( $t ); over( 'v deň kúpy sa neplatí', 600000, $ma() );
$P( $k, 2 ); over( 'kúpi ho aj druhý hráč', 600000, $ma( 2 ) );
foreach ( range( 1, 5 ) as $i ) { mytn_lis_dotacie( $t + $D ); } over( 'ďalší deň raz 2 500 € každému', array( 597500, 597500 ), array( $ma( 1 ), $ma( 2 ) ) );
mytn_lis_dotacie( $t + 4 * $D ); over( 'vynechané dni sa nedoplácajú, zárobok je mínus', array( 595000, -5000, 2 ), array( $ma(), (int) mytn_lis_moje( 1 )->zar, (int) mytn_lis_moje( 1 )->dni ) );
over( 'v prehľade financií je dotácia výdavok, nie kúpa', 'dotacia', mytn_biz_druh( 'letisko', -2500, mytn_lis_raz( 1, $t ) ) );
$b = mytn_biznis( 1 ); over( 'Môj biznis nespadne na strate', array( 'letisko', -5000, null ), array( $b['maj'][0]['k'], $b['maj'][0]['zar'], $b['maj'][0]['vrati'] ) );
$n = (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_letiska_dni WHERE letisko = 'liskova'" ); mytn_let_dopln( $t + 2 * $D ); mytn_let_vyplat( $t + 2 * $D ); over( 'letisko nikdy nezarobí z letov', array( 0, 595000 ), array( $n, $ma() ) );
// zatvorenie bez dlhu
$daj( 2499 ); mytn_lis_dotacie( $t + 5 * $D ); over( 'bez peňazí sa zatvorí, účet ostane', array( 2499, true, false ), array( $ma(), mytn_lis_zatvorene( mytn_lis_moje( 1 ) ), mytn_lis_zatvorene( mytn_lis_moje( 2 ) ) ) );
$daj( 9000 ); mytn_lis_dotacie( $t + 6 * $D ); over( 'zatvorené nestojí nič', 9000, $ma() );
over( 'zatvorené: misie nie', true, str_contains( $P( array( 'akcia' => 'rzac', 'm' => 'scp' ) ), 'zatvorené' ) );
$daj( 100 ); over( 'otvoriť bez peňazí nejde', 'Na dnešnú dotáciu nemáš dosť peňazí.', $P( array( 'akcia' => 'rotvor' ) ) );
$daj( 9000 ); $r = $P( array( 'akcia' => 'rotvor' ) ); over( 'otvorí sa zaplatením dňa', array( false, 6500 ), array( $L( $r )['zatv'], $ma() ) );
$P( array( 'akcia' => 'rotvor' ) ); over( 'druhé otvorenie nič nestojí', 6500, $ma() );
// misie
$kde = function ( $x, $y, $z = 1, $v = 24, $u = 1 ) { mytn_auto_zapis( $u, array( 'x' => $x, 'y' => $y, 'v' => $v, 't' => 'rogalo', 'h' => 620, 'z' => $z ), (int) round( microtime( true ) * 1000 ) ); };
$posun = function ( $min ) { $j = mytn_lej_meta( 1, 'mytn_rogalo' ); $j['od'] -= $min * 60000; $j['cas'] -= $min * 60000; mytn_lej_uloz( 1, 'mytn_rogalo', $j ); };
$K = fn( $i, $o = -1 ) => $P( array( 'akcia' => 'rkrok', 'i' => $i, 'odp' => $o ) );
$r = $P( array( 'akcia' => 'rzac', 'm' => 'scp' ) ); $x = $r['vec']['vagony']; $ok = array_search( $x . ( $x < 5 ? ' vagóny' : ' vagónov' ), $r['kroky'][1]['o'], true );
over( 'misia SCP: tri kroky, správna odpoveď je medzi štyrmi', array( 3, true, 4 ), array( count( $r['kroky'] ), false !== $ok, count( $r['kroky'][1]['o'] ) ) );
$kde( 19.3618, 49.0811 ); over( 'ďaleko od papierne nie', true, str_contains( $K( 0 ), 'nevidí' ) );
$kde( 19.327, 49.081 ); over( 'príliš rýchlo nie', true, str_contains( $K( 0 ), 'rýchlo' ) ); $posun( 3 );
over( 'nad papierňou áno, opakovaná správa nevadí', array( array( 'i' => 1 ), array( 'i' => 1 ) ), array( $K( 0 ), $K( 0 ) ) );
over( 'zlý počet', true, isset( $K( 1, ( $ok + 1 ) % 4 )['nie'] ) ); over( 'správny počet', array( 'i' => 2 ), $K( 1, $ok ) ); $posun( 3 );
$kde( 19.3618, 49.0811 ); over( 'vo vzduchu sa neskončí', 'Najprv pristaň a zastav.', $K( 2 ) ); $kde( 19.3618, 49.0811, 0, 0 ); $e = $ma(); $r = $K( 2 ); over( 'odmena 600 €', array( 1, 600, $e + 600 ), array( $r['hotovo'], $r['eur'], $ma() ) );
over( 'dnes druhýkrát nie', true, str_contains( $P( array( 'akcia' => 'rzac', 'm' => 'scp' ) ), 'dnes už splnil' ) );
$r = $P( array( 'akcia' => 'rzac', 'm' => 'strom' ) ); $s = $r['vec']['strom']; $kde( $s[0], $s[1] ); $posun( 6 ); $K( 0 ); over( 'strom: zlý úsek', true, isset( $K( 1, 2 )['nie'] ) ); over( 'strom: správny úsek', array( 'i' => 2 ), $K( 1, $s[3] ) ); $posun( 6 ); $kde( 19.3618, 49.0811, 0, 0 ); over( 'strom 700 €', 700, $K( 2 )['eur'] );
$P( array( 'akcia' => 'rzac', 'm' => 'suciast' ) ); $posun( 11 ); $kde( 19.4166, 49.1008, 0, 0 ); $r = $K( 0 ); over( 'súčiastka neskoro: 70 %', array( 630, 1 ), array( $r['eur'], $r['mes'] ) );
over( 'odmeny za deň sú menej než dotácia', true, array_sum( array_column( MYTN_LIS_MISIE, 'eur' ) ) < 2500 );
// rogalo nie je auto a ostatní ho vidia
$now = (int) round( microtime( true ) * 1000 ); over( 'rogalo nie je auto, ale hráč je online', array( null, 620, true ), array( mytn_auto_poloha( 1, $now ), mytn_rogalo_poloha( 1, $now )['h'], mytn_je_online( 1, $now ) ) );
$r = $P( array( 'akcia' => 'predaj', 'letisko' => 'liskova', 'cena' => 320000 ) ); $kde( 19.36, 49.08 ); over( 'bez letiska server rogalo nezapíše', null, mytn_rogalo_poloha( 1, (int) round( microtime( true ) * 1000 ) ) ); over( 'predaj a koniec dotácie', array( false, null ), array( $L( $r )['ja'], mytn_lis_moje( 1 ) ) ); $e = $ma(); mytn_lis_dotacie( $t + 9 * $D ); over( 'po predaji sa neplatí', $e, $ma() );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
