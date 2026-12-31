<?php
/**
 * My Trains: štatistika hry. Jazdy sa počítajú z tabuľky misií, takže sú známe aj spätne. Tabuľka mytn_dni dopĺňa po dňoch čas vo vlaku a kilometre
 * prihlásených hráčov (hlási ich hra pre Kartu rušňovodiča, aj z voľnej jazdy) a počet otvorení hry; user_id 0 = neprihlásení, tí majú len otvorenia.
 * Skúšobné účty testera sa nikde nerátajú. Stránku pre správcu má includes/admin-statistika.php, záložku na karte a trojicu v menu src/statistika.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_DEN_MS = 86400000;

function mytn_statistika_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_dni (
  den date NOT NULL,
  user_id bigint(20) unsigned NOT NULL DEFAULT 0,
  sek int(10) unsigned NOT NULL DEFAULT 0,
  m int(10) unsigned NOT NULL DEFAULT 0,
  otv int(10) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (den,user_id)
) {$wpdb->get_charset_collate()};" );
}

function mytn_zona() {
	static $z = null;
	$z = $z ? $z : new DateTimeZone( 'Europe/Bratislava' );
	return $z;
}

/** Čas v ms ako dátum na Slovensku. */
function mytn_ms_datum( $ms, $f = 'Y-m-d' ) {
	return ( new DateTimeImmutable( '@' . intdiv( (int) $ms, 1000 ) ) )->setTimezone( mytn_zona() )->format( $f );
}

/** Polnoc slovenského dňa pred $dni dňami, v ms. */
function mytn_polnoc( $dni = 0, $now = 0 ) {
	return ( new DateTimeImmutable( '@' . ( $now ? intdiv( $now, 1000 ) : time() ) ) )->setTimezone( mytn_zona() )->setTime( 0, 0 )->modify( sprintf( '%+d days', -$dni ) )->getTimestamp() * 1000;
}

/** Pripočíta k dnešnému dňu hráča čas, metre alebo otvorenie hry. */
function mytn_den_pridaj( $uid, $sek, $m, $otv = 0 ) {
	global $wpdb;
	if ( $sek < 1 && $m < 1 && ! $otv ) {
		return;
	}
	$t   = $wpdb->prefix . 'mytn_dni';
	$den = mytn_ms_datum( time() * 1000 );
	$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (den, user_id) VALUES (%s, %d)", $den, $uid ) ); // phpcs:ignore WordPress.DB
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET sek = sek + %d, m = m + %d, otv = otv + %d WHERE den = %s AND user_id = %d", round( $sek ), round( $m ), $otv, $den, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Vyhľadávač alebo iný robot podľa toho, ako sa predstaví. */
function mytn_robot() {
	$ua = (string) ( $_SERVER['HTTP_USER_AGENT'] ?? '' ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	return '' === $ua || preg_match( '/bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|curl|wget|python|headless|lighthouse|monitor/i', $ua );
}

/** Otvorenie stránky hry. Vyhľadávače a iné roboty sa nerátajú, o návštevníkovi sa neukladá nič. */
function mytn_den_otvorenie() {
	if ( ! mytn_robot() ) {
		mytn_den_pridaj( get_current_user_id(), 0, 0, 1 );
		function_exists( 'mytn_nav_otvorenie' ) && mytn_nav_otvorenie( get_current_user_id(), time() * 1000 );
	}
}

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( $wpdb->prefix . 'mytn_dni', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

/**
 * Súčty za obdobie od $od do $do (ms). Jazda patrí ku dňu, keď sa začala. $podrobne = 0 vráti len čísla na porovnanie s predošlým obdobím.
 * dni = [ dátum => [ splnené, hráči ] ], hodiny = splnené a nesplnené jazdy podľa hodiny začiatku, hraci = [ id => [ jazdy, km, eurá, sekundy ] ].
 */
function mytn_statistika( $od, $do, $podrobne = 1 ) {
	global $wpdb;
	$p  = $wpdb->prefix;
	$o  = array( 'jazdy' => 0, 'hotova' => 0, 'zrusena' => 0, 'havaria' => 0, 'km' => 0, 'eur' => 0, 'hod' => 0, 'hodn' => 0, 'sek' => 0, 'm' => 0, 'otv' => 0, 'otvn' => 0, 'novi' => 0, 'dni' => array(), 'hodiny' => array_fill( 0, 24, 0 ), 'druhy' => array(), 'stanice' => array(), 'hraci' => array() );
	$h  = function ( $u, $den ) use ( &$o ) {
		$o['hraci'][ $u ]   = $o['hraci'][ $u ] ?? array( 'jazdy' => 0, 'km' => 0, 'eur' => 0, 'sek' => 0 );
		$o['dni'][ $den ]   = $o['dni'][ $den ] ?? array( 'hotova' => 0, 'h' => array() );
		$o['dni'][ $den ]['h'][ $u ] = 1;
	};
	$id = 0;
	do { // po častiach, aby veľa jázd nezaplnilo pamäť
		$R = (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, user_id, druh, zac, ciel, km, start, stav, peniaze, hod FROM {$p}mytn_misie WHERE id > %d AND start >= %d AND start < %d" . mytn_bez_testerov() . ' ORDER BY id LIMIT 5000', $id, $od, $do ) ); // phpcs:ignore WordPress.DB
		foreach ( $R as $r ) {
			$id  = (int) $r->id;
			$u   = (int) $r->user_id;
			$den = mytn_ms_datum( $r->start, 'Y-m-d G' );
			$ok  = 'hotova' === $r->stav;
			$h( $u, substr( $den, 0, 10 ) );
			++$o['jazdy'];
			if ( isset( $o[ $r->stav ] ) && 'jazdy' !== $r->stav ) {
				++$o[ $r->stav ];
			}
			++$o['hodiny'][ (int) substr( $den, 11 ) ];
			$d = &$o['druhy'][ $r->druh ];
			$d = $d ?? array( 'n' => 0, 'ok' => 0, 'km' => 0, 'hod' => 0, 'hodn' => 0 );
			++$d['n'];
			if ( $ok ) {
				++$o['dni'][ substr( $den, 0, 10 ) ]['hotova'];
				++$d['ok'];
				++$o['hraci'][ $u ]['jazdy'];
				foreach ( array( 'km' => (int) $r->km, 'eur' => (int) $r->peniaze ) as $k => $v ) {
					$o[ $k ]                 += $v;
					$o['hraci'][ $u ][ $k ] += $v;
				}
				$d['km'] += (int) $r->km;
				if ( $r->hod ) {
					$o['hod']  += (int) $r->hod;
					$d['hod']  += (int) $r->hod;
					++$o['hodn'];
					++$d['hodn'];
				}
			}
			unset( $d );
			foreach ( array_unique( array( (int) $r->zac, (int) $r->ciel ) ) as $s ) {
				$o['stanice'][ $s ] = ( $o['stanice'][ $s ] ?? 0 ) + 1;
			}
		}
	} while ( count( $R ) === 5000 );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$p}mytn_dni WHERE den >= %s AND den < %s" . mytn_bez_testerov(), mytn_ms_datum( $od ), mytn_ms_datum( $do ) ) ) as $r ) { // phpcs:ignore WordPress.DB
		$o['otv'] += (int) $r->otv;
		if ( ! $r->user_id ) {
			$o['otvn'] += (int) $r->otv;
		} elseif ( $r->sek ) {
			$h( (int) $r->user_id, $r->den );
			$o['hraci'][ (int) $r->user_id ]['sek'] += (int) $r->sek;
			$o['sek'] += (int) $r->sek;
			$o['m']   += (int) $r->m;
		}
	}
	$o['aktivni'] = count( $o['hraci'] );
	$o['novi']    = (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM ( SELECT MIN(start) s FROM {$p}mytn_misie WHERE start > 0" . mytn_bez_testerov() . ' GROUP BY user_id ) q WHERE s >= %d AND s < %d', $od, $do ) ); // phpcs:ignore WordPress.DB
	if ( ! $podrobne ) {
		unset( $o['dni'], $o['hodiny'], $o['druhy'], $o['stanice'], $o['hraci'] );
		return $o;
	}
	foreach ( $o['dni'] as &$q ) {
		$q['hraci'] = count( $q['h'] );
	}
	unset( $q );
	ksort( $o['dni'] );
	arsort( $o['stanice'] );
	uasort( $o['druhy'], function ( $a, $b ) {
		return $b['n'] <=> $a['n'];
	} );
	uasort( $o['hraci'], function ( $a, $b ) {
		return array( $b['jazdy'], $b['km'], $b['sek'] ) <=> array( $a['jazdy'], $a['km'], $a['sek'] );
	} );
	return $o;
}

/** Trojica najlepších (najviac XP za celý čas) a najaktívnejších (najviac splnených jázd za 30 dní) do hlavného menu. Vidí ju každý, je v nej len herné meno. */
function mytn_najlepsi() {
	global $wpdb;
	$o = get_transient( 'mytn_najlepsi' );
	if ( ! is_array( $o ) ) {
		$p = $wpdb->prefix;
		$f = function ( $r ) {
			return array( 'meno' => mytn_meno( (int) $r->user_id ), 'xp' => (int) $r->xp, 'ur' => mytn_uroven( (int) $r->xp ), 'n' => (int) $r->n, 'km' => (int) $r->km );
		};
		$o = array(
			'naj' => array_map( $f, (array) $wpdb->get_results( "SELECT user_id, xp, misie n, km FROM {$p}mytn_profil WHERE xp > 0" . mytn_bez_testerov() . ' ORDER BY xp DESC, user_id LIMIT 3' ) ), // phpcs:ignore WordPress.DB
			'akt' => array_map( $f, (array) $wpdb->get_results( $wpdb->prepare( "SELECT m.user_id, COUNT(*) n, SUM(m.km) km, ( SELECT xp FROM {$p}mytn_profil q WHERE q.user_id = m.user_id ) xp FROM {$p}mytn_misie m WHERE m.stav = 'hotova' AND m.koniec >= %d" . mytn_bez_testerov( 'm.user_id' ) . ' GROUP BY m.user_id ORDER BY n DESC, km DESC, m.user_id LIMIT 3', mytn_polnoc( 29 ) ) ) ), // phpcs:ignore WordPress.DB
		);
		set_transient( 'mytn_najlepsi', $o, 5 * 60 );
	}
	return $o;
}

/** Štatistika hráča na jeho kartu: 30 dní oproti predošlým 30, posledných 12 týždňov, rekordy a zvyky. */
function mytn_karta_statistika( $uid ) {
	global $wpdb;
	$od  = mytn_polnoc( 29 );
	$od2 = mytn_polnoc( 59 );
	$nul = array( 'misie' => 0, 'km' => 0, 'eur' => 0, 'xp' => 0, 'hod' => 0, 'hodn' => 0 );
	$o   = array( 'teraz' => $nul, 'predtym' => $nul, 'tyzdne' => array(), 'hodiny' => array_fill( 0, 24, 0 ), 'dni' => array_fill( 0, 7, 0 ), 'daleko' => null, 'odmena' => null, 'snura' => 0, 'snuranaj' => 0 );
	$po  = ( new DateTimeImmutable( 'monday this week 00:00', mytn_zona() ) );
	for ( $i = 11; $i >= 0; $i-- ) {
		$o['tyzdne'][ $po->modify( "-$i weeks" )->format( 'Y-m-d' ) ] = array( 'misie' => 0, 'km' => 0 );
	}
	$dni = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT zac, ciel, km, start, koniec, peniaze, xp, hod FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'hotova' ORDER BY id", $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$t = ( new DateTimeImmutable( '@' . intdiv( (int) $r->koniec, 1000 ) ) )->setTimezone( mytn_zona() );
		$k = $r->koniec >= $od ? 'teraz' : ( $r->koniec >= $od2 ? 'predtym' : '' );
		if ( $k ) {
			++$o[ $k ]['misie'];
			$o[ $k ]['km']  += (int) $r->km;
			$o[ $k ]['eur'] += (int) $r->peniaze;
			$o[ $k ]['xp']  += (int) $r->xp;
			if ( $r->hod ) {
				$o[ $k ]['hod'] += (int) $r->hod;
				++$o[ $k ]['hodn'];
			}
		}
		$w = $t->modify( 'monday this week' )->format( 'Y-m-d' );
		if ( isset( $o['tyzdne'][ $w ] ) ) {
			++$o['tyzdne'][ $w ]['misie'];
			$o['tyzdne'][ $w ]['km'] += (int) $r->km;
		}
		++$o['hodiny'][ (int) mytn_ms_datum( $r->start, 'G' ) ];
		++$o['dni'][ (int) mytn_ms_datum( $r->start, 'N' ) - 1 ];
		$dni[ $t->format( 'Y-m-d' ) ] = 1;
		foreach ( array( 'daleko' => 'km', 'odmena' => 'peniaze' ) as $k => $s ) {
			if ( (int) $r->$s > ( $o[ $k ]['n'] ?? 0 ) ) {
				$o[ $k ] = array( 'n' => (int) $r->$s, 'z' => (int) $r->zac, 'c' => (int) $r->ciel, 't' => (int) $r->start );
			}
		}
	}
	ksort( $dni );
	$pred = '';
	$n    = 0;
	foreach ( array_keys( $dni ) as $d ) { // koľko dní po sebe splnil aspoň jednu jazdu
		$n    = $pred && ( new DateTimeImmutable( $pred ) )->modify( '+1 day' )->format( 'Y-m-d' ) === $d ? $n + 1 : 1;
		$pred = $d;
		$o['snuranaj'] = max( $o['snuranaj'], $n );
	}
	$o['snura'] = $pred >= mytn_ms_datum( mytn_polnoc( 1 ) ) ? $n : 0; // dnes ešte môže pokračovať
	foreach ( array( 'teraz', 'predtym' ) as $k ) {
		$o[ $k ]['hod'] = $o[ $k ]['hodn'] ? (int) round( $o[ $k ]['hod'] / $o[ $k ]['hodn'] ) : 0;
		unset( $o[ $k ]['hodn'] );
	}
	$T = array();
	foreach ( $o['tyzdne'] as $d => $q ) {
		$T[] = array( 'od' => $d ) + $q;
	}
	$o['tyzdne'] = $T;
	$xp          = (int) $wpdb->get_var( $wpdb->prepare( "SELECT xp FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$o['poradie'] = $xp ? 1 + (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$wpdb->prefix}mytn_profil WHERE xp > %d" . mytn_bez_testerov(), $xp ) ) : 0; // phpcs:ignore WordPress.DB
	$o['zo']      = (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}mytn_profil WHERE xp > 0" . mytn_bez_testerov() ); // phpcs:ignore WordPress.DB
	return $o;
}
