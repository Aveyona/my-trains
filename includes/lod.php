<?php
/**
 * My Trains: lístok na výletnú loď po Liptovskej Mare. Predáva sa v stanici Liptovské Vlachy, loď pláva po celý rok (src/lod.js).
 * Koniec platnosti v ms je v user meta mytn_listok_lod. Za plavbu nie je odmena, lístok len stojí peniaze.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_LOD = array( 'eur' => 12, 'hod' => 2 ); // cena ako skutočná hodinová plavba, platnosť v hodinách

/** Akcia lodlistok: s kup = 1 kúpi lístok, bez neho len povie cenu a koľko ms ešte platí. Platný lístok sa druhýkrát nekupuje. */
function mytn_lod_rest( $uid, $in, $now ) {
	$do = (int) get_user_meta( $uid, 'mytn_listok_lod', true );
	$o  = array( 'ok' => true, 'eur' => MYTN_LOD['eur'], 'hod' => MYTN_LOD['hod'] );
	if ( empty( $in['kup'] ) || $do > $now ) {
		return $o + array( 'zost' => max( 0, $do - $now ) );
	}
	mytn_profil_zaloz( $uid );
	if ( ! mytn_zaplat( $uid, MYTN_LOD['eur'], 'ine', 'Lístok na loď Liptovská Mara' ) ) {
		return new WP_Error( 'lod', 'Na lístok nemáš dosť peňazí.', array( 'status' => 409 ) );
	}
	update_user_meta( $uid, 'mytn_listok_lod', (string) ( $now + MYTN_LOD['hod'] * 3600000 ) );
	return $o + array( 'zost' => MYTN_LOD['hod'] * 3600000, 'profil' => mytn_profil( $uid ) );
}
