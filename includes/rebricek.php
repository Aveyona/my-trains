<?php
/**
 * My Trains: hodnotenie jazdy známkou 1 až 5 a rebríček rušňovodičov. Hra pošle namerané hodnoty, známku počíta server
 * a prekročenú rýchlosť a návestidlá berie prísnejšie z dvojice hra a čierna skrinka (includes/rozhodca.php).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Známka za jazdu. $h = hodnoty z hry: nad (sekundy nad rýchlosť), trh (prudké brzdenia), em (rýchlobrzdy), zast (priemerná odchýlka zastavenia v metroch, -1 = nemeralo sa), stoj.
 * Vráti array( 'b' => body 0–100, 'z' => známka, 'c' => array( časť => stratené body ) ).
 */
function mytn_hodnotenie( $h, $mes, $vyn, $srv ) {
	$n   = function ( $k, $hi ) use ( $h ) {
		return isset( $h[ $k ] ) && is_numeric( $h[ $k ] ) ? max( 0, min( $hi, (float) $h[ $k ] ) ) : 0;
	};
	$z   = isset( $h['zast'] ) && is_numeric( $h['zast'] ) && $h['zast'] >= 0 ? (float) $h['zast'] : 0;
	$c   = array(
		'presnost'  => (int) round( min( 25, max( 0, $mes - 1 ) * 2 ) ),
		'rychlost'  => (int) round( min( 25, max( $n( 'nad', 9999 ), $srv[0] * 0.8 ) / 3 ) ),
		'plynulost' => (int) round( min( 25, $n( 'trh', 50 ) * 4 + $n( 'em', 50 ) * 6 ) ),
		'zastavenie' => $z > 120 ? 12 : ( $z > 60 ? 6 : 0 ),
		'zastavky'  => (int) min( 24, $vyn * 8 ),
		'navestidla' => (int) min( 40, max( $n( 'stoj', 9 ), $srv[2] ) * 20 ),
	);
	$b   = max( 0, 100 - array_sum( $c ) );
	return array( 'b' => $b, 'z' => $b >= 90 ? 1 : ( $b >= 75 ? 2 : ( $b >= 60 ? 3 : ( $b >= 40 ? 4 : 5 ) ) ), 'c' => array_filter( $c ) );
}

/** Rebríček za tento týždeň a za celý čas: array( tyzden => riadky, celkom => riadky ), najviac 30 hráčov podľa XP. */
function mytn_rebricek( $uid ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_misie';
	$o = get_transient( 'mytn_rebricek' );
	if ( ! is_array( $o ) ) {
		$po = ( new DateTimeImmutable( 'monday this week 00:00', new DateTimeZone( 'Europe/Bratislava' ) ) )->getTimestamp() * 1000;
		$f  = function ( $r ) {
			return array( 'id' => (int) $r->user_id, 'xp' => (int) $r->xp, 'km' => (int) $r->km, 'misie' => (int) $r->misie, 'vyz' => isset( $r->druhy ) ? (int) ( json_decode( $r->druhy, true )['vyzva'] ?? 0 ) : 0, 'zn' => $r->hod ? round( (float) $r->hod ) : 0 );
		};
		$o  = array( 'od' => $po );
		$o['tyzden'] = array_map( $f, (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, SUM(xp) xp, SUM(km) km, COUNT(*) misie, AVG(NULLIF(hod, 0)) hod FROM $t WHERE stav = 'hotova' AND koniec > %d" . mytn_bez_testerov() . " GROUP BY user_id ORDER BY xp DESC LIMIT 200", $po ) ) ); // phpcs:ignore WordPress.DB
		$o['celkom'] = array_map( $f, (array) $wpdb->get_results( "SELECT p.user_id, p.xp, p.km, p.misie, p.druhy, ( SELECT AVG(NULLIF(m.hod, 0)) FROM $t m WHERE m.user_id = p.user_id AND m.stav = 'hotova' ) hod FROM {$wpdb->prefix}mytn_profil p WHERE p.xp > 0" . mytn_bez_testerov( 'p.user_id' ) . " ORDER BY p.xp DESC LIMIT 200" ) ); // phpcs:ignore WordPress.DB
		set_transient( 'mytn_rebricek', $o, 60 );
	}
	foreach ( array( 'tyzden', 'celkom' ) as $k ) {
		$L = array();
		foreach ( $o[ $k ] as $i => $r ) {
			if ( $i < 30 || $r['id'] === $uid ) {
				$L[] = array( 'por' => $i + 1, 'meno' => mytn_meno( $r['id'] ), 'ja' => $r['id'] === $uid ) + array_diff_key( $r, array( 'id' => 1 ) );
			}
		}
		$o[ $k ] = $L;
	}
	return $o;
}
