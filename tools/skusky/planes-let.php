<?php
// My Planes na serveri: kto smie mať rogalo vo vzduchu a poplatok za vyvezenie na Predný Choč (raz za štart, majiteľ zadarmo). php tools/skusky/planes-let.php
$GLOBALS['SMIE'] = true;
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
if ( ! function_exists( 'wp_rand' ) ) { function wp_rand( $a, $b ) { return mt_rand( $a, $b ); } }
if ( ! function_exists( 'mytn_planes_smie' ) ) { function mytn_planes_smie() { return $GLOBALS['SMIE']; } }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$P   = function ( $b ) { $r = mytn_let_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma  = fn() => (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 1' );
$daj = fn( $e ) => $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = $e WHERE user_id = 1" );
$wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES (1, '{}')" ); $daj( 1000 );
$vid = function ( $x, $y, $v = array() ) { $n = (int) round( microtime( true ) * 1000 ); mytn_auto_zapis( 1, $v + array( 'x' => $x, 'y' => $y, 'v' => 20, 't' => 'rogalo', 'h' => 620, 'z' => 1, 'pl' => 1 ), $n ); return null !== mytn_rogalo_poloha( 1, $n ); };
over( 'bez letiska v My Planes: Lisková, Košice, Poprad áno, inde nie', array( true, true, true, false ), array( $vid( 19.36, 49.08 ), $vid( 21.24, 48.66 ), $vid( 20.24, 49.07 ), $vid( 17.1, 48.15 ) ) );
over( 'bez letiska v My Trains nie', false, $vid( 19.36, 49.08, array( 'pl' => 0 ) ) );
$GLOBALS['SMIE'] = false; over( 'kto do My Planes nesmie, neletí ani neplatí', array( false, true ), array( $vid( 19.36, 49.08 ), is_string( $P( array( 'akcia' => 'vyvoz', 'k' => 'abcdef12', 'lo' => 19.3296, 'la' => 49.1179 ) ) ) ) ); $GLOBALS['SMIE'] = true;
over( 'z Choča bez zaplatenia: na zemi áno, vo vzduchu nie', array( true, false ), array( $vid( 19.3, 49.14, array( 'b' => 1, 'z' => 0 ) ), $vid( 19.3, 49.14, array( 'b' => 1 ) ) ) );
over( 'zlý kľúč', array( true, 1000 ), array( is_string( $P( array( 'akcia' => 'vyvoz', 'k' => "x' OR" ) ) ), $ma() ) );
$r = $P( array( 'akcia' => 'vyvoz', 'k' => 'abcdef12', 'lo' => 19.3296, 'la' => 49.1179 ) ); over( 'vyvezenie strhne poplatok', array( MYTN_CHOC_POPLATOK, 1000 - MYTN_CHOC_POPLATOK, true ), array( $r['eur'], $ma(), $vid( 19.3, 49.14, array( 'b' => 1 ) ) ) );
$P( array( 'akcia' => 'vyvoz', 'k' => 'abcdef12', 'lo' => 19.3296, 'la' => 49.1179 ) ); over( 'zopakovaná správa nič nestrhne', 1000 - MYTN_CHOC_POPLATOK, $ma() );
$P( array( 'akcia' => 'vyvoz', 'k' => 'abcdef13', 'lo' => 19.3296, 'la' => 49.1179 ) ); over( 'ďalší štart sa platí znova', 1000 - 2 * MYTN_CHOC_POPLATOK, $ma() );
$daj( MYTN_CHOC_POPLATOK - 1 ); over( 'bez peňazí nič nestrhne', array( 'Na štart nemáš dosť peňazí.', MYTN_CHOC_POPLATOK - 1 ), array( $P( array( 'akcia' => 'vyvoz', 'k' => 'abcdef14', 'lo' => 19.3296, 'la' => 49.1179 ) ), $ma() ) );
$daj( 1000 ); $r = $P( array( 'akcia' => 'vyvoz', 'k' => 'vlek0001', 'l' => 'poprad', 'lo' => 20.2411, 'la' => 49.0736 ) ); over( 'aerovlek z Popradu', array( MYTN_VLEK_POPLATOK, 1000 - MYTN_VLEK_POPLATOK, true ), array( $r['eur'], $ma(), $vid( 20.24, 49.07, array( 'b' => 1 ) ) ) );
$daj( 400000 ); $P( array( 'akcia' => 'kup', 'letisko' => 'liskova', 'cena' => 400000 ) ); $r = $P( array( 'akcia' => 'vyvoz', 'k' => 'abcdef15', 'lo' => 19.3296, 'la' => 49.1179 ) ); over( 'majiteľ letiska Lisková neplatí', array( 0, 0, true ), array( $r['eur'], $ma(), $P( array( 'akcia' => 'rogalo' ) )['ma'] ) );
$daj( 1000 ); $r = $P( array( 'akcia' => 'vyvoz', 'k' => 'vlek0002', 'l' => 'liskova', 'lo' => 19.3686, 'la' => 49.0855 ) ); $q = $P( array( 'akcia' => 'vyvoz', 'k' => 'vlek0003', 'l' => 'poprad', 'lo' => 20.2411, 'la' => 49.0736 ) ); over( 'majiteľ Liskovej má vlek zadarmo len v Liskovej', array( 0, MYTN_VLEK_POPLATOK, array( 'liskova' ) ), array( $r['eur'], $q['eur'], $P( array( 'akcia' => 'rogalo' ) )['moje'] ) );
$daj( 1500 ); $a = $P( array( 'akcia' => 'vyvoz', 'k' => 'kopec001', 'm' => 'kopec', 'lo' => 19.322, 'la' => 49.0469 ) ); $b = $P( array( 'akcia' => 'vyvoz', 'k' => 'velky001', 'm' => 'velky', 'lo' => 19.3434, 'la' => 49.1509 ) ); over( 'majiteľ Liskovej má Jakubcovú zadarmo, Veľký Choč platí', array( 0, 1200, 300 ), array( $a['eur'], $b['eur'], $ma() ) );
$daj( 3000 ); $a = $P( array( 'akcia' => 'vyvoz', 'k' => 'podvod01', 'm' => 'choc', 'lo' => 19.3434, 'la' => 49.1509 ) ); $b = $P( array( 'akcia' => 'vyvoz', 'k' => 'podvod02', 'm' => 'velky' ) ); $c = $P( array( 'akcia' => 'vyvoz', 'k' => 'podvod03', 'l' => 'poprad', 'lo' => 19.3686, 'la' => 49.0855 ) ); over( 'cenu určuje poloha: z Veľkého Choča sa platí 1 200 €, aj keď hra pošle Predný; stará hra bez polohy platí prechodne podľa miesta; ďaleko od letiska nič', array( 1200, 1200, true, 600 ), array( $a['eur'] ?? 0, is_array( $b ) ? ( $b['eur'] ?? 0 ) : $b, is_string( $c ), $ma() ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
