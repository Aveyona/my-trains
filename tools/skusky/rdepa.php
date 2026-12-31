<?php
// Skutočné rušňové depá na serveri: zoznam, kúpa, viac majiteľov, zámok štartu, predaj, obchod, správca, financie a rebríček. php tools/skusky/rdepa.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$F = array();
function add_filter( $k, $f ) { $p = $GLOBALS['F'][ $k ] ?? null; $GLOBALS['F'][ $k ] = $p ? fn( $v, ...$a ) => $f( $p( $v, ...$a ), ...$a ) : $f; }
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vlastnictvo.php';
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_rdp_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$L  = fn( $r, $id ) => array_column( $r['p'], null, 'id' )[ $id ];
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 5000000 WHERE user_id = $u" ); }
$D = mytn_rdepa(); $st = array_column( mytn_stanice_siet(), 0 ); $H = array_filter( json_decode( file_get_contents( MYTN_DIR . 'assets/depa.json' ), true ), fn( $h ) => ! isset( $h['t'] ) );
over( 'každé depo má stanicu zo siete a krátky kľúč', array(), array_keys( array_filter( $D, fn( $b, $k ) => ! in_array( $b['st'], $st, true ) || strlen( $k ) > 20, ARRAY_FILTER_USE_BOTH ) ) );
over( 'na predaj sú všetky haly z mapy', array( count( $H ), array() ), array( array_sum( array_column( $D, 'hal' ) ), array_values( array_diff( array_map( fn( $h ) => $h['d'] ?? $h['s'], $H ), array_map( fn( $b ) => $b['d'] ?? $b['st'], $D ) ) ) ) );
over( 'bez kúpy: zámok zapnutý, žiadne depo, ani neprihlásený', array( array( 'zamok' => 1, 'moje' => array() ), array( 'zamok' => 1, 'moje' => array() ) ), array( mytn_rdp_cfg( 1 ), mytn_rdp_cfg( 0 ) ) );
$c = $D['strba-oz']['cena']; $k = array( 'akcia' => 'kup', 'rdepo' => 'strba-oz', 'cena' => $c ); $v = (int) floor( $c * 0.8 );
over( 'iná cena a neznáme depo', array( true, 'Toto depo nie je v ponuke.' ), array( str_contains( $P( array( 'cena' => 1 ) + $k ), 'Potvrď' ), $P( array( 'rdepo' => 'x' ) + $k ) ) );
$r = $P( $k ); over( 'kúpa', array( true, 5000000 - $c, $v, array( 'Štrba OŽ' ) ), array( $L( $r, 'strba-oz' )['ja'], $ma(), $L( $r, 'strba-oz' )['vykup'], $r['cfg']['moje'] ) );
over( 'druhýkrát nie', array( 'Toto depo je už tvoje.', 5000000 - $c ), array( $P( $k ), $ma() ) );
$r = $P( $k, 2 ); over( 'to isté kúpi aj druhý hráč', 2, count( $L( $r, 'strba-oz' )['v'] ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100 WHERE user_id = 3' ); over( 'bez peňazí', array( 'Na účte nemáš dosť peňazí.', 100, 2 ), array( $P( $k, 3 ), $ma( 3 ), count( mytn_rdp_prehlad() ) ) );
update_option( 'mytn_rdepa_nast', array( 'zap' => 0, 'zamok' => 0 ) ); over( 'vypnutý predaj a zámok', array( true, 0 ), array( str_contains( $P( array( 'rdepo' => 'nitra' ) + $k ), 'vypnuté' ), mytn_rdp_cfg( 0 )['zamok'] ) ); update_option( 'mytn_rdepa_nast', array() );
$m = array_values( array_filter( mytn_biznis( 1 )['maj'], fn( $x ) => 'rdepo' === $x['k'] ) ); over( 'financie: majetok bez zárobku, výkup', array( 1, $c, 0, $v ), array( count( $m ), $m[0]['plat'], $m[0]['zar'], $m[0]['predaj'] ) );
over( 'kúpa je vo výdavkoch', 'kupa', mytn_biz_druh( 'rdepo', -$c, '' ) );
over( 'rebríček a karta hráča', array( true, array( array( 'Depo Štrba OŽ', 1 ) ) ), array( str_contains( wp_json_encode( mytn_boh_majetok(), JSON_UNESCAPED_UNICODE ), 'Depo Štrba OŽ' ), mytn_karta_majetok( 1 )['rdepa'] ) );
$O = $F['mytn_obchod_druhy']( array() )['rdepo']; over( 'obchod: kupujúci už má, tretí nie', array( 'Kupujúci už toto depo má.', '', true, false ), array( $O['miesto']( 'strba-oz', 1, 2 ), $O['miesto']( 'strba-oz', 1, 3 ), $O['presun']( 'strba-oz', 1, 2, 3, time() ), $O['presun']( 'strba-oz', 1, 2, 3, time() ) ) );
over( 'správca: prevod na majiteľa nejde, na hráča 2 ide, odobratie s náhradou', array( false, true, array( true, $c ), array( false, 0 ) ), array( mytn_rdp_admin_prevod( 'strba-oz', 3, 1 ), mytn_rdp_admin_prevod( 'strba-oz', 3, 2 ), mytn_rdp_admin_odober( 'strba-oz', 2, true ), mytn_rdp_admin_odober( 'strba-oz', 2, true ) ) );
$e = $ma(); $s = array( 'akcia' => 'predaj', 'rdepo' => 'strba-oz', 'cena' => $v );
over( 'predaj: iná suma, cudzie, raz', array( true, 'Toto depo ti nepatrí.', $e + $v, 'Toto depo ti nepatrí.' ), array( str_contains( $P( array( 'cena' => 1 ) + $s ), 'Potvrď' ), $P( $s, 2 ), $P( $s ) ? $ma() : 0, $P( $s ) ) );
