<?php
/**
 * My Trains: vozne odstavené na trati. Vidia ich všetci hráči online a ostanú stáť, kým ich niekto neodtiahne.
 * Hra ich posiela cez /misia: voznenechaj uloží odpojenú súpravu, voznevezmi ju pridelí prvému, kto ju spriahne.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VOZNE_HRAC  = 6; // najviac odstavených súprav jedného hráča, potom zmizne najstaršia
const MYTN_VOZNE_SPOLU = 80;
const MYTN_VOZNE_DNI   = 7;

function mytn_vozne_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_vozne (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  cas bigint(20) unsigned NOT NULL,
  data longtext NOT NULL,
  PRIMARY KEY  (id),
  KEY user_id (user_id)
) {$wpdb->get_charset_collate()};" );
}

/** Všetky odstavené súpravy pre hru. */
function mytn_vozne_teraz( $now ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, user_id, data FROM {$wpdb->prefix}mytn_vozne WHERE cas > %d ORDER BY id DESC LIMIT %d", $now - MYTN_VOZNE_DNI * DAY_IN_SECONDS * 1000, MYTN_VOZNE_SPOLU ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( $r->data, true );
		if ( $d ) {
			$o[] = array( 'id' => (int) $r->id, 'uid' => (int) $r->user_id, 'meno' => mytn_meno( (int) $r->user_id ) ) + $d;
		}
	}
	return $o;
}

/** Hráč stojí pri danom mieste; polohu berie z posledného ohlásenia. */
function mytn_vozne_pri( $uid, $x, $y, $now ) {
	global $wpdb;
	$h = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$p = $h ? json_decode( $h->data, true ) : null;
	return $p && $now - (int) $h->cas <= 40000 && mytn_vzd( $p['x'], $p['y'], $x, $y ) <= 1.5;
}

function mytn_vozne_rest( $uid, $in, $now ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_vozne';
	if ( 'voznevezmi' === $in['akcia'] ) {
		$id = (int) ( $in['vozne'] ?? 0 );
		$r  = $wpdb->get_row( $wpdb->prepare( "SELECT data FROM $t WHERE id = %d", $id ) ); // phpcs:ignore WordPress.DB
		$d  = $r ? json_decode( $r->data, true ) : null;
		if ( $d && ! mytn_vozne_pri( $uid, $d['x'], $d['y'], $now ) ) {
			return new WP_Error( 'vozne', 'Nestojíš pri týchto vozňoch, skús to o chvíľu.', array( 'status' => 400 ) );
		}
		if ( ! $d || 1 !== $wpdb->delete( $t, array( 'id' => $id ), array( '%d' ) ) ) { // phpcs:ignore WordPress.DB
			return new WP_Error( 'vozne', 'Tieto vozne už vzal iný rušeň.', array( 'status' => 409 ) );
		}
		return array( 'ok' => true );
	}
	$p = mytn_poloha_clean( $in['d'] ?? null );
	if ( ! $p || ! $p['voz'] || ! $p['P'] ) {
		return new WP_Error( 'vozne', 'Vozne sa nepodarilo prečítať.', array( 'status' => 400 ) );
	}
	if ( ! mytn_vozne_pri( $uid, $p['x'], $p['y'], $now ) ) {
		return new WP_Error( 'vozne', 'Vlak pri vozňoch nestojí.', array( 'status' => 409 ) );
	}
	$d = array_intersect_key( $p, array_flip( array( 'e', 's', 'd', 'x', 'y', 'P', 'voz' ) ) ) + array( 'ver' => mb_substr( preg_replace( '/[^0-9a-z?=.]/', '', (string) ( $in['ver'] ?? '' ) ), 0, 40 ) );
	$wpdb->insert( $t, array( 'user_id' => $uid, 'cas' => $now, 'data' => wp_json_encode( $d ) ), array( '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	$id = (int) $wpdb->insert_id;
	if ( ! $id ) {
		return new WP_Error( 'vozne', 'Vozne sa nepodarilo uložiť.', array( 'status' => 500 ) );
	}
	$moje = array_map( 'intval', (array) $wpdb->get_col( $wpdb->prepare( "SELECT id FROM $t WHERE user_id = %d ORDER BY id DESC", $uid ) ) ); // phpcs:ignore WordPress.DB
	foreach ( array_slice( $moje, MYTN_VOZNE_HRAC ) as $stare ) {
		$wpdb->delete( $t, array( 'id' => $stare ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	}
	$wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE cas < %d", $now - MYTN_VOZNE_DNI * DAY_IN_SECONDS * 1000 ) ); // phpcs:ignore WordPress.DB
	return array( 'id' => $id );
}
