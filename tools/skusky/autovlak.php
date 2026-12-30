<?php
/** Skúška servera: vlak zrazil auto, ktoré šoféruje hráč: overenie polohy, vina, pokuta, náhrada, zákaz auta, taxík a vyšetrovanie rušňovodiča. Spustenie: php tools/skusky/autovlak.php */
define( 'BEZ_AUTA', 1 );
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/autovlak.php';
mytn_av_install();
$wpdb->p->sqliteCreateFunction( 'GET_LOCK', fn() => 1 );
$wpdb->p->sqliteCreateFunction( 'RELEASE_LOCK', fn() => 1 );
function mytn_server_ohlas() {}
if ( ! function_exists( 'mytn_auto_poloha' ) ) { // kým nie je includes/auto.php
	function mytn_auto_poloha( $uid, $now ) { return $GLOBALS['AUTO'] ?? null; }
}
$teraz = fn() => (int) round( microtime( true ) * 1000 );
$nove  = function ( $m1 = 50000 ) use ( $wpdb, $teraz ) {
	global $META;
	foreach ( array( 'mytn_profil', 'mytn_hraci', 'mytn_autovlak' ) as $t ) {
		$wpdb->query( "DELETE FROM wp_$t" );
	}
	$META = array();
	foreach ( array( 1, 2 ) as $u ) {
		$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => 5000, 'peniaze' => 1 === $u ? $m1 : 50000, 'km' => 50, 'misie' => 0, 'druhy' => '{}' ) );
		$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $teraz(), 'data' => json_encode( array( 'x' => 19.3, 'y' => 49.08, 'v' => 20, 'rus' => '350', 'voz' => array( 'BDS' ), 'P' => array( array( 1, 1 ) ), 'e' => 1, 's' => 10, 'd' => 1 ) ) ) );
	}
};
$eur  = fn( $u ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$naraz = fn( $o = array() ) => rest( $o + array( 'akcia' => 'autovlak', 'hrac' => 2, 'x' => 19.301, 'y' => 49.08, 'k' => 5, 'c' => 0xb02a22, 'a' => 1.2, 'h' => 77, 'r' => 20, 'sm' => array( 17, 3 ), 'os' => array( 0.5, -2 ), 'pr' => 2 ) );
$nove();
over( 'bez auta sa zrážka nezapíše', true, is_wp_error( $naraz() ) );
$AUTO = array( 'x' => 19.35, 'y' => 49.08, 'v' => 3 );
over( 'auto bolo inde', true, is_wp_error( $naraz() ) );
$AUTO = array( 'x' => 19.301, 'y' => 49.08, 'v' => 3 );
over( 'vlak bol inde', true, is_wp_error( $naraz( array( 'hrac' => 3 ) ) ) );
over( 'vymyslený vlak z poriadku', true, is_wp_error( $naraz( array( 'hrac' => 0, 'gvd' => 999999 ) ) ) );
over( 'sám do seba', true, is_wp_error( $naraz( array( 'hrac' => 1 ) ) ) );
$r = $naraz();
over( 'vinný je vodič auta', array( true, 3000, 100, 47000, 51000, 4900 ), array( $r['vinny'], $r['peniaze'], $r['xp'], $eur( 1 ), $eur( 2 ), (int) $wpdb->get_var( 'SELECT xp FROM wp_mytn_profil WHERE user_id = 1' ) ) );
echo '     ', $r['text'], "\n";
over( 'auto si 10 minút nevezme', true, mytn_auto_smie( 1, $teraz() ) > 590000 && ! mytn_auto_smie( 2, $teraz() ) );
$r = $naraz();
over( 'to isté hlásenie sa nepočíta dvakrát', array( true, 47000, 51000 ), array( $r['vinny'], $eur( 1 ), $eur( 2 ) ) );
$t = mytn_av_teraz( $teraz() );
over( 'zrážku vidia ostatní', array( 1, 1, 2, 5, 0xb02a22, 77 ), array( count( $t ), $t[0]['auto'], $t[0]['hrac'], $t[0]['k'], $t[0]['c'], $t[0]['h'] ) );
over( 'po 20 sekundách sa už neposiela', 0, count( mytn_av_teraz( $teraz() + 21000 ) ) );
mytn_zrazka_rest( 2, array( 'akcia' => 'zrazkazac', 'co' => 'auto' ), $teraz() );
$v = mytn_zrazka_rest( 2, array( 'akcia' => 'zrazka', 'co' => 'auto', 'brz' => 0, 'huk' => 0 ), $teraz() );
over( 'rušňovodič, ktorý nehúkal ani nebrzdil, trest nemá', array( 51000, 5000 ), array( $eur( 2 ), (int) $wpdb->get_var( 'SELECT xp FROM wp_mytn_profil WHERE user_id = 2' ) ) );
$nove( 400 );
$naraz();
over( 'náhrada nie je vyššia než zaplatená pokuta', array( 0, 50400 ), array( $eur( 1 ), $eur( 2 ) ) );
$nove();
over( 'priecestie bez závor a trať mimo priecestia', array( 1500, 5000 ), array( $naraz( array( 'pr' => 1 ) )['peniaze'], ( $nove() ?? $naraz( array( 'pr' => 0 ) ) )['peniaze'] ) );
$nove();
$AUTO['taxi'] = 1;
$r = $naraz();
over( 'v taxíku hráč neplatí', array( false, 50000, 50000, 0 ), array( $r['vinny'], $eur( 1 ), $eur( 2 ), mytn_auto_smie( 1, $teraz() ) ) );
unset( $AUTO['taxi'] );
$nove();
$q = array( $teraz() - 3000, 19.3, 49.08, 20, 2, 0, 0, 30 ); // prešiel Stoj a o 30 km/h prirýchlo
$d = json_decode( $wpdb->get_var( 'SELECT data FROM wp_mytn_hraci WHERE user_id = 2' ), true );
$wpdb->update( 'wp_mytn_hraci', array( 'data' => json_encode( $d + array( 'cb' => array( $q ) ) ) ), array( 'user_id' => 2 ) );
$r = $naraz();
over( 'vinný je rušňovodič, vodič auta neplatí', array( false, 50000, 50000, 0 ), array( $r['vinny'], $eur( 1 ), $eur( 2 ), mytn_auto_smie( 1, $teraz() ) ) );
echo '     ', $r['text'], "\n";
$nove();
$wpdb->query( "UPDATE wp_mytn_hraci SET rezim = 'volna' WHERE user_id = 1" );
over( 'mimo hry online sa nič nestrháva', array( 1, 50000 ), array( $naraz()['bez'] ?? 0, $eur( 1 ) ) );
// hráč, ktorý prišiel pešo a vlastný vlak nemá (v mytn_hraci nemá riadok)
$bezvlaku = function () use ( $nove, $wpdb ) {
	$nove();
	$wpdb->query( 'DELETE FROM wp_mytn_hraci WHERE user_id = 1' );
};
$bezvlaku();
$r = $naraz();
over( 'vodič bez vlastného vlaku: zápis, pokuta, náhrada, zákaz', array( true, 47000, 51000, 1, true ), array( $r['vinny'] ?? null, $eur( 1 ), $eur( 2 ), count( mytn_av_teraz( $teraz() ) ), mytn_auto_smie( 1, $teraz() ) > 0 ) );
$bezvlaku();
update_user_meta( 1, 'mytn_cheat', 1 );
over( 'cheat ostáva vylúčený', array( 1, 50000, 0 ), array( $naraz()['bez'] ?? 0, $eur( 1 ), count( mytn_av_teraz( $teraz() ) ) ) );
$bezvlaku();
$A    = $AUTO;
$AUTO = null;
over( 'bez vlaku aj bez auta sa nič nestrháva', array( 1, 50000 ), array( $naraz()['bez'] ?? 0, $eur( 1 ) ) );
update_user_meta( 1, 'mytn_vezie', json_encode( array( 'k' => 'n', 'spr' => 0, 'cest' => 1, 'pes' => array( 19.3, 49.08, 0 ), 'cas' => $teraz() ) ) );
over( 'cestujúci, ktorý vošiel pešo pod vlak, má pokutu', array( 4000, 46000 ), array( mytn_podvlakom( 1, $teraz() )['peniaze'], $eur( 1 ) ) );
$AUTO = $A;
echo $zle ? "ZLE: $zle\n" : "všetko ok\n";
exit( $zle ? 1 : 0 );
