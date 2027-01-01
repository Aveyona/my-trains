<?php
/**
 * My Trains: tri vlakové misie letísk (data/misie-letiska-2.json). Celé sa odjazdia vlakom do stanice pri letisku a rozhoduje, či vlak príde pred odletom.
 * Odomkne ich kúpa letiska. Kto príde po odlete, dostane tretinu odmeny, misia sa nezapíše a dá sa ísť hneď znova. V hre je to src/let-vlak.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** misia => letisko a rez = minúty od príchodu podľa rozpisu do odletu, rovnako ako LETY v src/let-vlak.js */
const MYTN_LEV = array(
	'hlev1' => array( 'let' => 'bratislava', 'rez' => 1 ),
	'hlev2' => array( 'let' => 'kosice', 'rez' => 3 ),
	'hlev3' => array( 'let' => 'poprad', 'rez' => 2 ),
);
const MYTN_LEV_CAK = 20; // minút zdržania, ktoré hráč nezavinil (úlohy misie, nehoda iného), najviac

/** Prišiel vlak až po odlete? $mes = meškanie v minútach podľa servera, $in['cak'] = zdržanie z hry v sekundách. */
function mytn_lev_usiel( $id, $mes, $in ) {
	return isset( MYTN_LEV[ $id ] ) && $mes - min( MYTN_LEV_CAK, intdiv( mytn_cele( $in['cak'] ?? 0, 0, 3600 ), 60 ) ) > MYTN_LEV[ $id ]['rez'];
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || ! isset( MYTN_LEV[ $id ] ) ) {
		return $pre;
	}
	$l = MYTN_LEV[ $id ]['let'];
	foreach ( mytn_let_prehlad() as $r ) {
		if ( $r->letisko === $l && (int) $r->user_id === (int) $uid ) {
			return '';
		}
	}
	return 'Odomkne sa kúpou letiska v časti Moje impérium: ' . MYTN_LETISKA[ $l ]['n'] . '.';
}, 10, 3 );

/** Misie v spoločnom zozname. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H   = mytn_misie_moje()['hlavne'];
	$uid = get_current_user_id();
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	foreach ( MYTN_LEV as $id => $q ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'];
			$o[] = array( 'st' => $H[ $id ]['zac'], 'n' => 'Misie letísk', 'kde' => 'Hrať online', 'typ' => 'specialna', 'kup' => null, 'nema' => 1, 'm' => array( array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'], 'hraci' => 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) ) );
		}
	}
	return $o;
} );
