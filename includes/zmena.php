<?php
/**
 * My Trains: zmena rušňovodiča. Niekoľko skutočných vlakov po sebe: kde jeden končí, tam ďalší začína. Vlaky vyberá hra (src/zmena.js), server overí, že nadväzujú,
 * a po každej splnenej misii posunie zmenu ďalej. Za celú zmenu je príplatok. Zmena je v user meta mytn_zmena:
 * od = začiatok, do = dokedy platí, n = počet vlakov, st = kde hráč je, plan = array( array( vlak, kde ho preberie, kde ho odovzdá ) ), hot = hotové vlaky.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ZMENA_MS     = 259200000; // zmena sa dá dokončiť do troch dní
const MYTN_ZMENA_MESKA  = 1500000; // najväčšie meškanie, pri ktorom ďalší vlak počká
const MYTN_ZMENA_VLAKOV = 7;

function mytn_zmena( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_zmena', true ), true );
	return is_array( $d ) && $d['do'] > microtime( true ) * 1000 ? $d : null;
}

/** Overí nadväznosť vlakov zo stanice $st; vráti čistý plán alebo chybu. */
function mytn_zmena_plan( $uid, $plan, $st, $now ) {
	$o = array();
	$t = $now - 60000;
	foreach ( is_array( $plan ) ? array_slice( $plan, 0, MYTN_ZMENA_VLAKOV ) : array() as $p ) {
		$g = is_array( $p ) ? (int) ( $p[0] ?? 0 ) : 0;
		$i = is_array( $p ) ? (int) ( $p[1] ?? -1 ) : -1;
		$v = $g ? mytn_gvd( $g ) : null;
		$n = $v ? count( $v['z'] ) : 0;
		$k = (int) ( $p[2] ?? $n - 1 ); // zastávka, kde sa vlak odovzdá
		if ( ! $v || $i < 0 || $i >= $k || $k > $n - 1 || ( $k < $n - 1 && 'naklad' === mytn_gvd_druh( $v['typ'] ) ) || ( $st >= 0 && $v['z'][ $i ]['st'] !== $st ) || $v['z'][ $i ]['od'] < $t - 300000 || $v['z'][ $i ]['od'] > $t + 7200000 ) {
			return new WP_Error( 'zmena', 'Vlaky v tejto zmene na seba nenadväzujú, vyber inú.', array( 'status' => 409 ) );
		}
		$o[] = array( $g, $i, $k );
		$st  = $v['z'][ $k ]['st'];
		$t   = $v['z'][ $k ]['pr'];
	}
	return $o;
}

/** Pre hru. */
function mytn_zmena_stav( $uid ) {
	$z = mytn_zmena( $uid );
	return $z ? array( 'n' => $z['n'], 'hot' => $z['hot'], 'st' => $z['st'], 'plan' => $z['plan'], 'do' => $z['do'] ) : null;
}

/** Akcie zmenazac, zmenaplan (iné vlaky na zvyšok zmeny) a zmenakoniec. */
function mytn_zmena_rest( $uid, $in, $now ) {
	if ( 'zmenakoniec' === $in['akcia'] ) {
		delete_user_meta( $uid, 'mytn_zmena' );
		return array( 'ok' => true, 'zmena' => null );
	}
	$z = 'zmenaplan' === $in['akcia'] ? mytn_zmena( $uid ) : array( 'od' => $now, 'do' => $now + MYTN_ZMENA_MS, 'n' => 0, 'st' => -1, 'plan' => array(), 'hot' => array() );
	if ( ! $z ) {
		return new WP_Error( 'zmena', 'Zmena už skončila.', array( 'status' => 409 ) );
	}
	$p = mytn_zmena_plan( $uid, $in['plan'] ?? null, $z['st'], $now );
	if ( is_wp_error( $p ) ) {
		return $p;
	}
	if ( $z['n'] ? count( $p ) !== $z['n'] - count( $z['hot'] ) : count( $p ) < 2 ) {
		return new WP_Error( 'zmena', 'Zmena musí mať aspoň dva vlaky.', array( 'status' => 409 ) );
	}
	$z['n']    = $z['n'] ? $z['n'] : count( $p );
	$z['st']   = $z['st'] >= 0 ? $z['st'] : mytn_gvd( $p[0][0] )['z'][ $p[0][1] ]['st'];
	$z['plan'] = $p;
	update_user_meta( $uid, 'mytn_zmena', wp_json_encode( $z ) );
	return array( 'ok' => true, 'zmena' => mytn_zmena_stav( $uid ) );
}

/** Po splnenej misii: vlak zo zmeny sa zaráta, ďalší pri meškaní počká, po poslednom je príplatok. */
function mytn_zmena_misia( $uid, $m, $eur, $xp, $hod, $mes, $now ) {
	$z = mytn_zmena( $uid );
	if ( ! $z || ! $m->gvd || (int) $m->start < $z['od'] - 1000 || (int) $m->zac !== $z['st'] ) {
		return null;
	}
	$z['hot'][] = array( 'c' => (string) ( mytn_gvd( (int) $m->gvd )['cislo'] ?? '' ), 'eur' => $eur, 'xp' => $xp, 'b' => $hod, 'mes' => $mes, 'ciel' => (int) $m->ciel );
	$z['st']    = (int) $m->ciel;
	$z['plan']  = array_slice( $z['plan'], 1 );
	$o          = array( 'hot' => count( $z['hot'] ), 'n' => $z['n'] );
	if ( count( $z['hot'] ) >= $z['n'] ) {
		$nac = ! array_filter( $z['hot'], function ( $q ) {
			return $q['mes'] > 5;
		} );
		$k   = $nac ? 0.35 : 0.25;
		$o  += array( 'koniec' => 1, 'nacas' => $nac ? 1 : 0, 'eur' => (int) round( array_sum( array_column( $z['hot'], 'eur' ) ) * $k ), 'xp' => (int) round( array_sum( array_column( $z['hot'], 'xp' ) ) * $k ), 'hod' => (int) round( array_sum( array_column( $z['hot'], 'b' ) ) / count( $z['hot'] ) ) );
		if ( delete_user_meta( $uid, 'mytn_zmena' ) ) {
			mytn_pripis( $uid, $o['xp'], $o['eur'], 0, false, 'zmena', false );
		}
		return $o + array( 'stav' => null );
	}
	$d = $z['plan'][0] ?? null;
	$v = $d ? mytn_gvd( $d[0] ) : null;
	if ( $v ) {
		$od = $v['z'][ $d[1] ]['od'];
		if ( $od < $now + 150000 && $od > $now - MYTN_ZMENA_MESKA ) {
			mytn_navrat_drz( $d[0], $d[1], $now + 150000, (int) ( mytn_zasah( $d[0] )[ $d[1] ] ?? 0 ), $now );
			$o['zas'] = array( array( $d[0], (object) mytn_zasah( $d[0] ), $now ) );
		}
	}
	update_user_meta( $uid, 'mytn_zmena', wp_json_encode( $z ) );
	return $o + array( 'stav' => mytn_zmena_stav( $uid ) );
}

/** Kde sa vlak odovzdá: zastávka z plánu zmeny, inak konečná $n - 1. */
function mytn_zmena_koniec( $uid, $gvd, $od, $n ) {
	$p = mytn_zmena( $uid )['plan'][0] ?? null;
	return $p && $p[0] === (int) $gvd && $p[1] === (int) $od ? (int) $p[2] : $n - 1;
}
