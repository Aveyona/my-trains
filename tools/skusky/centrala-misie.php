<?php
// Misie centrálnej banky na serveri: odomknutie podielom, dvojica so strážcom, trasa cez určené stanice, zisk troch baní a karta banky. php tools/skusky/centrala-misie.php
function user_can() { return false; }
function do_action() {}
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . "/server-zaklad.php";
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
foreach ( $INIT[20] as $f ) { if ( str_contains( ( new ReflectionFunction( $f ) )->getFileName(), 'centrala-misie.php' ) ) { $f(); $f(); } }
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 9000000, xp = 0 WHERE user_id = $u" ); }
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" ); $men = array_column( $st, 0 );
$H  = mytn_misie_moje(); $z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-centrala.json' ), true );
over( 'tri misie a deväť úloh sa pridalo celých', array( array( 'hcban1', 'hcban2', 'hcban3' ), 9, true, true ), array( array_keys( $H['hlavne'] ), count( $H['bocne'] ), array_column( $z['hlavne'], 't' ) === array_column( $H['hlavne'], 't' ) && array_column( $z['hlavne'], 'z' ) === array_column( $H['hlavne'], 'z' ), $z['bocne'] == $H['bocne'] ) );
over( 'cez určené stanice', array( 'Kremnica', 'Žilina osobná stanica' ), $H['hlavne']['hcban3']['cez'] );
over( 'neznáma stanica v trase vypadne', array( 'Kremnica' ), mytn_hlavna_clean( array( 'cez' => array( 'Kremnica', 'Atlantída', 5 ) ) + $H['hlavne']['hcban3'] )['cez'] );
$pon = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( preg_grep( '/^hcban/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ) : 0;
$zoz = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( array_filter( mytn_misie_stanic_cfg( $u ), fn( $q ) => 0 === strpos( $q['id'], 'hcban' ) ) ) : 0;
over( 'bez podielu nič', array(), $pon( 1 ) ); $F = $zoz( 1 ); over( 'v Bratislave sú tri zamknuté', array( 3, 'Bratislava hlavná stanica', false, array( 1, 1, 2 ), array( 'cbanka', 'cbanka', 1250000, 25 ) ), array( count( $F ), $F[1]['st'], $F[1]['ok'], array_column( $F, 'hraci' ), $F[0]['kup'] ?? null ) );
over( 'pri inej stanici je napísané, kde sa začína', true, str_contains( $F[1]['t'], 'stanici Pusté Úľany' ) );
$P = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_cb_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$r = $P( array( 'akcia' => 'kup', 'ks' => 1, 'cena' => 1250000 ) ); over( 'kúpa 25 % odomkne misie hneď v odpovedi', array( 3, 3, true ), array( count( $pon( 1 ) ), count( preg_grep( '/^hcban/', array_column( $r['hlavne'], 'id' ) ) ), $zoz( 1 )[0]['ok'] ) ); over( 'karta banky má misie', array( 'Noc kolkov', 'Posledné koruny', 'Tri bane, jeden trezor' ), array_column( $r['misie'], 'n' ) );
$prijmi = function ( $id, $u = 1 ) use ( $H, $men ) { $GLOBALS['UID'] = $u; $r = rest( array( 'akcia' => 'prijat', 'druh' => 'naklad', 'zac' => array_search( $H['hlavne'][ $id ]['zac'], $men, true ), 'ciel' => array_search( $H['hlavne'][ $id ]['ciel'], $men, true ), 'co' => 'zlato', 'vlastna' => $id, 'obt' => 'lahka', 'plan' => time() * 1000 + 3600000 ) ); return is_wp_error( $r ) ? $r->m : $r['id']; };
$hotovo = function ( $i, $id, $u = 1 ) use ( $H, $men, $st, $wpdb ) { $GLOBALS['UID'] = $u; $c = $st[ array_search( $H['hlavne'][ $id ]['ciel'], $men, true ) ]; $wpdb->query( "UPDATE wp_mytn_misie SET start = 1000 WHERE id = $i" ); $wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'data' => json_encode( array( 'x' => $c[1] / 1e7, 'y' => $c[2] / 1e7, 'v' => 0, 'voz' => array( 'GBQ' ) ) ), 'cas' => time() * 1000 ) ); $r = rest( array( 'akcia' => 'hotovo', 'id' => $i, 'prace' => 2 ) ); return is_wp_error( $r ) ? $r->m : $r; };
$dvojica = function ( $a, $b, $rola = 'strazca' ) { foreach ( array( $a => $b, $b => $a ) as $x => $y ) { mytn_spol_uloz( $x, array( 's' => $y, 'vodic' => $a, 'rola' => $rola, 'od' => time() * 1000, 'cis' => 5, 'st' => array(), 'voz' => 0 ) ); } };
over( 'bez podielu ju server neprijme', true, str_contains( $prijmi( 'hcban1', 3 ), 'aspoň 25 %' ) );
$i = $prijmi( 'hcban1' ); over( 'Noc kolkov ide aj sám, odmena 9 000', array( true, 9000 ), array( is_int( $i ), (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_misie WHERE id = ' . (int) $i ) ) );
over( 'tretia bez strážcu nie', true, str_contains( $prijmi( 'hcban3' ), 'nemôžeš hrať sám' ) );
$dvojica( 2, 1 ); over( 'vodičovi stačí podiel strážcu, len pri tretej', array( array( 'hcban3' ), true ), array( $pon( 2 ), is_int( $i = $prijmi( 'hcban3', 2 ) ) ) );
$km = (int) $wpdb->get_var( "SELECT km FROM wp_mytn_misie WHERE id = $i" ); over( 'trasa ide cez Kremnicu a Žilinu', true, $km > 295 && $km < 310 ); echo "     $km km, priamo ", mytn_trasa_km( array_search( 'Hronská Dúbrava', $men, true ), array_search( 'Bratislava hlavná stanica', $men, true ) ), " km\n";
$a = function ( $u, $x, $k ) { $GLOBALS['UID'] = $u; $r = rest( array( 'akcia' => $x, 'i' => $k ) ); return is_wp_error( $r ) ? $r->m : $r['spol']['kar']; }; foreach ( array( 0, 1, 2 ) as $k ) { $a( 2, 'karstoj', $k ); $v = $a( 1, 'karkrok', $k ); } over( 'tri úlohy strážcu', 7, $v );
$B = function ( $b, $u ) { $GLOBALS['UID'] = $u; $r = mytn_ban_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; }; $B( array( 'akcia' => 'kup', 'bana' => 'kremnica', 'cena' => 1500000 ), 3 ); $B( array( 'akcia' => 'kup', 'bana' => 'hodrusa', 'cena' => 900000 ), 3 ); $B( array( 'akcia' => 'kup', 'bana' => 'pezinok', 'cena' => 1200000 ), 2 );
$p1 = $ma( 1 ); $p3 = $ma( 3 ); $r = $hotovo( $i, 'hcban3', 2 ); over( 'strážca dostane polovicu, zarobia všetky tri bane', array( true, 2 * ( 20000 + 12000 ), 16000, 'Baňa Pod vinicami', true ), array( abs( $ma( 1 ) - $p1 - $r['peniaze'] / 2 ) <= 1, $ma( 3 ) - $p3, $r['bana']['eur'] ?? $r, $r['bana']['n'] ?? '', $r['bana']['moje'] ?? '' ) );
$x = $ma( 3 ); mytn_ban_odviezol( 2, (object) array( 'id' => $i ), array( 'vl' => 'hcban3' ), 0 ); over( 'ten istý vlak nezaplatí druhýkrát', $x, $ma( 3 ) );
$R = mytn_res_odomknutie(); over( 'reštart má cenu, najviac polovicu odmeny', array( true, 4500 ), array( $R['hcban1'] > 0, mytn_res_cena( 'hcban1' ) ) );
$hotovo( $prijmi( 'hcban1' ), 'hcban1' ); delete_user_meta( 1, 'mytn_spol' ); $r = $P( array( 'akcia' => 'predaj', 'ks' => 1, 'cena' => 1000000 ) ); over( 'po predaji sa zamknú', array(), $pon( 1 ) );
// podiel banky predaný inému hráčovi cez Obchod (includes/obchod.php)
$P( array( 'akcia' => 'kup', 'ks' => 2, 'cena' => 2500000 ) ); $O = function ( $b, $u ) { $GLOBALS['UID'] = $u; $r = mytn_obchod_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 5000000, xp = 5000' ); $nova = array( 'akcia' => 'ponuka', 'druh' => 'cbanka', 'vec' => 'cbanka', 'ks' => 1, 'cena' => 1250000 ); $x = $O( $nova, 1 ); over( 'čerstvo kúpený podiel sa hráčovi predať nedá', true, is_string( $x ) ); echo "     $x\n";
$wpdb->query( 'UPDATE wp_mytn_cbanka SET cas = cas - 172800' ); $x = $O( $nova, 1 ); over( 'ponuka na 25 % banky', 'Podiel 25 % Centrálna banka', $wpdb->get_var( 'SELECT popis FROM wp_mytn_obchod' ) ?: $x );
$x = $O( array( 'akcia' => 'prijmi', 'id' => (int) $wpdb->get_var( 'SELECT MAX(id) FROM wp_mytn_obchod' ), 'cena' => 1250000 ), 3 ); over( 'podiel aj misie má kupujúci, predávajúcemu ostalo 25 %', array( 25, 25, 3, 3750000 ), array( mytn_cb_ma( 1 ), mytn_cb_ma( 3 ), count( $pon( 3 ) ), $ma( 3 ) ) ); if ( is_string( $x ) ) { echo $x; }
over( 'predávajúcemu prišla cena bez 2 % poplatku', 6225000, $ma( 1 ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
