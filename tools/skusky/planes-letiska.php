<?php
// My Planes: kúpa a predaj všetkých letísk, zoznam pre mapu, obchod, bohatstvo a správca. php tools/skusky/planes-letiska.php
function mytn_planes_smie() { return $GLOBALS['SMIE'] ?? true; }
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$F = array();
function add_filter( $k, $f ) { $p = $GLOBALS['F'][ $k ] ?? null; $GLOBALS['F'][ $k ] = $p ? fn( $v, ...$a ) => $f( $p( $v, ...$a ), ...$a ) : $f; }
require __DIR__ . '/server-zaklad.php';
if ( ! function_exists( 'delete_option' ) ) { function delete_option( $k ) { unset( $GLOBALS['OPT'][ $k ] ); return true; } }
if ( ! function_exists( 'add_option' ) ) { function add_option( $k, $v ) { if ( false !== get_option( $k, false ) ) { return false; } update_option( $k, $v ); return true; } }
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
// staré kúpy celého malého letiska z čias pred akciami: prechod ich raz zmení na 10 akcií a vráti rozdiel
$cn = $D['lzni']['cena']; $wpdb->query( "INSERT INTO wp_mytn_letiska (letisko, user_id, plat, cas) VALUES ('lzni', 2, $cn, 1000)" ); $wpdb->query( "INSERT INTO wp_mytn_letiska (letisko, user_id, plat, cas) VALUES ('kosice', 2, 1600000, 1000)" );
$r = $P( array( 'akcia' => 'planes' ) ); $c = $L( $r, 'lzni' )['akcia']; $n = $L( $r, 'lzni' );
over( 'stav: Nitra nie je moja, akcia je 1 % ceny, Košice majú cenu z nastavení', array( false, (int) round( $cn / 100 ), 0, 10, 90, 8000000, 118 ), array( $n['ja'], $c, $n['ks'], $n['max'], $n['volne'], $L( $r, 'kosice' )['cena'], count( $r['planes'] ) ) );
$pr = get_option( 'mypl_akcie_prechod' ); $st = $wpdb->get_results( "SELECT letisko, ks, plat FROM wp_mytn_letiska WHERE user_id = 2 ORDER BY letisko" );
over( 'prechod: 10 akcií, rozdiel späť, veľké letisko bez zmeny, pôvodný stav je zapísaný', array( 2000000 + $cn - 10 * $c, array( 'kosice', 0, 1600000 ), array( 'lzni', 10, 10 * $c ), 1, $cn, $cn - 10 * $c ), array( $ma( 2 ), array( $st[0]->letisko, (int) $st[0]->ks, (int) $st[0]->plat ), array( $st[1]->letisko, (int) $st[1]->ks, (int) $st[1]->plat ), count( $pr ), $pr[0]['plat'], $pr[0]['vratene'] ) );
delete_option( 'mypl_akcie_db' ); $P( array( 'akcia' => 'planes' ) ); over( 'prechod druhýkrát nič nezmení', array( 2000000 + $cn - 10 * $c, 1 ), array( $ma( 2 ), count( get_option( 'mypl_akcie_prechod' ) ) ) );
$k = array( 'akcia' => 'kup', 'letisko' => 'lzni', 'ks' => 1, 'cena' => $c );
over( 'iná cena nie', true, str_contains( $P( array( 'cena' => 1 ) + $k ), 'Potvrď' ) );
$SMIE = false; over( 'kto do My Planes nesmie, nekúpi', 'Toto letisko zatiaľ nie je v ponuke.', $P( $k ) ); $SMIE = true;
$r = $P( $k ); $n = $L( $r, 'lzni' ); over( 'kúpa jednej akcie Nitry', array( true, 1, 2000000 - $c, (int) floor( $c * .8 ), 89, array( 'start' => 1, 'hangar' => 0, 'pozemok' => 0 ), 2 ), array( $n['ja'], $n['ks'], $ma(), $n['vykup1'], $n['volne'], $n['prava'], $n['v'] ) );
$r = $P( array( 'ks' => 9, 'cena' => 9 * $c ) + $k ); $n = $L( $r, 'lzni' ); over( 'ďalších deväť, práva za 10 akcií', array( 10, 2000000 - 10 * $c, 1, true ), array( $n['ks'], $ma(), $n['prava']['pozemok'], mypl_akcie_ma( 1, 'lzni', 'hangar' ) ) );
over( 'jedenásta nie', true, str_contains( $P( $k ), 'najviac 10' ) );
$wpdb->query( "INSERT INTO wp_mytn_letiska (letisko, user_id, plat, cas, ks) VALUES ('lzni', 3, 1, 1, 80)" ); $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy, peniaze) VALUES (4, '{}', 500000)" );
over( 'letisko má spolu 100 akcií, viac sa nepredá a peniaze sa vrátia', array( true, 500000 ), array( str_contains( $P( $k, 4 ), 'voľných akcií' ), $ma( 4 ) ) );
$wpdb->query( 'UPDATE wp_mytn_letiska SET cas = cas - 3 * 86400' ); $e = $ma(); mytn_let_vyplat( time() ); over( 'nezarába a nič nestojí', $e, $ma() );
over( 'My Trains: zoznam štyroch letísk sa nezmenil', 4, count( $P( array( 'akcia' => 'stav' ) )['p'] ) );
$v = (int) floor( 10 * $c * 3 / 10 * .8 ); $r = $P( array( 'akcia' => 'predaj', 'letisko' => 'lzni', 'ks' => 3, 'cena' => $v ) ); $n = $L( $r, 'lzni' );
over( 'predaj troch akcií za 80 %', array( 7, 2000000 - 10 * $c + $v, 0 ), array( $n['ks'], $ma(), $n['prava']['pozemok'] ) );
$v2 = (int) floor( 7 * $c * .8 ); $r = $P( array( 'akcia' => 'predaj', 'letisko' => 'lzni', 'ks' => 7, 'cena' => $v2 ) ); over( 'predaj zvyšku, riadok zmizne', array( false, 2000000 - 10 * $c + $v + $v2 ), array( $L( $r, 'lzni' )['ja'], $ma() ) );
over( 'bez akcie sa nepredáva', 'Na tomto letisku nemáš žiadnu akciu.', $P( array( 'akcia' => 'predaj', 'letisko' => 'lzni', 'ks' => 1, 'cena' => 1 ) ) );
// poplatky malého letiska: bez akcie platí štart, pristátie a hangár, s 1 akciou len hangár, s 5 nič a má zľavu z opráv
$n = $D['lzni']; $b = array( $n['lo'], $n['la'] ); $let = fn( $k ) => array( 'k' => $k, 'lo' => $n['lo'], 'la' => $n['la'] ); $GLOBALS['UID'] = 1; $e = $ma();
over( 'bez akcie: štart 20, pristátie 20, hangár 10', array( array( 20, 20, 10 ), $e - 50 ), array( array_column( mypl_popl_let( 1, $let( 11 ), $b, 1 ), 1 ), $ma() ) );
over( 'ten istý let druhýkrát neplatí, bez pristátia len štart, inde nič', array( array(), $e - 50, array( 20 ), array() ), array( mypl_popl_let( 1, $let( 11 ), $b, 1 ), $ma(), array_column( mypl_popl_let( 1, $let( 12 ), $b, 0 ), 1 ), mypl_popl_let( 1, array( 'k' => 13, 'lo' => 19.0, 'la' => 48.0 ), array( 19.0, 48.0 ), 1 ) ) );
$P( array( 'akcia' => 'kup', 'letisko' => 'lzni', 'ks' => 1, 'cena' => $c ) ); over( 's 1 akciou len hangár, zľava z opráv nie', array( array( 10 ), 0 ), array( array_column( mypl_popl_let( 1, $let( 14 ), $b, 1 ), 1 ), mypl_akcie_zlava( 4 ) ) );
$wpdb->query( "UPDATE wp_mytn_letiska SET ks = 5 WHERE letisko = 'lzni' AND user_id = 1" ); over( 's 5 akciami nič a opravy o 20 % lacnejšie', array( array(), 20 ), array( mypl_popl_let( 1, $let( 15 ), $b, 1 ), (int) mypl_akcie_zlava( 1 ) ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
