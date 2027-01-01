<?php
/**
 * My Planes: súťaž o najdlhší dolet z Veľkého Choča na závesnom rogale bez motora. Obdoba súťaže Košice – Bratislava vo vlakoch.
 * Dve kategórie podľa počasia, každá má vlastný rebríček: 'zive' = živé počasie, 'leto' = predvoľba Leto s termikou.
 * Pilot sa prihlási na štarte na Veľkom Choči, prihláška platí na jeden zapísaný let. Dolet meria server: priama vzdialenosť
 * od vrcholu po miesto riadneho pristátia. Let zapisuje includes/planes-lety.php, ten volá mypl_sutaz_start() a mypl_sutaz_koniec().
 * Vstupné ani výhra nie sú, platí sa len bežné vyvezenie na Veľký Choč.
 */
defined( 'ABSPATH' ) || exit;

const MYPL_SU_DB    = 1;
/** kategória => názov pre hráča */
const MYPL_SU_KAT   = array( 'zive' => 'Živé počasie', 'leto' => 'Leto s termikou' );
const MYPL_SU_START = array( 19.34338, 49.15086 ); // vrchol Veľkého Choča, rovnaký ako MYTN_STARTY['velky'] a src/startoviska.js
const MYPL_SU_KM    = 0.6;   // tak blízko vrcholu sa musí pilot odlepiť
const MYPL_SU_PLATI = 7200;  // prihláška čaká na let najviac dve hodiny (s)
const MYPL_SU_VMAX  = 30;    // najvyššia priemerná rýchlosť závesného rogala voči zemi na celom lete (m/s), rýchlejší dolet neplatí
const MYPL_SU_NAJM  = 300;   // kratší dolet (m) sa do súťaže neráta, to je len zosun z vrcholu

function mypl_sutaz_tab() {
	return $GLOBALS['wpdb']->prefix . 'mypl_sutaz';
}

function mypl_sutaz_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mypl_sutaz (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  kat varchar(8) NOT NULL,
  cas bigint(20) unsigned NOT NULL,
  m int(10) unsigned NOT NULL,
  s int(10) unsigned NOT NULL,
  lo decimal(8,5) NOT NULL DEFAULT 0,
  la decimal(8,5) NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  KEY hrac (user_id),
  KEY kat (kat,m)
) {$wpdb->get_charset_collate()};" );
}

/** Tabuľka vznikne pri prvom načítaní webu po vydaní, rovnako ako tabuľka letov. */
function mypl_sutaz_priprav() {
	global $wpdb;
	if ( MYPL_SU_DB === (int) get_option( 'mypl_sutaz_db' ) ) {
		return true;
	}
	if ( get_transient( 'mypl_sutaz_skusa' ) ) {
		return false;
	}
	set_transient( 'mypl_sutaz_skusa', 1, 60 );
	mypl_sutaz_install();
	if ( $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $wpdb->esc_like( mypl_sutaz_tab() ) ) ) !== mypl_sutaz_tab() ) { // phpcs:ignore WordPress.DB
		return false;
	}
	update_option( 'mypl_sutaz_db', MYPL_SU_DB, true );
	return true;
}
add_action( 'init', 'mypl_sutaz_priprav' );

/** Zrušenie účtu zmaže aj súťažné lety. Prihláška je v údajoch hráča, tú zmaže WordPress. */
function mypl_sutaz_zmaz( $uid ) {
	global $wpdb;
	if ( (int) $uid > 0 && MYPL_SU_DB === (int) get_option( 'mypl_sutaz_db' ) ) {
		$wpdb->delete( mypl_sutaz_tab(), array( 'user_id' => (int) $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		delete_transient( 'mypl_sutaz_reb' );
	}
}
add_action( 'deleted_user', 'mypl_sutaz_zmaz' );

function mypl_sutaz_vzd( $a, $b ) {
	return hypot( ( $a[0] - $b[0] ) * cos( deg2rad( ( $a[1] + $b[1] ) / 2 ) ) * 111320, ( $a[1] - $b[1] ) * 111250 );
}

/** Platná prihláška hráča: kategória, alebo '' keď žiadnu nemá alebo vypršala. */
function mypl_sutaz_prihlaska( $uid ) {
	$p = json_decode( (string) get_user_meta( $uid, 'mypl_sutaz', true ), true );
	return is_array( $p ) && isset( MYPL_SU_KAT[ $p['kat'] ?? '' ] ) && (int) ( $p['k'] ?? 0 ) >= time() - MYPL_SU_PLATI ? $p['kat'] : '';
}

/**
 * Vzlet: let sa označí ako súťažný, keď má pilot prihlášku, letí na závesnom rogale, odlepil sa na Veľkom Choči
 * a hra hlási to isté počasie, do akého sa prihlásil. d = rozbehnutý let, in = správa hry. Vráti d.
 */
function mypl_sutaz_start( $uid, $d, $in ) {
	$kat = mypl_sutaz_prihlaska( $uid );
	if ( '' !== $kat && 'zaves' === $d['stroj'] && ( $in['sut'] ?? '' ) === $kat && mypl_sutaz_vzd( array( (float) $d['lo'], (float) $d['la'] ), MYPL_SU_START ) <= MYPL_SU_KM * 1000 ) {
		$d['sut'] = $kat;
	}
	return $d;
}

/**
 * Koniec zapísaného letu. d = rozbehnutý let, p = miesto konca [dĺžka, šírka], s = sekundy vo vzduchu podľa servera, pristal, in = správa hry.
 * Vráti array() pri nesúťažnom lete, inak array( 'sutaz' => … ) do odpovede hre. Prihláška sa letom minie, aj keď výsledok neplatí.
 */
function mypl_sutaz_koniec( $uid, $d, $p, $s, $pristal, $in ) {
	global $wpdb;
	$kat = is_string( $d['sut'] ?? null ) ? $d['sut'] : '';
	if ( ! isset( MYPL_SU_KAT[ $kat ] ) || ! mypl_sutaz_priprav() ) {
		return array();
	}
	delete_user_meta( $uid, 'mypl_sutaz' );
	$m   = (int) round( mypl_sutaz_vzd( $p, MYPL_SU_START ) );
	$zle = '';
	if ( ! $pristal || ! empty( $in['naraz'] ) ) {
		$zle = 'Let sa neskončil riadnym pristátím.';
	} elseif ( ( $in['sut'] ?? '' ) !== $kat ) {
		$zle = 'Počas letu sa zmenilo zvolené počasie.';
	} elseif ( $m > $s * MYPL_SU_VMAX + 300 ) {
		$zle = 'Dolet nesedí s časom letu.';
	} elseif ( $m < MYPL_SU_NAJM ) {
		$zle = 'Pristál si príliš blízko vrcholu.';
	}
	$bol = mypl_sutaz_naj( $uid, $kat );
	if ( '' === $zle ) {
		if ( ! $wpdb->insert( mypl_sutaz_tab(), array( 'user_id' => $uid, 'kat' => $kat, 'cas' => (int) round( microtime( true ) * 1000 ), 'm' => $m, 's' => (int) $s, 'lo' => round( $p[0], 5 ), 'la' => round( $p[1], 5 ) ), array( '%d', '%s', '%d', '%d', '%d', '%f', '%f' ) ) ) { // phpcs:ignore WordPress.DB
			$zle = 'Výsledok sa nepodarilo uložiť.';
		}
		delete_transient( 'mypl_sutaz_reb' );
	}
	$o = mypl_sutaz_stav( $uid );
	return array( 'sutaz' => array( 'kat' => $kat, 'm' => $m, 'plati' => '' === $zle ? 1 : 0, 'dovod' => $zle, 'rekord' => '' === $zle && $m > $bol ? 1 : 0 ) + $o );
}

/** Najdlhší platný dolet hráča v kategórii v metroch. */
function mypl_sutaz_naj( $uid, $kat ) {
	global $wpdb;
	return (int) $wpdb->get_var( $wpdb->prepare( 'SELECT MAX(m) FROM ' . mypl_sutaz_tab() . ' WHERE user_id = %d AND kat = %s', $uid, $kat ) ); // phpcs:ignore WordPress.DB
}

/** Rebríček oboch kategórií: každému pilotovi sa ráta jeho najdlhší dolet. Najviac 10 pilotov a k nim vždy ten, kto sa pozerá. Skúšobné účty v ňom nie sú. */
function mypl_sutaz_rebricek( $uid ) {
	global $wpdb;
	$o = get_transient( 'mypl_sutaz_reb' );
	if ( ! is_array( $o ) ) {
		$bez = function_exists( 'mytn_bez_testerov' ) ? mytn_bez_testerov() : '';
		$o   = array();
		foreach ( array_keys( MYPL_SU_KAT ) as $k ) {
			$o[ $k ] = array_map( fn( $r ) => array( (int) $r->user_id, (int) $r->m, (int) $r->n ), (array) $wpdb->get_results( $wpdb->prepare( 'SELECT user_id, MAX(m) m, COUNT(*) n FROM ' . mypl_sutaz_tab() . " WHERE kat = %s$bez GROUP BY user_id ORDER BY m DESC, user_id LIMIT 500", $k ) ) ); // phpcs:ignore WordPress.DB
		}
		set_transient( 'mypl_sutaz_reb', $o, 60 );
	}
	$v = array();
	foreach ( $o as $k => $L ) {
		$v[ $k ] = array();
		foreach ( $L as $i => $r ) {
			if ( $i < 10 || $r[0] === (int) $uid ) {
				$v[ $k ][] = array( 'por' => $i + 1, 'meno' => mytn_meno( $r[0] ), 'ja' => $r[0] === (int) $uid, 'm' => $r[1], 'n' => $r[2] );
			}
		}
	}
	return $v;
}

/** Čo hra o súťaži ukazuje: prihláška hráča a rebríčky. */
function mypl_sutaz_stav( $uid ) {
	return array( 'reg' => mypl_sutaz_prihlaska( $uid ), 'reb' => mypl_sutaz_rebricek( $uid ) );
}

/** Doplní súťaž do údajov hráča pre hru. */
function mypl_sutaz_cfg( $hrac ) {
	$uid = get_current_user_id();
	return is_array( $hrac ) && $uid && ! isset( $hrac['sutaz'] ) && mypl_sutaz_priprav() ? $hrac + array( 'sutaz' => mypl_sutaz_stav( $uid ) + array( 'url' => wp_make_link_relative( rest_url( 'my-planes/v1/sutaz' ) ), 'kat' => MYPL_SU_KAT ) ) : $hrac;
}

/** akcia prihlas: { kat }, odhlas, stav. Vždy vráti { reg, reb }. Či pilot naozaj stojí na Veľkom Choči, sa overí pri vzlete. */
function mypl_sutaz_rest( WP_REST_Request $q ) {
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	if ( 'prihlas' === $a ) {
		$kat = is_string( $in['kat'] ?? null ) ? $in['kat'] : '';
		if ( ! isset( MYPL_SU_KAT[ $kat ] ) ) {
			return new WP_Error( 'sutaz', 'Súťaž sa lieta len v živom počasí alebo v počasí Leto s termikou.', array( 'status' => 400 ) );
		}
		update_user_meta( $uid, 'mypl_sutaz', wp_json_encode( array( 'kat' => $kat, 'k' => time() ) ) );
	} elseif ( 'odhlas' === $a ) {
		delete_user_meta( $uid, 'mypl_sutaz' );
	} elseif ( 'stav' !== $a ) {
		return new WP_Error( 'sutaz', 'Neznáma akcia.', array( 'status' => 400 ) );
	}
	return mypl_sutaz_stav( $uid );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-planes/v1', '/sutaz', array(
		'methods'             => 'POST',
		'permission_callback' => fn() => is_user_logged_in() && function_exists( 'mytn_planes_smie' ) && mytn_planes_smie(),
		'callback'            => fn( $q ) => function_exists( 'mytn_rest_po_jednom' ) && mypl_sutaz_priprav() ? mytn_rest_po_jednom( $q, 'mypl_sutaz_rest' ) : new WP_Error( 'sutaz', 'Súťaž sa ešte pripravuje.', array( 'status' => 503 ) ),
	) );
} );
