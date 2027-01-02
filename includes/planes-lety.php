<?php
/**
 * My Planes: záznam letov, úroveň pilota, rekordy, odznaky a rebríček. Údaje sú vo vlastnej tabuľke mypl_lety, s jazdami My Trains nesúvisia.
 * Hra ohlási vzlet a koniec letu (src/planes/lety.js). Čas letu ráta server, vzdialenosť a výšku od hry obmedzí tým, čo sa za ten čas dá stihnúť.
 * Skúsenosti pilota sú oddelené od skúseností rušňovodiča a za lety sa nevyplácajú eurá.
 */
defined( 'ABSPATH' ) || exit;

const MYPL_LT_DB     = 1;
/** stroj => najvyššia rýchlosť voči zemi aj s vetrom (m/s), najvyššia výška (m n. m.), najrýchlejšie stúpanie (m/s) */
const MYPL_LT_STROJE = array( 'zaves' => array( 45, 2600, 8 ), 'motor' => array( 45, 3050, 8 ), 'vetron' => array( 80, 3200, 12 ), 'lietadlo' => array( 150, 4600, 20 ), 'vrtulnik' => array( 90, 3600, 15 ) );
/** odkiaľ sa štartuje: dĺžka, šírka, okruh v km; vzlet inde je vzlet z lúky */
const MYPL_LT_MIESTA = array( 'choc' => array( 19.32953, 49.11789, 1 ), 'liskova' => array( 19.3686, 49.0855, 2 ), 'kosice' => array( 21.2411, 48.6631, 4 ), 'poprad' => array( 20.2411, 49.0736, 4 ) );
const MYPL_LT_NAJM   = 20;    // kratší let (s) sa nezapíše
const MYPL_LT_NAJV   = 28800; // ani dlhší ako 8 hodín

function mypl_lety_tab() {
	return $GLOBALS['wpdb']->prefix . 'mypl_lety';
}

function mypl_lety_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mypl_lety (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  stroj varchar(12) NOT NULL,
  miesto varchar(16) NOT NULL DEFAULT '',
  cas bigint(20) unsigned NOT NULL,
  s int(10) unsigned NOT NULL,
  m int(10) unsigned NOT NULL DEFAULT 0,
  nm int(10) unsigned NOT NULL DEFAULT 0,
  pristal tinyint(3) unsigned NOT NULL DEFAULT 0,
  xp int(10) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  KEY hrac (user_id),
  KEY cas (cas)
) {$wpdb->get_charset_collate()};" );
}

/** Tabuľka vznikne pri prvom načítaní webu po vydaní. Kým sa to nepodarí, skúša sa to znova najviac raz za minútu. */
function mypl_lety_priprav() {
	global $wpdb;
	if ( MYPL_LT_DB === (int) get_option( 'mypl_lety_db' ) ) {
		return true;
	}
	if ( get_transient( 'mypl_lety_skusa' ) ) {
		return false;
	}
	set_transient( 'mypl_lety_skusa', 1, 60 );
	mypl_lety_install();
	if ( $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $wpdb->esc_like( mypl_lety_tab() ) ) ) !== mypl_lety_tab() ) { // phpcs:ignore WordPress.DB
		return false;
	}
	update_option( 'mypl_lety_db', MYPL_LT_DB, true );
	return true;
}
add_action( 'init', 'mypl_lety_priprav' );

/** Zrušenie účtu zmaže aj lety. Rozohraný let je v údajoch hráča, ten zmaže WordPress. */
add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	if ( (int) $uid > 0 && MYPL_LT_DB === (int) get_option( 'mypl_lety_db' ) ) {
		$wpdb->delete( mypl_lety_tab(), array( 'user_id' => (int) $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		delete_transient( 'mypl_lety_reb' );
	delete_transient( 'mypl_lety_naj' );
	}
} );

/** Vzdialenosť dvoch miest v metroch. */
function mypl_lety_vzd( $a, $b ) {
	return hypot( ( $a[0] - $b[0] ) * cos( deg2rad( ( $a[1] + $b[1] ) / 2 ) ) * 111320, ( $a[1] - $b[1] ) * 111250 );
}

/**
 * Poistka: let z Veľkého Choča sa zapíše len po zaplatenom vyvezení naň (mytn_choc_vyvoz v planes-let.php ukladá čas a miesto platby).
 * Overuje sa až na konci letu, takže platba oneskorená výpadkom spojenia stačí. Platba spred verzie s miestom (miesto prázdne) sa uzná.
 */
function mypl_lety_zaplateny( $uid, $d ) {
	if ( ! defined( 'MYTN_STARTY' ) || ! isset( MYTN_STARTY['velky'] ) || ! defined( 'MYTN_START_KM' ) ) {
		return true;
	}
	$v = MYTN_STARTY['velky'];
	if ( mypl_lety_vzd( array( (float) $d['lo'], (float) $d['la'] ), array( $v['lo'], $v['la'] ) ) > MYTN_START_KM * 1000 ) {
		return true; // štart inde
	}
	$kedy = (int) get_user_meta( $uid, 'mytn_choc_vyvoz', true );
	$kde  = (string) get_user_meta( $uid, 'mytn_vyvoz_miesto', true );
	return $kedy >= intdiv( (int) $d['k'], 1000 ) - 6 * HOUR_IN_SECONDS && ( '' === $kde || 'velky' === $kde );
}

function mypl_lety_miesto( $p ) {
	foreach ( MYPL_LT_MIESTA as $k => $q ) {
		if ( mypl_lety_vzd( $p, $q ) <= $q[2] * 1000 ) {
			return $k;
		}
	}
	return '';
}

/** Skúsenosti za let: 2 za minútu, 2 za kilometer a za riadne pristátie najviac 10, aby sa neoplatilo len poskakovať. */
function mypl_lety_xp( $s, $m, $pristal ) {
	return (int) round( $s / 30 + $m / 500 ) + ( $pristal ? min( 10, intdiv( $s, 30 ) ) : 0 );
}

/** Karta pilota. Rekordy platia len z letov s riadnym pristátím. */
function mypl_lety_pilot( $uid ) {
	global $wpdb;
	$r  = $wpdb->get_row( $wpdb->prepare( 'SELECT COUNT(*) n, SUM(xp) xp, SUM(s) s, SUM(m) m, SUM(pristal) p, MAX(pristal * m) naj_m, MAX(pristal * nm) naj_nm, MAX(pristal * s) naj_s, COUNT(DISTINCT NULLIF(miesto, \'\')) mi FROM ' . mypl_lety_tab() . ' WHERE user_id = %d', $uid ) ); // phpcs:ignore WordPress.DB
	$o  = array();
	foreach ( array( 'n', 'xp', 's', 'm', 'p', 'naj_m', 'naj_nm', 'naj_s', 'mi' ) as $k ) {
		$o[ $k ] = (int) ( $r->$k ?? 0 );
	}
	$u  = 1 + (int) floor( sqrt( $o['xp'] / 100 ) );
	$od = array_keys( array_filter( array(
		'prvy'    => $o['p'] >= 1,
		'desat'   => $o['p'] >= 10,
		'sto'     => $o['p'] >= 100,
		'hodina'  => $o['s'] >= 3600,
		'desath'  => $o['s'] >= 36000,
		'vytrval' => $o['naj_s'] >= 1800,
		'dolet'   => $o['naj_m'] >= 20000,
		'vyska'   => $o['naj_nm'] >= 2000,
		'miesta'  => $o['mi'] >= count( MYPL_LT_MIESTA ),
	) ) );
	return $o + array( 'uroven' => $u, 'od' => 100 * ( $u - 1 ) ** 2, 'do' => 100 * $u ** 2, 'odznaky' => $od );
}

/** Rebríček za tento týždeň a za celý čas: najviac 10 pilotov a k nim vždy ten, kto sa pozerá. Skúšobné účty v ňom nie sú. */
function mypl_lety_rebricek( $uid ) {
	global $wpdb;
	$o = get_transient( 'mypl_lety_reb' );
	if ( ! is_array( $o ) ) {
		$po  = ( new DateTimeImmutable( 'monday this week 00:00', new DateTimeZone( 'Europe/Bratislava' ) ) )->getTimestamp() * 1000;
		$bez = function_exists( 'mytn_bez_testerov' ) ? mytn_bez_testerov() : '';
		$o   = array();
		foreach ( array( 'tyzden' => $po, 'celkom' => 0 ) as $k => $od ) {
			$o[ $k ] = array_map( fn( $r ) => array( (int) $r->user_id, (int) $r->xp, (int) $r->s, (int) $r->m ), (array) $wpdb->get_results( $wpdb->prepare( 'SELECT user_id, SUM(xp) xp, SUM(s) s, SUM(m) m FROM ' . mypl_lety_tab() . " WHERE cas >= %d$bez GROUP BY user_id ORDER BY xp DESC, user_id LIMIT 500", $od ) ) ); // phpcs:ignore WordPress.DB
		}
		set_transient( 'mypl_lety_reb', $o, 60 );
	}
	$v = array();
	foreach ( $o as $k => $L ) {
		$v[ $k ] = array();
		foreach ( $L as $i => $r ) {
			if ( $i < 10 || $r[0] === (int) $uid ) {
				$v[ $k ][] = array( 'por' => $i + 1, 'meno' => mytn_meno( $r[0] ), 'ja' => $r[0] === (int) $uid, 'xp' => $r[1], 's' => $r[2], 'm' => $r[3] );
			}
		}
	}
	return $v;
}

/** Traja najlepší piloti podľa skúseností a traja najaktívnejší podľa počtu letov za 30 dní, na hlavnú obrazovku ako mytn_najlepsi() vo vlakoch. */
function mypl_lety_naj() {
	global $wpdb;
	$o = get_transient( 'mypl_lety_naj' );
	if ( ! is_array( $o ) ) {
		$o = array( 'piloti' => 1, 'naj' => array(), 'akt' => array() );
		if ( MYPL_LT_DB === (int) get_option( 'mypl_lety_db' ) ) {
			$bez = function_exists( 'mytn_bez_testerov' ) ? mytn_bez_testerov() : '';
			$f   = fn( $r ) => array( 'meno' => mytn_meno( (int) $r->user_id ), 'xp' => (int) $r->xp, 'n' => (int) $r->n );
			$o['naj'] = array_map( $f, (array) $wpdb->get_results( 'SELECT user_id, SUM(xp) xp, COUNT(*) n FROM ' . mypl_lety_tab() . " WHERE 1 = 1$bez GROUP BY user_id HAVING xp > 0 ORDER BY xp DESC, user_id LIMIT 3" ) ); // phpcs:ignore WordPress.DB
			$o['akt'] = array_map( $f, (array) $wpdb->get_results( $wpdb->prepare( 'SELECT user_id, SUM(xp) xp, COUNT(*) n FROM ' . mypl_lety_tab() . " WHERE cas >= %d$bez GROUP BY user_id ORDER BY n DESC, xp DESC, user_id LIMIT 3", ( time() - 30 * DAY_IN_SECONDS ) * 1000 ) ) ); // phpcs:ignore WordPress.DB
		}
		set_transient( 'mypl_lety_naj', $o, 5 * 60 );
	}
	return $o;
}

/** Doplní kartu pilota a rebríček do údajov hráča pre hru. */
function mypl_lety_cfg( $hrac ) {
	$uid = get_current_user_id();
	$hrac = is_array( $hrac ) && $uid && mypl_lety_priprav() ? $hrac + array( 'pilot' => mypl_lety_pilot( $uid ), 'piloti' => mypl_lety_rebricek( $uid ), 'letyUrl' => wp_make_link_relative( rest_url( 'my-planes/v1/let' ) ) ) : $hrac;
	return function_exists( 'mypl_sutaz_cfg' ) ? mypl_sutaz_cfg( $hrac ) : $hrac;
}

/** akcia start: { stroj, lo, la, nm }, vráti k; akcia koniec: { k, lo, la, m, nm = najvyššia výška, s, pristal } */
function mypl_lety_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$now = (int) round( microtime( true ) * 1000 );
	$zle = fn( $t, $s = 400 ) => new WP_Error( 'let', $t, array( 'status' => $s ) );
	$c   = fn( $k ) => is_numeric( $in[ $k ] ?? null ) && is_finite( (float) $in[ $k ] ) ? (float) $in[ $k ] : -1.0;
	$p   = array( $c( 'lo' ), $c( 'la' ) );
	if ( $p[0] < 16 || $p[0] > 23 || $p[1] < 47 || $p[1] > 50 ) {
		return $zle( 'Poloha letu nesedí.' );
	}
	if ( 'start' === ( $in['akcia'] ?? '' ) ) {
		$t = is_string( $in['stroj'] ?? null ) ? $in['stroj'] : '';
		if ( ! isset( MYPL_LT_STROJE[ $t ] ) ) {
			return $zle( 'Tento stroj server nepozná.' );
		}
		$d = array( 'k' => $now, 'stroj' => $t, 'lo' => round( $p[0], 5 ), 'la' => round( $p[1], 5 ), 'nm' => (int) max( 0, min( MYPL_LT_STROJE[ $t ][1], $c( 'nm' ) ) ) );
		$vl = 'vlastne' === ( $in['poc'] ?? '' ); // let s vlastným počasím z editora sa do súťaží nepočíta
		if ( $vl ) {
			$d['vl'] = 1;
		}
		$d = ! $vl && function_exists( 'mypl_sutaz_start' ) ? mypl_sutaz_start( $uid, $d, $in ) : $d; // súťaž o dolet z Veľkého Choča (includes/planes-sutaz.php)
		return update_user_meta( $uid, 'mypl_let', wp_json_encode( $d ) ) ? array( 'k' => $now ) : $zle( 'Začiatok letu sa neuložil.', 500 );
	}
	if ( 'koniec' !== ( $in['akcia'] ?? '' ) ) {
		return $zle( 'Neznáma akcia.' );
	}
	$d = json_decode( (string) get_user_meta( $uid, 'mypl_let', true ), true );
	if ( ! is_array( $d ) || (int) $d['k'] !== (int) $c( 'k' ) || ! isset( MYPL_LT_STROJE[ $d['stroj'] ] ) ) {
		return $zle( 'Tento let nie je rozbehnutý.', 409 );
	}
	list( $vmax, $strop, $stup ) = MYPL_LT_STROJE[ $d['stroj'] ];
	$bolo  = ( $now - (int) $d['k'] ) / 1000;
	$s     = (int) floor( min( max( 0, $c( 's' ) ), $bolo + 3 ) ); // ohlásenie vzletu mohlo chvíľu trvať
	$rovno = mypl_lety_vzd( $p, array( (float) $d['lo'], (float) $d['la'] ) );
	if ( $s < MYPL_LT_NAJM ) {
		delete_user_meta( $uid, 'mypl_let' );
		return array( 'kratky' => 1 );
	}
	if ( $s > MYPL_LT_NAJV || $rovno > $s * $vmax + 300 ) {
		delete_user_meta( $uid, 'mypl_let' );
		return $zle( 'Údaje o lete nesedia, let sa nezapísal.', 409 );
	}
	if ( ! mypl_lety_zaplateny( $uid, $d ) ) {
		delete_user_meta( $uid, 'mypl_let' );
		return $zle( 'Vyvezenie na Veľký Choč nebolo zaplatené, let sa nezapísal.', 409 );
	}
	$m   = (int) round( min( max( 0, $c( 'm' ) ), $s * $vmax ) );
	$nm  = (int) round( max( (int) $d['nm'], min( $c( 'nm' ), $strop, (int) $d['nm'] + $s * $stup ) ) );
	$pr  = empty( $in['pristal'] ) ? 0 : 1;
	$xp  = mypl_lety_xp( $s, $m, $pr );
	$bol = mypl_lety_pilot( $uid );
	if ( ! $wpdb->insert( mypl_lety_tab(), array( 'user_id' => $uid, 'stroj' => $d['stroj'], 'miesto' => mypl_lety_miesto( array( (float) $d['lo'], (float) $d['la'] ) ), 'cas' => $now, 's' => $s, 'm' => $m, 'nm' => $nm, 'pristal' => $pr, 'xp' => $xp ), array( '%d', '%s', '%s', '%d', '%d', '%d', '%d', '%d', '%d' ) ) ) { // phpcs:ignore WordPress.DB
		return $zle( 'Let sa nepodarilo uložiť.', 500 );
	}
	delete_user_meta( $uid, 'mypl_let' );
	delete_transient( 'mypl_lety_reb' );
	delete_transient( 'mypl_lety_naj' );
	$je = mypl_lety_pilot( $uid );
	$su = empty( $d['vl'] ) && function_exists( 'mypl_sutaz_koniec' ) ? mypl_sutaz_koniec( $uid, $d, $p, $s, $pr, $in ) : array(); // súťažný let: dolet meria server
	$hg = in_array( $d['stroj'], array( 'zaves', 'motor', 'vetron', 'lietadlo', 'vrtulnik' ), true ) && function_exists( 'mypl_hangar_let' ) ? mypl_hangar_let( $uid, $s, $pr, ! empty( $in['naraz'] ), $d['stroj'], isset( $in['sk'] ) && is_string( $in['sk'] ) && preg_match( '/^\d{1,3}(,\d{1,3}){5}$/', $in['sk'] ) ? array_map( 'intval', explode( ',', $in['sk'] ) ) : null ) : array(); // opotrebenie vlastného rogala
	$po = function_exists( 'mypl_popl_let' ) && function_exists( 'mytn_zaplat' ) ? mypl_popl_let( $uid, $d, $p, $pr ) : array(); // poplatky malého letiska bez akcií (includes/planes-letiska.php)
	return $hg + $su + ( $po ? array( 'popl' => $po, 'profil' => mytn_profil( $uid ) ) : array() ) + array( 'let' => array( 's' => $s, 'm' => $m, 'nm' => $nm, 'pristal' => $pr, 'xp' => $xp ), 'vyssie' => $je['uroven'] > $bol['uroven'] ? 1 : 0, 'nove' => array_values( array_diff( $je['odznaky'], $bol['odznaky'] ) ), 'pilot' => $je, 'piloti' => mypl_lety_rebricek( $uid ) );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-planes/v1', '/let', array(
		'methods'             => 'POST',
		'permission_callback' => fn() => is_user_logged_in() && function_exists( 'mytn_planes_smie' ) && mytn_planes_smie(), // kým je hra zavretá, lety zapisuje len správca
		'callback'            => fn( $q ) => function_exists( 'mytn_rest_po_jednom' ) && mypl_lety_priprav() ? mytn_rest_po_jednom( $q, 'mypl_lety_rest' ) : new WP_Error( 'let', 'Zápis letov sa ešte pripravuje.', array( 'status' => 503 ) ),
	) );
} );
