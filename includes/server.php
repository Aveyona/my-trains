<?php
/**
 * My Trains: spojenie so serverom premávky (server/premavka). Web mu posiela podpísaný stav trate, server z neho počíta vlaky a drží históriu.
 * Adresa a kľúč sú mimo repozitára v súbore wp-content/my-trains-server.php: <?php return array( 'url' => 'https://…/vlaky', 'kluc' => '…' );
 * Bez súboru alebo pri výpadku počíta premávku každá hra sama ako doteraz.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_SERVER_KROK = 3000; // ms medzi dvoma odoslaniami stavu

function mytn_server() {
	static $c = null;
	if ( null === $c ) {
		$f = WP_CONTENT_DIR . '/my-trains-server.php';
		$c = is_file( $f ) ? include $f : array();
		$c = is_array( $c ) && ! empty( $c['url'] ) && strlen( $c['kluc'] ?? '' ) > 30 ? $c : array();
	}
	return $c;
}

/** Odtlačok cestovného poriadku: server a hra musia počítať z rovnakých údajov. */
function mytn_server_hash() {
	$a = MYTN_DIR . 'assets/grafikon.json';
	$b = MYTN_DIR . 'assets/trate.json';
	$z = MYTN_DIR . 'assets/zastavenia.json'; // kde vlaky v staniciach stoja, nemusí byť
	if ( ! is_file( $a ) || ! is_file( $b ) ) {
		return '';
	}
	$k = filemtime( $a ) . '-' . filesize( $a ) . '-' . filemtime( $b ) . '-' . filesize( $b ) . ( is_file( $z ) ? '-' . filemtime( $z ) . '-' . filesize( $z ) : '' );
	$o = get_option( 'mytn_server_hash' );
	if ( ! is_array( $o ) || $o[0] !== $k ) {
		$o = array( $k, substr( md5( md5_file( $a ) . md5_file( $b ) . ( is_file( $z ) ? md5_file( $z ) : '' ) ), 0, 16 ) );
		update_option( 'mytn_server_hash', $o, true );
	}
	return $o[1];
}

const MYTN_SERVER_CAKAJ = 1800; // po toľkých sekundách sa nové údaje pošlú aj bez zmeny verzie, aby sa nezabudli

/**
 * Odtlačok údajov, ktoré patria k zverejnenej verzii hry. Pri nahrávaní vydania sa súbory menia po jednom a číslo verzie posledné:
 * dovtedy sa serveru hlási doterajší odtlačok, inak by si vzal neúplné údaje a reštartoval sa viackrát.
 * Voľba: array( verzia, odtlačok, kedy prijatý, čakajúci odtlačok, odkedy čaká ).
 */
function mytn_server_vydane() {
	$h = mytn_server_hash();
	$o = get_option( 'mytn_server_vydane' );
	$t = time();
	if ( is_array( $o ) && 5 === count( $o ) ) {
		$v = version_compare( MYTN_VERSION, $o[0] );
		if ( 0 === $v && $h === $o[1] && '' === $o[3] ) {
			return $h;
		}
		if ( $v < 0 && $t - $o[2] < 120 ) { // požiadavka, ktorá sa začala ešte pred vydaním; návrat k staršej verzii platí po dvoch minútach
			return $o[1];
		}
		if ( 0 === $v && $h !== $o[1] && ( $h !== $o[3] || $t - $o[4] < MYTN_SERVER_CAKAJ ) ) {
			if ( $h !== $o[3] ) {
				update_option( 'mytn_server_vydane', array( $o[0], $o[1], $o[2], $h, $t ), true );
			}
			return $o[1];
		}
	}
	update_option( 'mytn_server_vydane', array( MYTN_VERSION, $h, $t, '', 0 ), true );
	return $h;
}

/** Nastavenie pre hru: verejná adresa a odtlačok, nikdy nie kľúč. */
function mytn_server_cfg() {
	$c = mytn_server();
	return $c ? array( 'ws' => preg_replace( '/^http/', 'ws', $c['url'] ) . '/ws', 'hash' => mytn_server_hash() ) : null;
}

/** Lístok na živé polohy: číslo hráča a platnosť podpísané kľúčom, platí 15 minút. */
function mytn_server_listok( $uid ) {
	$c = mytn_server();
	if ( ! $c ) {
		return null;
	}
	$t = (int) $uid . '.' . ( time() + 900 );
	return $t . '.' . hash_hmac( 'sha256', 'hrac.' . $t, $c['kluc'] );
}

function mytn_server_posli( $cesta, $telo, $cas = 4 ) {
	$c = mytn_server();
	$t = time();
	$r = wp_remote_post( $c['url'] . $cesta, array( 'timeout' => $cas, 'body' => $telo, 'headers' => array( 'Content-Type' => 'application/octet-stream', 'X-Premavka-Cas' => (string) $t, 'X-Premavka-Podpis' => hash_hmac( 'sha256', $t . '.' . $telo, $c['kluc'] ) ) ) );
	return is_wp_error( $r ) || 200 !== (int) wp_remote_retrieve_response_code( $r ) ? null : json_decode( wp_remote_retrieve_body( $r ), true );
}

/** Celý stav trate; hráči len ako čísla vlakov z grafikonu a ich poloha, bez mien. */
function mytn_server_stav( $now ) {
	global $wpdb;
	$h = array();
	$n = 0;
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE cas > %d", $now - MYTN_ZIVY * 1000 ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( $r, true );
		++$n;
		if ( $d && ! empty( $d['gvd'] ) ) {
			$h[] = array( (int) $d['gvd'], (int) $d['gi'], (int) $d['vs'], (float) $d['x'], (float) $d['y'] );
		}
	}
	$hav = array_map( function ( $q ) {
		$q['hraci'] = array_map( function ( $u ) {
			return array( 'cislo' => $u['cislo'] ?? '' );
		}, $q['hraci'] ?? array() );
		return array_intersect_key( $q, array_flip( array( 'id', 'cas', 'koniec', 'prace', 'x', 'y', 'useky', 'vlaky', 'zrusene', 'tp', 'hraci' ) ) ) + ( isset( $q['ai']['cislo'] ) ? array( 'ai' => array( 'cislo' => $q['ai']['cislo'] ) ) : array() );
	}, mytn_havarie_teraz( $now ) );
	$voz = array_map( function ( $q ) {
		return array( 'id' => $q['id'], 'x' => $q['x'], 'y' => $q['y'], 'voz' => $q['voz'] );
	}, mytn_vozne_teraz( $now ) );
	$dis = array_column( mytn_vypravcovia(), 'id' );
	$men = array_map( function ( $i ) {
		return array( $i, mytn_meno( $i ) );
	}, $dis );
	$spr = mytn_gvd_len_spravca() ? array_values( array_filter( $dis, 'mytn_smie_gvd' ) ) : null;
	return array( 'mena' => $men, 'gvdspr' => $spr, 'stiah' => array_column( mytn_stiahnute( $now ), 0 ), 'hash' => mytn_server_vydane(), 'dis' => $dis ? $dis[0] : 0, 'disi' => $dis, 'hav' => $hav, 'vozne' => $voz, 'odt' => mytn_nejazdia( $now ), 'zas' => mytn_zasahy_od( 0, $now ), 'hraci' => $h, 'pocet' => $n );
}

/** Po odoslaní odpovede hráčovi pošle stav serveru, najviac raz za 3 sekundy pre celý web. */
function mytn_server_ohlas( $hned = false ) {
	static $raz = false;
	if ( $raz || ! mytn_server() ) {
		return;
	}
	$raz = true;
	add_action( 'shutdown', function () use ( $hned ) {
		global $wpdb;
		$now = (int) round( microtime( true ) * 1000 );
		add_option( 'mytn_server_cas', '0', '', false );
		if ( 1 !== $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->options} SET option_value = %s WHERE option_name = 'mytn_server_cas' AND CAST( option_value AS UNSIGNED ) < %d", (string) $now, $now - ( $hned ? 300 : MYTN_SERVER_KROK ) ) ) ) { // phpcs:ignore WordPress.DB
			return;
		}
		if ( function_exists( 'fastcgi_finish_request' ) ) {
			fastcgi_finish_request();
		} elseif ( function_exists( 'litespeed_finish_request' ) ) {
			litespeed_finish_request();
		}
		$r = mytn_server_posli( '/web', wp_json_encode( mytn_server_stav( $now ) ), 3 );
		if ( isset( $r['vlastne'] ) && is_array( $r['vlastne'] ) ) {
			mytn_vlastne_uloz( $r['vlastne'], $now );
		}
		if ( null === $r ) { // server neodpovedá: pol minúty ho neskúšať, aby web nečakal
			$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->options} SET option_value = %s WHERE option_name = 'mytn_server_cas'", (string) ( $now + 30000 ) ) ); // phpcs:ignore WordPress.DB
		} elseif ( (int) get_option( 'mytn_server_viac', 0 ) !== (int) ! empty( $r['viac'] ) && empty( $r['data'] ) ) { // vie server viac výpravcov naraz (od verzie 1.10)?
			update_option( 'mytn_server_viac', (int) ! empty( $r['viac'] ), true );
		} elseif ( ! empty( $r['data'] ) && mytn_server_vydane() === mytn_server_hash() && ! get_transient( 'mytn_server_data' ) ) { // server nemá tento cestovný poriadok; počas nahrávania vydania sa neposiela
			set_transient( 'mytn_server_data', 1, 120 );
			$i = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/siet/index.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			$s = array_map( function ( $q ) {
				return array( $q[0], $q[1], $q[2] );
			}, $i['st'] ?? array() );
			$d = '{"hash":' . wp_json_encode( mytn_server_hash() ) . ',"stanice":' . wp_json_encode( $s ) . ',"grafikon":' . file_get_contents( MYTN_DIR . 'assets/grafikon.json' ) . ',"trate":' . file_get_contents( MYTN_DIR . 'assets/trate.json' ) . ( is_file( MYTN_DIR . 'assets/zastavenia.json' ) ? ',"zastavenia":' . file_get_contents( MYTN_DIR . 'assets/zastavenia.json' ) : '' ) . '}'; // phpcs:ignore WordPress.WP.AlternativeFunctions
			mytn_server_posli( '/data', gzencode( $d, 6 ), 25 );
		}
	}, 99 );
}
