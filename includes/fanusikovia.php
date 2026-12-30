<?php
/**
 * My Trains: misie s futbalovými fanúšikmi (data/misie-futbal.json). Otvorí ich kúpa ktoréhokoľvek štadióna (includes/stadiony.php), pri misii pre dvoch stačí štadión jedného z dvojice.
 * Tretia misia má tri časti: tam s prvou skupinou, naprázdno späť a tam s druhou. V zozname je vždy len tá, ktorá je na rade.
 * V misii pre dvoch jeden vedie vlak a druhý je usporiadateľ vo vozňoch, celú odmenu dostanú obaja. Jeho úlohy: src/fanusikovia-ulohy.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_FAN       = array( 'hfut1', 'hfut2', 'hfut3', 'hfut3b', 'hfut3c', 'hfut4', 'hfut5' );
const MYTN_FAN_CASTI = array( 'hfut3', 'hfut3b', 'hfut3c' ); // časti jednej misie, idú za sebou v ten istý deň
const MYTN_FAN_DVAJA = 'hfut5';
const MYTN_FAN_CAKA  = 72000000; // ms, dokedy po jednej časti platí ďalšia (20 hodín)

/** Kedy hráč misie splnil: id => čas v ms. */
function mytn_fan_splnene( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_fan', true ) : array();
	return array_intersect_key( is_array( $d ) ? $d : array(), array_flip( MYTN_FAN ) );
}

/** Časť tretej misie, ktorá je na rade. */
function mytn_fan_cast( $uid, $now ) {
	$s = mytn_fan_splnene( $uid );
	foreach ( array( 1, 2 ) as $i ) {
		$pred = (int) ( $s[ MYTN_FAN_CASTI[ $i - 1 ] ] ?? 0 );
		if ( $pred && $now - $pred < MYTN_FAN_CAKA && $pred > (int) ( $s[ MYTN_FAN_CASTI[ $i ] ] ?? 0 ) ) {
			return MYTN_FAN_CASTI[ $i ];
		}
	}
	return MYTN_FAN_CASTI[0];
}

/** Dvojica vodiča a usporiadateľa z pohľadu hráča alebo null. */
function mytn_fan_dvojica( $uid, $now ) {
	$d = $uid ? mytn_spol( $uid, $now ) : null;
	return $d && 'usporiadatel' === $d['rola'] ? $d : null;
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || ! in_array( $id, MYTN_FAN, true ) ) {
		return $pre;
	}
	$now = (int) round( microtime( true ) * 1000 );
	$ma  = mytn_sta_ma( $uid );
	if ( ! $ma && MYTN_FAN_DVAJA === $id ) {
		$d  = mytn_fan_dvojica( $uid, $now );
		$ma = $d && mytn_sta_ma( (int) $d['s'] );
	}
	if ( ! $ma ) {
		return 'Kúp si futbalový štadión v Mojom biznise, stačí ktorýkoľvek.' . ( MYTN_FAN_DVAJA === $id ? ' V tejto misii stačí, že ho má jeden z vás dvoch.' : '' );
	}
	return in_array( $id, MYTN_FAN_CASTI, true ) && mytn_fan_cast( $uid, $now ) !== $id ? 'Najprv splň predchádzajúcu časť misie.' : '';
}, 10, 3 );

/** Prečo sa misia teraz nedá začať: misia pre dvoch potrebuje usporiadateľa. V ponuke sa ukáže aj bez neho. */
function mytn_fan_prijat( $uid, $id, $now ) {
	if ( MYTN_FAN_DVAJA !== $id ) {
		return '';
	}
	$d = mytn_fan_dvojica( $uid, $now );
	return $d && $d['vodic'] === $uid ? '' : 'Túto misiu nemôžeš hrať sám. Pozvi druhého hráča ako usporiadateľa: Karta rušňovodiča, Spolujazdci, alebo klikni na hráča na mape. Keď pozvánku prijme, spusti misiu znova.';
}

/** Úlohy usporiadateľa: prvá je ešte pred odchodom, ostatné idú po krokoch misie. */
function mytn_fan_ulohy( $m ) {
	return array_merge( array( 'nastup' ), array_values( mytn_misia_kroky( $m ) ) );
}

/** Misie v spoločnom zozname podľa staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H   = mytn_misie_moje()['hlavne'];
	$uid = get_current_user_id();
	$now = (int) round( microtime( true ) * 1000 );
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$s   = mytn_fan_splnene( $uid );
	$ma  = mytn_sta_ma( $uid );
	$na  = mytn_fan_cast( $uid, $now );
	$n   = mytn_sta_nast();
	$C   = array_map( fn( $k ) => $n[ 'cena_' . $k ], array_combine( $k = array_values( array_diff( array_keys( MYTN_STADIONY ), $n['mimo'] ) ), $k ) );
	$kup = $ma || ! $n['zap'] || ! $C ? null : array( 'stadion', array_search( min( $C ), $C, true ), min( $C ), 0 ); // najlacnejší štadión
	$G   = array();
	foreach ( MYTN_FAN as $id ) {
		$h = $H[ $id ] ?? array();
		if ( empty( $h['zap'] ) || ! mytn_misie_st( $h['zac'] ?? '' ) || ( in_array( $id, MYTN_FAN_CASTI, true ) && $na !== $id ) ) {
			continue;
		}
		$e                 = (int) $h['eur'];
		$G[ $h['zac'] ][] = array( 'id' => $id, 'n' => $h['nazov'], 't' => $h['t'], 'hraci' => MYTN_FAN_DVAJA === $id ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => isset( $s[ $id ] ), 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) );
	}
	foreach ( $G as $st => $m ) {
		$o[] = array( 'st' => $st, 'n' => 'Futbaloví fanúšikovia', 'kde' => 'Hrať, Jazda online', 'typ' => 'specialna', 'm' => $m, 'kup' => $kup );
	}
	return $o;
} );

/** Misia je v cieli: zapíše ju vodičovi, misiu pre dvoch obom, ak usporiadateľ urobil aspoň jednu úlohu. Volá sa pred odmenou. Vráti údaje na kartu alebo null. */
function mytn_fan_koniec( $uid, $id, $now ) {
	if ( ! $uid || ! in_array( $id, MYTN_FAN, true ) ) {
		return null;
	}
	$U = array( (int) $uid );
	if ( MYTN_FAN_DVAJA === $id ) {
		$d = mytn_fan_dvojica( $uid, $now );
		$U = $d && $d['vodic'] === $uid && mytn_karci_podiel( mytn_spol_meta( $uid ) ) > 0 ? array( (int) $uid, (int) $d['s'] ) : array();
	}
	foreach ( $U as $u ) {
		update_user_meta( $u, 'mytn_fan', array( $id => (int) $now ) + mytn_fan_splnene( $u ) );
	}
	$i = array_search( $id, MYTN_FAN_CASTI, true );
	return array( 'dalej' => false !== $i && $i < 2 ? (string) ( mytn_misie_moje()['hlavne'][ MYTN_FAN_CASTI[ $i + 1 ] ]['nazov'] ?? '' ) : '', 'sam' => $U ? 0 : 1 );
}
