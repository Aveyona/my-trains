<?php
/**
 * Štatistika na skutočnom kóde servera s vymyslenými hráčmi. php tools/skusky/statistika.php = skúška súčtov, pár sekúnd.
 * S parametrom strana [obdobie] vypíše HTML stránky správcu, s parametrom karta vypíše JSON { karta, naj }; na obrázky ich používa statistika.mjs.
 */
function current_user_can() { return true; }
function mytn_server_ohlas() {}
$ako = $argv[1] ?? '';
if ( $ako ) { ob_start(); }
define( 'MINUTE_IN_SECONDS', 60 );
require __DIR__ . '/server-zaklad.php';
function esc_html( $s ) { return htmlspecialchars( (string) $s, ENT_QUOTES ); }
function esc_attr( $s ) { return esc_html( $s ); }
function esc_url( $s ) { return esc_html( $s ); }
function admin_url( $s ) { return '/wp-admin/' . $s; }
function get_avatar_url() { return ''; }
function wp_parse_args( $a, $b ) { return $a + $b; }
require MYTN_DIR . 'includes/admin-peniaze.php';
require MYTN_DIR . 'includes/admin-rusnovodici.php';
require MYTN_DIR . 'includes/admin-statistika.php';
$wpdb->query( 'CREATE TABLE wp_usermeta (user_id int, meta_key text, meta_value text)' );
$now   = time() * 1000;
$jazda = function ( $u, $pred, $druh, $stav, $km, $eur, $hod = 0, $z = 1, $c = 2 ) use ( $wpdb, $now ) { // $pred = pred koľkými hodinami sa začala
	$s = (int) ( $now - $pred * 3600000 );
	$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => $u, 'druh' => $druh, 'zac' => $z, 'ciel' => $c, 'km' => $km, 'start' => $s, 'koniec' => 'ide' === $stav ? 0 : $s + 1200000, 'stav' => $stav, 'peniaze' => $eur, 'xp' => $km * 10, 'hod' => $hod ) );
};
$OPT['mytn_testeri'] = array( 9 );
if ( $ako ) {
	$MENA = array( 1 => 'Rýchly Jožo', 2 => 'Zuzka Výhybka', 3 => 'Peťo Parný', 4 => 'Miro Brzdič', 5 => 'Kolejár 99', 6 => 'Danka z Trnavy' );
	mt_srand( 7 );
	$D = array( 'osobak', 'osobak', 'osobak', 'rychlik', 'rychlik', 'naklad', 'naklad', 'ic', 'posun', 'servis', 'rusen' );
	$S = array( 40, 120, 300, 301, 500, 640, 800, 910, 1000 );
	$N = array();
	for ( $d = 0; $d < 75; $d++ ) {
		foreach ( array( 1 => 5, 2 => 4, 3 => 3, 4 => 2, 5 => 2, 6 => 1 ) as $u => $q ) {
			for ( $i = mt_rand( 0, max( 0, $q - intdiv( $d, 20 ) ) ); $i > 0; $i-- ) {
				$r = mt_rand( 0, 99 );
				$jazda( $u, $d * 24 + min( mt_rand( 0, 12 ), mt_rand( 0, 23 ) ), $D[ mt_rand( 0, 10 ) ], $r < 82 ? 'hotova' : ( $r < 94 ? 'zrusena' : 'havaria' ), $k = mt_rand( 12, 180 ), $k * 40, mt_rand( 55, 100 ), $S[ mt_rand( 0, 8 ) ], $S[ mt_rand( 0, 4 ) ] );
				$den = mytn_ms_datum( $now - $d * MYTN_DEN_MS );
				if ( $d < 70 ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_dni (den, user_id) VALUES ('$den', $u)" ); $wpdb->query( "UPDATE wp_mytn_dni SET sek = sek + " . mt_rand( 900, 4000 ) . ", m = m + 30000, otv = otv + 1 WHERE den = '$den' AND user_id = $u" ); }
			}
		}
		if ( $d < 70 ) { $wpdb->insert( 'wp_mytn_dni', array( 'den' => mytn_ms_datum( $now - $d * MYTN_DEN_MS ), 'user_id' => 0, 'sek' => 0, 'm' => 0, 'otv' => mt_rand( 4, 20 ) ) ); }
	}
	foreach ( $wpdb->get_results( "SELECT user_id u, SUM(xp) xp, SUM(peniaze) e, SUM(km) km, COUNT(*) n FROM wp_mytn_misie WHERE stav = 'hotova' GROUP BY user_id" ) as $r ) {
		$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => (int) $r->u, 'xp' => (int) $r->xp, 'peniaze' => (int) $r->e, 'km' => (int) $r->km, 'misie' => (int) $r->n, 'druhy' => '{}' ) );
		$wpdb->insert( 'wp_usermeta', array( 'user_id' => (int) $r->u, 'meta_key' => 'mytn_stat', 'meta_value' => json_encode( array( 'rus' => array( '350' => $r->km * 400, '163' => $r->km * 300, '754' => $r->km * 100 * $r->u ) ) ) ) );
	}
	$_GET = array( 'obd' => $argv[2] ?? 30 );
	ob_end_clean();
	if ( 'karta' === $ako ) {
		foreach ( array( array( 1, '350' ), array( 1, '163' ), array( 0, 'B' ), array( 0, 'B' ), array( 0, 'BDS' ) ) as $q ) { $wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 1, 'rusen' => $q[0], 'typ' => $q[1], 'cena' => 9000, 'data' => '{}' ) ); }
		$wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 2, 'rusen' => 1, 'typ' => '754', 'data' => '{}' ) );
		$wpdb->insert( mytn_poz_tab(), array( 'poz' => array_key_first( mytn_poz_miesta() ), 'user_id' => 1, 'nazov' => 'Depo <b>U Joža</b>', 'data' => json_encode( array( array( 'i' => 1, 't' => 'hala', 'c' => 1 ), array( 'i' => 2, 't' => 'kolaj', 'c' => 1 ), array( 'i' => 3, 't' => 'kolaj', 'c' => 1 ) ) ) ) );
		foreach ( array( 1, 2, 3 ) as $i ) { mytn_pod_pridaj( 'Trnava', 1 + intdiv( $i, 3 ), 1, 5000 ); }
		$wpdb->query( "UPDATE wp_mytn_profil SET druhy = '{\"osobak\":7,\"naklad\":3}', peniaze = 1103155 WHERE user_id = 1" );
		mytn_vycvik_uloz( 1, array( 'ok' => $now ) + mytn_vycvik( 1, 'v' ) );
		mytn_vycvik_uloz( 1, array( 'c' => array( array_key_first( mytn_vycvik_ucivo( 's' ) ) => 99 ) ) + mytn_vycvik( 1, 's' ) );
		echo json_encode( array( 'karta' => mytn_karta( 1 ), 'naj' => mytn_najlepsi() ) );
	} else {
		mytn_admin_statistika();
	}
	exit;
}
$jazda( 1, 1, 'osobak', 'hotova', 50, 1000, 90, 40, 120 );
$jazda( 1, 25, 'osobak', 'hotova', 30, 500, 70, 40, 300 );
$jazda( 1, 2, 'naklad', 'zrusena', 100, 9000 );
$jazda( 2, 3, 'naklad', 'havaria', 80, 7000 );
$jazda( 2, 24 * 35, 'rychlik', 'hotova', 120, 3000, 80 );
$jazda( 3, 24 * 40, 'posun', 'hotova', 0, 200 );
$jazda( 9, 1, 'osobak', 'hotova', 999, 99999, 100 );
foreach ( array( 1 => 900, 2 => 1500, 3 => 100, 4 => 0, 9 => 30000 ) as $u => $xp ) { $wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => $xp, 'peniaze' => 10, 'km' => 5, 'misie' => 1, 'druhy' => '{}' ) ); }
mytn_stat_pridaj( 4, array( 'sek' => 60, 'm' => 1500, 'jazdy' => 1, 'rus' => '350' ) );
mytn_stat_pridaj( 9, array( 'sek' => 60, 'm' => 1500, 'jazdy' => 1, 'rus' => '350' ) );
$_SERVER['HTTP_USER_AGENT'] = 'Googlebot/2.1'; mytn_den_otvorenie();
$_SERVER['HTTP_USER_AGENT'] = 'Mozilla/5.0 Firefox'; mytn_den_otvorenie(); mytn_den_otvorenie();
mytn_den_pridaj( 0, 0, 0, 1 );
$a = mytn_statistika( mytn_polnoc( 29 ), mytn_polnoc( -1 ) );
over( '30 dní: jazdy, splnené, zrušené, nehody', array( 4, 2, 1, 1 ), array( $a['jazdy'], $a['hotova'], $a['zrusena'], $a['havaria'] ) );
over( 'km a eurá len za splnené, tester sa neráta', array( 80, 1500 ), array( $a['km'], $a['eur'] ) );
over( 'aktívni aj z voľnej jazdy, noví', array( 3, 1 ), array( $a['aktivni'], $a['novi'] ) );
over( 'čas vo vlaku, otvorenia, z toho neprihlásení, robot nie', array( 60, 3, 1 ), array( $a['sek'], $a['otv'], $a['otvn'] ) );
over( 'poradie hráčov', array( 1, 4 ), array( array_key_first( $a['hraci'] ), array_keys( $a['hraci'] )[1] ) );
over( 'najčastejšia stanica', 40, array_key_first( $a['stanice'] ) );
over( 'súčet dní a hodín sedí', array( 2, 4 ), array( array_sum( array_column( $a['dni'], 'hotova' ) ), array_sum( $a['hodiny'] ) ) );
$b = mytn_statistika( mytn_polnoc( 59 ), mytn_polnoc( 29 ), 0 );
over( 'predošlé obdobie', array( 2, 120, 2, 2 ), array( $b['hotova'], $b['km'], $b['novi'], $b['aktivni'] ) );
$n = mytn_najlepsi();
over( 'traja najlepší bez testera a bez nulových XP', array( 'Hráč 2', 'Hráč 1', 'Hráč 3' ), array_column( $n['naj'], 'meno' ) );
over( 'najaktívnejší za 30 dní', array( array( 'Hráč 1', 2, 80 ) ), array_map( fn( $q ) => array( $q['meno'], $q['n'], $q['km'] ), $n['akt'] ) );
$k = mytn_karta_statistika( 1 );
over( 'karta: 30 dní', array( 2, 80, 1500, 80 ), array( $k['teraz']['misie'], $k['teraz']['km'], $k['teraz']['eur'], $k['teraz']['hod'] ) );
over( 'karta: šnúra, poradie, najdlhšia jazda, týždne', array( 2, 2, 3, 50, 12, 2 ), array( $k['snuranaj'], $k['poradie'], $k['zo'], $k['daleko']['n'], count( $k['tyzdne'] ), array_sum( array_column( $k['tyzdne'], 'misie' ) ) ) );
over( 'karta bez jázd', array( 0, 0, null ), ( fn( $q ) => array( $q['teraz']['misie'], $q['snura'], $q['daleko'] ) )( mytn_karta_statistika( 5 ) ) );
over( 'polnoc pri zmene času', '2027-03-27 00:00', mytn_ms_datum( mytn_polnoc( 2, strtotime( '2027-03-29 10:00 UTC' ) * 1000 ), 'Y-m-d H:i' ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
