<?php
/**
 * My Planes, Hangár: kúpa, predaj, úpravy a výber závesných rogál. Údaje a názvy pre hru sú v src/planes/rogala.js, ceny musia byť na oboch miestach rovnaké (tools/skusky/hangar.php).
 * Rogalá hráča sú v jeho údajoch WordPressu pod kľúčom mytn_hangar, vlastnú tabuľku nemajú. Peniaze sú spoločné s My Trains.
 */
defined( 'ABSPATH' ) || exit;

const MYTN_HG_ROGALA = array( 'alpha' => array( 'Alpha 210', 5000 ), 'target' => array( 'Target 16', 6500 ), 'discus' => array( 'Discus 14', 11000 ), 'litesport' => array( 'Litesport 4', 15000 ), 'litespeed' => array( 'Litespeed RX 4', 22000 ) );
/** pôvodné farby plôch, aby sa za ne pri návrate neplatilo inak ako v hre */
const MYTN_HG_FARBY = array(
	'alpha'     => array( 'nab' => '#d8362a', 'str' => '#f3f2ea', 'kon' => '#f2b21c', 'spo' => '#f3f2ea', 'prk' => '#1f5fa8', 'pos' => '#1f5fa8', 'pri' => '#f0f0ea' ),
	'target'    => array( 'nab' => '#1f5fa8', 'str' => '#f4f4ef', 'kon' => '#35a7d8', 'spo' => '#eef1f2', 'prk' => '#f2b21c', 'pos' => '#23262b', 'pri' => '#f2b21c' ),
	'discus'    => array( 'nab' => '#e0661a', 'str' => '#f6f5f0', 'kon' => '#3a3f46', 'spo' => '#e9eaea', 'prk' => '#e0661a', 'pos' => '#3a3f46', 'pri' => '#e0661a' ),
	'litesport' => array( 'nab' => '#1d7f5c', 'str' => '#f4f4ee', 'kon' => '#b8d433', 'spo' => '#f0f1ea', 'prk' => '#12352b', 'pos' => '#12352b', 'pri' => '#b8d433' ),
	'litespeed' => array( 'nab' => '#23262b', 'str' => '#e9ebec', 'kon' => '#c3202f', 'spo' => '#23262b', 'prk' => '#c3202f', 'pos' => '#23262b', 'pri' => '#c3202f' ),
);
const MYTN_HG_KRESBY = array( 'klin', 'pruhy', 'luce', 'perie', 'plamen', 'sach', 'trikolora' );
const MYTN_HG_VYL    = array( 'pos' => 1800, 'hra' => 900, 'lan' => 500, 'pla' => 2600, 'kar' => 3200, 'kol' => 250 );
const MYTN_HG_CENY   = array( 'plocha' => 150, 'kresba' => 600, 'napis' => 200 );
const MYTN_HG_MAX    = 20; // rogál na hráča
const MYTN_HG_VYKUP  = 0.7;

function mytn_hangar_data( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_hangar', true ), true );
	$d = is_array( $d ) ? $d : array();
	return array( 'n' => (int) ( $d['n'] ?? 0 ), 'vyb' => (string) ( $d['vyb'] ?? 'klub' ), 'r' => is_array( $d['r'] ?? null ) ? $d['r'] : array() );
}

/** Uloží hangár. False = databáza zápis neprijala a nič sa nezmenilo. */
function mytn_hangar_uloz( $uid, $D ) {
	$t = (string) wp_json_encode( $D, JSON_UNESCAPED_UNICODE );
	return false !== update_user_meta( $uid, 'mytn_hangar', wp_slash( $t ) ) || get_user_meta( $uid, 'mytn_hangar', true ) === $t;
}

/** Hangár pre hru. */
function mytn_hangar_stav( $uid ) {
	$D = mytn_hangar_data( $uid );
	$L = array();
	foreach ( $D['r'] as $k => $r ) {
		if ( isset( MYTN_HG_ROGALA[ $r['id'] ?? '' ] ) ) {
			$L[] = array( 'kod' => (string) $k, 'id' => $r['id'], 'cena' => (int) $r['cena'], 'd' => (object) ( $r['d'] ?? array() ) );
		}
	}
	return array( 'moje' => $L, 'vyb' => 'motor' === $D['vyb'] || isset( $D['r'][ $D['vyb'] ] ) ? $D['vyb'] : 'klub', 'vykup' => MYTN_HG_VYKUP );
}

/** Doplní hangár do údajov hráča pre hru. */
function mytn_hangar_cfg( $hrac ) {
	return is_array( $hrac ) && get_current_user_id() ? $hrac + array( 'hangar' => mytn_hangar_stav( get_current_user_id() ), 'hangarUrl' => wp_make_link_relative( rest_url( 'my-trains/v1/hangar' ) ) ) : $hrac;
}

/** Úpravy rogala: len známe plochy, vzory a vylepšenia, text bez značiek. */
function mytn_hangar_clean( $in, $id ) {
	$in = is_array( $in ) ? $in : array();
	$o  = array();
	foreach ( MYTN_HG_FARBY[ $id ] as $k => $v ) {
		$f = $in['f'][ $k ] ?? '';
		if ( mytn_farba_ok( $f ) && strtolower( $f ) !== $v ) {
			$o['f'][ $k ] = strtolower( $f );
		}
	}
	if ( in_array( $in['k'] ?? '', MYTN_HG_KRESBY, true ) ) {
		$o['k'] = $in['k'];
	}
	foreach ( array( 't' => 14, 'm' => 24 ) as $k => $n ) {
		$t = trim( mytn_text_von( $in[ $k ] ?? '', $n ) );
		if ( '' !== $t ) {
			$o[ $k ] = $t;
		}
	}
	$x = array_values( array_intersect( array_keys( MYTN_HG_VYL ), is_array( $in['x'] ?? null ) ? array_filter( $in['x'], 'is_string' ) : array() ) );
	return $x ? $o + array( 'x' => $x ) : $o;
}

/** Cena zmien, rovnako ju ráta cenaUprav() v src/planes/rogala.js. */
function mytn_hangar_cena( $stare, $nove ) {
	$e = 0;
	$a = $stare['f'] ?? array();
	$b = $nove['f'] ?? array();
	foreach ( array_keys( $a + $b ) as $k ) {
		$e += ( $a[ $k ] ?? '' ) !== ( $b[ $k ] ?? '' ) ? MYTN_HG_CENY['plocha'] : 0;
	}
	foreach ( array( 'k' => 'kresba', 't' => 'napis' ) as $k => $druh ) {
		$e += isset( $nove[ $k ] ) && $nove[ $k ] !== ( $stare[ $k ] ?? '' ) ? MYTN_HG_CENY[ $druh ] : 0;
	}
	foreach ( array_diff( $nove['x'] ?? array(), $stare['x'] ?? array() ) as $k ) {
		$e += MYTN_HG_VYL[ $k ];
	}
	return $e;
}

function mytn_hangar_rest( WP_REST_Request $q ) {
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$D   = mytn_hangar_data( $uid );
	$zle = fn( $t, $s = 400 ) => new WP_Error( 'hangar', $t, array( 'status' => $s ) );
	$ok  = fn( $co = array() ) => $co + array( 'hangar' => mytn_hangar_stav( $uid ), 'profil' => mytn_profil( $uid ) );
	$kod = is_string( $in['kod'] ?? null ) ? $in['kod'] : '';

	if ( 'stav' === $a ) {
		return $ok();
	}
	if ( 'kup' === $a ) {
		$id = is_string( $in['id'] ?? null ) ? $in['id'] : '';
		$r  = MYTN_HG_ROGALA[ $id ] ?? null;
		if ( ! $r ) {
			return $zle( 'Toto rogalo nie je v ponuke.' );
		}
		if ( count( $D['r'] ) >= MYTN_HG_MAX ) {
			return $zle( 'Hangár je plný, zmestí sa doň ' . MYTN_HG_MAX . ' rogál.', 409 );
		}
		if ( (int) ( $in['cena'] ?? -1 ) !== $r[1] ) {
			return $zle( 'Cena sa medzitým zmenila, obnov stránku.', 409 );
		}
		if ( ! mytn_zaplat( $uid, $r[1], 'vozidlo', 'Rogalo ' . $r[0] ) ) {
			return $zle( 'Na účte nemáš dosť peňazí.', 409 );
		}
		$kod            = 'r' . ( ++$D['n'] );
		$D['r'][ $kod ] = array( 'id' => $id, 'cena' => $r[1], 'cas' => time(), 'd' => array() );
		$D['vyb']       = $kod; // nové rogalo je hneď vybrané na lietanie
		if ( ! mytn_hangar_uloz( $uid, $D ) ) {
			mytn_na_ucet( $uid, $r[1], 'vozidlo', 'Vrátené, rogalo sa neuložilo' );
			return $zle( 'Rogalo sa nepodarilo uložiť, peniaze sú späť na účte. Skús to znova.', 500 );
		}
		return $ok( array( 'kod' => $kod ) );
	}
	if ( 'vyber' === $a ) {
		if ( ! in_array( $kod, array( 'klub', 'motor' ), true ) && ! isset( $D['r'][ $kod ] ) ) {
			return $zle( 'Toto rogalo nemáš v hangári.', 404 );
		}
		$D['vyb'] = $kod;
		return mytn_hangar_uloz( $uid, $D ) ? $ok() : $zle( 'Výber sa neuložil, skús to znova.', 500 );
	}
	$r = $D['r'][ $kod ] ?? null;
	if ( in_array( $a, array( 'predaj', 'uprav' ), true ) && ( ! $r || ! isset( MYTN_HG_ROGALA[ $r['id'] ] ) ) ) {
		return $zle( 'Toto rogalo nemáš v hangári.', 404 );
	}
	if ( 'predaj' === $a ) {
		unset( $D['r'][ $kod ] );
		$D['vyb'] = $D['vyb'] === $kod ? 'klub' : $D['vyb'];
		if ( ! mytn_hangar_uloz( $uid, $D ) ) {
			return $zle( 'Predaj sa neuložil, skús to znova.', 500 );
		}
		$eur = (int) round( $r['cena'] * MYTN_HG_VYKUP );
		mytn_na_ucet( $uid, $eur, 'predaj', 'Rogalo ' . MYTN_HG_ROGALA[ $r['id'] ][0] );
		return $ok( array( 'eur' => $eur ) );
	}
	if ( 'uprav' === $a ) {
		$d = is_array( $in['d'] ?? null ) ? $in['d'] : array();
		foreach ( array( 't', 'm' ) as $k ) {
			if ( is_string( $d[ $k ] ?? null ) && ! mytn_text_slusny( $d[ $k ] ) ) {
				return $zle( 'Tento nápis na rogalo nepatrí, zvoľ iný.' );
			}
		}
		$stare  = is_array( $r['d'] ?? null ) ? $r['d'] : array();
		$d['x'] = array_merge( is_array( $d['x'] ?? null ) ? $d['x'] : array(), $stare['x'] ?? array() ); // raz kúpené ostáva
		$nove   = mytn_hangar_clean( $d, $r['id'] );
		$eur    = mytn_hangar_cena( $stare, $nove );
		if ( (int) ( $in['cena'] ?? -1 ) !== $eur ) {
			return $zle( 'Úprava stojí ' . number_format( $eur, 0, ',', ' ' ) . ' €. Skontroluj ju a potvrď znova.', 409 );
		}
		if ( ! mytn_zaplat( $uid, $eur, 'uprava', 'Rogalo ' . MYTN_HG_ROGALA[ $r['id'] ][0] ) ) {
			return $zle( 'Na účte nemáš dosť peňazí.', 409 );
		}
		$D['r'][ $kod ]['d'] = $nove;
		if ( ! mytn_hangar_uloz( $uid, $D ) ) {
			mytn_na_ucet( $uid, $eur, 'uprava', 'Vrátené, úprava sa neuložila' );
			return $zle( 'Úprava sa neuložila, peniaze sú späť na účte. Skús to znova.', 500 );
		}
		return $ok( array( 'eur' => $eur ) );
	}
	return $zle( 'Neznáma akcia.' );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/hangar', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_hangar_rest' ), // kúpy a predaje jedného hráča idú po jednej
	) );
} );
