<?php
/** Skúška servera: náboje do kanóna, kúpa, výstrel, zásah a strelec v cudzom vlaku. Spustenie: php tools/skusky/kanon.php */
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'vezie', 'spolocne', 'kanon' ) as $f ) {
	require_once MYTN_DIR . "includes/$f.php";
}
require_once MYTN_DIR . 'includes/nicenie.php';
$wpdb->p->sqliteCreateFunction( 'GET_LOCK', fn() => 1 );
$wpdb->p->sqliteCreateFunction( 'RELEASE_LOCK', fn() => 1 );
if ( ! function_exists( 'wp_cache_delete' ) ) {
	function wp_cache_delete() {}
}
$T = (int) round( microtime( true ) * 1000 );
mytn_garaz_install();
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_usermeta (umeta_id INTEGER PRIMARY KEY, user_id INT, meta_key TEXT, meta_value TEXT)' );
$VEZ = fn( $u, $k, $cas ) => $wpdb->insert( 'wp_usermeta', array( 'user_id' => $u, 'meta_key' => 'mytn_vezie', 'meta_value' => json_encode( array( 'k' => $k, 'spr' => 0, 'pes' => null, 'cas' => $cas ) ) ) );
foreach ( array( 1, 2, 3 ) as $u ) {
	$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => 0, 'peniaze' => 40100, 'km' => 0, 'misie' => 0, 'druhy' => '{}' ) );
}
$t = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : $r;
over( 'bez vlaku nie sú náboje', array( 0, null, 'Náboje sa dajú kúpiť, až keď máš pancierový vlak.' ), array( mytn_kanon_naboje( 1 ), mytn_kanon_stav( 1 ), $t( mytn_kanon_kup( 1, 20000 ) ) ) );
$wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 1, 'rusen' => 0, 'typ' => 'HTA', 'cena' => 0, 'cas' => 1, 'data' => '{}' ) );
over( 'prvých desať zadarmo', 10, mytn_kanon_stav( 1 )['naboje'] );
over( 'desať nábojov stojí 20 000 €', array( 10, 20000 ), array( mytn_kanon_stav( 1 )['balenie'], mytn_kanon_stav( 1 )['cena'] ) );
over( 'cvičný výstrel server nepozná, zásah bez výstrelu neplatí', 'Bez výstrelu niet zásahu.', $t( mytn_kanon_zasah( 1, $T ) ) );
over( 'zlá cena', 'Cena sa medzitým zmenila, obnov stránku.', $t( mytn_kanon_kup( 1, 300 ) ) );
over( 'dve balenia, na tretie nie sú peniaze', array( 20, 30, 'Na účte nemáš dosť peňazí.' ), array( mytn_kanon_kup( 1, 20000 ), mytn_kanon_kup( 1, 20000 ), $t( mytn_kanon_kup( 1, 20000 ) ) ) );
over( 'peniaze strhnuté', 100, (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 1' ) );
over( 'bez trate sa náboj minie, zásah neplatí', array( 29, 'Bez výstrelu niet zásahu.' ), array( mytn_kanon_vystrel( 1, array(), $T )['naboje'], $t( mytn_kanon_zasah( 1, $T ) ) ) );
over( 'nabíjanie', 'Kanón sa ešte nabíja.', $t( mytn_kanon_vystrel( 1, array(), $T + 1000 ) ) );
$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $T, 'data' => json_encode( array( 'x' => 19.3, 'y' => 49.08, 'voz' => array( 'HTUQ2', 'HTAQ1' ) ) ) ) );
over( 'výstrel na trati', 28, mytn_kanon_vystrel( 1, array( 'd' => 2, 'a' => 9, 'z' => 0.2 ), $T + 5000 )['naboje'] );
over( 'ostatní ho vidia', array( 2, 3.2, 0.2 ), array_values( array_intersect_key( mytn_kanon_von( 1, $T + 6000 ), array_flip( array( 'd', 'a', 'z' ) ) ) ) );
over( 'zásah platí raz', array( array( 'x' => 19.3, 'y' => 49.08 ), 'Bez výstrelu niet zásahu.' ), array( mytn_kanon_zasah( 1, $T + 6000 ), $t( mytn_kanon_zasah( 1, $T + 6000 ) ) ) );
mytn_kanon_vystrel( 1, array(), $T + 10000 );
over( 'neskorý zásah neplatí', 'Bez výstrelu niet zásahu.', $t( mytn_kanon_zasah( 1, $T + 26000 ) ) );
over( 'cudzí bez vlaku nestrieľa', 'Pancierový vlak tu nejde.', $t( mytn_kanon_vystrel( 2, array(), $T ) ) );
$VEZ( 2, 'h1', $T );
over( 'cestujúci bez povolenia', 'Ku kanónu ťa musí pustiť ten, kto vlak vedie.', $t( mytn_kanon_vystrel( 2, array(), $T + 15000 ) ) );
over( 'žiadosť', array( array( 'smie' => 0 ), 'Už si požiadal, počkaj na odpoveď.' ), array( mytn_kanon_rest( 2, array( 'akcia' => 'kanonziadam' ), $T ), $t( mytn_kanon_rest( 2, array( 'akcia' => 'kanonziadam' ), $T + 1000 ) ) ) );
over( 'kto vo vlaku nie je, toho pustiť nejde', 'Hráč už v tvojom vlaku nie je.', $t( mytn_kanon_rest( 1, array( 'akcia' => 'kanonpusti', 'komu' => 3, 'on' => 1 ), $T ) ) );
over( 'pustený', 2, mytn_kanon_rest( 1, array( 'akcia' => 'kanonpusti', 'komu' => 2, 'on' => 1 ), $T )['strelec'] );
over( 'strelec míňa náboje majiteľa', array( 26, 26 ), array( mytn_kanon_vystrel( 2, array(), $T + 15000 )['naboje'], mytn_kanon_naboje( 1 ) ) );
over( 'zásah patrí strelcovi', 19.3, mytn_kanon_zasah( 2, $T + 16000 )['x'] );
over( 'majiteľ zatiaľ nestrieľa', 'Pri kanóne sedí tvoj strelec.', $t( mytn_kanon_vystrel( 1, array(), $T + 20000 ) ) );
mytn_kanon_rest( 1, array( 'akcia' => 'kanonpusti', 'on' => 0 ), $T );
over( 'odvolaný', 'Ku kanónu ťa musí pustiť ten, kto vlak vedie.', $t( mytn_kanon_vystrel( 2, array(), $T + 20000 ) ) );
update_user_meta( 1, 'mytn_naboje', 0 );
over( 'prázdna zásoba', 'Nemáš náboje. Kúpiš ich v depe.', $t( mytn_kanon_vystrel( 1, array(), $T + 20000 ) ) );
update_option( 'mytn_kanon_nast', array( 'zap' => 0 ) );
over( 'vypnutá streľba', 'Streľba je teraz vypnutá.', $t( mytn_kanon_vystrel( 1, array(), $T + 30000 ) ) );
