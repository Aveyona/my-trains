<?php
/**
 * My Trains: šesť misií dvoch areálov v Novom Meste nad Váhom, výhybkáreň (data/misie-vyhybkaren.json) a obilné silo (data/misie-nove-mesto-silo.json). História je v data/historia.json.
 * Komu sa ukážu, hovorí pole mis pri podniku v data/priemysel.json. Výhybka pre rýchlu trať a Voda siaha k stanici sú len pre dvoch (MYTN_OPRAVAR_DVAJA v includes/opravar.php), ostatné idú aj samostatne. Druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_NM    = array( 'hnmv1', 'hnmv2', 'hnmv3', 'hnms1', 'hnms2', 'hnms3' );
const MYTN_NM_ST = 'Nové Mesto nad Váhom';

/** Misie v spoločnom zozname staníc, každý areál zvlášť. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	foreach ( array( 'hnmv' => 'Výhybkáreň Nové Mesto', 'hnms' => 'Obilné silo Nové Mesto' ) as $kod => $nazov ) {
		$m = array();
		foreach ( MYTN_NM as $id ) {
			if ( str_starts_with( $id, $kod ) && ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
				$e   = (int) $H[ $id ]['eur'];
				$dv  = in_array( $id, MYTN_OPRAVAR_DVAJA, true );
				$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Je pre dvoch, na Mape si pozvi hráča.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster.' ) . ' Celú odmenu dostanete obaja.', 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_NM_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
			}
		}
		if ( $m ) {
			$o[] = array( 'st' => MYTN_NM_ST, 'n' => $nazov, 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
		}
	}
	return $o;
} );

/** Kroky misií, ktoré plní sám vodič za jazdy. Pomocník ich nerobí a do jeho úloh sa nerátajú, rovnako v src/nove-mesto.js. */
const MYTN_NM_VODIC = array( 'nprevys', 'npravdy', 'nfot1', 'nfot2', 'nfot3', 'npena', 'nklici' );
