<?php
/**
 * My Trains: tri misie z areálu bývalej Magnezitky v Ťahanovciach (data/misie-magnezitka.json, história v data/historia.json).
 * Odomkne ich kúpa areálu, každá ide raz za deň (includes/misie-majetok.php). Prvé dve idú samostatne aj vo dvojici, Hore na úvrať je len pre dvoch (MYTN_OPRAVAR_DVAJA v includes/opravar.php). Druhý hráč je vozmajster (includes/karci.php), obaja majú celú odmenu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_MAGNEZIT    = array( 'hmag1', 'hmag2', 'hmag3' );
const MYTN_MAGNEZIT_ST = 'Košice';

/** Misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H  = mytn_misie_moje()['hlavne'];
	$ob = mytn_obtiaznosti() ?: array( 1 );
	$uz = mytn_hlavne_hotove( get_current_user_id() );
	$m  = array();
	foreach ( MYTN_MAGNEZIT as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$dv  = in_array( $id, MYTN_OPRAVAR_DVAJA, true );
			$e   = (int) $H[ $id ]['eur'];
			$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'] . ( $dv ? ' Je pre dvoch, na Mape klikni na hráča a pozvi ho. Celú odmenu dostanete obaja.' : ' Môžeš ísť sám alebo si na Mape pozvi hráča, bude vozmajster, celú odmenu dostanete obaja.' ), 'hraci' => $dv ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => ! empty( $uz[ $id ] ) ) + ( MYTN_MAGNEZIT_ST === $H[ $id ]['zac'] ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
		}
	}
	if ( $m ) {
		$o[] = array( 'st' => MYTN_MAGNEZIT_ST, 'n' => 'Magnezitka Ťahanovce', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => $m );
	}
	return $o;
} );

/** Koniec v areáli je od stanice Košice ďalej než 2,5 km, preto sa príchod overuje pri ňom: id => stanica podľa mytn_stanice_siet(). Trenčín a Zlatovce sú od seba len 2 km, r = do koľkých km od konca musí vlak byť, aby sa misia nevyplatila už na začiatku. */
const MYTN_AREAL_KONIEC = array( 'hmag2' => array( 'Magnezitka Ťahanovce', 212604804, 487498182 ), 'hmag3' => array( 'Magnezitka Ťahanovce', 212606768, 487522527 ), 'hkub1' => array( 'Dolné depo pri Trenčíne', 180758194, 488878400 ), 'hkub3' => array( 'Trenčín-Zlatovce', 180227447, 489006446, 'r' => 1.2 ), 'htep1' => array( 'Tepláreň Košice', 212720743, 486948873 ), 'htep3' => array( 'Tepláreň Košice', 212714126, 486989017 ) );
