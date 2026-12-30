<?php
/**
 * Spoločná ruleta v Ružomberku na serveri: vstup, stropy, výplaty, viac hráčov v jednom kole, stratená odpoveď, odchod pred výsledkom, stávka na vlak. php tools/skusky/herna.php
 * MYSQL="mysql:unix_socket=/cesta/k.sock;dbname=skuska" [MYSQL_UZ=root]: navyše viac procesov naraz na prázdnej skúšobnej databáze MariaDB, tabuľky wp_* v nej zmaže.
 */
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
function user_can( $u, $p ) { return false; }
$CAS = 1000000 * 45000; // skúška si čas kôl posúva sama
function mytn_herna_cas() { return $GLOBALS['CAS']; }
$KDE = null;
function mytn_cestujuci_kde( $u ) { return $GLOBALS['KDE']; }
require __DIR__ . '/server-zaklad.php'; require __DIR__ . '/herna-pozvanky.php';
if ( ! function_exists( 'mytn_herna_rest' ) ) { require MYTN_DIR . 'includes/herna.php'; }
$MA = getenv( 'MYSQL' );
class Maria extends DB {
	function __construct() { $this->p = new PDO( getenv( 'MYSQL' ), getenv( 'MYSQL_UZ' ) ?: 'root', getenv( 'MYSQL_HESLO' ) ?: '' ); $this->p->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION ); }
	function query( $q ) { $this->last_error = ''; try { return $this->p->exec( $q ); } catch ( Exception $e ) { $this->last_error = $e->getMessage(); echo 'SQL: ', $e->getMessage(), "\n"; return false; } }
}
if ( 'proces' === ( $argv[1] ?? '' ) ) { // jedna požiadavka z mnohých naraz: proces ČAS ÚKON HRÁČ
	$wpdb = new Maria(); time_sleep_until( (float) $argv[2] ); $u = (int) $argv[4]; $GLOBALS['UID'] = $u;
	if ( 'stavka' === $argv[3] ) { mytn_herna_stav_kolo( $u, 1000000, array( 'cervena' => 500 ) ); } elseif ( 'den' === $argv[3] ) { mytn_herna_vklad( $u, 500, 'Ruleta', 'x-' . $argv[5] ); } else { $CAS += 32000; $n = mytn_herna_cislo( 1000000 ); mytn_herna_vyrovnaj(); echo "cislo $n\n"; }
	exit;
}
mytn_herna_install(); foreach ( array( 'wp_mytn_herna (user_id)', 'wp_mytn_herna_dni (den, user_id)', 'wp_mytn_herna_kola (kolo)', 'wp_mytn_herna_stavky (kolo, user_id)', 'wp_mytn_pohyby (raz)' ) as $i => $x ) { $wpdb->query( "CREATE UNIQUE INDEX IF NOT EXISTS hx$i ON $x" ); }
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_herna_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $GLOBALS['wpdb']->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$h  = fn( $c, $u = 1 ) => $GLOBALS['wpdb']->get_var( "SELECT $c FROM wp_mytn_herna WHERE user_id = $u" );
$K  = fn() => intdiv( $GLOBALS['CAS'], 45000 );
$dalej = function () { $GLOBALS['CAS'] = ( intdiv( $GLOBALS['CAS'], 45000 ) + 1 ) * 45000 + 1000; }; // začiatok ďalšieho kola
$los = function ( $n = null ) use ( $wpdb, $K ) { $GLOBALS['CAS'] = $K() * 45000 + 32000; if ( null !== $n ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_herna_kola (kolo, cislo) VALUES ({$K()}, $n)" ); } };
$S  = fn( $s, $u = 1 ) => $P( array( 'akcia' => 'stavka', 'kolo' => $K(), 'stavky' => $s ), $u );
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 1000000 WHERE user_id = $u" ); }
$dalej();
// kto smie k stolu
over( 'bez príchodu dverami sa staviť nedá', 'Najprv vojdi do herne dverami v stanici Ružomberok.', $S( array( 'cervena' => 100 ) ) );
over( 'bez príchodu dverami ani stôl nevidno', 'Najprv vojdi do herne dverami v stanici Ružomberok.', $P( array( 'akcia' => 'stav' ) ) );
$KDE = ''; over( 'vo vlaku alebo inde', true, str_contains( $P( array( 'akcia' => 'vstup' ) ), 'len pešo v stanici Ružomberok' ) );
$KDE = 'Kraľovany'; over( 'pešo v inej stanici', true, str_contains( $P( array( 'akcia' => 'vstup' ) ), 'len pešo' ) );
$KDE = 'Ružomberok'; over( 'pešo v Ružomberku', 5000, $P( array( 'akcia' => 'vstup' ) )['nast']['cislo'] );
$KDE = null; over( 'server polohu nevie, dnu nepustí', true, str_contains( $P( array( 'akcia' => 'vstup' ), 2 ), 'Server nevie' ) ); $KDE = 'Ružomberok'; $P( array( 'akcia' => 'vstup' ), 2 ); $P( array( 'akcia' => 'vstup' ), 3 );
$P( array( 'akcia' => 'odchod' ), 3 ); over( 'po odchode sa staviť nedá', 'Najprv vojdi do herne dverami v stanici Ružomberok.', $S( array( 'cervena' => 100 ), 3 ) ); $P( array( 'akcia' => 'vstup' ), 3 );
// pozvánky: 1 je v herni, 4 v hre, 5 mimo hry
$P( array( 'akcia' => 'vstup' ) ); $sp = fn( $t, $k ) => $GLOBALS['wpdb']->get_row( "SELECT * FROM wp_mytn_spravy WHERE typ = '$t' AND komu = $k ORDER BY id DESC LIMIT 1" ); $poz = fn( $k, $u = 1 ) => $P( array( 'akcia' => 'pozvi', 'komu' => $k ), $u ); $odp = fn( $id, $u, $ano, $hned = 0 ) => $P( array( 'akcia' => 'odpoved', 'pozvanka' => (int) $id, 'ano' => $ano, 'hned' => $hned ), $u );
$wpdb->query( 'INSERT INTO wp_mytn_hraci (user_id, cas, data) VALUES (4, ' . ( (int) ( microtime( true ) * 1000 ) + 100000 ) . ", '{}')" );
over( 'pozýva len ten, kto je v herni', true, str_contains( $poz( 4, 5 ), 'Najprv vojdi' ) ); over( 'seba nepozve', 'Tohto hráča nemožno pozvať.', $poz( 1 ) ); over( 'hráč mimo hry', true, str_contains( $poz( 5 ), 'nie je v hre' ) ); over( 'pozvánka odišla', array( 'ok' => true ), $poz( 4 ) ); over( 'druhá hneď po nej nie', 'Tohto hráča si už pozval. Znova ho môžeš pozvať o 15 min.', $poz( 4 ) );
$id = $sp( 'herpozvi', 4 )->id; over( 'cudziu neprijme', 'Pozvánka už neplatí.', $odp( $id, 2, 1 ) ); over( 'prijme aj ten, kto v herni nie je', array( 'ok' => true ), $odp( $id, 4, 1, 1 ) ); over( 'druhý raz nie', 'Pozvánka už neplatí.', $odp( $id, 4, 1 ) ); over( 'pozývajúci dostane odpoveď', array( 4, '1' ), array( (int) $sp( 'herano', 1 )->od, $sp( 'herano', 1 )->text ) ); over( 'ani po odpovedi ho hneď nepozve znova', true, str_contains( $poz( 4 ), 'už pozval' ) );
$TR = array(); $poz( 4 ); $odp( $sp( 'herpozvi', 4 )->id, 4, 0 ); over( 'odmietnutie', 4, (int) $sp( 'hernie', 1 )->od ); update_user_meta( 4, 'mytn_stlmeni', ',1,' ); $TR = array(); over( 'kto ma stlmil, toho nepozvem', 'Tohto hráča nemožno pozvať.', $poz( 4 ) ); delete_user_meta( 4, 'mytn_stlmeni' ); $TR = array( 'mytn_herpozvy_1' => 10 ); over( 'strop za hodinu', true, str_contains( $poz( 4 ), 'priveľa' ) ); $TR = array(); $P( array( 'akcia' => 'vstup' ), 2 ); over( 'kto je v herni, toho nepozýva', true, str_contains( $poz( 2 ), 'už v herni je' ) );
// výplaty a neplatné stávky
$zl = array(); foreach ( array_merge( array_map( fn( $n ) => 'n' . $n, range( 0, 36 ) ), array( 't1', 't2', 't3', 's1', 's2', 's3', 'cervena', 'cierna', 'parne', 'neparne', 'male', 'velke' ) ) as $p ) { $s = 0; for ( $n = 0; $n < 37; $n++ ) { $s += mytn_herna_nasobok( $p, $n ); } if ( 36 !== $s ) { $zl[ $p ] = $s; } }
over( 'každé pole má súčet výplat 36 z 37', array(), $zl );
over( 'konkrétne výplaty', array( 36, 3, 3, 2, 0, 0, 2 ), array( mytn_herna_nasobok( 'n17', 17 ), mytn_herna_nasobok( 't2', 13 ), mytn_herna_nasobok( 's3', 36 ), mytn_herna_nasobok( 'cierna', 17 ), mytn_herna_nasobok( 'parne', 0 ), mytn_herna_nasobok( 'cierna', 0 ), mytn_herna_nasobok( 'velke', 19 ) ) );
foreach ( array( array( 'n37' => 10 ), array( 'n5' => 5 ), array( 'n5' => 15 ), array( 'n5' => -10 ), array( 'n5' => '10' ), array( 'x' => 10 ), array( 'n05' => 10 ) ) as $s ) { over( 'neplatná stávka ' . json_encode( $s ), 'Táto stávka neplatí.', $S( $s ) ); }
over( 'strop na číslo', 'Na jedno číslo môžeš staviť najviac 5 000 €.', $S( array( 'n5' => 5010 ) ) );
over( 'strop na kolo', 'V jednom kole môžeš staviť spolu najviac 50 000 €.', $S( array( 'cervena' => 50000, 'n5' => 10 ) ) );
over( 'bez stávky', 'Najprv polož stávku.', $S( array() ) );
over( 'chybné stávky nič nestrhli', array( 1000000, 0 ), array( $ma(), (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_herna_stavky' ) ) );
// jedno kolo, traja hráči
$r = $S( array( 'cervena' => 100, 'n7' => 10 ) ); over( 'stávka platí, číslo ešte neexistuje', array( 999890, null, 0 ), array( $r['profil']['peniaze'], $r['cislo'], (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_herna_kola WHERE kolo = {$K()}" ) ) );
over( 'tá istá stávka znova (stratená odpoveď) nič nestrhne', 999890, $S( array( 'cervena' => 100, 'n7' => 10 ) )['profil']['peniaze'] );
over( 'ani iná v tom istom kole', 999890, $S( array( 'cierna' => 500 ) )['profil']['peniaze'] );
$S( array( 'cierna' => 200 ), 2 ); $r = $P( array( 'akcia' => 'stav' ), 3 );
over( 'tretí hráč vidí stôl aj stávky ostatných', array( array( 'Hráč 3', true, 0, '{}' ), array( 'Hráč 2', false, 200, '{"cierna":200}' ), array( 'Hráč 1', false, 110, '{"cervena":100,"n7":10}' ) ), array_map( fn( $x ) => array( $x['m'], $x['ja'], $x['e'], json_encode( $x['s'] ) ), $r['stol'] ) );
$c = $CAS; $CAS = $K() * 45000 + 30000; over( 'po 30 sekundách sú stávky uzavreté', 'Stávky v tomto kole sú už uzavreté. Skús ďalšie kolo.', $S( array( 'cervena' => 100 ), 3 ) ); over( 'medzi uzavretím a losovaním číslo nikde nie je', array( null, 0 ), array( $P( array( 'akcia' => 'stav' ) )['cislo'], (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_herna_kola WHERE kolo = {$K()}" ) ) );
$los( 7 ); $a = $P( array( 'akcia' => 'stav' ), 3 ); $b = $P( array( 'akcia' => 'stav' ), 2 ); $d = $P( array( 'akcia' => 'stav' ), 1 );
over( 'všetci vidia to isté číslo a výhry', array( 7, 7, 7, array( 0, 560 ) ), array( $a['cislo'], $b['cislo'], $d['cislo'], array( $a['stol'][1]['v'], $a['stol'][2]['v'] ) ) );
over( 'peniaze po kole', array( 999890 + 560, 999800, 1000000 ), array( $ma( 1 ), $ma( 2 ), $ma( 3 ) ) );
$P( array( 'akcia' => 'stav' ) ); mytn_herna_vyrovnaj(); $dalej(); mytn_herna_vyrovnaj(); over( 'výhra sa druhýkrát nevyplatí', 999890 + 560, $ma() );
over( 'stávka do minulého kola neprejde', 'Stávky v tomto kole sú už uzavreté. Skús ďalšie kolo.', $P( array( 'akcia' => 'stavka', 'kolo' => $K() - 1, 'stavky' => array( 'cervena' => 100 ) ), 3 ) );
over( 'ani do budúceho', 'Stávky v tomto kole sú už uzavreté. Skús ďalšie kolo.', $P( array( 'akcia' => 'stavka', 'kolo' => $K() + 1, 'stavky' => array( 'cervena' => 100 ) ), 3 ) );
// odchod pred výsledkom a pád servera
$S( array( 'cervena' => 100 ), 2 ); $P( array( 'akcia' => 'odchod' ), 2 ); $m = $ma( 2 ); $los( 7 ); $P( array( 'akcia' => 'stav' ), 1 ); over( 'kto odišiel, dostane výhru aj bez návratu', $m + 200, $ma( 2 ) ); $P( array( 'akcia' => 'vstup' ), 2 );
$dalej(); $m = $ma( 3 ); $S( array( 'cervena' => 100 ), 3 ); $wpdb->query( "UPDATE wp_mytn_herna_stavky SET stav = 0 WHERE user_id = 3 AND kolo = {$K()}" ); $wpdb->query( 'UPDATE wp_mytn_herna_dni SET prehra = prehra - 100 WHERE user_id = 3' ); $los( 7 ); $P( array( 'akcia' => 'stav' ), 1 ); over( 'pád po zaplatení: stávka sa uzná a výhra vyplatí', $m + 100, $ma( 3 ) );
$dalej(); $wpdb->query( "INSERT INTO wp_mytn_herna_stavky (kolo, user_id, den, eur, stavky) VALUES ({$K()}, 3, '2026-01-01', 100, '{\"cervena\":100}')" ); $los( 7 ); $m = $ma( 3 ); for ( $i = 0; $i < 7; $i++ ) { $dalej(); $P( array( 'akcia' => 'stav' ), 1 ); } over( 'pád pred zaplatením: nezaplatená stávka nič nevyhrá a zmizne', array( $m, 0 ), array( $ma( 3 ), (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_herna_stavky WHERE stav < 2' ) ) );
// veľa kôl, súčty
$z = $ma(); $nes = 0; $c = array_fill( 0, 37, 0 ); for ( $i = 0; $i < 400; $i++ ) { $dalej(); $r = $S( array( 'neparne' => 100, 'n0' => 10 ) ); if ( ! is_array( $r ) ) { $wpdb->query( 'UPDATE wp_mytn_herna SET prehra = 0' ); continue; } $los(); $r = $P( array( 'akcia' => 'stav' ) ); ++$c[ $r['cislo'] ]; $z += ( 0 === $r['cislo'] ? 360 : 0 ) + ( $r['cislo'] % 2 ? 200 : 0 ) - 110; $nes += (int) ( $z !== $r['profil']['peniaze'] ); }
over( '400 kôl: zostatok sedí po každom', 0, $nes );
over( 'súčet pohybov = zmena zostatku', $ma() - 1000000, (int) $wpdb->get_var( 'SELECT SUM(suma) FROM wp_mytn_pohyby WHERE user_id = 1' ) );
over( 'vsadené a vyhraté v riadku', $ma() - 1000000, (int) $h( 'vyhrate - vsadene' ) );
$dnes = mytn_ms_datum( time() * 1000 ); $x = mytn_herna_prehry( $dnes ); over( 'čistá prehra dňa pre majiteľov stanice', array( 1000000 - $ma( 1 ), 1000000 - $ma( 2 ), 1000000 - $ma( 3 ) ), array( $x[1], $x[2], $x[3] ) );
update_option( 'mytn_testeri', array( 1, 2, 3 ) ); over( 'skúšobné účty sa nerátajú', array(), mytn_herna_prehry( $dnes ) ); update_option( 'mytn_testeri', array() ); over( 'iný deň je prázdny', array(), mytn_herna_prehry( '2020-01-01' ) );
// bez denného stropu, najvyššia stávka viacerých hráčov v jednom kole, výplata raz, rezerva
$dalej(); $wpdb->query( 'UPDATE wp_mytn_herna SET prehra = 900000' ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 1000000' ); foreach ( array( 1, 2, 3 ) as $u ) { $P( array( 'akcia' => 'vstup' ), $u ); $S( 3 === $u ? array( 'cierna' => 50000 ) : array( 'cervena' => 45000, 'n7' => 5000 ), $u ); }
over( 'po veľkej prehre sa dá hrať ďalej, strhnutých 50 000 €', array( 950000, 950000, 950000 ), array( $ma( 1 ), $ma( 2 ), $ma( 3 ) ) ); $los( 7 ); for ( $i = 0; $i < 3; $i++ ) { foreach ( array( 1, 2, 3 ) as $u ) { $P( array( 'akcia' => 'stav' ), $u ); } mytn_herna_vyrovnaj(); }
over( 'vysoká výhra príde každému raz', array( 1220000, 1220000, 950000 ), array( $ma( 1 ), $ma( 2 ), $ma( 3 ) ) ); $dalej();
$wpdb->query( "UPDATE wp_mytn_herna SET den = '2020-01-01'" ); $P( array( 'akcia' => 'stav' ) ); over( 'nový deň sa ráta od nuly', 0, (int) $h( 'prehra' ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 5050 WHERE user_id = 1' );
over( 'posledných 5 000 € sa nedá staviť', array( true, 5050 ), array( str_contains( $S( array( 'cervena' => 60 ) ), 'staviť nedajú' ), $ma() ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000 WHERE user_id = 1' );
// stávka na vlak
$g = fn() => (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_garaz WHERE user_id = 1' );
over( 'vlak: treba tri čísla', 'Vyber tri čísla od 0 do 36.', $P( array( 'akcia' => 'vlak', 'tipy' => array( 1, 2, 37 ) ) ) );
$r = $P( array( 'akcia' => 'vlak', 'tipy' => array( 7, 8, 9 ) ) ); over( 'vlak: vklad 10 €, platí od tohto kola', array( array( 7, 8, 9 ), 0, $K(), 99990 ), array( $r['tipy'], $r['trafene'], $r['odkola'], $ma() ) );
over( 'vlak: druhá naraz nejde', 'Stávka na vlak už beží, počkaj, kým sa skončí.', $P( array( 'akcia' => 'vlak', 'tipy' => array( 1, 2, 3 ) ) ) );
$los( 7 ); over( 'vlak: prvé číslo', 1, $P( array( 'akcia' => 'stav' ) )['trafene'] ); $dalej(); $los( 8 ); over( 'vlak: druhé', 2, $P( array( 'akcia' => 'stav' ) )['trafene'] ); $dalej(); $los( 9 ); $r = $P( array( 'akcia' => 'stav', 'garaz' => 1 ) ); $P( array( 'akcia' => 'stav' ) ); over( 'vlak: tretie, vlak raz', array( array(), 4, true, array( '350', 'B', 'B', 'B' ) ), array( $r['tipy'], $g(), isset( $r['garaz'] ), $wpdb->get_col( 'SELECT typ FROM wp_mytn_garaz WHERE user_id = 1 ORDER BY id' ) ) );
$dalej(); $P( array( 'akcia' => 'vlak', 'tipy' => array( 7, 8, 9 ) ) ); $los( 8 ); over( 'vlak: iné číslo stávku ukončí', array( array(), 4 ), array( $P( array( 'akcia' => 'stav' ) )['tipy'], $g() ) );
$dalej(); $CAS = $K() * 45000 + 30500; over( 'vlak: po uzavretí platí od ďalšieho kola', $K() + 1, $P( array( 'akcia' => 'vlak', 'tipy' => array( 1, 2, 3 ) ) )['odkola'] );
$dalej(); $wpdb->query( "UPDATE wp_mytn_herna SET tipy = '4,5,6', trafene = 2, odkola = 0 WHERE user_id = 1" ); $r = $P( array( 'akcia' => 'stav' ) ); over( 'vlak: rozohraná stávka spred spoločnej rulety pokračuje', array( array( 4, 5, 6 ), 2, $K() - 2 ), array( $r['tipy'], $r['trafene'], $r['odkola'] ) ); $los( 6 ); $P( array( 'akcia' => 'stav' ) ); over( 'a dá sa vyhrať', 8, $g() );
// kto kde v budove stojí
$dalej(); $wpdb->query( 'UPDATE wp_mytn_herna SET kdems = 0' ); $kde = fn( $m, $p, $u = 1, $s = 0 ) => $P( array( 'akcia' => 'kde', 'm' => $m, 's' => $s, 'p' => $p ), $u ); $kto = fn( $r ) => is_array( $r ) ? array_map( fn( $q ) => array( $q['id'], $q['s'], $q['p'], $q['e'] ), $r['h'] ) : $r;
over( 'v prázdnej herni nikoho nevidno', array(), $kto( $kde( 'i', array( array( 0, 0, -275, 314 ) ) ) ) ); $S( array( 'cervena' => 50 ), 2 ); $kde( 'i', array( array( 0, 0, -275, 314 ), array( -10, 0, -175, 314 ) ), 2, 1 );
over( 'vidno druhého hráča, jeho cestu, sedenie aj stávku', array( array( 2, 1, array( array( 0, 0, -275, 314 ), array( -10, 0, -175, 314 ) ), 50 ) ), $kto( $kde( 'i', array( array( 0, 0, -275, 314 ) ) ) ) );
over( 'v hale ho nevidno', array(), $kto( $kde( 'h', array( array( 0, 435, 560, 0 ) ), 3 ) ) ); over( 'hala: dvaja sa vidia aj bez vstupu do herne', array( 3 ), array_column( $kde( 'h', array( array( 0, 0, 500, 0 ) ), 4 )['h'], 'id' ) );
foreach ( array( array( 'x', array( array( 0, 0, 0, 0 ) ) ), array( 'i', array() ), array( 'i', array( array( 0, 0, 0 ) ) ), array( 'i', array( array( 0, 0, 0, '1;2' ) ) ), array( 'i', array( array( 9999, 0, 0, 0 ) ) ), array( 'i', array_fill( 0, 9, array( 0, 0, 0, 0 ) ) ) ) as $q ) { over( 'neplatné miesto ' . substr( json_encode( $q ), 0, 30 ), 'Toto miesto neplatí.', $kde( $q[0], $q[1] ) ); }
over( 'do herne cez miesto bez dverí nie', true, str_contains( $kde( 'i', array( array( 0, 0, 0, 0 ) ), 5 ), 'Najprv vojdi' ) ); $P( array( 'akcia' => 'odchod', 'von' => 1 ), 2 ); over( 'po odchode ho nevidno', array(), $kto( $kde( 'i', array( array( 0, 0, 0, 0 ) ) ) ) );
$kde( 'h', array( array( 0, 0, 500, 0 ) ), 4 ); $CAS += 21000; over( 'kto sa 20 s neohlási, toho nevidno', array(), $kto( $kde( 'h', array( array( 0, 0, 500, 0 ) ), 3 ) ) );
echo 'losovanie v 400 kolách, najčastejšie číslo padlo ', max( $c ), "×\n";

if ( $MA ) { // skutočná databáza, požiadavky naraz
	$wpdb = new Maria(); $sch = array(); foreach ( glob( MYTN_DIR . 'includes/*.php' ) as $f ) { preg_match_all( '/CREATE TABLE \{\$(?:wpdb->prefix|p)\}(mytn_\w+) \(.*?\n\)/s', file_get_contents( $f ), $m ); foreach ( $m[0] as $i => $q ) { $sch[ $m[1][ $i ] ] = preg_replace( '/\{\$\w+(->prefix)?\}/', 'wp_', $q ) . ' ENGINE=InnoDB'; } } foreach ( $sch as $n => $q ) { $wpdb->query( "DROP TABLE IF EXISTS wp_$n" ); $wpdb->query( $q ); }
	$naraz = function ( $ukony ) { $t = microtime( true ) + 0.4; $R = array(); foreach ( $ukony as $a ) { $R[] = popen( escapeshellarg( PHP_BINARY ) . ' ' . escapeshellarg( __FILE__ ) . " proces $t $a 2>&1", 'r' ); } $o = array(); foreach ( $R as $p ) { $o[] = trim( stream_get_contents( $p ) ); pclose( $p ); } return $o; };
	$ch = array(); for ( $i = 0; $i < 8; $i++ ) {
		foreach ( array( 'mytn_herna', 'mytn_herna_dni', 'mytn_herna_kola', 'mytn_herna_stavky', 'mytn_profil', 'mytn_pohyby' ) as $n ) { $wpdb->query( "DELETE FROM wp_$n" ); } foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "INSERT INTO wp_mytn_profil (user_id, peniaze, druhy) VALUES ($u, 100000, '{}')" ); }
		$o = $naraz( array( 'stavka 1', 'stavka 1', 'stavka 1', 'stavka 1', 'stavka 2', 'stavka 2', 'stavka 2', 'stavka 2' ) ); $a = array( $ma( 1 ), $ma( 2 ) ); $q = $naraz( array_fill( 0, 8, 'vyplat 1' ) ); $n = (int) $wpdb->get_var( 'SELECT cislo FROM wp_mytn_herna_kola' ); $v = mytn_herna_nasobok( 'cervena', $n ) * 500;
		$s = array( array_filter( $o ), $a, array_values( array_unique( $q ) ), $ma( 1 ), $ma( 2 ), (int) $wpdb->get_var( 'SELECT SUM(prehra) FROM wp_mytn_herna_dni' ) ); if ( $s !== array( array(), array( 99500, 99500 ), array( "cislo $n" ), 99500 + $v, 99500 + $v, 1000 - 2 * $v ) ) { $ch[] = $s; }
	}
	over( 'MariaDB: 8 kôl, dvaja hráči po 4 rovnakých stávkach naraz, potom 8 losovaní a výplat naraz', array(), $ch );
	$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 1200 WHERE user_id = 1' ); $naraz( array_map( fn( $i ) => "den 1 $i", range( 1, 8 ) ) ); over( 'MariaDB: osem vkladov naraz účet do mínusu nedostane', true, $ma() >= 0 );
}
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n"; exit( $zle ? 1 : 0 );
