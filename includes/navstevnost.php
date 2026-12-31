<?php
/**
 * My Trains: návštevnosť hry. Do prehliadača sa kvôli nej nič neukladá ani sa z neho nič nečíta. Server počíta z dvoch bežných požiadaviek:
 * z otvorenia stránky (mytn_nav_otvorenie, odtiaľ je web, z ktorého hráč prišiel) a z ohlásenia, ktoré otvorená hra robí raz za minútu kvôli oznamom (mytn_navst).
 * Tabuľka mytn_navst má riadok na návštevníka a deň. Prihlásený = 'u' a číslo účtu. Neprihlásený = 'd' a denný odtlačok adresy a prehliadača s náhodnou soľou.
 * Soľ platí jeden deň. S prvou požiadavkou nového dňa sa zmaže a odtlačky v starších riadkoch nahradí náhodné číslo, takže z nich človeka nepozná nikto, ani hra.
 * IP adresa, označenie prehliadača, mesto ani celá adresa odkazu sa neukladajú. Roboty, správca a skúšobné účty sa nerátajú.
 * Tabuľka mytn_naraz drží po hodinách len počet ľudí, ktorí mali hru otvorenú naraz. Stránku pre správcu má includes/admin-navstevnost.php.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_NAV_PAUZA = 1800000; // ms, po dlhšej prestávke sa ráta nová návšteva
const MYTN_NAV_DNI   = 400;     // koľko dní sa riadky návštevníkov držia
const MYTN_NAV_STROP = 20000;   // najviac riadkov neprihlásených za deň, označenie prehliadača sa dá vymyslieť

function mytn_navst_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$p = $wpdb->prefix;
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE {$p}mytn_navst (
  den date NOT NULL,
  kto varchar(36) NOT NULL,
  user_id bigint(20) unsigned NOT NULL DEFAULT 0,
  nav int(10) unsigned NOT NULL DEFAULT 0,
  menu int(10) unsigned NOT NULL DEFAULT 0,
  jazda int(10) unsigned NOT NULL DEFAULT 0,
  hral tinyint(1) NOT NULL DEFAULT 0,
  novy tinyint(1) NOT NULL DEFAULT 0,
  mob tinyint(1) NOT NULL DEFAULT 0,
  zdroj varchar(60) NOT NULL DEFAULT '',
  tu tinyint(1) NOT NULL DEFAULT 0,
  posl bigint(20) NOT NULL,
  PRIMARY KEY  (den,kto),
  KEY kto (kto),
  KEY posl (posl)
) $c;" );
	dbDelta( "CREATE TABLE {$p}mytn_naraz (
  den date NOT NULL,
  hod tinyint(3) unsigned NOT NULL,
  n int(10) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (den,hod)
) $c;" );
}

/** Web, z ktorého návštevník prišiel, bez cesty; prázdne = priamo alebo z vlastných stránok hry. */
function mytn_nav_zdroj( $h ) {
	$h = is_string( $h ) ? strtolower( preg_replace( '/^www\./i', '', $h ) ) : '';
	return strlen( $h ) <= 60 && preg_match( '/^[a-z0-9-]+(\.[a-z0-9-]+)+$/', $h ) && ! preg_match( '/^[\d.]+$/', $h ) && ! in_array( $h, mytn_hosts(), true ) ? $h : '';
}

/** Hral už účet pred dneškom? Berie aj údaje spred začiatku počítania návštevnosti. */
function mytn_nav_hral_skor( $uid, $den, $now ) {
	global $wpdb;
	$p = $wpdb->prefix;
	return (bool) $wpdb->get_var( $wpdb->prepare( "SELECT EXISTS( SELECT 1 FROM {$p}mytn_navst WHERE kto = %s AND den < %s ) OR EXISTS( SELECT 1 FROM {$p}mytn_dni WHERE user_id = %d AND den < %s ) OR EXISTS( SELECT 1 FROM {$p}mytn_misie WHERE user_id = %d AND start > 0 AND start < %d )", 'u' . $uid, $den, $uid, $den, $uid, mytn_polnoc( 0, $now ) ) ); // phpcs:ignore WordPress.DB
}

/** Soľ dnešných odtlačkov. Prvá požiadavka dňa vytvorí novú, starú zmaže a včerajšie odtlačky nahradí náhodným číslom. */
function mytn_nav_sol( $den ) {
	global $wpdb;
	$k   = 'mytn_nav_sol_' . $den;
	$sql = $wpdb->prepare( "SELECT option_value FROM {$wpdb->options} WHERE option_name = %s", $k );
	// phpcs:disable WordPress.DB -- mimo pamäte nastavení, aby dve požiadavky naraz nedostali každá inú soľ
	$s = (string) $wpdb->get_var( $sql );
	if ( '' === $s ) {
		$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$wpdb->options} (option_name, option_value, autoload) VALUES (%s, %s, 'no')", $k, bin2hex( random_bytes( 32 ) ) ) );
		$s = (string) $wpdb->get_var( $sql );
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->options} WHERE option_name LIKE %s AND option_name < %s", $wpdb->esc_like( 'mytn_nav_sol_' ) . '%', $k ) );
		$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_navst SET kto = CONCAT('z', REPLACE(UUID(), '-', '')), tu = 0, posl = 0 WHERE user_id = 0 AND den < %s AND kto LIKE 'd%%'", $den ) );
		$wpdb->query( "UPDATE {$wpdb->prefix}mytn_oznamy_kto SET kto = CONCAT('z', REPLACE(UUID(), '-', '')) WHERE kto LIKE 'd%'" ); // kto videl oznam (includes/oznamy.php)
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->prefix}mytn_tu WHERE kto LIKE 'd%%' AND cas < %d", mytn_ch_teraz() - 150000 ) );
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->prefix}mytn_navst WHERE den < %s OR ( den < %s AND nav + menu + jazda = 0 )", mytn_ms_datum( strtotime( $den ) * 1000 - MYTN_NAV_DNI * MYTN_DEN_MS ), $den ) );
	}
	// phpcs:enable
	return $s;
}

/** Denný odtlačok neprihláseného. */
function mytn_nav_odtlacok( $den ) {
	return 'd' . substr( hash_hmac( 'sha256', ( $_SERVER['REMOTE_ADDR'] ?? '' ) . '|' . ( $_SERVER['HTTP_USER_AGENT'] ?? '' ), mytn_nav_sol( $den ) ), 0, 32 ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
}

/** Správca a skúšobné účty sa nerátajú. */
function mytn_nav_bez( $uid ) {
	return $uid && ( user_can( $uid, 'manage_options' ) || in_array( $uid, mytn_testeri(), true ) );
}

/** Založí dnešný riadok návštevníka, ak ešte nie je. Kým sa hra sama neohlási, má nav = 0 a do čísel nepatrí. */
function mytn_nav_zaloz( $uid, $kto, $den, $now, $zdroj ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_navst';
	// phpcs:disable WordPress.DB
	if ( ! $uid && (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM $t WHERE den = %s AND user_id = 0", $den ) ) >= MYTN_NAV_STROP ) {
		return;
	}
	$posl = $uid ? (int) $wpdb->get_var( $wpdb->prepare( "SELECT MAX(posl) FROM $t WHERE kto = %s", $kto ) ) : 0; // hrá cez polnoc: stále tá istá návšteva
	$mob  = preg_match( '/Mobi|Android|iPhone|iPad/i', (string) ( $_SERVER['HTTP_USER_AGENT'] ?? '' ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (den, kto, user_id, novy, mob, zdroj, posl) VALUES (%s, %s, %d, %d, %d, %s, %d)", $den, $kto, $uid, $uid && ! mytn_nav_hral_skor( $uid, $den, $now ) ? 1 : 0, $mob ? 1 : 0, $zdroj, $posl > $now - MYTN_NAV_PAUZA ? $posl : 0 ) );
	// phpcs:enable
}

/** Otvorenie stránky hry, volá sa z mytn_den_otvorenie(). */
function mytn_nav_otvorenie( $uid, $now ) {
	global $wpdb;
	$t   = $wpdb->prefix . 'mytn_navst';
	$den = mytn_ms_datum( $now );
	$d   = mytn_nav_odtlacok( $den );
	$bez = mytn_nav_bez( $uid );
	$z   = mytn_nav_zdroj( wp_parse_url( (string) ( $_SERVER['HTTP_REFERER'] ?? '' ), PHP_URL_HOST ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	$r   = null;
	// phpcs:disable WordPress.DB
	if ( $uid ) { // hru otvoril neprihlásený a potom sa prihlásil: je to stále jeden návštevník
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE den = %s AND kto = %s", $den, $d ) );
		$r = $r && $wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE den = %s AND kto = %s", $den, $d ) ) ? $r : null;
	}
	if ( ! $bez ) {
		mytn_nav_zaloz( $uid, $uid ? 'u' . $uid : $d, $den, $now, $r && $r->zdroj ? $r->zdroj : $z );
		if ( $r ) {
			$wpdb->query( $wpdb->prepare( "UPDATE $t SET nav = nav + %d, menu = menu + %d, jazda = jazda + %d, hral = GREATEST(hral, %d), posl = GREATEST(posl, %d) WHERE den = %s AND kto = %s", $r->nav, $r->menu, $r->jazda, $r->hral, $r->posl, $den, 'u' . $uid ) );
		}
	}
	// phpcs:enable
}

/** Jedno ohlásenie otvorenej hry. $in: kde (menu, jazda) a koniec. */
function mytn_navst( $uid, $in, $now ) {
	global $wpdb;
	if ( mytn_robot() || mytn_nav_bez( $uid ) ) {
		return;
	}
	$t     = $wpdb->prefix . 'mytn_navst';
	$den   = mytn_ms_datum( $now );
	$kto   = $uid ? 'u' . $uid : mytn_nav_odtlacok( $den );
	$jazda = 'jazda' === ( $in['kde'] ?? '' );
	$tu    = empty( $in['koniec'] ) ? 1 : 0;
	$col   = $jazda ? 'jazda' : 'menu';
	// čas od minulého ohlásenia; po dlhšom tichu bola hra schovaná alebo zavretá a neráta sa. Databáza priraďuje zľava, preto sa tu a posl menia až posledné
	// phpcs:disable WordPress.DB
	$sql = $wpdb->prepare( "UPDATE $t SET $col = $col + IF(tu = 1 AND posl > %d, LEAST(GREATEST(%d - posl, 0), 75000), 0), nav = nav + IF(posl < %d, 1, 0), hral = GREATEST(hral, %d), tu = %d, posl = GREATEST(posl + 1, %d) WHERE den = %s AND kto = %s", $now - MYTN_OZN_TU, $now, $now - MYTN_NAV_PAUZA, $jazda ? 1 : 0, $tu, $now, $den, $kto );
	if ( ! $tu ) { // koniec bez začiatku návštevou nie je
		$wpdb->query( $sql . ' AND posl > 0' );
		return;
	}
	if ( ! $wpdb->query( $sql ) ) { // hra beží od včera
		mytn_nav_zaloz( $uid, $kto, $den, $now, '' );
		$wpdb->query( $sql );
	}
	$n = (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(DISTINCT kto) FROM $t WHERE posl > %d AND tu = 1", $now - MYTN_OZN_TU ) );
	$wpdb->query( $wpdb->prepare( "INSERT INTO {$wpdb->prefix}mytn_naraz (den, hod, n) VALUES (%s, %d, %d) ON DUPLICATE KEY UPDATE n = GREATEST(n, VALUES(n))", $den, (int) mytn_ms_datum( $now, 'G' ), $n ) );
	// phpcs:enable
}

add_action( 'deleted_user', function ( $uid ) { // súčty ostanú, spojenie s účtom nie
	global $wpdb;
	$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_navst SET kto = %s, user_id = 0 WHERE kto = %s", 'z' . bin2hex( random_bytes( 16 ) ), 'u' . (int) $uid ) ); // phpcs:ignore WordPress.DB
} );

/** Súčty za dni od $od do $do vrátane (Y-m-d). Hráč s účtom sa za celé obdobie ráta raz, neprihlásený každý deň znova, lebo ho hra medzi dňami nepozná. */
function mytn_nav_sucet( $od, $do ) {
	global $wpdb;
	$p = $wpdb->prefix;
	$r = (array) $wpdb->get_row( $wpdb->prepare( "SELECT COUNT(DISTINCT kto) ludia, COUNT(DISTINCT IF(user_id > 0, kto, NULL)) ucet, COUNT(DISTINCT IF(user_id = 0, kto, NULL)) hostia, COUNT(DISTINCT IF(hral = 1, kto, NULL)) hrali, COUNT(DISTINCT IF(novy = 1, kto, NULL)) novi, COUNT(DISTINCT IF(mob = 1, kto, NULL)) mobil, COUNT(DISTINCT IF(mob = 0, kto, NULL)) pc, COALESCE(SUM(nav), 0) nav, COALESCE(SUM(menu + jazda), 0) ms FROM {$p}mytn_navst WHERE nav + menu + jazda > 0 AND den BETWEEN %s AND %s", $od, $do ), ARRAY_A ); // phpcs:ignore WordPress.DB
	return array_map( 'intval', $r );
}
