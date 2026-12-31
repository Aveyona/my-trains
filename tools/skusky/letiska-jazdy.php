<?php
// Jazdy taxíkom na letisko a štyri misie letísk na serveri: poloha a čas taxíka, denný limit, zisk majiteľov, odomknutie, pokračovanie po vlaku, dvojica vodič a taxikár. php tools/skusky/letiska-jazdy.php, sekunda.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
function wp_rand( $a, $b ) { return $a; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-letiska.json' ), true ); $H = mytn_misie_clean( $z ); update_option( 'mytn_misie_moje', $H );
over( 'štyri misie a úlohy prešli celé', array( 4, 8, true ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_column( $z['bocne'], 't' ) === array_column( $H['bocne'], 't' ) && array_column( $z['hlavne'], 'z' ) === array_column( $H['hlavne'], 'z' ) && array_column( $z['hlavne'], 'poc' ) === array_column( $H['hlavne'], 'poc' ) ) );
over( 'stanice existujú', array(), array_filter( $z['hlavne'], fn( $m ) => mytn_stanica_index( $m['zac'] ) < 0 || mytn_stanica_index( $m['ciel'] ) < 0 ) );
over( 'spolu odmena podľa návrhu', array( array( 6000, 350 ), array( 8000, 450 ), array( 10000, 550 ), array( 14000, 700 ) ), array_values( array_map( fn( $id ) => array( $H['hlavne'][ $id ]['eur'] + MYTN_LEJ_MISIE[ $id ]['eur'], $H['hlavne'][ $id ]['xp'] + MYTN_LEJ_MISIE[ $id ]['xp'] ), array_keys( MYTN_LEJ_MISIE ) ) ) );
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); }
$ms = fn() => (int) round( microtime( true ) * 1000 ); $ma = fn( $u ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_let_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$auto = function ( $u, $x, $y ) use ( $ms ) { mytn_auto_zapis( $u, array( 'x' => $x, 'y' => $y, 'v' => 0, 't' => 'auto', 'k' => 5, 'n' => 'Taxík' ), $ms() ); };
$pred = function ( $u, $min ) { $d = mytn_lej_meta( $u, 'mytn_let_jazda' ); $d['od'] -= $min * 60000; mytn_lej_uloz( $u, 'mytn_let_jazda', $d ); }; // jazda trvá už toľko minút
$letisko = fn( $u, $l ) => $wpdb->insert( mytn_let_tab(), array( 'letisko' => $l, 'user_id' => $u, 'plat' => 1, 'cas' => time() ) );
$letisko( 2, 'kosice' ); $KE = MYTN_LEJ['kosice']['l'];
// bežná jazda
$r = $P( array( 'akcia' => 'jazdy' ) ); over( 'ponuka', array( 1500, 1300, 1000, 3, null ), array_merge( array_column( $r['j'], 'eur' ), array( $r['j'][1]['ost'], $r['caka'] ) ) );
over( 'bez jazdy príchod nie', true, str_contains( $P( array( 'akcia' => 'ciel' ) ), 'neplatí' ) );
$r = $P( array( 'akcia' => 'jazda', 'letisko' => 'kosice' ) ); over( 'začiatok', array( 'Košice', 22, 1, $KE ), array( $r['st'], $r['min'], $r['ludi'], $r['body'][0]['p'] ) );
over( 'bez auta nie', 'Taxík ešte nie je v cieli.', $P( array( 'akcia' => 'ciel' ) ) );
$auto( 1, 21.267, 48.7218 ); over( 'na stanici nie', 'Taxík ešte nie je v cieli.', $P( array( 'akcia' => 'ciel' ) ) );
$auto( 1, $KE[0], $KE[1] ); over( 'teleport nie', true, str_contains( $P( array( 'akcia' => 'ciel' ) ), 'príliš rýchlo' ) );
$pred( 1, 10 ); $a = $ma( 1 ); $b = $ma( 2 ); $r = $P( array( 'akcia' => 'ciel', 'narazy' => 1 ) ); over( 'jeden náraz: 80 %', array( 1040, 56, 1040, 0 ), array( $r['eur'], $r['xp'], $ma( 1 ) - $a, $r['mes'] ) );
over( 'majiteľ za iného hráča 500 €', 500, $ma( 2 ) - $b ); over( 'druhýkrát nie', true, str_contains( $P( array( 'akcia' => 'ciel' ) ), 'neplatí' ) );
$chod = function ( $u, $min = 10, $b = array() ) use ( $P, $pred, $auto, $KE ) { usleep( 2000 ); /* dve jazdy v tej istej milisekunde by mali rovnaký kľúč výplaty */ $r = $P( array( 'akcia' => 'jazda', 'letisko' => 'kosice' ), $u ); if ( is_string( $r ) ) { return $r; } $pred( $u, $min ); $auto( $u, $KE[0], $KE[1] ); return $P( array( 'akcia' => 'ciel' ) + $b, $u ); };
over( 'meškanie 70 %', array( 1, 910 ), array_values( array_intersect_key( $chod( 1, 23 ), array( 'eur' => 1, 'mes' => 1 ) ) ) ); $chod( 1 );
over( 'štvrtá za deň nie', true, str_contains( $chod( 1 ), 'zajtra' ) );
$b = $ma( 2 ); $r = $chod( 2 ); over( 'majiteľ za vlastnú jazdu 250 € k odmene', 1300 + 250, $ma( 2 ) - $b );
over( 'zarobené letiskom', 1750, (int) $wpdb->get_var( 'SELECT zar FROM ' . mytn_let_tab() . ' WHERE user_id = 2' ) );
update_option( 'mytn_letiska_nast', array( 'majx' => 1900 ) ); $b = $ma( 2 ); $chod( 3 ); over( 'denný strop majiteľa', 150, $ma( 2 ) - $b ); update_option( 'mytn_letiska_nast', array() );
// misie
$pon = function ( $u ) { $GLOBALS['UID'] = $u; return array_values( preg_grep( '/^hlet/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ); };
over( 'odomknutie podľa letiska', array( array(), array( 'hlet2', 'hlet4' ) ), array( $pon( 1 ), $pon( 2 ) ) );
$GLOBALS['UID'] = 1; $L = array_values( array_filter( mytn_misie_stanic_cfg( 1 ), fn( $q ) => str_starts_with( $q['id'], 'hlet' ) ) ); over( 'v zozname staníc sú aj zamknuté', array( 4, false, true ), array( count( $L ), $L[0]['ok'], str_contains( $L[0]['pod'], 'Letisko Poprad' ) ) );
foreach ( array( 'poprad', 'bratislava' ) as $l ) { $letisko( 1, $l ); } over( 'po kúpe', array( 'hlet1', 'hlet3', 'hlet4' ), $pon( 1 ) );
$par = function ( $vodic, $s ) use ( $ms ) { foreach ( array( $vodic => $s, $s => $vodic ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => $vodic, 'rola' => 'taxikar', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0 ) ); } };
$prijmi = function ( $id, $u = 1 ) use ( &$z, $ms ) { $GLOBALS['UID'] = $u; $m = $z['hlavne'][ $id ]; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => '', 'vlastna' => $id, 'plan' => $ms() + 9e6, 'obt' => 'normalna' ) ); return is_wp_error( $r ) ? $r->m : $r; };
$dojdi = function ( $r, $id, $u = 1 ) use ( $wpdb, $st, $z, $ms ) { $GLOBALS['UID'] = $u; $n = $ms(); $c = $st[ mytn_stanica_index( $z['hlavne'][ $id ]['ciel'] ) ]; $wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $n - 7200000 ) . " WHERE id = {$r['id']}" ); $wpdb->query( "DELETE FROM wp_mytn_hraci WHERE user_id = $u" ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $n, 'data' => json_encode( array( 'x' => $c[1] / 1e7, 'y' => $c[2] / 1e7, 'v' => 0 ) ) ) ); $q = rest( array( 'akcia' => 'hotovo', 'id' => $r['id'], 'hod' => array() ) ); return is_wp_error( $q ) ? $q->m : $q; };
$nas = mytn_obtiaznosti()['normalna'] ?? 1;
over( 'taxík pred vlakom nie', true, str_contains( $P( array( 'akcia' => 'jazda', 'misia' => 'hlet3' ) ), 'nečaká' ) );
$r = $prijmi( 'hlet3' ); $q = $dojdi( $r, 'hlet3' ); over( 'po vlaku pokračuje taxík', array( 'bratislava', 6000 * $nas, 'Bratislava hlavná stanica' ), array( $q['letmisia']['let'] ?? $q, $q['letmisia']['eur'] ?? 0, $q['letmisia']['st'] ?? '' ) );
over( 'čaká v ponuke', 'hlet3', $P( array( 'akcia' => 'jazdy' ) )['caka']['m'] );
$r = $P( array( 'akcia' => 'jazda', 'misia' => 'hlet3' ) ); $B = $r['body']; over( 'tri zastávky', array( 3, 36 ), array( count( $B ), $r['min'] ) );
$auto( 1, ...$B[0]['p'] ); $pred( 1, 8 ); over( 'koniec už na prvej nie', true, is_string( $P( array( 'akcia' => 'ciel' ) ) ) ); over( 'husle ostali na stanici', array( 'i' => 1 ), $P( array( 'akcia' => 'krok' ) ) );
over( 'na stanicu treba prísť', true, is_string( $P( array( 'akcia' => 'krok' ) ) ) ); $auto( 1, ...$B[1]['p'] ); $pred( 1, 8 ); over( 'husle sú v taxíku', array( 'i' => 2 ), $P( array( 'akcia' => 'krok' ) ) );
$auto( 1, ...$B[2]['p'] ); $pred( 1, 8 ); $a = $ma( 1 ); $r = $P( array( 'akcia' => 'ciel' ) ); over( 'misia je splnená', array( 6000 * $nas, 300, array( 1, 4 ), 6000 * $nas + 250 ), array( $r['eur'], $r['xp'], $r['hot'], $ma( 1 ) - $a ) );
over( 'taxíková časť len raz', true, str_contains( $P( array( 'akcia' => 'jazda', 'misia' => 'hlet3' ) ), 'nečaká' ) ); over( 'misia je dnes hotová', true, is_string( $prijmi( 'hlet3' ) ) );
$q = $dojdi( $prijmi( 'hlet2', 2 ), 'hlet2', 2 ); $P( array( 'akcia' => 'jazda', 'misia' => 'hlet2' ), 2 ); $pred( 2, 12 ); $auto( 2, $KE[0], $KE[1] ); $r = $P( array( 'akcia' => 'ciel', 'brzdy' => 2 ), 2 ); over( 'prudké brzdenie s fotografiou', array( (int) round( 3500 * $nas * 0.8 ), 2 ), array( $r['eur'], $r['brzdy'] ) );
// misia pre dvoch: vlak vedie 3 bez letiska, taxikár 2 má Košice
over( 'sám nezačne', true, str_contains( (string) $prijmi( 'hlet4', 2 ), 'nemôžeš hrať sám' ) ); $par( 3, 2 ); over( 'stačí letisko taxikára', array( 'hlet4' ), $pon( 3 ) );
over( 'taxík pred spustením misie nie', true, is_string( $P( array( 'akcia' => 'jazda', 'misia' => 'hlet4' ), 2 ) ) );
$r = $prijmi( 'hlet4', 3 ); over( 'prijatá, taxikár to vidí', array( 1, 0 ), array( mytn_spol_stav( 2, $ms() )['lid'] ?? $r, mytn_spol_stav( 2, $ms() )['let'] ?? 0 ) );
over( 'vodič taxíkom nejde', true, is_string( $P( array( 'akcia' => 'jazda', 'misia' => 'hlet4' ), 3 ) ) );
$t = $P( array( 'akcia' => 'jazda', 'misia' => 'hlet4' ), 2 ); $pred( 2, 9 ); $d = mytn_spol_meta( 3 ); $d['lid'] -= 600000; mytn_spol_uloz( 3, $d ); $pl = (int) $wpdb->get_var( "SELECT plan FROM wp_mytn_misie WHERE id = {$r['id']}" ); $auto( 2, ...$t['body'][0]['p'] ); $a = $ma( 2 ); $o = $P( array( 'akcia' => 'ciel', 'narazy' => 1 ), 2 );
over( 'cestujúci sú pri vlaku, odmena až v Poprade, vlaku sa čakanie neráta', array( 1, 80, true, 250 ), array( $o['dvaja'] ?? $o, $o['spol']['let'] ?? 0, (int) $wpdb->get_var( "SELECT plan FROM wp_mytn_misie WHERE id = {$r['id']}" ) - $pl >= 600000, $ma( 2 ) - $a ) );
$a = $ma( 2 ); $q = $dojdi( $r, 'hlet4', 3 ); over( 'v Poprade: vodič celú, taxikár 80 %', array( null, (int) round( $q['peniaze'] * 0.8 ), 'taxikar', array( 'hlet4' ) ), array( $q['nezap'], $ma( 2 ) - $a, $q['spol']['rola'], mytn_lej_hotove( 3 ) ) );
over( 'taxikár ju má zapísanú', array( 'hlet2', 'hlet4' ), mytn_lej_hotove( 2 ) );
$wpdb->query( 'UPDATE wp_mytn_misie SET koniec = koniec - 172800000' ); $q = $dojdi( $prijmi( 'hlet4', 3 ), 'hlet4', 3 ); over( 'bez taxíka sa nezapíše', array( 'preco' => 1, 'rola' => 'taxikar' ), $q['nezap'] ?? $q );
// vlakové misie letísk (includes/letiska-vlak.php): odomknutie, príchod pred odletom a po ňom, opakovanie
$z2 = json_decode( file_get_contents( MYTN_DIR . 'data/misie-letiska-2.json' ), true ); $H2 = mytn_misie_clean( $z2 ); $H['hlavne'] += $H2['hlavne']; $H['bocne'] += $H2['bocne']; update_option( 'mytn_misie_moje', $H ); $z['hlavne'] += $z2['hlavne'];
over( 'vlakové misie prešli celé', array( 3, 6, array(), array() ), array( count( $H2['hlavne'] ), count( $H2['bocne'] ), array_diff( array_column( $z2['bocne'], 'stan' ), array_column( $H2['bocne'], 'stan' ) ), array_filter( $z2['hlavne'], fn( $m ) => mytn_stanica_index( $m['zac'] ) < 0 || mytn_stanica_index( $m['ciel'] ) < 0 ) ) );
over( 'vlakové misie zamknuté bez letiska', 'Letisko Košice', trim( explode( ':', apply_filters( 'mytn_misia_preco', '', 1, 'hlev2' ) )[1] ?? '', ' .' ) );
$js = file_get_contents( MYTN_DIR . 'src/let-vlak.js' ); foreach ( MYTN_LEV as $id => $q ) { over( "rezerva $id je v hre rovnaká", true, str_contains( $js, "$id: { rez: {$q['rez']}," ) ); }
$cas = function ( $id, $u, $mes, $cak ) use ( $wpdb, $prijmi, $st, &$z, $ms ) { $r = $prijmi( $id, $u ); if ( ! is_array( $r ) ) { return $r; } $GLOBALS['UID'] = $u; $n = $ms(); $c = $st[ mytn_stanica_index( $z['hlavne'][ $id ]['ciel'] ) ]; $wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $n - 7200000 ) . ', plan = ' . ( $n - $mes * 60000 ) . " WHERE id = {$r['id']}" ); $wpdb->query( "DELETE FROM wp_mytn_hraci WHERE user_id = $u" ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $n, 'data' => json_encode( array( 'x' => $c[1] / 1e7, 'y' => $c[2] / 1e7, 'v' => 0 ) ) ) ); $q = rest( array( 'akcia' => 'hotovo', 'id' => $r['id'], 'hod' => array(), 'cak' => $cak ) ); return is_wp_error( $q ) ? $q->m : $q; };
$a = $cas( 'hlev2', 2, 9, 0 ); over( 'po odlete tretina a nezapíše sa', array( array( 'preco' => 3, 'rola' => 'let' ), true ), array( $a['nezap'] ?? $a, $a['peniaze'] < 8000 * $nas / 3 * 1.2 && $a['peniaze'] > 8000 * $nas / 3 * 0.8 ) );
$b = $cas( 'hlev2', 2, 0, 0 ); over( 'hneď znova, pribudne len rozdiel', array( null, $a['peniaze'], true ), array( $b['nezap'] ?? ( is_array( $b ) ? null : $b ), $b['uz'] ?? 0, ( $b['peniaze'] ?? 0 ) + $a['peniaze'] >= 8000 * $nas ) );
over( 'splnená je dnes hotová', true, is_string( $prijmi( 'hlev2', 2 ) ) );
$a = $cas( 'hlev1', 1, 9, 540 ); over( 'nezavinené zdržanie sa odpočíta', null, is_array( $a ) ? $a['nezap'] : $a );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
