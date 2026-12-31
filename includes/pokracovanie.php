<?php
/**
 * My Trains: pokračovanie rozohratej misie po obnovení stránky (src/pokracovanie.js).
 * Hra si priebeh pamätá sama, server len potvrdí, že tá istá misia ešte beží, a vráti, čo určuje on: začiatok z, obtiažnosť, druhého hráča, krok a koľko času už prešlo.
 * Nič sa tým nezačína odznova: začiatok, časový limit, denný pokus, chyby aj odmena ostávajú, ako boli. Kto misiu skončil, prehral alebo dostal odmenu, pokračovať nemôže.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Nočné misie pešo: [ funkcia s rozohratou misiou, funkcia s misiou druhého hráča, meta misie, meta hráča ]. Ďalšie sa pridajú filtrom mytn_pokracovanie_noc. */
function mytn_pokr_nocne() {
	return (array) apply_filters( 'mytn_pokracovanie_noc', array(
		'drez'  => array( 'mytn_drez_noc', 'mytn_drez_noc_druhy', 'mytn_dreznoc', 'mytn_drez_stav' ),
		'para'  => array( 'mytn_para_noc', 'mytn_para_druhy', 'mytn_paranoc', 'mytn_para_stav' ),
		'vyk'   => array( 'mytn_vykres_noc', 'mytn_vykres_druhy', 'mytn_vyknoc', 'mytn_vykres_stav' ),
		'kocka' => array( 'mytn_kocka_noc', 'mytn_kocka_druhy', 'mytn_kockanoc', 'mytn_kocka_stav' ),
	) );
}

/** Rozohratá nočná misia $druh so začiatkom $z, alebo null. */
function mytn_pokr_noc( $uid, $druh, $z, $now ) {
	$f = mytn_pokr_nocne()[ $druh ] ?? null;
	if ( ! $f || ! function_exists( $f[0] ) ) {
		return null;
	}
	$n = $f[0]( $uid, $now );
	if ( ! $n || (int) $n['z'] !== $z ) {
		return null;
	}
	$o = ! empty( $n['o'] ); // výsledok od druhého hráča si hra vyzdvihne hneď po návrate
	if ( ! $o && ! empty( $n['vedie'] ) && (int) ( $f[3]( $uid )['z'] ?? 0 ) !== $z ) {
		return null;
	}
	$e = $n['p'] ? $f[1]( $uid, $n, $now ) : null;
	if ( ! $o && empty( $n['vedie'] ) && ! $e ) { // vodič medzitým misiu ukončil
		return null;
	}
	if ( ! $o ) {
		update_user_meta( $uid, $f[2], array( 'c' => $now ) + $n ); // druhý hráč vidí, že sa vraciam
	}
	return array( 'z' => $z, 'ob' => (string) ( $n['ob'] ?? '' ), 'vedie' => empty( $n['vedie'] ) ? 0 : 1, 'druhy' => $n['p'] ? mytn_meno( (int) $n['p'] ) : '' );
}

/** Akcia pokr: druh misie a jej začiatok z. */
function mytn_pokr_rest( $uid, $in, $now ) {
	$druh = is_string( $in['druh'] ?? null ) ? $in['druh'] : '';
	$z    = (int) ( is_numeric( $in['z'] ?? null ) ? $in['z'] : 0 );
	$o    = mytn_pokr_noc( $uid, $druh, $z, $now );
	if ( ! $o && 'bana' === $druh ) {
		$d = mytn_bm_ide( $uid, $now );
		if ( $d && (int) $d['z'] === $z ) {
			$o = array( 'bana' => (array) apply_filters( 'mytn_bana_pre', mytn_bm_pre( $uid, $d, $now ), $uid, $d, $now ) );
		} elseif ( ! $d ) {
			$o = mytn_bm_odovzdaj( $uid ); // druhý hráč misiu medzitým dokončil, odmena čaká
		}
	} elseif ( ! $o && 'pol' === $druh ) {
		$j = mytn_pm_meta( $uid, 'mytn_pm_jazda' );
		if ( $j && (int) $j['od'] === $z && isset( MYTN_PM[ $j['m'] ] ) && $j['od'] >= $now - MYTN_PM_CAS ) {
			$o = array( 'r' => mytn_pm_popis( $j['m'], $j['P'] ), 'i' => (int) $j['i'], 'ubeh' => $now - $j['od'] );
		}
	} elseif ( ! $o && 'let' === $druh ) {
		$j = mytn_lej_meta( $uid, 'mytn_let_jazda' );
		if ( $j && (int) $j['od'] === $z && $j['od'] >= $now - MYTN_LEJ_JAZDA ) {
			$o = array( 'r' => mytn_lej_popis( $j ), 'i' => (int) $j['i'], 'ubeh' => $now - $j['od'] );
		}
	} elseif ( ! $o && 'rogalo' === $druh ) {
		$j = mytn_lej_meta( $uid, 'mytn_rogalo' );
		if ( $j && (int) $j['od'] === $z && isset( MYTN_LIS_MISIE[ $j['m'] ] ) && $j['od'] >= $now - MYTN_LIS_NAJ ) {
			$o = array( 'r' => mytn_lis_popis( $j ), 'i' => (int) $j['i'], 'ubeh' => $now - $j['od'] );
		}
	}
	$o = apply_filters( 'mytn_pokracovanie', $o, $uid, $druh, $z, $now );
	return $o ? $o : new WP_Error( 'misia', 'Táto misia už skončila alebo jej vypršal čas. Môžeš ju začať znova.', array( 'status' => 409 ) );
}
