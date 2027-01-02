<?php
/**
 * My Planes, Hangár: kúpa, predaj, úpravy a výber závesných rogál. Údaje a názvy pre hru sú v src/planes/rogala.js, ceny musia byť na oboch miestach rovnaké (tools/skusky/hangar.php).
 * Rogalá hráča sú v jeho údajoch WordPressu pod kľúčom mypl_hangar, vlastnú tabuľku nemajú. Peniaze sú spoločné s My Trains.
 */
defined( 'ABSPATH' ) || exit;

const MYPL_HG_ROGALA = array( 'alpha' => array( 'Alpha 210', 5000 ), 'target' => array( 'Target 16', 6500 ), 'discus' => array( 'Discus 14', 11000 ), 'litesport' => array( 'Litesport 4', 15000 ), 'litespeed' => array( 'Litespeed RX 4', 22000 ), 'magic' => array( 'Magic IV 166', 18000 ), 'xt582' => array( 'XT-582', 15000, 'motor' ), 'skypper' => array( 'Skypper', 24000, 'motor' ), 'gt450' => array( 'Quik GT450', 35000, 'motor' ), 'quikr' => array( 'QuikR', 48000, 'motor' ), 'pulsr' => array( 'PulsR', 65000, 'motor' ), 'quantum' => array( 'Quantum 912', 30000, 'motor' ),
	'alpha7' => array( 'Alpha 7', 3000, 'padak' ), 'ion7' => array( 'Ion 7', 4500, 'padak' ), 'delta4' => array( 'Delta 4', 6500, 'padak' ), 'zeno2' => array( 'Zeno 2', 9000, 'padak' ), 'enzo3' => array( 'Enzo 3', 12000, 'padak' ), 'randonneuse' => array( 'Randonneuse', 2500, 'padak' ),
	'blanik' => array( 'L-13 Blaník', 20000, 'vetron' ), 'vso10' => array( 'VSO-10 Gradient', 35000, 'vetron' ), 'discus2' => array( 'Discus-2b', 70000, 'vetron' ), 'asg29' => array( 'ASG 29', 130000, 'vetron' ), 'nimbus4' => array( 'Nimbus-4', 220000, 'vetron' ), 'lunak' => array( 'LF-107 Luňák', 90000, 'vetron' ), 'wt9' => array( 'Aerospool WT9 Dynamic', 90000, 'lietadlo' ), 'c172' => array( 'Cessna 172S Skyhawk', 150000, 'lietadlo' ), 'sr22' => array( 'Cirrus SR22', 320000, 'lietadlo' ), 'z50' => array( 'Zlín Z-50L', 400000, 'lietadlo' ), 'pc12' => array( 'Pilatus PC-12 NG', 2500000, 'lietadlo' ), 'z37' => array( 'Zlín Z-37A Čmelák', 180000, 'lietadlo' ) ,
	'r22' => array( 'Robinson R22', 250000, 'vrtulnik' ), 'r44' => array( 'Robinson R44 Raven II', 450000, 'vrtulnik' ), 'h125' => array( 'Airbus H125', 2000000, 'vrtulnik' ), 'b429' => array( 'Bell 429 GlobalRanger', 5000000, 'vrtulnik' ), 'mi17' => array( 'Mil Mi-17', 12000000, 'vrtulnik' ), 'mi2' => array( 'Mil Mi-2', 900000, 'vrtulnik' ) ); // tretí údaj = druh stroja, závesné rogalá ho nemajú
/** pôvodné farby plôch, aby sa za ne pri návrate neplatilo inak ako v hre */
const MYPL_HG_FARBY = array(
	'alpha'     => array( 'nab' => '#d8362a', 'str' => '#f3f2ea', 'kon' => '#f2b21c', 'spo' => '#f3f2ea', 'prk' => '#1f5fa8', 'pos' => '#1f5fa8', 'pri' => '#f0f0ea' ),
	'target'    => array( 'nab' => '#1f5fa8', 'str' => '#f4f4ef', 'kon' => '#35a7d8', 'spo' => '#eef1f2', 'prk' => '#f2b21c', 'pos' => '#23262b', 'pri' => '#f2b21c' ),
	'discus'    => array( 'nab' => '#e0661a', 'str' => '#f6f5f0', 'kon' => '#3a3f46', 'spo' => '#e9eaea', 'prk' => '#e0661a', 'pos' => '#3a3f46', 'pri' => '#e0661a' ),
	'litesport' => array( 'nab' => '#1d7f5c', 'str' => '#f4f4ee', 'kon' => '#b8d433', 'spo' => '#f0f1ea', 'prk' => '#12352b', 'pos' => '#12352b', 'pri' => '#b8d433' ),
	'litespeed' => array( 'nab' => '#23262b', 'str' => '#e9ebec', 'kon' => '#c3202f', 'spo' => '#23262b', 'prk' => '#c3202f', 'pos' => '#23262b', 'pri' => '#c3202f' ),
	'magic'     => array( 'nab' => '#5b2a8c', 'str' => '#fbf6e6', 'kon' => '#f0427a', 'spo' => '#fbf6e6', 'prk' => '#f7a21b', 'pos' => '#5b2a8c', 'pri' => '#f7a21b' ),
	'xt582'     => array( 'nab' => '#c62828', 'str' => '#f4f4ef', 'kon' => '#1f3f77', 'spo' => '#f1f1ec', 'prk' => '#1f3f77', 'pos' => '#c62828', 'pri' => '#f0f0ea' ),
	'skypper' => array( 'nab' => '#f2b21c', 'str' => '#f6f5ef', 'kon' => '#3a3f46', 'spo' => '#f0f0ea', 'prk' => '#3a3f46', 'pos' => '#f2b21c', 'pri' => '#3a3f46' ),
	'gt450' => array( 'nab' => '#1f5fa8', 'str' => '#f4f4ef', 'kon' => '#1f5fa8', 'spo' => '#eef1f2', 'prk' => '#c3202f', 'pos' => '#1f5fa8', 'pri' => '#f4f4ef' ),
	'quikr' => array( 'nab' => '#23262b', 'str' => '#e9ebec', 'kon' => '#c3202f', 'spo' => '#23262b', 'prk' => '#c3202f', 'pos' => '#c3202f', 'pri' => '#23262b' ),
	'pulsr' => array( 'nab' => '#e0661a', 'str' => '#eef0f1', 'kon' => '#8f969c', 'spo' => '#e9ebec', 'prk' => '#23262b', 'pos' => '#d9dcdf', 'pri' => '#e0661a' ),
	'quantum' => array( 'nab' => '#f4f4ef', 'str' => '#f4f4ef', 'kon' => '#1f3f77', 'spo' => '#eef1f2', 'prk' => '#f2b21c', 'pos' => '#f4f4ef', 'pri' => '#1f3f77' ),
	'alpha7' => array( 'hlavna' => '#e8541e', 'pas' => '#f4f4ef', 'konce' => '#1f3f7a', 'pos' => '#1f3f7a', 'pri' => '#f0f0ea' ),
	'ion7' => array( 'hlavna' => '#1f8fc8', 'pas' => '#f4f4ef', 'konce' => '#f2b21c', 'pos' => '#23262b', 'pri' => '#f2b21c' ),
	'delta4' => array( 'hlavna' => '#2f9a5a', 'pas' => '#f4f4ee', 'konce' => '#12352b', 'pos' => '#12352b', 'pri' => '#b8d433' ),
	'zeno2' => array( 'hlavna' => '#f4f4ef', 'pas' => '#d23a2a', 'konce' => '#23262b', 'pos' => '#23262b', 'pri' => '#d23a2a' ),
	'enzo3' => array( 'hlavna' => '#23262b', 'pas' => '#e8b21e', 'konce' => '#c3202f', 'pos' => '#23262b', 'pri' => '#c3202f' ),
	'randonneuse' => array( 'hlavna' => '#f0427a', 'pas' => '#fbf6e6', 'konce' => '#5b2a8c', 'pos' => '#5b2a8c', 'pri' => '#f7a21b' ),
	'blanik' => array( 'trup' => '#d9dcde', 'kridlo' => '#d9dcde', 'pruh' => '#c62828', 'kabina' => '#9fc4d8', 'prk' => '#1f3f77' ),
	'vso10' => array( 'trup' => '#f2f1ea', 'kridlo' => '#f2f1ea', 'pruh' => '#e0661a', 'kabina' => '#a9c9d8', 'prk' => '#23262b' ),
	'discus2' => array( 'trup' => '#f6f6f2', 'kridlo' => '#f6f6f2', 'pruh' => '#1f5fa8', 'kabina' => '#a9cbdd', 'prk' => '#c3202f' ),
	'asg29' => array( 'trup' => '#f7f7f4', 'kridlo' => '#f7f7f4', 'pruh' => '#c3202f', 'kabina' => '#a9cbdd', 'prk' => '#23262b' ),
	'nimbus4' => array( 'trup' => '#f7f7f4', 'kridlo' => '#f7f7f4', 'pruh' => '#12352b', 'kabina' => '#a9cbdd', 'prk' => '#f2b21c' ),
	'lunak' => array( 'trup' => '#e9e2c8', 'kridlo' => '#e9e2c8', 'pruh' => '#1f3f77', 'kabina' => '#a8c6d3', 'prk' => '#c62828' ),
	'wt9' => array( 'trup' => '#f5f5f2', 'kridlo' => '#f5f5f2', 'pruh' => '#c2202a', 'prk' => '#2b2f36', 'kabina' => '#1c2a33' ),
	'c172' => array( 'trup' => '#f4f4f0', 'kridlo' => '#f4f4f0', 'pruh' => '#1d4f91', 'prk' => '#c8a23a', 'kabina' => '#1c2a33' ),
	'sr22' => array( 'trup' => '#f3f3f0', 'kridlo' => '#f3f3f0', 'pruh' => '#8a1f2b', 'prk' => '#9aa0a6', 'kabina' => '#1c2a33' ),
	'z50' => array( 'trup' => '#f4f4f0', 'kridlo' => '#f4f4f0', 'pruh' => '#c21f2a', 'prk' => '#1d3f8a', 'kabina' => '#1c2a33' ),
	'pc12' => array( 'trup' => '#f4f4f1', 'kridlo' => '#f4f4f1', 'pruh' => '#1b2d4f', 'prk' => '#b3873a', 'kabina' => '#1c2a33' ),
	'z37' => array( 'trup' => '#e8b81c', 'kridlo' => '#e8b81c', 'pruh' => '#1c1c1c', 'prk' => '#f2f2ee', 'kabina' => '#1c2a33' ),
	'r22' => array( 'trup' => '#f2f2ee', 'pruh' => '#c2202a', 'prk' => '#2b2f36', 'kabina' => '#1c2a33', 'list' => '#3a3d42' ),
	'r44' => array( 'trup' => '#20242b', 'pruh' => '#d9a520', 'prk' => '#d9a520', 'kabina' => '#1c2a33', 'list' => '#3a3d42' ),
	'h125' => array( 'trup' => '#c2202a', 'pruh' => '#f2f2ee', 'prk' => '#f2f2ee', 'kabina' => '#1c2a33', 'list' => '#4a4d52' ),
	'b429' => array( 'trup' => '#f2f2ee', 'pruh' => '#1f4f9a', 'prk' => '#d9a520', 'kabina' => '#1c2a33', 'list' => '#3a3d42' ),
	'mi17' => array( 'trup' => '#f2f2ee', 'pruh' => '#1f4f9a', 'prk' => '#c2202a', 'kabina' => '#1c2a33', 'list' => '#4a4d52' ),
	'mi2' => array( 'trup' => '#e8a91c', 'pruh' => '#1f3f77', 'prk' => '#1f3f77', 'kabina' => '#1c2a33', 'list' => '#4a4d52' ),
);
const MYPL_HG_KRESBY = array( 'klin', 'pruhy', 'luce', 'perie', 'plamen', 'sach', 'trikolora' );
const MYPL_HG_VYL    = array( 'pos' => 1800, 'hra' => 900, 'lan' => 500, 'pla' => 2600, 'kar' => 3200, 'kol' => 250, 'mkry' => 1200, 'mvrt' => 2400, 'ppos' => 1500, 'psnu' => 900, 'vwin' => 6000, 'vtes' => 2500, 'lkry' => 4000, 'lvrt' => 12000, 'hlis' => 15000, 'hfil' => 9000 );
/** vylepšenia iných druhov strojov než závesné rogalo: kód => druh (VYL v src/planes/rogala.js) */
const MYPL_HG_VYL_DRUH = array( 'mkry' => 'motor', 'mvrt' => 'motor', 'ppos' => 'padak', 'psnu' => 'padak', 'vwin' => 'vetron', 'vtes' => 'vetron', 'lkry' => 'lietadlo', 'lvrt' => 'lietadlo', 'hlis' => 'vrtulnik', 'hfil' => 'vrtulnik' );
const MYPL_HG_CENY   = array( 'plocha' => 150, 'kresba' => 600, 'napis' => 200, 'text' => 200, 'graf' => 300, 'pruh' => 150, 'sprej' => 250, 'znak' => 300, 'obr' => 600 ); // od text ďalej vrstvy na krídle
defined( 'MYPL_HG_DYM_VLETE' ) || define( 'MYPL_HG_DYM_VLETE', true ); // dym sa dá zapnúť v lete, preto sa predáva (v hre dymVlete v src/planes/vstup.js)
const MYPL_HG_DYM    = 1500; // akrobatický dym, kupuje sa raz a platí pre všetky stroje pilota, zmena farby je zadarmo
const MYPL_HG_KRESBA_B = 60000; // najviac bajtov kresby na jednom rogale
const MYPL_HG_MAX    = 20; // rogál na hráča
const MYPL_HG_VYKUP  = 0.7;
/** Cena opravy pri úplnom opotrebení v percentách ceny rogala: plachta, rúrky a hrazda, laná, postroj a karabína, čistota, kontrola. Názvy sú v src/planes/rogala.js (CASTI). */
const MYPL_HG_OPRAVA = array( 8, 5, 2, 2, 0.5, 1 );
/** Opotrebenie v stotinách percenta: za minútu letu, za riadne pristátie a za náraz. Kontrola je po piatich hodinách vo vzduchu. */
const MYPL_HG_OPOT   = array( 'min' => array( 5, 3, 6, 4, 50, 33.4 ), 'pristatie' => array( 0, 40, 0, 0, 150, 0 ), 'naraz' => array( 900, 2000, 700, 400, 800, 0 ) );

/** Farba dymu v tvare #rrggbb, alebo prázdny text. Čierna sa vybrať nedá, 0 v mypl_dym() znamená, že hráč dym nemá. */
function mypl_dym_farba( $f ) {
	return is_string( $f ) && preg_match( '/^#[0-9a-f]{6}$/i', $f ) && '#000000' !== $f ? strtolower( $f ) : '';
}

/** Akrobatický dym hráča ako celé číslo 0xrrggbb, 0 = nemá ho kúpený. Číta ho let pri prenose ostatným hráčom. */
function mypl_dym( $uid ) {
	return (int) hexdec( ltrim( mypl_hangar_data( $uid )['dym'], '#' ) );
}

function mypl_hangar_data( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mypl_hangar', true ), true );
	$d = is_array( $d ) ? $d : array();
	return array( 'n' => (int) ( $d['n'] ?? 0 ), 'vyb' => (string) ( $d['vyb'] ?? 'klub' ), 'dym' => mypl_dym_farba( $d['dym'] ?? '' ), 'r' => is_array( $d['r'] ?? null ) ? $d['r'] : array() );
}

/** Uloží hangár. False = databáza zápis neprijala a nič sa nezmenilo. */
function mypl_hangar_uloz( $uid, $D ) {
	$t = (string) wp_json_encode( $D, JSON_UNESCAPED_UNICODE );
	return false !== update_user_meta( $uid, 'mypl_hangar', wp_slash( $t ) ) || get_user_meta( $uid, 'mypl_hangar', true ) === $t;
}

/** Stav rogala: šesť čísel 0 až 10000 v stotinách percenta opotrebenia, nové má samé nuly. */
function mypl_hangar_op( $r ) {
	return array_map( fn( $i ) => max( 0, min( 10000, (int) ( $r['op'][ $i ] ?? 0 ) ) ), array_keys( MYPL_HG_OPRAVA ) );
}

/** Ceny opravy jednotlivých častí v eurách, 0 = nie je čo opravovať. */
function mypl_hangar_casti( $r ) {
	$z = function_exists( 'mypl_akcie_zlava' ) ? 1 - mypl_akcie_zlava( get_current_user_id() ) / 100 : 1; // 5 akcií malého letiska = lacnejšie opravy
	return array_map( fn( $op, $p ) => $op ? max( 1, (int) round( (int) $r['cena'] * $p / 100 * $op / 10000 * $z ) ) : 0, mypl_hangar_op( $r ), array_map( fn( $i ) => (float) mypl_hg_c( 'oprava.' . $i, MYPL_HG_OPRAVA[ $i ] ), array_keys( MYPL_HG_OPRAVA ) ) );
}

/**
 * Opotrebenie vybraného rogala po lete, po tvrdom pristátí a po havárii, volá ho zápis letov (includes/planes-lety.php). $s = sekundy vo vzduchu overené serverom.
 * Vráti nový hangár pre hru, alebo prázdne pole, keď hráč letel na požičanom stroji.
 */
function mypl_hangar_let( $uid, $s, $pristal, $naraz, $stroj = 'zaves', $sk = null ) {
	// $sk = škoda po častiach 0 až 100 zo spoločného modelu nárazu (src/naraz-model.js): 40 je náraz ako doteraz, ľahký odrie menej, ťažký až 2,5-krát viac
	$kn = array_fill( 0, count( MYPL_HG_OPRAVA ), $naraz ? 1 : 0 );
	if ( is_array( $sk ) && count( $sk ) === count( $kn ) ) {
		foreach ( $kn as $i => $v ) {
			$kn[ $i ] = max( $naraz ? 0.25 : 0, min( 2.5, (int) $sk[ $i ] / 40 ) );
		}
	}
	$D = mypl_hangar_data( $uid );
	$k = $D['vyb'];
	if ( ! isset( $D['r'][ $k ] ) || str_replace( 'padak', 'zaves', MYPL_HG_ROGALA[ $D['r'][ $k ]['id'] ][2] ?? 'zaves' ) !== $stroj ) { // letel na inom druhu stroja, než má vybraný
		return array();
	}
	$op = mypl_hangar_op( $D['r'][ $k ] );
	$n  = $op[5] >= 10000 ? 1.5 : 1; // po termíne kontroly sa všetko opotrebúva rýchlejšie
	foreach ( $op as $i => $v ) {
		$op[ $i ] = (int) min( 10000, round( $v + $n * ( MYPL_HG_OPOT['min'][ $i ] * $s / 60 + ( $pristal ? MYPL_HG_OPOT['pristatie'][ $i ] : 0 ) + $kn[ $i ] * MYPL_HG_OPOT['naraz'][ $i ] ) ) );
	}
	$D['r'][ $k ]['op'] = $op;
	return mypl_hangar_uloz( $uid, $D ) ? array( 'hangar' => mypl_hangar_stav( $uid ) ) : array();
}

/** Hangár pre hru. */
function mypl_hangar_stav( $uid ) {
	$D = mypl_hangar_data( $uid );
	$L = array();
	foreach ( $D['r'] as $k => $r ) {
		if ( isset( MYPL_HG_ROGALA[ $r['id'] ?? '' ] ) ) {
			$c   = mypl_hangar_casti( $r );
			$L[] = array( 'kod' => (string) $k, 'id' => $r['id'], 'cena' => (int) $r['cena'], 'd' => (object) ( $r['d'] ?? array() ), 'op' => mypl_hangar_op( $r ), 'casti' => $c, 'oprava' => array_sum( $c ) );
		}
	}
	return array( 'moje' => $L, 'vyb' => 'motor' === $D['vyb'] || isset( $D['r'][ $D['vyb'] ] ) ? $D['vyb'] : 'klub', 'vykup' => mypl_hg_c( 'vykup', 100 * MYPL_HG_VYKUP ) / 100, 'ceny' => mypl_hangar_ceny(), 'dym' => $D['dym'], 'znacky' => function_exists( 'mytn_znacky' ) ? mytn_znacky( $uid ) : array() );
}

/** Platná cena z cenníka My Planes (includes/planes-ceny.php, mení ju správca), bez cenníka predvolená z konštánt. */
function mypl_hg_c( $k, $d ) {
	return function_exists( 'mypl_cena' ) ? mypl_cena( $k, $d ) : $d;
}

/** Platné ceny pre hru, preberie ich nastavCeny() v src/planes/rogala.js. */
function mypl_hangar_ceny() {
	$c = array( 'r' => array(), 'vyl' => array(), 'vzhlad' => array(), 'dym' => (int) mypl_hg_c( 'dym', MYPL_HG_DYM ) );
	foreach ( MYPL_HG_ROGALA as $k => $q ) {
		$c['r'][ $k ] = (int) mypl_hg_c( 'rogalo.' . $k, $q[1] );
	}
	foreach ( MYPL_HG_VYL as $k => $e ) {
		$c['vyl'][ $k ] = (int) mypl_hg_c( 'vyl.' . $k, $e );
	}
	foreach ( MYPL_HG_CENY as $k => $e ) {
		$c['vzhlad'][ $k ] = (int) mypl_hg_c( 'vzhlad.' . $k, $e );
	}
	return $c;
}

/** Doplní hangár do údajov hráča pre hru. */
function mypl_hangar_cfg( $hrac ) {
	return is_array( $hrac ) && get_current_user_id() ? $hrac + array( 'hangar' => mypl_hangar_stav( get_current_user_id() ), 'hangarUrl' => wp_make_link_relative( rest_url( 'my-planes/v1/hangar' ) ) ) : $hrac;
}

/** Úpravy rogala: len známe plochy, vzory a vylepšenia, text bez značiek. */
function mypl_hangar_clean( $in, $id ) {
	$in = is_array( $in ) ? $in : array();
	$o  = array();
	foreach ( MYPL_HG_FARBY[ $id ] as $k => $v ) {
		$f = $in['f'][ $k ] ?? '';
		if ( mytn_farba_ok( $f ) && strtolower( $f ) !== $v ) {
			$o['f'][ $k ] = strtolower( $f );
		}
	}
	if ( ! in_array( MYPL_HG_ROGALA[ $id ][2] ?? '', array( '', 'motor' ), true ) ) { // vzory, nápisy a vrstvy sú len na krídle rogala
		$in = array( 'm' => $in['m'] ?? '', 'x' => $in['x'] ?? null );
	}
	if ( in_array( $in['k'] ?? '', MYPL_HG_KRESBY, true ) ) {
		$o['k'] = $in['k'];
	}
	foreach ( array( 't' => 14, 'm' => 24 ) as $k => $n ) {
		$t = trim( mytn_text_von( $in[ $k ] ?? '', $n ) );
		if ( '' !== $t ) {
			$o[ $k ] = $t;
		}
	}
	$v = function_exists( 'mytn_garaz_clean' ) && is_array( $in['v'] ?? null ) ? mytn_garaz_clean( array( 'v' => $in['v'] ), 0 )['v'] ?? array() : array(); // vrstvy sú rovnaké ako na vozidlách
	if ( $v ) {
		$o['v'] = $v;
	}
	$x = array_values( array_intersect( array_keys( MYPL_HG_VYL ), is_array( $in['x'] ?? null ) ? array_filter( $in['x'], 'is_string' ) : array() ) );
	$dr = MYPL_HG_ROGALA[ $id ][2] ?? '';
	$x  = array_values( array_filter( $x, fn( $k ) => ( MYPL_HG_VYL_DRUH[ $k ] ?? '' ) === $dr ) ); // každý druh stroja má svoje vylepšenia
	$x = 'alpha' === $id ? array_values( array_diff( $x, array( 'kol' ) ) ) : $x; // školské rogalo má kolieska od výroby (maKolieska v rogala.js)
	return $x ? $o + array( 'x' => $x ) : $o;
}

/** Cena zmien, rovnako ju ráta cenaUprav() v src/planes/rogala.js. */
function mypl_hangar_cena( $stare, $nove ) {
	$e = 0;
	$a = $stare['f'] ?? array();
	$b = $nove['f'] ?? array();
	foreach ( array_keys( $a + $b ) as $k ) {
		$e += ( $a[ $k ] ?? '' ) !== ( $b[ $k ] ?? '' ) ? mypl_hg_c( 'vzhlad.plocha', MYPL_HG_CENY['plocha'] ) : 0;
	}
	foreach ( array( 'k' => 'kresba', 't' => 'napis' ) as $k => $druh ) {
		$e += isset( $nove[ $k ] ) && $nove[ $k ] !== ( $stare[ $k ] ?? '' ) ? mypl_hg_c( 'vzhlad.' . $druh, MYPL_HG_CENY[ $druh ] ) : 0;
	}
	foreach ( array_diff( $nove['x'] ?? array(), $stare['x'] ?? array() ) as $k ) {
		$e += mypl_hg_c( 'vyl.' . $k, MYPL_HG_VYL[ $k ] );
	}
	$mam = array_map( 'wp_json_encode', $stare['v'] ?? array() );
	foreach ( $nove['v'] ?? array() as $v ) {
		$k = array_search( wp_json_encode( $v ), $mam, true );
		if ( false === $k ) {
			$e += mypl_hg_c( 'vzhlad.' . $v['t'], MYPL_HG_CENY[ $v['t'] ] );
		} else {
			unset( $mam[ $k ] );
		}
	}
	return $e;
}

/**
 * Zmazaný alebo zamietnutý obrázok zmizne z krídel hráča, pri zamietnutí sa vráti, čo zaň zaplatil. Volá ho includes/znacky.php.
 * Zápis má podmienku na pôvodné údaje, aby sa neprepísalo, čo hráč medzitým uložil, a peniaze sa vrátili len raz.
 */
function mypl_hangar_znacka( $uid, $id, $vrat ) {
	for ( $i = 0; $i < 5; $i++ ) {
		wp_cache_delete( $uid, 'user_meta' ); // pri opakovaní treba čítať z databázy, nie z pamäte
		$bolo = (string) get_user_meta( $uid, 'mypl_hangar', true );
		$D    = mypl_hangar_data( $uid );
		$n    = 0;
		foreach ( $D['r'] as $k => $r ) {
			$v  = is_array( $r['d']['v'] ?? null ) ? $r['d']['v'] : array();
			$z  = array_values( array_filter( $v, fn( $q ) => 'obr' !== $q['t'] || (int) $q['k'] !== (int) $id ) );
			$n += count( $v ) - count( $z );
			if ( $z ) {
				$D['r'][ $k ]['d']['v'] = $z;
			} else {
				unset( $D['r'][ $k ]['d']['v'] );
			}
		}
		if ( ! $n ) {
			return;
		}
		if ( update_user_meta( $uid, 'mypl_hangar', wp_slash( (string) wp_json_encode( $D, JSON_UNESCAPED_UNICODE ) ), $bolo ) ) {
			if ( $vrat ) {
				mytn_na_ucet( $uid, $n * mypl_hg_c( 'vzhlad.obr', MYPL_HG_CENY['obr'] ), 'uprava', 'Vrátené za zamietnutý obrázok' );
			}
			return;
		}
	}
}
add_action( 'mytn_znacka_zloz', 'mypl_hangar_znacka', 10, 3 );

function mypl_hangar_rest( WP_REST_Request $q ) {
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$D   = mypl_hangar_data( $uid );
	$zle = fn( $t, $s = 400 ) => new WP_Error( 'hangar', $t, array( 'status' => $s ) );
	$ok  = fn( $co = array() ) => $co + array( 'hangar' => mypl_hangar_stav( $uid ), 'profil' => mytn_profil( $uid ) );
	$kod = is_string( $in['kod'] ?? null ) ? $in['kod'] : '';

	if ( 'stav' === $a ) {
		return $ok();
	}
	if ( 'kup' === $a ) {
		$id = is_string( $in['id'] ?? null ) ? $in['id'] : '';
		$r  = MYPL_HG_ROGALA[ $id ] ?? null;
		if ( ! $r ) {
			return $zle( 'Toto rogalo nie je v ponuke.' );
		}
		if ( count( $D['r'] ) >= MYPL_HG_MAX ) {
			return $zle( 'Hangár je plný, zmestí sa doň ' . MYPL_HG_MAX . ' rogál.', 409 );
		}
		$r[1] = (int) mypl_hg_c( 'rogalo.' . $id, $r[1] );
		if ( (int) ( $in['cena'] ?? -1 ) !== $r[1] ) {
			return $zle( 'Cena sa medzitým zmenila, obnov stránku.', 409 );
		}
		if ( ! mytn_zaplat( $uid, $r[1], 'vozidlo', 'Rogalo ' . $r[0] ) ) {
			return $zle( 'Na účte nemáš dosť peňazí.', 409 );
		}
		$kod            = 'r' . ( ++$D['n'] );
		$D['r'][ $kod ] = array( 'id' => $id, 'cena' => $r[1], 'cas' => time(), 'd' => array() );
		$D['vyb']       = $kod; // nové rogalo je hneď vybrané na lietanie
		if ( ! mypl_hangar_uloz( $uid, $D ) ) {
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
		return mypl_hangar_uloz( $uid, $D ) ? $ok() : $zle( 'Výber sa neuložil, skús to znova.', 500 );
	}
	if ( 'dym' === $a ) {
		$f   = mypl_dym_farba( $in['farba'] ?? '' );
		$eur = '' === $D['dym'] ? (int) mypl_hg_c( 'dym', MYPL_HG_DYM ) : 0;
		if ( $eur && ! MYPL_HG_DYM_VLETE ) {
			return $zle( 'Akrobatický dym ešte pripravujeme.', 409 );
		}
		if ( '' === $f ) {
			return $zle( 'Túto farbu dymu zvoliť nemôžeš, vyber inú.' );
		}
		if ( (int) ( $in['cena'] ?? -1 ) !== $eur ) {
			return $zle( 'Cena sa medzitým zmenila, obnov stránku.', 409 );
		}
		if ( $eur && ! mytn_zaplat( $uid, $eur, 'uprava', 'Akrobatický dym' ) ) {
			return $zle( 'Na účte nemáš dosť peňazí.', 409 );
		}
		$D['dym'] = $f;
		if ( ! mypl_hangar_uloz( $uid, $D ) ) {
			if ( $eur ) {
				mytn_na_ucet( $uid, $eur, 'uprava', 'Vrátené, dym sa neuložil' );
			}
			return $zle( $eur ? 'Dym sa nepodarilo uložiť, peniaze sú späť na účte. Skús to znova.' : 'Farba sa neuložila, skús to znova.', 500 );
		}
		return $ok( array( 'eur' => $eur ) );
	}
	if ( 'znacka' === $a && function_exists( 'mytn_znacka_pridaj' ) ) {
		$e = mytn_znacka_pridaj( $uid, $in['obr'] ?? '', $in['nazov'] ?? '' );
		return is_wp_error( $e ) ? $e : $ok( array( 'znacka' => $e ) );
	}
	if ( 'zmazznacku' === $a && function_exists( 'mytn_znacka_zmaz' ) ) {
		return mytn_znacka_zmaz( $uid, (int) ( $in['id'] ?? 0 ) ) ? $ok() : $zle( 'Tento obrázok nemáš.', 404 );
	}
	$r = $D['r'][ $kod ] ?? null;
	if ( in_array( $a, array( 'predaj', 'uprav', 'oprav' ), true ) && ( ! $r || ! isset( MYPL_HG_ROGALA[ $r['id'] ] ) ) ) {
		return $zle( 'Toto rogalo nemáš v hangári.', 404 );
	}
	if ( 'predaj' === $a ) {
		unset( $D['r'][ $kod ] );
		$D['vyb'] = $D['vyb'] === $kod ? 'klub' : $D['vyb'];
		if ( ! mypl_hangar_uloz( $uid, $D ) ) {
			return $zle( 'Predaj sa neuložil, skús to znova.', 500 );
		}
		$eur = max( 0, (int) round( $r['cena'] * mypl_hg_c( 'vykup', 100 * MYPL_HG_VYKUP ) / 100 ) - array_sum( mypl_hangar_casti( $r ) ) ); // neopravené rogalo sa predá lacnejšie
		mytn_na_ucet( $uid, $eur, 'predaj', 'Rogalo ' . MYPL_HG_ROGALA[ $r['id'] ][0] );
		return $ok( array( 'eur' => $eur ) );
	}
	if ( 'oprav' === $a ) {
		$c   = mypl_hangar_casti( $r );
		$co  = $in['co'] ?? null; // null = všetko
		$eur = null === $co ? array_sum( $c ) : ( is_int( $co ) ? $c[ $co ] ?? 0 : 0 );
		if ( ! $eur ) {
			return $zle( 'Nie je čo opravovať.', 409 );
		}
		if ( (int) ( $in['cena'] ?? -1 ) !== $eur ) {
			return $zle( 'Oprava stojí ' . number_format( $eur, 0, ',', ' ' ) . ' €. Potvrď ju znova.', 409 );
		}
		if ( ! mytn_zaplat( $uid, $eur, 'oprava', 'Rogalo ' . MYPL_HG_ROGALA[ $r['id'] ][0] ) ) {
			return $zle( 'Na účte nemáš dosť peňazí.', 409 );
		}
		$op = mypl_hangar_op( $r );
		foreach ( null === $co ? array_keys( $op ) : array( $co ) as $i ) {
			$op[ $i ] = 0;
		}
		$D['r'][ $kod ]['op'] = $op;
		if ( ! mypl_hangar_uloz( $uid, $D ) ) {
			mytn_na_ucet( $uid, $eur, 'oprava', 'Vrátené, oprava sa neuložila' );
			return $zle( 'Oprava sa neuložila, peniaze sú späť na účte. Skús to znova.', 500 );
		}
		return $ok( array( 'eur' => $eur ) );
	}
	if ( 'uprav' === $a ) {
		$d = is_array( $in['d'] ?? null ) ? $in['d'] : array();
		foreach ( array( 't', 'm' ) as $k ) {
			if ( is_string( $d[ $k ] ?? null ) && ! mytn_text_slusny( $d[ $k ] ) ) {
				return $zle( 'Tento nápis na rogalo nepatrí, zvoľ iný.' );
			}
		}
		foreach ( is_array( $d['v'] ?? null ) ? $d['v'] : array() as $v ) {
			if ( is_string( $v['w'] ?? null ) && ! mytn_text_slusny( $v['w'] ) ) {
				return $zle( 'Tento nápis na rogalo nepatrí, zvoľ iný.' );
			}
		}
		$stare  = is_array( $r['d'] ?? null ) ? $r['d'] : array();
		$d['x'] = array_merge( is_array( $d['x'] ?? null ) ? $d['x'] : array(), $stare['x'] ?? array() ); // raz kúpené ostáva
		$nove   = mypl_hangar_clean( $d, $r['id'] );
		$nove   = function_exists( 'mytn_znacky_len_moje' ) ? mytn_znacky_len_moje( $uid, $nove ) : $nove;
		if ( strlen( (string) wp_json_encode( $nove['v'] ?? array() ) ) > MYPL_HG_KRESBA_B ) {
			return $zle( 'Na krídle je príliš veľa spreja, niektorú vrstvu zmaž.' );
		}
		$eur    = mypl_hangar_cena( $stare, $nove );
		if ( (int) ( $in['cena'] ?? -1 ) !== $eur ) {
			return $zle( 'Úprava stojí ' . number_format( $eur, 0, ',', ' ' ) . ' €. Skontroluj ju a potvrď znova.', 409 );
		}
		if ( ! mytn_zaplat( $uid, $eur, 'uprava', 'Rogalo ' . MYPL_HG_ROGALA[ $r['id'] ][0] ) ) {
			return $zle( 'Na účte nemáš dosť peňazí.', 409 );
		}
		$D['r'][ $kod ]['d'] = $nove;
		if ( ! mypl_hangar_uloz( $uid, $D ) ) {
			mytn_na_ucet( $uid, $eur, 'uprava', 'Vrátené, úprava sa neuložila' );
			return $zle( 'Úprava sa neuložila, peniaze sú späť na účte. Skús to znova.', 500 );
		}
		return $ok( array( 'eur' => $eur ) );
	}
	return $zle( 'Neznáma akcia.' );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-planes/v1', '/hangar', array(
		'methods'             => 'POST',
		'permission_callback' => fn() => is_user_logged_in() && function_exists( 'mytn_planes_smie' ) && mytn_planes_smie(), // kým je hra zavretá, nakupuje len správca
		'callback'            => fn( $q ) => function_exists( 'mytn_rest_po_jednom' ) && function_exists( 'mytn_zaplat' ) ? mytn_rest_po_jednom( $q, 'mypl_hangar_rest' ) : new WP_Error( 'hangar', 'Hangár potrebuje doplnok My Trains.', array( 'status' => 503 ) ), // kúpy a predaje jedného hráča idú po jednej
	) );
} );
