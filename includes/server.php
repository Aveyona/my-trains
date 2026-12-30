<?php
/**
 * My Trains: spojenie so serverom premávky (server/premavka). Web mu posiela podpísaný stav trate, server z neho počíta vlaky a drží históriu.
 * Adresa a kľúč sú mimo repozitára v súbore wp-content/my-trains-server.php: <?php return array( 'url' => 'https://…/vlaky', 'kluc' => '…' );
 * Bez súboru alebo pri výpadku počíta premávku každá hra sama ako doteraz.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VLASTNE     = 9000; // poradie v dni, od ktorého sú vlaky mimo grafikonu (src/riad-trasa.js)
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

/** Vlaky mimo grafikonu, ktoré pustili výpravcovia: číslo => array( 'c' => 'Os 90001', 't' => typ, 'k' => kedy, 'z' => array( array( stanica, príchod, odchod ) ), 'x' => už nejazdí ). */
function mytn_vlastne() {
	$o = get_option( 'mytn_vlastne' );
	return is_array( $o ) ? $o : array();
}

/** Zoznam zo servera premávky; vlak, ktorý v ňom už nie je, ostane ešte 6 hodín kvôli rozbehnutej jazde hráča. */
function mytn_vlastne_uloz( $v, $now ) {
	$s = mytn_vlastne();
	$n = array();
	foreach ( array_slice( $v, 0, 60 ) as $q ) {
		if ( ! is_array( $q ) || ! is_array( $q[4] ?? null ) || count( $q[4] ) < 2 || (int) $q[0] % 10000 < MYTN_VLASTNE ) {
			continue;
		}
		$n[ (int) $q[0] ] = array( 'c' => sanitize_text_field( (string) $q[1] ), 't' => preg_replace( '/[^A-Za-z]/', '', (string) $q[2] ), 'k' => (int) $q[3], 'z' => array_map( function ( $z ) {
			return array( (int) $z[0], (int) $z[1], (int) $z[2] );
		}, array_slice( $q[4], 0, 121 ) ) );
	}
	foreach ( $s as $id => $q ) {
		if ( ! isset( $n[ $id ] ) && $q['z'][ count( $q['z'] ) - 1 ][1] > $now - 21600000 ) {
			$n[ $id ] = array( 'x' => 1 ) + $q;
		}
	}
	ksort( $s );
	ksort( $n );
	if ( $n != $s ) { // phpcs:ignore Universal.Operators.StrictComparisons
		update_option( 'mytn_vlastne', $n, false );
	}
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
	$spr = get_option( 'mytn_gvd_len_spravca' ) ? array_values( array_filter( $dis, 'mytn_smie_gvd' ) ) : null;
	return array( 'mena' => $men, 'gvdspr' => $spr, 'stiah' => array_column( mytn_stiahnute( $now ), 0 ), 'hash' => mytn_server_hash(), 'dis' => $dis ? $dis[0] : 0, 'disi' => $dis, 'hav' => $hav, 'vozne' => $voz, 'odt' => mytn_nejazdia( $now ), 'zas' => mytn_zasahy_od( 0, $now ), 'hraci' => $h, 'pocet' => $n );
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
		} elseif ( ! empty( $r['data'] ) && ! get_transient( 'mytn_server_data' ) ) { // server nemá tento cestovný poriadok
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
