<?php
// Kúpaliská a aquaparky na serveri: kúpa, vstupné podľa mesiaca a dňa, cestujúci z vlakov, denná výplata každému majiteľovi raz, letné kúpalisko, predaj, obchod, správca, financie a rebríček. php tools/skusky/kupaliska.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$F = array();
function add_filter( $k, $f ) { $p = $GLOBALS['F'][ $k ] ?? null; $GLOBALS['F'][ $k ] = $p ? fn( $v, ...$a ) => $f( $p( $v, ...$a ), ...$a ) : $f; }
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vlastnictvo.php';
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_kpa_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$L  = fn( $r, $id ) => array_column( $r['p'], null, 'id' )[ $id ];
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 10000000 WHERE user_id = $u" ); }
$n = mytn_kpa_nast(); $st = array_column( mytn_stanice_siet(), 0 );
over( 'každé kúpalisko má skutočnú stanicu zo siete', array(), array_values( array_filter( MYTN_KUPALISKA, fn( $b ) => ! in_array( $b['st'], $st, true ) ) ) );
over( 'priemer sezóny a týždňa je bežný deň', array( 100, 100 ), array( (int) round( array_sum( MYTN_KPA_SEZONA[0] ) / 12 ), (int) round( ( 5 * $n['tyzden'] + 2 * $n['vikend'] ) / 7 ) ) );
over( 'vstupné: streda v januári, sobota v júli, letné v zime a v lete', array( 11880, 31200, 0, 8800 ), array( mytn_kpa_vstupne( 'besenova', '2027-01-06', $n ), mytn_kpa_vstupne( 'besenova', '2027-07-10', $n ), mytn_kpa_vstupne( 'nzamky', '2027-01-06', $n ), mytn_kpa_vstupne( 'nzamky', '2027-07-07', $n ) ) );
// kúpa
$k = array( 'akcia' => 'kup', 'kupalisko' => 'besenova', 'cena' => 1800000 );
over( 'iná cena a neznáme kúpalisko', array( true, 'Toto kúpalisko nie je v ponuke.' ), array( str_contains( $P( array( 'cena' => 1 ) + $k ), 'Potvrď' ), $P( array( 'kupalisko' => 'x' ) + $k ) ) );
$r = $P( $k ); over( 'kúpa', array( true, 8200000, 1440000 ), array( $L( $r, 'besenova' )['ja'], $ma(), $L( $r, 'besenova' )['vykup'] ) );
over( 'druhýkrát nie', array( 'Toto kúpalisko je už tvoje.', 8200000 ), array( $P( $k ), $ma() ) );
$r = $P( $k, 2 ); over( 'to isté kúpi aj druhý hráč', 2, count( $L( $r, 'besenova' )['v'] ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100 WHERE user_id = 3' ); over( 'bez peňazí', array( 'Na účte nemáš dosť peňazí.', 100, 2 ), array( $P( $k, 3 ), $ma( 3 ), count( mytn_kpa_prehlad() ) ) );
update_option( 'mytn_kupaliska_nast', array( 'zap' => 0 ) ); over( 'vypnutý predaj', true, str_contains( $P( array( 'kupalisko' => 'senec', 'cena' => 900000 ) + $k ), 'vypnuté' ) ); update_option( 'mytn_kupaliska_nast', array() );
// výplata: majú od predvčera; včera priviezol hráč 1 osobák, hráč 3 päť (ráta sa tri) a jeden nákladný
$wpdb->query( 'UPDATE wp_mytn_kupaliska SET cas = ' . ( intdiv( mytn_polnoc( 2 ), 1000 ) + 3600 ) );
$ci = array_search( 'Liptovská Teplá', $st, true );
$jazda = fn( $u, $druh, $i ) => $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => $u, 'druh' => $druh, 'zac' => 1, 'ciel' => $ci, 'km' => 5, 'plan' => 0, 'start' => 0, 'koniec' => mytn_polnoc( $i ) + 1000, 'peniaze' => 0, 'xp' => 0, 'gvd' => 0, 'data' => '{}', 'stav' => 'hotova' ) );
$jazda( 1, 'osobak', 1 ); $jazda( 2, 'nakladny', 1 ); foreach ( range( 1, 5 ) as $x ) { $jazda( 3, 'osobak', 1 ); }
$v = array( mytn_kpa_vstupne( 'besenova', mytn_ms_datum( mytn_polnoc( 1 ) ), $n ), mytn_kpa_vstupne( 'besenova', mytn_ms_datum( mytn_polnoc( 2 ) ), $n ) ); $na = mytn_biz_nasob() / 100;
foreach ( range( 1, 3 ) as $x ) { mytn_kpa_vyplat(); }
over( 'majiteľ 1: vlastný vlak za základ, cudzie s odmenou, každý deň raz', 8200000 + $v[0] + $v[1] + (int) ( 750 + 3 * 750 * $na ), $ma( 1 ) );
over( 'majiteľ 2: všetky vlaky sú cudzie, nákladný sa neráta', 8200000 + $v[0] + $v[1] + (int) ( 4 * 750 * $na ), $ma( 2 ) );
over( 'strop z vlakov', array( 15000, 99 ), mytn_kpa_vlaky( 'besenova', array( 3 => array( 99, 0, 0, 0, 0, 0 ) ), 1, $n ) );
$q = $L( $P( array( 'akcia' => 'stav' ) ), 'besenova' ); over( 'karta: dva dni, súčet sedí', array( 2, $q['zar'], mytn_ms_datum( mytn_polnoc( 1 ) ) ), array( count( $q['d'] ), array_sum( array_column( $q['d'], 1 ) ), $q['d'][0][0] ) );
// financie, rebríček, karta hráča
$b = mytn_biznis( 1 ); $m = array_values( array_filter( $b['maj'], fn( $x ) => 'kupalisko' === $x['k'] ) ); over( 'financie: majetok, zárobok a výkup', array( 1, 1800000, $q['zar'], 1440000 ), array( count( $m ), $m[0]['plat'], $m[0]['zar'], $m[0]['predaj'] ) );
over( 'rebríček najbohatších', true, str_contains( wp_json_encode( mytn_boh_majetok(), JSON_UNESCAPED_UNICODE ), 'Bešeňová' ) );
// letné kúpalisko mimo sezóny neplatí ani za vlaky
$wpdb->insert( 'wp_mytn_kupaliska', array( 'kupalisko' => 'nzamky', 'user_id' => 1, 'plat' => 300000, 'cas' => 1 ) ); $e = $ma(); mytn_kpa_vyplat(); $z = array_sum( array_map( fn( $i ) => mytn_kpa_vstupne( 'nzamky', mytn_ms_datum( mytn_polnoc( $i ) ), $n ), range( 1, 7 ) ) ); over( 'letné kúpalisko zarába len v sezóne', $z, $ma() - $e );
// obchod, správca, predaj
$O = $F['mytn_obchod_druhy']( array() )['kupalisko']; over( 'obchod: kupujúci už má, tretí nie', array( 'Kupujúci už toto kúpalisko má.', '', true, false ), array( $O['miesto']( 'besenova', 1, 2 ), $O['miesto']( 'besenova', 1, 3 ), $O['presun']( 'besenova', 1, 2, 3, time() ), $O['presun']( 'besenova', 1, 2, 3, time() ) ) );
$e = $ma( 3 ); mytn_kpa_vyplat(); over( 'nový majiteľ nedostane staré dni', $e, $ma( 3 ) );
over( 'správca: prevod na majiteľa nejde, na hráča 2 ide, odobratie s náhradou', array( false, true, array( true, 1800000 ), array( false, 0 ) ), array( mytn_kpa_admin_prevod( 'besenova', 3, 1 ), mytn_kpa_admin_prevod( 'besenova', 3, 2 ), mytn_kpa_admin_odober( 'besenova', 2, true ), mytn_kpa_admin_odober( 'besenova', 2, true ) ) );
$e = $ma(); $s = array( 'akcia' => 'predaj', 'kupalisko' => 'besenova', 'cena' => 1440000 );
over( 'predaj: iná suma, cudzie, raz', array( true, 'Toto kúpalisko ti nepatrí.', $e + 1440000, 'Toto kúpalisko ti nepatrí.' ), array( str_contains( $P( array( 'cena' => 1 ) + $s ), 'Potvrď' ), $P( $s, 2 ), $P( $s ) ? $ma() : 0, $P( $s ) ) );
