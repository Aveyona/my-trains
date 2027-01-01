<?php
/**
 * My Trains: rebríček najbohatších hráčov v Mojom biznise: čo kto vlastní a koľko zarába za deň. Kreslí ho src/bohati.js.
 * Bohatstvo = peniaze na účte + ceny, za ktoré hráč svoj majetok kúpil, - dlh v banke. Denný príjem je ten istý priemer, aký ráta banka (mytn_banka_prijmy).
 * Nič nezapisuje. Von ide len herné meno, dlh nikdy zvlášť. Skúšobné účty v rebríčku nie sú.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_BOH_NAJ  = 30; // miest v každom poradí
const MYTN_BOH_PLAT = 300; // sekúnd platí spočítané poradie

/** Majetok hráčov: hráč => riadky [ k druh ako v mytn_biznis() alebo vozidlo, n názov, kde miesto na mape, ks percentá stanice, kusy vozidla alebo 1 pri zachránenej farme, plat zaplatené, den priemerný zárobok za deň od kúpy, cas od kedy, 0 = nevie sa ]. $len = len tento hráč, 0 = všetci. */
function mytn_boh_majetok( $len = 0 ) {
	global $wpdb;
	$o   = array();
	$now = time();
	$daj = function ( $u, $k, $n, $kde, $ks, $plat, $zar = 0, $cas = 0, $od = null ) use ( &$o, $now, $len ) {
		if ( ! $len || (int) $u === (int) $len ) {
			$o[ (int) $u ][] = array( $k, (string) $n, (string) $kde, (int) $ks, (int) $plat, (int) round( $zar / max( 1, ( $now - $cas ) / 86400 ) ), (int) ( $od ?? $cas ) );
		}
	};
	$z = mytn_vlast_zarobky();
	foreach ( (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_poz_tab() . " WHERE druh = 'depo'" ) as $r ) { // phpcs:ignore WordPress.DB
		$daj( $r->user_id, 'depo', $r->skry ? 'Vlastné depo' : $r->nazov, $r->poz, 0, mytn_vlast_plat( $r ), 0, (int) $r->cas ); // z pozemkov sa nezarába
	}
	foreach ( mytn_pod_prehlad() as $r ) {
		$daj( $r->user_id, 'stanica', $r->st, $r->st, $r->ks, $r->plat, $r->zar, $r->cas );
	}
	foreach ( mytn_syp_prehlad() as $r ) {
		$daj( $r->user_id, 'sypka', 'Silo ' . $r->st, $r->st, 0, $r->plat, $r->zar, $r->cas );
	}
	foreach ( mytn_far_prehlad() as $r ) {
		$daj( $r->user_id, 'farma', MYTN_FARMY[ $r->farma ]['n'] ?? $r->farma, $r->farma, $r->zach ? 1 : 0, $r->plat, $r->zar, $r->zach ? $r->zach : $r->cas, $r->cas ); // zarába od záchrany, vlastní ju od kúpy
	}
	foreach ( mytn_ban_prehlad() as $r ) {
		$daj( $r->user_id, 'bana', MYTN_BANE[ $r->bana ]['n'] ?? $r->bana, $r->bana, 0, $r->plat, $r->zar, $r->cas );
	}
	foreach ( mytn_prm_prehlad() as $r ) {
		$daj( $r->user_id, 'priemysel', mytn_prm_miesta()[ $r->podnik ]['n'] ?? $r->podnik, $r->podnik, 0, $r->plat, $r->zar, $r->cas );
	}
	foreach ( mytn_let_prehlad() as $r ) {
		$daj( $r->user_id, 'letisko', mytn_let_vsetky()[ $r->letisko ]['n'] ?? $r->letisko, $r->letisko, 0, $r->plat, $r->zar, $r->cas );
	}
	foreach ( mytn_rdp_prehlad() as $r ) {
		$daj( $r->user_id, 'rdepo', mytn_rdepa()[ $r->rdepo ]['n'] ?? $r->rdepo, $r->rdepo, 0, $r->plat, 0, $r->cas );
	}
	foreach ( mytn_kpa_prehlad() as $r ) {
		$daj( $r->user_id, 'kupalisko', MYTN_KUPALISKA[ $r->kupalisko ]['n'] ?? $r->kupalisko, $r->kupalisko, 0, $r->plat, $r->zar, $r->cas );
	}
	foreach ( mytn_psych_prehlad() as $r ) {
		$daj( $r->user_id, 'psych', MYTN_PSYCH[ $r->budova ]['n'] ?? $r->budova, $r->budova, 0, $r->plat, $r->zar, $r->cas );
	}
	foreach ( mytn_ur_prehlad() as $r ) {
		$daj( $r->user_id, 'urad', MYTN_URAD[ $r->urad ]['n'] ?? $r->urad, $r->urad, 0, $r->plat, $r->zar, $r->cas );
	}
	foreach ( mytn_sta_prehlad() as $r ) {
		$daj( $r->user_id, 'stadion', isset( MYTN_STADIONY[ $r->stadion ] ) ? MYTN_STADIONY[ $r->stadion ]['n'] . ', ' . MYTN_STADIONY[ $r->stadion ]['m'] : $r->stadion, $r->stadion, 0, $r->plat, $r->zar, $r->cas );
	}
	foreach ( function_exists( 'mytn_kup_prehlad' ) ? mytn_kup_prehlad() : array() as $r ) {
		$daj( $r->user_id, 'kupele', MYTN_KUP_MIEST['korytnica']['n'], 'korytnica', 0, $r->plat, $r->zar, $r->cas );
	}
	foreach ( mytn_cb_prehlad() as $r ) {
		$daj( $r->user_id, 'cbanka', MYTN_CB_MIESTO['n'], 'cbanka', $r->ks, $r->plat, $r->zar, $r->cas );
	}
	$c = mytn_cennik();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, rusen, typ, COUNT(*) n, SUM(cena) plat FROM {$wpdb->prefix}mytn_garaz WHERE user_id = %d OR %d = 0 GROUP BY user_id, rusen, typ ORDER BY rusen DESC, plat DESC, typ", $len, $len ) ) as $r ) { // phpcs:ignore WordPress.DB
		$daj( $r->user_id, 'vozidlo', $c[ $r->rusen ? 'r' : 'v' ][ $r->typ ]['n'] ?? $r->typ, '', $r->n, $r->plat );
	}
	return $o;
}

/** Všetci hráči: hráč => [ b bohatstvo, u na účte po odrátaní dlhu, h hodnota majetku, d denný príjem, xp, misie, km, pb a pd miesto podľa bohatstva a podľa príjmu ]; naj = majetok hráčov, ktorí sa v rebríčku ukážu. */
function mytn_boh_poradie() {
	global $wpdb;
	$o = get_transient( 'mytn_bohati' );
	if ( is_array( $o ) ) {
		return $o;
	}
	$p = $wpdb->prefix;
	$M = mytn_boh_majetok();
	$D = mytn_banka_prijmy( mytn_banka_nast() );
	$B = array();
	foreach ( (array) $wpdb->get_results( 'SELECT user_id, istina + dlzne dlh FROM ' . mytn_banka_tab() . ' WHERE aktivna IS NOT NULL' ) as $r ) { // phpcs:ignore WordPress.DB
		$B[ (int) $r->user_id ] = (int) $r->dlh;
	}
	$H = array();
	foreach ( (array) $wpdb->get_results( "SELECT p.user_id, p.peniaze, p.xp, p.misie, p.km FROM {$p}mytn_profil p JOIN {$wpdb->users} u ON u.ID = p.user_id WHERE 1 = 1" . mytn_bez_testerov( 'p.user_id' ) . ' ORDER BY p.user_id' ) as $r ) { // phpcs:ignore WordPress.DB
		$i       = (int) $r->user_id;
		$u       = (int) $r->peniaze - ( $B[ $i ] ?? 0 );
		$h       = (int) array_sum( array_column( $M[ $i ] ?? array(), 4 ) );
		$H[ $i ] = array( 'b' => $u + $h, 'u' => $u, 'h' => $h, 'd' => $D[ $i ] ?? 0, 'xp' => (int) $r->xp, 'misie' => (int) $r->misie, 'km' => (int) $r->km );
	}
	$naj = array();
	foreach ( array( 'd' => 'pd', 'b' => 'pb' ) as $k => $por ) {
		$K = array_keys( $H );
		usort( $K, fn( $a, $b ) => array( $H[ $b ][ $k ], $a ) <=> array( $H[ $a ][ $k ], $b ) );
		foreach ( $K as $i => $u ) {
			$H[ $u ][ $por ] = $i + 1;
			if ( $i < MYTN_BOH_NAJ ) {
				$naj[ $u ] = $M[ $u ] ?? array();
			}
		}
	}
	$o = array( 'cas' => time(), 'h' => $H, 'naj' => $naj );
	set_transient( 'mytn_bohati', $o, MYTN_BOH_PLAT );
	return $o;
}

/** Rebríček pre hráča $uid: n = koľko hráčov sa ráta, cas = kedy sa spočítal, l = hráči z oboch poradí a on sám. */
function mytn_bohati( $uid ) {
	$uid = (int) $uid;
	$o   = mytn_boh_poradie();
	$N   = $o['naj'];
	if ( isset( $o['h'][ $uid ] ) && ! isset( $N[ $uid ] ) ) {
		$N[ $uid ] = mytn_boh_majetok( $uid )[ $uid ] ?? array();
	}
	$N && cache_users( array_keys( $N ) );
	$L = array();
	foreach ( $N as $u => $M ) {
		$q = $o['h'][ $u ];
		if ( $u !== $uid && function_exists( 'mytn_kup_zap' ) && ! mytn_kup_zap() ) {
			$M = array_filter( $M, fn( $x ) => 'kupele' !== $x[0] ); // kým nie sú pre hráčov zapnuté, cudzie sa neukazujú
		}
		$L[] = array( 'm' => mytn_text_von( mytn_meno( $u ), 40 ) ?: 'Hráč', 'ja' => $u === $uid, 'ur' => mytn_uroven( $q['xp'] ), 'o' => $u !== $uid && mytn_biz_tajne( $uid ) ? array() : array_values( $M ) ) + array_diff_key( $q, array( 'xp' => 1 ) );
	}
	return array( 'n' => count( $o['h'] ), 'cas' => $o['cas'], 'naj' => MYTN_BOH_NAJ, 'dni' => mytn_banka_nast()['okno'], 'l' => $L );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/bohati', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn() => mytn_bohati( get_current_user_id() ) ) );
} );
