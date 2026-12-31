<?php
/**
 * My Trains: misie z Leopoldova (data/misie-leopoldov.json z liehovaru a síl, data/misie-vaznica.json s väzňami, história v data/historia.json).
 * Dostane ich majiteľ podniku (pole mis v data/priemysel.json, kúpu aj limitu raz za deň stráži spoločný kód). Misie s väzňami sú len pre dvoch a na čas, druhý hráč je dozorca (includes/karci.php), po termíne nie je odmena.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_LEOPOLDOV    = array( 'hleo1', 'hleo2', 'hleo3' );
const MYTN_VAZ_CAS      = array( 'hvaz1' => 30, 'hvaz2' => 35, 'hvaz3' => 25, 'hvaz4' => 50 ); // termín v minútach, rovnaký je vo VAZ_CAS v src/leopoldov-ulohy.js
const MYTN_LEO_VODIC    = array( 'leoatr', 'leohes', 'leokm1', 'leokm2', 'vazspev', 'vazkm', 'vazkm2' ); // úlohy samotného rušňovodiča, rovnaké sú v src/leopoldov-ulohy.js
const MYTN_LEOPOLDOV_ST = 'Leopoldov';

/** Termín misie s väzňami v minútach, 0 = iná misia. */
function mytn_vaz_cas( $id ) {
	return (int) ( MYTN_VAZ_CAS[ $id ] ?? 0 );
}

/** Prečo sa misia teraz nedá začať: misia s väzňami potrebuje druhého hráča. V ponuke sa ukáže aj bez neho. */
function mytn_vaz_prijat( $uid, $id, $now ) {
	if ( ! mytn_vaz_cas( $id ) ) {
		return '';
	}
	$d = mytn_spol( $uid, $now );
	return $d && mytn_spol_volna( $d ) && (int) $d['vodic'] === (int) $uid ? '' : 'Túto misiu nemôžeš hrať sám, niekto musí dávať pozor na väzňov. Pozvi druhého hráča do misie: Karta rušňovodiča, Spolujazdci, alebo klikni na hráča na Mape. Keď pozvánku prijme, spusti misiu znova.';
}

/** Termín misie s väzňami v ms, ostatným ostane $plan. Navyše sú 3 minúty na odchod a pomalší rušeň má pomerne viac, rovnako mytn_far_plan (includes/farmy.php) a limitMisie (src/farmy-misia.js). */
function mytn_vaz_plan( $id, $chce, $now, $plan, $vmax = 0 ) {
	$l = (int) round( mytn_vaz_cas( $id ) * ( $vmax > 0 && $vmax < 80 ? 80 / $vmax : 1 ) ) * 60000;
	return $l ? max( $now + $l, min( $now + $l + 180000, (int) $chce ) ) : $plan;
}

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	foreach ( array( 'Areály v Leopoldove' => MYTN_LEOPOLDOV, 'Väznica Leopoldov' => array_keys( MYTN_VAZ_CAS ) ) as $n => $L ) {
		$m = array();
		foreach ( $L as $id ) {
			if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
				$e   = (int) $H[ $id ]['eur'];
				$c   = mytn_vaz_cas( $id );
				$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $c ? " Misia je len pre dvoch a na čas, máte na ňu $c minút. Druhého hráča pozvi na Mape ako dozorcu, celú odmenu dostanete obaja." : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ), 'hraci' => $c ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_LEOPOLDOV_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
			}
		}
		if ( $m ) {
			$o[] = array( 'st' => MYTN_LEOPOLDOV_ST, 'n' => $n, 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
		}
	}
	return $o;
} );
