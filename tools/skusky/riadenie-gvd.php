<?php
/** Skúška servera: vlaky mimo grafikonu (prevzatie, výplata, stiahnutie) a stiahnutie vlaku podľa grafikonu len správcom. Spustenie: php tools/skusky/riadenie-gvd.php */
$KTO = 1;
$SPRAVCA = 3;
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
function sync( $u, $rez, $poslat = array() ) { global $KTO; $KTO = $u; return mytn_sync( new WP_REST_Request( array( 'rezim' => $rez, 'od' => 0, 'poslat' => $poslat ) ) )->data; }
function zasahy() { global $wpdb; return (int) $wpdb->get_var( 'SELECT COUNT(*) n FROM wp_mytn_zasahy' ); }
$now = (int) ( microtime( true ) * 1000 );
$t0  = $now + 120000;
$G   = mytn_gvd_subor();
$den = 0;
for ( $d = 0; $d < $G['dni'] && ! $den; $d++ ) {
	for ( $n = 0; $n < 1500; $n += 7 ) {
		$q = mytn_gvd( $d * 10000 + $n );
		if ( $q && $q['z'][0]['od'] < $now - 86400000 ) { break; }
		if ( $q && $q['z'][0]['od'] > $now + 60000 && count( $q['z'] ) > 3 ) { $den = $d; $gvd = $d * 10000 + $n; break; }
	}
}
over( 'dnešný vlak z grafikonu sa našiel', true, $den > 0 );
$s   = $G['tr'][ $gvd % 10000 ][5];
$Z   = array( array( $s[0], $t0 - 60000, $t0 ), array( $s[3], $t0 + 600000, $t0 + 660000 ), array( $s[6] ?? $s[0], $t0 + 1500000, $t0 + 1560000 ) );
$id  = $den * 10000 + 9001;

// vlak mimo grafikonu
mytn_vlastne_uloz( array( array( $id, 'Os 90010', 'Os', 7, $Z ), array( 5, 'zlý', 'R', 7, $Z ), 'x' ), $now );
over( 'zo servera premávky sa uloží len vlak mimo grafikonu', array( $id ), array_keys( mytn_vlastne() ) );
$q = mytn_gvd( $id );
over( 'web pozná jeho číslo a zastávky', array( 'Os 90010', 3 ), array( $q['cislo'], count( $q['z'] ) ) );
over( 'neznámy vlak mimo grafikonu nie je', null, mytn_gvd( $id + 5 ) );
xp( 1, 9000 );
$r = mytn_misia_rest( new WP_REST_Request( array( 'akcia' => 'prijat', 'nova' => 1, 'gvd' => $id, 'od' => 0, 'ob' => 1 ) ) );
over( 'hráč ho prevezme', '', is_wp_error( $r ) ? $r->m : '' );
sync( 1, 'dispecer', array( array( 'typ' => 'zasah', 'gvd' => $id, 'i' => 1, 'd' => 120 ) ) );
over( 'výpravca ho zdrží', 1, zasahy() );
mytn_vlastne_uloz( array(), $now );
over( 'po stiahnutí ho web ešte pozná (rozbehnutá jazda)', true, (bool) mytn_gvd( $id ) );
$KTO = 2;
update_option( 'mytn_server_viac', 1 );
xp( 2, 9000 );
$r = mytn_misia_rest( new WP_REST_Request( array( 'akcia' => 'prijat', 'nova' => 1, 'gvd' => $id, 'od' => 0, 'ob' => 1 ) ) );
over( 'stiahnutý sa už prevziať nedá', 'Tento vlak je stiahnutý z trate, vyber iný.', is_wp_error( $r ) ? $r->m : '' );

// vlak podľa grafikonu
$st = array( array( 'typ' => 'stiahni', 'gvd' => $gvd, 'cas' => $now + 60000 ) );
sync( 1, 'mapa' );
sync( 1, 'dispecer', $st );
over( 'výpravca vlak podľa grafikonu nestiahne', 0, count( mytn_stiahnute( $now ) ) );
$zas = array( array( 'typ' => 'zasah', 'gvd' => $gvd, 'i' => 1, 'd' => 60 ) );
$bolo = zasahy();
update_option( 'mytn_gvd_len_spravca', 0 ); // staré nastavenie uložené spolu s XP už nerozhoduje
over( 'výpravca predvolene nesmie meniť vlaky podľa grafikonu', false, mytn_smie_gvd( 1 ) );
sync( 1, 'dispecer', $zas );
over( 'výpravca vlak podľa grafikonu nezdrží', $bolo, zasahy() );
over( 'správca ho zdržať smie', true, mytn_smie_gvd( 3 ) );
update_option( 'mytn_gvd_spravca', 0 );
sync( 1, 'dispecer', $zas );
over( 'keď to správca povolí všetkým, výpravca ho zdrží', $bolo + 1, zasahy() );
update_option( 'mytn_gvd_spravca', 1 );
sync( 1, 'mapa' );
sync( 3, 'dispecer', $st );
over( 'správca ho stiahne', array( $gvd ), array_column( mytn_stiahnute( $now ), 0 ) );
sync( 3, 'dispecer', $st );
over( 'druhý raz sa nezapíše', 1, count( mytn_stiahnute( $now ) ) );
over( 'stiahnutý je medzi vlakmi, ktoré nejazdia', true, in_array( $gvd, array_column( mytn_nejazdia( $now ), 0 ), true ) );
// prednosť pri výhybkách: najväčší podiel v stanici
foreach ( array( array( 1, 1, 10 ), array( 2, 2, 20 ), array( 3, 2, 30 ) ) as $q ) { $wpdb->insert( mytn_pod_tab(), array( 'st' => 'Vrútky', 'c' => $q[0], 'user_id' => $q[1], 'plat' => 1, 'cas' => $q[2] ) ); }
update_option( 'mytn_server_viac', 1 );
xp( 2, 9000 );
function plan_st( $u, $pl, $rez = 'dispecer' ) { global $KTO; $KTO = $u; return mytn_sync( new WP_REST_Request( array( 'rezim' => $rez, 'od' => 0, 'poslat' => array(), 'pl' => $pl ) ) )->data['prv']; }
$q = plan_st( 1, 'Vrútky' );
over( 'výpravca vidí, kto má prednosť, a že tam nie je', array( 'Vrútky', 2, false ), array( $q['pl'], $q['id'], $q['tu'] ) );
plan_st( 2, 'Žilina' );
over( 'majiteľ podielu v inej stanici sa neráta', false, plan_st( 1, 'Vrútky' )['tu'] );
over( 'majiteľ podielu dostane svoju prednosť, aj keď stanicu ešte neovláda', array( 2, true ), array_values( array_intersect_key( plan_st( 2, 'Vrútky' ), array( 'id' => 1, 'tu' => 1 ) ) ) );
over( 'ostatní vidia, že prišiel', true, plan_st( 1, 'Vrútky' )['tu'] );
plan_st( 2, '', 'mapa' );
over( 'keď skončí s riadením, prednosť neplatí', false, plan_st( 1, 'Vrútky' )['tu'] );
over( 'stanica bez podielov', null, plan_st( 1, 'Žilina' ) );
over( 'mimo riadenia sa nič neposiela', null, plan_st( 1, 'Vrútky', 'mapa' ) );
over( 'bez otvoreného plánu tiež nie', null, plan_st( 1, array( 'x' ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
