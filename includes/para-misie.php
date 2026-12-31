<?php
/**
 * My Trains: misia Posledná para. Hráč (sám alebo vo dvojici) v noci odvezie z depa Prievidza parný rušeň 475.1 (src/para-misia.js, src/para-utek.js). Rušeň sa nedá kúpiť, získa sa len tu.
 * Postup je v user meta mytn_para: u = kedy rušeň prvý raz zachránil, z = začiatok rozohratej misie, ob = jej obtiažnosť, ch = posledné chytenie.
 * Rozohratá misia dvojice je v user meta mytn_paranoc každého hráča zvlášť: z začiatok (spoločný), p druhý hráč, vedie, ob, d posledná správa jeho hry, c jej čas, o výsledok od druhého.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PARA_EUR    = 8000;     // zachránený rušeň, ľahká obtiažnosť
const MYTN_PARA_XP     = 500;
const MYTN_PARA_POKUTA = 500;
const MYTN_PARA_OPAK   = 4;        // opakovaná misia má štvrtinovú odmenu, raz za deň
const MYTN_PARA_NAJM   = 150000;   // ms, rýchlejšie sa zakúriť a ujsť nedá
const MYTN_PARA_NAJV   = 10800000;
const MYTN_PARA_RUSEN  = '4751';

function mytn_para_stav( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_para', true ) : array();
	$d = is_array( $d ) ? $d : array();
	return array( 'u' => (int) ( $d['u'] ?? 0 ), 'z' => (int) ( $d['z'] ?? 0 ), 'ob' => (string) ( $d['ob'] ?? '' ), 'ch' => (int) ( $d['ch'] ?? 0 ) );
}

/** Údaje pre hru. */
function mytn_para_cfg( $uid ) {
	$u = mytn_para_stav( $uid )['u'];
	return array( 'u' => $u ? 1 : 0, 'n' => 'Posledná para', 'eur' => $u ? (int) round( MYTN_PARA_EUR / MYTN_PARA_OPAK ) : MYTN_PARA_EUR, 'xp' => $u ? 0 : MYTN_PARA_XP, 'pokuta' => MYTN_PARA_POKUTA, 'st' => 'Prievidza' );
}

/** Rozohratá misia hráča alebo null. */
function mytn_para_noc( $uid, $now ) {
	$n = $uid ? get_user_meta( $uid, 'mytn_paranoc', true ) : null;
	return is_array( $n ) && ( $n['z'] ?? 0 ) > $now - MYTN_PARA_NAJV ? $n : null;
}

/** Tá istá misia u druhého z dvojice, inak null. */
function mytn_para_druhy( $uid, $n, $now ) {
	$e = $n && $n['p'] ? mytn_para_noc( (int) $n['p'], $now ) : null;
	return $e && (int) $e['p'] === (int) $uid && $e['z'] === $n['z'] ? $e : null;
}

/** Pre stav dvojice: začiatok misie, do ktorej môže druhý hráč prísť, inak 0. */
function mytn_para_spol( $vodic, $druhy, $now ) {
	$n = mytn_para_noc( $vodic, $now );
	return $n && $n['vedie'] && (int) $n['p'] === (int) $druhy && ( $n['c'] ?? 0 ) > $now - 20000 ? (int) $n['z'] : 0;
}

/** Vyplatí zachránený rušeň jednému hráčovi: plná odmena a rušeň sú raz, potom štvrtina raz za deň. */
function mytn_para_vyplat( $uid, $ob, $now ) {
	$m    = mytn_para_stav( $uid );
	$prvy = ! $m['u'];
	$eur  = (int) round( MYTN_PARA_EUR * (float) ( mytn_obtiaznosti()[ $ob ] ?? 1 ) / ( $prvy ? 1 : MYTN_PARA_OPAK ) );
	update_user_meta( $uid, 'mytn_para', array( 'u' => $m['u'] ? $m['u'] : $now, 'z' => 0 ) + $m );
	mytn_pripis( $uid, $prvy ? MYTN_PARA_XP : 0, 0, 0, false, 'para', false ); // založí aj herný účet
	$ma  = mytn_na_ucet( $uid, $eur, 'uloha', 'Misia Posledná para', 'para:' . $uid . ':' . ( $prvy ? 'prvy' : wp_date( 'Y-m-d' ) ) );
	$dar = mytn_garaz_daruj( $uid, MYTN_PARA_RUSEN ) ? 1 : 0; // skúša sa vždy, druhý kus sa nepripíše
	return array( 'eur' => $ma ? $eur : 0, 'xp' => $prvy ? MYTN_PARA_XP : 0, 'prvy' => $prvy ? 1 : 0, 'dar' => $dar );
}

function mytn_para_pokuta( $uid ) {
	return mytn_z_uctu( $uid, MYTN_PARA_POKUTA, 'pokuta', 'Hliadka v depe Prievidza' );
}

/** Údaje po výplate, aby hra hneď ukázala nový stav. */
function mytn_para_po( $uid ) {
	return array( 'profil' => mytn_profil( $uid ), 'misie' => mytn_misie_cfg(), 'stanic' => mytn_misie_stanic_cfg( $uid ) );
}

/** parazac = začiatok, paraprid = druhý hráč sa pridal, paranoc = správa d pre druhú hru, paraprec = hráč odišiel, parachyt = chytili ho a misia sa končí, parautek = rušeň ušiel. */
function mytn_para_rest( $uid, $in, $now ) {
	$zle = fn( $t ) => new WP_Error( 'mytn', $t, array( 'status' => 409 ) );
	$a   = (string) ( $in['akcia'] ?? '' );
	$m   = mytn_para_stav( $uid );
	if ( 'parazac' === $a ) {
		$par = mytn_drez_partak( $uid, $now );
		if ( $par && ! $par[1] ) {
			return $zle( 'Misiu začína ' . mytn_meno( $par[0] ) . ', ten povedie rušeň. Keď ju spustí, príde ti výzva a pridáš sa.' );
		}
		$ob = mytn_obtiaznosti() ? (string) ( $in['obt'] ?? '' ) : '';
		$ob = isset( mytn_obtiaznosti()[ $ob ] ) ? $ob : '';
		update_user_meta( $uid, 'mytn_para', array( 'z' => $now, 'ob' => $ob ) + $m );
		update_user_meta( $uid, 'mytn_paranoc', array( 'z' => $now, 'p' => $par ? $par[0] : 0, 'vedie' => 1, 'ob' => $ob, 'd' => null, 'c' => $now ) );
		return array( 'ok' => true, 'z' => $now, 'druhy' => $par ? mytn_meno( $par[0] ) : '' );
	}
	if ( 'paraprid' === $a ) {
		$par = mytn_drez_partak( $uid, $now );
		$v   = $par && ! $par[1] ? mytn_para_noc( $par[0], $now ) : null;
		if ( ! $v || ! $v['vedie'] || (int) $v['p'] !== (int) $uid || ( $v['c'] ?? 0 ) < $now - 60000 ) {
			return $zle( 'Druhý hráč už misiu Posledná para nehrá.' );
		}
		update_user_meta( $uid, 'mytn_para', array( 'z' => $v['z'], 'ob' => $v['ob'] ) + $m );
		update_user_meta( $uid, 'mytn_paranoc', array( 'z' => $v['z'], 'p' => $par[0], 'vedie' => 0, 'ob' => $v['ob'], 'd' => null, 'c' => $now ) );
		return array( 'ok' => true, 'z' => $v['z'], 'ob' => $v['ob'], 'druhy' => mytn_meno( $par[0] ) );
	}
	$n = mytn_para_noc( $uid, $now );
	if ( 'paraprec' === $a ) {
		if ( $n && (int) ( $in['z'] ?? 0 ) === $n['z'] ) {
			delete_user_meta( $uid, 'mytn_paranoc' );
		}
		return array( 'ok' => true );
	}
	if ( 'paranoc' === $a ) {
		if ( ! $n || (int) ( $in['z'] ?? 0 ) !== $n['z'] ) {
			return $zle( 'Táto misia už skončila.' );
		}
		if ( ! empty( $n['o'] ) ) { // výsledok, ktorý ohlásila hra vodiča
			delete_user_meta( $uid, 'mytn_paranoc' );
			return isset( $n['o']['zle'] ) ? $n['o'] : array( 'hotovo' => $n['o'] + mytn_para_po( $uid ) );
		}
		$e = mytn_para_druhy( $uid, $n, $now );
		if ( ! $e && ! $n['vedie'] ) {
			delete_user_meta( $uid, 'mytn_paranoc' );
			return array( 'koniec' => 1 );
		}
		// výsledok mohol vodič zapísať medzitým: vtedy ho táto správa nesmie prepísať
		wp_cache_delete( $uid, 'user_meta' );
		$t = mytn_para_noc( $uid, $now );
		if ( $t && empty( $t['o'] ) ) {
			update_user_meta( $uid, 'mytn_paranoc', array( 'd' => is_array( $in['d'] ?? null ) ? mytn_drez_cisla( $in['d'] ) : null, 'c' => $now ) + $t );
		}
		return array( 'd' => $e['d'] ?? null, 'vek' => $e ? $now - (int) $e['c'] : 0 );
	}
	if ( 'parachyt' !== $a && 'parautek' !== $a ) {
		return $zle( 'Neznáma požiadavka.' );
	}
	if ( 'parachyt' === $a && $now - $m['ch'] < 10000 ) { // zopakovaná požiadavka
		return array( 'eur' => 0, 'profil' => mytn_profil( $uid ) );
	}
	if ( ! $m['z'] || $now - $m['z'] > MYTN_PARA_NAJV ) {
		return $zle( 'Misia Posledná para už skončila, začni ju znova.' );
	}
	if ( $n && ! $n['vedie'] ) {
		return $zle( 'Rušeň vedie druhý hráč.' );
	}
	$e  = mytn_para_druhy( $uid, $n, $now );
	$e  = $e && $e['c'] > $now - 60000 ? $e : null;
	$on = $e ? (int) $n['p'] : 0;
	if ( 'parachyt' === $a ) {
		update_user_meta( $uid, 'mytn_para', array( 'ch' => $now, 'z' => 0 ) + $m );
		if ( $e ) {
			update_user_meta( $on, 'mytn_para', array( 'z' => 0 ) + mytn_para_stav( $on ) );
			update_user_meta( $on, 'mytn_paranoc', array( 'o' => array( 'zle' => mytn_cele( $in['zle'] ?? 0, 0, 4 ), 'eur' => mytn_para_pokuta( $on ) ) ) + $e );
		}
		delete_user_meta( $uid, 'mytn_paranoc' );
		return array( 'eur' => mytn_para_pokuta( $uid ), 'profil' => mytn_profil( $uid ) );
	}
	if ( $now - $m['z'] < MYTN_PARA_NAJM ) {
		return $zle( 'Rušeň nemohol byť tak rýchlo preč.' );
	}
	$o = mytn_para_vyplat( $uid, $m['ob'], $now );
	if ( $e ) { // druhý hráč má tú istú odmenu, keď aspoň raz pomohol
		update_user_meta( $on, 'mytn_para', array( 'z' => 0 ) + mytn_para_stav( $on ) );
		update_user_meta( $on, 'mytn_paranoc', array( 'o' => (int) ( $e['d']['d'] ?? 0 ) > 0 ? mytn_para_vyplat( $on, $m['ob'], $now ) : array( 'eur' => 0, 'xp' => 0, 'prvy' => 0, 'dar' => 0, 'nic' => 1 ) ) + $e );
	}
	delete_user_meta( $uid, 'mytn_paranoc' );
	return $o + mytn_para_po( $uid );
}

/** Misia v spoločnom zozname podľa staníc (includes/misie-stanic.php). */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$n   = mytn_obtiaznosti() ?: array( 1 );
	$o   = (array) $o;
	$o[] = array( 'st' => 'Prievidza', 'n' => 'Historické parné rušne', 'kto' => '', 'kde' => 'Hrať online', 'm' => array( array( 'id' => 'para', 'n' => 'Posledná para', 't' => 'V noci zachráň z depa parný rušeň Šľachtičná: nájdi páku, zakúr, otoč ho na točni a ujdi polícii. Dá sa hrať sám aj vo dvojici. Rušeň ti ostane.', 'hraci' => 1, 'eur' => array( (int) round( MYTN_PARA_EUR * min( $n ) ), (int) round( MYTN_PARA_EUR * max( $n ) ) ), 'druh' => 'pribeh', 'hot' => mytn_para_stav( get_current_user_id() )['u'] > 0 ) ) );
	return $o;
} );
