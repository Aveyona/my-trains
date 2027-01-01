<?php
// My Planes: kúpa a predaj všetkých letísk, zoznam pre mapu, obchod, bohatstvo a správca. php tools/skusky/planes-letiska.php
function mytn_planes_smie() { return $GLOBALS['SMIE'] ?? true; }
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$F = array();
function add_filter( $k, $f ) { $p = $GLOBALS['F'][ $k ] ?? null; $GLOBALS['F'][ $k ] = $p ? fn( $v, ...$a ) => $f( $p( $v, ...$a ), ...$a ) : $f; }
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vlastnictvo.php';
require_once MYTN_DIR . 'includes/planes-letiska.php';
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_let_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$L  = fn( $r, $id ) => array_column( $r['planes'], null, 'id' )[ $id ];
foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 2000000 WHERE user_id = $u" ); }
$D = json_decode( file_get_contents( MYTN_DIR . 'data/letiska-planes.json' ), true ); $C = array_column( $D, 'cena' );
over( 'zoznam: 118 letísk, ceny 60 000 až 1 000 000 €', array( 118, 60000, 1000000 ), array( count( mytn_let_vsetky() ), min( $C ), max( $C ) ) );
over( 'kľúče sa zmestia do tabuľky', true, max( array_map( 'strlen', array_keys( $D ) ) ) <= 20 );
$A = array_column( json_decode( file_get_contents( MYTN_DIR . 'assets/letiska.json' ), true )['L'], 'id' );
over( 'každé letisko na kúpu je aj v krajine', array(), array_values( array_diff( array_keys( mytn_let_vsetky() ), $A ) ) );
$r = $P( array( 'akcia' => 'planes' ) ); $c = $L( $r, 'lzni' )['cena'];
over( 'stav: Nitra nie je moja, Košice majú cenu z nastavení', array( false, 1600000, 118 ), array( $L( $r, 'lzni' )['ja'], $L( $r, 'kosice' )['cena'], count( $r['planes'] ) ) );
$k = array( 'akcia' => 'kup', 'letisko' => 'lzni', 'cena' => $c );
over( 'iná cena nie', true, str_contains( $P( array( 'cena' => 1 ) + $k ), 'Potvrď' ) );
$SMIE = false; over( 'kto do My Planes nesmie, nekúpi', 'Toto letisko zatiaľ nie je v ponuke.', $P( $k ) ); $SMIE = true;
$r = $P( $k ); over( 'kúpa Nitry', array( true, 2000000 - $c, (int) floor( $c * .8 ) ), array( $L( $r, 'lzni' )['ja'], $ma(), $L( $r, 'lzni' )['vykup'] ) );
over( 'druhýkrát nie, druhý hráč áno', array( 'Toto letisko je už tvoje.', 2 ), array( $P( $k ), $L( $P( $k, 2 ), 'lzni' )['v'] ) );
$wpdb->query( 'UPDATE wp_mytn_letiska SET cas = cas - 3 * 86400' ); $e = $ma(); mytn_let_vyplat( time() ); over( 'nezarába a nič nestojí', $e, $ma() );
over( 'My Trains: kúpené letisko má kartu', array( 'Letisko Nitra', (int) floor( $c * .8 ) ), ( fn( $q ) => array( $q['n'], $q['vykup'] ) )( $P( array( 'akcia' => 'stav' ) )['mp'][0] ) );
over( 'My Trains: zoznam štyroch letísk sa nezmenil', 4, count( $P( array( 'akcia' => 'stav' ) )['p'] ) );
over( 'Moje impérium, karta hráča', array( 'Letisko Nitra', 'Letisko Nitra' ), array( $nz = current( array_filter( mytn_biznis( 1 )['maj'], fn( $q ) => 'letisko' === $q['k'] ) )['n'] ?? json_encode( mytn_biznis( 1 )['maj'], 256 ), mytn_karta_majetok( 1 )['letiska'][0][0] ) );
$O = $F['mytn_obchod_druhy']( array() )['letisko'];
over( 'obchod', array( 'Letisko Nitra', $c, 'Kupujúci už toto letisko má.' ), array( $O['majetok']( 1, time() )[0]['n'], $O['majetok']( 1, time() )[0]['hodnota'], $O['miesto']( 'lzni', 1, 2 ) ) );
$P( array( 'akcia' => 'predaj', 'letisko' => 'lzni', 'cena' => (int) floor( $c * .8 ) ) ); over( 'predaj za 80 %', 2000000 - $c + (int) floor( $c * .8 ), $ma() );
over( 'správca vráti celú sumu', array( array( true, $c ), 2000000 ), array( mytn_let_admin_odober( 'lzni', 2, true ), $ma( 2 ) ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
