<?php
/**
 * My Trains: zásahy kanónom z pancierového vlaku. Server ráta zásahy, rozhodne o zničení vlaku a stráži pravidlá:
 * strelec zaplatí odpratanie trate, vlak cudzieho hráča smie zničiť najviac trikrát (každého hráča raz), zasiahnutý dostane náhradu.
 * Kanón, náboje a posádku stráži includes/kanon.php (mytn_kanon_zasah), bez neho sa strieľať nedá.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_NIC_POKUSY  = 3; // koľko vlakov cudzích hráčov smie jeden strelec zničiť bez ich súhlasu
const MYTN_NIC_NAHRADA = 30000; // € pre hráča, ktorému vlak zničili bez súhlasu
const MYTN_NIC_ODPRAT  = 1000; // € zaplatí strelec za odpratanie trate
const MYTN_NIC_ZNICENE = 2.4; // súčet síl zásahov do jedného vozidla, rovnako ako ZNICENE v src/nicenie.js
const MYTN_NIC_PAMAT   = 900000; // ms, ako dlho sa zásahy sčítajú a vidno ich na idúcom vlaku
const MYTN_NIC_TRAT    = 1200000; // ms, najneskôr potom trať po zničenom vlaku odprace čata

function mytn_nicenie_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_kanon (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  cas bigint(20) unsigned NOT NULL,
  kto bigint(20) unsigned NOT NULL,
  ciel varchar(24) NOT NULL,
  data varchar(600) NOT NULL,
  PRIMARY KEY  (id),
  KEY cas (cas),
  KEY ciel (ciel)
) {$wpdb->get_charset_collate()};" );
}

/** Hráči, ktorým strelec už zničil vlak bez ich súhlasu. */
function mytn_nic_znicil( $uid ) {
	$z = get_user_meta( $uid, 'mytn_nic_znicil', true );
	return array_values( array_map( 'intval', is_array( $z ) ? $z : array() ) );
}

/** Smie strelec na vlak tohto hráča? array( smie, bez súhlasu, dôvod ) */
function mytn_nic_smie( $uid, $druh ) {
	if ( get_user_meta( $druh, 'mytn_nic_povol', true ) ) {
		return array( true, false, '' );
	}
	$z = mytn_nic_znicil( $uid );
	if ( in_array( $druh, $z, true ) ) {
		return array( false, true, 'Tento vlak si už raz zničil, teraz je pre teba nepriestrelný.' );
	}
	return count( $z ) < MYTN_NIC_POKUSY ? array( true, true, '' ) : array( false, true, 'Vlaky iných hráčov sú už pre teba nepriestrelné. Zničiť môžeš len vlak, ktorého majiteľ to povolil.' );
}

/** Zásahy, ktoré sa ešte rátajú: vlak => zoznam zásahov. */
function mytn_nic_zasahy( $now, $ciel = null ) {
	global $wpdb;
	if ( null === $ciel && (int) get_option( 'mytn_kanon_cas', 0 ) < $now - MYTN_NIC_PAMAT ) {
		return array(); // dlho nikto nestrieľal, databázy sa netreba pýtať
	}
	$q = $wpdb->prepare( "SELECT ciel, data FROM {$wpdb->prefix}mytn_kanon WHERE cas > %d", $now - MYTN_NIC_PAMAT ) . ( null === $ciel ? '' : $wpdb->prepare( ' AND ciel = %s', $ciel ) ) . ' ORDER BY id LIMIT 200';
	$o = array();
	foreach ( (array) $wpdb->get_results( $q ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ $r->ciel ][] = json_decode( $r->data, true );
	}
	return $o;
}

/** Stav pre hru, posiela sa pri každom zosúladení. $hraci = čísla hráčov na trati. */
function mytn_nic_stav( $uid, $hraci, $now ) {
	$z = mytn_nic_znicil( $uid );
	return array(
		'ostava' => max( 0, MYTN_NIC_POKUSY - count( $z ) ),
		'znicil' => $z,
		'povol'  => array_values( array_filter( array_map( 'intval', $hraci ), function ( $h ) {
			return (bool) get_user_meta( $h, 'mytn_nic_povol', true );
		} ) ),
		'moj'    => get_user_meta( $uid, 'mytn_nic_povol', true ) ? 1 : 0,
		'zas'    => (object) mytn_nic_zasahy( $now ),
	);
}

function mytn_nic_chyba( $t, $kod = 409 ) {
	return new WP_Error( 'kanon', $t, array( 'status' => $kod ) );
}

/** Akcie 'kanon' (strela zasiahla vlak) a 'kanonpovol' (môj vlak sa smie zničiť). */
function mytn_nic_rest( $uid, $in, $now ) {
	global $wpdb;
	if ( 'kanonpovol' === $in['akcia'] ) {
		update_user_meta( $uid, 'mytn_nic_povol', empty( $in['on'] ) ? 0 : 1 );
		return array( 'moj' => empty( $in['on'] ) ? 0 : 1 );
	}
	if ( ! function_exists( 'mytn_kanon_zasah' ) ) {
		return mytn_nic_chyba( 'Kanón ešte nie je v prevádzke.', 501 );
	}
	$zam = 'mytn_nic_' . $uid;
	if ( '0' === (string) $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, 5)', $zam ) ) ) { // phpcs:ignore WordPress.DB
		return mytn_nic_chyba( 'Skús to znova.' );
	}
	$r = mytn_nic_zasah( $uid, $in, $now );
	$wpdb->get_var( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $zam ) ); // phpcs:ignore WordPress.DB
	return $r;
}

function mytn_nic_zasah( $uid, $in, $now ) {
	global $wpdb;
	$n = function ( $v, $lo, $hi, $m = 2 ) {
		return round( max( $lo, min( $hi, is_numeric( $v ) ? (float) $v : 0 ) ), $m );
	};
	$z  = is_array( $in['z'] ?? null ) ? array_values( $in['z'] ) : array();
	$z  = array( (int) $n( $z[0] ?? 0, 0, 80 ), $n( $z[1] ?? 0, -3, 3 ), $n( $z[2] ?? 0, -1, 7 ), $n( $z[3] ?? 0, -20, 20 ), $n( $z[4] ?? 0, -1, 1 ), $n( $z[5] ?? 0, -1, 1 ), $n( $z[6] ?? 0, -1, 1 ), $n( $z[7] ?? 0, 0, 1 ) );
	$x  = $n( $in['x'] ?? 0, 16, 23, 5 );
	$y  = $n( $in['y'] ?? 0, 47, 50, 5 );
	$id = (string) ( $in['ciel'] ?? '' );
	// strelec musí byť v dostrele a server musí vedieť, že naozaj vystrelil
	$s = mytn_kanon_zasah( $uid, $now ); // array( x, y ) pancierového vlaku, alebo WP_Error; každý výstrel platí raz
	if ( is_wp_error( $s ) ) {
		return $s;
	}
	if ( ! is_array( $s ) || mytn_vzd( $s['x'], $s['y'], $x, $y ) > 4 ) {
		return mytn_nic_chyba( 'Vlak je mimo dostrelu.' );
	}
	$druh = 0;
	$gvd  = 0;
	if ( preg_match( '/^h(\d{1,18})$/D', $id, $m ) ) {
		$druh = (int) $m[1];
	} elseif ( preg_match( '/^\d{1,9}$/D', $id ) ) {
		$gvd  = (int) $id;
		$druh = (int) $wpdb->get_var( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_misie WHERE gvd = %d AND stav = 'ide' LIMIT 1", $gvd ) ); // phpcs:ignore WordPress.DB -- vlak z poriadku, ktorý vedie hráč
	}
	if ( ! $druh && ( ! $gvd || ! mytn_gvd_pri( $gvd, $x, $y, $now ) ) ) {
		return mytn_nic_chyba( 'Taký vlak tu nejde.' );
	}
	$p   = null;
	$bez = false;
	if ( $druh ) {
		if ( $druh === $uid ) {
			return mytn_nic_chyba( 'Do vlastného vlaku sa strieľať nedá.' );
		}
		$h = $wpdb->get_row( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND rezim = 'online' AND cas > %d", $druh, $now - 40000 ) ); // phpcs:ignore WordPress.DB
		$p = $h ? json_decode( $h->data, true ) : null;
		if ( ! $p || mytn_vzd( $p['x'], $p['y'], $x, $y ) > 4 ) {
			return mytn_nic_chyba( 'Vlak hráča už nie je na dohľad.' );
		}
		list( $ok, $bez, $preco ) = mytn_nic_smie( $uid, $druh );
		if ( ! $ok ) {
			return array( 'ok' => false, 'preco' => $preco, 'stav' => mytn_nic_stav( $uid, array( $druh ), $now ) );
		}
		$id = 'h' . $druh;
	}
	foreach ( mytn_havarie_teraz( $now ) as $e ) { // vrak sa druhýkrát zničiť nedá
		if ( $e['koniec'] > $now && ( ( $gvd && in_array( $gvd, $e['vlaky'] ?? array(), true ) ) || ( $druh && $now - $e['cas'] < 60000 && in_array( $druh, array_map( 'intval', array_column( $e['hraci'] ?? array(), 'id' ) ), true ) ) ) ) {
			return array( 'ok' => true, 'znicene' => false );
		}
	}
	$wpdb->insert( $wpdb->prefix . 'mytn_kanon', array( 'cas' => $now, 'kto' => $uid, 'ciel' => $id, 'data' => wp_json_encode( $z ) ), array( '%d', '%d', '%s', '%s' ) ); // phpcs:ignore WordPress.DB
	if ( (int) get_option( 'mytn_kanon_cas', 0 ) < $now - 60000 ) {
		update_option( 'mytn_kanon_cas', $now, true );
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->prefix}mytn_kanon WHERE cas < %d", $now - DAY_IN_SECONDS * 1000 ) ); // phpcs:ignore WordPress.DB
	}
	$H   = mytn_nic_zasahy( $now, $id )[ $id ] ?? array();
	$sum = 0;
	foreach ( $H as $q ) {
		$sum += $q[0] === $z[0] ? $q[7] : 0;
	}
	if ( $sum < MYTN_NIC_ZNICENE - 0.001 ) {
		return array( 'ok' => true, 'znicene' => false, 'stav' => mytn_nic_stav( $uid, array( $druh ), $now ) );
	}
	return mytn_nic_znic( $uid, array( 'id' => $id, 'gvd' => $gvd, 'druh' => $druh, 'bez' => $bez, 'p' => $p, 'x' => $x, 'y' => $y, 'od' => $z[0], 'zas' => array_slice( $H, -12 ), 'strana' => $z[4] < 0 ? -1 : 1 ), $in, $now );
}

/** Vlak je zničený: vrak ostane na trati, strelec zaplatí odpratanie, zasiahnutý hráč nemá žiadny trest a bez súhlasu dostane náhradu. */
function mytn_nic_znic( $uid, $c, $in, $now ) {
	global $wpdb;
	// zásahy sa zmažú naraz, kto ich zmazal, ten vlak zničil; dve strely v tej istej chvíli tak vlak nezničia dvakrát
	if ( ! $wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->prefix}mytn_kanon WHERE ciel = %s", $c['id'] ) ) ) { // phpcs:ignore WordPress.DB
		return array( 'ok' => true, 'znicene' => false );
	}
	$druh = $c['druh'];
	$nahr = 0;
	if ( $druh && $c['bez'] ) {
		update_user_meta( $uid, 'mytn_nic_znicil', array_merge( mytn_nic_znicil( $uid ), array( $druh ) ) );
		mytn_profil_zaloz( $druh );
		$nahr = mytn_na_ucet( $druh, MYTN_NIC_NAHRADA, 'ine', 'Náhrada za vlak zničený kanónom', 'kanon-' . $uid . '-' . $druh ) ? MYTN_NIC_NAHRADA : 0;
	}
	$zapl = mytn_z_uctu( $uid, MYTN_NIC_ODPRAT, 'ine', 'Odpratanie trate po zničenom vlaku' );
	$stav = array( 'zad' => false, 'strana' => $c['strana'], 's' => 0.75, 'diel' => $c['od'], 'zas' => $c['zas'] );
	$gvd  = $c['gvd'] ? $c['gvd'] : (int) ( $c['p']['gvd'] ?? 0 );
	$kto  = mytn_meno( $uid );
	$d    = array(
		'typ'     => 'kanon',
		'sila'    => 0.75,
		'x'       => $c['x'],
		'y'       => $c['y'],
		'stanica' => -1,
		'useky'   => array_slice( array_values( array_filter( array_map( 'intval', is_array( $in['useky'] ?? null ) ? $in['useky'] : array() ), function ( $v ) {
			return $v >= 0 && $v < 99999;
		} ) ), 0, 24 ),
		'vlaky'   => $druh ? array() : array( $gvd ),
		'tp'      => $druh ? array() : array( $gvd => (int) min( $now, max( $now - 1200000, (int) ( $in['tp'] ?? $now ) ) ) ),
		'zrusene' => $druh && $gvd ? array( $gvd ) : array(),
		'stav'    => array( $c['id'] => $stav ),
		'hraci'   => array(),
		'ai'      => array( 'cislo' => 'pancierový vlak' ),
		'koniec'  => $now + MYTN_NIC_TRAT,
		'verdikt' => 'Vlak zničil pancierový vlak, ktorý vedie posádka hráča ' . $kto . '.',
		'podpis'  => 'Dispečing My Trains',
	);
	if ( $druh ) {
		$p = $c['p'];
		unset( $p['cb'], $p['sk'], $p['sod'] );
		$d['hraci'][] = array( 'id' => $druh, 'cislo' => 'tvoj vlak', 'v' => abs( round( (float) ( $p['v'] ?? 0 ), 1 ) ), 'poz' => $p, 'hlasil' => true, 'vinny' => false );
		$d['verdikt'] = 'Tvoj vlak zničila posádka hráča ' . $kto . ' z pancierového vlaku. Nie je to tvoja vina, nemáš žiadny trest a nič neplatíš za opravu. ' . ( $nahr ? 'Ako náhradu si dostal ' . number_format( $nahr, 0, ',', ' ' ) . ' €.' : ( $c['bez'] ? '' : 'V nastaveniach máš povolené, že sa tvoj vlak smie zničiť, preto náhradu nedostávaš.' ) );
		$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $druh, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	}
	$wpdb->insert( $wpdb->prefix . 'mytn_havarie', array( 'cas' => $now, 'a' => 0, 'b' => $druh, 'stav' => 'hotova', 'data' => wp_json_encode( $d, JSON_UNESCAPED_UNICODE ) ), array( '%d', '%d', '%d', '%s', '%s' ) ); // phpcs:ignore WordPress.DB
	mytn_server_ohlas( true );
	return array( 'ok' => true, 'znicene' => true, 'havaria' => (int) $wpdb->insert_id, 'zaplatil' => $zapl, 'hrac' => $druh ? mytn_meno( $druh ) : '', 'nahrada' => $nahr, 'stav' => mytn_nic_stav( $uid, array( $druh ), $now ), 'profil' => mytn_profil( $uid ) );
}
