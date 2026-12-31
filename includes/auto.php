<?php
/**
 * My Trains: hráč v aute. Auto si vezme z parkoviska pri stanici, taxík ho odvezie k vybranej stanici (src/sofer.js, src/auto.js).
 * Kde auto ide, je v user meta mytn_auto a platí MYTN_AUTO_MS od posledného spojenia. Odpoveď spojenia má pole auta:
 * id, meno, x, y (stupne), a (smer v radiánoch ako pri vlaku), v (m/s), t = auto | taxi | rogalo (to má aj h = m n. m. a z = 1 vo vzduchu, b = 1 bez motora), k = druh a c = farba vozidla, n = názov, ciel = stanica alebo -1, vek (s).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_AUTO_MS = 25000;
const MYTN_TAXI    = array( 'zaklad' => 3, 'km' => 1.2 ); // nástupné a cena za kilometer v herných eurách; rovnaké čísla sú v src/auto.js
const MYTN_AUTOZAM_HRAC = 2; // zamknutých áut jedného hráča
const MYTN_AUTOZAM_DNI  = 7;

/** Zapíše polohu auta zo spojenia, alebo ju zmaže, keď hráč vystúpil. */
function mytn_auto_zapis( $uid, $d, $now, $taj = 0 ) {
	$n = function ( $k, $od, $do ) use ( $d ) {
		return is_numeric( $d[ $k ] ?? null ) ? max( $od, min( $do, (float) $d[ $k ] ) ) : 0;
	};
	if ( ! is_array( $d ) || ! is_numeric( $d['x'] ?? null ) || ! is_numeric( $d['y'] ?? null ) || $d['x'] < 16 || $d['x'] > 23 || $d['y'] < 47 || $d['y'] > 50 || ( 'rogalo' === ( $d['t'] ?? '' ) && ! ( function_exists( 'mytn_lis_moje' ) && mytn_lis_moje( $uid ) ) ) ) { // rogalo smie obsluhovať len majiteľ letiska Lisková
		if ( '' !== (string) get_user_meta( $uid, 'mytn_auto', true ) ) {
			delete_user_meta( $uid, 'mytn_auto' );
		}
		return;
	}
	$pol = 15 === (int) $n( 'k', 0, 15 ) && ( mytn_urad_ma( $uid ) || 'policajt' === ( mytn_spol_meta( $uid )['rola'] ?? '' ) ) && '' === mytn_pol_zakaz( $uid, $now ); // policajné auto len policajtovi
	update_user_meta( $uid, 'mytn_auto', wp_slash( wp_json_encode( array(
		'x'    => round( (float) $d['x'], 6 ),
		'y'    => round( (float) $d['y'], 6 ),
		'a'    => round( $n( 'a', -7, 7 ), 2 ),
		'v'    => round( $n( 'v', -10, $pol ? 100 : 60 ), 1 ),
		't'    => in_array( $d['t'] ?? '', array( 'taxi', 'rogalo' ), true ) ? $d['t'] : 'auto',
		'k'    => $pol ? 15 : (int) $n( 'k', 0, 8 ),
		'm'    => $pol && ! empty( $d['m'] ) ? 1 : 0, // majáky
		's'    => $pol && ! empty( $d['s'] ) ? 1 : 0, // siréna
		'c'    => (int) $n( 'c', 0, 0xffffff ),
		'n'    => mytn_text_von( $d['n'] ?? '', 24 ),
		'ciel' => isset( $d['ciel'] ) ? (int) $n( 'ciel', -1, 5000 ) : -1,
		'taj'  => $taj ? 1 : 0,
		'cas'  => $now,
	) + ( 'rogalo' === ( $d['t'] ?? '' ) ? array( 'h' => (int) $n( 'h', 0, 3000 ), 'z' => empty( $d['z'] ) ? 0 : 1 ) + ( empty( $d['b'] ) ? array() : array( 'b' => 1 ) ) : array() ), JSON_UNESCAPED_UNICODE ) ) );
}

/** Autá ostatných hráčov pre hru a pre Mapu. */
function mytn_auta_zoznam( $uid, $now ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( "SELECT user_id, meta_value FROM {$wpdb->usermeta} WHERE meta_key = 'mytn_auto' LIMIT 200" ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( $r->meta_value, true );
		if ( ! is_array( $d ) || $d['cas'] < $now - 3600000 ) {
			delete_user_meta( (int) $r->user_id, 'mytn_auto' ); // zatvoril hru za jazdy
		} elseif ( (int) $r->user_id !== (int) $uid && empty( $d['taj'] ) && $d['cas'] > $now - MYTN_AUTO_MS ) {
			$vek = round( ( $now - $d['cas'] ) / 1000, 2 );
			unset( $d['cas'], $d['taj'] );
			$o[] = array( 'id' => (int) $r->user_id, 'meno' => mytn_meno( (int) $r->user_id ) ) + $d + array( 'vek' => $vek );
		}
	}
	return $o;
}

/** Auto, v ktorom hráč práve sedí: array( x = dĺžka, y = šírka, v = m/s, taxi = 1, keď sa len vezie ), inak null. */
function mytn_auto_poloha( $uid, $now ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_auto', true ), true );
	return is_array( $d ) && 'rogalo' !== $d['t'] && $d['cas'] > $now - MYTN_AUTO_MS ? array( 'x' => $d['x'], 'y' => $d['y'], 'v' => $d['v'], 'taxi' => 'taxi' === $d['t'] ? 1 : 0 ) : null;
}

/** Rogalo z letiska Lisková, v ktorom hráč práve je: array( x, y, v, h = m n. m., z = 1 vo vzduchu ), inak null. Zrážky s vlakom sa ho netýkajú, preto nie je v mytn_auto_poloha. */
function mytn_rogalo_poloha( $uid, $now ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_auto', true ), true );
	return is_array( $d ) && 'rogalo' === $d['t'] && $d['cas'] > $now - MYTN_AUTO_MS ? array( 'x' => $d['x'], 'y' => $d['y'], 'v' => $d['v'], 'h' => $d['h'], 'z' => $d['z'] ) : null;
}

/** Cena taxíka medzi dvoma stanicami: po ceste je to asi o tretinu viac než vzdušnou čiarou. */
function mytn_taxi_cena( $a, $b ) {
	return (int) round( MYTN_TAXI['zaklad'] + MYTN_TAXI['km'] * 1.3 * mytn_vzd( $a[1] / 1e7, $a[2] / 1e7, $b[1] / 1e7, $b[2] / 1e7 ) );
}

/** Zamknuté autá hráča: zoznam v user meta mytn_autozam, po MYTN_AUTOZAM_DNI sa samy vrátia na parkovisko. */
function mytn_autozam( $uid ) {
	$now = (int) round( microtime( true ) * 1000 );
	$L   = json_decode( (string) get_user_meta( $uid, 'mytn_autozam', true ), true );
	return array_values( array_filter( is_array( $L ) ? $L : array(), fn( $q ) => is_array( $q ) && $q['do'] > $now ) );
}

function mytn_autozam_uloz( $uid, $L ) {
	if ( $L ) {
		update_user_meta( $uid, 'mytn_autozam', wp_slash( wp_json_encode( array_values( $L ), JSON_UNESCAPED_UNICODE ) ) );
	} else {
		delete_user_meta( $uid, 'mytn_autozam' );
	}
}

/** Zamknuté autá ostatných hráčov do 3 km od miesta, aby ich hra nakreslila. */
function mytn_autozam_okolie( $uid, $x, $y ) {
	global $wpdb;
	$now = (int) round( microtime( true ) * 1000 );
	$o   = array();
	foreach ( (array) $wpdb->get_results( "SELECT user_id, meta_value FROM {$wpdb->usermeta} WHERE meta_key = 'mytn_autozam' LIMIT 2000" ) as $r ) { // phpcs:ignore WordPress.DB
		if ( (int) $r->user_id === (int) $uid ) {
			continue;
		}
		foreach ( (array) json_decode( $r->meta_value, true ) as $q ) {
			if ( is_array( $q ) && $q['do'] > $now && mytn_vzd( $q['x'], $q['y'], $x, $y ) < 3 && count( $o ) < 40 ) {
				$o[] = array( 'meno' => mytn_meno( (int) $r->user_id ), 'hrac' => (int) $r->user_id ) + $q;
			}
		}
	}
	return $o;
}

/** Vlastný pozemok hráča do 120 m od miesta: jeho názov, inak ''. */
function mytn_autozam_pozemok( $uid, $x, $y ) {
	$L = function_exists( 'mytn_poz_vsetky_moje' ) ? mytn_poz_vsetky_moje( $uid ) : ( function_exists( 'mytn_poz_moje' ) ? array( mytn_poz_moje( $uid ) ) : array() );
	if ( ! array_filter( (array) $L ) ) {
		return '';
	}
	$P = array_column( json_decode( (string) file_get_contents( MYTN_DIR . 'assets/pozemky.json' ), true )['p'] ?? array(), null, 'id' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	foreach ( (array) $L as $r ) {
		$q = $P[ is_object( $r ) ? $r->poz : ( $r['poz'] ?? '' ) ] ?? null;
		if ( $q && mytn_vzd( $q['lo'] / 1e7, $q['la'] / 1e7, $x, $y ) < 0.12 ) {
			return (string) $q['n'];
		}
	}
	return '';
}

/** Akcie autozamkni, autoodomkni (aj návrat na parkovisko) a autookolie. */
function mytn_autozam_rest( $uid, $in, $now ) {
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'auto', $t, array( 'status' => $s ) );
	};
	$L   = mytn_autozam( $uid );
	if ( 'autoodomkni' === $in['akcia'] ) {
		$id = (string) ( $in['id'] ?? '' );
		$N  = array_filter( $L, fn( $q ) => $q['id'] !== $id );
		if ( count( $N ) === count( $L ) ) {
			return $zle( 'Toto auto tam už nestojí.' );
		}
		mytn_autozam_uloz( $uid, $N );
		return array( 'ok' => true, 'moje' => array_values( $N ) );
	}
	$x = $in['x'] ?? null;
	$y = $in['y'] ?? null;
	if ( ! is_numeric( $x ) || ! is_numeric( $y ) || $x < 16 || $x > 23 || $y < 47 || $y > 50 ) {
		return $zle( 'Miesto sa nepodarilo prečítať, skús to znova.', 400 );
	}
	$x = (float) $x;
	$y = (float) $y;
	if ( 'autookolie' === $in['akcia'] ) {
		return array( 'ok' => true, 'moje' => $L, 'ine' => mytn_autozam_okolie( $uid, $x, $y ) );
	}
	if ( count( $L ) >= MYTN_AUTOZAM_HRAC ) {
		return $zle( 'Zamknuté môžeš mať najviac ' . MYTN_AUTOZAM_HRAC . ' autá. Najprv niektoré odomkni alebo vráť na parkovisko.' );
	}
	$s = -1;
	$m = 0.6; // km od stanice; hra ponúka zamknutie do 300 m, auto v ceste sa potom môže odložiť o kúsok ďalej
	foreach ( mytn_stanice_siet() as $i => $q ) {
		$d = mytn_vzd( $q[1] / 1e7, $q[2] / 1e7, $x, $y );
		if ( $d < $m ) {
			$m = $d;
			$s = $i;
		}
	}
	$poz = mytn_autozam_pozemok( $uid, $x, $y );
	if ( $s < 0 && '' === $poz ) {
		return $zle( 'Auto sa dá zamknúť len pri stanici alebo na vlastnom pozemku.' );
	}
	$k = (int) ( $in['k'] ?? 5 );
	$L[] = array(
		'id' => substr( md5( $uid . '-' . $now . '-' . wp_rand() ), 0, 12 ),
		'x'  => round( $x, 6 ),
		'y'  => round( $y, 6 ),
		'a'  => round( max( -7, min( 7, (float) ( is_numeric( $in['a'] ?? null ) ? $in['a'] : 0 ) ) ), 3 ),
		'k'  => in_array( $k, array( 0, 1, 5, 6, 7 ), true ) ? $k : 5,
		'c'  => max( 0, min( 0xffffff, (int) ( $in['c'] ?? 0 ) ) ),
		'st' => $s,
		'do' => $now + MYTN_AUTOZAM_DNI * DAY_IN_SECONDS * 1000,
	) + ( '' === $poz ? array() : array( 'poz' => $poz ) );
	mytn_autozam_uloz( $uid, $L );
	return array( 'ok' => true, 'moje' => $L );
}

/** Akcie autovezmi (smie hráč šoférovať?) a taxi (zaplatí cestu taxíkom zo stanice z do stanice st). */
function mytn_auto_rest( $uid, $in, $now ) {
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'auto', $t, array( 'status' => $s ) );
	};
	if ( 'autovezmi' === $in['akcia'] ) {
		$z = function_exists( 'mytn_auto_smie' ) ? (int) mytn_auto_smie( $uid, $now ) : 0;
		return $z > 0 ? $zle( 'Po zrážke s vlakom si auto môžeš vziať znova o ' . max( 1, (int) ceil( $z / 60000 ) ) . ' min. Taxík ťa odvezie aj teraz.' ) : array( 'ok' => true );
	}
	$s = mytn_stanice_siet();
	$z = (int) ( $in['z'] ?? -1 );
	$c = (int) ( $in['st'] ?? -1 );
	if ( ! isset( $s[ $z ], $s[ $c ] ) || $z === $c ) {
		return $zle( 'Táto stanica sa nenašla.', 400 );
	}
	$eur = mytn_taxi_cena( $s[ $z ], $s[ $c ] );
	mytn_profil_zaloz( $uid );
	// jedna objednávka sa platí raz, aj keď príde viackrát naraz; bez čísla objednávky (staršia hra) platí tá istá cesta raz za 30 sekúnd
	$k   = is_string( $in['k'] ?? null ) && preg_match( '/^[a-z0-9]{8,24}$/', $in['k'] ) ? $in['k'] : 't' . (int) ( $now / 30000 );
	$raz = 'taxi-' . $uid . '-' . $z . '-' . $c . '-' . $k;
	if ( ! mytn_zaplat( $uid, $eur, 'ine', 'Taxík ' . $s[ $z ][0] . ' – ' . $s[ $c ][0], $raz ) && ! mytn_pohyb_je( $raz ) ) {
		return $zle( 'Na taxík nemáš dosť peňazí.' );
	}
	return array( 'ok' => true, 'eur' => $eur );
}
