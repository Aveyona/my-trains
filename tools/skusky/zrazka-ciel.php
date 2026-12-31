<?php
/** Zrážka s autom počas misie na skutočnom kóde servera: misia sa neuzná, kým beží vyšetrovanie, nezavinená zrážka je v zhrnutí, vinníkovi sa misia nezapíše. php tools/skusky/zrazka-ciel.php (treba pdo_sqlite) */
require __DIR__ . '/server-zaklad.php';
defined( 'DB_NAME' ) || define( 'DB_NAME', 'skuska' );
function mytn_server_ohlas() {}
$teraz = fn() => (int) round( microtime( true ) * 1000 );
const OPITY = array( 's' => 170, 'str' => 12, 'skok' => 5, 'stoj' => 0, 'nad' => 31, 'ryc' => 0, 'tru' => 0 );
const TRIEZVY = array( 's' => 170, 'str' => 2, 'skok' => 1, 'stoj' => 1, 'nad' => 40, 'ryc' => 1, 'tru' => 3 );
function novy( $eur = 1000000, $ob = 'normalna' ) {
	global $wpdb, $META, $teraz;
	unset( $META[1] );
	foreach ( array( 'profil', 'misie', 'hraci', 'havarie', 'pohyby', 'zasahy_rv' ) as $t ) { $wpdb->query( "DELETE FROM wp_mytn_$t" ); }
	$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => 1, 'xp' => 5000, 'peniaze' => $eur, 'km' => 50, 'misie' => 0, 'druhy' => '{}' ) );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $teraz(), 'data' => json_encode( array( 'x' => 19.3, 'y' => 49.08, 'v' => 0 ) ) ) );
	$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'druh' => 'osobak', 'zac' => 1, 'ciel' => 2, 'km' => 20, 'stav' => 'ide', 'start' => $teraz() - 60000, 'data' => json_encode( array( 'ob' => $ob ) ) ) );
}
function zraz( $dy, $vina = 1, $utek = 0, $co = 'auto' ) {
	$a = rest( array( 'akcia' => 'zrazkazac', 'co' => $co, 'huk' => $vina ? 0 : 1, 'nad' => 0, 'cer' => 0, 'dy' => $dy ) );
	return rest( array( 'akcia' => 'zrazka', 'co' => $co, 'brz' => $vina ? 0 : 1, 'utek' => $utek ) ) + array( 'prve' => $a );
}

$dat = fn() => json_decode( $wpdb->get_var( 'SELECT data FROM wp_mytn_misie WHERE user_id = 1' ), true )['zr'] ?? null;
$stav = fn() => $wpdb->get_var( 'SELECT stav FROM wp_mytn_misie WHERE user_id = 1' );
$hot = function () use ( $wpdb ) { $r = rest( array( 'akcia' => 'hotovo', 'id' => (int) $wpdb->get_var( 'SELECT id FROM wp_mytn_misie WHERE user_id = 1' ) ) ); return is_wp_error( $r ) ? $r->m : 'ok'; };
novy(); rest( array( 'akcia' => 'zrazkazac', 'co' => 'auto', 'huk' => 1, 'nad' => 0, 'cer' => 0 ) );
over( 'počas vyšetrovania sa misia neuzná', 'Vyšetrovanie zrážky sa ešte neskončilo.', $hot() );
$r = rest( array( 'akcia' => 'zrazka', 'co' => 'auto', 'brz' => 1 ) ); over( 'nevinný', array( false, 'ide', array( array( 'auto', '' ) ) ), array( $r['vinny'], $stav(), $dat() ) );
over( 'po vyšetrení už rozhoduje len poloha vlaku', false, str_contains( $hot(), 'Vyšetrovanie' ) );
zraz( null, 0, 0, 'motorka' ); over( 'druhá zrážka sa pridá', array( array( 'auto', '' ), array( 'motorka', '' ) ), $dat() );
novy(); $r = zraz( null, 1 ); over( 'vinný: misia skončila bez zápisu', array( true, 'havaria', null ), array( $r['vinny'], $stav(), $dat() ) );
novy(); $META[1]['mytn_zrazka'] = json_encode( array( 'tb' => 1, 't' => $teraz() - 250000, 'co' => 'auto' ) ); over( 'neposlaný záver misiu nezablokuje navždy', false, mytn_zrazka_otvorena( 1, $teraz() ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
