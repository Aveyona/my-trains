<?php
/**
 * My Trains: tresty za zavinené nehody. Pokuta, strata XP a trestné body; pri 12 bodoch je preukaz na 24 hodín pozastavený.
 * Stav hráča je v user meta mytn_tresty: b = body, t = kedy naposledy pribudli, k = km v misiách v tej chvíli, s = dokedy je preukaz pozastavený,
 * o = oprávnenia, ktoré hráč mal (pre stratu XP sa neodoberajú), e = pokuty spolu, z = koľko z nich bolo za zrážku vlakov,
 * h = posledná vyšetrená zrážka vlakov, r = jej trest.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** čo => array( pokuta v €, strata XP, trestné body ). Jediné miesto s hodnotami. */
const MYTN_TRESTY = array(
	'auto'     => array( 4000, 300, 3 ),
	'zarazadlo' => array( 4000, 300, 3 ), // prerazené zarážadlo na konci koľaje
	'vykol'    => array( 4000, 300, 3 ), // vykoľajenie elektrárne v zákrute na úzkych koľajach
	'traktor'  => array( 4000, 300, 3 ),
	'motorka'  => array( 5000, 400, 4 ),
	'nakladne' => array( 5000, 400, 4 ),
	'autobus'  => array( 7000, 500, 5 ),
	'clovek'   => array( 8000, 600, 6 ),
	'vlak'     => array( 10000, 800, 6 ), // iný vlak alebo odstavené vozne
	'utek'     => array( 6000, 300, 3 ), // navyše za odchod z miesta nehody
	'stoj'     => array( 0, 0, 2 ), // navyše, keď vlak prešiel návestidlo Stoj
);
const MYTN_TB_MAX = 12; // pri toľkých bodoch sa preukaz pozastaví, viac ich hráč nemá
const MYTN_TB_PO  = 6; // toľko ich ostane po pozastavení
const MYTN_TB_STOP = 86400000; // ms, na ako dlho sa preukaz pozastaví
const MYTN_TB_KM  = 100; // jeden bod zmizne za toľko km v dokončených misiách bez zavinenej nehody
const MYTN_TB_SPOLU = 60000; // ms, tresty tak blízko po sebe sú jedna nehoda (vlak zrazí človeka a hneď narazí do vlaku): body platia len za ten prísnejší
const MYTN_TB_CAS = 604800000; // a jeden za toľko ms bez zavinenej nehody
const MYTN_TB_SMIE = array( 'osobak', 'servis' ); // čo smie viesť hráč s pozastaveným preukazom, rovnako v src/misie.js

function mytn_tresty_stav( $uid ) {
	$s = json_decode( (string) get_user_meta( $uid, 'mytn_tresty', true ), true );
	return ( is_array( $s ) ? $s : array() ) + array( 'b' => 0, 't' => 0, 'k' => 0, 's' => 0, 'o' => array(), 'e' => 0, 'z' => 0 );
}

/** Trestné body teraz, pre hru: b = body, s = dokedy je preukaz pozastavený (0 = nie je), e a z pre súčet pokút na karte. */
function mytn_tresty( $uid, $km, $now = 0 ) {
	$now = $now ? $now : (int) round( microtime( true ) * 1000 );
	$s   = mytn_tresty_stav( $uid );
	$o   = array( 'b' => (int) $s['b'], 's' => 0, 'e' => (int) $s['e'], 'z' => (int) $s['z'] );
	$t   = (int) $s['t'];
	if ( $s['s'] > $now ) {
		$o['s'] = (int) $s['s'];
		return mytn_rv_stav( $uid, $o, $now );
	}
	if ( $s['s'] ) {
		$o['b'] = min( MYTN_TB_PO, $o['b'] ); // správca mohol body medzitým ubrať
		$t      = (int) $s['s'];
	}
	$o['b'] = max( 0, $o['b'] - (int) floor( max( 0, $now - $t ) / MYTN_TB_CAS ) - (int) floor( max( 0, $km - (int) $s['k'] ) / MYTN_TB_KM ) );
	return mytn_rv_stav( $uid, $o, $now );
}

/** Strhne peniaze a XP, nikdy nie pod nulu. Oprávnenia, ktoré hráč dovtedy získal, si predtým zapamätá. */
function mytn_strhni( $uid, $eur, $xp, $popis = '' ) {
	global $wpdb;
	$t   = $wpdb->prefix . 'mytn_profil';
	$s   = mytn_tresty_stav( $uid );
	$mam = (int) $wpdb->get_var( $wpdb->prepare( "SELECT xp FROM $t WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	foreach ( mytn_kariera( $uid, mytn_uroven( $mam ) ) as $q ) {
		if ( $q['ma'] && ! in_array( $q['id'], $s['o'], true ) ) {
			$s['o'][] = $q['id'];
		}
	}
	update_user_meta( $uid, 'mytn_tresty', wp_slash( wp_json_encode( $s ) ) );
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET xp = IF(xp > %d, xp - %d, 0) WHERE user_id = %d", $xp, $xp, $uid ) ); // phpcs:ignore WordPress.DB
	mytn_z_uctu( $uid, $eur, 'pokuta', $popis );
}

/** Potrestá vinníka: $co = koho alebo čo zrazil, $hav = číslo havárie vlakov, $dych = dôvody pozitívnej dychovej skúšky alebo null (includes/dychova-skuska.php). Vráti pokutu, XP, trestné body s dôvodmi a stav po treste. */
function mytn_potrestaj( $uid, $co, $utek, $stoj, $now, $hav = 0, $dych = null ) {
	global $wpdb;
	$n = mytn_rv_nast();
	$d = array( array( 'nehoda', 'posun' === $co ? array( $n['peur'], $n['pxp'], $n['pb'] ) : MYTN_TRESTY[ $co ] ) );
	if ( $utek ) {
		$d[] = array( 'útek z miesta', MYTN_TRESTY['utek'] );
	}
	if ( $stoj ) {
		$d[] = array( 'návestidlo Stoj', MYTN_TRESTY['stoj'] );
	}
	$s   = mytn_tresty_stav( $uid );
	$vyn = mytn_rv_vynimka( mytn_rv( $uid ), $now );
	if ( $now - (int) ( $s['dt'] ?? 0 ) < MYTN_DYCH_PLATI ) { // druhá zrážka tej istej nehody, skúška sa trestá raz
		$dych = null;
	}
	if ( $dych ) {
		$d[] = array( 'pozitívna dychová skúška', array( $d[0][1][0], 0, 0 ) );
	}
	$sum = function ( $i ) use ( $d ) {
		return array_sum( array_map( function ( $q ) use ( $i ) {
			return $q[1][ $i ];
		}, $d ) );
	};
	mytn_strhni( $uid, $sum( 0 ), $sum( 1 ), 'Zavinená nehoda' );
	$km  = (int) $wpdb->get_var( $wpdb->prepare( "SELECT km FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$s   = mytn_tresty_stav( $uid ); // po strhnutí XP v ňom pribudli oprávnenia
	$ist = $now - (int) ( $s['nt'] ?? 0 ) < MYTN_TB_SPOLU; // tá istá nehoda, za ktorú už body má
	$uz  = $ist ? (int) $s['np'] : 0;
	$tb  = max( 0, $sum( 2 ) - $uz );
	$b   = min( MYTN_TB_MAX, mytn_tresty( $uid, $km, $now )['b'] + $tb );
	$poz = $s['s'] > $now ? (int) $s['s'] : 0;
	$nove = ( $dych || ( $tb && $b >= MYTN_TB_MAX ) ) && ! ( $ist && $poz ) && ! $vyn; // preukaz sa pozastaví teraz
	$stop = $dych && ! $vyn ? max( $poz, $now + MYTN_DYCH_STOP ) : ( $nove ? $now + MYTN_TB_STOP : $poz );
	$s   = array( 'b' => $b, 't' => $now, 'k' => $km, 's' => $stop, 'nt' => $ist ? (int) $s['nt'] : $now, 'np' => $uz + $tb, 'e' => $s['e'] + $sum( 0 ), 'z' => $s['z'] + ( 'vlak' === $co ? 1 : 0 ) ) + ( $dych ? array( 'dt' => $now ) : array() ) + $s;
	$r   = array( 'peniaze' => $sum( 0 ), 'xp' => $sum( 1 ), 'utek' => $utek ? MYTN_TRESTY['utek'][0] : 0, 'tb' => array( 'n' => $tb, 'd' => $uz ? array() : array_map( function ( $q ) {
		return array( $q[0], $q[1][2] );
	}, array_values( array_filter( $d, fn( $q ) => $q[1][2] > 0 ) ) ), 'b' => $b, 's' => $vyn ? 0 : $s['s'] ) );
	if ( $dych ) {
		$r += array( 'dych' => $dych, 'dycheur' => $d[0][1][0], 'presk' => $vyn ? 0 : 1 );
	}
	if ( $hav ) {
		$s['h'] = $hav;
		$s['r'] = $r;
	}
	update_user_meta( $uid, 'mytn_tresty', wp_slash( wp_json_encode( $s ) ) );
	if ( $dych && ! $vyn ) {
		mytn_presk_zacni( $uid, $now );
	}
	mytn_rv_po_treste( $uid, $co, $r, $nove, $now );
	return $r;
}

/** Trest za haváriu vlakov pre tohto hráča, null = nemá žiadny. */
function mytn_trest_hav( $uid, $id ) {
	$s = mytn_tresty_stav( $uid );
	return (int) $id === (int) ( $s['h'] ?? 0 ) ? $s['r'] : null;
}

/** null, keď hráč smie viesť vlak alebo úlohu tohto druhu, inak chyba o pozastavenom preukaze. */
function mytn_preukaz_chyba( $uid, $druh ) {
	$vyc = mytn_vycvik_chyba( $uid, $druh );
	if ( $vyc ) {
		return $vyc;
	}
	$now = (int) round( microtime( true ) * 1000 );
	$t   = mytn_tresty( $uid, 0, $now );
	$ms  = $t['s'] - $now;
	$pol = $ms <= 0 && empty( $t['pr'] ) && ! in_array( $druh, MYTN_TB_SMIE, true ) ? mytn_pol_preukaz_do( $uid ) - $now : 0; // odobral ho policajt, body s tým nemajú nič
	if ( $pol > 0 ) {
		$min = (int) ceil( $pol / 60000 );
		return new WP_Error( 'preukaz', sprintf( 'Preukaz rušňovodiča ti policajt odobral ešte na %d h %d min. Dovtedy môžeš viesť osobné vlaky, opravovať trať a jazdiť voľne.', intdiv( $min, 60 ), $min % 60 ), array( 'status' => 403 ) );
	}
	if ( ! empty( $t['ps'] ) ) {
		return new WP_Error( 'preukaz', 'Najprv potrebuješ povolenie vyšetrovne v Pezinku. Otvoríš ju v hlavnom menu pri svojom profile. Dovtedy nemôžeš viesť vlak online, voľná jazda ti ostáva.', array( 'status' => 403 ) );
	}
	if ( ( $ms <= 0 && empty( $t['pr'] ) ) || in_array( $druh, MYTN_TB_SMIE, true ) ) {
		return null;
	}
	if ( $ms <= 0 ) {
		return new WP_Error( 'preukaz', 'Preukaz rušňovodiča dostaneš späť až po preskúšaní. Urobíš ho v časti Výcvik. Dovtedy môžeš viesť osobné vlaky, opravovať trať a jazdiť voľne.', array( 'status' => 403 ) );
	}
	$min = (int) ceil( $ms / 60000 );
	return new WP_Error( 'preukaz', sprintf( 'Preukaz rušňovodiča máš pozastavený ešte %d h %d min. Dovtedy môžeš viesť osobné vlaky, opravovať trať a jazdiť voľne.', intdiv( $min, 60 ), $min % 60 ), array( 'status' => 403 ) );
}
