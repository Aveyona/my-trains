<?php
/**
 * Kúpa Ružomberského bytu na kóde servera, najmä viac kúp naraz. php tools/skusky/hry-stanice.php
 * Bez databázy: do každého miesta medzi dvoma príkazmi prvej kúpy sa vloží celá druhá kúpa, transakcie sa pritom ignorujú (najhorší prípad).
 * MYSQL="mysql:unix_socket=/cesta/k.sock;dbname=skuska" [MYSQL_UZ=root] [STROJ=MyISAM]: navyše 12 kôl po 8 procesoch na prázdnej skúšobnej databáze MariaDB. Tabuľky wp_mytn_profil, wp_mytn_pohyby a wp_byt v nej zmaže.
 */
function get_current_user_id() { return 1; }
function user_can( $u, $p ) { return false; }
function myrm_game_url() { return 'https://example.com/byt'; }
ob_start(); require __DIR__ . '/server-zaklad.php';
foreach ( array( 'mytn_zaplat' => 'peniaze', 'mytn_byt_rest' => 'hry-stanice' ) as $f => $s ) { if ( ! function_exists( $f ) ) { require MYTN_DIR . "includes/$s.php"; } }
ob_end_clean();
$zle = 0;
function sedi( $n, $v, $c ) { global $zle; $d = $v === $c; $zle += $d ? 0 : 1; echo $d ? 'ok   ' : 'ZLE  ', $n, $d ? '' : ': ' . json_encode( $v ) . ' má byť ' . json_encode( $c ), "\n"; }

/** Databáza, ktorá po $po-tom príkaze zavolá $vloz; transakcie nepozná. */
class Preplet extends DB {
	public $po = 0, $n = 0, $vloz = null;
	function __construct( $p ) { $this->p = $p; }
	function krok() { if ( $this->vloz && ++$this->n === $this->po ) { $f = $this->vloz; $this->vloz = null; $f(); } }
	function query( $q ) { $r = in_array( $q, array( 'START TRANSACTION', 'COMMIT', 'ROLLBACK' ), true ) ? 0 : parent::query( $q ); $this->krok(); return $r; }
	function get_var( $q ) { $r = parent::get_var( $q ); $this->krok(); return $r; }
}
$ma = getenv( 'MYSQL' );
if ( ! $ma || 'kup' !== ( $argv[1] ?? '' ) ) {
	$wpdb->query( 'CREATE UNIQUE INDEX IF NOT EXISTS hs1 ON wp_mytn_pohyby (raz)' );
	$wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES (1, '{}')" );
	$wpdb = new Preplet( $wpdb->p );
	$nove = function ( $eur ) { global $wpdb, $META; $META = array(); $wpdb->vloz = null; $wpdb->query( 'DELETE FROM wp_mytn_pohyby' ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = $eur" ); };
	$stav = fn() => array( mytn_byt_ma( 1 ), (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 1' ), (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_pohyby' ) );
	$nove( 1499 ); sedi( 'za 1 499 € sa byt nepredá', array( is_wp_error( mytn_byt_rest() ), $stav() ), array( true, array( false, 1499, 0 ) ) );
	$nove( 1500 ); mytn_byt_rest(); mytn_byt_rest(); sedi( 'zaplatí sa raz', $stav(), array( true, 0, 1 ) );
	$nove( 5000 ); mytn_zaplat( 1, MYTN_BYT_CENA, 'byt', '', 'byt-1' ); mytn_byt_rest(); sedi( 'pád po platbe: kúpa sa dokončí bez druhej platby', $stav(), array( true, 3500, 1 ) );
	foreach ( array( 1499 => array( false, 1499, 0 ), 1500 => array( true, 0, 1 ), 5000 => array( true, 3500, 1 ) ) as $eur => $ma_byt ) {
		$chyba = array(); $miest = 0;
		for ( $k = 1; $k < 40; $k++ ) {
			$nove( $eur ); $wpdb->n = 0; $wpdb->po = $k; $wpdb->vloz = 'mytn_byt_rest'; mytn_byt_rest();
			if ( $wpdb->vloz ) { break; } // prvá kúpa má menej príkazov
			$miest++; $s = $stav(); if ( $s !== $ma_byt ) { $chyba[ $k ] = $s; }
		}
		sedi( "dve kúpy naraz so zostatkom $eur €, $miest miest", array( $miest > 2, $chyba ), array( true, array() ) );
	}
}
if ( $ma ) {
	class Maria extends DB {
		function __construct() { $this->p = new PDO( getenv( 'MYSQL' ), getenv( 'MYSQL_UZ' ) ?: 'root', getenv( 'MYSQL_HESLO' ) ?: '' ); $this->p->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION ); }
		function query( $q ) { $this->last_error = ''; try { return $this->p->exec( $q ); } catch ( Exception $e ) { $this->last_error = $e->getMessage(); echo 'SQL: ', $e->getMessage(), "\n"; return false; } }
	}
	$wpdb = new Maria();
	if ( 'kup' === ( $argv[1] ?? '' ) ) { // jeden kupujúci: všetky procesy začnú v tej istej chvíli
		time_sleep_until( (float) $argv[2] );
		$raz = 'byt-1'; // to isté, čo mytn_byt_rest(), bez profilu hráča
		if ( mytn_pohyb_je( $raz ) || mytn_zaplat( 1, MYTN_BYT_CENA, 'byt', '', $raz ) || mytn_pohyb_je( $raz ) ) { $wpdb->query( 'INSERT INTO wp_byt VALUES (1)' ); }
		exit;
	}
	$S = getenv( 'STROJ' ) ?: 'InnoDB';
	foreach ( array( 'DROP TABLE IF EXISTS wp_mytn_profil, wp_mytn_pohyby, wp_byt', "CREATE TABLE wp_mytn_profil (user_id bigint PRIMARY KEY, peniaze int) ENGINE=$S", "CREATE TABLE wp_mytn_pohyby (id bigint AUTO_INCREMENT PRIMARY KEY, user_id bigint, cas bigint, druh varchar(12), suma int, popis varchar(200), raz varchar(64), UNIQUE KEY raz (raz)) ENGINE=$S", "CREATE TABLE wp_byt (a int) ENGINE=$S" ) as $q ) { $wpdb->query( $q ); }
	foreach ( array( 1499 => array( 1499, 0, false ), 1500 => array( 0, 1, true ), 9000 => array( 7500, 1, true ) ) as $eur => $c ) {
		$chyba = array();
		for ( $i = 0; $i < 12; $i++ ) {
			foreach ( array( 'DELETE FROM wp_mytn_profil', 'DELETE FROM wp_mytn_pohyby', 'DELETE FROM wp_byt', "INSERT INTO wp_mytn_profil VALUES (1, $eur)" ) as $q ) { $wpdb->query( $q ); }
			$t = microtime( true ) + 0.25; $P = array(); for ( $j = 0; $j < 8; $j++ ) { $P[] = proc_open( array( PHP_BINARY, __FILE__, 'kup', (string) $t ), array(), $rury ); } foreach ( $P as $p ) { proc_close( $p ); }
			$s = array( (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil' ), (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_pohyby' ), $wpdb->get_var( 'SELECT COUNT(*) FROM wp_byt' ) > 0 ); if ( $s !== $c ) { $chyba[] = $s; }
		}
		sedi( "MariaDB $S: 12 kôl po 8 kúp naraz so zostatkom $eur €", $chyba, array() );
	}
}
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n"; exit( $zle ? 1 : 0 );
