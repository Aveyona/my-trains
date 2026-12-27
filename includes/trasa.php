<?php
/**
 * My Trains: kontrola celej cesty misie. Server si počas jazdy asi každých 10 sekúnd odloží polohu vlaku k prijatej misii:
 * koľko vlak naozaj prešiel po kúskoch, koľkokrát preskočil a či bol na koľaji. Odmena sa pripíše, len keď vlak do cieľa skutočne došiel.
 * Hranice sú voľné, aby výpadok internetu, obnovenie stránky ani zamknutý vlak poctivého hráča o odmenu nepripravili.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_TRASA_KROK   = 9000; // ms medzi zápismi
const MYTN_TRASA_VYPADOK = 180; // sekúnd bez hlásenia, za ktoré sa cesta ešte uzná
const MYTN_TRASA_PODIEL = 0.6; // z priamej vzdialenosti štart – cieľ
const MYTN_TRASA_OD     = 1798375200000; // misie prijaté skôr sa nekontrolujú

/** Stĺpec trasa: [ dĺžka, šírka, čas, uznané km, preskočené km, kontrol na koľaji, z toho mimo, čas poslednej kontroly, počet zápisov ]. */
function mytn_trasa_pridaj( $uid, $d, $now ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_misie';
	$m = $wpdb->get_row( $wpdb->prepare( "SELECT id, trasa FROM $t WHERE user_id = %d AND stav = 'ide' ORDER BY id DESC LIMIT 1", $uid ) ); // phpcs:ignore WordPress.DB
	if ( ! $m ) {
		return;
	}
	$T = json_decode( (string) $m->trasa, true );
	if ( ! is_array( $T ) || 9 !== count( $T ) ) {
		$T = array( $d['x'], $d['y'], $now, 0, 0, 0, 0, 0, 0 );
	} elseif ( $now - $T[2] < MYTN_TRASA_KROK ) {
		return;
	}
	$km = mytn_vzd( $T[0], $T[1], $d['x'], $d['y'] );
	$s  = ( $now - $T[2] ) / 1000;
	if ( $s <= MYTN_TRASA_VYPADOK && $km <= 0.5 + 0.0625 * $s ) { // najviac 225 km/h, pol kilometra na nepresnosť
		$T[3] = round( $T[3] + $km, 3 );
	} else {
		$T[4] = round( min( 9999, $T[4] + $km ), 1 );
	}
	if ( $now - $T[7] > 55000 ) {
		$k = mytn_na_kolaji( $d['e'], $d['x'], $d['y'] );
		if ( null !== $k ) {
			++$T[5];
			$T[6] += $k ? 0 : 1;
		}
		$T[7] = $now;
	}
	$T[0] = $d['x'];
	$T[1] = $d['y'];
	$T[2] = $now;
	++$T[8];
	$wpdb->update( $t, array( 'trasa' => wp_json_encode( $T ) ), array( 'id' => (int) $m->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
}

/** Je bod do 250 m od koľaje, na ktorej podľa hlásenia stojí? null = most točne, ten sa neráta. */
function mytn_na_kolaji( $e, $x, $y ) {
	if ( $e >= 1000000 ) {
		return null;
	}
	static $ix = null;
	if ( null === $ix ) {
		$ix = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/siet/index.json' ), true )['c'] ?? array(); // phpcs:ignore WordPress.WP.AlternativeFunctions
	}
	foreach ( $ix as $c ) {
		if ( abs( $c[1] / 1e7 - $x ) * 73.2 > 9.5 || abs( $c[2] / 1e7 - $y ) * 111.2 > 9.5 || ! preg_match( '/^[a-z0-9_-]+$/', $c[0] ) ) {
			continue;
		}
		$q = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/siet/' . $c[0] . '.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$p = $q['e'][ $e - (int) ( $q['g'] ?? 0 ) ]['p'] ?? null;
		if ( ! $p ) {
			continue;
		}
		$a = 0;
		$b = 0;
		$r = null;
		for ( $i = 0, $n = count( $p ); $i + 1 < $n; $i += 2 ) {
			$a += $p[ $i ];
			$b += $p[ $i + 1 ];
			$z  = array( ( $a / 1e7 - $x ) * 73.2, ( $b / 1e7 - $y ) * 111.2 );
			if ( $r ) {
				$u = $z[0] - $r[0];
				$v = $z[1] - $r[1];
				$l = $u * $u + $v * $v;
				$k = $l > 0 ? max( 0, min( 1, -( $r[0] * $u + $r[1] * $v ) / $l ) ) : 0;
				if ( hypot( $r[0] + $k * $u, $r[1] + $k * $v ) <= 0.25 ) {
					return true;
				}
			}
			$r = $z;
		}
		return false;
	}
	return false; // taká koľaj v okolí nie je
}

/** Došiel vlak do cieľa misie po koľajach? null = v poriadku, inak chyba pre hráča. */
function mytn_trasa_over( $uid, $m, $now ) {
	if ( (int) $m->start < MYTN_TRASA_OD || ! property_exists( $m, 'trasa' ) ) { // bez stĺpca v databáze sa nekontroluje
		return null;
	}
	$st = mytn_stanice_siet();
	$z  = $st[ (int) $m->zac ] ?? null;
	$c  = $st[ (int) $m->ciel ] ?? null;
	$km = $z && $c ? mytn_vzd( $z[1] / 1e7, $z[2] / 1e7, $c[1] / 1e7, $c[2] / 1e7 ) : 0;
	if ( ! empty( $m->vypravca ) ) { // ponuku výpravcu mohol hráč prijať už na ceste
		$km -= 6;
	}
	if ( $km < 3 ) {
		return null;
	}
	$T    = json_decode( (string) ( $m->trasa ?? '' ), true );
	$T    = is_array( $T ) && 9 === count( $T ) ? $T : array( 0, 0, 0, 0, 0, 0, 0, 0, 0 );
	$malo = $T[3] < $km * MYTN_TRASA_PODIEL;
	$mimo = $T[5] >= 4 && $T[6] > $T[5] / 2;
	if ( ! $malo && ! $mimo ) {
		return null;
	}
	$o = get_option( 'mytn_trasa_odm' );
	$o = is_array( $o ) ? $o : array();
	if ( ! in_array( (int) $m->id, array_column( $o, 'm' ), true ) ) {
		$o[] = array( 't' => (int) ( $now / 1000 ), 'u' => (int) $uid, 'm' => (int) $m->id, 'z' => (string) $z[0], 'c' => (string) $c[0], 'km' => round( $km, 1 ), 's' => $T[3], 'j' => $T[4], 'k' => $T[5], 'x' => $T[6] );
		update_option( 'mytn_trasa_odm', array_slice( $o, -50 ), false );
	}
	return new WP_Error( 'misia', $mimo ? 'Vlak podľa servera nešiel po koľajach, odmenu nemožno pripísať.' : 'Server videl len ' . number_format( $T[3], 0, ',', ' ' ) . ' km z tvojej cesty, odmenu nemožno pripísať.', array( 'status' => 409 ) );
}

/** Prehľad pre správcu na stránke História trate. */
function mytn_trasa_admin() {
	$o = get_option( 'mytn_trasa_odm' );
	if ( ! is_array( $o ) || ! $o ) {
		return;
	}
	echo '<h2 style="margin-top:28px">Odmietnuté odmeny</h2><p>Misie, pri ktorých server nevidel vlak prejsť celú cestu. Poctivému hráčovi sa to môže stať len pri dlhom výpadku internetu.</p><table class="widefat striped" style="max-width:1100px"><thead><tr><th>Kedy</th><th>Hráč</th><th>Misia</th><th>Priama vzdialenosť</th><th>Server videl</th><th>Preskočené</th><th>Mimo koľají</th></tr></thead><tbody>';
	foreach ( array_reverse( $o ) as $q ) {
		echo '<tr><td>' . esc_html( wp_date( 'j. n. H:i', $q['t'] ) ) . '</td><td>' . esc_html( mytn_meno( $q['u'] ) ) . '</td><td>' . esc_html( $q['z'] . ' › ' . $q['c'] ) . '</td><td>' . esc_html( number_format( $q['km'], 1, ',', ' ' ) ) . ' km</td><td>' . esc_html( number_format( $q['s'], 1, ',', ' ' ) ) . ' km</td><td>' . esc_html( number_format( $q['j'], 1, ',', ' ' ) ) . ' km</td><td>' . (int) $q['x'] . ' z ' . (int) $q['k'] . '</td></tr>';
	}
	echo '</tbody></table>';
}
