<?php
/**
 * My Planes: letecké súťaže. Prvá je najdlhší dolet z Veľkého Choča na závesnom rogale bez motora. Obdoba súťaže Košice – Bratislava vo vlakoch.
 * Každá súťaž je jeden záznam v MYPL_SUTAZE: miesto štartu, druh, stroje, kategórie podľa počasia a trvanie. Ďalšia súťaž = ďalší záznam
 * (a pri inom druhu než 'dolet' vetva v mypl_sutaz_vysledok()). Každá kategória má vlastný rebríček.
 * Pilot sa prihlási na štarte, prihláška platí na jeden zapísaný let. Výsledok meria server: pri dolete priama vzdialenosť
 * od štartu po miesto riadneho pristátia. Let zapisuje includes/planes-lety.php, ten volá mypl_sutaz_start() a mypl_sutaz_koniec().
 * Vstupné ani výhra nie sú, platí sa len bežné vyvezenie na štart.
 */
defined( 'ABSPATH' ) || exit;

const MYPL_SU_DB    = 1;
/**
 * id => n = názov, druh = čo sa meria ('dolet' = priama vzdialenosť od štartu v m, vyššie je lepšie), start = štartovisko zo src/startoviska.js,
 * lo, la, km = kde a ako blízko sa treba odlepiť, stroje = povolené stroje zo zápisu letov, kat = kategória => názov pre hráča,
 * pocasie = predvoľba počasia v hre => kategória, od a do = trvanie ako 'RRRR-MM-DD' v našom čase (prázdne = bez obmedzenia, do vrátane),
 * vmax = najvyššia priemerná rýchlosť voči zemi na celom lete (m/s), rýchlejší výsledok neplatí, najm = najmenší výsledok, ktorý sa ráta.
 */
const MYPL_SUTAZE   = array(
	'velky' => array( 'n' => 'Dolet z Veľkého Choča', 'druh' => 'dolet', 'start' => 'velky', 'lo' => 19.34338, 'la' => 49.15086, 'km' => 0.6, 'stroje' => array( 'zaves' ), 'kat' => array( 'zive' => 'Živé počasie', 'leto' => 'Leto s termikou' ), 'pocasie' => array( 'zive' => 'zive', 'termika' => 'leto' ), 'od' => '', 'do' => '', 'vmax' => 30, 'najm' => 300 ),
);
const MYPL_SU_PLATI = 7200;  // prihláška čaká na let najviac dve hodiny (s)

/** Beží súťaž q práve teraz? */
function mypl_sutaz_bezi( $q ) {
	$d = wp_date( 'Y-m-d', null, new DateTimeZone( 'Europe/Bratislava' ) );
	return ( '' === $q['od'] || $d >= $q['od'] ) && ( '' === $q['do'] || $d <= $q['do'] );
}

function mypl_sutaz_tab() {
	return $GLOBALS['wpdb']->prefix . 'mypl_sutaz';
}

function mypl_sutaz_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mypl_sutaz (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  sut varchar(16) NOT NULL,
  kat varchar(8) NOT NULL,
  cas bigint(20) unsigned NOT NULL,
  m int(10) unsigned NOT NULL,
  s int(10) unsigned NOT NULL,
  lo decimal(8,5) NOT NULL DEFAULT 0,
  la decimal(8,5) NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  KEY hrac (user_id),
  KEY sut (sut,kat,m)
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

/** Platná prihláška hráča ako 'súťaž:kategória', alebo '' keď žiadnu nemá, vypršala alebo súťaž nebeží. */
function mypl_sutaz_prihlaska( $uid ) {
	$p = json_decode( (string) get_user_meta( $uid, 'mypl_sutaz', true ), true );
	$q = is_array( $p ) ? ( MYPL_SUTAZE[ $p['sut'] ?? '' ] ?? null ) : null;
	return $q && isset( $q['kat'][ $p['kat'] ?? '' ] ) && (int) ( $p['k'] ?? 0 ) >= time() - MYPL_SU_PLATI && mypl_sutaz_bezi( $q ) ? $p['sut'] . ':' . $p['kat'] : '';
}

/**
 * Vzlet: let sa označí ako súťažný, keď má pilot prihlášku, letí na povolenom stroji, odlepil sa na štarte súťaže
 * a hra hlási to isté počasie, do akého sa prihlásil. d = rozbehnutý let, in = správa hry. Vráti d.
 */
function mypl_sutaz_start( $uid, $d, $in ) {
	$reg = mypl_sutaz_prihlaska( $uid );
	$q   = '' !== $reg ? MYPL_SUTAZE[ strstr( $reg, ':', true ) ] : null;
	if ( $q && in_array( $d['stroj'], $q['stroje'], true ) && ( $in['sut'] ?? '' ) === $reg && mypl_sutaz_vzd( array( (float) $d['lo'], (float) $d['la'] ), array( $q['lo'], $q['la'] ) ) <= $q['km'] * 1000 ) {
		$d['sut'] = $reg;
	}
	return $d;
}

/** Výsledok súťažného letu podľa druhu súťaže. p = miesto konca, s = sekundy. Vráti array( výsledok, prečo neplatí alebo '' ). */
function mypl_sutaz_vysledok( $q, $p, $s ) {
	$m = (int) round( mypl_sutaz_vzd( $p, array( $q['lo'], $q['la'] ) ) ); // druh 'dolet'
	return array( $m, $m > $s * $q['vmax'] + 300 ? 'Dolet nesedí s časom letu.' : ( $m < $q['najm'] ? 'Pristál si príliš blízko štartu.' : '' ) );
}

/**
 * Koniec zapísaného letu. d = rozbehnutý let, p = miesto konca [dĺžka, šírka], s = sekundy vo vzduchu podľa servera, pristal, in = správa hry.
 * Vráti array() pri nesúťažnom lete, inak array( 'sutaz' => … ) do odpovede hre. Prihláška sa letom minie, aj keď výsledok neplatí.
 */
function mypl_sutaz_koniec( $uid, $d, $p, $s, $pristal, $in ) {
	global $wpdb;
	$reg = is_string( $d['sut'] ?? null ) ? $d['sut'] : '';
	list( $id, $kat ) = explode( ':', $reg . ':' );
	$q = MYPL_SUTAZE[ $id ] ?? null;
	if ( ! $q || ! isset( $q['kat'][ $kat ] ) || ! mypl_sutaz_priprav() ) {
		return array();
	}
	delete_user_meta( $uid, 'mypl_sutaz' );
	list( $m, $zle ) = mypl_sutaz_vysledok( $q, $p, $s );
	if ( ! $pristal || ! empty( $in['naraz'] ) ) {
		$zle = 'Let sa neskončil riadnym pristátím.';
	} elseif ( ( $in['sut'] ?? '' ) !== $reg ) {
		$zle = 'Počas letu sa zmenilo zvolené počasie.';
	}
	$bol = mypl_sutaz_naj( $uid, $id, $kat );
	if ( '' === $zle ) {
		if ( ! $wpdb->insert( mypl_sutaz_tab(), array( 'user_id' => $uid, 'sut' => $id, 'kat' => $kat, 'cas' => (int) round( microtime( true ) * 1000 ), 'm' => $m, 's' => (int) $s, 'lo' => round( $p[0], 5 ), 'la' => round( $p[1], 5 ) ), array( '%d', '%s', '%s', '%d', '%d', '%d', '%f', '%f' ) ) ) { // phpcs:ignore WordPress.DB
			$zle = 'Výsledok sa nepodarilo uložiť.';
		}
		delete_transient( 'mypl_sutaz_reb' );
	}
	$o = mypl_sutaz_stav( $uid );
	return array( 'sutaz' => array( 'id' => $id, 'kat' => $kat, 'm' => $m, 'plati' => '' === $zle ? 1 : 0, 'dovod' => $zle, 'rekord' => '' === $zle && $m > $bol ? 1 : 0 ) + $o );
}

/** Najdlhší platný dolet hráča v kategórii v metroch. */
function mypl_sutaz_naj( $uid, $id, $kat ) {
	global $wpdb;
	return (int) $wpdb->get_var( $wpdb->prepare( 'SELECT MAX(m) FROM ' . mypl_sutaz_tab() . ' WHERE user_id = %d AND sut = %s AND kat = %s', $uid, $id, $kat ) ); // phpcs:ignore WordPress.DB
}

/** Rebríčky: súťaž => kategória => piloti. Každému sa ráta jeho najlepší výsledok. Najviac 10 pilotov a k nim vždy ten, kto sa pozerá. Skúšobné účty v nich nie sú. */
function mypl_sutaz_rebricek( $uid ) {
	global $wpdb;
	$o = get_transient( 'mypl_sutaz_reb' );
	if ( ! is_array( $o ) ) {
		$bez = function_exists( 'mytn_bez_testerov' ) ? mytn_bez_testerov() : '';
		$o   = array();
		foreach ( MYPL_SUTAZE as $id => $q ) {
			foreach ( array_keys( $q['kat'] ) as $k ) {
				$o[ $id ][ $k ] = array_map( fn( $r ) => array( (int) $r->user_id, (int) $r->m, (int) $r->n ), (array) $wpdb->get_results( $wpdb->prepare( 'SELECT user_id, MAX(m) m, COUNT(*) n FROM ' . mypl_sutaz_tab() . " WHERE sut = %s AND kat = %s$bez GROUP BY user_id ORDER BY m DESC, user_id LIMIT 500", $id, $k ) ) ); // phpcs:ignore WordPress.DB
			}
		}
		set_transient( 'mypl_sutaz_reb', $o, 60 );
	}
	$v = array();
	foreach ( $o as $id => $K ) {
		foreach ( $K as $k => $L ) {
			$v[ $id ][ $k ] = array();
			foreach ( $L as $i => $r ) {
				if ( $i < 10 || $r[0] === (int) $uid ) {
					$v[ $id ][ $k ][] = array( 'por' => $i + 1, 'meno' => mytn_meno( $r[0] ), 'ja' => $r[0] === (int) $uid, 'm' => $r[1], 'n' => $r[2] );
				}
			}
		}
	}
	return $v;
}

/** Zoznam súťaží pre hru: názov, štartovisko, kategórie, z ktorého počasia je ktorá a či práve beží. */
function mypl_sutaz_zoznam() {
	return array_map( fn( $q ) => array( 'n' => $q['n'], 'druh' => $q['druh'], 'start' => $q['start'], 'kat' => $q['kat'], 'pocasie' => $q['pocasie'], 'od' => $q['od'], 'do' => $q['do'], 'bezi' => mypl_sutaz_bezi( $q ) ? 1 : 0 ), MYPL_SUTAZE );
}

/** Čo hra o súťaži ukazuje: prihláška hráča a rebríčky. */
function mypl_sutaz_stav( $uid ) {
	return array( 'reg' => mypl_sutaz_prihlaska( $uid ), 'reb' => mypl_sutaz_rebricek( $uid ) );
}

/** Doplní súťaž do údajov hráča pre hru. */
function mypl_sutaz_cfg( $hrac ) {
	$uid = get_current_user_id();
	return is_array( $hrac ) && $uid && ! isset( $hrac['sutaz'] ) && mypl_sutaz_priprav() ? $hrac + array( 'sutaz' => mypl_sutaz_stav( $uid ) + array( 'url' => wp_make_link_relative( rest_url( 'my-planes/v1/sutaz' ) ), 'zoznam' => mypl_sutaz_zoznam() ) ) : $hrac;
}

/** akcia prihlas: { sut, kat }, odhlas, stav. Vždy vráti { reg, reb }. Či pilot naozaj stojí na štarte, sa overí pri vzlete. */
function mypl_sutaz_rest( WP_REST_Request $q ) {
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	if ( 'prihlas' === $a ) {
		$kat = is_string( $in['kat'] ?? null ) ? $in['kat'] : '';
		$s   = is_string( $in['sut'] ?? null ) ? ( MYPL_SUTAZE[ $in['sut'] ] ?? null ) : null;
		if ( ! $s || ! isset( $s['kat'][ $kat ] ) ) {
			return new WP_Error( 'sutaz', 'Do tejto súťaže sa v tomto počasí prihlásiť nedá.', array( 'status' => 400 ) );
		}
		if ( ! mypl_sutaz_bezi( $s ) ) {
			return new WP_Error( 'sutaz', 'Táto súťaž teraz nebeží.', array( 'status' => 409 ) );
		}
		update_user_meta( $uid, 'mypl_sutaz', wp_json_encode( array( 'sut' => $in['sut'], 'kat' => $kat, 'k' => time() ) ) );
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
