<?php
/**
 * My Trains: misia Kocka číslo sedem. Hráč (sám alebo vo dvojici) v noci nájde v betonárskom závode Prefa Sučany pravú skúšobnú kocku a odvezie ju rušňom do Vrútok (src/kocka-misia.js).
 * Vymenenú kocku, dodávateľa aj strážnikov sme si vymysleli, závod je v príbehu poškodený. Pravidlá dvojice sú rovnaké ako pri misii Posledná para (includes/para-misie.php).
 * Postup je v user meta mytn_kocka: u = kedy kocku prvý raz odviezol, z = začiatok rozohratej misie, ob = jej obtiažnosť, ch = posledné chytenie.
 * Rozohratá misia dvojice je v user meta mytn_kockanoc každého hráča zvlášť: z začiatok (spoločný), p druhý hráč, vedie, ob, d posledná správa jeho hry, c jej čas, o výsledok od druhého.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_KOCKA_EUR    = 5000;     // kocka vo Vrútkach, ľahká obtiažnosť
const MYTN_KOCKA_XP     = 300;
const MYTN_KOCKA_POKUTA = 500;
const MYTN_KOCKA_OPAK   = 4;        // opakovaná misia má štvrtinovú odmenu, raz za deň
const MYTN_KOCKA_NAJM   = 150000;   // ms, rýchlejšie sa kocka nájsť a do Vrútok odviezť nedá
const MYTN_KOCKA_NAJV   = 10800000;

function mytn_kocka_stav( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_kocka', true ) : array();
	$d = is_array( $d ) ? $d : array();
	return array( 'u' => (int) ( $d['u'] ?? 0 ), 'z' => (int) ( $d['z'] ?? 0 ), 'ob' => (string) ( $d['ob'] ?? '' ), 'ch' => (int) ( $d['ch'] ?? 0 ) );
}

/** Údaje pre hru. */
function mytn_kocka_cfg( $uid ) {
	$u = mytn_kocka_stav( $uid )['u'];
	return array( 'u' => $u ? 1 : 0, 'n' => 'Kocka číslo sedem', 'eur' => $u ? (int) round( MYTN_KOCKA_EUR / MYTN_KOCKA_OPAK ) : MYTN_KOCKA_EUR, 'xp' => $u ? 0 : MYTN_KOCKA_XP, 'pokuta' => MYTN_KOCKA_POKUTA, 'st' => 'Sučany' );
}

/** Rozohratá misia hráča alebo null. */
function mytn_kocka_noc( $uid, $now ) {
	$n = $uid ? get_user_meta( $uid, 'mytn_kockanoc', true ) : null;
	return is_array( $n ) && ( $n['z'] ?? 0 ) > $now - MYTN_KOCKA_NAJV ? $n : null;
}

/** Tá istá misia u druhého z dvojice, inak null. */
function mytn_kocka_druhy( $uid, $n, $now ) {
	$e = $n && $n['p'] ? mytn_kocka_noc( (int) $n['p'], $now ) : null;
	return $e && (int) $e['p'] === (int) $uid && $e['z'] === $n['z'] ? $e : null;
}

/** Pre stav dvojice: začiatok misie, do ktorej môže druhý hráč prísť, inak 0. */
function mytn_kocka_spol( $vodic, $druhy, $now ) {
	$n = mytn_kocka_noc( $vodic, $now );
	return $n && $n['vedie'] && (int) $n['p'] === (int) $druhy && ( $n['c'] ?? 0 ) > $now - 20000 ? (int) $n['z'] : 0;
}

/** Vyplatí odvezenú kocku jednému hráčovi: plná odmena je raz, potom štvrtina raz za deň. */
function mytn_kocka_vyplat( $uid, $ob, $now, $mj = 0 ) { // mj = na koho areál sa hralo, pozvaný hráč tak svoj denný pokus neminie
	$m    = mytn_kocka_stav( $uid );
	$prvy = ! $m['u'];
	$eur  = (int) round( MYTN_KOCKA_EUR * (float) ( mytn_obtiaznosti()[ $ob ] ?? 1 ) / ( $prvy ? 1 : MYTN_KOCKA_OPAK ) );
	update_user_meta( $uid, 'mytn_kocka', array( 'u' => $m['u'] ? $m['u'] : $now, 'z' => 0 ) + $m );
	mytn_pripis( $uid, $prvy ? MYTN_KOCKA_XP : 0, 0, 0, false, 'kocka', false ); // založí aj herný účet
	$ma  = mytn_na_ucet( $uid, $eur, 'uloha', 'Misia Kocka číslo sedem', 'kocka:' . $uid . ':' . ( $prvy ? 'prvy' : wp_date( 'Y-m-d' ) . ( $mj && $mj !== (int) $uid ? ':' . $mj : '' ) ) );
	return array( 'eur' => $ma ? $eur : 0, 'xp' => $prvy ? MYTN_KOCKA_XP : 0, 'prvy' => $prvy ? 1 : 0 );
}

function mytn_kocka_pokuta( $uid ) {
	return mytn_z_uctu( $uid, MYTN_KOCKA_POKUTA, 'pokuta', 'Prefa Sučany, zadržaný v noci' );
}

/** Údaje po výplate, aby hra hneď ukázala nový stav. */
function mytn_kocka_po( $uid ) {
	return array( 'profil' => mytn_profil( $uid ), 'misie' => mytn_misie_cfg(), 'stanic' => mytn_misie_stanic_cfg( $uid ) );
}

/** kockazac = začiatok, kockaprid = druhý hráč sa pridal, kockanoc = správa d pre druhú hru, kockaprec = hráč odišiel, kockachyt = chytili ho a misia sa končí, kockautek = kocka je vo Vrútkach. */
function mytn_kocka_rest( $uid, $in, $now ) {
	$zle = fn( $t ) => new WP_Error( 'mytn', $t, array( 'status' => 409 ) );
	$a   = (string) ( $in['akcia'] ?? '' );
	$m   = mytn_kocka_stav( $uid );
	if ( 'kockazac' === $a ) {
		$par = mytn_drez_partak( $uid, $now );
		if ( $par && ! $par[1] ) {
			return $zle( 'Misiu začína ' . mytn_meno( $par[0] ) . ', ten povedie rušeň. Keď ju spustí, príde ti výzva a pridáš sa.' );
		}
		$pre = mytn_mj_preco( $uid, 'kocka' );
		if ( $pre ) {
			return $zle( $pre );
		}
		$ob = mytn_obtiaznosti() ? (string) ( $in['obt'] ?? '' ) : '';
		$ob = isset( mytn_obtiaznosti()[ $ob ] ) ? $ob : '';
		update_user_meta( $uid, 'mytn_kocka', array( 'z' => $now, 'ob' => $ob ) + $m );
		update_user_meta( $uid, 'mytn_kockanoc', array( 'z' => $now, 'p' => $par ? $par[0] : 0, 'vedie' => 1, 'ob' => $ob, 'd' => null, 'c' => $now ) + mytn_mj_data( $uid, 'kocka' ) );
		return array( 'ok' => true, 'z' => $now, 'druhy' => $par ? mytn_meno( $par[0] ) : '' );
	}
	if ( 'kockaprid' === $a ) {
		$par = mytn_drez_partak( $uid, $now );
		$v   = $par && ! $par[1] ? mytn_kocka_noc( $par[0], $now ) : null;
		if ( ! $v || ! $v['vedie'] || (int) $v['p'] !== (int) $uid || ( $v['c'] ?? 0 ) < $now - 60000 ) {
			return $zle( 'Druhý hráč už misiu Kocka číslo sedem nehrá.' );
		}
		update_user_meta( $uid, 'mytn_kocka', array( 'z' => $v['z'], 'ob' => $v['ob'] ) + $m );
		update_user_meta( $uid, 'mytn_kockanoc', array( 'z' => $v['z'], 'p' => $par[0], 'vedie' => 0, 'ob' => $v['ob'], 'd' => null, 'c' => $now ) );
		return array( 'ok' => true, 'z' => $v['z'], 'ob' => $v['ob'], 'druhy' => mytn_meno( $par[0] ) );
	}
	$n = mytn_kocka_noc( $uid, $now );
	if ( 'kockaprec' === $a ) {
		if ( $n && (int) ( $in['z'] ?? 0 ) === $n['z'] ) {
			delete_user_meta( $uid, 'mytn_kockanoc' );
		}
		return array( 'ok' => true );
	}
	if ( 'kockanoc' === $a ) {
		if ( ! $n || (int) ( $in['z'] ?? 0 ) !== $n['z'] ) {
			return $zle( 'Táto misia už skončila.' );
		}
		if ( ! empty( $n['o'] ) ) { // výsledok, ktorý ohlásila hra vodiča
			delete_user_meta( $uid, 'mytn_kockanoc' );
			return isset( $n['o']['zle'] ) ? $n['o'] : array( 'hotovo' => $n['o'] + mytn_kocka_po( $uid ) );
		}
		$e = mytn_kocka_druhy( $uid, $n, $now );
		if ( ! $e && ! $n['vedie'] ) {
			delete_user_meta( $uid, 'mytn_kockanoc' );
			return array( 'koniec' => 1 );
		}
		// výsledok mohol vodič zapísať medzitým: vtedy ho táto správa nesmie prepísať
		wp_cache_delete( $uid, 'user_meta' );
		$t = mytn_kocka_noc( $uid, $now );
		if ( $t && empty( $t['o'] ) ) {
			update_user_meta( $uid, 'mytn_kockanoc', array( 'd' => is_array( $in['d'] ?? null ) ? mytn_drez_cisla( $in['d'] ) : null, 'c' => $now ) + $t );
		}
		return array( 'd' => $e['d'] ?? null, 'vek' => $e ? $now - (int) $e['c'] : 0 );
	}
	if ( 'kockachyt' !== $a && 'kockautek' !== $a ) {
		return $zle( 'Neznáma požiadavka.' );
	}
	if ( 'kockachyt' === $a && $now - $m['ch'] < 10000 ) { // zopakovaná požiadavka
		return array( 'eur' => 0, 'profil' => mytn_profil( $uid ) );
	}
	if ( ! $m['z'] || $now - $m['z'] > MYTN_KOCKA_NAJV ) {
		return $zle( 'Misia Kocka číslo sedem už skončila, začni ju znova.' );
	}
	if ( $n && ! $n['vedie'] ) {
		return $zle( 'Rušeň vedie druhý hráč.' );
	}
	$e  = mytn_kocka_druhy( $uid, $n, $now );
	$e  = $e && $e['c'] > $now - 60000 ? $e : null;
	$on = $e ? (int) $n['p'] : 0;
	if ( 'kockachyt' === $a ) {
		update_user_meta( $uid, 'mytn_kocka', array( 'ch' => $now, 'z' => 0 ) + $m );
		if ( $e ) {
			update_user_meta( $on, 'mytn_kocka', array( 'z' => 0 ) + mytn_kocka_stav( $on ) );
			update_user_meta( $on, 'mytn_kockanoc', array( 'o' => array( 'zle' => mytn_cele( $in['zle'] ?? 0, 0, 4 ), 'eur' => mytn_kocka_pokuta( $on ) ) ) + $e );
		}
		delete_user_meta( $uid, 'mytn_kockanoc' );
		return array( 'eur' => mytn_kocka_pokuta( $uid ), 'profil' => mytn_profil( $uid ) );
	}
	if ( $now - $m['z'] < MYTN_KOCKA_NAJM ) {
		return $zle( 'Do Vrútok sa tak rýchlo prísť nedá.' );
	}
	$mj = (int) ( $n['mj'] ?? 0 );
	$o  = mytn_kocka_vyplat( $uid, $m['ob'], $now, $mj );
	mytn_mj_zapis( $mj, 'kocka' );
	if ( $e ) { // druhý hráč má tú istú odmenu, keď aspoň raz pomohol
		update_user_meta( $on, 'mytn_kocka', array( 'z' => 0 ) + mytn_kocka_stav( $on ) );
		update_user_meta( $on, 'mytn_kockanoc', array( 'o' => (int) ( $e['d']['d'] ?? 0 ) > 0 ? mytn_kocka_vyplat( $on, $m['ob'], $now, $mj ) : array( 'eur' => 0, 'xp' => 0, 'prvy' => 0, 'nic' => 1 ) ) + $e );
	}
	delete_user_meta( $uid, 'mytn_kockanoc' );
	return $o + mytn_kocka_po( $uid );
}

/** Misia v spoločnom zozname podľa staníc, pri ostatných misiách závodu (includes/sucany.php). */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$n = mytn_obtiaznosti() ?: array( 1 );
	$m = array( 'id' => 'kocka', 'n' => 'Kocka číslo sedem', 't' => 'Niekto v závode vymenil skúšobnú kocku betónu, aby sa neprišlo na zlý materiál. V noci nájdi tú pravú a potichu ju odvez rušňom do Vrútok. Dá sa hrať sám aj vo dvojici.', 'hraci' => 1, 'eur' => array( (int) round( MYTN_KOCKA_EUR * min( $n ) ), (int) round( MYTN_KOCKA_EUR * max( $n ) ) ), 'druh' => 'pribeh', 'hot' => (bool) mytn_kocka_stav( get_current_user_id() )['u'] );
	foreach ( (array) $o as $i => $q ) {
		if ( 'Prefa Sučany' === ( $q['n'] ?? '' ) ) {
			array_unshift( $o[ $i ]['m'], $m );
			return $o;
		}
	}
	$o[] = array( 'st' => 'Sučany', 'n' => 'Prefa Sučany', 'kde' => 'Hrať online', 'typ' => 'specialna', 'm' => array( $m ) );
	return $o;
}, 20 );
