<?php
/**
 * My Trains: misie zlatých baní pod zemou (src/bana-misie.js, pre Hodrušu a Pezinok src/bana-dalsie.js). Hrá ich majiteľ tej bane, ktorej misia patrí, vo dvojici stačí, že baňu má jeden z dvoch (rola banik v includes/spolocne.php).
 * Priebeh drží každý hráč vo vlastnej user meta mytn_bm_ide, aby si dvaja navzájom neprepisovali údaje: id misie, z začiatok (spoločný kľúč), ob obtiažnosť, p druhý hráč, vedie,
 * k hotové kroky (len u vedúceho), kc čas posledného kroku, kt časy krokov, ev udalosti hráča (čerpadlá, telefón, voľno, úlohy závozníka), poz posledná poloha, pok znížená odmena.
 * Splnené misie sú v mytn_bm: s = id => kedy prvýkrát, posl = posledná začatá a nedokončená misia, id => začiatok (includes/restart.php).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** id => n názov, t text, eur odmena v ľahkej, xp, hraci najmenej a najviac, k počet krokov, min najkratší možný čas (ms), po = ktorú misiu treba splniť predtým, bana = kľúč z MYTN_BANE (bez neho Kremnica) */
const MYTN_BM = array(
	'fara'  => array( 'n' => 'Prvá fára', 't' => 'Prvá zmena nového majiteľa: lampa, desať vozíkov rudy, výhybňa a výťah.', 'eur' => 6000, 'xp' => 500, 'hraci' => array( 1, 1 ), 'k' => 5, 'min' => 420000, 'po' => '' ),
	'voda'  => array( 'n' => 'Voda na koľaji', 't' => 'Do bane tečie voda a prúd stačí len na dve čerpadlá z troch. Jeden vedie vlak, druhý prepína čerpadlá.', 'eur' => 12000, 'xp' => 900, 'hraci' => array( 2, 2 ), 'k' => 4, 'min' => 420000, 'po' => '' ),
	'proti' => array( 'n' => 'Protivlak', 't' => 'Dva banské vlaky, jedna koľaj a jediná výhybňa. Dohodnúť sa dá len banským telefónom.', 'eur' => 14000, 'xp' => 1000, 'hraci' => array( 2, 2 ), 'k' => 5, 'min' => 900000, 'po' => '' ),
	'vozik' => array( 'n' => 'Trinásty vozík', 't' => 'Príbeh, 1. časť. O polnoci stíchnu čerpadlá a dvanásť vozíkov zlata musí byť dovtedy hore. Potom čaká nočný vlak do Bratislavy.', 'eur' => 12000, 'xp' => 1200, 'hraci' => array( 1, 2 ), 'k' => 6, 'min' => 600000, 'po' => 'fara' ),
	'spad'   => array( 'n' => 'Dlhý spád', 't' => 'Desať vozíkov dolu dlhým kopcom. Vyskúšaj brzdu, zastav pred červenou lampou a presne pri výťahu.', 'eur' => 5000, 'xp' => 400, 'hraci' => array( 1, 1 ), 'k' => 5, 'min' => 300000, 'po' => '', 'bana' => 'hodrusa' ),
	'smena'  => array( 'n' => 'Tichá smena', 't' => 'Vypadol prúd, lampy aj reflektor nesvietia. Jeden vedie vlak potme, druhý ide pred ním s lampou a dáva znamenia.', 'eur' => 10000, 'xp' => 800, 'hraci' => array( 2, 2 ), 'k' => 4, 'min' => 300000, 'po' => '', 'bana' => 'hodrusa' ),
	'metrov' => array( 'n' => 'Štyridsať metrov', 't' => 'Na starej mape je päť krížikov, zlato je len pri dvoch. Jeden zastavuje vlak, druhý skúma steny.', 'eur' => 12000, 'xp' => 900, 'hraci' => array( 2, 2 ), 'k' => 5, 'min' => 360000, 'po' => '', 'bana' => 'hodrusa' ),
	'vino'   => array( 'n' => 'Víno a zlato', 't' => 'Sedem vozíkov rudy a tri so sudmi starého vína. Do kopca najviac 5 km/h, každé trhnutie kúsok vína vyleje.', 'eur' => 6000, 'xp' => 500, 'hraci' => array( 1, 1 ), 'k' => 4, 'min' => 480000, 'po' => '', 'bana' => 'pezinok' ),
	'nadva'  => array( 'n' => 'Na dvakrát', 't' => 'Ruda je mokrá a ťažká, do kopca vytiahneš len polovicu vlaku. Druhý hráč odpája, brzdí a sype piesok.', 'eur' => 11000, 'xp' => 900, 'hraci' => array( 2, 2 ), 'k' => 5, 'min' => 600000, 'po' => '', 'bana' => 'pezinok' ),
	'kamen'  => array( 'n' => 'Čierny kameň', 't' => 'Desať vozíkov v zlom poradí. Jeden prezerá a váži kamene, druhý triedi vlak na dve koľaje. Hore smie len zlato.', 'eur' => 13000, 'xp' => 1000, 'hraci' => array( 2, 2 ), 'k' => 4, 'min' => 300000, 'po' => '', 'bana' => 'pezinok' ),
);
const MYTN_BM_BANA = 'kremnica';
const MYTN_BM_MS   = 10800000; // misia sa dá dohrať najneskôr 3 hodiny od začiatku
const MYTN_BM_OPAK = 4;        // opakovaná misia má štvrtinovú odmenu a platí sa raz za deň
const MYTN_BM_KROK = 3000;     // medzi dvomi krokmi prejde najmenej toľko ms

function mytn_bm_misie() {
	return (array) apply_filters( 'mytn_bana_misie', MYTN_BM );
}

/** Údaje bane, ktorej misia patrí: kľúč bana a riadok z MYTN_BANE. */
function mytn_bm_bana( $id ) {
	$b = mytn_bm_misie()[ $id ]['bana'] ?? MYTN_BM_BANA;
	return array( 'bana' => $b ) + MYTN_BANE[ $b ];
}

function mytn_bm_stav( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_bm', true ) : array();
	$d = is_array( $d ) ? $d : array();
	return array( 's' => (array) ( $d['s'] ?? array() ) ) + $d;
}

/** Rozohratá misia hráča alebo null. */
function mytn_bm_ide( $uid, $now ) {
	$d = get_user_meta( $uid, 'mytn_bm_ide', true );
	return is_array( $d ) && isset( mytn_bm_misie()[ $d['id'] ?? '' ] ) && $d['z'] > $now - MYTN_BM_MS ? $d : null;
}

/** Dvojica baníkov z pohľadu hráča alebo null. */
function mytn_bm_dvojica( $uid, $now ) {
	$d = $uid ? mytn_spol( $uid, $now ) : null;
	return mytn_spol_volna( $d ) ? $d : null;
}

/** Prečo hráč misiu nemôže začať, prázdne = môže. $zoznam = či ju má v ponuke, druhého si môže nájsť aj potom. */
function mytn_bm_preco( $uid, $id, $now, $zoznam = false ) {
	$m  = mytn_bm_misie()[ $id ];
	$d  = mytn_bm_dvojica( $uid, $now );
	$on = $d ? (int) $d['s'] : 0;
	$b  = mytn_bm_bana( $id );
	if ( ! mytn_ban_ma( $uid, $b['bana'] ) && ! ( $on && mytn_ban_ma( $on, $b['bana'] ) ) ) {
		return 'Misie bane majú jej majitelia. ' . $b['n'] . ' sa kupuje v časti Moje impérium, vo dvojici stačí, že ju má jeden z vás.';
	}
	if ( '' !== $m['po'] && ! isset( mytn_bm_stav( $uid )['s'][ $m['po'] ] ) && ! ( $on && isset( mytn_bm_stav( $on )['s'][ $m['po'] ] ) ) ) {
		return 'Najprv splň misiu ' . mytn_bm_misie()[ $m['po'] ]['n'] . '.';
	}
	$v = mytn_bm_pokus( $uid, $id, $now );
	if ( mytn_mj_dnes( $v, 'bm-' . $id ) ) {
		return $v === (int) $uid ? 'Dnes si ju už splnil, znova pôjde po polnoci.' : 'Hráč, ktorý má baňu, ju má dnes už splnenú. Znova pôjde po polnoci.';
	}
	if ( $zoznam ) {
		return '';
	}
	if ( $m['hraci'][0] > 1 && ! $on ) {
		return 'Táto misia je pre dvoch. Na mape hráčov (M) vyber hráča a pozvi ho do misie.';
	}
	return $m['hraci'][1] > 1 && $d && $d['vodic'] !== $uid ? 'Misiu začína ten, kto vedie vlak. Keď ju spustí, pripojíš sa k nemu.' : '';
}

/** Komu sa ráta denný pokus: majiteľovi bane, ktorý vedúceho pozval, inak vedúcemu, a keď baňu nemá, jeho druhému hráčovi. */
function mytn_bm_pokus( $uid, $id, $now ) {
	$d  = mytn_bm_dvojica( $uid, $now );
	$on = $d ? (int) $d['s'] : 0;
	$b  = mytn_bm_bana( $id )['bana'];
	return $on && mytn_ban_ma( $on, $b ) && ( mytn_spol_znova( $uid, $now ) || ! mytn_ban_ma( $uid, $b ) ) ? $on : (int) $uid;
}

/** Koľko misia zaplatí hráčovi: plná odmena je raz, potom štvrtina raz za deň. */
function mytn_bm_eur( $uid, $id, $ob ) {
	$prvy = ! isset( mytn_bm_stav( $uid )['s'][ $id ] );
	return (int) round( mytn_bm_misie()[ $id ]['eur'] * (float) ( mytn_obtiaznosti()[ $ob ] ?? 1 ) / ( $prvy ? 1 : MYTN_BM_OPAK ) );
}

/** Ponuka pre hru: misie s dôvodom zámku a či hráč baňu má (môže pozývať). */
function mytn_bm_cfg( $uid ) {
	$now = (int) round( microtime( true ) * 1000 );
	$s   = mytn_bm_stav( $uid )['s'];
	$o   = array();
	foreach ( mytn_bm_misie() as $id => $m ) {
		$o[] = array( 'id' => $id, 'n' => $m['n'], 't' => $m['t'], 'eur' => mytn_bm_eur( $uid, $id, '' ), 'xp' => isset( $s[ $id ] ) ? 0 : $m['xp'], 'hraci' => $m['hraci'], 'ok' => isset( $s[ $id ] ) ? 1 : 0, 'zam' => mytn_bm_preco( $uid, $id, $now, true ), 'st' => mytn_bm_bana( $id )['zel'] );
	}
	return array( 'ma' => array_filter( array_keys( MYTN_BANE ), fn( $b ) => mytn_ban_ma( $uid, $b ) ) ? 1 : 0, 'm' => $o );
}

/** Spoločný stav misie pre hru hráča. */
function mytn_bm_pre( $uid, $d, $now ) {
	$e = $d['p'] ? mytn_bm_ide( $d['p'], $now ) : null;
	$e = $e && $e['z'] === $d['z'] ? $e : null;
	$v = $d['vedie'] ? $d : $e;
	$o = array( 'id' => $d['id'], 'z' => $d['z'], 'now' => $now, 'vedie' => $d['vedie'], 'ob' => $d['ob'], 'k' => (int) ( $v['k'] ?? 0 ), 'k2' => (int) ( $v['kt'][2] ?? 0 ), 'pok' => empty( $d['pok'] ) && empty( $e['pok'] ) ? 0 : 1, 'ev' => array() );
	foreach ( array( $d, $e ) as $i => $q ) {
		foreach ( (array) ( $q['ev'] ?? array() ) as $x ) {
			$o['ev'][] = array( $x[0], $x[1], $x[2], $i ? 0 : 1 ); // čas, druh, hodnota, moja
		}
	}
	usort( $o['ev'], fn( $a, $b ) => $a[0] <=> $b[0] );
	if ( $d['p'] ) {
		$o['druhy'] = $e ? array( 'meno' => mytn_meno( $d['p'] ), 'poz' => $e['poz'] ?? null, 'vek' => isset( $e['pc'] ) ? $now - $e['pc'] : -1 ) : null;
	}
	return $o;
}

function mytn_bm_uloz( $uid, $d ) {
	update_user_meta( $uid, 'mytn_bm_ide', $d );
}

/** Nová ponuka po misii: dnes je už splnená a po časti príbehu pod zemou sa otvorí nočný vlak. Ponuka sa ráta pre prihláseného, druhý hráč ju dostane, keď si odmenu vyzdvihne. */
function mytn_bm_dalsia( $uid ) {
	return get_current_user_id() === (int) $uid ? mytn_zlato_ponuka( $uid ) : array();
}

/** Vyplatí splnenú misiu jednému hráčovi. */
function mytn_bm_vyplat( $uid, $d, $pok, $now ) {
	$m    = mytn_bm_misie()[ $d['id'] ];
	$s    = mytn_bm_stav( $uid );
	$prvy = ! isset( $s['s'][ $d['id'] ] );
	$eur  = (int) round( mytn_bm_eur( $uid, $d['id'], $d['ob'] ) * ( $pok ? 0.75 : 1 ) );
	$eur  = (int) apply_filters( 'mytn_bana_eur', $eur, $uid, $d );
	$xp   = $prvy ? $m['xp'] : 0;
	if ( mytn_cheat( $uid ) ) {
		return array( 'eur' => 0, 'xp' => 0, 'prvy' => 0, 'pok' => $pok, 'profil' => mytn_profil( $uid ), 'bm' => mytn_bm_cfg( $uid ) );
	}
	if ( $prvy ) {
		$s['s'][ $d['id'] ] = $now;
	}
	unset( $s['posl'] ); // splnená misia sa nereštartuje
	update_user_meta( $uid, 'mytn_bm', $s );
	mytn_pripis( $uid, $xp, 0, 0, false, 'bana', false ); // založí aj herný účet
	$ma = $eur > 0 && mytn_na_ucet( $uid, $eur, 'uloha', 'Misia bane: ' . $m['n'], 'bm:' . $uid . ':' . $d['id'] . ':' . ( $prvy ? 'prvy' : wp_date( 'Y-m-d' ) ) );
	$o  = array( 'eur' => $ma ? $eur : 0, 'xp' => $xp, 'prvy' => $prvy ? 1 : 0, 'pok' => $pok ) + mytn_bm_dalsia( $uid );
	$o  = (array) apply_filters( 'mytn_bana_vyplata', $o, $uid, $d );
	return $o + array( 'profil' => mytn_profil( $uid ), 'bm' => mytn_bm_cfg( $uid ) );
}

/**
 * Akcie: bmcfg (ponuka), bmzac (začiatok), bmstav (poloha poz, nové udalosti ev, zníženie odmeny pok; vráti spoločný stav), bmkrok (hotový krok k), bmkoniec (hráč odišiel), bmvolba a bmnoc (odpoveď v na voľbu, ktorú poslal server).
 */
function mytn_bm_rest( $uid, $in, $now ) {
	$zle = fn( $t, $s = 409 ) => new WP_Error( 'bana', $t, array( 'status' => $s ) );
	$a   = (string) ( $in['akcia'] ?? '' );
	if ( 'bmcfg' === $a ) {
		return array( 'bm' => mytn_bm_cfg( $uid ) );
	}
	if ( 'bmzac' === $a ) {
		$id = is_string( $in['id'] ?? null ) ? $in['id'] : '';
		if ( ! isset( mytn_bm_misie()[ $id ] ) ) {
			return $zle( 'Táto misia v bani nie je.', 400 );
		}
		$x = mytn_bm_dvojica( $uid, $now );
		$d = mytn_bm_ide( $uid, $now );
		if ( $x && $x['vodic'] !== $uid && $d && $d['id'] === $id && ! $d['vedie'] && mytn_bm_pre( $uid, $d, $now )['druhy'] ) {
			return array( 'bana' => mytn_bm_pre( $uid, $d, $now ) ); // druhý hráč sa pripája k misii, ktorú začal vedúci
		}
		if ( mytn_bm_misie()[ $id ]['hraci'][1] > 1 ) {
			mytn_spol_nastav( $uid, $now, 'banik' );
		}
		$p = mytn_bm_preco( $uid, $id, $now );
		if ( '' !== $p ) {
			return $zle( $p );
		}
		if ( ! empty( $in['restart'] ) && function_exists( 'mytn_res_plat' ) ) {
			$p = mytn_res_plat( $uid, 'bm-' . $id, $in['restart'], $now );
			if ( $p ) {
				return $p;
			}
		}
		$ob = mytn_obtiaznosti() ? (string) ( $in['obt'] ?? '' ) : '';
		$ob = isset( mytn_obtiaznosti()[ $ob ] ) ? $ob : '';
		$on = $x && mytn_bm_misie()[ $id ]['hraci'][1] > 1 ? (int) $x['s'] : 0;
		$d  = array( 'id' => $id, 'z' => $now, 'ob' => $ob, 'p' => $on, 'vedie' => 1, 'k' => 0, 'kc' => $now, 'ev' => array(), 'mj' => mytn_bm_pokus( $uid, $id, $now ) );
		mytn_bm_uloz( $uid, $d );
		update_user_meta( $uid, 'mytn_bm', array( 'posl' => array( $id => $now ) ) + mytn_bm_stav( $uid ) ); // rozohratá misia pre reštart
		if ( $on ) {
			mytn_bm_uloz( $on, array( 'p' => $uid, 'vedie' => 0 ) + $d );
			mytn_spol_sprava( $uid, $on, 'spolbana', $id, -1, $now );
		}
		return array( 'bana' => mytn_bm_pre( $uid, $d, $now ) );
	}
	if ( 'bmnoc' === $a ) { // nočný vlak: odkazy a voľby zo servera
		return array( 'ukaz' => apply_filters( 'mytn_bana_noc', null, $uid, mb_substr( (string) ( is_scalar( $in['v'] ?? null ) ? $in['v'] : '' ), 0, 20 ), $now ), 'profil' => mytn_profil( $uid ) );
	}
	$d = mytn_bm_ide( $uid, $now );
	if ( ! $d ) {
		$o = mytn_bm_odovzdaj( $uid );
		if ( $o ) {
			return $o;
		}
		return $zle( 'Táto misia už skončila, začni ju znova.' );
	}
	if ( 'bmkoniec' === $a ) {
		delete_user_meta( $uid, 'mytn_bm_ide' );
		return array( 'ok' => true );
	}
	if ( 'bmstav' === $a ) {
		$p = is_array( $in['poz'] ?? null ) ? $in['poz'] : array();
		$d['poz'] = array( 'u' => round( (float) ( $p['u'] ?? 0 ), 1 ), 't' => mytn_cele( $p['t'] ?? 0, 0, 1 ), 'd' => (int) ( $p['d'] ?? 1 ) < 0 ? -1 : 1, 'v' => round( max( -9, min( 9, (float) ( $p['v'] ?? 0 ) ) ), 2 ), 'n' => mytn_cele( $p['n'] ?? 0, 0, 20 ), 'f' => mytn_cele( $p['f'] ?? 0, 0, 20 ), 'w' => round( (float) ( $p['w'] ?? 0 ), 1 ) );
		$d['pc']  = $now;
		foreach ( array_slice( is_array( $in['ev'] ?? null ) ? $in['ev'] : array(), 0, 5 ) as $x ) {
			if ( is_array( $x ) && in_array( $x[0] ?? '', array( 'cerp', 'tel', 'volno', 'uloha' ), true ) ) {
				$d['ev'][] = array( $now, $x[0], mytn_cele( $x[1] ?? 0, 0, 99 ) );
			}
		}
		$d['ev'] = array_slice( $d['ev'], -150 );
		if ( ! empty( $in['pok'] ) ) {
			$d['pok'] = 1;
		}
		$d = (array) apply_filters( 'mytn_bana_stav', $d, $uid, $in, $now );
		mytn_bm_uloz( $uid, $d );
		return array( 'bana' => (array) apply_filters( 'mytn_bana_pre', mytn_bm_pre( $uid, $d, $now ), $uid, $d, $now ) );
	}
	if ( 'bmvolba' === $a ) { // odpoveď na voľbu, ktorú poslal server (ukaz)
		$d = (array) apply_filters( 'mytn_bana_volba', $d, $uid, mb_substr( (string) ( is_scalar( $in['v'] ?? null ) ? $in['v'] : '' ), 0, 20 ), $now );
		mytn_bm_uloz( $uid, $d );
		return array( 'bana' => (array) apply_filters( 'mytn_bana_pre', mytn_bm_pre( $uid, $d, $now ), $uid, $d, $now ) );
	}
	if ( 'bmkrok' === $a ) {
		$v = $d['vedie'] ? $uid : (int) $d['p'];
		$q = $d['vedie'] ? $d : mytn_bm_ide( $v, $now );
		if ( ! $q || $q['z'] !== $d['z'] ) {
			return $zle( 'Druhý hráč z bane odišiel.' );
		}
		$m = mytn_bm_misie()[ $d['id'] ];
		$k = (int) ( $in['k'] ?? 0 );
		if ( $k <= (int) $q['k'] ) { // zopakovaná požiadavka
			return array( 'bana' => (array) apply_filters( 'mytn_bana_pre', mytn_bm_pre( $uid, $d, $now ), $uid, $d, $now ) );
		}
		if ( $k !== (int) $q['k'] + 1 || $k > $m['k'] || $now - $q['kc'] < MYTN_BM_KROK ) {
			return $zle( 'Tento krok ešte nie je na rade.' );
		}
		if ( $k === $m['k'] && $now - $q['z'] < $m['min'] ) {
			return $zle( 'Tak rýchlo sa vozíky odviezť nedali.' );
		}
		$q['k']  = $k;
		$q['kc'] = $now;
		$q['kt'][ $k ] = $now;
		if ( $k < $m['k'] ) {
			mytn_bm_uloz( $v, $q );
			$d = $d['vedie'] ? $q : $d;
			return array( 'bana' => (array) apply_filters( 'mytn_bana_pre', mytn_bm_pre( $uid, $d, $now ), $uid, $d, $now ) );
		}
		$pok = mytn_bm_pre( $uid, $d, $now )['pok'];
		delete_user_meta( $uid, 'mytn_bm_ide' );
		mytn_mj_zapis( (int) ( $q['mj'] ?? 0 ), 'bm-' . $d['id'] );
		$o = mytn_bm_vyplat( $uid, $d, $pok, $now );
		if ( $d['p'] ) { // druhý hráč dostane svoju odmenu hneď a hra mu ju ukáže pri najbližšej správe
			$e = mytn_bm_ide( (int) $d['p'], $now );
			if ( $e && $e['z'] === $d['z'] ) {
				delete_user_meta( (int) $d['p'], 'mytn_bm_ide' );
				$j = mytn_bm_vyplat( (int) $d['p'], $e, $pok, $now );
				set_transient( 'mytn_bm_o_' . (int) $d['p'], array( 'z' => $d['z'], 'id' => $d['id'] ) + $j, 600 );
			}
		}
		return array( 'hotovo' => $o );
	}
	return $zle( 'Neznáma akcia.', 400 );
}

/** Stav po skončení: hráč, ktorého misiu ukončil druhý, si odmenu vyzdvihne raz. */
function mytn_bm_odovzdaj( $uid ) {
	$o = get_transient( 'mytn_bm_o_' . $uid );
	if ( is_array( $o ) ) {
		delete_transient( 'mytn_bm_o_' . $uid );
		return array( 'hotovo' => $o + mytn_bm_dalsia( $uid ) );
	}
	return null;
}

add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$now = (int) round( microtime( true ) * 1000 );
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$n   = mytn_ban_nast();
	$S   = array();
	foreach ( mytn_bm_misie() as $id => $q ) {
		$S[ mytn_bm_bana( $id )['bana'] ][] = array( 'id' => 'bm-' . $id, 'n' => $q['n'], 't' => $q['t'], 'hraci' => $q['hraci'][1], 'eur' => array( (int) round( $q['eur'] * min( $ob ) ), (int) round( $q['eur'] * max( $ob ) ) ), 'druh' => 'pribeh', 'pod' => mytn_bm_preco( $uid, $id, $now, true ), 'dnes' => mytn_mj_dnes( mytn_bm_pokus( $uid, $id, $now ), 'bm-' . $id ), 'hot' => isset( mytn_bm_stav( $uid )['s'][ $id ] ) ? 1 : 0 );
	}
	$o = (array) $o;
	foreach ( $S as $b => $m ) {
		$volna = $n['zap'] && ! mytn_ban_ma( $uid, $b );
		$o[]   = array( 'st' => MYTN_BANE[ $b ]['zel'], 'n' => 'Misie zlatej bane', 'kde' => 'Hrať online', 'typ' => 'specialna', 'nema' => ! mytn_ban_ma( $uid, $b ), 'kup' => $volna ? array( 'bana', $b, $n[ 'cena_' . $b ], 0 ) : null, 'm' => $m );
	}
	return $o;
} );
