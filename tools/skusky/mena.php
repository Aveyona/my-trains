<?php
/** Skúška adresy /mena: mená hráčov pre Mapu podľa čísel, len tí, ktorých ukazuje aj /sync. Spustenie: php tools/skusky/mena.php (treba pdo_sqlite) */
class WP_REST_Response { public $data; function __construct( $d = null ) { $this->data = $d; } }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'garaz', 'auto', 'online' ) as $f ) {
	require_once MYTN_DIR . "includes/$f.php";
}
if ( ! function_exists( 'update_meta_cache' ) ) {
	function update_meta_cache() {}
}
$t = (int) round( microtime( true ) * 1000 );
$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => 1, 'xp' => 100, 'peniaze' => 0, 'km' => 0, 'misie' => 0, 'druhy' => '{}' ) );
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_mytn_hraci (user_id INTEGER PRIMARY KEY, rezim TEXT, data TEXT, cas INTEGER)' );
$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'data' => '{"vlak":"Os 7805","x":19.3}', 'cas' => $t ) );
$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 2, 'rezim' => 'volne', 'data' => '{"vlak":"voľná jazda"}', 'cas' => $t - 60000 ) ); // dávno sa neozval
mytn_auto_zapis( 3, array( 'x' => 19.6, 'y' => 49.08, 'a' => 0, 'v' => 5, 't' => 'taxi', 'k' => 2, 'n' => 'Taxík' ), $t );
mytn_auto_zapis( 4, array( 'x' => 19.6, 'y' => 49.08, 'a' => 0, 'v' => 5, 't' => 'auto', 'k' => 2, 'n' => 'Sedan' ), $t, 1 ); // tajné
$M = mytn_mena( new WP_REST_Request( array( 'ids' => array( 1, 2, 3, 4, 1, -5, 'x' ) ) ) )->data['mena'];
$p = array_column( $M, null, 'id' );
over( 'vráti len hráčov, ktorých teraz vidno', array( 1, 3 ), array_keys( $p ) );
over( 'vlak hráča', array( 'online', 'Os 7805', true, true ), array( $p[1]['rezim'], $p[1]['vlak'], '' !== $p[1]['meno'], $p[1]['ur'] >= 1 ) );
over( 'auto hráča', array( 'taxi', 'Taxík' ), array( $p[3]['rezim'], $p[3]['vlak'] ) );
over( 'prázdna otázka', array(), mytn_mena( new WP_REST_Request( array() ) )->data['mena'] );
over( 'najviac 200 čísel', true, count( mytn_mena( new WP_REST_Request( array( 'ids' => range( 1, 500 ) ) ) )->data['mena'] ) <= 200 );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
