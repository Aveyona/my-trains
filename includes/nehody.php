<?php
/**
 * My Trains: miesto nehody na trati v polohe hráča, aby záchranárov a hasičov videli aj ostatní. Vinu a tresty rieši includes/rozhodca.php.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Miesto nehody v polohe hráča: [dĺžka, šírka, druh, natočenie], vidia ho ostatní hráči. */
function mytn_nehoda_clean( $p ) {
	if ( ! is_array( $p ) || ! isset( $p[0], $p[1] ) || ! is_numeric( $p[0] ) || ! is_numeric( $p[1] ) ) {
		return null;
	}
	return array( round( max( 16, min( 23, (float) $p[0] ) ), 6 ), round( max( 47, min( 50, (float) $p[1] ) ), 6 ), max( 0, min( 5, (int) ( is_numeric( $p[2] ?? null ) ? $p[2] : 0 ) ) ), round( max( -7, min( 7, is_numeric( $p[3] ?? null ) ? (float) $p[3] : 0 ) ), 2 ) );
}
