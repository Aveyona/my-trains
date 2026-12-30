<?php
// Centrálna banka na serveri: kúpa po 25 %, viac ako 100 % sa nepredá, denná výplata raz, poplatky z obchodov, predaj, prístup k transakciám a čo v nich nesmie byť. php tools/skusky/centrala.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vlastnictvo.php';
mytn_vlast_install();
$wpdb->p->sqliteCreateFunction( 'GET_LOCK', fn() => 1 ); $wpdb->p->sqliteCreateFunction( 'RELEASE_LOCK', fn() => 1 );
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
foreach ( array( 'cbanka' => 'c', 'cbanka_popl' => 'obchod', 'cbanka_oznac' => 'pohyb' ) as $t => $k ) { $wpdb->query( "CREATE UNIQUE INDEX i$t ON wp_mytn_$t ($k)" ); }
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_users (ID INTEGER PRIMARY KEY, display_name TEXT)' );
$OPT['mytn_testeri'] = array( 9 ); $MENA = array( 1 => 'Janko', 2 => 'jozo@tajne.sk', 3 => 'Zuzka', 9 => 'Skúška' );
$P    = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_cb_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma   = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$nast = fn( $u, $e ) => $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = $e WHERE user_id = $u" );
$kup  = fn( $ks, $u = 1, $c = 1250000 ) => $P( array( 'akcia' => 'kup', 'ks' => $ks, 'cena' => $c * $ks ), $u );
$pred = fn( $ks, $c, $u = 1 ) => $P( array( 'akcia' => 'predaj', 'ks' => $ks, 'cena' => $c ), $u );
$den  = fn( $d ) => mytn_ms_datum( mytn_polnoc( $d ) );
$posun = fn( $d, $u = 1 ) => $wpdb->query( "UPDATE wp_mytn_cbanka SET den = '" . $den( $d ) . "' WHERE user_id = $u" );
foreach ( array( 1, 2, 3, 9 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $nast( $u, 10000000 ); $wpdb->query( "INSERT OR IGNORE INTO wp_users VALUES ($u, '{$MENA[ $u ]}')" ); }

$s = $P( array( 'akcia' => 'stav' ) ); over( 'nová banka', array( 1250000, 100, 0, array(), 10000, 5000 ), array( $s['cena'], $s['volne'], $s['ja'], $s['v'], $s['vyplata'], $s['strop'] ) );
over( 'zlé vstupy', array( true, true, true, true ), array( str_contains( $kup( 0 ), 'po 25' ), str_contains( $kup( 5 ), 'po 25' ), str_contains( $kup( 1, 1, 1 ), 'Potvrď' ), str_contains( $P( array( 'akcia' => 'kup', 'ks' => '1', 'cena' => 1250000 ) ), 'po 25' ) ) );
over( 'skúšobný účet nekúpi', true, str_contains( $kup( 1, 9 ), 'Skúšobný' ) );
$nast( 3, 100 ); over( 'bez peňazí nič', array( 'Na účte nemáš dosť peňazí.', 100, 0 ), array( $kup( 1, 3 ), $ma( 3 ), count( mytn_cb_diely() ) ) ); $nast( 3, 10000000 );
$s = $kup( 1 ); over( 'kúpa 25 %', array( 25, 8750000, 75, array( 1000000 ) ), array( $s['ja'], $ma(), $s['volne'], $s['vykup'] ) );
$s = $kup( 2, 2 ); over( 'druhý hráč 50 %, meno bez e-mailu', array( array( array( 'jozo', true, 50 ), array( 'Janko', false, 25 ) ), 25 ), array( $s['v'], $s['volne'] ) );
over( 'viac ako 100 % sa nepredá a nič sa nestrhne', array( true, 10000000, 3 ), array( str_contains( $kup( 2, 3 ), 'len 25 %' ), $ma( 3 ), count( mytn_cb_diely() ) ) );

// výplaty
over( 'v deň kúpy nič', 0, mytn_cb_vyplat( 1 ) );
$posun( 1 ); over( 'dnešok ešte neskončil', 0, mytn_cb_vyplat( 1 ) );
$posun( 2 ); over( 'včerajšok raz', array( 10000, 0, 8760000 ), array( mytn_cb_vyplat( 1 ), mytn_cb_vyplat( 1 ), $ma() ) );
$posun( 2 ); over( 'ani po vrátení dátumu sa ten istý deň nevyplatí druhý raz', array( 0, 8760000 ), array( mytn_cb_vyplat( 1 ), $ma() ) ); $posun( 1 );
mytn_cb_obchod( array( 'id' => 7 ), 8000 ); mytn_cb_obchod( array( 'id' => 7 ), 8000 ); mytn_cb_obchod( array( 'id' => 8 ), 0 );
over( 'poplatok z obchodu sa zapíše raz', 8000, mytn_cb_poplatky( $den( 0 ), mytn_cb_nast() ) );
over( 'poplatok 2 % z obchodu, z poslaných eur nič', array( 2000, 0, 0 ), array( mytn_cb_poplatok( 0, array( 'druh' => 'stanica', 'cena' => 100000 ) ), mytn_cb_poplatok( 0, array( 'druh' => 'stanica', 'cena' => 10 ) ), mytn_cb_poplatok( 0, array( 'druh' => 'eur', 'cena' => 100000 ) ) ) );
$wpdb->query( "UPDATE wp_mytn_cbanka_popl SET den = '" . $den( 1 ) . "'" ); $posun( 4, 2 ); $pr = $ma( 2 ); mytn_cb_vyplat( 2 );
over( '50 %: tri dni a polovica včerajších poplatkov', 3 * 20000 + 4000, $ma( 2 ) - $pr );
mytn_cb_obchod( array( 'id' => 9 ), 900000 ); over( 'strop poplatkov', 20000, mytn_cb_poplatky( $den( 0 ), mytn_cb_nast() ) );
over( 'výplata sa ráta do príjmu, predaj nie', array( 'bcbanka', 'predaj', 'kupa' ), array( mytn_biz_druh( 'cbanka', 5, 'cbanka-2026-01-01-1' ), mytn_biz_druh( 'cbanka', 5, '' ), mytn_biz_druh( 'cbanka', -5, '' ) ) );
$b = array_values( array_filter( mytn_biznis( 2 )['maj'], fn( $q ) => 'cbanka' === $q['k'] ) ); over( 'v Mojom biznise a v rebríčku', array( 50, 2500000, 64000, 2000000, 50 ), array( $b[0]['ks'], $b[0]['plat'], $b[0]['zar'], $b[0]['predaj'], mytn_boh_majetok( 2 )[2][0][3] ) );

// transakcie
mytn_pohyb( 1, 500, 'spravca', 'TAJNE od správcu' ); mytn_pohyb( 1, 600, 'uloha', 'TAJNE príbeh' ); mytn_pohyb( 1, -700, 'pokuta', 'TAJNE pokuta' ); mytn_pohyb( 9, 800, 'jazda', 'skúšobný' ); mytn_pohyb( 3, -900, 'depo', 'Hala' );
over( 'kto banku nemá, transakcie nevidí ani neoznačí', array( true, true ), array( str_contains( $P( array( 'akcia' => 'prehlad' ), 3 ), 'len majitelia' ), str_contains( $P( array( 'akcia' => 'oznac', 'id' => 1 ), 3 ), 'len majitelia' ) ) );
$r = $P( array( 'akcia' => 'prehlad' ) ); $j = json_encode( $r, JSON_UNESCAPED_UNICODE );
over( 'bez tajných popisov, e-mailov a skúšobných účtov', array( false, false, false, true ), array( str_contains( $j, 'TAJNE' ), str_contains( $j, 'tajne.sk' ), str_contains( $j, 'skúšobný' ), str_contains( $j, 'Hala' ) ) );
over( 'najnovšia prvá', array( 'Zuzka', 'depo', -900, 'Hala', 0 ), array_slice( $r['l'][0], 2 ) );
over( 'filtre', array( 1, 0, true, 1 ), array( count( $P( array( 'akcia' => 'prehlad', 'meno' => 'zuz' ) )['l'] ), count( $P( array( 'akcia' => 'prehlad', 'meno' => 'tajne' ) )['l'] ), min( array_column( $P( array( 'akcia' => 'prehlad', 'smer' => 'plus' ) )['l'], 4 ) ) > 0, count( $P( array( 'akcia' => 'prehlad', 'druh' => 'depo', 'od' => 900 ) )['l'] ) ) );
for ( $i = 0; $i < 120; $i++ ) { mytn_pohyb( 3, 1, 'jazda', '' ); }
$I = array(); $d = 0; $n = 0; do { $q = $P( array( 'akcia' => 'prehlad', 'pred' => $d ) ); $I = array_merge( $I, array_column( $q['l'], 0 ) ); $d = $q['dalej']; $n++; } while ( $d && $n < 20 );
over( 'stránkovanie: všetko práve raz', array( (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_pohyby WHERE user_id <> 9' ), true ), array( count( $I ), count( $I ) === count( array_unique( $I ) ) ) );
$id = $r['l'][0][0]; $o = $P( array( 'akcia' => 'oznac', 'id' => $id, 'text' => '<b>divné</b>' ) ); $P( array( 'akcia' => 'oznac', 'id' => $id, 'text' => 'znova' ), 2 );
over( 'označenie raz a bez značiek HTML', array( array( 'ok' => 1 ), 'divné', 1 ), array( $o, $wpdb->get_var( 'SELECT text FROM wp_mytn_cbanka_oznac' ), (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_cbanka_oznac' ) ) );
over( 'neexistujúca transakcia', true, str_contains( $P( array( 'akcia' => 'oznac', 'id' => 99999 ) ), 'neexistuje' ) );
for ( $i = 0; $i < 30; $i++ ) { $x = $P( array( 'akcia' => 'oznac', 'id' => $I[ $i + 5 ] ) ); } over( 'denný strop označení', true, is_string( $x ) && str_contains( $x, 'zajtra' ) );

// obchod medzi hráčmi
$star = time() + 5; $ma1 = mytn_cb_obchod_ma( 2, $star ); $posun( 2, 2 ); $wpdb->query( "DELETE FROM wp_mytn_pohyby WHERE raz = 'cbanka-" . $den( 1 ) . "-2'" ); $pr = $ma( 2 );
over( 'ponúknuť sa dá len dosť dlho držaný diel', array( 2, '', true ), array( $ma1[0]['ks'], $ma1[0]['nie'], '' !== mytn_cb_obchod_ma( 2, time() - 100 )[0]['nie'] ) );
over( 'presun: jeden diel, včerajšok ešte predávajúcemu', array( true, 25, 25, 24000, 0 ), array( mytn_cb_obchod_presun( 'cbanka', 1, 2, 3, $star ), mytn_cb_ma( 2 ), mytn_cb_ma( 3 ), $ma( 2 ) - $pr, mytn_cb_vyplat( 3 ) ) );
over( 'viac, ako má, sa nepresunie', false, mytn_cb_obchod_presun( 'cbanka', 2, 9, 3, $star ) );

// predaj
$pr = $ma(); over( 'predaj za zlú sumu a cudzieho podielu', array( true, true ), array( str_contains( $pred( 1, 5 ), 'Potvrď' ), str_contains( $pred( 2, 2000000 ), 'nemáš' ) ) );
$s = $pred( 1, 1000000 ); over( 'predaj za 80 % a koniec prístupu', array( 0, 1000000, true ), array( $s['ja'], $ma() - $pr, str_contains( $P( array( 'akcia' => 'prehlad' ) ), 'len majitelia' ) ) );
$OPT['mytn_cbanka_nast'] = array( 'zap' => 0 ); over( 'vypnutý predaj', true, str_contains( $kup( 1 ), 'vypnuté' ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
