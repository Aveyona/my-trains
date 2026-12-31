<?php
/**
 * My Trains: misie s pákovou drezinou. Prvú hrá jeden hráč alebo dvojica pešo: vo Vrútkach v noci nájde kľúč a drezinu, nesmie ho chytiť hliadka a na výhybke ujde polícii (src/drezina-misia.js).
 * Rozohratá nočná misia je v user meta mytn_dreznoc každého hráča zvlášť, aby si dvaja navzájom neprepisovali údaje: z začiatok (spoločný kľúč), p druhý hráč, vedie, ob, d posledná správa jeho hry, c jej čas, o výsledok od druhého.
 * Tým sa odomknú tri misie na Oravu pre dvoch (data/misie-drezina.json, src/pumpari.js). Stačí, že drezinu zachránil jeden z dvojice. Kto splní všetky tri, dostane drezinu natrvalo.
 * Postup je v user meta mytn_drez: u = kedy drezinu zachránil, s = splnené misie, p = misie s vyplatenou plnou odmenou, dar = kedy drezinu dostal, z = začiatok nočnej misie, ob = jej obtiažnosť, ch = posledné chytenie.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_DREZ        = array( 'hdrez1', 'hdrez2', 'hdrez3' ); // poradie misií pre dvoch, rovnaké id sú v data/misie-drezina.json
const MYTN_DREZ_EUR    = 5000;    // zachránená drezina, ľahká obtiažnosť
const MYTN_DREZ_XP     = 300;
const MYTN_DREZ_POKUTA = 500;
const MYTN_DREZ_OPAK   = 4;       // opakovaná misia má štvrtinovú odmenu
const MYTN_DREZ_NAJM   = 45000;   // ms, rýchlejšie sa drezina zo stanice odviezť nedá (beh k drezine aspoň 124 m, potom asi 580 m na drezine najviac 100 km/h)
const MYTN_DREZ_NAJV   = 10800000;
const MYTN_DREZ_KROKY  = 3;       // úloh parťáka v každej misii

function mytn_drez_stav( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_drez', true ) : array();
	$d = is_array( $d ) ? $d : array();
	return array( 'u' => (int) ( $d['u'] ?? 0 ), 's' => array_values( array_intersect( MYTN_DREZ, (array) ( $d['s'] ?? array() ) ) ), 'p' => array_values( array_intersect( MYTN_DREZ, (array) ( $d['p'] ?? array() ) ) ), 'dar' => (int) ( $d['dar'] ?? 0 ), 'z' => (int) ( $d['z'] ?? 0 ), 'ob' => (string) ( $d['ob'] ?? '' ), 'ch' => (int) ( $d['ch'] ?? 0 ) );
}

/** Druhý z dvojice na drezine: array( číslo hráča, vedie $uid ), alebo null. */
function mytn_drez_partak( $uid, $now ) {
	$d = $uid ? mytn_spol( $uid, $now ) : null;
	return mytn_spol_volna( $d ) ? array( (int) $d['s'], $d['vodic'] === $uid ) : null;
}

/** Prečo hráč nesmie misiu prijať, prázdne = smie. $zoznam = len či ju má v ponuke, parťáka si môže nájsť až potom. */
function mytn_drez_preco( $uid, $id, $zoznam = false ) {
	$i = array_search( $id, MYTN_DREZ, true );
	if ( false === $i ) {
		return '';
	}
	$par = mytn_drez_partak( $uid, (int) round( microtime( true ) * 1000 ) );
	$ja  = mytn_drez_stav( $uid );
	$on  = $par ? mytn_drez_stav( $par[0] ) : array( 'u' => 0, 's' => array() );
	if ( ! $ja['u'] && ! $on['u'] ) {
		return 'Najprv vo Vrútkach zachráň drezinu v misii Nočná zmena.';
	}
	if ( $i && ! in_array( MYTN_DREZ[ $i - 1 ], array_merge( $ja['s'], $on['s'] ), true ) ) {
		return 'Najprv splňte predchádzajúcu misiu s drezinou.';
	}
	if ( $zoznam ) {
		return '';
	}
	if ( ! $par ) {
		return 'Táto misia je pre dvoch. Na mape hráčov (M) vyber hráča a pozvi ho do misie.';
	}
	return $par[1] ? '' : 'Misiu prijíma ten, kto drezinu vedie. Ty nastúp k nemu.';
}

/** Odmena vodiča pri prijatí: plná je len raz. */
function mytn_drez_eur( $uid, $id, $eur ) {
	return in_array( $id, MYTN_DREZ, true ) && in_array( $id, mytn_drez_stav( $uid )['p'], true ) ? (int) round( $eur / MYTN_DREZ_OPAK ) : $eur;
}

/** Koľko úloh parťáka je hotových, 0 až 3. */
function mytn_drez_uloh( $d ) {
	$n = 0;
	for ( $i = 0; $i < MYTN_DREZ_KROKY; $i++ ) {
		$n += (int) ( $d['dr'] ?? 0 ) >> $i & 1;
	}
	return $n;
}

/** Podiel parťáka: kto spravil aspoň dve úlohy z troch, má celú odmenu. */
function mytn_drez_podiel( $d ) {
	return min( 1, mytn_drez_uloh( $d ) / 2 );
}

/** Stav misie dvojice pre obe hry; tp = ako kto pumpuje, najprv vodič, potom parťák (0 nepumpuje, 1 len drží tempo až 4 presne v rytme, 5 vypadol z dreziny). */
function mytn_drez_uloha( $v, $now ) {
	$t = (array) ( $v['tp'] ?? array() );
	$n = get_user_meta( $v['vodic'], 'mytn_dreznoc', true );
	return array( 'noc' => is_array( $n ) && ! empty( $n['p'] ) && (int) $n['p'] === (int) $v['s'] && ( $n['c'] ?? 0 ) > $now - ( empty( $n['d'] ) ? 120000 : 20000 ) /* prvá správa príde, až keď sa vodičovi načíta stanica */ ? (int) $n['z'] : 0, 'dr' => (int) ( $v['dr'] ?? 0 ), 'drc' => (int) ( $v['drc'] ?? 0 ), 'drk' => (array) ( $v['drk'] ?? array() ), 'dm' => (string) ( $v['dm'] ?? '' ), 'tp' => array_map( fn( $i ) => isset( $t[ $i ][1] ) && $t[ $i ][1] > $now - 60000 ? (int) $t[ $i ][0] : 0, array( 0, 1 ) ) );
}

/** Vodič prijal misiu $id (prázdne = inú): úlohy začínajú od nuly. */
function mytn_drez_nova( $d, $id = '' ) {
	unset( $d['dr'], $d['drc'], $d['drk'], $d['dm'] );
	return in_array( $id, MYTN_DREZ, true ) ? $d + array( 'dm' => $id ) : $d;
}

/** Zapíše splnenú misiu jednému hráčovi a po tretej mu raz pripíše drezinu. */
function mytn_drez_zapis( $uid, $id, $now ) {
	$d      = mytn_drez_stav( $uid );
	$d['s'] = array_values( array_unique( array_merge( $d['s'], array( $id ) ) ) );
	$d['p'] = array_values( array_unique( array_merge( $d['p'], array( $id ) ) ) );
	$dar    = 0;
	if ( ! $d['dar'] && ! array_diff( MYTN_DREZ, $d['s'] ) ) {
		$dar      = mytn_garaz_daruj( $uid, 'drezina' ) ? 1 : 0; // kto si ju kúpil skôr, druhú nedostane
		$d['dar'] = $now;
	}
	update_user_meta( $uid, 'mytn_drez', $d );
	return array( 'n' => count( $d['s'] ), 'z' => count( MYTN_DREZ ), 'dar' => $dar );
}

/** Misia je v cieli: volá sa pred odmenou dvojice, tá úlohy vynuluje. Vráti údaje na kartu alebo null. */
function mytn_drez_hotova( $uid, $id, $eur, $now ) {
	if ( ! $uid || ! in_array( $id, MYTN_DREZ, true ) ) {
		return null;
	}
	$par = mytn_drez_partak( $uid, $now );
	$v   = $par && $par[1] ? mytn_spol_meta( $uid ) : null;
	if ( ! $v || ! mytn_drez_uloh( $v ) ) { // parťák odišiel alebo nič neurobil: plná odmena je preč, ale misia sa neráta
		$d      = mytn_drez_stav( $uid );
		$d['p'] = array_values( array_unique( array_merge( $d['p'], array( $id ) ) ) );
		update_user_meta( $uid, 'mytn_drez', $d );
		return array( 'n' => count( $d['s'] ), 'z' => count( MYTN_DREZ ), 'dar' => 0, 'sam' => 1 );
	}
	// odmena vodiča je pri opakovaní štvrtinová, parťákova sa riadi tým, či misiu hral prvý raz on
	$ja  = in_array( $id, (array) mytn_drez_stav( $uid )['p'], true );
	$on  = mytn_drez_stav( $par[0] );
	$jeh = $eur * ( $ja ? MYTN_DREZ_OPAK : 1 ) / ( in_array( $id, $on['p'], true ) ? MYTN_DREZ_OPAK : 1 );
	$v['drj'] = (int) round( $jeh * mytn_drez_podiel( $v ) );
	mytn_spol_uloz( $uid, $v );
	$o = mytn_drez_zapis( $uid, $id, $now );
	mytn_drez_zapis( $par[0], $id, $now );
	return $o;
}

/** Odmena parťáka: druhýkrát v ten istý deň za tú istú misiu nič, aby sa nedala zbierať s viacerými vodičmi. */
function mytn_drez_jeho( $d ) {
	$id = (string) ( $d['dm'] ?? '' );
	$k  = 'mytn_drez_den_' . $id;
	$dn = wp_date( 'Y-m-d' );
	if ( '' === $id || get_user_meta( $d['s'], $k, true ) === $dn ) {
		return 0;
	}
	update_user_meta( $d['s'], $k, $dn );
	return (int) ( $d['drj'] ?? 0 );
}

/** Údaje pre hru: či má drezinu zachránenú a koľko misií je hotových. */
function mytn_drez_cfg( $uid ) {
	$d = mytn_drez_stav( $uid );
	return array( 'u' => $d['u'] ? 1 : 0, 'n' => count( $d['s'] ), 'eur' => $d['u'] ? (int) round( MYTN_DREZ_EUR / MYTN_DREZ_OPAK ) : MYTN_DREZ_EUR, 'xp' => $d['u'] ? 0 : MYTN_DREZ_XP, 'pokuta' => MYTN_DREZ_POKUTA, 'st' => 'Vrútky' );
}

/** Správa hry pre druhého hráča: len čísla v najviac troch úrovniach, nič iné sa ďalej nepošle. */
function mytn_drez_cisla( $x, $h = 0 ) {
	if ( is_array( $x ) ) {
		return $h > 2 ? array() : array_map( fn( $q ) => mytn_drez_cisla( $q, $h + 1 ), array_filter( array_slice( $x, 0, 24, true ), fn( $k ) => is_int( $k ) || preg_match( '/^[a-zA-Z]{1,2}$/', $k ), ARRAY_FILTER_USE_KEY ) );
	}
	return is_int( $x ) || is_float( $x ) ? round( max( -1e8, min( 1e8, (float) $x ) ), 2 ) : 0;
}

/** Rozohratá nočná misia hráča alebo null. */
function mytn_drez_noc( $uid, $now ) {
	$n = $uid ? get_user_meta( $uid, 'mytn_dreznoc', true ) : null;
	return is_array( $n ) && ( $n['z'] ?? 0 ) > $now - MYTN_DREZ_NAJV ? $n : null;
}

/** Nočná misia druhého z dvojice, keď je to tá istá misia, inak null. */
function mytn_drez_noc_druhy( $uid, $n, $now ) {
	$e = $n && $n['p'] ? mytn_drez_noc( (int) $n['p'], $now ) : null;
	return $e && (int) $e['p'] === (int) $uid && $e['z'] === $n['z'] ? $e : null;
}

/** Vyplatí zachránenú drezinu jednému hráčovi: plná odmena je raz, potom štvrtina raz za deň. */
function mytn_drez_vyplat( $uid, $ob, $now ) {
	$m    = mytn_drez_stav( $uid );
	$prvy = ! $m['u'];
	$nas  = (float) ( mytn_obtiaznosti()[ $ob ] ?? 1 );
	$eur  = (int) round( MYTN_DREZ_EUR * $nas / ( $prvy ? 1 : MYTN_DREZ_OPAK ) );
	update_user_meta( $uid, 'mytn_drez', array( 'u' => $m['u'] ? $m['u'] : $now, 'z' => 0 ) + $m );
	mytn_pripis( $uid, $prvy ? MYTN_DREZ_XP : 0, 0, 0, false, 'drezina', false ); // založí aj herný účet
	$ma = mytn_na_ucet( $uid, $eur, 'uloha', 'Nočná zmena vo Vrútkach', 'drez:' . $uid . ':' . ( $prvy ? 'prvy' : wp_date( 'Y-m-d' ) ) );
	return array( 'eur' => $ma ? $eur : 0, 'xp' => $prvy ? MYTN_DREZ_XP : 0, 'prvy' => $prvy ? 1 : 0 );
}

/** Pokuta za chytenie. */
function mytn_drez_pokuta( $uid ) {
	return mytn_z_uctu( $uid, MYTN_DREZ_POKUTA, 'pokuta', 'Hliadka v stanici Vrútky' );
}

/**
 * Nočná misia: drezzac (začiatok), drezprid (druhý hráč sa pridal), dreznoc (správa d pre druhú hru, vráti jeho správu alebo výsledok), drezprec (hráč odišiel),
 * drezchyt (hliadka hráča chytila; zle = polícia dobehla drezinu a misia sa končí), drezutek (drezina ušla).
 * Dvojica na Orave: drezstoj (vodič zastavil pri kroku i), drezkrok (parťák ho splnil), drezrytmus (t = ako hráč pumpuje).
 */
function mytn_drez_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = fn( $t ) => new WP_Error( 'drezina', $t, array( 'status' => 409 ) );
	$a   = (string) ( $in['akcia'] ?? '' );
	$m   = mytn_drez_stav( $uid );
	if ( 'drezzac' === $a ) {
		$par = empty( $in['sam'] ) ? mytn_drez_partak( $uid, $now ) : null; // hráč si vybral, že ide sám, aj keď má dvojicu
		if ( $par && ! $par[1] ) {
			return $zle( 'Misiu začína ' . mytn_meno( $par[0] ) . ', ten povedie drezinu. Keď ju spustí, príde ti výzva a pridáš sa.' );
		}
		$ob = mytn_obtiaznosti() ? (string) ( $in['obt'] ?? '' ) : '';
		$ob = isset( mytn_obtiaznosti()[ $ob ] ) ? $ob : '';
		if ( $par && function_exists( 'mytn_spol_nastav' ) ) {
			mytn_spol_nastav( $uid, $now, 'pumpar' );
		}
		update_user_meta( $uid, 'mytn_drez', array( 'z' => $now, 'ob' => $ob ) + $m );
		update_user_meta( $uid, 'mytn_dreznoc', array( 'z' => $now, 'p' => $par ? $par[0] : 0, 'vedie' => 1, 'ob' => $ob, 'd' => null, 'c' => $now ) );
		return array( 'ok' => true, 'z' => $now, 'druhy' => $par ? mytn_meno( $par[0] ) : '' );
	}
	if ( 'drezpar' === $a ) { // vodič už misiu hrá a druhý prijal pozvánku až teraz
		$n   = mytn_drez_noc( $uid, $now );
		$par = mytn_drez_partak( $uid, $now );
		if ( ! $n || ! $n['vedie'] || ! empty( $n['o'] ) || (int) ( $in['z'] ?? 0 ) !== $n['z'] || ! $par || ! $par[1] ) {
			return $zle( 'Druhý hráč sa pridať nemôže.' );
		}
		if ( function_exists( 'mytn_spol_nastav' ) ) {
			mytn_spol_nastav( $uid, $now, 'pumpar' );
		}
		update_user_meta( $uid, 'mytn_dreznoc', array( 'p' => $par[0], 'd' => null, 'c' => $now ) + $n );
		return array( 'ok' => true, 'druhy' => mytn_meno( $par[0] ) );
	}
	if ( 'drezprid' === $a ) {
		$par = mytn_drez_partak( $uid, $now );
		$v   = $par && ! $par[1] ? mytn_drez_noc( $par[0], $now ) : null;
		if ( ! $v || ! $v['vedie'] || (int) $v['p'] !== (int) $uid || ( $v['c'] ?? 0 ) < $now - 120000 ) {
			return $zle( 'Druhý hráč už nočnú misiu nehrá.' );
		}
		update_user_meta( $uid, 'mytn_drez', array( 'z' => $v['z'], 'ob' => $v['ob'] ) + $m );
		update_user_meta( $uid, 'mytn_dreznoc', array( 'z' => $v['z'], 'p' => $par[0], 'vedie' => 0, 'ob' => $v['ob'], 'd' => null, 'c' => $now ) );
		return array( 'ok' => true, 'z' => $v['z'], 'ob' => $v['ob'], 'druhy' => mytn_meno( $par[0] ) );
	}
	$n = mytn_drez_noc( $uid, $now );
	if ( 'drezprec' === $a ) {
		if ( $n && (int) ( $in['z'] ?? 0 ) === $n['z'] ) {
			delete_user_meta( $uid, 'mytn_dreznoc' );
		}
		return array( 'ok' => true );
	}
	if ( 'dreznoc' === $a ) {
		if ( ! $n || (int) ( $in['z'] ?? 0 ) !== $n['z'] ) {
			return $zle( 'Táto misia už skončila.' );
		}
		if ( ! empty( $n['o'] ) ) { // výsledok, ktorý ohlásila hra vodiča
			delete_user_meta( $uid, 'mytn_dreznoc' );
			return isset( $n['o']['zle'] ) ? $n['o'] : array( 'hotovo' => $n['o'] + array( 'profil' => mytn_profil( $uid ), 'misie' => mytn_misie_cfg(), 'stanic' => mytn_misie_stanic_cfg( $uid ) ) );
		}
		$e = mytn_drez_noc_druhy( $uid, $n, $now );
		if ( ! $e && ! $n['vedie'] ) {
			delete_user_meta( $uid, 'mytn_dreznoc' );
			return array( 'koniec' => 1 );
		}
		$o = $n['o'] ?? null;
		$n = array( 'd' => is_array( $in['d'] ?? null ) ? mytn_drez_cisla( $in['d'] ) : null, 'c' => $now ) + $n;
		// výsledok mohol vodič zapísať medzitým: vtedy ho táto správa nesmie prepísať
		wp_cache_delete( $uid, 'user_meta' );
		$t = mytn_drez_noc( $uid, $now );
		if ( ! $o && $t && empty( $t['o'] ) ) {
			update_user_meta( $uid, 'mytn_dreznoc', $n );
		}
		return array( 'd' => $e['d'] ?? null, 'vek' => $e ? $now - (int) $e['c'] : 0 );
	}
	if ( 'drezchyt' === $a || 'drezutek' === $a ) {
		if ( ! $m['z'] || $now - $m['z'] > MYTN_DREZ_NAJV ) {
			return $zle( 'Nočná misia už skončila, začni ju znova.' );
		}
		$e = $n && $n['vedie'] ? mytn_drez_noc_druhy( $uid, $n, $now ) : null;
		$e = $e && $e['c'] > $now - 60000 ? $e : null;
		if ( 'drezchyt' === $a ) {
			if ( $now - $m['ch'] < 10000 ) { // zopakovaná požiadavka
				return array( 'eur' => 0, 'profil' => mytn_profil( $uid ) );
			}
			$koniec = in_array( $in['zle'] ?? '', array( 'dobehol', 'oproti', 'chytil' ), true );
			update_user_meta( $uid, 'mytn_drez', array( 'ch' => $now, 'z' => $koniec ? 0 : $m['z'] ) + $m );
			if ( $koniec ) {
				if ( $e ) {
					update_user_meta( (int) $n['p'], 'mytn_drez', array( 'z' => 0 ) + mytn_drez_stav( (int) $n['p'] ) );
					update_user_meta( (int) $n['p'], 'mytn_dreznoc', array( 'o' => array( 'zle' => $in['zle'], 'eur' => mytn_drez_pokuta( (int) $n['p'] ) ) ) + $e );
				}
				delete_user_meta( $uid, 'mytn_dreznoc' );
			}
			return array( 'eur' => mytn_drez_pokuta( $uid ), 'profil' => mytn_profil( $uid ) );
		}
		if ( $n && ! $n['vedie'] ) {
			return $zle( 'Drezinu vedie druhý hráč.' );
		}
		if ( $now - $m['z'] < MYTN_DREZ_NAJM ) {
			return $zle( 'Drezina nemohla byť tak rýchlo preč.' );
		}
		$o = mytn_drez_vyplat( $uid, $m['ob'], $now );
		if ( $e ) { // druhý hráč má tú istú odmenu, keď aspoň raz pomohol
			$on = (int) $n['p'];
			update_user_meta( $on, 'mytn_dreznoc', array( 'o' => (int) ( $e['d']['d'] ?? 0 ) > 0 ? mytn_drez_vyplat( $on, $m['ob'], $now ) : array( 'eur' => 0, 'xp' => 0, 'prvy' => 0, 'nic' => 1 ) ) + $e );
		}
		delete_user_meta( $uid, 'mytn_dreznoc' );
		return $o + array( 'profil' => mytn_profil( $uid ), 'misie' => mytn_misie_cfg(), 'stanic' => mytn_misie_stanic_cfg( $uid ) );
	}
	$d = mytn_spol( $uid, $now );
	if ( ! $d || 'pumpar' !== $d['rola'] ) {
		return $zle( 'Druhý hráč už s tebou na drezine nejde.' );
	}
	$vediem = $d['vodic'] === $uid;
	$v      = mytn_spol_meta( $d['vodic'] );
	if ( 'drezrytmus' === $a ) {
		$t                        = (array) ( $v['tp'] ?? array() );
		$t[ $vediem ? 0 : 1 ]     = array( mytn_cele( $in['t'] ?? 0, 0, 5 ), $now );
		$v['tp']                  = array( $t[0] ?? array( 0, 0 ), $t[1] ?? array( 0, 0 ) );
		mytn_spol_uloz( $d['vodic'], $v );
		return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
	}
	$i  = (int) ( $in['i'] ?? -1 );
	$st = 'drezstoj' === $a;
	if ( $vediem !== $st ) {
		return $zle( 'Túto úlohu robí druhý z vás.' );
	}
	$q = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' ORDER BY id DESC LIMIT 1", $d['vodic'] ) ), true ); // phpcs:ignore WordPress.DB
	if ( ! is_array( $q ) || ! in_array( $q['vl'] ?? '', MYTN_DREZ, true ) || $i < 0 || $i >= MYTN_DREZ_KROKY ) {
		return $zle( 'Teraz nemáte žiadnu misiu s drezinou.' );
	}
	if ( $st ) {
		$k = mytn_misia_kroky( $q )[ $i ] ?? '';
		if ( '' === $k ) {
			return $zle( 'Taká úloha v misii nie je.' );
		}
		$v['drc']       = max( (int) ( $v['drc'] ?? 0 ), $i + 1 );
		$v['drk'][ $i ] = $k;
	} elseif ( ! isset( $v['drk'][ $i ] ) ) {
		return $zle( 'Počkaj, kým drezina zastaví.' );
	} else {
		$v['dr'] = (int) ( $v['dr'] ?? 0 ) | 1 << $i;
	}
	mytn_spol_uloz( $d['vodic'], $v );
	return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
}

/** Misie v spoločnom zozname podľa staníc (includes/misie-stanic.php). */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H = mytn_misie_moje()['hlavne'];
	$o = (array) $o;
	$n = mytn_obtiaznosti() ?: array( 1 );
	$e = fn( $x ) => array( (int) round( $x * min( $n ) ), (int) round( $x * max( $n ) ) );
	$o[] = array( 'st' => 'Vrútky', 'n' => 'Misie s drezinou', 'kto' => '', 'kde' => 'Hrať online', 'm' => array( array( 'id' => 'drezina', 'n' => 'Nočná zmena vo Vrútkach', 't' => 'V noci pešo nájdi kľúč a drezinu, vyhni sa strážnikom a na výhybke ujdi polícii. Dá sa hrať sám aj vo dvojici.', 'hraci' => 1, 'eur' => $e( MYTN_DREZ_EUR ), 'druh' => 'pribeh', 'hot' => mytn_drez_stav( get_current_user_id() )['u'] > 0 ) ) );
	foreach ( MYTN_DREZ as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) ) {
			$o[] = array( 'st' => $H[ $id ]['zac'], 'n' => 'Misie s drezinou', 'kto' => '', 'kde' => 'Hrať online', 'm' => array( array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'], 'hraci' => 2, 'eur' => $e( (int) $H[ $id ]['eur'] ), 'druh' => 'pribeh' ) ) );
		}
	}
	return $o;
} );
