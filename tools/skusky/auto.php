<?php
/** Skúška servera pre jazdu autom: poloha auta zo spojenia, zoznam pre ostatných, skrytý hráč, platnosť, cena taxíka a málo peňazí. Spustenie: php tools/skusky/auto.php (treba pdo_sqlite) */
class WP_REST_Response { public $data; function __construct( $d = null ) { $this->data = $d; } }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'listok', 'garaz', 'pozemky', 'vlastnictvo', 'auto' ) as $f ) {
	require_once MYTN_DIR . "includes/$f.php";
}
$t = (int) round( microtime( true ) * 1000 );
foreach ( array( 1 => 1000, 2 => 5 ) as $u => $e ) {
	$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => 100, 'peniaze' => $e, 'km' => 0, 'misie' => 0, 'druhy' => '{}' ) );
}
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_usermeta (user_id INTEGER, meta_key TEXT, meta_value TEXT)' );
$pis = function ( $u, $d, $taj = 0 ) use ( $t ) { // zapíše cez hru a výsledok dá aj do tabuľky, z ktorej sa číta zoznam
	global $META, $wpdb;
	mytn_auto_zapis( $u, $d, $t, $taj );
	$wpdb->query( "DELETE FROM wp_usermeta WHERE user_id = $u" );
	if ( ! empty( $META[ $u ]['mytn_auto'] ) ) {
		$wpdb->insert( 'wp_usermeta', array( 'user_id' => $u, 'meta_key' => 'mytn_auto', 'meta_value' => $META[ $u ]['mytn_auto'] ) );
	}
};
$auto = array( 'x' => 19.6057, 'y' => 49.0896, 'a' => 1.2, 'v' => 13.4, 't' => 'auto', 'k' => 5, 'c' => 0x3f6f9a, 'n' => 'Sedan "S"', 'ciel' => 382 );
$pis( 1, $auto );
$L = mytn_auta_zoznam( 2, $t + 2000 );
over( 'druhý hráč auto vidí', array( 1, 1, 19.6057, 'auto', 382, 2.0, false ), array( count( $L ), $L[0]['id'], $L[0]['x'], $L[0]['t'], $L[0]['ciel'], (float) $L[0]['vek'], isset( $L[0]['taj'] ) ) );
over( 'sám seba v zozname nemá', 0, count( mytn_auta_zoznam( 1, $t ) ) );
over( 'poloha pre zrážky', array( 'x' => 19.6057, 'y' => 49.0896, 'v' => 13.4, 'taxi' => 0 ), mytn_auto_poloha( 1, $t + 1000 ) );
over( 'po 25 sekundách neplatí', array( null, 0 ), array( mytn_auto_poloha( 1, $t + 26000 ), count( mytn_auta_zoznam( 2, $t + 26000 ) ) ) );
$pis( 1, array( 't' => 'taxi', 'v' => 999, 'k' => 99 ) + $auto, 1 );
over( 'skrytého nevidno, server ho pozná', array( 0, 1, 60 ), array( count( mytn_auta_zoznam( 2, $t ) ), mytn_auto_poloha( 1, $t )['taxi'], (int) mytn_auto_poloha( 1, $t )['v'] ) );
$pis( 1, array( 'x' => 'abc', 'y' => 1 ) );
over( 'nezmysel alebo vystúpenie polohu zmaže', null, mytn_auto_poloha( 1, $t ) );
$S = mytn_stanice_siet();
$i = fn( $n ) => array_search( $n, array_column( $S, 0 ), true );
$x = mytn_auto_rest( 1, array( 'akcia' => 'taxi', 'z' => $i( 'Liptovský Mikuláš' ), 'st' => $i( 'Ružomberok' ) ), $t );
over( 'taxík Liptovský Mikuláš – Ružomberok sa zaplatí', array( true, 1000 - $x['eur'] ), array( $x['eur'] > 25 && $x['eur'] < 50, (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 1' ) ) );
$wpdb->query( 'CREATE UNIQUE INDEX IF NOT EXISTS taxi_raz ON wp_mytn_pohyby (raz)' );
$ma  = fn() => (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 1' );
$ide = fn( $k, $cas = 0 ) => mytn_auto_rest( 1, array( 'akcia' => 'taxi', 'z' => $i( 'Liptovský Mikuláš' ), 'st' => $i( 'Ružomberok' ) ) + ( $k ? array( 'k' => $k ) : array() ), $t + $cas );
$e   = $ma();
for ( $j = 0; $j < 4; $j++ ) {
	$x = $ide( 'objednavka1' );
}
over( 'štyri rovnaké objednávky zaplatia raz', array( true, $e - $x['eur'] ), array( $x['ok'], $ma() ) );
$x = $ide( 'objednavka2' );
over( 'nová objednávka sa platí znova', $e - 2 * $x['eur'], $ma() );
$ide( '' );
$ide( '' );
over( 'bez čísla objednávky raz za 30 sekúnd', $e - 2 * $x['eur'], $ma() );
over( 'bez peňazí neodvezie', true, is_wp_error( mytn_auto_rest( 2, array( 'akcia' => 'taxi', 'z' => $i( 'Liptovský Mikuláš' ), 'st' => $i( 'Košice' ) ), $t ) ) );
over( 'neznáma stanica', true, is_wp_error( mytn_auto_rest( 1, array( 'akcia' => 'taxi', 'z' => 1, 'st' => 99999 ), $t ) ) );
// telefón: miesta mimo staníc a volanie odkiaľkoľvek
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 1000 WHERE user_id = 1' );
$tel = fn( $u, $d ) => mytn_auto_rest( $u, array( 'akcia' => 'taxi' ) + $d, $t );
$rk  = array( 'od' => array( 19.30893, 49.08272 ), 'k' => 'telefon0001' );
$x   = $tel( 1, array( 'ciel' => 'liskova' ) + $rk );
over( 'z Ružomberka na letisko Lisková', array( 9, 991 ), array( $x['eur'], $ma() ) );
$tel( 1, array( 'ciel' => 'liskova' ) + $rk );
over( 'tá istá objednávka sa platí raz', 991, $ma() );
over( 'pod Predný Choč a do stanice z miesta', array( 9, true ), array( $tel( 1, array( 'ciel' => 'choc', 'k' => 'telefon0002' ) + $rk )['eur'], $tel( 1, array( 'st' => $i( 'Liptovský Mikuláš' ), 'k' => 'telefon0003' ) + $rk )['ok'] ) );
foreach ( array( 'pozemky', 'letiska', 'priemysel', 'rdepa' ) as $q ) {
	"mytn_{$q}_install"();
}
$wpdb->insert( mytn_poz_tab(), array( 'user_id' => 1, 'druh' => 'depo', 'poz' => 'TT1', 'nazov' => 'Moje depo', 'plat' => 5, 'cas' => 1, 'data' => '[]' ) );
$wpdb->insert( mytn_let_tab(), array( 'letisko' => 'poprad', 'user_id' => 1, 'plat' => 5, 'cas' => 1 ) );
$pk = array_key_first( mytn_prm_miesta() );
$wpdb->insert( mytn_prm_tab(), array( 'podnik' => $pk, 'user_id' => 1, 'plat' => 5, 'cas' => 1 ) );
$moje = mytn_auto_rest( 1, array( 'akcia' => 'taximiesta' ), $t )['moje'];
over( 'vlastné miesta: pozemok a podnik, letiská sú v zozname pre všetkých', array( 'depo:TT1', 'priemysel:' . $pk ), array_column( $moje, 'id' ) );
over( 'na vlastný pozemok áno, na cudzí nie', array( false, true ), array( is_wp_error( $tel( 1, array( 'ciel' => 'depo:TT1', 'k' => 'telefon0004' ) + $rk ) ), is_wp_error( $tel( 2, array( 'ciel' => 'depo:TT1', 'k' => 'telefon0005' ) + $rk ) ) ) );
$e = $ma();
foreach ( array( array( 'ciel' => 'nic' ), array( 'ciel' => array( 1 ) ), array( 'ciel' => 'choc', 'od' => array( 'a', 2 ) ), array( 'ciel' => 'choc', 'od' => 5 ), array( 'ciel' => 'choc', 'od' => array( 200, 90 ) ) ) as $n => $d ) {
	over( 'nezmysel ' . $n . ' sa odmietne', true, is_wp_error( $tel( 1, $d + $rk ) ) );
}
over( 'nezmysly nič nestáli', $e, $ma() );
$wpdb->query( 'DELETE FROM ' . mytn_poz_tab() ); // ďalej sa skúša iný pozemok
over( 'auto si smie vziať', array( 'ok' => true ), mytn_auto_rest( 1, array( 'akcia' => 'autovezmi' ), $t ) );
// zamknuté autá
if ( ! function_exists( 'wp_rand' ) ) {
	function wp_rand() { return random_int( 0, 1 << 30 ); }
}
$zam = fn( $u, $a, $d = array() ) => mytn_autozam_rest( $u, array( 'akcia' => $a ) + $d, (int) round( microtime( true ) * 1000 ) );
$m   = $S[ $i( 'Liptovský Mikuláš' ) ];
$tu  = array( 'x' => $m[1] / 1e7 + 0.001, 'y' => $m[2] / 1e7, 'a' => 1, 'k' => 5, 'c' => 0x2d5fa5 );
$r1  = $zam( 1, 'autozamkni', $tu );
over( 'auto sa zamkne na 7 dní pri stanici', array( 1, $i( 'Liptovský Mikuláš' ), 7 ), array( count( $r1['moje'] ), $r1['moje'][0]['st'], (int) round( ( $r1['moje'][0]['do'] - microtime( true ) * 1000 ) / 86400000 ) ) );
over( 'druhé áno, tretie nie', array( 2, true ), array( count( $zam( 1, 'autozamkni', $tu )['moje'] ), is_wp_error( $zam( 1, 'autozamkni', $tu ) ) ) );
over( 'ďaleko od stanice nie', true, is_wp_error( $zam( 2, 'autozamkni', array( 'x' => 19.35, 'y' => 48.95 ) + $tu ) ) );
over( 'nezmyselné miesto nie', true, is_wp_error( $zam( 2, 'autozamkni', array( 'x' => 'abc' ) ) ) );
$wpdb->insert( 'wp_usermeta', array( 'user_id' => 1, 'meta_key' => 'mytn_autozam', 'meta_value' => $META[1]['mytn_autozam'] ) );
$v = $zam( 2, 'autookolie', $tu );
over( 'druhý hráč ich vidí, medzi svojimi nemá', array( 2, 0, 1 ), array( count( $v['ine'] ), count( $v['moje'] ), $v['ine'][0]['hrac'] ) );
over( 'majiteľ ich medzi cudzími nemá, 5 km ďalej nie sú', array( 0, 0 ), array( count( $zam( 1, 'autookolie', $tu )['ine'] ), count( $zam( 2, 'autookolie', array( 'x' => $tu['x'] + 0.07 ) + $tu )['ine'] ) ) );
over( 'cudzie auto nikto neodomkne', true, is_wp_error( $zam( 2, 'autoodomkni', array( 'id' => $r1['moje'][0]['id'] ) ) ) );
over( 'svoje odomkne raz', array( 1, true ), array( count( $zam( 1, 'autoodomkni', array( 'id' => $r1['moje'][0]['id'] ) )['moje'] ), is_wp_error( $zam( 1, 'autoodomkni', array( 'id' => $r1['moje'][0]['id'] ) ) ) ) );
$pz = json_decode( file_get_contents( MYTN_DIR . 'assets/pozemky.json' ), true )['p'][0];
$wpdb->insert( mytn_poz_tab(), array( 'poz' => $pz['id'], 'user_id' => 2, 'druh' => 'depo', 'nazov' => 'Moje', 'plat' => 0, 'rev' => 1, 'data' => '[]' ) );
$pm = array( 'x' => $pz['lo'] / 1e7, 'y' => $pz['la'] / 1e7 ) + $tu;
over( 'na vlastnom pozemku sa zamkne a má jeho názov, cudzí nie', array( $pz['n'], false ), array( $zam( 2, 'autozamkni', $pm )['moje'][0]['poz'] ?? '', '' !== mytn_autozam_pozemok( 1, $pm['x'], $pm['y'] ) ) );
$L = mytn_autozam( 1 );
$L[0]['do'] = 1;
mytn_autozam_uloz( 1, $L );
over( 'po týždni auto zmizne', 0, count( mytn_autozam( 1 ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
