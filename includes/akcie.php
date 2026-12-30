<?php
/**
 * My Trains: časové akcie s vyššou odmenou a darčekové kódy. Stránku pre správcu má includes/admin-akcie.php, pole na kód je na Karte rušňovodiča (src/karta.js).
 * Akcia zvyšuje odmenu za jazdu dokončenú počas nej; rozhoduje čas dokončenia. Preteky majú vlastné výhry a akcia ich nemení. Keď platia dve akcie naraz, použije sa vyšší násobok, nesčítajú sa.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_AKC_NAJ     = 500; // najvyšší násobok v percentách
const MYTN_KOD_XP      = 100000; // najviac XP za kód
const MYTN_KOD_POKUSOV = 10; // zlých kódov za hodinu na hráča

function mytn_akcie_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$p = $wpdb->prefix;
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE {$p}mytn_akcie (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  nazov varchar(60) NOT NULL,
  eur int(11) NOT NULL DEFAULT 100,
  xp int(11) NOT NULL DEFAULT 100,
  od bigint(20) NOT NULL,
  kon bigint(20) NOT NULL,
  kto bigint(20) unsigned NOT NULL,
  cas bigint(20) NOT NULL,
  jazd int(11) NOT NULL DEFAULT 0,
  spolu bigint(20) NOT NULL DEFAULT 0,
  raz varchar(40) NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY raz (raz),
  KEY kon (kon)
) $c;" );
	dbDelta( "CREATE TABLE {$p}mytn_kody (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  kod varchar(24) NOT NULL,
  eur bigint(20) NOT NULL DEFAULT 0,
  xp int(11) NOT NULL DEFAULT 0,
  naj int(11) NOT NULL DEFAULT 0,
  pouz int(11) NOT NULL DEFAULT 0,
  kon bigint(20) NOT NULL,
  kto bigint(20) unsigned NOT NULL,
  cas bigint(20) NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY kod (kod)
) $c;" );
	dbDelta( "CREATE TABLE {$p}mytn_kody_kto (
  kod bigint(20) unsigned NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  cas bigint(20) NOT NULL,
  PRIMARY KEY  (kod,user_id)
) $c;" );
}

/** Práve platné akcie. */
function mytn_akcie_platne( $now ) {
	global $wpdb;
	return (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_akcie WHERE od <= %d AND kon > %d ORDER BY id", $now, $now ) ); // phpcs:ignore WordPress.DB
}

/** Po dokončenej jazde pripíše, čo je navyše za akciu, a hráčovi pošle krátku správu. Volá ju mytn_pripis. */
function mytn_akcia_bonus( $uid, $eur, $xp, $druh ) {
	global $wpdb;
	if ( 0 === strpos( $druh, 'preteky' ) ) {
		return;
	}
	$now = mytn_ch_teraz();
	$L   = mytn_akcie_platne( $now );
	if ( ! $L ) {
		return;
	}
	$e = (int) round( $eur * ( max( 100, max( array_column( $L, 'eur' ) ) ) - 100 ) / 100 );
	$x = (int) round( $xp * ( max( 100, max( array_column( $L, 'xp' ) ) ) - 100 ) / 100 );
	if ( $e <= 0 && $x <= 0 ) {
		return;
	}
	usort( $L, fn( $a, $b ) => array( (int) $b->eur, (int) $b->xp ) <=> array( (int) $a->eur, (int) $a->xp ) );
	mytn_na_ucet( $uid, $e, 'akcia', $L[0]->nazov );
	if ( $x > 0 ) {
		$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_profil SET xp = xp + %d WHERE user_id = %d", $x, $uid ) ); // phpcs:ignore WordPress.DB
	}
	$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_akcie SET jazd = jazd + 1, spolu = spolu + %d WHERE id = %d", $e, $L[0]->id ) ); // phpcs:ignore WordPress.DB
	$t = 'Akcia ' . $L[0]->nazov . ': k odmene máš navyše ' . implode( ' a ', array_filter( array( $e > 0 ? mytn_rv_eur( $e ) : '', $x > 0 ? $x . ' XP' : '' ) ) ) . '.';
	$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$wpdb->prefix}mytn_oznamy (komu, druh, text, od, kon, kto, raz) VALUES (%d, 'akcia', %s, %d, %d, 0, %s)", $uid, $t, $now, $now + 900000, 'akcia-' . $uid . '-' . $now ) ); // phpcs:ignore WordPress.DB
}

/** Kód v jednotnom tvare: veľké písmená, číslice a pomlčka. */
function mytn_kod_tvar( $k ) {
	return is_string( $k ) ? substr( (string) preg_replace( '/[^A-Z0-9-]/', '', strtoupper( remove_accents( $k ) ) ), 0, 24 ) : '';
}

/** Hráč zadal kód. Vráti text o odmene alebo chybu; jeden hráč ho môže použiť raz a hra stráži aj celkový počet použití. */
function mytn_kod_pouzi( $uid, $kod ) {
	global $wpdb;
	$zle = fn( $t ) => new WP_Error( 'kod', $t, array( 'status' => 400 ) );
	$p   = $wpdb->prefix;
	$tk  = 'mytn_kod_zle_' . $uid;
	$zl  = (int) get_transient( $tk );
	if ( $zl >= MYTN_KOD_POKUSOV ) {
		return $zle( 'Priveľa nesprávnych kódov. Skús to znova o hodinu.' );
	}
	$kod = mytn_kod_tvar( $kod );
	$now = mytn_ch_teraz();
	$r   = '' === $kod ? null : $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$p}mytn_kody WHERE kod = %s", $kod ) ); // phpcs:ignore WordPress.DB
	if ( ! $r ) {
		set_transient( $tk, $zl + 1, HOUR_IN_SECONDS );
		return $zle( 'Taký kód neexistuje. Skontroluj, či je napísaný správne.' );
	}
	if ( (int) $r->kon <= $now ) {
		return $zle( 'Platnosť tohto kódu sa skončila.' );
	}
	mytn_profil_zaloz( $uid );
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$p}mytn_kody_kto (kod, user_id, cas) VALUES (%d, %d, %d)", $r->id, $uid, $now ) ) ) { // phpcs:ignore WordPress.DB
		return $zle( 'Tento kód si už použil.' );
	}
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE {$p}mytn_kody SET pouz = pouz + 1 WHERE id = %d AND kon > %d AND (naj = 0 OR pouz < naj)", $r->id, $now ) ) ) { // phpcs:ignore WordPress.DB
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$p}mytn_kody_kto WHERE kod = %d AND user_id = %d", $r->id, $uid ) ); // phpcs:ignore WordPress.DB
		return $zle( 'Tento kód už iní hráči vyčerpali.' );
	}
	mytn_na_ucet( $uid, (int) $r->eur, 'kod', 'Darčekový kód ' . $r->kod, 'kod-' . $r->id . '-' . $uid );
	if ( (int) $r->xp > 0 ) {
		$wpdb->query( $wpdb->prepare( "UPDATE {$p}mytn_profil SET xp = xp + %d WHERE user_id = %d", $r->xp, $uid ) ); // phpcs:ignore WordPress.DB
	}
	return 'Dostal si ' . implode( ' a ', array_filter( array( $r->eur > 0 ? mytn_rv_eur( (int) $r->eur ) : '', $r->xp > 0 ? (int) $r->xp . ' XP' : '' ) ) ) . '.';
}

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( $wpdb->prefix . 'mytn_kody_kto', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );
