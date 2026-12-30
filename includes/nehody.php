<?php
/**
 * My Trains: miesto nehody na trati v polohe hráča, aby záchranárov a hasičov videli aj ostatní. Vinu a tresty rieši includes/rozhodca.php.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Miesto nehody v polohe hráča: [dĺžka, šírka, druh, natočenie, prípadne model, farba, semeno a tvar vraku], vidia ho ostatní hráči. */
function mytn_nehoda_clean( $p ) {
	if ( ! is_array( $p ) || ! isset( $p[0], $p[1] ) || ! is_numeric( $p[0] ) || ! is_numeric( $p[1] ) ) {
		return null;
	}
	$o = array( round( max( 16, min( 23, (float) $p[0] ) ), 6 ), round( max( 47, min( 50, (float) $p[1] ) ), 6 ), max( 0, min( 5, (int) ( is_numeric( $p[2] ?? null ) ? $p[2] : 0 ) ) ), round( max( -7, min( 7, is_numeric( $p[3] ?? null ) ? (float) $p[3] : 0 ) ), 2 ) );	if ( count( $p ) < 11 ) {
		return $o;
	}
	foreach ( array( array( 0, 22, 0 ), array( 0, 16777215, 0 ), array( 0, 9972, 0 ), array( -1, 1, 2 ), array( -1, 1, 2 ), array( -8, 8, 2 ), array( 0, 1, 2 ) ) as $i => $q ) { // model auta, farba, semeno a tvar vraku
		$v   = $p[ $i + 4 ] ?? 0;
		$v   = round( max( $q[0], min( $q[1], is_numeric( $v ) ? (float) $v : 0 ) ), $q[2] );
		$o[] = $q[2] ? $v : (int) $v;
	}
	return $o;
}
