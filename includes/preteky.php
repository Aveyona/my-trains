<?php
/**
 * My Trains: preteky na čas. Trasa Košice – Bratislava so zastávkami skutočného expresu Ex 502.
 * Čas meria hra (herné sekundy, pauza sa nepočíta), server overuje každú zastávku: polohu, poradie, najkratší možný čas
 * a že od predošlej zastávky naozaj toľko času uplynulo. Výsledný čas a poradie počíta len server. Čo hra nahlási menej, než server videl
 * (čas jazdy, prekročená rýchlosť, skrátený pobyt), pripočíta k trestným sekundám server (includes/sutaz.php).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PRET_NAD  = 4;    // trestné sekundy za každú sekundu nad povolenou rýchlosťou a za každú chýbajúcu sekundu pobytu
const MYTN_PRET_VYN  = 600;  // trestné sekundy za vynechanú zastávku
const MYTN_PRET_RUS  = '350'; // všetci idú s rovnakým vlakom, vozne sú v src/preteky.js SUPRAVA
const MYTN_PRET_VOZ  = array( 'B', 'B', 'BDS', 'A' );
const MYTN_PRET_XP   = 5000;

/** trať => zastávky: array( názov v sieti, pobyt v sekundách, príchod Ex 502 v sekundách od odchodu ) */
const MYTN_PRETEKY = array(
	'ke-ba' => array(
		'nazov' => 'Košice – Bratislava',
		'z'     => array(
			array( 'Košice', 0, 0 ),
			array( 'Kysak', 120, 720 ),
			array( 'Spišská Nová Ves', 60, 3180 ),
			array( 'Poprad-Tatry', 120, 4680 ),
			array( 'Liptovský Mikuláš', 60, 7140 ),
			array( 'Žilina osobná stanica', 240, 10500 ),
			array( 'Trenčín', 180, 12900 ),
			array( 'Trnava', 120, 15180 ),
			array( 'Bratislava-Vinohrady', 180, 16560 ),
			array( 'Bratislava hlavná stanica', 0, 17040 ),
		),
	),
);

function mytn_preteky_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_preteky (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  trat varchar(12) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  spolu int(10) unsigned NOT NULL,
  jazda int(10) unsigned NOT NULL,
  trest int(10) unsigned NOT NULL DEFAULT 0,
  vynechane int(10) unsigned NOT NULL DEFAULT 0,
  kedy bigint(20) unsigned NOT NULL,
  PRIMARY KEY  (id),
  KEY trat (trat,spolu),
  KEY hrac (user_id,trat)
) {$wpdb->get_charset_collate()};" );
}

/** Zastávky s poradím stanice v sieti alebo null. */
function mytn_pret_trat( $id ) {
	$p = MYTN_PRETEKY[ $id ] ?? null;
	if ( ! $p ) {
		return null;
	}
	$m = array_flip( array_reverse( array_column( mytn_stanice_siet(), 0 ), true ) );
	$z = array();
	foreach ( $p['z'] as $s ) {
		if ( ! isset( $m[ $s[0] ] ) ) {
			return null;
		}
		$z[] = array( 'st' => (int) $m[ $s[0] ], 'pob' => $s[1], 'ex' => $s[2] );
	}
	return array( 'id' => $id, 'nazov' => $p['nazov'], 'z' => $z );
}

/** Najlepší čas každého hráča, od najrýchlejšieho. */
function mytn_pret_rebricek( $trat, $uid ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_preteky';
	$o = array();
	$kde = mytn_sutaz_kde( mytn_sutaz() );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT p.user_id, p.spolu AS cas, MIN(p.kedy) AS kedy FROM $t p JOIN ( SELECT user_id, MIN(spolu) AS s FROM $t WHERE trat = %s$kde GROUP BY user_id ) n ON n.user_id = p.user_id AND n.s = p.spolu WHERE p.trat = %s" . str_replace( array( 'kedy', ' id ', ' user_id ' ), array( 'p.kedy', ' p.id ', ' p.user_id ' ), $kde ) . ' GROUP BY p.user_id, p.spolu ORDER BY cas, kedy, p.user_id LIMIT 10', $trat, $trat ) ) as $r ) { // phpcs:ignore WordPress.DB
		$o[] = array( 'meno' => mytn_meno( (int) $r->user_id ), 'cas' => (int) $r->cas, 'ja' => (int) $r->user_id === $uid );
	}
	$moj = (int) $wpdb->get_var( $wpdb->prepare( "SELECT COALESCE(MIN(spolu),0) FROM $t WHERE trat = %s AND user_id = %d$kde", $trat, $uid ) ); // phpcs:ignore WordPress.DB
	$por = $moj ? 1 + (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(DISTINCT user_id) FROM $t WHERE trat = %s AND spolu < %d$kde", $trat, $moj ) ) : 0; // phpcs:ignore WordPress.DB
	return array( 'top' => $o, 'moj' => $moj, 'poradie' => $por );
}

/** Odmenu za dokončenie dostane hráč len raz. Vyplatenie drží meta hráča, skoršie výplaty súťažnej sumy (pred touto verziou) sú v tabuľke misií. */
function mytn_pret_vyplatene( $uid ) {
	global $wpdb;
	return get_user_meta( $uid, 'mytn_pret_odmena', true ) || $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND druh = 'preteky' AND stav = 'hotova' AND peniaze >= %d LIMIT 1", $uid, MYTN_SUTAZ['eur'] ) ); // phpcs:ignore WordPress.DB
}

/** Koľko dostane hráč za najbližšie dokončenie. */
function mytn_pret_odmena( $uid ) {
	return mytn_pret_vyplatene( $uid ) ? 0 : (int) mytn_sutaz()['eur'];
}

function mytn_pret_info( $uid, $id ) {
	$p = mytn_pret_trat( $id );
	return $p ? array( 'trat' => $p, 'rebricek' => mytn_pret_rebricek( $id, $uid ), 'peniaze' => mytn_pret_odmena( $uid ), 'vyplatene' => (bool) mytn_pret_vyplatene( $uid ), 'sutaz' => mytn_sutaz_cfg( $uid ), 'xp' => MYTN_PRET_XP, 'nad' => MYTN_PRET_NAD, 'vyn' => MYTN_PRET_VYN ) : new WP_Error( 'preteky', 'Takéto preteky server nepozná.', array( 'status' => 400 ) );
}

/** Štart: jedna aktívna misia na hráča, ako pri ostatných. */
function mytn_pret_start( $uid, $id, $now ) {
	global $wpdb;
	$p = mytn_pret_trat( $id );
	if ( ! $p ) {
		return new WP_Error( 'preteky', 'Takéto preteky server nepozná.', array( 'status' => 400 ) );
	}
	$x = mytn_preukaz_chyba( $uid, 'preteky' );
	if ( $x ) {
		return $x;
	}
	$t  = $wpdb->prefix . 'mytn_misie';
	$st = mytn_stanice_siet();
	$km = 0;
	$n  = count( $p['z'] );
	for ( $i = 1; $i < $n; $i++ ) {
		$km += mytn_gvd_km( $st, $p['z'][ $i - 1 ]['st'], $p['z'][ $i ]['st'] );
	}
	$wpdb->update( $t, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $uid, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	$eur = mytn_pret_odmena( $uid );
	$ok  = $wpdb->insert( $t, array( 'user_id' => $uid, 'druh' => 'preteky', 'zac' => $p['z'][0]['st'], 'ciel' => $p['z'][ $n - 1 ]['st'], 'km' => (int) round( $km * 1.08 ), 'start' => $now, 'peniaze' => $eur, 'xp' => MYTN_PRET_XP, 'data' => wp_json_encode( array( 'p' => $id, 'i' => 0, 't' => $now, 'c' => 0, 'r' => 0, 'n' => 0, 's' => 0 ) ) ), array( '%d', '%s', '%d', '%d', '%d', '%d', '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	$id  = (int) $wpdb->insert_id;
	if ( $ok ) {
		mytn_pret_sleduj_start( $uid, $id );
	}
	return $ok ? array( 'id' => $id, 'peniaze' => $eur, 'xp' => MYTN_PRET_XP ) : new WP_Error( 'preteky', 'Preteky sa nepodarilo spustiť, skús to znova.', array( 'status' => 500 ) );
}

/** Zastávka alebo cieľ. cas = herné sekundy od štartu, trest = trestné sekundy za rýchlosť a skorý odchod. */
function mytn_pret_zastavka( $uid, $m, $in, $now ) {
	global $wpdb;
	$d = json_decode( $m->data, true );
	$p = is_array( $d ) && 'preteky' === $m->druh ? mytn_pret_trat( $d['p'] ?? '' ) : null;
	$i = (int) ( $in['i'] ?? -1 );
	$c = is_numeric( $in['cas'] ?? null ) ? (int) ceil( (float) $in['cas'] ) : 0;
	$r = is_numeric( $in['trest'] ?? null ) ? (int) ceil( (float) $in['trest'] ) : 0;
	if ( $p && $i && $i === (int) $d['i'] && $c === (int) $d['c'] ) {
		return array( 'ok' => true ); // odpoveď sa cestou stratila, hra sa pýta znova
	}
	if ( ! $p || ! isset( $p['z'][ $i ] ) || $i <= $d['i'] ) {
		return new WP_Error( 'preteky', 'Táto zastávka už bola započítaná.', array( 'status' => 409 ) );
	}
	$st = mytn_stanice_siet();
	if ( ! mytn_pri_stanici( $uid, $st[ $p['z'][ $i ]['st'] ], $now ) ) {
		return new WP_Error( 'preteky', 'Vlak ešte nie je v stanici.', array( 'status' => 409 ) );
	}
	if ( isset( $d['s'] ) ) { // preteky začaté pred súťažou sa takto nekontrolujú
		$h = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ), true ); // phpcs:ignore WordPress.DB
		if ( MYTN_PRET_RUS !== ( $h['rus'] ?? '' ) || MYTN_PRET_VOZ !== ( $h['voz'] ?? null ) ) {
			return new WP_Error( 'preteky', 'Preteky sa idú len s pretekárskym vlakom, zastávka sa nezapočítala.', array( 'status' => 409 ) );
		}
	}
	$min = 0; // vzdušná vzdialenosť najvyššou rýchlosťou vlaku
	for ( $k = $d['i'] + 1; $k <= $i; $k++ ) {
		$min += mytn_gvd_km( $st, $p['z'][ $k - 1 ]['st'], $p['z'][ $k ]['st'] ) / 165 * 3600;
	}
	$zle = $i === count( $p['z'] ) - 1 ? mytn_trasa_over( $uid, $m, $now ) : null;
	if ( $zle ) {
		return $zle;
	}
	$dc = $c - (int) $d['c'];
	if ( $dc < $min || $dc > ( $now - (int) $d['t'] ) / 1000 + 20 || $r < (int) $d['r'] || $r > 999999 ) {
		return new WP_Error( 'preteky', 'Nameraný čas nesedí, zastávka sa nezapočítala.', array( 'status' => 409 ) );
	}
	if ( isset( $d['s'] ) ) {
		$d['s'] += mytn_pret_chyba( $uid, $m->id, $dc, $r - (int) $d['r'], $i - 1 === (int) $d['i'] && $d['i'] ? $p['z'][ $i - 1 ]['pob'] : 0, $now );
	}
	$d['i'] = $i;
	$d['t'] = $now;
	$d['c'] = $c;
	$d['r'] = $r;
	$d['n'] = (int) $d['n'] + 1;
	if ( ! mytn_misia_data( $m, $d ) ) {
		return new WP_Error( 'preteky', 'Táto zastávka už bola započítaná.', array( 'status' => 409 ) );
	}
	$posl = count( $p['z'] ) - 1;
	if ( $i < $posl ) {
		return array( 'ok' => true );
	}
	// cieľ
	$r    += (int) ( $d['s'] ?? 0 );
	$vyn   = max( 0, $posl - $d['n'] );
	$spolu = $c + $r + $vyn * MYTN_PRET_VYN;
	$rych  = $spolu < $p['z'][ $posl ]['ex'];
	$odm   = mytn_pret_odmena( $uid );
	$mal   = (bool) mytn_pret_vyplatene( $uid );
	$eur   = $odm + ( $rych ? 2500 : 0 );
	$xp    = MYTN_PRET_XP + ( $rych ? 1000 : 0 );
	if ( ! $wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'hotova', 'koniec' => $now, 'peniaze' => $eur, 'xp' => $xp ), array( 'id' => $m->id, 'stav' => 'ide' ), array( '%s', '%d', '%d', '%d' ), array( '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'preteky', 'Preteky už boli započítané.', array( 'status' => 409 ) );
	}
	if ( $odm > 0 ) {
		update_user_meta( $uid, 'mytn_pret_odmena', $now );
	}
	$pred  = mytn_profil( $uid );
	$predR = mytn_pret_rebricek( $p['id'], $uid );
	$wpdb->insert( $wpdb->prefix . 'mytn_preteky', array( 'trat' => $p['id'], 'user_id' => $uid, 'spolu' => $spolu, 'jazda' => $c, 'trest' => $r, 'vynechane' => $vyn, 'kedy' => $now ), array( '%s', '%d', '%d', '%d', '%d', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
	mytn_pripis( $uid, $xp, $eur, (int) $m->km, false, $rych ? 'pretekyex' : 'preteky', true );
	$po = mytn_profil( $uid );
	return array( 'ciel' => true, 'oprava' => (int) ( $d['s'] ?? 0 ), 'sutaz' => mytn_sutaz_cfg( $uid ), 'spolu' => $spolu, 'jazda' => $c, 'trest' => $r, 'vynechane' => $vyn, 'rychlejsi' => $rych, 'ex' => $p['z'][ $posl ]['ex'], 'osobny' => ! $predR['moj'] || $spolu < $predR['moj'], 'rebricek' => mytn_pret_rebricek( $p['id'], $uid ), 'peniaze' => $eur, 'vyplatene' => $mal, 'xp' => $xp, 'profil' => $po, 'nova' => $po['uroven'] > $pred['uroven'], 'noveOdznaky' => array_values( array_diff( $po['odznaky'], $pred['odznaky'] ) ) );
}
