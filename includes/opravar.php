<?php
/**
 * My Trains: šesť opravárskych misií v stanici Liptovský Mikuláš. Otvoria sa tomu, kto má v stanici podiel, vo dvojici stačí podiel jedného z hráčov.
 * Prvé tri sú pre jedného, ďalšie tri pre dvoch: jeden vedie vlak, druhý je vozmajster. V misii pre dvoch dostanú obaja celú odmenu.
 * Úlohy vozmajstra stráži ten istý kód ako úlohy Domina (includes/karci.php), texty sú v src/karci.js a data/misie-mikulas.json.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_OPRAVAR       = array( 'hmik1', 'hmik2', 'hmik3', 'hmik4', 'hmik5', 'hmik6' );
const MYTN_OPRAVAR_DVAJA = array( 'hmik4', 'hmik5', 'hmik6', 'hzvo5', 'hcie5', 'hcad4', 'hmag3', 'hnmv1', 'hnms1', 'hpst3', 'hkon3', 'hpbs3', 'hkub4', 'hsuc3', 'hvru1', 'hvko2', 'hpez3', 'htrn3', 'hkov3', 'hskl3', 'hrac3', 'hboh3', 'hdyn4', 'hnmt3' ); // hpez3 patrí drevárskemu závodu v Pezinku (includes/pezinok.php), hpbs3 patrí skladu dreva v Považskej Bystrici (includes/sklad-pb.php), hzvo5 patrí Zvolenu (includes/pancier.php), hcie5 Čiernej nad Tisou (includes/cierna.php), hcad4 Čadci (includes/cadca.php), hmag3 Magnezitke (includes/magnezitka.php), hpst3 strojárskemu areálu v Považskej Bystrici (includes/strojarne.php), hkon3 prekladisku v Žiline (includes/prekladisko.php), hkub4 depám pri Trenčíne (includes/depa-trencin.php), hvru1 opravovniam vo Vrútkach (includes/opravovne.php), htrn3 opravovni v Trnave (includes/trnava.php), hkov3 a hskl3 závodom na západe Trnavy (includes/trnava-zapad.php), prácu vozmajstra má rovnakú

/** Prečo misia ešte nie je otvorená, prázdne = je. */
function mytn_opravar_preco( $uid, $id = null ) {
	if ( null === $id ) { // počas nahrávania volá ešte starší karci.php, ten posiela len misiu
		$id  = $uid;
		$uid = get_current_user_id();
	}
	return in_array( $id, MYTN_OPRAVAR, true ) && ! mytn_misie_podiel_dvojice( $uid, 'Liptovský Mikuláš' ) ? 'Opravárske misie sa odomknú kúpou podielu v stanici Liptovský Mikuláš. Vo dvojici stačí, že ho má jeden z vás.' : '';
}

/** Misiu pre dvoch smie prijať len vodič, s ktorým ide vozmajster. */
function mytn_opravar_sam( $uid, $id, $now ) {
	if ( ! in_array( $id, MYTN_OPRAVAR_DVAJA, true ) ) {
		return '';
	}
	$d = mytn_spol( $uid, $now );
	return $d && 'vozmajster' === $d['rola'] && $d['vodic'] === $uid ? '' : 'Táto misia je pre dvoch. Na Mape klikni na hráča a pozvi ho do misie.';
}
