<?php
/**
 * My Trains: misie košickej nákladnej stanice, v ktorých obaja hráči vedú vlak. Predný (vodič dvojice) začne hlavnú misiu, druhý potom svoju časť:
 *   hkna4 a hkna5 = Dva vlaky pred búrkou (predný a zadný vlak do Michalian, odmena až keď prídu obaja),
 *   hkna6 a hkna7 = Postrk na Slanec (rušeň vpredu a postrk, ktorý sa po odpojení vráti do Košíc).
 * Každý hráč má vlastný záznam v user meta mytn_kv a zapisuje len doň, preto si ich dva zápisy naraz neprepíšu. Panel je v src/kosice-vlaky.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_KV        = array( 'hkna4' => array( 'druhyvlak', 'hkna5' ), 'hkna6' => array( 'postrk', 'hkna7' ) ); // misia vodiča => práca druhého hráča a jeho časť misie
const MYTN_KV_CHYBA  = 0.05; // toľko z odmeny stojí jedna chyba, najviac polovicu
const MYTN_KV_CERST  = 1800000;
const MYTN_KV_CAKA   = 7200000; // toľko sa čaká na príchod druhého vlaku

/** Práca druhého hráča v misii $id, prázdne = misia sem nepatrí. */
function mytn_kv_rola( $id ) {
	foreach ( MYTN_KV as $m => $q ) {
		if ( $id === $m || $id === $q[1] ) {
			return $q[0];
		}
	}
	return '';
}

function mytn_kv_zaznam( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_kv', true ), true );
	return is_array( $d ) ? $d : null;
}

/** Záznam druhého hráča z tej istej dvojice; platí aj po jej rozpustení, aby sa odmena za dokončený vlak nestratila. */
function mytn_kv_druhy( $k ) {
	$e = $k ? mytn_kv_zaznam( $k['s'] ) : null;
	return $e && $e['cis'] === $k['cis'] && mytn_kv_rola( $e['m'] ) === mytn_kv_rola( $k['m'] ) && $e['m'] !== $k['m'] ? $e : null;
}

/** Prečo sa misia nedá začať. */
function mytn_kv_preco( $pre, $uid, $id ) {
	$r = mytn_kv_rola( $id );
	if ( '' !== $pre || '' === $r || ! $uid ) {
		return $pre;
	}
	$now = (int) round( microtime( true ) * 1000 );
	$d   = mytn_spol( $uid, $now );
	if ( isset( MYTN_KV[ $id ] ) ) { // v ponuke je aj bez druhého hráča, dvojicu overí mytn_kv_prijat()
		return '';
	}
	$v = $d && $d['vodic'] !== (int) $uid ? mytn_kv_zaznam( $d['vodic'] ) : null;
	if ( ! $v || $v['cis'] !== $d['cis'] || MYTN_KV[ $v['m'] ][1] !== $id || $v['t'] < $now - MYTN_KV_CERST ) {
		return 'Túto časť misie začína druhý hráč, keď sa vodič už rozbehol.';
	}
	$k = mytn_kv_zaznam( $uid );
	return 'hkna7' === $id && empty( $v['vrch'] ) && empty( $k['odp'] ) ? 'Najprv dotlač vlak na vrchol.' : '';
}
add_filter( 'mytn_misia_preco', 'mytn_kv_preco', 10, 3 );

/** Prečo sa misia nedá prijať bez druhého hráča, prázdne = dá sa. */
function mytn_kv_prijat( $uid, $id, $now ) {
	$d = isset( MYTN_KV[ $id ] ) ? mytn_spol( $uid, $now ) : null;
	return ! isset( MYTN_KV[ $id ] ) || ( $d && $d['vodic'] === (int) $uid && mytn_spol_volna( $d ) ) ? '' : 'Táto misia je pre dvoch. Najprv si na Mape pozvi druhého hráča, potom ju začni.';
}

/** Misia sa začala: nový záznam. Postrk si nechá chyby z tlačenia. */
function mytn_kv_zac( $uid, $id, $now ) {
	$d = mytn_kv_rola( $id ) ? mytn_spol( $uid, $now ) : null;
	if ( ! $d ) {
		return;
	}
	$k = mytn_kv_zaznam( $uid );
	$k = 'hkna7' === $id && $k && $k['cis'] === $d['cis'] ? array( 'ch' => $k['ch'], 'odp' => 1 ) : array();
	update_user_meta( $uid, 'mytn_kv', wp_json_encode( $k + array( 's' => (int) $d['s'], 'cis' => $d['cis'], 'm' => $id, 'zac' => $now, 't' => $now, 'd' => -1, 'v' => 0, 'p' => 0, 'b' => 0, 'h' => array(), 'ch' => 0, 'odp' => 0, 'vrch' => 0 ) ) );
}

/** Čo vidí hra: vlastný záznam a záznam druhého hráča. */
function mytn_kv_stav( $uid, $now ) {
	$o = array( 'ok' => true );
	$k = mytn_kv_zaznam( $uid );
	$d = mytn_spol( $uid, $now );
	$e = $k && ( ! $d || $k['cis'] === $d['cis'] ) ? mytn_kv_druhy( $k ) : null;
	if ( ! $e && $d ) { // druhý hráč ešte svoju časť nezačal
		$e = mytn_kv_zaznam( $d['s'] );
		$e = $e && $e['cis'] === $d['cis'] ? $e : null;
	}
	foreach ( array( 'ja' => $d && $k && $k['cis'] !== $d['cis'] ? null : $k, 'on' => $e ) as $n => $q ) {
		$o[ $n ] = $q ? array( 'm' => $q['m'], 'zac' => $q['zac'], 'vek' => max( 0, $now - $q['t'] ), 'd' => $q['d'], 'v' => $q['v'], 'p' => $q['p'], 'b' => $q['b'], 'h' => (object) $q['h'], 'ch' => $q['ch'], 'odp' => $q['odp'], 'vrch' => $q['vrch'], 'hot' => empty( $q['hot'] ) ? 0 : 1 ) : null;
	}
	return $o;
}

/** Akcia kvstav: hra raz za pár sekúnd pošle, kde je a čo robí. Chyby, hlásenia, vrchol a odpojenie sa už nedajú vziať späť. */
function mytn_kv_rest( $uid, $in, $now ) {
	$d = mytn_spol( $uid, $now );
	$k = mytn_kv_zaznam( $uid );
	$n = fn( $x, $a, $b ) => max( $a, min( $b, (int) ( is_numeric( $in[ $x ] ?? null ) ? $in[ $x ] : 0 ) ) );
	if ( $d && 'postrk' === $d['rola'] && $d['vodic'] !== $uid && ( ! $k || $k['cis'] !== $d['cis'] || $k['zac'] < ( mytn_kv_zaznam( $d['vodic'] )['zac'] ?? 0 ) ) && ! empty( $in['tlaci'] ) && 'hkna6' === ( mytn_kv_zaznam( $d['vodic'] )['m'] ?? '' ) ) { // postrk nemá vlastnú jazdu, kým tlačí
		mytn_kv_zac( $uid, 'hkna7', $now );
		$k        = mytn_kv_zaznam( $uid );
		$k['odp'] = 0;
		$k['ch']  = 0;
	}
	if ( $k && empty( $k['hot'] ) && isset( $in['m'] ) && $in['m'] === $k['m'] ) {
		$k['t'] = $now;
		$k['d'] = $n( 'd', -1, 200000 );
		$k['v'] = $n( 'v', -200, 200 );
		$k['p'] = $n( 'p', 0, 10 );
		$k['b'] = $n( 'b', 0, 1 );
		$k['ch']   = max( $k['ch'], $n( 'ch', 0, 40 ) );
		$k['odp']  = max( $k['odp'], $n( 'odp', 0, 1 ) );
		$k['vrch'] = max( $k['vrch'], $n( 'vrch', 0, 1 ) );
		foreach ( is_array( $in['h'] ?? null ) ? array_slice( $in['h'], 0, 4, true ) : array() as $i => $x ) {
			if ( $i >= 0 && $i < 4 && ! isset( $k['h'][ $i ] ) && $x ) {
				$k['h'][ (int) $i ] = 1 === (int) $x ? 1 : 2; // 1 = správne hlásenie, 2 = nesprávne
			}
		}
		update_user_meta( $uid, 'mytn_kv', wp_json_encode( $k ) );
	}
	return mytn_kv_stav( $uid, $now ) + ( empty( $in['chcem'] ) ? array() : array( 'hlavne' => mytn_misie_cfg()['hlavne'] ) ); // druhému hráčovi sa jeho časť otvorí, až keď vodič začne
}

/** Vlak je v cieli. Vráti array( eurá, XP, čo ukázať na karte ) alebo null, keď misia sem nepatrí. */
function mytn_kv_ciel( $uid, $id, $eur, $xp, $now ) {
	$r = mytn_kv_rola( $id );
	if ( '' === $r ) {
		return null;
	}
	$k = mytn_kv_zaznam( $uid );
	$e = $k && $k['m'] === $id ? mytn_kv_druhy( $k ) : null;
	if ( ! $e || ! empty( $k['hot'] ) ) {
		return array( 0, 0, array( 'sam' => 1 ) );
	}
	$ch = $k['ch'] + $e['ch'];
	$z  = max( 0.5, 1 - MYTN_KV_CHYBA * $ch );
	$eur = (int) round( $eur * $z );
	$xp  = (int) round( $xp * $z );
	$o   = array( 'ch' => $ch, 'meno' => mytn_meno( $k['s'] ) );
	if ( 'postrk' === $r ) { // každý má odmenu za svoju časť
		if ( empty( $e['odp'] ) && empty( $k['odp'] ) ) {
			return array( 0, 0, array( 'sam' => 1 ) );
		}
		$k['hot'] = array( $eur, $xp, $now, 1 );
		update_user_meta( $uid, 'mytn_kv', wp_json_encode( $k ) );
		return array( $eur, $xp, $o );
	}
	if ( empty( $e['hot'] ) ) { // druhý vlak je ešte na trati, odmena počká
		$k['hot'] = array( $eur, $xp, $now, 0 );
		update_user_meta( $uid, 'mytn_kv', wp_json_encode( $k ) );
		return array( 0, 0, $o + array( 'caka' => $eur ) );
	}
	$k['hot'] = array( $eur, $xp, $now, 1 );
	update_user_meta( $uid, 'mytn_kv', wp_json_encode( $k ) );
	if ( empty( $e['hot'][3] ) && $e['hot'][2] > $now - MYTN_KV_CAKA ) {
		$j           = (int) $k['s'];
		$e['hot'][3] = 1;
		update_user_meta( $j, 'mytn_kv', wp_json_encode( $e ) );
		if ( ! mytn_cheat( $j ) ) {
			mytn_pripis( $j, $e['hot'][1], $e['hot'][0], 0, false, 'spolu', false );
			mytn_spol_sprava( $uid, $j, 'spolodmena', $e['hot'][0] . ' € a ' . $e['hot'][1] . ' XP', -1, $now );
		}
	}
	return array( $eur, $xp, $o );
}
