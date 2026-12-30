<?php
/** My Trains: stav hry pre Hermesa v chate (includes/hermes-chat.php). Všetko sú hotové vety z údajov servera, bez umelej inteligencie. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_HC_MESTA = array( 'Bratislave' => array( 17.107, 48.158, 150 ), 'Žiline' => array( 18.745, 49.226, 350 ), 'Poprade' => array( 20.298, 49.06, 680 ), 'Košiciach' => array( 21.268, 48.723, 210 ) );

function mytn_hc_teraz() {
	return (int) round( microtime( true ) * 1000 );
}

function mytn_hc_cas( $ms, $f = 'G:i' ) {
	return ( new DateTimeImmutable( '@' . intdiv( (int) $ms, 1000 ) ) )->setTimezone( mytn_zona() )->format( $f );
}

/** Číslo so slovom v správnom tvare. */
function mytn_hc_n( $n, $a, $b, $c ) {
	return $n . ' ' . ( 1 === (int) $n ? $a : ( $n > 1 && $n < 5 ? $b : $c ) );
}

function mytn_hc_stanica( $i ) {
	return (string) ( mytn_stanice_siet()[ (int) $i ][0] ?? '' );
}

/** Miesto slovom: stanica do 1,2 km, inak najbližšia. */
function mytn_hc_kde( $x, $y ) {
	$n = '';
	$m = INF;
	foreach ( mytn_stanice_siet() as $s ) {
		$d = mytn_vzd( $x, $y, $s[1] / 1e7, $s[2] / 1e7 );
		if ( $d < $m ) {
			$m = $d;
			$n = (string) $s[0];
		}
	}
	return '' === $n ? '' : ( $m < 1.2 ? 'stanica ' . $n : 'blízko stanice ' . $n );
}

/**
 * Automatické vlaky, ktoré teraz idú: počet a zdržané. Meškanie je zo zdržaní v poriadku (náhodné aj od výpravcu), čakanie na iný vlak v ňom nie je.
 * Vráti array( 'n' => počet, 'm' => array( array( číslo, minúty, medzi ktorými stanicami, gvd ) ) od najväčšieho ).
 */
function mytn_hc_vlaky( $now ) {
	global $wpdb;
	$g   = mytn_gvd_subor();
	$o   = array( 'n' => 0, 'm' => array() );
	$den = isset( $g['od'] ) ? (int) ( new DateTimeImmutable( $g['od'] ) )->diff( new DateTimeImmutable( mytn_hc_cas( $now, 'Y-m-d' ) ) )->format( '%r%a' ) : -1;
	$nie = array_fill_keys( array_map( 'intval', array_column( mytn_nejazdia( $now ), 0 ) ), 1 );
	$zas = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT gvd, data FROM {$wpdb->prefix}mytn_zasahy WHERE gvd >= %d AND gvd < %d", max( 0, $den - 1 ) * 10000, ( $den + 1 ) * 10000 ) ) as $r ) { // phpcs:ignore WordPress.DB
		$zas[ (int) $r->gvd ] = (array) json_decode( $r->data, true );
	}
	$nak = mytn_mimoriadnosti()['naklad'];
	foreach ( array( $den - 1, $den ) as $q ) {
		if ( $q < 0 || $q >= ( $g['dni'] ?? 0 ) ) {
			continue;
		}
		$z0 = ( ( new DateTimeImmutable( $g['od'] . ' 12:00:00', mytn_zona() ) )->modify( "+$q days" )->getTimestamp() - 43200 ) * 1000;
		foreach ( $g['tr'] as $i => $t ) {
			$id = $q * 10000 + $i;
			$s  = $t[5];
			$k  = count( $s );
			$za = $zas[ $id ] ?? array();
			unset( $za['d'] );
			if ( $z0 + $s[2] * 30000 > $now || $z0 + $s[ $k - 2 ] * 30000 + array_sum( $za ) * 1000 < $now || isset( $nie[ $id ] ) || ( isset( $g['mim'] ) && $i >= $g['mim'] && ! $nak ) || ! ( hexdec( $g['cal'][ $t[2] ][ $q >> 2 ] ) >> ( $q & 3 ) & 1 ) ) {
				continue;
			}
			if ( ! array_filter( $za ) ) {
				++$o['n'];
				continue;
			}
			$P = array();
			for ( $j = 0; $j < $k; $j += 3 ) {
				$P[] = array( (int) $s[ $j ], $z0 + $s[ $j + 1 ] * 30000, $z0 + $s[ $j + 2 ] * 30000 );
			}
			$C = mytn_gvd_casy( $P, $za );
			if ( end( $C )['pr'] < $now ) {
				continue;
			}
			++$o['n'];
			for ( $j = 0, $a = 0; $j < count( $C ); $j++ ) { // posledná zastávka, kam už mal prísť
				$a = $C[ $j ]['pr'] <= $now ? $j : $a;
			}
			$m = (int) round( ( $C[ $a ]['od'] > $now ? $now - $P[ $a ][2] : $C[ $a ]['od'] - $P[ $a ][2] ) / 60000 );
			if ( $m >= 2 ) {
				$o['m'][] = array( (string) $t[0], $m, $C[ $a ]['od'] > $now || ! isset( $C[ $a + 1 ] ) ? 'stojí v stanici ' . mytn_hc_stanica( $C[ $a ]['st'] ) : mytn_hc_stanica( $C[ $a ]['st'] ) . ' – ' . mytn_hc_stanica( $C[ $a + 1 ]['st'] ), $id );
			}
		}
	}
	foreach ( mytn_vlastne() as $q ) {
		$o['n'] += empty( $q['x'] ) && $q['z'][0][2] <= $now && $q['z'][ count( $q['z'] ) - 1 ][1] > $now ? 1 : 0;
	}
	usort( $o['m'], fn( $a, $b ) => $b[1] <=> $a[1] );
	return $o;
}

/** Hráči vo vlakoch: číslo účtu => údaje. Skúšobné účty sa nerátajú. */
function mytn_hc_hraci( $now ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, rezim, data FROM {$wpdb->prefix}mytn_hraci WHERE cas > %d" . mytn_bez_testerov() . ' ORDER BY user_id', $now - 1000 * MYTN_ZIVY ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( $r->data, true );
		if ( is_array( $d ) && isset( $d['x'], $d['y'] ) ) {
			$o[ (int) $r->user_id ] = array(
				'meno'  => mytn_meno( (int) $r->user_id ),
				'vlak'  => trim( (string) ( $d['misia'] ?? '' ) ) ?: ( trim( (string) ( $d['vlak'] ?? '' ) ) ?: 'vlastný vlak' ),
				'kde'   => ( $d['stoji'] ?? -1 ) >= 0 ? 'stanica ' . mytn_hc_stanica( $d['stoji'] ) : mytn_hc_kde( $d['x'], $d['y'] ),
				'ciel'  => mytn_hc_stanica( $d['ciel'] ?? -1 ),
				'v'     => (int) round( abs( (float) ( $d['v'] ?? 0 ) ) * 3.6 ),
				'lim'   => (int) ( $d['lim'] ?? 0 ),
				'mes'   => (int) ( $d['mes'] ?? 0 ),
				'por'   => (int) ( $d['por'] ?? 0 ),
				'brz'   => ! empty( $d['brz'] ),
				'online' => 'online' === $r->rezim,
				'x'     => (float) $d['x'],
				'y'     => (float) $d['y'],
			);
		}
	}
	return $o;
}

/** Nehody, po ktorých je trať ešte zavretá. */
function mytn_hc_nehody( $now ) {
	$o = array();
	foreach ( mytn_havarie_teraz( $now ) as $h ) {
		if ( $h['koniec'] > $now && isset( $h['x'], $h['y'] ) ) {
			$o[] = array( 'id' => (int) $h['id'], 'kde' => mytn_hc_kde( $h['x'], $h['y'] ), 'od' => (int) $h['cas'], 'do' => (int) $h['koniec'], 'prace' => (int) $h['prace'], 'verdikt' => (string) ( $h['verdikt'] ?? '' ) );
		}
	}
	return $o;
}

/** Počasie v štyroch mestách; $volaj = smie sa pýtať meteorologického servera (nie počas odosielania správy). */
function mytn_hc_pocasie( $volaj = true ) {
	$o = get_transient( 'mytn_hc_poc' );
	if ( is_array( $o ) || ! $volaj ) {
		return is_array( $o ) ? $o : array();
	}
	$o = array();
	foreach ( MYTN_HC_MESTA as $m => $p ) {
		$q = new WP_REST_Request( 'GET', '/my-trains/v1/pocasie' );
		foreach ( array( 'x', 'y', 'v' ) as $i => $k ) {
			$q->set_param( $k, $p[ $i ] );
		}
		$r = mytn_pocasie( $q );
		$d = is_wp_error( $r ) ? null : $r->get_data();
		if ( $d ) {
			$k   = (int) $d['kod'];
			$t   = (int) round( $d['t'] );
			$slo = $k >= 95 ? 'búrka' : ( ( $k >= 71 && $k <= 77 ) || 85 === $k || 86 === $k ? 'sneží' : ( $k >= 51 ? 'prší' : ( 45 === $k || 48 === $k ? 'hmla' : ( $k >= 3 ? 'zamračené' : ( $k >= 1 ? 'polooblačno' : 'jasno' ) ) ) ) );
			$o[ $m ] = $slo . ', ' . ( $t < 0 ? '−' : '' ) . abs( $t ) . ' °C';
		}
	}
	set_transient( 'mytn_hc_poc', $o, $o ? 20 * MINUTE_IN_SECONDS : 5 * MINUTE_IN_SECONDS );
	return $o;
}

/** Celý stav, vlaky z poriadku sa počítajú najviac raz za minútu. */
function mytn_hc_stav( $pocasie = true ) {
	$now = mytn_hc_teraz();
	$v   = get_transient( 'mytn_hc_vlaky' );
	if ( ! is_array( $v ) ) {
		$v = mytn_hc_vlaky( $now );
		set_transient( 'mytn_hc_vlaky', $v, MINUTE_IN_SECONDS );
	}
	$t = mytn_testeri();
	return array( 'now' => $now, 'vlaky' => $v, 'hraci' => mytn_hc_hraci( $now ), 'vypravcovia' => array_values( array_filter( mytn_vypravcovia_mapa(), fn( $q ) => ! in_array( $q['id'], $t, true ) ) ), 'nehody' => mytn_hc_nehody( $now ), 'pocasie' => mytn_hc_pocasie( $pocasie ) );
}

/* ---------- vety ---------- */

function mytn_hc_v_premavka( $s ) {
	$n = $s['vlaky']['n'];
	$h = count( $s['hraci'] );
	return 'Na trati ' . ( 1 === $n ? 'ide 1 automatický vlak' : ( $n > 1 && $n < 5 ? "idú $n automatické vlaky" : "ide $n automatických vlakov" ) ) . ( $h ? ' a ' . mytn_hc_n( $h, 'vlak vedie hráč', 'vlaky vedú hráči', 'vlakov vedú hráči' ) : ', žiadny teraz nevedie hráč' ) . '.';
}

function mytn_hc_v_meskania( $s, $viac = false ) {
	$m = $s['vlaky']['m'];
	if ( ! $m ) {
		return 'Žiadny automatický vlak nemá zdržanie.';
	}
	$p = fn( $q ) => $q[0] . ', ' . mytn_hc_n( $q[1], 'minúta', 'minúty', 'minút' ) . ', ' . $q[2];
	if ( ! $viac ) {
		return 'Najviac mešká ' . $p( $m[0] ) . '.';
	}
	return 'Zdržanie ' . ( 1 === count( $m ) ? 'má 1 vlak' : ( count( $m ) < 5 ? 'majú ' . count( $m ) . ' vlaky' : 'má ' . count( $m ) . ' vlakov' ) ) . ".\n" . implode( "\n", array_map( $p, array_slice( $m, 0, 5 ) ) );
}

function mytn_hc_v_hraci( $s ) {
	$o = array();
	foreach ( array_slice( $s['hraci'], 0, 8 ) as $h ) {
		$o[] = $h['meno'] . ': ' . $h['vlak'] . ', ' . $h['kde'] . ( '' !== $h['ciel'] ? ', cieľ ' . $h['ciel'] : '' ) . ', ' . ( $h['v'] < 1 ? 'stojí' : $h['v'] . ' km/h' );
	}
	foreach ( array_slice( $s['vypravcovia'], 0, 4 ) as $v ) {
		$o[] = $v['meno'] . ': riadi premávku' . ( $v['st'] >= 0 ? ', stanica ' . mytn_hc_stanica( $v['st'] ) : '' );
	}
	$z = count( $s['hraci'] ) - 8;
	return $o ? 'Práve hrajú:' . "\n" . implode( "\n", $o ) . ( $z > 0 ? "\na ešte " . mytn_hc_n( $z, 'hráč', 'hráči', 'hráčov' ) : '' ) : 'Práve nikto nejazdí. Trať je tvoja.';
}

function mytn_hc_v_nehody( $s ) {
	$o = array();
	foreach ( array_slice( $s['nehody'], 0, 3 ) as $n ) {
		$o[] = 'Nehoda, ' . $n['kde'] . ': trať je zavretá najneskôr do ' . mytn_hc_cas( $n['do'] ) . '.' . ( '' !== $n['verdikt'] ? ' ' . $n['verdikt'] : ' Vyšetruje sa.' );
	}
	return $o ? implode( "\n", $o ) : 'Na trati nie je žiadna nehoda.';
}

function mytn_hc_v_pocasie( $s ) {
	$o = array();
	foreach ( $s['pocasie'] as $m => $t ) {
		$o[] = "v $m $t";
	}
	return $o ? 'Počasie: ' . implode( '; ', $o ) . '.' : '';
}

function mytn_hc_report( $s ) {
	return implode( "\n", array_filter( array( 'Report o ' . mytn_hc_cas( $s['now'] ), mytn_hc_v_premavka( $s ), mytn_hc_v_meskania( $s ), mytn_hc_v_nehody( $s ), mytn_hc_v_pocasie( $s ) ) ) );
}

/** Rada hráčovi k jeho vlaku: prečo stojí alebo čo má spraviť. */
function mytn_hc_v_rada( $s, $uid ) {
	$h = $s['hraci'][ $uid ] ?? null;
	if ( ! $h ) {
		return 'Tvoj vlak teraz na trati nevidím. Keď budeš v jazde, napíš mi znova.';
	}
	$o = 'Tvoj vlak: ' . $h['kde'] . ( '' !== $h['ciel'] ? ', cieľ ' . $h['ciel'] : '' ) . ', ' . ( $h['v'] < 1 ? 'stojí' : 'ide ' . $h['v'] . ' km/h, povolených je ' . $h['lim'] . ' km/h' ) . ( $h['mes'] > 1 ? ', meškanie ' . mytn_hc_n( $h['mes'], 'minúta', 'minúty', 'minút' ) : '' ) . '.';
	foreach ( $s['nehody'] as $n ) {
		$q = array_column( mytn_havarie_teraz( $s['now'] ), null, 'id' )[ $n['id'] ] ?? null;
		if ( $q && mytn_vzd( $h['x'], $h['y'], $q['x'], $q['y'] ) < 25 ) {
			$o .= ' Do 25 km od teba je nehoda (' . $n['kde'] . '), trať tam otvoria najneskôr o ' . mytn_hc_cas( $n['do'] ) . '. Ak ide tvoja cesta tade, počkaj.';
			break;
		}
	}
	if ( $h['v'] < 1 ) {
		$o .= ' Najprv pozri návestidlo pred sebou: pri červenej čakaj, cesta sa ti postaví, keď prejde vlak pred tebou alebo oproti. Pri voľnej ceste povoľ brzdy a pridaj ťah, najbližší krok ti hra ukáže v riadku „Teraz“.';
	} elseif ( $h['lim'] > 0 && $h['v'] > $h['lim'] + 3 ) {
		$o .= ' Ideš rýchlejšie, než je povolené, pribrzdi.';
	}
	return $o;
}
