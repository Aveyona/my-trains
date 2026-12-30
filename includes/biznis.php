<?php
/**
 * My Trains: Môj biznis, spoločný prehľad majetku hráča: čo ho stálo depo, podiely a silá, koľko zarobili, koľko dostane pri predaji a príjem podľa dní.
 * fin = príjmy a výdavky za 30 dní podľa pohybov na účte (mytn_pohyby), kreslí ich src/biznis-financie.js.
 * Nič nezapisuje. Prevádzkové náklady stavby nemajú, preto sa ani neukazujú.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_BIZ_DNI = 14;
const MYTN_FIN_DNI = 30;

/** Druh pohybu pre graf: príjem z vlastníctva má predponu b a pozná sa podľa kľúča raz, ostatné kladné pohyby pri podnikoch sú predaj alebo vrátené peniaze. */
function mytn_biz_druh( $druh, $suma, $raz ) {
	$podnik = in_array( $druh, array( 'depo', 'stanica', 'sypka', 'farma', 'bana' ), true );
	if ( $suma < 0 ) {
		return $podnik ? 'kupa' : $druh;
	}
	if ( 'farma' === $druh && 0 === strpos( $raz, 'farmy-vsetky-' ) ) {
		return 'uloha'; // odmena za záchranu všetkých fariem
	}
	if ( 0 === strpos( $raz, 'stanice-herna-' ) ) {
		return 'bherna';
	}
	if ( $podnik ) {
		return '' !== $raz ? 'b' . $druh : 'predaj';
	}
	return 'uprava' === $druh ? 'predaj' : ( in_array( $druh, array( 'spravca', 'akcia', 'kod', 'uvitanie' ), true ) ? 'dar' : $druh );
}

/** od = odkedy hra pohyby zapisuje (ms), dni = posledných 30 dní, p = [ deň, druh, súčet ], výdavky sú záporné. */
function mytn_biz_fin( $uid ) {
	global $wpdb;
	$dni = array();
	for ( $i = MYTN_FIN_DNI - 1; $i >= 0; $i-- ) {
		$dni[] = mytn_ms_datum( mytn_polnoc( $i ) );
	}
	$S = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT cas, druh, suma, raz FROM {$wpdb->prefix}mytn_pohyby WHERE user_id = %d AND cas >= %d AND suma <> 0", $uid, mytn_polnoc( MYTN_FIN_DNI - 1 ) ) ) as $r ) { // phpcs:ignore WordPress.DB
		$k       = mytn_ms_datum( (int) $r->cas ) . ' ' . mytn_biz_druh( $r->druh, (int) $r->suma, (string) $r->raz ) . ( $r->suma < 0 ? ' -' : ' +' );
		$S[ $k ] = ( $S[ $k ] ?? 0 ) + (int) $r->suma;
	}
	$p = array();
	foreach ( $S as $k => $n ) {
		list( $d, $co ) = explode( ' ', $k );
		$p[]            = array( $d, $co, $n );
	}
	return array( 'od' => (int) get_option( 'mytn_pohyby_od', time() * 1000 ), 'dni' => $dni, 'p' => $p );
}

/**
 * maj = majetok: k druh ( depo, stanica, sypka, farma, bana ), n názov, kde pozemok alebo stanica, ks percentá, objekty alebo odvezené vlaky, plat zaplatené, zar zarobené, den priemer za deň od kúpy, predaj koľko dostane pri predaji, vrati o koľko dní sa cena vráti (null = zatiaľ sa nedá povedať).
 * dni = posledných 14 dní od najstaršieho: [ deň, depo, stanice, sýpky, farmy, bane ]; spolu = súčty.
 */
function mytn_biznis( $uid ) {
	global $wpdb;
	$now = time();
	$M   = array();
	$daj = function ( $k, $n, $kde, $ks, $plat, $zar, $cas, $predaj ) use ( &$M, $now ) {
		$den = $zar / max( 1, ( $now - $cas ) / 86400 );
		$M[] = array( 'k' => $k, 'n' => $n, 'kde' => $kde, 'ks' => $ks, 'plat' => $plat, 'zar' => $zar, 'cas' => $cas, 'den' => (int) round( $den ), 'predaj' => $predaj, 'vrati' => $zar >= $plat ? 0 : ( $den > 0 ? (int) ceil( ( $plat - $zar ) / $den ) : null ) );
	};
	$ph  = "{$wpdb->prefix}mytn_pohyby";
	$r   = mytn_poz_moje( $uid );
	if ( $r ) {
		$o = mytn_poz_objekty( $r );
		$z = (int) $wpdb->get_var( $wpdb->prepare( "SELECT SUM(suma) FROM $ph WHERE user_id = %d AND druh = 'depo' AND raz LIKE %s AND cas >= %d", $uid, 'depo-%', (int) $r->cas * 1000 ) ); // phpcs:ignore WordPress.DB
		$daj( 'depo', $r->nazov, $r->poz, count( $o ), (int) $r->plat + (int) array_sum( array_column( $o, 'c' ) ), $z, (int) $r->cas, mytn_poz_vykup( $r ) );
	}
	$v = array_column( mytn_pod_stav( $uid )['ja'], 'vykup', 'n' );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT st, COUNT(*) ks, SUM(plat) plat, MIN(cas) cas, SUM(zar) zar FROM ' . mytn_pod_tab() . ' WHERE user_id = %d GROUP BY st ORDER BY plat DESC', $uid ) ) as $q ) { // phpcs:ignore WordPress.DB
		$daj( 'stanica', $q->st, $q->st, (int) $q->ks, (int) $q->plat, (int) round( $q->zar ), (int) $q->cas, (int) ( $v[ $q->st ] ? end( $v[ $q->st ] ) : 0 ) );
	}
	$n = mytn_syp_nast();
	foreach ( mytn_syp_tab_riadky() as $q ) {
		if ( (int) $q->user_id === (int) $uid ) {
			$daj( 'sypka', $q->st, $q->st, (int) $q->vlaky, (int) $q->plat, (int) $q->zar, (int) $q->cas, mytn_syp_vykup( $q, $n ) );
		}
	}
	foreach ( mytn_far_moje( $uid ) as $f => $q ) {
		$daj( 'farma', MYTN_FARMY[ $f ]['n'], $f, $q->zach ? 1 : 0, (int) $q->plat, (int) $q->zar, (int) ( $q->zach ? $q->zach : $q->cas ), 0 );
	}
	$n = mytn_ban_nast();
	foreach ( mytn_ban_prehlad() as $q ) {
		if ( (int) $q->user_id === (int) $uid && isset( MYTN_BANE[ $q->bana ] ) ) {
			$daj( 'bana', MYTN_BANE[ $q->bana ]['n'], $q->bana, (int) $q->vlaky, (int) $q->plat, (int) $q->zar, (int) $q->cas, mytn_ban_vykup( $q, $n ) );
		}
	}
	$D = array();
	for ( $i = MYTN_BIZ_DNI - 1; $i >= 0; $i-- ) {
		$D[ mytn_ms_datum( mytn_polnoc( $i ) ) ] = array( 0, 0, 0, 0, 0 );
	}
	$S = array( 'depo' => array( 0, 'depo-%' ), 'stanica' => array( 1, 'stanice-%' ), 'sypka' => array( 2, 'sypka-%' ), 'farma' => array( 3, 'farma-%' ), 'bana' => array( 4, 'bana-%' ) ); // len príjem, nie predaj a náhrady
	foreach ( $S as $k => $q ) {
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT cas, suma FROM $ph WHERE user_id = %d AND druh = %s AND raz LIKE %s AND cas >= %d", $uid, $k, $q[1], mytn_polnoc( MYTN_BIZ_DNI - 1 ) ) ) as $r ) { // phpcs:ignore WordPress.DB
			$d = mytn_ms_datum( $r->cas );
			if ( isset( $D[ $d ] ) ) {
				$D[ $d ][ $q[0] ] += (int) $r->suma;
			}
		}
	}
	$s = fn( $k ) => (int) array_sum( array_column( $M, $k ) );
	return array( 'maj' => $M, 'dni' => array_map( fn( $d, $x ) => array_merge( array( $d ), $x ), array_keys( $D ), $D ), 'spolu' => array( 'plat' => $s( 'plat' ), 'zar' => $s( 'zar' ), 'den' => $s( 'den' ), 'predaj' => $s( 'predaj' ) ), 'fin' => mytn_biz_fin( $uid ) );
}

// hra volá POST s kľúčom (X-WP-Nonce): bez neho WordPress prihláseného hráča nepozná a odpovie 401
add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/biznis', array( 'methods' => array( 'GET', 'POST' ), 'permission_callback' => 'is_user_logged_in', 'callback' => fn() => mytn_biznis( get_current_user_id() ) ) );
} );
