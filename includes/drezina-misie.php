<?php
/**
 * My Trains: misie s pákovou drezinou. Prvú hrá jeden hráč pešo: vo Vrútkach v noci zachráni drezinu pred šrotom a nesmie ho chytiť hliadka (src/drezina-misia.js).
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
const MYTN_DREZ_NAJM   = 45000;   // ms, rýchlejšie sa drezina zo stanice odviezť nedá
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
	return $d && 'pumpar' === $d['rola'] ? array( (int) $d['s'], $d['vodic'] === $uid ) : null;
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
		return 'Táto misia je pre dvoch. Na mape hráčov (M) vyber hráča a pozvi ho tlačidlom Misie s drezinou.';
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
	return array( 'dr' => (int) ( $v['dr'] ?? 0 ), 'drc' => (int) ( $v['drc'] ?? 0 ), 'drk' => (array) ( $v['drk'] ?? array() ), 'dm' => (string) ( $v['dm'] ?? '' ), 'tp' => array_map( fn( $i ) => isset( $t[ $i ][1] ) && $t[ $i ][1] > $now - 60000 ? (int) $t[ $i ][0] : 0, array( 0, 1 ) ) );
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

/**
 * Nočná misia: drezzac (začiatok), drezchyt (hliadka hráča chytila), drezutek (drezina je preč zo stanice).
 * Dvojica: drezstoj (vodič zastavil pri kroku i), drezkrok (parťák ho splnil), drezrytmus (t = ako hráč pumpuje).
 */
function mytn_drez_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = fn( $t ) => new WP_Error( 'drezina', $t, array( 'status' => 409 ) );
	$a   = (string) ( $in['akcia'] ?? '' );
	$m   = mytn_drez_stav( $uid );
	if ( 'drezzac' === $a ) {
		$ob = mytn_obtiaznosti() ? (string) ( $in['obt'] ?? '' ) : '';
		update_user_meta( $uid, 'mytn_drez', array( 'z' => $now, 'ob' => isset( mytn_obtiaznosti()[ $ob ] ) ? $ob : '' ) + $m );
		return array( 'ok' => true );
	}
	if ( 'drezchyt' === $a || 'drezutek' === $a ) {
		if ( ! $m['z'] || $now - $m['z'] > MYTN_DREZ_NAJV ) {
			return $zle( 'Nočná misia už skončila, začni ju znova.' );
		}
		if ( 'drezchyt' === $a ) {
			if ( $now - $m['ch'] < 10000 ) { // zopakovaná požiadavka
				return array( 'eur' => 0, 'profil' => mytn_profil( $uid ) );
			}
			update_user_meta( $uid, 'mytn_drez', array( 'ch' => $now ) + $m );
			return array( 'eur' => mytn_z_uctu( $uid, MYTN_DREZ_POKUTA, 'pokuta', 'Hliadka v stanici Vrútky' ), 'profil' => mytn_profil( $uid ) );
		}
		if ( $now - $m['z'] < MYTN_DREZ_NAJM ) {
			return $zle( 'Drezina nemohla byť tak rýchlo preč.' );
		}
		$prvy = ! $m['u'];
		$nas  = (float) ( mytn_obtiaznosti()[ $m['ob'] ] ?? 1 );
		$eur  = (int) round( MYTN_DREZ_EUR * $nas / ( $prvy ? 1 : MYTN_DREZ_OPAK ) );
		update_user_meta( $uid, 'mytn_drez', array( 'u' => $m['u'] ? $m['u'] : $now, 'z' => 0 ) + $m );
		mytn_pripis( $uid, $prvy ? MYTN_DREZ_XP : 0, 0, 0, false, 'drezina', false ); // založí aj herný účet
		$ma = mytn_na_ucet( $uid, $eur, 'uloha', 'Nočná zmena vo Vrútkach', 'drez:' . $uid . ':' . ( $prvy ? 'prvy' : wp_date( 'Y-m-d' ) ) );
		return array( 'eur' => $ma ? $eur : 0, 'xp' => $prvy ? MYTN_DREZ_XP : 0, 'prvy' => $prvy ? 1 : 0, 'profil' => mytn_profil( $uid ), 'misie' => mytn_misie_cfg(), 'stanic' => mytn_misie_stanic_cfg( $uid ) );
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
	$o[] = array( 'st' => 'Vrútky', 'n' => 'Misie s drezinou', 'kto' => '', 'kde' => 'Hrať online', 'm' => array( array( 'id' => 'drezina', 'n' => 'Nočná zmena vo Vrútkach', 't' => 'V noci pešo zachráň starú drezinu pred šrotom tak, aby ťa nechytila hliadka.', 'hraci' => 1, 'eur' => $e( MYTN_DREZ_EUR ), 'druh' => 'pribeh' ) ) );
	foreach ( MYTN_DREZ as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) ) {
			$o[] = array( 'st' => $H[ $id ]['zac'], 'n' => 'Misie s drezinou', 'kto' => '', 'kde' => 'Hrať online', 'm' => array( array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'], 'hraci' => 2, 'eur' => $e( (int) $H[ $id ]['eur'] ), 'druh' => 'pribeh' ) ) );
		}
	}
	return $o;
} );
