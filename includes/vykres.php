<?php
/**
 * My Trains: nočná misia Výkres z roku 1940 v areáli Drevina Turany (src/vykres-misia.js). Hráč, sám alebo vo dvojici, pešo nájde starý výkres a potichu s ním odíde po vlečke. Potom sa mu odomkne misia Výkres do múzea (htur1, includes/turany.php).
 * Postup je v user meta mytn_vykres: u = kedy výkres prvý raz našiel, z = začiatok rozohratej misie, ob = jej obtiažnosť, ch = posledné chytenie. Rozohratá misia dvojice je v mytn_vyknoc, tvar je rovnaký ako pri misii Posledná para (includes/para-misie.php).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VYKRES_EUR    = 3500;     // pešia časť; ďalších 1 500 € je za cestu do múzea
const MYTN_VYKRES_XP     = 300;
const MYTN_VYKRES_POKUTA = 500;
const MYTN_VYKRES_OPAK   = 4;        // opakovaná misia má štvrtinovú odmenu, raz za deň
const MYTN_VYKRES_NAJM   = 120000;   // ms, rýchlejšie sa celý areál prejsť nedá
const MYTN_VYKRES_NAJV   = 10800000;

function mytn_vykres_stav( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_vykres', true ) : array();
	$d = is_array( $d ) ? $d : array();
	return array( 'u' => (int) ( $d['u'] ?? 0 ), 'z' => (int) ( $d['z'] ?? 0 ), 'ob' => (string) ( $d['ob'] ?? '' ), 'ch' => (int) ( $d['ch'] ?? 0 ) );
}

/** Údaje pre hru. */
function mytn_vykres_cfg( $uid ) {
	$u = mytn_vykres_stav( $uid )['u'];
	return array( 'u' => $u ? 1 : 0, 'n' => 'Výkres z roku 1940', 'eur' => $u ? (int) round( MYTN_VYKRES_EUR / MYTN_VYKRES_OPAK ) : MYTN_VYKRES_EUR, 'xp' => $u ? 0 : MYTN_VYKRES_XP, 'pokuta' => MYTN_VYKRES_POKUTA, 'st' => 'Turany' );
}

/** Rozohratá misia hráča alebo null. */
function mytn_vykres_noc( $uid, $now ) {
	$n = $uid ? get_user_meta( $uid, 'mytn_vyknoc', true ) : null;
	return is_array( $n ) && ( $n['z'] ?? 0 ) > $now - MYTN_VYKRES_NAJV ? $n : null;
}

/** Tá istá misia u druhého z dvojice, inak null. */
function mytn_vykres_druhy( $uid, $n, $now ) {
	$e = $n && $n['p'] ? mytn_vykres_noc( (int) $n['p'], $now ) : null;
	return $e && (int) $e['p'] === (int) $uid && $e['z'] === $n['z'] ? $e : null;
}

/** Pre stav dvojice: začiatok misie, do ktorej môže druhý hráč prísť, inak 0. */
function mytn_vykres_spol( $vodic, $druhy, $now ) {
	$n = mytn_vykres_noc( $vodic, $now );
	return $n && $n['vedie'] && (int) $n['p'] === (int) $druhy && ( $n['c'] ?? 0 ) > $now - 20000 ? (int) $n['z'] : 0;
}

/** Vyplatí nájdený výkres jednému hráčovi: plná odmena je raz, potom štvrtina raz za deň. */
function mytn_vykres_vyplat( $uid, $ob, $now, $mj = 0 ) { // mj = na koho areál sa hralo, pozvaný hráč tak svoj denný pokus neminie
	$m    = mytn_vykres_stav( $uid );
	$prvy = ! $m['u'];
	$eur  = (int) round( MYTN_VYKRES_EUR * (float) ( mytn_obtiaznosti()[ $ob ] ?? 1 ) / ( $prvy ? 1 : MYTN_VYKRES_OPAK ) );
	update_user_meta( $uid, 'mytn_vykres', array( 'u' => $m['u'] ? $m['u'] : $now, 'z' => 0 ) + $m );
	mytn_pripis( $uid, $prvy ? MYTN_VYKRES_XP : 0, 0, 0, false, 'vyk', false ); // založí aj herný účet
	$ma  = mytn_na_ucet( $uid, $eur, 'uloha', 'Misia Výkres z roku 1940', 'vyk:' . $uid . ':' . ( $prvy ? 'prvy' : wp_date( 'Y-m-d' ) . ( $mj && $mj !== (int) $uid ? ':' . $mj : '' ) ) );
	return array( 'eur' => $ma ? $eur : 0, 'xp' => $prvy ? MYTN_VYKRES_XP : 0, 'prvy' => $prvy ? 1 : 0 );
}

function mytn_vykres_pokuta( $uid ) {
	return mytn_z_uctu( $uid, MYTN_VYKRES_POKUTA, 'pokuta', 'Strážnici v areáli v Turanoch' );
}

/** Údaje po výplate, aby hra hneď ukázala nový stav. */
function mytn_vykres_po( $uid ) {
	return array( 'profil' => mytn_profil( $uid ), 'misie' => mytn_misie_cfg(), 'stanic' => mytn_misie_stanic_cfg( $uid ) );
}

/** vykzac = začiatok, vykprid = druhý hráč sa pridal, vyknoc = správa d pre druhú hru, vykprec = hráč odišiel, vykchyt = chytili ho a misia sa končí, vykutek = rušeň s výkresom odišiel. */
function mytn_vykres_rest( $uid, $in, $now ) {
	$zle = fn( $t ) => new WP_Error( 'mytn', $t, array( 'status' => 409 ) );
	$a   = (string) ( $in['akcia'] ?? '' );
	$m   = mytn_vykres_stav( $uid );
	if ( 'vykzac' === $a ) {
		$par = mytn_drez_partak( $uid, $now );
		if ( $par && ! $par[1] ) {
			return $zle( 'Misiu začína ' . mytn_meno( $par[0] ) . ', ten povedie rušeň. Keď ju spustí, príde ti výzva a pridáš sa.' );
		}
		$pre = mytn_mj_preco( $uid, 'vykres' );
		if ( $pre ) {
			return $zle( $pre );
		}
		$ob = mytn_obtiaznosti() ? (string) ( $in['obt'] ?? '' ) : '';
		$ob = isset( mytn_obtiaznosti()[ $ob ] ) ? $ob : '';
		update_user_meta( $uid, 'mytn_vykres', array( 'z' => $now, 'ob' => $ob ) + $m );
		update_user_meta( $uid, 'mytn_vyknoc', array( 'z' => $now, 'p' => $par ? $par[0] : 0, 'vedie' => 1, 'ob' => $ob, 'd' => null, 'c' => $now ) + mytn_mj_data( $uid, 'vykres' ) );
		return array( 'ok' => true, 'z' => $now, 'druhy' => $par ? mytn_meno( $par[0] ) : '' );
	}
	if ( 'vykprid' === $a ) {
		$par = mytn_drez_partak( $uid, $now );
		$v   = $par && ! $par[1] ? mytn_vykres_noc( $par[0], $now ) : null;
		if ( ! $v || ! $v['vedie'] || (int) $v['p'] !== (int) $uid || ( $v['c'] ?? 0 ) < $now - 60000 ) {
			return $zle( 'Druhý hráč už misiu Výkres z roku 1940 nehrá.' );
		}
		update_user_meta( $uid, 'mytn_vykres', array( 'z' => $v['z'], 'ob' => $v['ob'] ) + $m );
		update_user_meta( $uid, 'mytn_vyknoc', array( 'z' => $v['z'], 'p' => $par[0], 'vedie' => 0, 'ob' => $v['ob'], 'd' => null, 'c' => $now ) );
		return array( 'ok' => true, 'z' => $v['z'], 'ob' => $v['ob'], 'druhy' => mytn_meno( $par[0] ) );
	}
	$n = mytn_vykres_noc( $uid, $now );
	if ( 'vykprec' === $a ) {
		if ( $n && (int) ( $in['z'] ?? 0 ) === $n['z'] ) {
			delete_user_meta( $uid, 'mytn_vyknoc' );
		}
		return array( 'ok' => true );
	}
	if ( 'vyknoc' === $a ) {
		if ( ! $n || (int) ( $in['z'] ?? 0 ) !== $n['z'] ) {
			return $zle( 'Táto misia už skončila.' );
		}
		if ( ! empty( $n['o'] ) ) { // výsledok, ktorý ohlásila hra vodiča
			delete_user_meta( $uid, 'mytn_vyknoc' );
			return isset( $n['o']['zle'] ) ? $n['o'] : array( 'hotovo' => $n['o'] + mytn_vykres_po( $uid ) );
		}
		$e = mytn_vykres_druhy( $uid, $n, $now );
		if ( ! $e && ! $n['vedie'] ) {
			delete_user_meta( $uid, 'mytn_vyknoc' );
			return array( 'koniec' => 1 );
		}
		// výsledok mohol vodič zapísať medzitým: vtedy ho táto správa nesmie prepísať
		wp_cache_delete( $uid, 'user_meta' );
		$t = mytn_vykres_noc( $uid, $now );
		if ( $t && empty( $t['o'] ) ) {
			update_user_meta( $uid, 'mytn_vyknoc', array( 'd' => is_array( $in['d'] ?? null ) ? mytn_drez_cisla( $in['d'] ) : null, 'c' => $now ) + $t );
		}
		return array( 'd' => $e['d'] ?? null, 'vek' => $e ? $now - (int) $e['c'] : 0 );
	}
	if ( 'vykchyt' !== $a && 'vykutek' !== $a ) {
		return $zle( 'Neznáma požiadavka.' );
	}
	if ( 'vykchyt' === $a && $now - $m['ch'] < 10000 ) { // zopakovaná požiadavka
		return array( 'eur' => 0, 'profil' => mytn_profil( $uid ) );
	}
	if ( ! $m['z'] || $now - $m['z'] > MYTN_VYKRES_NAJV ) {
		return $zle( 'Misia Výkres z roku 1940 už skončila, začni ju znova.' );
	}
	if ( $n && ! $n['vedie'] ) {
		return $zle( 'Rušeň vedie druhý hráč.' );
	}
	$e  = mytn_vykres_druhy( $uid, $n, $now );
	$e  = $e && $e['c'] > $now - 60000 ? $e : null;
	$on = $e ? (int) $n['p'] : 0;
	if ( 'vykchyt' === $a ) {
		update_user_meta( $uid, 'mytn_vykres', array( 'ch' => $now, 'z' => 0 ) + $m );
		if ( $e ) {
			update_user_meta( $on, 'mytn_vykres', array( 'z' => 0 ) + mytn_vykres_stav( $on ) );
			update_user_meta( $on, 'mytn_vyknoc', array( 'o' => array( 'zle' => mytn_cele( $in['zle'] ?? 0, 0, 4 ), 'eur' => mytn_vykres_pokuta( $on ) ) ) + $e );
		}
		delete_user_meta( $uid, 'mytn_vyknoc' );
		return array( 'eur' => mytn_vykres_pokuta( $uid ), 'profil' => mytn_profil( $uid ) );
	}
	if ( $now - $m['z'] < MYTN_VYKRES_NAJM ) {
		return $zle( 'Rušeň nemohol byť tak rýchlo preč.' );
	}
	$mj = (int) ( $n['mj'] ?? 0 );
	$o  = mytn_vykres_vyplat( $uid, $m['ob'], $now, $mj );
	mytn_mj_zapis( $mj, 'vykres' );
	if ( $e ) { // druhý hráč má tú istú odmenu, keď aspoň raz pomohol
		update_user_meta( $on, 'mytn_vykres', array( 'z' => 0 ) + mytn_vykres_stav( $on ) );
		update_user_meta( $on, 'mytn_vyknoc', array( 'o' => (int) ( $e['d']['d'] ?? 0 ) > 0 ? mytn_vykres_vyplat( $on, $m['ob'], $now, $mj ) : array( 'eur' => 0, 'xp' => 0, 'prvy' => 0, 'nic' => 1 ) ) + $e );
	}
	delete_user_meta( $uid, 'mytn_vyknoc' );
	return $o + mytn_vykres_po( $uid );
}
