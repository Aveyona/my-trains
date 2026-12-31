<?php
/** Skúška servera: riadenie premávky je len pre hráčov s dosť XP. Spustenie: php tools/skusky/riadenie.php */
$KTO = 1;
$SPRAVCA = 0;
function current_user_can() { global $KTO, $SPRAVCA; return $KTO === $SPRAVCA; }
function user_can( $u ) { global $SPRAVCA; return (int) $u === $SPRAVCA; }
function get_current_user_id() { global $KTO; return $KTO; }
function delete_option( $k ) { global $OPT; unset( $OPT[ $k ] ); return true; }
class WP_REST_Response { public $data; function __construct( $d ) { $this->data = $d; } function header() {} }
function wp_rand( $a = 0, $b = 1 ) { return $b; }
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vezie.php';
update_option( 'mytn_mimoriadnosti', array( 'mesk' => 0, 'naklad' => 0 ) );
foreach ( array( 'mytn_server_ohlas', 'mytn_push_zacal', 'mytn_server' ) as $f ) {
	if ( ! function_exists( $f ) ) { eval( "function $f() { return null; }" ); }
}
function xp( $u, $n ) { global $wpdb; $wpdb->replace( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => $n, 'druhy' => '{}' ) ); }
function sync( $u, $rez, $poslat = array() ) { global $KTO; $KTO = $u; $r = mytn_sync( new WP_REST_Request( array( 'rezim' => $rez, 'od' => 0, 'poslat' => $poslat ) ) ); return $r->data['dispecer']['id'] ?? 0; }
function zasahy() { global $wpdb; return (int) $wpdb->get_var( 'SELECT COUNT(*) n FROM wp_mytn_zasahy' ); }
$z = array( array( 'typ' => 'zasah', 'gvd' => 12345, 'i' => 0, 'd' => 120 ) );

over( 'hranica bez nastavenia', 5000, mytn_riadenie_xp() );
xp( 1, 4999 );
over( '4 999 XP nesmie', 0, sync( 1, 'dispecer', $z ) );
over( 'zásah bez XP sa nezapíše', 0, zasahy() );
xp( 1, 5000 );
over( '5 000 XP smie', 1, sync( 1, 'dispecer' ) );
sync( 1, 'dispecer', $z );
over( 'vlak podľa grafikonu mení predvolene len správca', 0, zasahy() );
update_option( 'mytn_gvd_spravca', 0 );
sync( 1, 'dispecer', $z );
over( 'jeho zásah sa zapíše', 1, zasahy() );
xp( 1, 100 );
over( 'po treste riadi ďalej', 1, sync( 1, 'dispecer' ) );
xp( 2, 9000 );
over( 'druhý ho nevystrieda', 1, sync( 2, 'dispecer' ) );
over( 'odíde', 0, sync( 1, 'mapa' ) );
over( 'znova už nesmie', 0, sync( 1, 'dispecer' ) );
over( 'druhý teraz smie', 2, sync( 2, 'dispecer' ) );
sync( 2, 'mapa' );
over( 'hráč bez profilu nesmie', 0, sync( 3, 'dispecer' ) );
$SPRAVCA = 3;
over( 'správca smie vždy', 3, sync( 3, 'dispecer' ) );
sync( 3, 'mapa' );
update_option( 'mytn_riadenie_xp', 50 );
over( 'zmenená hranica platí', 1, sync( 1, 'dispecer' ) );
update_option( 'mytn_riadenie_xp', 5000 );
update_option( 'mytn_server_viac', 1 );
xp( 1, 9000 );
over( 'prvý riadi', 1, sync( 1, 'dispecer' ) );
over( 'druhý riadi tiež', 2, sync( 2, 'dispecer' ) );
over( 'prvý o miesto neprišiel', 1, sync( 1, 'dispecer' ) );
over( 'hráč vidí toho, kto prišiel prvý', 1, sync( 4, 'mapa' ) );
$KTO = 2;
mytn_sync( new WP_REST_Request( array( 'rezim' => 'dispecer', 'od' => 0, 'poslat' => array(), 'st' => 57 ) ) );
$KTO = 4;
$vyp = mytn_sync( new WP_REST_Request( array( 'rezim' => 'mapa', 'od' => 0, 'poslat' => array() ) ) )->data['vyp'];
over( 'mapa hráčov ukáže, kto riadi ktorú stanicu', '1:-1,2:57', implode( ',', array_map( function ( $q ) { return $q['id'] . ':' . $q['st']; }, $vyp ) ) );
over( 'bez XP nesmie ani popri iných', 1, sync( 5, 'dispecer' ) );
over( 'po odchode prvého vidno druhého', 2, sync( 1, 'mapa' ) );
over( 'druhý riadi ďalej', 2, sync( 2, 'dispecer' ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
