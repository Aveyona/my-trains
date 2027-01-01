<?php
// Letiská hráčov na serveri: skutočné lety z napodobneného zdroja, kúpa, denná výplata každému majiteľovi, odhad pri výpadku, otvorenie Popradu, predaj, obchod a správca. php tools/skusky/letiska.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$F = array();
function add_filter( $k, $f ) { $p = $GLOBALS['F'][ $k ] ?? null; $s = $GLOBALS['F'][ $k ] ?? fn( $x ) => $x; $GLOBALS['F'][ $k ] = $p ? fn( $v, ...$a ) => $f( $p( $v, ...$a ), ...$a ) : $f; } // viac súborov môže pridať vlastný druh
// zdroj letov: $LETY[kód][deň] = [ prílety, odlety ], bez záznamu chyba
$LETY = array(); $POCET = 0; $KLUC = 'x';
function mymap_opt( $k ) { return 'adsb_key' === $k ? $GLOBALS['KLUC'] : 0; }
function mymap_planes_usage( $a = 0 ) { return $GLOBALS['POCET'] += $a; }
if ( ! function_exists( 'wp_remote_get' ) ) { function wp_remote_get( $u ) { preg_match( '~airport/(\w+)\?type=(\w+)&date=([\d-]+)~', $u, $m ); $q = $GLOBALS['LETY'][ $m[1] ][ $m[3] ] ?? null; return array( 'c' => $q ? 200 : 503, 'b' => json_encode( $q ? array( 'type' => $m[2], 'date' => $m[3], 'count' => $q[ 'arrivals' === $m[2] ? 0 : 1 ], 'flights' => array() ) : array() ) ); } }
if ( ! function_exists( 'wp_remote_retrieve_response_code' ) ) { function wp_remote_retrieve_response_code( $r ) { return $r['c']; } }
if ( ! function_exists( 'wp_remote_retrieve_body' ) ) { function wp_remote_retrieve_body( $r ) { return $r['b']; } }
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vlastnictvo.php';
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_let_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$L  = fn( $r, $id ) => array_column( $r['p'], null, 'id' )[ $id ];
$dnes = intdiv( time(), 86400 ) * 86400; $den = fn( $i ) => gmdate( 'Y-m-d', $dnes - $i * 86400 );
$tik = function ( $t ) { mytn_let_dopln( $t ); mytn_let_vyplat( $t ); };
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 20000000 WHERE user_id = $u" ); }
$k = array( 'akcia' => 'kup', 'letisko' => 'kosice', 'cena' => 8000000 );
over( 'iná cena, neznáme letisko, Poprad ešte nie', array( true, 'Toto letisko nie je v ponuke.', true ), array( str_contains( $P( array( 'cena' => 1 ) + $k ), 'Potvrď' ), $P( array( 'letisko' => 'x' ) + $k ), str_contains( $P( array( 'letisko' => 'poprad', 'cena' => 6000000 ) + $k ), 'týždeň' ) ) );
$r = $P( $k ); over( 'kúpa Košíc', array( true, 12000000, 6400000 ), array( $L( $r, 'kosice' )['ja'], $ma(), $L( $r, 'kosice' )['vykup'] ) );
over( 'druhýkrát nie', array( 'Toto letisko je už tvoje.', 12000000 ), array( $P( $k ), $ma() ) );
$r = $P( $k, 2 ); over( 'to isté letisko kúpi aj druhý hráč', 2, count( $L( $r, 'kosice' )['v'] ) );
$wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 100 WHERE user_id = 3" ); over( 'bez peňazí', 'Na účte nemáš dosť peňazí.', $P( $k, 3 ) );
// obaja majú letisko od predvčera; včera 20 letov, predvčerom 40 (strop 150 %)
$wpdb->query( 'UPDATE wp_mytn_letiska SET cas = ' . ( $dnes - 2 * 86400 + 3600 ) );
foreach ( range( 1, 7 ) as $i ) { $LETY['LZIB'][ $den( $i ) ] = array( 40, 38 ); $LETY['LZKZ'][ $den( $i ) ] = array( 10, 10 ); $LETY['LZTT'][ $den( $i ) ] = $i > 5 ? array( 0, 0 ) : array( 6, 4 ); }
$LETY['LZKZ'][ $den( 2 ) ] = array( 20, 20 );
foreach ( range( 1, 4 ) as $i ) { $tik( $dnes + 5 * 3600 ); }
over( 'každý majiteľ dostal celý zisk len za svoje dni a raz', array( 12000000 + 70000 + 94500, 12000000 + 70000 + 94500 ), array( $ma( 1 ), $ma( 2 ) ) );
over( 'otázok na zdroj je 6 za deň, hotové dni sa znova nepýta', 42, $POCET );
$r = $P( array( 'akcia' => 'stav' ) ); over( 'Poprad čaká ešte 2 dni, nuly sa nerátajú', array( 2, false ), array( $L( $r, 'poprad' )['caka'], $L( $r, 'poprad' )['ja'] ) );
over( 'karta: posledný deň', array( $den( 1 ), 10, 10, 70000, 1 ), $L( $r, 'kosice' )['d'][0] );
// výpadok: zajtra zdroj mlčí, do 14. hodiny sa čaká, potom odhad; neskorší údaj vyplatené nemení
$e = $ma(); $tik( $dnes + 86400 + 5 * 3600 ); over( 'výpadok: ráno sa čaká', $e, $ma() );
$tik( $dnes + 86400 + 15 * 3600 ); over( 'výpadok: popoludní odhad z priemeru (23 letov)', $e + 80500, $ma() );
$LETY['LZIB'][ $den( 0 ) ] = array( 30, 30 ); $LETY['LZKZ'][ $den( 0 ) ] = array( 1, 1 ); $LETY['LZTT'][ $den( 0 ) ] = array( 5, 5 ); $tik( $dnes + 86400 + 16 * 3600 ); over( 'neskorší údaj vyplatený deň nemení', $e + 80500, $ma() );
$LETY['LZIB'][ $den( -1 ) ] = array( 0, 0 ); $LETY['LZKZ'][ $den( -1 ) ] = array( 0, 0 ); $LETY['LZTT'][ $den( -1 ) ] = array( 0, 0 ); $tik( $dnes + 2 * 86400 + 5 * 3600 ); over( 'nula v Bratislave: zdroj deň ešte nespracoval', $e + 80500, $ma() );
$LETY['LZIB'][ $den( -1 ) ] = array( 30, 30 ); $LETY['LZKZ'][ $den( -1 ) ] = array( 1, 1 ); $LETY['LZTT'][ $den( -1 ) ] = array( 5, 5 ); $tik( $dnes + 2 * 86400 + 5 * 3600 ); over( 'málo letov: najmenej 50 % bežného dňa', $e + 80500 + 31500, $ma() );
$r = $P( array( 'akcia' => 'stav' ) ); $q = $L( $r, 'poprad' ); over( 'Poprad je po týždni otvorený: 10 letov po 4 860 €, bežný deň ostal 48 600 €', array( 0, 4860, 10, 48600, 48600 ), array( $q['caka'], $q['let'], $q['letov'], $q['bezny'], $q['d'][0][3] ) );
$b = mytn_biznis( 1 ); over( 'Môj biznis a banka', array( 'letisko', 3, true ), array( $b['maj'][0]['k'], $b['maj'][0]['ks'] - 1, in_array( 'bletisko', MYTN_BANKA_PRIJEM, true ) ) );
over( 'bohatstvo a karta hráča', array( 'letisko', 'Letisko Košice' ), array( current( array_filter( mytn_boh_majetok()[1] ?? array(), fn( $x ) => in_array( 'letisko', (array) $x, true ) ) )[0] ?? '', mytn_karta_majetok( 1 )['letiska'][0][0] ?? '' ) );
// obchod medzi hráčmi
$O = $F['mytn_obchod_druhy']( array() )['letisko']; $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 1000 WHERE user_id = 3' );
over( 'obchod: ponuka, dva razy to isté nie, presun', array( 1, 'Kupujúci už toto letisko má.', '', true, false ), array( $O['majetok']( 1, time() )[0]['ks'], $O['miesto']( 'kosice', 1, 2 ), $O['miesto']( 'kosice', 1, 3 ), $O['presun']( 'kosice', 1, 1, 3, time() ), $O['presun']( 'kosice', 1, 1, 3, time() ) ) );
$tik( $dnes + 2 * 86400 + 6 * 3600 ); over( 'nový majiteľ nedostane dni pred kúpou', 1000 + 31500 + 80500, $ma( 3 ) );
$e = $ma( 2 ); over( 'predaj za inú sumu nie', true, str_contains( $P( array( 'akcia' => 'predaj', 'letisko' => 'kosice', 'cena' => 5 ), 2 ), 'Potvrď' ) ); $P( array( 'akcia' => 'predaj', 'letisko' => 'kosice', 'cena' => 6400000 ), 2 ); over( 'predaj za 80 %', $e + 6400000, $ma( 2 ) );
over( 'správca: prevod a odobratie s náhradou', array( true, array( true, 8000000 ), 0 ), array( mytn_let_admin_prevod( 'kosice', 3, 2 ), mytn_let_admin_odober( 'kosice', 2, true ), count( mytn_let_prehlad() ) ) );
$KLUC = ''; $n = $POCET; mytn_let_dopln( $dnes + 3 * 86400 + 5 * 3600 ); over( 'bez kľúča sa zdroj nepýta', $n, $POCET );
// majiteľ spred zdraženia: ostáva majiteľom, berie diel zisku podľa zaplatenej ceny, doplatkom získa celý
$wpdb->query( 'DELETE FROM wp_mytn_letiska' ); $wpdb->query( "INSERT INTO wp_mytn_letiska (letisko, user_id, plat, cas) VALUES ('bratislava', 1, 4000000, 1000)" ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 9000000 WHERE user_id = 1' );
$q = $L( $P( array( 'akcia' => 'stav' ) ), 'bratislava' ); over( 'stará kúpa: cena 12 mil., tretina zisku, predaj 80 % zo zaplateného', array( 12000000, true, 33, 8000000, 3200000, 1 / 3 ), array( $q['cena'], $q['ja'], $q['podiel'], $q['doplat'], $q['vykup'], mytn_let_podiel( mytn_let_riadok( 'bratislava', 1 ), mytn_let_nast() ) ) );
over( 'staré nastavenie správcu sa berie ako nové, zmenené ostáva', array( 12000000, 1200, 5500000 ), ( function () { $GLOBALS['OPT']['mytn_letiska_nast'] = array( 'cena_bratislava' => 4000000, 'let_bratislava' => 400, 'cena_kosice' => 5500000 ); $n = mytn_let_nast(); unset( $GLOBALS['OPT']['mytn_letiska_nast'] ); return array( $n['cena_bratislava'], $n['let_bratislava'], $n['cena_kosice'] ); } )() );
over( 'Poprad doladený na starý bežný deň sa doladí na nový', array( 4860, 10 ), ( function () { $GLOBALS['OPT']['mytn_letiska_nast'] = array( 'let_poprad' => 648, 'letov_poprad' => 10 ); $n = mytn_let_nast(); unset( $GLOBALS['OPT']['mytn_letiska_nast'] ); return array( $n['let_poprad'], $n['letov_poprad'] ); } )() );
over( 'doplatok inou sumou nie', true, str_contains( $P( array( 'akcia' => 'doplat', 'letisko' => 'bratislava', 'cena' => 1 ) ), 'Potvrď' ) );
$q = $L( $P( array( 'akcia' => 'doplat', 'letisko' => 'bratislava', 'cena' => 8000000 ) ), 'bratislava' ); over( 'doplatok: celý zisk, zaplatené 12 mil.', array( 1000000, false, 12000000, 'Tu nie je čo doplatiť.' ), array( $ma(), isset( $q['doplat'] ), $q['plat'], $P( array( 'akcia' => 'doplat', 'letisko' => 'bratislava', 'cena' => 0 ) ) ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
