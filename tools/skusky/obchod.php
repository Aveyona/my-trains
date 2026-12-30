<?php
// Obchodovanie medzi hráčmi a posielanie eur na serveri (includes/obchod.php).
// php tools/skusky/obchod.php                      pravidlá, databáza v pamäti
// MYSQL=/cesta/mysqld.sock php tools/skusky/obchod.php   to isté na skutočnej MariaDB a navyše obchody naraz z viacerých procesov (databáza mytn_obchod sa pred skúškou zmaže)
$HAKY = array();
function apply_filters( $k, $v, ...$a ) { global $HAKY; return isset( $HAKY[ $k ] ) ? $HAKY[ $k ]( $v, ...$a ) : $v; }
function do_action( $k, ...$a ) { global $HAKY; return isset( $HAKY[ $k ] ) ? $HAKY[ $k ]( ...$a ) : null; }
function user_can() { return false; }
function get_current_user_id() { return $GLOBALS['JA'] ?? 1; }
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vlastnictvo.php';
require_once MYTN_DIR . 'includes/obchod.php';
require_once MYTN_DIR . 'includes/admin-obchod.php';

/** wpdb nad skutočnou MariaDB */
class DBM extends DB {
	public $mysql = 1, $m;
	function __construct( $s ) { mysqli_report( MYSQLI_REPORT_OFF ); $this->m = new mysqli( 'localhost', 'root', '', 'mytn_obchod', 0, $s ); $this->m->query( "SET sql_mode='', NAMES utf8mb4" ); $this->m->set_charset( 'utf8mb4' ); }
	function q( $v ) { return "'" . $this->m->real_escape_string( (string) $v ) . "'"; }
	function get_charset_collate() { return 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci'; }
	function prepare( $q, ...$a ) { $a = isset( $a[0] ) && is_array( $a[0] ) ? $a[0] : $a; $i = 0; return preg_replace_callback( '/%([dsf])/', function ( $m ) use ( &$i, $a ) { $v = $a[ $i++ ]; return 's' === $m[1] ? $this->q( $v ) : ( 'd' === $m[1] ? (string) (int) $v : (string) (float) $v ); }, $q ); }
	function query( $q ) { $r = $this->m->query( $q ); $this->last_error = $this->m->error; if ( false === $r ) { if ( ! in_array( $this->m->errno, array( 1050, 1213 ), true ) ) { echo 'SQL: ', $this->m->error, ' ', substr( $q, 0, 200 ), "\n"; } return false; } return true === $r ? ( preg_match( '/^\s*(insert|update|delete|replace)/i', $q ) ? $this->m->affected_rows : true ) : $r->num_rows; }
	function get_results( $q ) { $r = $this->m->query( $q ); $this->last_error = $this->m->error; if ( ! $r instanceof mysqli_result ) { echo 'SQL: ', $this->m->error, ' ', substr( $q, 0, 200 ), "\n"; return array(); } $o = array(); while ( $x = $r->fetch_object() ) { $o[] = $x; } return $o; }
	function h( $v ) { return null === $v ? 'NULL' : ( is_int( $v ) || is_float( $v ) ? $v : $this->q( $v ) ); }
	function insert( $t, $d ) { $r = $this->query( "INSERT INTO $t (" . implode( ',', array_keys( $d ) ) . ') VALUES (' . implode( ',', array_map( array( $this, 'h' ), $d ) ) . ')' ); $this->insert_id = $this->m->insert_id; return $r; }
}
$sock = getenv( 'MYSQL' );
if ( $sock ) {
	mysqli_report( MYSQLI_REPORT_OFF );
	$m = new mysqli( 'localhost', 'root', '', '', 0, $sock );
	$m->query( 'DROP DATABASE IF EXISTS mytn_obchod' ); $m->query( 'CREATE DATABASE mytn_obchod' ); $m->close();
	$wpdb = new DBM( $sock );
	foreach ( explode( ' ', 'online misie garaz pozemky podiely sypky farmy bane priemysel banka obchod peniaze rv znacky' ) as $f ) { ( 'mytn_' . $f . '_install' )(); }
}
$sock || $wpdb->query( 'CREATE UNIQUE INDEX obraz ON wp_mytn_obchod (raz)' );
$OPT['mytn_testeri'] = array( 8, 9 );
$MENA = array( 1 => 'Janko', 2 => 'jozo@example.com', 3 => 'Zuzka', 4 => 'Nováčik', 8 => 'Tester 1', 9 => 'Tester 2' );
$dav  = time() - 3 * 86400;
foreach ( array( 1 => 100000, 2 => 900000, 3 => 900000, 4 => 100000, 8 => 100000, 9 => 100000 ) as $u => $e ) {
	$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => 4 === $u ? 100 : 5000, 'peniaze' => $e, 'druhy' => '{}' ) );
}
function api( $u, $b ) { $GLOBALS['JA'] = $u; $r = mytn_obchod_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; }
function txt( $u, $b ) { $r = api( $u, $b ); return is_array( $r ) ? 'ok' : $r; }
function ucet( $u ) { global $wpdb; return (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" ); }
function jeden( $q ) { global $wpdb; $v = $wpdb->get_var( $q ); return null === $v ? null : ( is_numeric( $v ) ? (int) $v : $v ); }
function ponuka( $u, $b ) { global $wpdb; $r = txt( $u, array( 'akcia' => 'ponuka' ) + $b ); if ( 'ok' !== $r ) { return $r; } return jeden( 'SELECT MAX(id) FROM wp_mytn_obchod' ); }
function prijmi( $u, $id ) { return txt( $u, array( 'akcia' => 'prijmi', 'id' => $id, 'cena' => jeden( "SELECT cena FROM wp_mytn_obchod WHERE id = $id" ) ) ); }
function nanovo() { global $wpdb; $wpdb->query( 'DELETE FROM wp_mytn_obchod' ); }
$suma0 = jeden( 'SELECT SUM(peniaze) FROM wp_mytn_profil' );

// ---- eurá
$k = 'aaaaaaaa1';
over( 'poslanie', array( 'ok', 95000, 905000 ), array( txt( 1, array( 'akcia' => 'posli', 'komu' => 2, 'eur' => 5000, 'raz' => $k ) ), ucet( 1 ), ucet( 2 ) ) );
over( 'zopakovaná požiadavka nič nepošle', array( 'ok', 95000, 1 ), array( txt( 1, array( 'akcia' => 'posli', 'komu' => 2, 'eur' => 5000, 'raz' => $k ) ), ucet( 1 ), jeden( "SELECT COUNT(*) FROM wp_mytn_obchod" ) ) );
over( 'pohyby na oboch účtoch', array( -5000, 5000 ), array( jeden( "SELECT suma FROM wp_mytn_pohyby WHERE user_id = 1 AND druh = 'poslane'" ), jeden( "SELECT suma FROM wp_mytn_pohyby WHERE user_id = 2 AND druh = 'poslane'" ) ) );
over( 'správa bez e-mailu', 'Janko ti posiela 5 000 €. Peniaze máš na účte.', str_replace( "\u{a0}", ' ', (string) $wpdb->get_var( "SELECT text FROM wp_mytn_zasahy_rv WHERE user_id = 2 AND co = 'obchod'" ) ) );
$P = fn( $u, $komu, $e ) => txt( $u, array( 'akcia' => 'posli', 'komu' => $komu, 'eur' => $e, 'raz' => bin2hex( random_bytes( 8 ) ) ) );
over( 'denný strop', array( 'Za deň môžeš poslať najviac 20 000 €.', 'ok', 'Tento hráč dnes už viac prijať nemôže, jeden hráč dostane za deň najviac 20 000 €.' ), array( $P( 1, 2, 15001 ), $P( 1, 2, 15000 ), $P( 3, 2, 1 ) ) );
over( 'zlé sumy a adresáti', array_fill( 0, 5, true ), array( 'ok' !== $P( 3, 3, 10 ), 'ok' !== $P( 3, 1, 0 ), 'ok' !== $P( 3, 1, -500 ), 'ok' !== $P( 3, 1, '10' ), 'ok' !== $P( 3, 8, 10 ) ) );
over( 'nízka úroveň neposiela, ale dostane', array( 'Obchodovať a posielať eurá môžeš od úrovne 5. Úroveň zvýšiš jazdami.', 'ok' ), array( $P( 4, 3, 10 ), $P( 3, 4, 10 ) ) );
over( 'testeri medzi sebou', 'ok', $P( 8, 9, 10 ) );
$META[3]['mytn_cheat'] = 1; over( 'cheat', 'S cheatom sa obchodovať nedá.', $P( 3, 1, 10 ) ); unset( $META[3]['mytn_cheat'] );
$wpdb->insert( mytn_banka_tab(), array( 'user_id' => 3, 'aktivna' => 3, 'suma' => 450000, 'dni' => 30, 'splatka' => 1, 'istina' => 440000, 'dlzne' => 0, 'den' => mytn_ms_datum( mytn_polnoc() ) ) );
over( 'dlžník neposiela', 'Kým splácaš pôžičku, eurá posielať nemôžeš.', $P( 3, 1, 10 ) );
over( 'neúspech nezmenil účet', 900000 - 10, ucet( 3 ) );

// ---- podnik, silo, baňa
$PRM = array_key_first( mytn_prm_miesta() ); $cp = mytn_prm_nast()[ 'cena_' . $PRM ];
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 5000000 WHERE user_id IN (1,2,3)' ); $suma0 = jeden( 'SELECT SUM(peniaze) FROM wp_mytn_profil' );
foreach ( array( 1, 2 ) as $u ) { $wpdb->insert( mytn_prm_tab(), array( 'podnik' => $PRM, 'user_id' => $u, 'plat' => $cp, 'cas' => $dav, 'od' => $dav, 'zar' => 7000, 'vlaky' => 2 ) ); }
$wpdb->insert( mytn_syp_tab(), array( 'st' => 'Leopoldov', 'user_id' => 1, 'plat' => 50000, 'cas' => $dav, 'od' => $dav, 'zar' => 1, 'vlaky' => 1 ) );
$wpdb->insert( mytn_ban_tab(), array( 'bana' => 'hodrusa', 'user_id' => 1, 'plat' => 900000, 'cas' => $dav, 'od' => $dav ) );
over( 'cena mimo rozpätia', array( true, true ), array( str_starts_with( ponuka( 1, array( 'druh' => 'priemysel', 'vec' => $PRM, 'cena' => 1 ) ), 'Cena musí byť od' ), str_starts_with( ponuka( 1, array( 'druh' => 'priemysel', 'vec' => $PRM, 'cena' => 2 * $cp ) ), 'Cena musí byť od' ) ) );
$i = ponuka( 1, array( 'druh' => 'priemysel', 'vec' => $PRM, 'cena' => $cp + 100 ) );
over( 'druhá rovnaká ponuka', 'Takúto ponuku už máš. Ak ju chceš zmeniť, najprv ju zruš.', ponuka( 1, array( 'druh' => 'priemysel', 'vec' => $PRM, 'cena' => $cp ) ) );
over( 'vidí ju iný hráč, tester nie', array( 1, 0, 1 ), array( count( api( 2, array( 'akcia' => 'stav' ) )['vsetkym'] ), count( api( 8, array( 'akcia' => 'stav' ) )['vsetkym'] ), count( api( 1, array( 'akcia' => 'stav' ) )['moje'] ) ) );
over( 'kto podnik má, nekúpi druhý', 'Kupujúci už tento podnik má.', prijmi( 2, $i ) );
over( 'dlžník nekúpi nad hodnotu', true, str_starts_with( prijmi( 3, $i ), 'Kupujúci spláca pôžičku' ) );
over( 'vlastnú neprijme, zlú cenu nepotvrdí', array( 'Táto ponuka už neplatí.', true ), array( prijmi( 1, $i ), str_starts_with( txt( 3, array( 'akcia' => 'prijmi', 'id' => $i, 'cena' => 5 ) ), 'Cena je' ) ) );
$wpdb->query( "DELETE FROM " . mytn_banka_tab() );
$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 2, 'druh' => 'naklad', 'zac' => 1, 'ciel' => 2, 'start' => time() * 1000, 'stav' => 'ide', 'data' => json_encode( array( 'pm' => '3:abc,' . $PRM, 'sypka' => 'Leopoldov' ) ) ) );
over( 'počas jazdy sa nepredá', array( 'Práve sem ide vlak s nákladom, predaj až po jeho príchode.', 'Práve sem ide vlak s nákladom, predaj až po jeho príchode.' ), array( prijmi( 3, $i ), ponuka( 1, array( 'druh' => 'sypka', 'vec' => 'Leopoldov', 'cena' => 50000 ) ) ) );
$wpdb->query( "UPDATE wp_mytn_misie SET stav = 'hotova'" );
over( 'predaj podniku', array( 'ok', 5000000 + $cp + 100, 5000000 - $cp - 100, null, $cp, 0 ), array( prijmi( 3, $i ), ucet( 1 ), ucet( 3 ), mytn_prm_riadok( $PRM, 1 ), (int) mytn_prm_riadok( $PRM, 3 )->plat, (int) mytn_prm_riadok( $PRM, 3 )->zar ) );
over( 'spolumajiteľ ostal', true, (bool) mytn_prm_riadok( $PRM, 2 ) );
over( 'druhé prijatie', 'Táto ponuka už neplatí.', prijmi( 3, $i ) );
over( 'do 24 hodín ho ďalej nepredá', 'Kúpené len nedávno, hráčovi sa dá predať až po 24 hodinách.', ponuka( 3, array( 'druh' => 'priemysel', 'vec' => $PRM, 'cena' => $cp ) ) );
$i = ponuka( 2, array( 'typ' => 'kupa', 'komu' => 1, 'druh' => 'sypka', 'vec' => 'Leopoldov', 'cena' => 50000 ) );
over( 'prosba o kúpu sila: cudzí ju neprijme, majiteľ áno', array( 'Táto ponuka už neplatí.', 'ok', 2 ), array( prijmi( 3, $i ), prijmi( 1, $i ), (int) mytn_syp_silo( 'Leopoldov', 2 )->user_id ) );
$i = ponuka( 1, array( 'druh' => 'bana', 'vec' => 'hodrusa', 'cena' => 900000, 'komu' => 2 ) ); $j = ponuka( 3, array( 'typ' => 'kupa', 'komu' => 1, 'druh' => 'bana', 'vec' => 'hodrusa', 'cena' => 950000 ) );
over( 'ponuka len pre jedného', 'Táto ponuka už neplatí.', prijmi( 3, $i ) );
over( 'po predaji zanikne aj druhá ponuka na tú istú vec', array( 'ok', 2, 'zrus' ), array( prijmi( 2, $i ), (int) mytn_ban_riadok( 'hodrusa', 2 )->user_id, jeden( "SELECT stav FROM wp_mytn_obchod WHERE id = $j" ) ) );
over( 'kto baňu alebo silo má, druhé rovnaké nekúpi', array( 'Kupujúci už túto baňu má.', 'Kupujúci už toto silo má.', '' ), array( mytn_obch_miesto( 'bana', 'hodrusa', 1, 2 ), mytn_obch_miesto( 'sypka', 'Leopoldov', 1, 2 ), mytn_obch_miesto( 'bana', 'hodrusa', 1, 3 ) ) );
over( 'peňazí je rovnako', $suma0, jeden( 'SELECT SUM(peniaze) FROM wp_mytn_profil' ) );

// ---- podiely
nanovo(); $P1 = mytn_pod_priemer(); $c1 = mytn_pod_cena( $P1['Štrba'], mytn_pod_nast() );
foreach ( range( 1, 6 ) as $c ) { $wpdb->insert( mytn_pod_tab(), array( 'st' => 'Štrba', 'c' => $c, 'user_id' => 1, 'plat' => 6 === $c ? 0 : 900, 'cas' => 5 === $c ? time() : $dav, 'zar' => 10 ) ); }
foreach ( range( 10, 27 ) as $c ) { $wpdb->insert( mytn_pod_tab(), array( 'st' => 'Štrba', 'c' => $c, 'user_id' => 2, 'plat' => 900, 'cas' => $dav ) ); }
$wpdb->insert( mytn_pod_tab(), array( 'st' => 'Čierny Balog', 'c' => 1, 'user_id' => 1, 'plat' => 900, 'cas' => $dav ) );
over( 'na predaj sú len percentá kúpené pred dňom, bez darovaných a bez Čierneho Balogu', array( array( 'Štrba', 4 ) ), array_map( fn( $q ) => array( $q['vec'], $q['ks'] ), mytn_obch_majetok( 1, mytn_obchod_nast(), 'stanica' ) ) );
over( 'viac, ako má', 'Toto predať nemôžeš.', ponuka( 1, array( 'druh' => 'stanica', 'vec' => 'Štrba', 'ks' => 5, 'cena' => 5 * $c1 ) ) );
$i = ponuka( 1, array( 'druh' => 'stanica', 'vec' => 'Štrba', 'ks' => 3, 'cena' => 3 * $c1 ) );
over( 'strop 20 % stanice', 'Jeden hráč môže mať najviac 20 % jednej stanice.', prijmi( 2, $i ) );
over( 'predaj 3 %', array( 'ok', 3, 3 ), array( prijmi( 3, $i ), count( mytn_pod_cisla( 'Štrba', 3 ) ), count( mytn_pod_cisla( 'Štrba', 1 ) ) ) );

// ---- vozidlá
$V = fn( $t, $r, $c, $d = '{}' ) => $wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 1, 'rusen' => $r, 'typ' => $t, 'cena' => $c, 'cas' => $dav, 'data' => $d ) ) ? $wpdb->insert_id : 0;
$a = $V( '754', 1, 60000, '{"m":"Moj miláčik","vy":2,"v":[{"t":"obr","k":77},{"t":"text","w":"AHOJ"}]}' ); $b = $V( '3202', 1, 0 ); $c = $V( '110', 1, 20000 ); $META[1]['mytn_cvicny_rusen'] = $c; $d = $V( 'BDS', 0, 9000 );
over( 'odmena ani cvičný rušeň na predaj nie sú', array( (string) $a, (string) $d ), array_column( mytn_obch_majetok( 1, mytn_obchod_nast(), 'vozidlo' ), 'vec' ) );
$h = array_column( mytn_obch_majetok( 1, mytn_obchod_nast(), 'vozidlo' ), 'hodnota', 'vec' ); $kod = '754q' . base_convert( (string) $a, 10, 36 );
$META[1]['mytn_supravy_moje'] = json_encode( array( array( 'n' => 'Moja', 'rus' => $kod, 'voz' => array( 'BDS' ) ) ) );
over( 'do hodnoty sa ráta aj zosilnený výkon', true, $h[ $a ] > 60000 );
$i = ponuka( 1, array( 'druh' => 'vozidlo', 'vec' => $a, 'cena' => $h[ $a ] ) ); $q = api( 3, array( 'akcia' => 'stav' ) )['vsetkym'][0];
over( 'v ponuke je meno vozidla zvlášť, v popise nie', array( 'Moj miláčik', false ), array( $q['m'], str_contains( $q['n'], 'miláčik' ) ) );
$wpdb->query( 'REPLACE INTO wp_mytn_hraci (user_id, rezim, data, cas) VALUES (1, \'online\', \'{}\', ' . time() * 1000 . ')' );
over( 'počas jazdy majiteľa nie', 'Vozidlo sa dá predať, až keď jeho majiteľ dokončí jazdu.', prijmi( 3, $i ) ); $wpdb->query( 'DELETE FROM wp_mytn_hraci' );
over( 'predaj rušňa', array( 'ok', 3 ), array( prijmi( 3, $i ), jeden( "SELECT user_id FROM wp_mytn_garaz WHERE id = $a" ) ) );
over( 'cudzí obrázok z rušňa zmizol, nápis ostal, súprava je bez neho', array( array( 'text' ), '' ), array( array_column( json_decode( $wpdb->get_var( "SELECT data FROM wp_mytn_garaz WHERE id = $a" ), true )['v'], 't' ), json_decode( $META[1]['mytn_supravy_moje'], true )[0]['rus'] ) );
over( 'popis pohybu', 'Predaj hráčovi Zuzka: ' . mytn_cennik()['r']['754']['n'], $wpdb->get_var( "SELECT popis FROM wp_mytn_pohyby WHERE user_id = 1 AND druh = 'obchod' ORDER BY id DESC LIMIT 1" ) );

// ---- centrálna banka
$HL = array(); $HAKY['mytn_obchod_poplatok'] = fn( $v, $q ) => intdiv( $q['cena'] * 2, 100 ); $HAKY['mytn_obchod_hotovy'] = function ( $q, $f ) use ( &$HL ) { $HL[] = array( $q['druh'], $f ); };
nanovo(); $e1 = ucet( 1 ); $e3 = ucet( 3 ); over( 'poplatok 2 %', array( 'ok', $e3 - 1000, $e1 + 980, array( array( 'eur', 20 ) ) ), array( $P( 3, 1, 1000 ), ucet( 3 ), ucet( 1 ), $HL ) );
$HAKY['mytn_obchod_poplatok'] = fn() => 99999; $P( 3, 1, 1000 ); over( 'najviac 20 %', 200, $HL[1][1] );
$HAKY['mytn_obchod_smie'] = fn() => 'Banka to nepovolila.'; $e3 = ucet( 3 ); over( 'zákaz banky', array( 'Banka to nepovolila.', $e3 ), array( $P( 3, 1, 1000 ), ucet( 3 ) ) ); unset( $HAKY['mytn_obchod_smie'] );
$HAKY['mytn_obchod_hotovy'] = function () { throw new Exception( 'x' ); }; $n0 = jeden( 'SELECT COUNT(*) FROM wp_mytn_pohyby' ); over( 'chyba banky vráti všetko', array( true, $e3, $n0 ), array( str_starts_with( $P( 3, 1, 1000 ), 'Prevod sa nepodaril' ), ucet( 3 ), jeden( 'SELECT COUNT(*) FROM wp_mytn_pohyby' ) ) );
$HAKY = array();

// ---- druh majetku z iného súboru
$DIEL = array( 1 => 3 ); $HAKY['mytn_obchod_druhy'] = function ( $o ) use ( &$DIEL ) { return $o + array( 'skuska' => array( 'n' => 'Skúška', 'pct' => 25, 'majetok' => function ( $u, $s ) use ( &$DIEL ) { return ( $DIEL[ $u ] ?? 0 ) ? array( array( 'vec' => 'x', 'n' => 'Letisko', 'ks' => $DIEL[ $u ], 'hodnota' => 1000 ) ) : array(); }, 'miesto' => function ( $v, $k, $u ) use ( &$DIEL ) { return ( $DIEL[ $u ] ?? 0 ) + $k > 2 ? 'Plno.' : ''; }, 'presun' => function ( $v, $k, $od, $komu, $s ) use ( &$DIEL ) { $DIEL[ $od ] -= $k; $DIEL[ $komu ] = ( $DIEL[ $komu ] ?? 0 ) + $k; return true; } ) ); };
nanovo(); $i = ponuka( 1, array( 'druh' => 'skuska', 'vec' => 'x', 'ks' => 3, 'cena' => 3000 ) ); $j = ponuka( 1, array( 'druh' => 'skuska', 'vec' => 'x', 'ks' => 2, 'cena' => 2000, 'komu' => 3 ) );
over( 'iný druh majetku', array( 'Plno.', 'ok', array( 1 => 1, 3 => 2 ), 'Podiel 50 % Letisko', 'Predávajúci to už nemá.' ), array( prijmi( 3, $i ), prijmi( 3, $j ), $DIEL, jeden( "SELECT popis FROM wp_mytn_obchod WHERE id = $j" ), prijmi( 2, $i ) ) ); 
nanovo(); $j = ponuka( 1, array( 'druh' => 'skuska', 'vec' => 'x', 'ks' => 1, 'cena' => 1000 ) ); $r = api( 2, array( 'akcia' => 'prijmi', 'id' => $j, 'cena' => 1000 ) );
over( 'aj iný druh majetku vráti nové misie', array( true, true ), array( isset( $r['hlavne'] ), isset( $r['misieStanic'] ) || ! function_exists( 'mytn_misie_stanic_cfg' ) ) ); $HAKY = array();
$P( 1, 3, 500 ); $P( 1, 2, 900 ); $L = mytn_obch_podozrive(); $S = array_map( fn( $q ) => (int) $q->eur + abs( (int) $q->nad ), $L ); $T = $S; rsort( $T );
over( 'správca: medzi kým ide najviac peňazí', array( true, $T ), array( count( $L ) > 1, $S ) );

// ---- stropy obchodov, platnosť, vypnutie
nanovo(); $OPT['mytn_obchod_nast'] = array( 'denne' => 1, 'drzat' => 0 ); $h = mytn_obch_vec( 'vozidlo', $d, 1, mytn_obchod_nast() )['hodnota'];
over( 'jeden obchod za deň', array( 'ok', 'Dnes už nie, strop obchodov na hráča za deň je 1. Skúste to zajtra.' ), array( prijmi( 3, ponuka( 1, array( 'druh' => 'vozidlo', 'vec' => $d, 'cena' => $h ) ) ), prijmi( 2, ponuka( 3, array( 'druh' => 'vozidlo', 'vec' => $d, 'cena' => $h ) ) ) ) );
$wpdb->query( "UPDATE wp_mytn_obchod SET cas = cas - 8 * 86400" ); $OPT['mytn_obchod_nast'] = array( 'drzat' => 0 );
over( 'stará ponuka neplatí a nevidno ju', array( 'Táto ponuka už neplatí.', 0 ), array( prijmi( 2, jeden( 'SELECT MAX(id) FROM wp_mytn_obchod' ) ), count( api( 2, array( 'akcia' => 'stav' ) )['vsetkym'] ) ) );
$OPT['mytn_obchod_nast'] = array( 'zap' => 0 ); over( 'vypnuté', 'Obchodovanie medzi hráčmi je teraz vypnuté.', $P( 3, 1, 5 ) );
$OPT['mytn_obchod_nast'] = array( 'drzat' => 0, 'denne' => 100 );
over( 'hľadanie: bez testerov a e-mailu', array( array( 'jozo' ), array(), array( 'Tester 2' ) ), array( array_column( api( 1, array( 'akcia' => 'hladaj', 'text' => 'JOZ' ) )['l'], 'm' ), api( 1, array( 'akcia' => 'hladaj', 'text' => 'tester' ) )['l'], array_column( api( 8, array( 'akcia' => 'hladaj', 'text' => 'tes' ) )['l'], 'm' ) ) );

// ---- naraz, len skutočná databáza
if ( $sock ) {
	/** spustí funkcie naraz v samostatných procesoch, každý s vlastným spojením; vráti ich odpovede */
	$naraz = function ( $F ) use ( $sock ) {
		$cas = microtime( true ) + 0.3; $S = array();
		foreach ( $F as $i => $f ) {
			$s = tempnam( sys_get_temp_dir(), 'ob' ); $S[ $i ] = $s;
			if ( ! pcntl_fork() ) { $GLOBALS['wpdb'] = new DBM( $sock ); time_sleep_until( $cas ); file_put_contents( $s, json_encode( $f() ) ); posix_kill( getmypid(), 9 ); }
		}
		while ( pcntl_wait( $st ) > 0 ) { continue; }
		return array_map( function ( $s ) { $o = json_decode( file_get_contents( $s ) ); unlink( $s ); return $o; }, $S );
	};
	$ok = fn( $o ) => count( array_filter( $o, fn( $x ) => 'ok' === $x ) ); $chyb = array( 0, 0, 0, 0, 0 );
	$n0 = getenv( 'KOL' ) ? (int) getenv( 'KOL' ) : 15;
	for ( $x = 0; $x < $n0; $x++ ) {
		nanovo(); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 5000000 WHERE user_id < 4' ); $wpdb->query( "UPDATE wp_mytn_garaz SET user_id = 1 WHERE id = $d" ); $spolu = jeden( 'SELECT SUM(peniaze) FROM wp_mytn_profil' );
		$i = ponuka( 1, array( 'druh' => 'vozidlo', 'vec' => $d, 'cena' => $h ) ); $j = ponuka( 2, array( 'typ' => 'kupa', 'komu' => 1, 'druh' => 'vozidlo', 'vec' => $d, 'cena' => $h ) );
		// ten istý vozeň: trikrát prijatá ponuka na predaj a zároveň prijatá prosba o kúpu
		$o = $naraz( array( fn() => prijmi( 2, $i ), fn() => prijmi( 3, $i ), fn() => prijmi( 3, $i ), fn() => prijmi( 1, $j ) ) );
		$chyb[0] += 1 === $ok( $o ) && 5000000 + $h === ucet( 1 ) && $spolu === jeden( 'SELECT SUM(peniaze) FROM wp_mytn_profil' ) ? 0 : 1;
		// tri rovnaké požiadavky na poslanie
		$k = bin2hex( random_bytes( 8 ) ); $e = ucet( 1 ); $f = fn() => txt( 1, array( 'akcia' => 'posli', 'komu' => 2, 'eur' => 700, 'raz' => $k ) ); $naraz( array( $f, $f, $f ) );
		$chyb[1] += $e - 700 === ucet( 1 ) ? 0 : 1;
		// denný strop: štyri poslania po 9 000 naraz, prejdú najviac dve; oproti idú eurá späť, aby sa zámky krížili
		$o = $naraz( array_merge( array_fill( 0, 4, fn() => $P( 3, 1, 9000 ) ), array( fn() => $P( 1, 3, 100 ), fn() => $P( 1, 3, 100 ) ) ) );
		$chyb[2] += 2 === $ok( array_slice( $o, 0, 4 ) ) && 2 === $ok( array_slice( $o, 4 ) ) ? 0 : 1;
		$chyb[3] += $spolu === jeden( 'SELECT SUM(peniaze) FROM wp_mytn_profil' ) ? 0 : 1;
		// kupujúci má peniaze len na jednu z dvoch vecí a zároveň predávajúci vracia vec hre
		nanovo(); $wpdb->query( "UPDATE wp_mytn_garaz SET user_id = 1 WHERE id = $d" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = $h WHERE user_id = 3" ); $i = ponuka( 1, array( 'druh' => 'vozidlo', 'vec' => $d, 'cena' => $h ) ); $e = ucet( 1 );
		$o = $naraz( array( fn() => prijmi( 3, $i ), function () use ( $d ) { $GLOBALS['JA'] = 1; $r = mytn_garaz_rest( new WP_REST_Request( array( 'akcia' => 'predaj', 'kod' => 'BDSQ' . strtoupper( base_convert( (string) $d, 10, 36 ) ) ) ) ); return is_wp_error( $r ) ? $r->m : 'ok'; } ) );
		$chyb[4] += 1 === $ok( $o ) && ( 'ok' === $o[0] ? 0 === ucet( 3 ) && $e + $h === ucet( 1 ) : $h === ucet( 3 ) ) ? 0 : 1;
		if ( null === jeden( "SELECT id FROM wp_mytn_garaz WHERE id = $d" ) ) { $wpdb->insert( 'wp_mytn_garaz', array( 'id' => $d, 'user_id' => 1, 'rusen' => 0, 'typ' => 'BDS', 'cena' => 9000, 'cas' => $dav, 'data' => '{}' ) ); }
	}
	over( "naraz $n0 kôl: jedna vec raz, dvojklik, strop, súčet peňazí, súbeh s predajom hre", array( 0, 0, 0, 0, 0 ), $chyb );
}
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
