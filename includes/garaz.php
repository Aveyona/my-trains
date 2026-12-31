<?php
/**
 * My Trains: garáž hráča. Kúpené rušne a vozne, ich vzhľad a vylepšenia (tabuľka mytn_garaz) a vlastné súpravy (user meta mytn_supravy_moje).
 * Ceny vozidiel sú v data/cennik.json (vzniká pri npm run build), peniaze strháva vždy server.
 * Každé vozidlo má kód: rušeň „350q1a“, vozeň „EASQ1A“ (typ, q, číslo v sústave 36). Kód ide v polohe vlaku, takže úpravy vidia všetci.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
require_once __DIR__ . '/peniaze.php'; // mytn_zaplat(); vďaka tomu hra funguje aj počas nahrávania, keď je my-trains.php ešte starší

const MYTN_GARAZ_MAX   = 150; // vozidiel na hráča
const MYTN_VRSTVY_MAX  = 12;
const MYTN_VYKUP       = 0.7;
/** Vozidlá, ktoré sa v obchode ukážu, až keď je v sieti ich stanica. V hre je to m.stanica pri modeli. */
const MYTN_VOZIDLA_TRATE = array( 'elektraren' => 'Čierny Balog', 'banik' => 'Kremnica, baňa' );
/** Vozidlá, ktoré sa nedajú kúpiť, len získať za misie (mytn_garaz_daruj). V hre je to m.odmena pri modeli, cena v cenníku slúži na opravy a vylepšenia. */
const MYTN_LEN_ODMENA = array( 'drezina', '3202', '4751', 'u37', 't47', 'KOB', 'KOZ', 'KBA', 'HTA', 'HTU', 'HDE', 'HGU', 'HTY', 'UHP', 'BLO', 'NOK', 'NOS', 'VTT', 'RKO', 'KOT', 'TRF', 'TEK', 'KPL', 'KPE', 'TEJ', 'SOH', 'VHB', 'PMO', 'NAD', 'ELV' );
/** Ceny úprav: array( rušeň, vozeň ); výkon a brzdy v percentách ceny vozidla za stupeň. */
const MYTN_CENY_UPRAV  = array(
	'plocha' => array( 120, 60 ),
	'lak'    => array( 400, 200 ),
	'vnutro' => array( 90, 90 ),
	'svetlo' => array( 150, 150 ),
	'text'   => array( 80, 80 ),
	'pruh'   => array( 60, 60 ),
	'graf'   => array( 150, 150 ),
	'znak'   => array( 200, 200 ), // značka zložená z hotových dielov
	'obr'    => array( 400, 400 ), // vlastný obrázok, includes/znacky.php
	'sprej'  => array( 120, 120 ),
	'vykon'  => array( 10, 0 ),
	'brzdy'  => array( 6, 12 ),
	'supr'   => 100,
);
/** Kresby cez celé vozidlo: array( rušeň, vozeň ). Kreslí ich src/kresby.js, kód musí byť na oboch miestach. */
const MYTN_CENY_KRESIEB = array(
	'maskac'     => array( 8000, 3000 ),
	'maskacpust' => array( 8000, 3000 ),
	'maskaczima' => array( 8000, 3000 ),
	'maskacdig'  => array( 9500, 3500 ),
	'hory'       => array( 3500, 1400 ),
	'zapad'      => array( 3500, 1400 ),
	'noc'        => array( 3500, 1400 ),
	'plamene'    => array( 3200, 1300 ),
	'vysivka'    => array( 3000, 1200 ),
	'tiger'      => array( 3000, 1200 ),
	'blesky'     => array( 2800, 1100 ),
	'vlny'       => array( 2500, 1000 ),
	'les'        => array( 2500, 1000 ),
	'luka'       => array( 2500, 1000 ),
	'mozaika'    => array( 2000, 800 ),
	'retro'      => array( 1500, 600 ),
	'zima'       => array( 3500, 1400 ),
	'jesen'      => array( 3000, 1200 ),
	'slnecnice'  => array( 3000, 1200 ),
	'kvety'      => array( 3500, 1400 ),
	'mesto'      => array( 3500, 1400 ),
	'galaxia'    => array( 4000, 1600 ),
	'mriezka'    => array( 3200, 1300 ),
	'lava'       => array( 3200, 1300 ),
	'leopard'    => array( 3000, 1200 ),
	'karbon'     => array( 2800, 1100 ),
	'listy'      => array( 3500, 1400 ),
);

/**
 * Vylepšenia len pre vlastné vozidlá: array( cena v €, percento ceny vozidla, druh ); druh r = rušeň, o = osobný vozeň, n = nákladný vozeň.
 * Raz kúpené ostáva navždy. Názvy, popisy a účinok v hre sú v src/vylepsenia.js, kód musí byť na oboch miestach. Ide len o herné eurá.
 */
const MYTN_VYLEPSENIA = array(
	'led'  => array( 2500, 0, 'r' ),
	'sklz' => array( 6000, 0, 'r' ),
	'temp' => array( 5000, 0, 'r' ),
	'podv' => array( 0, 8, 'r' ),
	'nat'  => array( 1800, 0, 'r' ),
	'celo' => array( 4500, 0, 'r' ),
	'huk'  => array( 900, 0, 'r' ),
	'kab'  => array( 2500, 0, 'r' ),
	'sir'  => array( 45000, 0, 'r' ), // prestavba elektrárne na bežné koľaje, pozri MYTN_VYL_TYP
	'poh'  => array( 3000, 0, 'o' ),
	'nos'  => array( 2500, 0, 'n' ),
);

/** Vylepšenia len pre určené typy vozidiel. */
const MYTN_VYL_TYP = array( 'sir' => array( 'elektraren' ) );

/**
 * Má hráč kúpenú prestavbu elektrárne na bežné koľaje? Nezáleží na tom, ktorý rozchod má práve prepnutý.
 * V hre je to isté maPrestavbu( garáž ) v src/moje.js.
 */
function mytn_ma_prestavbu( $uid ) {
	global $wpdb;
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_garaz WHERE user_id = %d AND rusen = 1 AND typ = 'elektraren'", (int) $uid ) ) as $d ) { // phpcs:ignore WordPress.DB
		if ( in_array( 'sir', mytn_vylepsenia( $d ), true ) ) {
			return true;
		}
	}
	return false;
}

/** Vylepšenia vozidla z jeho uložených údajov (stĺpec data). */
function mytn_vylepsenia( $data ) {
	$d = is_array( $data ) ? $data : json_decode( (string) $data, true );
	return is_array( $d['x'] ?? null ) ? $d['x'] : array();
}

/** Odmena navyše za zosilnené nákladné vozne: najviac desatina, podľa toho, koľko z vozňov vlaku je vlastných a zosilnených. */
function mytn_nosnost( $uid ) {
	global $wpdb;
	$d  = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ), true ); // phpcs:ignore WordPress.DB
	$V  = array_unique( array_filter( (array) ( $d['voz'] ?? array() ), 'is_string' ) );
	$id = array_filter( array_map( 'mytn_garaz_cislo', $V ) );
	if ( ! $id ) {
		return 0;
	}
	$n = 0;
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_garaz WHERE user_id = %d AND rusen = 0 AND id IN (" . implode( ',', $id ) . ')', $uid ) ) as $q ) { // phpcs:ignore WordPress.DB -- samé celé čísla
		$n += in_array( 'nos', mytn_vylepsenia( $q ), true ) ? 1 : 0;
	}
	return 0.1 * min( 1, $n / max( 1, count( (array) $d['voz'] ) ) );
}

/** Ceny úprav pre hru, kľúč kresba = kresby cez celé vozidlo, vyl = vylepšenia. */
function mytn_ceny_uprav() {
	return MYTN_CENY_UPRAV + array( 'kresba' => MYTN_CENY_KRESIEB, 'vyl' => MYTN_VYLEPSENIA );
}

/** Kresby, za ktoré tento hráč neplatí: správca má všetky maskáče zadarmo. */
function mytn_kresby_zadarmo( $uid ) {
	return user_can( $uid, 'manage_options' ) ? array( 'maskac', 'maskacpust', 'maskaczima', 'maskacdig' ) : array();
}

function mytn_garaz_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_garaz (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  rusen tinyint(1) unsigned NOT NULL DEFAULT 0,
  typ varchar(12) NOT NULL,
  cena int(10) unsigned NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  data longtext NOT NULL,
  op varchar(90) NOT NULL DEFAULT '',
  PRIMARY KEY  (id),
  KEY user_id (user_id)
) {$wpdb->get_charset_collate()};" );
}

function mytn_cennik() {
	static $c = null;
	if ( null === $c ) {
		$c = json_decode( (string) @file_get_contents( MYTN_DIR . 'data/cennik.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions, WordPress.PHP.NoSilencedErrors
		$c = is_array( $c ) ? $c : array( 'r' => array(), 'v' => array() );
	}
	return $c;
}

function mytn_garaz_kod( $r ) {
	$k = $r->typ . 'q' . base_convert( (string) (int) $r->id, 10, 36 );
	return $r->rusen ? $k : strtoupper( $k );
}

/** Číslo vozidla z kódu alebo 0. */
function mytn_garaz_cislo( $kod ) {
	return is_string( $kod ) && preg_match( '/^(?:gbq|[a-z0-9]+?)q([0-9a-z]{1,8})$/', strtolower( $kod ), $m ) ? (int) base_convert( $m[1], 36, 10 ) : 0;
}

function mytn_cele( $v, $lo, $hi, $zaklad = 0 ) {
	return is_numeric( $v ) ? (int) max( $lo, min( $hi, round( (float) $v ) ) ) : $zaklad;
}

/** Slová, ktoré na vlaku nesmú byť. Porovnáva sa bez diakritiky a medzier. */
function mytn_text_slusny( $t ) {
	$t = strtolower( function_exists( 'remove_accents' ) ? remove_accents( $t ) : $t );
	$t = preg_replace( '/[^a-z]/', '', strtr( $t, array( '0' => 'o', '1' => 'i', '3' => 'e', '4' => 'a', '5' => 's', '@' => 'a', '$' => 's' ) ) );
	return ! preg_match( '/(kokot|kurv|pic[aiou]|jeb[aeu]|chuj|hovn|curak|mrdk|buzerant|negr|cigan|heil|hitler|nazi|fuck|nigg|cunt|bitch)/', $t );
}

/** Krátky text, ktorý uvidia aj iní hráči: bez značiek a bez nadávok, inak prázdny. */
function mytn_text_von( $t, $n ) {
	$t = mb_substr( sanitize_text_field( is_string( $t ) ? $t : '' ), 0, $n );
	return mytn_text_slusny( $t ) ? $t : '';
}

/** Vzhľad a úpravy vozidla. Čísla sú celé, aby sa staré a nové vrstvy dali porovnať. */
function mytn_garaz_clean( $in, $rusen ) {
	$in = is_array( $in ) ? $in : array();
	$o  = array();
	$m  = trim( mb_substr( sanitize_text_field( is_string( $in['m'] ?? null ) ? $in['m'] : '' ), 0, 32 ) );
	if ( '' !== $m && mytn_text_slusny( $m ) ) {
		$o['m'] = $m;
	}
	$plochy = function ( $f ) {
		$p = array();
		foreach ( is_array( $f ) ? array_slice( $f, 0, 12, true ) : array() as $k => $v ) {
			if ( preg_match( '/^[0-9a-f]{6}$/', (string) $k ) && mytn_farba_ok( $v ) ) {
				$p[ 'f' . $k ] = strtolower( $v );
			}
		}
		return $p;
	};
	// kľúče plôch vozňa majú na začiatku f, aby z čísel nevznikol zoznam
	$bezf = function ( $f ) {
		$p = array();
		foreach ( is_array( $f ) ? $f : array() as $k => $v ) {
			$p[ preg_replace( '/^f(?=[0-9a-f]{6}$)/', '', (string) $k ) ] = $v;
		}
		return $p;
	};
	$f = $rusen ? mytn_farby_clean( $in['f'] ?? null ) : $plochy( $bezf( $in['f'] ?? null ) );
	if ( $f ) {
		$o['f'] = $f;
	}
	if ( ! $rusen ) {
		$i = $plochy( $bezf( $in['i'] ?? null ) );
		if ( $i ) {
			$o['i'] = $i;
		}
		if ( mytn_farba_ok( $in['s'] ?? null ) ) {
			$o['s'] = strtolower( $in['s'] );
		}
	}
	$l = mytn_cele( $in['l'] ?? 0, 0, 3 );
	if ( $l ) {
		$o['l'] = $l;
	}
	if ( is_string( $in['k'] ?? null ) && isset( MYTN_CENY_KRESIEB[ $in['k'] ] ) ) {
		$o['k'] = $in['k'];
	}
	foreach ( $rusen ? array( 'vy', 'br' ) : array( 'br' ) as $k ) {
		$n = mytn_cele( $in[ $k ] ?? 0, 0, 3 );
		if ( $n ) {
			$o[ $k ] = $n;
		}
	}
	$x = array(); // poradie podľa cenníka, aby sa zoznam dal porovnať
	foreach ( MYTN_VYLEPSENIA as $k => $q ) {
		if ( ( 'r' === $q[2] ) === (bool) $rusen && in_array( $k, is_array( $in['x'] ?? null ) ? $in['x'] : array(), true ) ) {
			$x[] = $k;
		}
	}
	if ( $x ) {
		$o['x'] = $x;
	}
	if ( in_array( 'sir', $x, true ) && ! empty( $in['uz'] ) ) { // prestavaná elektráreň prepnutá späť na úzke koľaje, prepínanie je zadarmo
		$o['uz'] = 1;
	}
	foreach ( is_array( $in['v'] ?? null ) ? array_slice( $in['v'], 0, MYTN_VRSTVY_MAX ) : array() as $q ) {
		$t = is_array( $q ) ? ( $q['t'] ?? '' ) : '';
		if ( ! in_array( $t, array( 'text', 'graf', 'pruh', 'sprej', 'znak', 'obr' ), true ) ) {
			continue;
		}
		$n = array( 't' => $t, 'x' => mytn_cele( $q['x'] ?? 500, 0, 1000, 500 ), 'y' => mytn_cele( $q['y'] ?? 500, 0, 1000, 500 ), 'h' => mytn_cele( $q['h'] ?? 300, 30, 1200, 300 ), 'r' => mytn_cele( $q['r'] ?? 0, -90, 90 ), 'c' => mytn_farba_ok( $q['c'] ?? null ) ? strtolower( $q['c'] ) : '#ffffff', 'd' => mytn_farba_ok( $q['d'] ?? null ) ? strtolower( $q['d'] ) : '#e0a315', 'k' => mytn_cele( $q['k'] ?? 0, 0, 20 ), 's' => mytn_cele( $q['s'] ?? 0, 0, 2 ) );
		if ( 'text' === $t ) {
			$x = trim( mb_substr( sanitize_text_field( is_string( $q['w'] ?? null ) ? $q['w'] : '' ), 0, 28 ) );
			if ( '' === $x || ! mytn_text_slusny( $x ) ) {
				continue;
			}
			$n['w'] = $x;
		}
		if ( 'znak' === $t ) { // k = tvar, m = znak v strede, e = farba znaku a písma
			$n['w'] = trim( mytn_text_von( $q['w'] ?? '', 8 ) );
			$n['m'] = mytn_cele( $q['m'] ?? 0, 0, 30 );
			$n['e'] = mytn_farba_ok( $q['e'] ?? null ) ? strtolower( $q['e'] ) : '#ffffff';
		}
		if ( 'obr' === $t ) { // k = číslo nahranej značky
			$n['k'] = mytn_cele( $q['k'] ?? 0, 0, 2000000000 );
			if ( ! $n['k'] ) {
				continue;
			}
		}
		if ( 'sprej' === $t ) {
			$b    = array();
			$spolu = 0;
			foreach ( is_array( $q['b'] ?? null ) ? array_slice( $q['b'], 0, 60 ) : array() as $c ) {
				$p = array();
				foreach ( is_array( $c['p'] ?? null ) ? array_slice( $c['p'], 0, 400 ) : array() as $j => $h ) {
					$p[] = mytn_cele( $h, 0, $j % 2 ? 1000 : 4000 );
				}
				if ( count( $p ) % 2 ) {
					array_pop( $p );
				}
				$spolu += count( $p );
				if ( count( $p ) >= 2 && $spolu <= 4000 ) {
					$b[] = array( 'c' => mytn_farba_ok( $c['c'] ?? null ) ? strtolower( $c['c'] ) : '#ffffff', 'w' => mytn_cele( $c['w'] ?? 40, 8, 200, 40 ), 's' => 2 === (int) ( $c['s'] ?? 1 ) ? 2 : 1, 'p' => $p );
				}
			}
			if ( ! $b ) {
				continue;
			}
			$n['b'] = $b;
		}
		$o['v'][] = $n;
	}
	return $o;
}

/** Cena rozdielu medzi starým a novým vzhľadom, $zadarmo = kresby bez poplatku. Rovnaký výpočet je v src/moje.js. */
function mytn_garaz_cena( $stare, $nove, $rusen, $zaklad, $zadarmo = array() ) {
	$i = $rusen ? 0 : 1;
	$C = MYTN_CENY_UPRAV;
	$e = 0;
	foreach ( array( 'f' => 'plocha', 'i' => 'vnutro' ) as $k => $druh ) {
		$a = $stare[ $k ] ?? array();
		$b = $nove[ $k ] ?? array();
		foreach ( array_unique( array_merge( array_keys( $a ), array_keys( $b ) ) ) as $q ) {
			if ( ( $a[ $q ] ?? '' ) !== ( $b[ $q ] ?? '' ) ) {
				$e += $C[ $druh ][ $i ];
			}
		}
	}
	if ( ( $stare['l'] ?? 0 ) !== ( $nove['l'] ?? 0 ) ) {
		$e += $C['lak'][ $i ];
	}
	if ( ( $stare['s'] ?? '' ) !== ( $nove['s'] ?? '' ) ) {
		$e += $C['svetlo'][ $i ];
	}
	$k = $nove['k'] ?? '';
	if ( '' !== $k && ( $stare['k'] ?? '' ) !== $k && ! in_array( $k, $zadarmo, true ) ) {
		$e += MYTN_CENY_KRESIEB[ $k ][ $i ];
	}
	foreach ( array( 'vy' => 'vykon', 'br' => 'brzdy' ) as $k => $druh ) {
		$e += max( 0, ( $nove[ $k ] ?? 0 ) - ( $stare[ $k ] ?? 0 ) ) * (int) round( $zaklad * $C[ $druh ][ $i ] / 100 );
	}
	foreach ( array_diff( $nove['x'] ?? array(), $stare['x'] ?? array() ) as $k ) {
		$e += MYTN_VYLEPSENIA[ $k ][0] + (int) round( $zaklad * MYTN_VYLEPSENIA[ $k ][1] / 100 );
	}
	$mam = array_map( 'wp_json_encode', $stare['v'] ?? array() );
	foreach ( $nove['v'] ?? array() as $v ) {
		$k = array_search( wp_json_encode( $v ), $mam, true );
		if ( false === $k ) {
			$e += $C[ $v['t'] ][ $i ];
		} else {
			unset( $mam[ $k ] );
		}
	}
	return $e;
}

function mytn_garaz_vozidlo( $uid, $kod ) {
	global $wpdb;
	$r = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_garaz WHERE id = %d AND user_id = %d", mytn_garaz_cislo( $kod ), $uid ) ); // phpcs:ignore WordPress.DB
	return $r && mytn_garaz_kod( $r ) === $kod ? $r : null;
}

/** Vlastné súpravy hráča. */
function mytn_garaz_supravy( $uid ) {
	$s = json_decode( (string) get_user_meta( $uid, 'mytn_supravy_moje', true ), true );
	return is_array( $s ) ? $s : array();
}

/** Ktorý kúpený kus dáva vzhľad vozidlám svojho typu v misiách: array( typ => kód ), prázdny kód = žiadny. Bez záznamu si hra vyberie prvý upravený kus. */
function mytn_vzhlad_misii( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_vzhlad_misii', true ), true );
	return is_array( $d ) ? $d : array();
}

/** Garáž pre hru: peniaze, vozidlá a súpravy hráča. */
function mytn_garaz_stav( $uid ) {
	global $wpdb;
	$v  = array();
	$cv = mytn_cvicny_rusen( $uid );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_garaz WHERE user_id = %d ORDER BY rusen DESC, id", $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$v[] = mytn_vozidlo_von( $r ) + array( 'd' => (object) json_decode( $r->data, true ) ) + ( $cv === (int) $r->id ? array( 'cvicny' => 1 ) : array() );
	}
	return array( 'vozidla' => $v, 'pozicane' => array_values( array_map( 'mytn_vozidlo_von', mytn_pozicane( $uid ) ) ), 'supravy' => mytn_garaz_supravy( $uid ), 'vzhladm' => (object) mytn_vzhlad_misii( $uid ), 'znacky' => mytn_znacky( $uid ), 'ceny' => mytn_ceny_uprav(), 'zadarmo' => mytn_kresby_zadarmo( $uid ), 'vykup' => MYTN_VYKUP, 'kanon' => function_exists( 'mytn_kanon_stav' ) ? mytn_kanon_stav( $uid ) : null );
}

/** Ostatní hráči si po zmene načítajú vzhľad znova. */
function mytn_garaz_zmena( $uid ) {
	update_user_meta( $uid, 'mytn_garaz_rev', (int) get_user_meta( $uid, 'mytn_garaz_rev', true ) + 1 );
}

/**
 * Pripíše hráčovi vozidlo zadarmo a len raz, napríklad odmenu za misie. Vráti true, keď pribudlo, false, keď ho už má alebo už raz dostal.
 * Zaplatená cena je 0, preto sa nedá predať, opravy a vylepšenia sa počítajú z cenníka.
 */
function mytn_garaz_daruj( $uid, $typ, $rusen = 1 ) {
	global $wpdb;
	$uid = (int) $uid;
	$t   = $wpdb->prefix . 'mytn_garaz';
	if ( ! $uid || empty( mytn_cennik()[ $rusen ? 'r' : 'v' ][ $typ ] ) || $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $t WHERE user_id = %d AND rusen = %d AND typ = %s LIMIT 1", $uid, $rusen ? 1 : 0, $typ ) ) ) { // phpcs:ignore WordPress.DB
		return false;
	}
	if ( ! add_user_meta( $uid, 'mytn_dar_' . $typ, time(), true ) ) { // jedinečný záznam: dve odmeny naraz nepripíšu dve vozidlá
		return false;
	}
	if ( ! $wpdb->insert( $t, array( 'user_id' => $uid, 'rusen' => $rusen ? 1 : 0, 'typ' => $typ, 'cena' => 0, 'cas' => time(), 'data' => '{}' ), array( '%d', '%d', '%s', '%d', '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
		delete_user_meta( $uid, 'mytn_dar_' . $typ );
		return false;
	}
	mytn_garaz_zmena( $uid );
	return true;
}

/** Elektráreň na koľajniciach za splnené misie. */
function mytn_elektraren_daruj( $uid ) {
	return mytn_garaz_daruj( $uid, 'elektraren' );
}

function mytn_garaz_chyba( $t, $s = 400 ) {
	return new WP_Error( 'garaz', $t, array( 'status' => $s ) );
}

function mytn_garaz_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$t   = $wpdb->prefix . 'mytn_garaz';
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$ok  = function ( $co = array() ) use ( $uid ) {
		return $co + array( 'garaz' => mytn_garaz_stav( $uid ), 'profil' => mytn_profil( $uid ) );
	};
	$malo = 'Na účte nemáš dosť peňazí.';

	if ( 'kup' === $a ) {
		$rus = empty( $in['rusen'] ) ? 0 : 1;
		$typ = (string) ( $in['typ'] ?? '' );
		$c   = mytn_cennik()[ $rus ? 'r' : 'v' ][ $typ ] ?? null;
		$n   = mytn_cele( $in['n'] ?? 1, 1, 10, 1 );
		$st  = MYTN_VOZIDLA_TRATE[ $typ ] ?? '';
		if ( '' !== $st && ! in_array( $st, array_column( mytn_stanice_siet(), 0 ), true ) ) {
			return mytn_garaz_chyba( 'Toto vozidlo ešte nie je v ponuke, jeho trať sa stavia.' );
		}
		if ( in_array( $typ, MYTN_LEN_ODMENA, true ) ) {
			return mytn_garaz_chyba( 'Toto vozidlo sa nepredáva, dá sa získať len za misie.' );
		}
		if ( ! $c || ! empty( mytn_modely_verejne()[ ( $rus ? 'R' : '' ) . $typ ]['udrzba'] ) ) {
			return mytn_garaz_chyba( 'Toto vozidlo nie je v ponuke.' );
		}
		if ( $n + (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM $t WHERE user_id = %d", $uid ) ) > MYTN_GARAZ_MAX ) { // phpcs:ignore WordPress.DB
			return mytn_garaz_chyba( 'Depo je plné, zmestí sa doň ' . MYTN_GARAZ_MAX . ' vozidiel.', 409 );
		}
		if ( isset( $in['cena'] ) && (int) $in['cena'] !== $n * $c['c'] ) {
			return mytn_garaz_chyba( 'Cena sa medzitým zmenila, obnov stránku.', 409 );
		}
		if ( ! mytn_zaplat( $uid, $n * $c['c'], 'vozidlo', ( $rus ? 'Rušeň ' : 'Vozeň ' ) . strtoupper( $typ ) . ( $n > 1 ? ', ' . $n . ' ks' : '' ) ) ) {
			return mytn_garaz_chyba( $malo, 409 );
		}
		$d   = $rus ? mytn_garaz_clean( array( 'f' => mytn_farby( $uid )[ $typ ] ?? null ), 1 ) : array(); // skorší náter požičaného rušňa ostane
		$kod = array();
		for ( $i = 0; $i < $n; $i++ ) {
			$wpdb->insert( $t, array( 'user_id' => $uid, 'rusen' => $rus, 'typ' => $typ, 'cena' => $c['c'], 'cas' => time(), 'data' => wp_json_encode( (object) $d ) ), array( '%d', '%d', '%s', '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
			$kod[] = mytn_garaz_kod( (object) array( 'id' => $wpdb->insert_id, 'typ' => $typ, 'rusen' => $rus ) );
		}
		return $ok( array( 'kody' => $kod ) );
	}
	if ( 'stav' === $a ) {
		return $ok();
	}
	if ( 'naboje' === $a ) {
		$n = mytn_kanon_kup( $uid, (int) ( $in['cena'] ?? -1 ) );
		return is_wp_error( $n ) ? $n : $ok( array( 'naboje' => $n ) );
	}
	if ( 'oprav' === $a ) {
		$v = empty( $in['stanica'] ) ? null : mytn_v_depe( $uid );
		if ( ! empty( $in['stanica'] ) && ! $v ) {
			return mytn_garaz_chyba( 'Server zatiaľ nevidí tvoj vlak v depe. Počkaj pár sekúnd a skús to znova.', 409 );
		}
		$e = mytn_oprav( $uid, (string) ( $in['kod'] ?? '' ), (int) ( $in['cena'] ?? -1 ), $v ? $v[1] : null, isset( $in['co'] ) && is_int( $in['co'] ) ? $in['co'] : null );
		return is_wp_error( $e ) ? $e : $ok( array( 'eur' => $e ) );
	}
	if ( 'znacka' === $a ) {
		$e = mytn_znacka_pridaj( $uid, $in['obr'] ?? '', $in['nazov'] ?? '' );
		return is_wp_error( $e ) ? $e : $ok( array( 'znacka' => $e ) );
	}
	if ( 'zmazznacku' === $a ) {
		return mytn_znacka_zmaz( $uid, (int) ( $in['id'] ?? 0 ) ) ? $ok() : mytn_garaz_chyba( 'Túto značku nemáš.', 404 );
	}
	if ( 'vzhladmisie' === $a ) { // ktorý kus dáva vzhľad vozidlám svojho typu v misiách; prázdny kód = nechať pôvodný
		$typ = (string) ( $in['typ'] ?? '' );
		$kod = (string) ( $in['kod'] ?? '' );
		$moj = array_filter( mytn_garaz_stav( $uid )['vozidla'], function ( $v ) use ( $typ, $kod ) {
			return $v['typ'] === $typ && ( '' === $kod || $v['kod'] === $kod );
		} );
		if ( ! $moj ) {
			return mytn_garaz_chyba( 'Toto vozidlo nemáš v depe.' );
		}
		update_user_meta( $uid, 'mytn_vzhlad_misii', wp_slash( wp_json_encode( array_slice( array( $typ => $kod ) + mytn_vzhlad_misii( $uid ), 0, 200, true ) ) ) );
		return $ok();
	}
	if ( 'uprav' === $a || 'predaj' === $a ) {
		$r = mytn_garaz_vozidlo( $uid, (string) ( $in['kod'] ?? '' ) );
		if ( ! $r ) {
			return mytn_garaz_chyba( 'Toto vozidlo nemáš v depe.', 404 );
		}
		if ( 'predaj' === $a ) {
			if ( mytn_cvicny_rusen( $uid ) === (int) $r->id ) {
				return mytn_garaz_chyba( 'Cvičný rušeň z výcviku sa predať nedá.', 409 );
			}
			if ( ! (int) $r->cena ) {
				return mytn_garaz_chyba( 'Odmenu za misie predať nejde.', 409 );
			}
			if ( 1 !== (int) $wpdb->delete( $t, array( 'id' => (int) $r->id, 'user_id' => $uid ), array( '%d', '%d' ) ) ) { // phpcs:ignore WordPress.DB
				return mytn_garaz_chyba( 'Vozidlo je už predané.', 409 );
			}
			$eur = max( 0, (int) round( $r->cena * MYTN_VYKUP ) - mytn_oprava_cena( $r ) ); // opotrebované vozidlo sa predá lacnejšie
			mytn_na_ucet( $uid, $eur, 'predaj', ( $r->rusen ? 'Rušeň ' : 'Vozeň ' ) . strtoupper( $r->typ ) );
			$kod = mytn_garaz_kod( $r );
			$s   = array();
			foreach ( mytn_garaz_supravy( $uid ) as $x ) {
				$x['voz'] = array_values( array_diff( $x['voz'], array( $kod ) ) );
				$x['rus'] = $x['rus'] === $kod ? '' : $x['rus'];
				$s[]      = $x;
			}
			update_user_meta( $uid, 'mytn_supravy_moje', wp_slash( wp_json_encode( $s ) ) );
			return $ok( array( 'eur' => $eur ) );
		}
		if ( strlen( (string) wp_json_encode( $in['d'] ?? null ) ) > 60000 ) {
			return mytn_garaz_chyba( 'Kresba je príliš veľká.' );
		}
		foreach ( is_array( $in['d']['v'] ?? null ) ? $in['d']['v'] : array() as $v ) {
			if ( is_string( $v['w'] ?? null ) && ! mytn_text_slusny( $v['w'] ) ) {
				return mytn_garaz_chyba( 'Tento nápis na vlak nepatrí, zvoľ iný.' );
			}
		}
		$stare = json_decode( $r->data, true );
		$stare = is_array( $stare ) ? $stare : array();
		$in['d'] = is_array( $in['d'] ?? null ) ? $in['d'] : array();
		$pyta    = array_filter( is_array( $in['d']['x'] ?? null ) ? $in['d']['x'] : array(), 'is_string' );
		foreach ( $pyta as $k ) {
			if ( isset( MYTN_VYLEPSENIA[ $k ] ) && ! $r->rusen && MYTN_VYLEPSENIA[ $k ][2] !== ( empty( mytn_cennik()['v'][ $r->typ ]['o'] ) ? 'n' : 'o' ) ) {
				return mytn_garaz_chyba( 'Toto vylepšenie na tento vozeň nepatrí.' );
			}
			if ( isset( MYTN_VYL_TYP[ $k ] ) && ! in_array( $r->typ, MYTN_VYL_TYP[ $k ], true ) ) {
				return mytn_garaz_chyba( 'Toto vylepšenie na tento rušeň nepatrí.' );
			}
		}
		$in['d']['x'] = array_merge( $pyta, mytn_vylepsenia( $stare ) ); // raz kúpené ostáva
		$nove         = mytn_znacky_len_moje( $uid, mytn_garaz_clean( $in['d'], (int) $r->rusen ) );
		$eur   = mytn_garaz_cena( $stare, $nove, (int) $r->rusen, mytn_zaklad( $r ), mytn_kresby_zadarmo( $uid ) );
		if ( isset( $in['cena'] ) && (int) $in['cena'] !== $eur ) {
			return mytn_garaz_chyba( 'Úprava stojí ' . number_format( $eur, 0, ',', ' ' ) . ' €. Skontroluj ju a potvrď znova.', 409 );
		}
		if ( ! mytn_zaplat( $uid, $eur, 'uprava', strtoupper( $r->typ ) ) ) {
			return mytn_garaz_chyba( $malo, 409 );
		}
		$wpdb->update( $t, array( 'data' => wp_json_encode( (object) $nove, JSON_UNESCAPED_UNICODE ) ), array( 'id' => (int) $r->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		mytn_garaz_zmena( $uid );
		return $ok( array( 'eur' => $eur ) );
	}
	if ( 'kresbasupravy' === $a ) { // jedna kresba na všetky vlastné vozidlá súpravy, platí sa naraz
		$S = array_column( mytn_garaz_supravy( $uid ), null, 'id' )[ (string) ( $in['id'] ?? '' ) ] ?? null;
		$k = is_string( $in['k'] ?? null ) ? $in['k'] : '';
		if ( ! $S || ( '' !== $k && ! isset( MYTN_CENY_KRESIEB[ $k ] ) ) ) {
			return mytn_garaz_chyba( 'Túto súpravu alebo kresbu nepoznám, obnov stránku.', 404 );
		}
		$nove = array();
		$eur  = 0;
		foreach ( array_unique( array_filter( array_merge( array( $S['rus'] ), $S['voz'] ) ) ) as $kod ) {
			$r = mytn_garaz_vozidlo( $uid, $kod );
			if ( ! $r ) {
				continue;
			}
			$stare = json_decode( $r->data, true );
			$stare = is_array( $stare ) ? $stare : array();
			$d     = $stare;
			unset( $d['k'] );
			if ( '' !== $k ) {
				$d['k'] = $k;
			}
			$eur                  += mytn_garaz_cena( $stare, $d, (int) $r->rusen, mytn_zaklad( $r ), mytn_kresby_zadarmo( $uid ) );
			$nove[ (int) $r->id ] = $d;
		}
		if ( isset( $in['cena'] ) && (int) $in['cena'] !== $eur ) {
			return mytn_garaz_chyba( 'Kresba na celý vlak stojí ' . number_format( $eur, 0, ',', ' ' ) . ' €. Skontroluj ju a potvrď znova.', 409 );
		}
		if ( ! mytn_zaplat( $uid, $eur, 'uprava', 'Kresba na súpravu' ) ) {
			return mytn_garaz_chyba( $malo, 409 );
		}
		foreach ( $nove as $id => $d ) {
			$wpdb->update( $t, array( 'data' => wp_json_encode( (object) $d, JSON_UNESCAPED_UNICODE ) ), array( 'id' => $id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		}
		mytn_garaz_zmena( $uid );
		return $ok( array( 'eur' => $eur ) );
	}
	if ( 'suprava' === $a || 'zmazsupravu' === $a ) {
		$S  = mytn_garaz_supravy( $uid );
		$id = preg_replace( '/[^a-z0-9]/', '', (string) ( $in['id'] ?? '' ) );
		$k  = array_search( $id, array_column( $S, 'id' ), true );
		if ( 'zmazsupravu' === $a ) {
			if ( false !== $k ) {
				array_splice( $S, $k, 1 );
			}
			update_user_meta( $uid, 'mytn_supravy_moje', wp_slash( wp_json_encode( $S ) ) );
			return $ok();
		}
		$mam = array();
		foreach ( mytn_garaz_stav( $uid )['vozidla'] as $v ) {
			$mam[ $v['kod'] ] = $v['rusen'];
		}
		$voz = array();
		foreach ( is_array( $in['voz'] ?? null ) ? $in['voz'] : array() as $v ) {
			if ( is_string( $v ) && 0 === ( $mam[ $v ] ?? 1 ) && ! in_array( $v, $voz, true ) && count( $voz ) < MYTN_MAX_VOZNOV ) {
				$voz[] = $v;
			}
		}
		$rus = is_string( $in['rus'] ?? null ) && 1 === ( $mam[ $in['rus'] ] ?? 0 ) ? $in['rus'] : '';
		$n   = trim( mb_substr( sanitize_text_field( is_string( $in['nazov'] ?? null ) ? $in['nazov'] : '' ), 0, 40 ) );
		if ( ! $voz && ! $rus ) {
			return mytn_garaz_chyba( 'Súprava je prázdna, pridaj do nej vlastný rušeň alebo vozne.' );
		}
		if ( false === $k && count( $S ) >= 20 ) {
			return mytn_garaz_chyba( 'Viac ako 20 súprav sa uložiť nedá.', 409 );
		}
		$x = array( 'id' => false === $k ? 'm' . substr( md5( $uid . microtime() ), 0, 8 ) : $id, 'nazov' => '' !== $n ? $n : 'Moja súprava ' . ( count( $S ) + 1 ), 'rus' => $rus, 'voz' => $voz );
		// premenovanie je zadarmo, platí sa za zostavenie na spriahadlách
		$eur = false !== $k && $S[ $k ]['voz'] === $voz && $S[ $k ]['rus'] === $rus ? 0 : MYTN_CENY_UPRAV['supr'];
		if ( ! mytn_zaplat( $uid, $eur, 'uprava', 'Zostavenie súpravy' ) ) {
			return mytn_garaz_chyba( $malo, 409 );
		}
		if ( false === $k ) {
			$S[] = $x;
		} else {
			$S[ $k ] = $x;
		}
		update_user_meta( $uid, 'mytn_supravy_moje', wp_slash( wp_json_encode( $S ) ) );
		return $ok( array( 'suprava' => $x['id'], 'eur' => $eur ) );
	}
	return mytn_garaz_chyba( 'Neznáma akcia.' );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/garaz', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => 'mytn_garaz_rest',
	) );
	// vzhľad vozidiel podľa kódov; je verejný, aby ho videli všetci, meno majiteľa v ňom nie je
	register_rest_route( 'my-trains/v1', '/vzhlad', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => function ( WP_REST_Request $q ) {
			global $wpdb;
			$id = array_values( array_filter( array_unique( array_map( 'mytn_garaz_cislo', array_slice( explode( ',', (string) $q->get_param( 'k' ) ), 0, 80 ) ) ) ) );
			$o  = array();
			foreach ( $id ? (array) $wpdb->get_results( "SELECT id, rusen, typ, data FROM {$wpdb->prefix}mytn_garaz WHERE id IN (" . implode( ',', $id ) . ')' ) : array() as $r ) { // phpcs:ignore WordPress.DB -- samé celé čísla
				$o[ mytn_garaz_kod( $r ) ] = (object) json_decode( $r->data, true );
			}
			$x = new WP_REST_Response( (object) $o );
			$x->header( 'Cache-Control', 'no-store' );
			return $x;
		},
	) );
} );
