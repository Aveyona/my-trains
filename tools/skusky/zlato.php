<?php
// Misie so zlatom na serveri: drahý podiel v Kremnici, odomknutie, dvojica so strážcom, úlohy strážcu a zisk majiteľov z vlaku. php tools/skusky/zlato.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX p1 ON wp_mytn_podiely (st, c)' ); $wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
foreach ( $INIT[20] as $f ) { if ( str_contains( ( new ReflectionFunction( $f ) )->getFileName(), 'zlato.php' ) ) { $f(); $f(); } }
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 1000000, xp = 0 WHERE user_id = $u" ); }
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_pod_rest( new WP_REST_Request( $b + array( 'st' => 'Kremnica' ) ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$H  = mytn_misie_moje(); $z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-zlato.json' ), true ); $men = array_column( $st, 0 );
over( 'sedem misií a 18 úloh sa pridalo celých', array( 7, 18, true ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_column( $z['hlavne'], 't' ) === array_column( $H['hlavne'], 't' ) && array_column( $z['bocne'], 't' ) === array_column( $H['bocne'], 't' ) && array_column( $z['hlavne'], 'ciel' ) === array_column( $H['hlavne'], 'ciel' ) ) );
over( 'história je pri každej misii stanice a len pri nej', MYTN_ZLATO_DVAJA, array_values( preg_grep( '/^hzlato/', array_keys( json_decode( file_get_contents( MYTN_DIR . 'data/historia.json' ), true ) ) ) ) );
$K = array_column( mytn_pod_stanice(), null, 'n' )['Kremnica']; over( '1 % za 10 000 €', array( 10000, array( 10, 100 ) ), array( $K['c'], $K['zl'] ) );
$pon = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( preg_grep( '/^hzlato/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ) : 0;
over( 'bez podielu len bežné misie', MYTN_ZLATO_BEZNE, $pon( 1 ) );
$F = array_values( array_filter( mytn_misie_stanic_cfg( 1 ), fn( $q ) => 'hzlato5' === $q['id'] ) )[0]; over( 'v zozname stanice je zamknutá', array( 'Kremnica', false, 'specialna', 2 ), array( $F['st'], $F['ok'], $F['typ'], $F['hraci'] ) ); over( 'pri zamknutej je cena podielu', array( 'st', 'Kremnica', 100000, 10 ), $F['kup'] ?? 0 );
over( 'stará cena neplatí', true, str_contains( $P( array( 'akcia' => 'kup', 'ks' => 9, 'cena' => 1719 ) ), 'Potvrď' ) );
$P( array( 'akcia' => 'kup', 'ks' => 9, 'cena' => 90000 ) ); over( '9 % nestačí', array( 910000, MYTN_ZLATO_BEZNE ), array( $ma(), $pon( 1 ) ) );
$r = $P( array( 'akcia' => 'kup', 'ks' => 1, 'cena' => 10000 ) ); over( '10 % odomkne misie aj v odpovedi', array( 900000, 6, 6 ), array( $ma(), count( $pon( 1 ) ), count( preg_grep( '/^hzlato/', array_column( $r['hlavne'], 'id' ) ) ) ) );
$prijmi = function ( $id, $u = 1 ) use ( $H, $men ) { $GLOBALS['UID'] = $u; $r = rest( array( 'akcia' => 'prijat', 'druh' => 'naklad', 'zac' => array_search( $H['hlavne'][ $id ]['zac'], $men, true ), 'ciel' => array_search( $H['hlavne'][ $id ]['ciel'], $men, true ), 'co' => 'zlato', 'vlastna' => $id, 'obt' => 'lahka', 'plan' => time() * 1000 + 3600000 ) ); return is_wp_error( $r ) ? $r->m : $r['id']; };
$hotovo = function ( $i, $id, $u = 1 ) use ( $H, $men, $st, $wpdb ) { $GLOBALS['UID'] = $u; $c = $st[ array_search( $H['hlavne'][ $id ]['ciel'], $men, true ) ]; $wpdb->query( "UPDATE wp_mytn_misie SET start = 1000 WHERE id = $i" ); $wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'data' => json_encode( array( 'x' => $c[1] / 1e7, 'y' => $c[2] / 1e7, 'v' => 0, 'voz' => array( 'GBQ' ) ) ), 'cas' => time() * 1000 ) ); $r = rest( array( 'akcia' => 'hotovo', 'id' => $i, 'prace' => 2 ) ); return is_wp_error( $r ) ? $r->m : $r; };
$dvojica = function ( $a, $b, $rola = 'strazca' ) { foreach ( array( $a => $b, $b => $a ) as $x => $y ) { mytn_spol_uloz( $x, array( 's' => $y, 'vodic' => $a, 'rola' => $rola, 'od' => time() * 1000, 'cis' => 5, 'st' => array(), 'voz' => 0 ) ); } };
over( 'sám misiu stanice nezačne', true, str_contains( $prijmi( 'hzlato4' ), 'nemôžeš hrať sám' ) );
$dvojica( 1, 2, 'vypravca' ); $prijmi( 'hzlato4' ); over( 'výpravcovi misia zmení prácu na strážcu', 'strazca', mytn_spol( 1, (int) round( microtime( true ) * 1000 ) )['rola'] ?? '' );
$dvojica( 2, 1 ); over( 'podiel má strážca, vodič misiu vidí a prijme', array( 6, true ), array( count( $pon( 2 ) ), is_int( $prijmi( 'hzlato4', 2 ) ) ) );
$dvojica( 2, 3 ); over( 'bez podielu u oboch nie', array( 3, true ), array( count( $pon( 2 ) ), str_contains( $prijmi( 'hzlato4', 2 ), 'aspoň 10 %' ) ) );
$i = $prijmi( 'hzlato1', 3 ); $r = $hotovo( $i, 'hzlato1', 3 ); over( 'percentá kúpené dnes ešte nezarobia', array( 900000, 0 ), array( $ma(), $r['zlato'] ?? $r ) );
$wpdb->query( "UPDATE wp_mytn_podiely SET cas = cas - 172800" ); $wpdb->query( 'DELETE FROM wp_mytn_pohyby' );
$i = $prijmi( 'hzlato2', 3 ); $r = $hotovo( $i, 'hzlato2', 3 ); over( 'cudzí vlak zarobí majiteľovi 2 × 10 × 100 €, je to živý hráč', array( 902000, 0 ), array( $ma(), $r['zlato'] ?? $r ) );
over( 'ten istý vlak druhýkrát nič', array( 0, 902000 ), array( mytn_zlato_odviezol( 3, (object) array( 'id' => $i ), array( 'vl' => 'hzlato2' ) ), $ma() ) );
over( 'iná misia nič', 0, mytn_zlato_odviezol( 1, (object) array( 'id' => 999 ), array( 'vl' => 'hfarma1' ) ) );
update_user_meta( 3, 'mytn_cheat', 1 ); mytn_zlato_odviezol( 3, (object) array( 'id' => 998 ), array( 'vl' => 'hzlato1' ) ); over( 'jazda s podvodom nič', 902000, $ma() );
$dvojica( 1, 2 ); $i = $prijmi( 'hzlato5' ); $a = function ( $u, $x, $k ) { $GLOBALS['UID'] = $u; $r = rest( array( 'akcia' => $x, 'i' => $k ) ); return is_wp_error( $r ) ? $r->m : $r['spol']['kar']; };
over( 'strážca čaká na zastavenie', 'Počkaj, kým vlak zastaví.', $a( 2, 'karkrok', 0 ) ); over( 'vodič úlohu strážcu neurobí', 'Túto úlohu robí strážca.', $a( 1, 'karkrok', 0 ) );
foreach ( array( 0, 1, 2 ) as $k ) { $a( 1, 'karstoj', $k ); $v = $a( 2, 'karkrok', $k ); } over( 'tri úlohy hotové', 7, $v );
$p2 = $ma( 2 ); $p1 = $ma(); $r = $hotovo( $i, 'hzlato5' ); over( 'strážca dostane polovicu odmeny, vodič aj zisk z podielu', array( 100, true, 1000 ), array( $r['spol']['podiel'] ?? $r, abs( $ma( 2 ) - $p2 - $r['peniaze'] / 2 ) <= 1, $r['zlato'] ) );
$b = mytn_biznis( 1 ); over( 'Môj biznis ráta zisk z vlakov k bežnému zisku stanice', array( 3000 + ( $r['stanice'] ), true ), array( $b['maj'][0]['zar'], end( $b['dni'] )[2] >= 2000 ) );
$P( array( 'akcia' => 'predaj', 'ks' => 1, 'cena' => 8000 ) ); over( 'po predaji pod 10 % sa misie zamknú', MYTN_ZLATO_BEZNE, ( function () use ( $pon ) { delete_user_meta( 1, 'mytn_spol' ); return $pon( 1 ); } )() );
// zlatá baňa
$B = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_ban_rest( new WP_REST_Request( $b + array( 'bana' => 'kremnica' ) ) ); return is_wp_error( $r ) ? $r->m : $r; };
$dat = array( 'vl' => 'hzlato3' ); $mi = fn( $i ) => (object) array( 'id' => $i ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 1600000 WHERE user_id < 3' ); update_user_meta( 3, 'mytn_cheat', 0 );
over( 'voľná baňa nikomu nezarobí', null, mytn_ban_odviezol( 2, $mi( 700 ), $dat, 9000 ) );
over( 'iná cena neprejde', true, str_contains( $B( array( 'akcia' => 'kup', 'cena' => 1 ) ), 'Potvrď' ) );
over( 'bez peňazí nie', 'Na účte nemáš dosť peňazí.', $B( array( 'akcia' => 'kup', 'cena' => 1500000 ), 3 ) );
$r = $B( array( 'akcia' => 'kup', 'cena' => 1500000 ) ); over( 'kúpa: moja, plná, zaplatená', array( true, 3, 100000 ), array( $r['bane'][0]['ja'], $r['bane'][0]['z'], $ma() ) );
$wpdb->query( 'CREATE UNIQUE INDEX b1 ON wp_mytn_bane (bana, user_id)' ); $r = $B( array( 'akcia' => 'kup', 'cena' => 1500000 ), 2 ); over( 'druhý hráč kúpi tú istú baňu za plnú cenu', array( true, 3, 100000, array( false, true ) ), array( $r['bane'][0]['ja'], $r['bane'][0]['z'], $ma( 2 ), array_column( $r['bane'][0]['v'], 1 ) ) );
over( 'ten istý hráč druhýkrát nie', array( 'Táto baňa je už tvoja.', 1700000 ), ( function () use ( $wpdb, $B, $ma ) { $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 1700000 WHERE user_id = 2' ); $r = array( $B( array( 'akcia' => 'kup', 'cena' => 1500000 ), 2 ), $ma( 2 ) ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000 WHERE user_id = 2' ); return $r; } )() );
over( 'misie so zlatom má každý majiteľ', array( true, true, false ), array( mytn_ban_ma( 1, 'kremnica' ), mytn_ban_ma( 2, 'kremnica' ), mytn_ban_ma( 3, 'kremnica' ) ) );
$r = mytn_ban_odviezol( 3, $mi( 690 ), $dat, 9000 ); over( 'jeden vlak zaplatí obom majiteľom, príplatok je jeden', array( 140000, 140000, 900 ), array( $ma(), $ma( 2 ), $r['pr'] ) ); $x = mytn_ban_odviezol( 3, $mi( 690 ), $dat, 9000 ); over( 'ten istý vlak nezaplatí druhýkrát', array( 140000, 140000 ), array( $ma(), $ma( 2 ) ) );
over( 'správca: kto baňu má, druhú nedostane; odoberie sa len vybranému', array( false, array( true, 0 ), null, true ), array( mytn_ban_admin_prevod( 'kremnica', 1, 2 ), mytn_ban_admin_odober( 'kremnica', 2, false ), mytn_ban_riadok( 'kremnica', 2 ), (bool) mytn_ban_riadok( 'kremnica', 1 ) ) );
$wpdb->query( 'UPDATE wp_mytn_bane SET od = 1, zar = 0, vlaky = 0' ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000 WHERE user_id = 1' ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 1600000 WHERE user_id = 2' );
$r = mytn_ban_odviezol( 2, $mi( 701 ), $dat, 9000 ); over( 'cudzí vlak: majiteľ 2 × 20 000, rušňovodič 10 %', array( 140000, 1600900, array( 'n' => 'Baňa Zlatá žila', 'pr' => 900, 'moje' => false, 'eur' => 40000 ) ), array( $ma(), $ma( 2 ), $r ) );
over( 'zlato do Kremnice nie je z tejto bane', null, mytn_ban_odviezol( 2, $mi( 702 ), array( 'vl' => 'hzlato1' ), 3000 ) );
mytn_ban_odviezol( 1, $mi( 703 ), $dat, 0 ); mytn_ban_odviezol( 2, $mi( 704 ), $dat, 0 ); over( 'štvrtý vlak už nemá čo odviezť', array( null, 200000, 0 ), array( mytn_ban_odviezol( 2, $mi( 705 ), $dat, 9000 ), $ma(), $B( array( 'akcia' => 'stav' ) )['bane'][0]['z'] ) );
$wpdb->query( 'UPDATE wp_mytn_bane SET od = od - 43200' ); over( 'po 12 hodinách pribudne jeden náklad', 1, $B( array( 'akcia' => 'stav' ) )['bane'][0]['z'] );
$i = $prijmi( 'hzlato3', 2 ); $r = $hotovo( $i, 'hzlato3', 2 ); over( 'skutočná misia vyplatí majiteľa', array( 40000, 240000 + 1800 ), array( $r['bana']['eur'] ?? $r, $ma() ) );
$b = array_values( array_filter( mytn_biznis( 1 )['maj'], fn( $q ) => 'bana' === $q['k'] ) )[0]; over( 'Môj biznis vidí baňu', array( 1500000, 140000, 4, 750000 ), array( $b['plat'], $b['zar'], $b['ks'], $b['predaj'] ) );
over( 'predať ju môže len majiteľ', 'Táto baňa ti nepatrí.', $B( array( 'akcia' => 'predaj', 'cena' => 750000 ), 2 ) ); $p1 = $ma(); $r = $B( array( 'akcia' => 'predaj', 'cena' => 750000 ) ); over( 'predaj vráti polovicu', array( 750000, array() ), array( $ma() - $p1, $r['bane'][0]['v'] ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
