<?php
/**
 * My Trains: kanón pancierového vlaku. Server drží zásobu nábojov, predáva ich v depe, uznáva výstrely a stráži, kto pri kanóne sedí.
 * Náboj sa odpočíta pri výstrele, zásah do vlaku potom ráta includes/nicenie.php cez mytn_kanon_zasah(). V hre je to src/kanon.js.
 * User meta: mytn_naboje = zásoba majiteľa vlaku, mytn_vystrel = jeho posledný výstrel (vidia ho ostatní), mytn_strela = neuznané výstrely strelca, mytn_strelec = koho majiteľ pustil ku kanónu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_KANON_VOZNE = array( 'HTA', 'HTU', 'HDE' ); // vozne s kanónom, rovnako ako zbran v src/modely/vagony/hurban.js
const MYTN_KANON_LET   = 15000; // ms, dokedy sa k výstrelu dá prihlásiť zásah
const MYTN_KANON_CISLA = array( // kľúč => názov, najmenej, najviac, základ
	'balenie' => array( 'Koľko nábojov je v jednom balení', 1, 100, 10 ),
	'cena'    => array( 'Cena balenia (€)', 0, 1000000, 20000 ),
	'max'     => array( 'Najviac nábojov vo vlaku', 1, 500, 40 ),
	'zac'     => array( 'Náboje zadarmo k vlaku', 0, 500, 10 ),
	'pauza'   => array( 'Najkratší čas medzi výstrelmi (sekundy)', 1, 60, 4 ),
);

function mytn_kanon_nast() {
	$o = get_option( 'mytn_kanon_nast', array() );
	$n = array( 'zap' => isset( $o['zap'] ) ? (int) $o['zap'] : 1 );
	foreach ( MYTN_KANON_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

/** Typ vozidla z kódu: HTAQ1Z aj HTA → HTA. */
function mytn_kanon_typ( $kod ) {
	return is_string( $kod ) ? preg_replace( '/Q[0-9A-Z]{1,8}$/D', '', strtoupper( $kod ) ) : '';
}

/** Má hráč v depe vozeň s kanónom? */
function mytn_kanon_ma( $uid ) {
	global $wpdb;
	return (bool) $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_garaz WHERE user_id = %d AND rusen = 0 AND typ IN ('" . implode( "','", MYTN_KANON_VOZNE ) . "') LIMIT 1", $uid ) ); // phpcs:ignore WordPress.DB
}

/** Zásoba nábojov; kto vlak dostal a zásobu ešte nemá, má prvé náboje zadarmo. */
function mytn_kanon_naboje( $uid ) {
	$n = get_user_meta( $uid, 'mytn_naboje', true );
	return '' === $n || null === $n || false === $n ? ( mytn_kanon_ma( $uid ) ? mytn_kanon_nast()['zac'] : 0 ) : max( 0, (int) $n );
}

/** Stav pre hru; null = hráč pancierový vlak nemá. */
function mytn_kanon_stav( $uid ) {
	return mytn_kanon_ma( $uid ) ? array( 'naboje' => mytn_kanon_naboje( $uid ) ) + mytn_kanon_nast() : null;
}

function mytn_kanon_chyba( $t, $kod = 409 ) {
	return new WP_Error( 'kanon', $t, array( 'status' => $kod ) );
}

function mytn_kanon_zamok( $uid, $f ) {
	global $wpdb;
	$z = 'mytn_kan_' . (int) $uid;
	if ( '0' === (string) $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, 5)', $z ) ) ) { // phpcs:ignore WordPress.DB
		return mytn_kanon_chyba( 'Skús to znova.' );
	}
	wp_cache_delete( $uid, 'user_meta' ); // iná požiadavka mohla zásobu medzitým zmeniť
	$r = $f();
	$wpdb->get_var( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $z ) ); // phpcs:ignore WordPress.DB
	return $r;
}

/** Kúpa jedného balenia nábojov v depe. Vráti novú zásobu alebo chybu. */
function mytn_kanon_kup( $uid, $cena ) {
	return mytn_kanon_zamok( $uid, function () use ( $uid, $cena ) {
		$N = mytn_kanon_nast();
		if ( ! mytn_kanon_ma( $uid ) ) {
			return mytn_kanon_chyba( 'Náboje sa dajú kúpiť, až keď máš pancierový vlak.' );
		}
		$n = mytn_kanon_naboje( $uid );
		if ( $n >= $N['max'] ) {
			return mytn_kanon_chyba( 'Vlak je plný, viac nábojov sa doň nezmestí.' );
		}
		if ( $cena !== $N['cena'] ) {
			return mytn_kanon_chyba( 'Cena sa medzitým zmenila, obnov stránku.' );
		}
		if ( $n + $N['balenie'] > $N['max'] && $n > 0 && $N['balenie'] <= $N['max'] ) {
			return mytn_kanon_chyba( 'Celé balenie sa do vlaku nezmestí. Najprv nejaké náboje vystrieľaj.' );
		}
		if ( ! mytn_zaplat( $uid, $N['cena'], 'vozidlo', 'Náboje do pancierového vlaku, ' . $N['balenie'] . ' ks' ) ) {
			return mytn_kanon_chyba( 'Na účte nemáš dosť peňazí.' );
		}
		$n = min( $N['max'], $n + $N['balenie'] );
		update_user_meta( $uid, 'mytn_naboje', $n );
		return $n;
	} );
}

/** Vlak hráča na trati, keď je v ňom vozeň s kanónom; inak null. */
function mytn_kanon_vlak( $uid, $now ) {
	global $wpdb;
	$d = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $uid, $now - 40000 ) ), true ); // phpcs:ignore WordPress.DB
	return is_array( $d ) && array_intersect( MYTN_KANON_VOZNE, array_map( 'mytn_kanon_typ', (array) ( $d['voz'] ?? array() ) ) ) ? $d : null;
}

/** Kto je pustený ku kanónu vlaku hráča $uid, alebo 0. Musí v tom vlaku naozaj sedieť. */
function mytn_kanon_strelec( $uid, $now ) {
	$s = (int) get_user_meta( $uid, 'mytn_strelec', true );
	return $s && 'h' . $uid === ( mytn_vezie_vsetci( $now )[ $s ]['k'] ?? '' ) ? $s : 0;
}

/** Majiteľ vlaku, z ktorého hráč strieľa: on sám, alebo ten, kto ho pustil ku kanónu. 0 = pri kanóne nesedí. */
function mytn_kanon_ci( $uid, $now ) {
	$k = mytn_vezie_vsetci( $now )[ $uid ]['k'] ?? '';
	if ( '' !== $k ) {
		$m = 'h' === $k[0] ? (int) substr( $k, 1 ) : 0;
		return $m && mytn_kanon_strelec( $m, $now ) === $uid ? $m : 0;
	}
	return $uid;
}

/** Výstrel: odpočíta náboj majiteľovi vlaku a zapíše strelu. */
function mytn_kanon_vystrel( $uid, $in, $now ) {
	$m = mytn_kanon_ci( $uid, $now );
	if ( ! $m ) {
		return mytn_kanon_chyba( 'Ku kanónu ťa musí pustiť ten, kto vlak vedie.' );
	}
	return mytn_kanon_zamok( $m, function () use ( $uid, $m, $in, $now ) {
		$N = mytn_kanon_nast();
		if ( ! $N['zap'] ) {
			return mytn_kanon_chyba( 'Streľba je teraz vypnutá.' );
		}
		if ( $m === $uid && mytn_kanon_strelec( $m, $now ) ) {
			return mytn_kanon_chyba( 'Pri kanóne sedí tvoj strelec.' );
		}
		$d = mytn_kanon_vlak( $m, $now );
		if ( ! $d && ( $m !== $uid || ! mytn_kanon_ma( $uid ) ) ) {
			return mytn_kanon_chyba( 'Pancierový vlak tu nejde.' );
		}
		$v = json_decode( (string) get_user_meta( $m, 'mytn_vystrel', true ), true );
		if ( $v && $now - $v['cas'] < $N['pauza'] * 1000 - 500 ) { // pol sekundy na rozdiely spojenia
			return mytn_kanon_chyba( 'Kanón sa ešte nabíja.' );
		}
		$n = mytn_kanon_naboje( $m );
		if ( $n < 1 ) {
			return mytn_kanon_chyba( 'Nemáš náboje. Kúpiš ich v depe.' );
		}
		update_user_meta( $m, 'mytn_naboje', $n - 1 );
		$c = function ( $x, $h ) {
			return round( max( -$h, min( $h, is_numeric( $x ) ? (float) $x : 0 ) ), 3 );
		};
		update_user_meta( $m, 'mytn_vystrel', wp_json_encode( array( 'cas' => $now, 'kto' => $uid, 'd' => mytn_cele( $in['d'] ?? 1, 1, 60, 1 ), 'a' => $c( $in['a'] ?? 0, 3.2 ), 'z' => $c( $in['z'] ?? 0, 1 ) ) ) );
		if ( $d ) { // bez miesta na trati sa zásah iného vlaku uznať nedá
			$s   = array_filter( (array) json_decode( (string) get_user_meta( $uid, 'mytn_strela', true ), true ), fn( $q ) => $q[0] > $now - MYTN_KANON_LET );
			$s[] = array( $now, (float) $d['x'], (float) $d['y'] );
			update_user_meta( $uid, 'mytn_strela', wp_json_encode( array_slice( array_values( $s ), -4 ) ) );
		}
		return array( 'ok' => 1, 'naboje' => $n - 1 );
	} );
}

/** Zásah vlaku: každý výstrel platí raz. Vráti miesto pancierového vlaku, alebo chybu. */
function mytn_kanon_zasah( $uid, $now ) {
	return mytn_kanon_zamok( $uid, function () use ( $uid, $now ) {
		$s = array_values( array_filter( (array) json_decode( (string) get_user_meta( $uid, 'mytn_strela', true ), true ), fn( $q ) => $q[0] > $now - MYTN_KANON_LET ) );
		if ( ! $s ) {
			return mytn_kanon_chyba( 'Bez výstrelu niet zásahu.' );
		}
		$q = array_shift( $s );
		update_user_meta( $uid, 'mytn_strela', wp_json_encode( $s ) );
		return array( 'x' => $q[1], 'y' => $q[2] );
	} );
}

/** Pre zosúladenie: posledný výstrel vlaku, aby ho videli a počuli ostatní; null = nedávno nestrieľal. */
function mytn_kanon_von( $id, $now ) {
	$v = json_decode( (string) get_user_meta( $id, 'mytn_vystrel', true ), true );
	return $v && $v['cas'] > $now - 12000 ? array( 't' => $v['cas'], 'vek' => round( ( $now - $v['cas'] ) / 1000, 2 ), 'kto' => (int) $v['kto'], 'd' => $v['d'], 'a' => $v['a'], 'z' => $v['z'] ) : null;
}

/** Akcie vystrel, naboje (stav), kanonziadam (chcem ku kanónu), kanonpusti (majiteľ pustí alebo odvolá strelca). */
function mytn_kanon_rest( $uid, $in, $now ) {
	$a = $in['akcia'];
	if ( 'vystrel' === $a ) {
		return mytn_kanon_vystrel( $uid, $in, $now );
	}
	if ( 'naboje' === $a ) {
		$m = mytn_kanon_ci( $uid, $now );
		return array( 'naboje' => $m ? mytn_kanon_naboje( $m ) : 0, 'smie' => $m ? 1 : 0, 'strelec' => $m === $uid ? mytn_kanon_strelec( $uid, $now ) : 0 ) + mytn_kanon_nast();
	}
	if ( 'kanonziadam' === $a ) {
		$k = mytn_vezie_vsetci( $now )[ $uid ]['k'] ?? '';
		$m = 'h' === ( $k[0] ?? '' ) ? (int) substr( $k, 1 ) : 0;
		if ( ! $m || ! mytn_kanon_vlak( $m, $now ) ) {
			return mytn_kanon_chyba( 'Najprv nastúp do pancierového vlaku iného hráča.' );
		}
		if ( mytn_kanon_strelec( $m, $now ) === $uid ) {
			return array( 'smie' => 1 );
		}
		$z = (int) get_user_meta( $uid, 'mytn_kanon_ziadal', true );
		if ( $z > $now - 20000 ) {
			return mytn_kanon_chyba( 'Už si požiadal, počkaj na odpoveď.' );
		}
		update_user_meta( $uid, 'mytn_kanon_ziadal', $now );
		mytn_spol_sprava( $uid, $m, 'kanonziadam', '', -1, $now );
		return array( 'smie' => 0 );
	}
	$s = (int) ( $in['komu'] ?? 0 );
	$b = (int) get_user_meta( $uid, 'mytn_strelec', true );
	if ( empty( $in['on'] ) ) {
		delete_user_meta( $uid, 'mytn_strelec' );
		$s = $b ? $b : $s;
		if ( $s && $s !== $uid ) {
			mytn_spol_sprava( $uid, $s, 'kanonnie', '', -1, $now );
		}
		return array( 'strelec' => 0 );
	}
	if ( 'h' . $uid !== ( mytn_vezie_vsetci( $now )[ $s ]['k'] ?? '' ) ) {
		return mytn_kanon_chyba( 'Hráč už v tvojom vlaku nie je.' );
	}
	if ( $b && $b !== $s ) {
		mytn_spol_sprava( $uid, $b, 'kanonnie', '', -1, $now );
	}
	update_user_meta( $uid, 'mytn_strelec', $s );
	mytn_spol_sprava( $uid, $s, 'kanonano', '', -1, $now );
	return array( 'strelec' => $s );
}
