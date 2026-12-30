<?php
/**
 * My Trains: kariéra rušňovodiča a výzvy. Oprávnenia na druhy vlakov sa získavajú splnenými misiami, úrovňou a známkami,
 * vyššia hodnosť má príplatok k odmene. Výzvy sú každý deň tri a každý týždeň dve, pre všetkých rovnaké.
 * Všetko sa počíta z tabuľky mytn_misie, takže nič netreba hlásiť zvlášť.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Diaľkový nákladný vlak má viac kilometrov ako toto. */
const MYTN_DIALKA = 100;
/** oprávnenie => array( názov, úroveň, array( druh => počet splnených misií ), najmenej bodov v priemere, čo dovolí ) */
const MYTN_OPRAVNENIA = array(
	'osobak'  => array( 'Osobné vlaky', 1, array(), 0, 'Osobné vlaky, presun rušňov a servis trate.' ),
	'naklad'  => array( 'Nákladné vlaky', 1, array( '*' => 2 ), 0, 'Nákladné vlaky do 100 km.' ),
	'rychlik' => array( 'Rýchliky', 3, array( 'osobak' => 3 ), 0, 'Rýchliky medzi veľkými mestami.' ),
	'dialka'  => array( 'Diaľkové nákladné vlaky', 5, array( 'naklad' => 4 ), 0, 'Nákladné vlaky nad 100 km.' ),
	'nocny'   => array( 'Nočné vlaky', 5, array( 'rychlik' => 3 ), 60, 'Nočné rýchliky s lôžkami.' ),
	'ic'      => array( 'InterCity', 6, array( 'rychlik' => 5 ), 75, 'Najrýchlejšie vlaky s najvyššou odmenou.' ),
);
/** úroveň, od ktorej platí hodnosť (rovnako v src/karta.js); každá je o 2 % k odmene */
const MYTN_HODNOSTI = array( 1, 2, 4, 7, 12, 18, 25 );

/** Príplatok k odmene podľa hodnosti v percentách. */
function mytn_priplatok( $uroven ) {
	return 2 * ( count( array_filter( MYTN_HODNOSTI, function ( $u ) use ( $uroven ) {
		return $uroven >= $u;
	} ) ) - 1 );
}

function mytn_kariera_pocty( $uid ) {
	global $wpdb;
	$o = array( '*' => 0 );
	$b = array( 0, 0 );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT druh, COUNT(*) n, SUM(hod) s, SUM(hod > 0) k, MAX(km) km FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'hotova' GROUP BY druh", $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ $r->druh ] = (int) $r->n;
		$o['*']       += in_array( $r->druh, array( 'posun', 'preteky' ), true ) ? 0 : (int) $r->n;
		$b             = array( $b[0] + (int) $r->s, $b[1] + (int) $r->k );
		if ( 'naklad' === $r->druh && (int) $r->km > MYTN_DIALKA ) {
			$o['dialka'] = 1;
		}
	}
	$o['priemer'] = $b[1] ? $b[0] / $b[1] : 0;
	return $o;
}

/** Oprávnenia s podmienkami: array( id, n, t, ma, pod => array( array( text, mám, treba ) ) ). */
function mytn_kariera( $uid, $uroven ) {
	$p = mytn_kariera_pocty( $uid );
	$u = mytn_tresty_stav( $uid )['o']; // získané pred trestom, pre stratu XP sa neodoberajú
	$m = array( '*' => 'splnené misie', 'osobak' => 'osobné vlaky', 'naklad' => 'nákladné vlaky', 'rychlik' => 'rýchliky' );
	$v = mytn_vycvik_ma( $uid ); // s preukazom z výcviku má všetky oprávnenia
	$o = array();
	foreach ( MYTN_OPRAVNENIA as $id => $q ) {
		$c = array();
		if ( $q[1] > 1 ) {
			$c[] = array( 'úroveň', $uroven, $q[1] );
		}
		foreach ( $q[2] as $d => $n ) {
			$c[] = array( $m[ $d ], $p[ $d ] ?? 0, $n );
		}
		if ( $q[3] ) {
			$c[] = array( 'priemer bodov za jazdu', (int) round( $p['priemer'] ), $q[3] );
		}
		$ok = $v || ! empty( $p[ $id ] ) || in_array( $id, $u, true ); // kto taký vlak už doviezol do cieľa, oprávnenie má
		$o[] = array( 'id' => $id, 'n' => $q[0], 't' => $q[4], 'ma' => $ok || ! array_filter( $c, function ( $x ) {
			return $x[1] < $x[2];
		} ), 'pod' => $c );
	}
	return $o;
}

/** Čo hráč ešte nesmie: array( oprávnenie => čo mu chýba ). */
function mytn_kariera_zamky( $uid, $uroven ) {
	$z = array();
	foreach ( mytn_kariera( $uid, $uroven ) as $q ) {
		if ( ! $q['ma'] ) {
			$t = array();
			foreach ( $q['pod'] as $c ) {
				if ( $c[1] < $c[2] ) {
					$t[] = $c[0] . ' ' . $c[1] . ' z ' . $c[2];
				}
			}
			$z[ $q['id'] ] = implode( ', ', $t );
		}
	}
	return $z;
}

/** null, keď hráč smie viesť taký vlak, inak chyba. */
function mytn_kariera_chyba( $uid, $druh, $km ) {
	$x = mytn_preukaz_chyba( $uid, $druh );
	if ( $x ) {
		return $x;
	}
	$z = (array) mytn_profil( $uid )['zamky'];
	$k = 'naklad' === $druh && ! isset( $z['naklad'] ) && $km > MYTN_DIALKA ? 'dialka' : $druh;
	return isset( $z[ $k ] ) ? new WP_Error( 'opravnenie', 'Na tento vlak ešte nemáš oprávnenie „' . MYTN_OPRAVNENIA[ $k ][0] . '“. Chýba: ' . $z[ $k ] . '.', array( 'status' => 403 ) ) : null;
}

// ---------------------------------------------------------------- výzvy

/** výzva => array( názov, čo sa počíta, cieľ, €, XP ); počíta sa v mytn_vyzva_stav */
const MYTN_VYZVY_DEN   = array(
	'misie3'  => array( 'Splň 3 misie', 'misie', 3, 200, 100 ),
	'jedna1'  => array( 'Dovez vlak na jednotku', 'jedna', 1, 180, 90 ),
	'km80'    => array( 'Najazdi v misiách 80 km', 'km', 80, 200, 100 ),
	'osobak2' => array( 'Doprav 2 osobné vlaky', 'osobak', 2, 180, 90 ),
	'naklad1' => array( 'Doprav nákladný vlak', 'naklad', 1, 180, 90 ),
	'plyn1'   => array( 'Dokonči misiu aspoň 15 km bez prudkého brzdenia', 'plyn', 1, 180, 90 ),
	'nacas2'  => array( 'Príď dvakrát načas', 'nacas', 2, 180, 90 ),
	'ludia'   => array( 'Prevez 300 cestujúcich', 'ludia', 300, 200, 100 ),
);
const MYTN_VYZVY_TYZ   = array(
	't_misie' => array( 'Splň 12 misií', 'misie', 12, 900, 450 ),
	't_km'    => array( 'Najazdi v misiách 400 km', 'km', 400, 1000, 500 ),
	't_jedna' => array( 'Dovez 5 vlakov na jednotku', 'jedna', 5, 1000, 500 ),
	't_plyn'  => array( 'Najazdi 200 km bez prudkého brzdenia', 'plynkm', 200, 900, 450 ),
	't_druhy' => array( 'Doprav 3 rôzne druhy vlakov', 'druhy', 3, 800, 400 ),
	't_nakl'  => array( 'Doprav 5 nákladných vlakov', 'naklad', 5, 900, 450 ),
);

/** Obdobie: array( kľúč, začiatok v ms, koniec v ms ). */
function mytn_obdobie( $tyzden, $now ) {
	$z = ( new DateTimeImmutable( '@' . intdiv( $now, 1000 ) ) )->setTimezone( new DateTimeZone( 'Europe/Bratislava' ) );
	$a = $tyzden ? $z->modify( 'monday this week' )->setTime( 0, 0 ) : $z->setTime( 0, 0 );
	return array( $a->format( $tyzden ? 'o-\WW' : 'Y-m-d' ), $a->getTimestamp() * 1000, $a->modify( $tyzden ? '+7 days' : '+1 day' )->getTimestamp() * 1000 );
}

function mytn_vyzvy_vyber( $z, $kluc, $n ) {
	$k = array_keys( $z );
	usort( $k, function ( $a, $b ) use ( $kluc ) {
		return strcmp( md5( $kluc . $a ), md5( $kluc . $b ) );
	} );
	return array_slice( $k, 0, $n );
}

/** Súčty zo splnených misií od času $od. */
function mytn_vyzvy_sucty( $uid, $od ) {
	global $wpdb;
	$s = array( 'misie' => 0, 'jedna' => 0, 'km' => 0, 'osobak' => 0, 'naklad' => 0, 'plyn' => 0, 'plynkm' => 0, 'nacas' => 0, 'ludia' => 0 );
	$d = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT druh, km, hod, data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'hotova' AND koniec >= %d AND druh NOT IN ('posun','preteky')", $uid, $od ) ) as $r ) { // phpcs:ignore WordPress.DB
		$h = json_decode( (string) $r->data, true )['h'] ?? null; // prudké brzdenia, meškanie, cestujúci
		++$s['misie'];
		$s['km']    += (int) $r->km;
		$s['jedna'] += (int) $r->hod >= 90 ? 1 : 0;
		if ( isset( $s[ $r->druh ] ) ) {
			++$s[ $r->druh ];
		}
		$d[ $r->druh ] = 1;
		if ( $h ) {
			$s['nacas'] += $h[1] <= 3 ? 1 : 0;
			$s['ludia'] += $h[2];
			if ( ! $h[0] ) {
				$s['plynkm'] += (int) $r->km;
				$s['plyn']   += (int) $r->km >= 15 ? 1 : 0;
			}
		}
	}
	return $s + array( 'druhy' => count( $d ) );
}

/** Výzvy hráča: den a tyzden => array( id, n, mam, treba, eur, xp, ok ), a kedy sa vymenia. */
function mytn_vyzvy( $uid, $now ) {
	$m = json_decode( (string) get_user_meta( $uid, 'mytn_vyzvy', true ), true );
	$o = array();
	foreach ( array( 'den' => array( 0, MYTN_VYZVY_DEN, 3 ), 'tyzden' => array( 1, MYTN_VYZVY_TYZ, 2 ) ) as $k => $q ) {
		$c = mytn_obdobie( $q[0], $now );
		$s = mytn_vyzvy_sucty( $uid, $c[1] );
		$h = isset( $m[ $k ] ) && $m[ $k ][0] === $c[0] ? $m[ $k ][1] : array();
		$L = array();
		foreach ( mytn_vyzvy_vyber( $q[1], $c[0], $q[2] ) as $id ) {
			$v   = $q[1][ $id ];
			$L[] = array( 'id' => $id, 'n' => $v[0], 'mam' => min( $v[2], $s[ $v[1] ] ), 'treba' => $v[2], 'eur' => $v[3], 'xp' => $v[4], 'ok' => in_array( $id, $h, true ) );
		}
		$o[ $k ]          = $L;
		$o[ $k . 'Do' ]   = $c[2];
		$o[ $k . 'Kluc' ] = $c[0];
	}
	return $o;
}

/** Po splnenej misii pripíše odmenu za dokončené výzvy; vráti ich zoznam. */
function mytn_vyzvy_vyhodnot( $uid, $now ) {
	$v = mytn_vyzvy( $uid, $now );
	$m = array();
	$n = array();
	foreach ( array( 'den', 'tyzden' ) as $k ) {
		$m[ $k ] = array( $v[ $k . 'Kluc' ], array() );
		foreach ( $v[ $k ] as $q ) {
			if ( $q['ok'] || $q['mam'] >= $q['treba'] ) {
				$m[ $k ][1][] = $q['id'];
			}
			if ( ! $q['ok'] && $q['mam'] >= $q['treba'] ) {
				$n[] = array( 'n' => $q['n'], 'eur' => $q['eur'], 'xp' => $q['xp'] );
			}
		}
	}
	if ( $n ) {
		update_user_meta( $uid, 'mytn_vyzvy', wp_json_encode( $m ) );
		foreach ( $n as $q ) {
			mytn_pripis( $uid, $q['xp'], $q['eur'], 0, false, 'vyzva', false );
		}
	}
	return $n;
}
