<?php
/**
 * My Trains: opotrebovanie vlastných vozidiel. Kolesá, brzdy a motor sa opotrebujú jazdou online, hodnoty sú v tabuľke mytn_garaz
 * v stĺpci op ako "kolesá,brzdy,motor" v stotinách percenta. Oprava v depe stojí časť ceny vozidla. Účinok na jazdu počíta src/moje.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** cena opravy pri úplnom opotrebovaní v percentách ceny vozidla: kolesá, brzdy, motor */
const MYTN_OPRAVA = array( 3, 2, 4 );

function mytn_op( $r ) {
	$o = array_map( 'intval', explode( ',', (string) ( $r->op ?? '' ) ) );
	return array( min( 10000, $o[0] ?? 0 ), min( 10000, $o[1] ?? 0 ), $r->rusen ? min( 10000, $o[2] ?? 0 ) : 0 );
}

/** Cena opravy vozidla, 0 = nie je čo opravovať. */
function mytn_oprava_cena( $r ) {
	$e = 0;
	foreach ( mytn_op( $r ) as $k => $v ) {
		$e += $r->cena * MYTN_OPRAVA[ $k ] / 100 * $v / 10000;
	}
	return $e > 0 ? max( 1, (int) round( $e ) ) : 0;
}

/**
 * Pripočíta opotrebovanie za hlásenú jazdu. $in: voz = kódy vlastných vozidiel vo vlaku, b = zbrzdené km/h, s = sekundy preklzu, e = rýchlobrzdy; $m = metre.
 * Vráti array( kód => array( kolesá, brzdy, motor ) ).
 */
function mytn_opotrebuj( $uid, $in, $m ) {
	global $wpdb;
	$K = array();
	foreach ( is_array( $in['voz'] ?? null ) ? array_slice( $in['voz'], 0, 60 ) : array() as $k ) {
		$id = mytn_garaz_cislo( $k );
		if ( $id ) {
			$K[ $id ] = 1;
		}
	}
	if ( ! $K || $m <= 0 || ! mytn_smie_odmenu( $uid ) ) {
		return array();
	}
	$n  = function ( $k, $hi ) use ( $in ) {
		return isset( $in[ $k ] ) && is_numeric( $in[ $k ] ) ? max( 0, min( $hi, (float) $in[ $k ] ) ) : 0;
	};
	$km = $m / 1000;
	$t  = $wpdb->prefix . 'mytn_garaz';
	$o  = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE user_id = %d AND id IN (" . implode( ',', array_keys( $K ) ) . ')', $uid ) ) as $r ) { // phpcs:ignore WordPress.DB -- samé celé čísla
		$p = mytn_op( $r );
		// stotiny percenta: 1 km = 0,08 % kolies a 0,05 % motora, zastavenie z 80 km/h = 0,12 % bŕzd
		$p[0] = (int) min( 10000, round( $p[0] + 8 * $km + $n( 's', 600 ) * ( $r->rusen ? 2 : 0 ) + $n( 'e', 20 ) * 15 ) );
		$p[1] = (int) min( 10000, round( $p[1] + 0.15 * $n( 'b', 4000 ) + $n( 'e', 20 ) * 20 ) );
		$p[2] = $r->rusen ? (int) min( 10000, round( $p[2] + 5 * $km + $n( 's', 600 ) ) ) : 0;
		$wpdb->update( $t, array( 'op' => implode( ',', $p ) ), array( 'id' => (int) $r->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		$o[ mytn_garaz_kod( $r ) ] = $p;
	}
	return $o;
}

/** Oprava jedného vozidla ($kod) alebo všetkých (''); vráti zaplatenú sumu alebo chybu. */
function mytn_oprav( $uid, $kod, $cena ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_garaz';
	$R = array();
	$e = 0;
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE user_id = %d", $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		if ( ( '' === $kod || mytn_garaz_kod( $r ) === $kod ) && mytn_oprava_cena( $r ) ) {
			$R[] = (int) $r->id;
			$e  += mytn_oprava_cena( $r );
		}
	}
	if ( ! $R ) {
		return mytn_garaz_chyba( 'Nič nie je opotrebované.', 409 );
	}
	if ( $cena !== $e ) {
		return mytn_garaz_chyba( 'Oprava stojí ' . number_format( $e, 0, ',', ' ' ) . ' €. Potvrď ju znova.', 409 );
	}
	if ( ! mytn_zaplat( $uid, $e ) ) {
		return mytn_garaz_chyba( 'Na účte nemáš dosť peňazí.', 409 );
	}
	$wpdb->query( "UPDATE $t SET op = '' WHERE id IN (" . implode( ',', $R ) . ')' ); // phpcs:ignore WordPress.DB -- samé celé čísla
	return $e;
}
