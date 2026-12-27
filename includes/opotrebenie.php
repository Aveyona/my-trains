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
/** časť ceny opravy, keď vlak stojí v depe pri stanici */
const MYTN_DEPO_ZLAVA = 0.5;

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

/** V depe pri stanici stojí oprava polovicu ceny z depa v menu. */
function mytn_oprava_stanica( $r ) {
	$e = mytn_oprava_cena( $r );
	return $e ? max( 1, (int) round( $e * MYTN_DEPO_ZLAVA ) ) : 0;
}

/** Vlak hráča, ktorý práve stojí v depe pri stanici: array( stanica, kódy vozidiel ) alebo null. Polohu hráč ohlasuje každé 3 sekundy. */
function mytn_v_depe( $uid ) {
	global $wpdb;
	$h = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$d = $h && microtime( true ) * 1000 - (int) $h->cas < 40000 ? json_decode( $h->data, true ) : null;
	if ( ! is_array( $d ) || ! isset( $d['x'], $d['y'] ) || abs( $d['v'] ?? 0 ) > 0.5 ) {
		return null;
	}
	foreach ( (array) json_decode( (string) file_get_contents( MYTN_DIR . 'assets/depa.json' ), true ) as $q ) { // phpcs:ignore WordPress.WP.AlternativeFunction
		if ( ! empty( $q['t'] ) ) {
			continue; // sklad alebo výrobná hala, tam sa neopravuje
		}
		$x = $q['p'][0] / 1e7;
		$y = $q['p'][1] / 1e7;
		if ( abs( $x - $d['x'] ) > 0.01 || abs( $y - $d['y'] ) > 0.01 ) {
			continue;
		}
		$m = 0;
		foreach ( $q['o'] as $b ) {
			$m = max( $m, mytn_vzd( 0, 0, $b[0] / 1e7, $b[1] / 1e7 ) );
		}
		if ( mytn_vzd( $x, $y, $d['x'], $d['y'] ) <= $m + 0.04 ) {
			return array( $q['s'], array_merge( array( (string) ( $d['rus'] ?? '' ) ), (array) ( $d['voz'] ?? array() ) ) );
		}
	}
	return null;
}

/** Oprava jedného vozidla ($kod) alebo všetkých (''); vráti zaplatenú sumu alebo chybu. $len = opraví sa len vlak s týmito kódmi v depe pri stanici, za polovicu. */
function mytn_oprav( $uid, $kod, $cena, $len = null ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_garaz';
	$R = array();
	$e = 0;
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE user_id = %d", $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$k = mytn_garaz_kod( $r );
		if ( ( '' === $kod || $k === $kod ) && ( null === $len || in_array( $k, $len, true ) ) && mytn_oprava_cena( $r ) ) {
			$R[] = (int) $r->id;
			$e  += null === $len ? mytn_oprava_cena( $r ) : mytn_oprava_stanica( $r );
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
