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
const MYTN_VOZNE_NECINNY = 170; // sekúnd bez pohybu, po ktorých sa dá odtiahnuť vlak hráča

/** Vlaky z grafikonu, ktoré hráči odtiahli: array( array( vlak, čas ), … ). */
function mytn_odtiahnute( $now ) {
	$o = get_transient( 'mytn_odtiahnute' );
	return array_values( array_filter( is_array( $o ) ? $o : array(), function ( $q ) use ( $now ) {
		return $q[1] > $now - DAY_IN_SECONDS * 1000;
	} ) );
}

/** Prázdne vlaky zo staníc (assets/odstavene.json), ktoré si niekto vzal: číslo => array( čas, hráč ). Po dni sa objaví nový. */
function mytn_stanicne_vzate( $now ) {
	$o = get_transient( 'mytn_stanicne' );
	return array_filter( is_array( $o ) ? $o : array(), function ( $q ) use ( $now ) {
		return $q[0] > $now - DAY_IN_SECONDS * 1000;
	} );
}

function mytn_stanicne_vezmi( $uid, $in, $now ) {
	$id = (int) ( $in['stan'] ?? 0 );
	$o  = mytn_stanicne_vzate( $now );
	if ( ! empty( $in['vrat'] ) ) { // prestup sa nepodaril
		if ( isset( $o[ $id ] ) && $o[ $id ][1] === $uid && $o[ $id ][0] > $now - 120000 ) {
			unset( $o[ $id ] );
			set_transient( 'mytn_stanicne', $o, DAY_IN_SECONDS );
		}
		return array( 'ok' => true );
	}
	$d = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/odstavene.json' ), true );
	$q = null;
	foreach ( is_array( $d ) ? $d['s'] : array() as $r ) {
		if ( $r[0] === $id ) {
			$q = $r;
			break;
		}
	}
	if ( ! $q || ! mytn_vozne_pri( $uid, $q[5], $q[6], $now ) ) {
		return new WP_Error( 'vozne', 'Nestojíš pri tomto vlaku, skús to o chvíľu.', array( 'status' => 400 ) );
	}
	if ( isset( $o[ $id ] ) ) {
		return new WP_Error( 'vozne', 'Tento vlak už vzal iný rušňovodič.', array( 'status' => 409 ) );
	}
	$o[ $id ] = array( $now, $uid );
	set_transient( 'mytn_stanicne', $o, DAY_IN_SECONDS );
	return array( 'ok' => true );
}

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

/** Hráč (alebo jeho vlak, keď je sám vonku) je pri danom mieste; polohu berie z posledného ohlásenia. */
function mytn_vozne_pri( $uid, $x, $y, $now ) {
	global $wpdb;
	$h = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$p = $h ? json_decode( $h->data, true ) : null;
	return $p && $now - (int) $h->cas <= 40000 && ( mytn_vzd( $p['x'], $p['y'], $x, $y ) <= 1.5 || ( ! empty( $p['pes'] ) && mytn_vzd( $p['pes'][0], $p['pes'][1], $x, $y ) <= 1.5 ) );
}

function mytn_vozne_rest( $uid, $in, $now ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_vozne';
	if ( 'voznegvd' === $in['akcia'] ) { // vlak z grafikonu, ktorý stojí v stanici
		$id = (int) ( $in['gvd'] ?? 0 );
		$o  = mytn_odtiahnute( $now );
		if ( ! mytn_gvd( $id ) ) {
			return new WP_Error( 'vozne', 'Taký vlak dnes nejazdí.', array( 'status' => 404 ) );
		}
		if ( in_array( $id, array_column( $o, 0 ), true ) ) {
			return new WP_Error( 'vozne', 'Tento vlak už odtiahol iný rušeň.', array( 'status' => 409 ) );
		}
		if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE gvd = %d AND stav = 'ide' LIMIT 1", $id ) ) ) { // phpcs:ignore WordPress.DB
			return new WP_Error( 'vozne', 'Tento vlak vedie iný hráč.', array( 'status' => 409 ) );
		}
		$o[] = array( $id, $now );
		set_transient( 'mytn_odtiahnute', array_slice( $o, -60 ), DAY_IN_SECONDS );
		return array( 'ok' => true );
	}
	if ( 'voznehrac' === $in['akcia'] ) { // vlak hráča, ktorý dlho stojí a nič nerobí
		$h  = (int) ( $in['hrac'] ?? 0 );
		$th = $wpdb->prefix . 'mytn_hraci';
		$r  = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM $th WHERE user_id = %d AND rezim = 'online' AND cas > %d", $h, $now - 30000 ) ); // phpcs:ignore WordPress.DB
		$d  = $r ? json_decode( $r->data, true ) : null;
		if ( ! $d || $h === $uid || ! mytn_vozne_pri( $uid, $d['x'], $d['y'], $now ) ) {
			return new WP_Error( 'vozne', 'Tento vlak pri tebe nestojí.', array( 'status' => 409 ) );
		}
		if ( ! empty( $d['rob'] ) || ! empty( $d['zav'] ) || abs( $d['v'] ) > 0.1 || $now - (int) ( $d['sod'] ?? $now ) < MYTN_VOZNE_NECINNY * 1000 ) {
			return new WP_Error( 'vozne', 'Hráč vlak ešte vedie. Odtiahnuť sa dá, až keď aspoň 3 minúty stojí a nič nerobí.', array( 'status' => 409 ) );
		}
		if ( 1 !== $wpdb->delete( $th, array( 'user_id' => $h ), array( '%d' ) ) ) { // phpcs:ignore WordPress.DB
			return new WP_Error( 'vozne', 'Tento vlak už odtiahol iný rušeň.', array( 'status' => 409 ) );
		}
		$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $h, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		$wpdb->insert( $wpdb->prefix . 'mytn_spravy', array( 'od' => $uid, 'komu' => $h, 'typ' => 'odtiahnute', 'text' => '', 'ciel' => -1, 'cas' => $now ), array( '%d', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
		return array( 'ok' => true );
	}
	if ( 'voznestan' === $in['akcia'] ) {
		return mytn_stanicne_vezmi( $uid, $in, $now );
	}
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
