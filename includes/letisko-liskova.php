<?php
/**
 * My Trains: letisko Lisková. Kúpiť sa dá ako ostatné letiská (includes/letiska.php), ale nezarába: majiteľ zaň každý deň platí dotáciu a dostane tri misie s motorovým rogalom.
 * Dotácia sa strháva od dňa po kúpe, raz za deň. Vynechané dni sa spätne neplatia. Kto na ňu nemá, tomu sa letisko zatvorí: nevznikne dlh, nič sa ďalej nestrháva, len misie sú zamknuté, kým ho hráč znova neotvorí zaplatením dňa.
 * Na rogale smie lietať len majiteľ letiska, polohu cudzieho rogala mytn_auto_zapis() nezapíše. Polohu rogala pri misii overuje mytn_rogalo_poloha() v includes/auto.php.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_LIS     = 'liskova';
const MYTN_LIS_KM  = 1.3; // ako ďaleko od bodu smie byť rogalo, keď hra ohlási krok: poloha na serveri môže meškať
const MYTN_LIS_NAJ = 3600000; // rozohraná misia platí hodinu
const MYTN_LIS_DOMA = array( 19.36158, 49.08135 ); // stojisko rogala na tráve za budovou

/**
 * Misie s rogalom, sumy podľa rozhodnutia o dotácii (dokopy menej než jeden deň dotácie). min = za koľko minút treba skončiť, 0 = bez limitu.
 * kroky: typ let (preletieť okolo bodu do r metrov), hladaj (nájsť strom), otazka (odpoveď z výberu), pristan (pristáť a zastaviť do r metrov); v = najvyššia výška nad zemou; t = čo povie dispečer.
 */
const MYTN_LIS_MISIE = array(
	'scp'     => array( 'n' => 'Obhliadka vlakov nad Mondi SCP', 'eur' => 600, 'xp' => 30, 'min' => 0, 't' => 'V papierni Mondi SCP si nie sú istí, koľko vagónov s drevom im v noci pristavili na vlečku. Z výšky to zistíš najrýchlejšie.', 'kroky' => array(
		array( 'typ' => 'let', 'p' => array( 19.32673, 49.08127 ), 'n' => 'vlečka Mondi SCP', 'r' => 420, 'v' => 220, 't' => 'Leť na západ k papierni Mondi SCP a nad vlečkou klesni pod 220 m.' ),
		array( 'typ' => 'otazka', 'p' => array( 19.32673, 49.08127 ), 'n' => 'vlečka Mondi SCP', 'r' => 0, 'v' => 0, 't' => 'Zakrúž nad vlečkou a spočítaj vagóny s drevom. Potom vyber správny počet.' ),
		array( 'typ' => 'pristan', 'p' => MYTN_LIS_DOMA, 'n' => 'letisko', 'r' => 700, 'v' => 0, 't' => 'Počet sedí, papiereň ďakuje. Vráť sa na letisko a pristaň.' ),
	) ),
	'strom'   => array( 'n' => 'Strom na trati', 'eur' => 700, 'xp' => 35, 'min' => 0, 't' => 'Po silnom vetre rušňovodič hlásil, že niekde medzi Liskovou a Liptovskými Vlachmi leží pri koľajach strom. Nájdi ho skôr, než tadiaľ pôjde ďalší vlak.', 'kroky' => array(
		array( 'typ' => 'hladaj', 'p' => null, 'n' => 'hľadaj pri trati', 'r' => 260, 'v' => 220, 't' => 'Leť popri trati na východ, najviac 220 m nad zemou, a hľadaj spadnutý strom.' ),
		array( 'typ' => 'otazka', 'p' => null, 'n' => 'strom na trati', 'r' => 0, 'v' => 0, 't' => 'Strom leží cez koľaj! Povedz dispečerovi, kde presne, nech zastaví vlaky.' ),
		array( 'typ' => 'pristan', 'p' => MYTN_LIS_DOMA, 'n' => 'letisko', 'r' => 700, 'v' => 0, 't' => 'Dispečer zastavil vlaky a poslal pracovnú čatu s pílou. Vráť sa na letisko a pristaň.' ),
	) ),
	'suciast' => array( 'n' => 'Súčiastka pre rýchlik', 'eur' => 900, 'xp' => 45, 'min' => 10, 't' => 'V Liptovskej Teplej stojí rýchlik s pokazenou brzdou. Náhradný ventil je v hangári a cesta je upchatá. Rogalom to stihneš.', 'kroky' => array(
		array( 'typ' => 'pristan', 'p' => array( 19.41659, 49.10082 ), 'n' => 'lúka v Teplej', 'r' => 320, 'v' => 0, 't' => 'Ventil máš pri sedadle. Leť do Liptovskej Teplej a pristaň na lúke severne od stanice, pri oranžovom kríži.' ),
	) ),
);
/** miesta spadnutého stromu na trati: dĺžka, šírka, smer koľaje v scéne, úsek (0 alebo 1 v MYTN_LIS_USEKY) */
const MYTN_LIS_STROMY = array( array( 19.38803, 49.0954, 1.86, 0 ), array( 19.40541, 49.0982, 1.78, 0 ), array( 19.43286, 49.10162, 1.94, 1 ), array( 19.44818, 49.09739, -0.49, 1 ) );
const MYTN_LIS_USEKY  = array( 'Medzi Liskovou a Liptovskou Teplou', 'Medzi Liptovskou Teplou a Liptovskými Vlachmi', 'Medzi Ružomberkom a Liskovou' );

/** Má hráč letisko Lisková? Vráti riadok alebo null. */
function mytn_lis_moje( $uid ) {
	return $uid ? mytn_let_riadok( MYTN_LIS, $uid ) : null;
}

/** Je letisko pre nezaplatenú dotáciu zatvorené? Značka patrí ku konkrétnej kúpe, preto po predaji a novej kúpe neplatí. */
function mytn_lis_zatvorene( $r ) {
	return false; // denná dotácia je od 1. 1. 2027 zrušená (letisko sa kupuje po akciách), zatvorené letiská sú znova otvorené
	return $r && (string) $r->cas === (string) get_user_meta( (int) $r->user_id, 'mytn_lis_zatv', true );
}

function mytn_lis_raz( $uid, $now ) {
	return 'dotacia-' . MYTN_LIS . '-' . wp_date( 'Y-m-d', $now ) . '-' . (int) $uid;
}

/** Zaplatí dotáciu za dnešok; true = dnešok je zaplatený. */
function mytn_lis_zaplat( $r, $now ) {
	global $wpdb;
	$uid = (int) $r->user_id;
	$raz = mytn_lis_raz( $uid, $now );
	$e   = mytn_let_nast()[ 'dot_' . MYTN_LIS ];
	if ( mytn_pohyb_je( $raz ) ) {
		return true;
	}
	if ( ! mytn_zaplat( $uid, $e, 'letisko', 'Dotácia na deň: ' . MYTN_LETISKA[ MYTN_LIS ]['n'], $raz ) ) {
		return mytn_pohyb_je( $raz ); // zaplatila ju súbežná požiadavka
	}
	$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_let_tab() . ' SET zar = zar - %d, dni = dni + 1 WHERE letisko = %s AND user_id = %d', $e, MYTN_LIS, $uid ) ); // phpcs:ignore WordPress.DB
	return true;
}

/** Denná dotácia všetkých majiteľov, volá sa každú hodinu. V deň kúpy sa neplatí a zatvorené letisko nestojí nič. */
function mytn_lis_dotacie( $now ) {
	return; // zrušené rozhodnutím majiteľa 1. 1. 2027: dotáciou letisku je kúpa akcií (includes/planes-letiska.php)
	foreach ( mytn_let_prehlad() as $r ) {
		if ( MYTN_LIS === $r->letisko && wp_date( 'Y-m-d', (int) $r->cas ) < wp_date( 'Y-m-d', $now ) && ! mytn_lis_zatvorene( $r ) && ! mytn_lis_zaplat( $r, $now ) ) {
			update_user_meta( (int) $r->user_id, 'mytn_lis_zatv', (string) $r->cas );
		}
	}
}

/** Koľko misií s rogalom hráč dnes dokončil: [ id, … ]. */
function mytn_lis_dnes( $uid ) {
	$d = mytn_lej_meta( $uid, 'mytn_rogalo_dnes' );
	return ( $d['den'] ?? '' ) === wp_date( 'Y-m-d' ) && is_array( $d['m'] ?? null ) ? $d['m'] : array();
}

/** Misie pre hru a kartu v Mojom biznise. */
function mytn_lis_stav( $uid ) {
	$r = mytn_lis_moje( $uid );
	$d = $r ? mytn_lis_dnes( $uid ) : array();
	return array( 'ma' => (bool) $r, 'vyvoz' => function_exists( 'mytn_start_cena' ) ? mytn_start_cena( 'choc' ) : 0, 'starty' => defined( 'MYTN_STARTY' ) ? array_combine( array_keys( MYTN_STARTY ), array_map( 'mytn_start_cena', array_keys( MYTN_STARTY ) ) ) : new stdClass(), 'vlek' => function_exists( 'mytn_vlek_cena' ) ? mytn_vlek_cena() : 0, 'moje' => defined( 'MYTN_VLEKY' ) ? array_values( array_filter( MYTN_VLEKY, fn( $l ) => (bool) mytn_let_riadok( $l, $uid ) ) ) : array(), 'eur' => (int) mytn_profil( $uid )['peniaze'], 'zatv' => mytn_lis_zatvorene( $r ), 'dot' => mytn_let_nast()[ 'dot_' . MYTN_LIS ], 'm' => array_map( fn( $id, $q ) => array( 'id' => $id, 'n' => $q['n'], 't' => $q['t'], 'eur' => $q['eur'], 'xp' => $q['xp'], 'min' => $q['min'], 'dnes' => in_array( $id, $d, true ) ), array_keys( MYTN_LIS_MISIE ), MYTN_LIS_MISIE ) );
}

/** Kroky rozohranej misie pre hru; bod neznámeho stromu ide v poli vec, aby ho hra vedela nakresliť. */
function mytn_lis_kroky( $j ) {
	$K = MYTN_LIS_MISIE[ $j['m'] ]['kroky'];
	foreach ( $K as &$k ) {
		if ( 'otazka' === $k['typ'] ) {
			$k['o'] = 'scp' === $j['m'] ? array_map( fn( $x ) => $x . ' ' . ( $x < 5 ? 'vagóny' : 'vagónov' ), range( $j['x'] - $j['pos'], $j['x'] - $j['pos'] + 3 ) ) : MYTN_LIS_USEKY;
		}
	}
	return $K;
}

/** Rozohratá misia $j pre hru: kroky, limit a veci na zemi; z = začiatok misie. */
function mytn_lis_popis( $j ) {
	$m = $j['m'];
	$q = MYTN_LIS_MISIE[ $m ];
	return array( 'id' => $m, 'n' => $q['n'], 't' => $q['t'], 'z' => $j['od'], 'eur' => $q['eur'], 'min' => $q['min'], 'kroky' => mytn_lis_kroky( $j ), 'vec' => 'scp' === $m ? array( 'vagony' => $j['x'] ) : ( 'strom' === $m ? array( 'strom' => MYTN_LIS_STROMY[ $j['x'] ] ) : array( 'kriz' => 1 ) ) );
}

/** Akcie: rogalo (stav), rzac (začať misiu m), rkrok (krok i splnený, odp = poradie odpovede), rzrus, rotvor (znova otvoriť letisko). */
function mytn_lis_rest( $uid, $in, $now ) {
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'letisko', $x, array( 'status' => $s ) );
	$a   = $in['akcia'];
	if ( 'rogalo' === $a ) {
		return mytn_lis_stav( $uid );
	}
	if ( 'rzrus' === $a ) {
		delete_user_meta( $uid, 'mytn_rogalo' );
		return mytn_lis_stav( $uid );
	}
	$r = mytn_lis_moje( $uid );
	if ( ! $r ) {
		return $zle( 'Misie s rogalom odomkne kúpa letiska Lisková v časti Moje impérium.' );
	}
	if ( 'rotvor' === $a ) {
		if ( mytn_lis_zatvorene( $r ) ) {
			if ( ! mytn_lis_zaplat( $r, intdiv( $now, 1000 ) ) ) {
				return $zle( 'Na dnešnú dotáciu nemáš dosť peňazí.' );
			}
			delete_user_meta( $uid, 'mytn_lis_zatv' );
		}
		return mytn_let_stav( $uid ) + array( 'profil' => mytn_profil( $uid ) );
	}
	if ( mytn_lis_zatvorene( $r ) ) {
		return $zle( 'Letisko je zatvorené, lebo na dotáciu neboli peniaze. Otvoríš ho v časti Moje impérium.' );
	}
	if ( 'rzac' === $a ) {
		$m = is_string( $in['m'] ?? null ) ? $in['m'] : '';
		if ( ! isset( MYTN_LIS_MISIE[ $m ] ) ) {
			return $zle( 'Táto misia nie je v ponuke.', 400 );
		}
		if ( mytn_cheat( $uid ) ) {
			return $zle( 'Za misie teraz odmenu nedostaneš.' );
		}
		if ( in_array( $m, mytn_lis_dnes( $uid ), true ) ) {
			return $zle( 'Túto misiu si dnes už splnil, znova bude zajtra.' );
		}
		$j = array( 'm' => $m, 'od' => $now, 'cas' => $now, 'i' => 0, 'x' => 'scp' === $m ? wp_rand( 5, 9 ) : wp_rand( 0, count( MYTN_LIS_STROMY ) - 1 ), 'pos' => wp_rand( 0, 3 ) );
		mytn_lej_uloz( $uid, 'mytn_rogalo', $j );
		return mytn_lis_popis( $j );
	}
	if ( 'rkrok' !== $a ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	$j = mytn_lej_meta( $uid, 'mytn_rogalo' );
	if ( ! $j || $j['od'] < $now - MYTN_LIS_NAJ ) {
		return $zle( 'Misia už neplatí. Začni ju znova na letisku.' );
	}
	$K = MYTN_LIS_MISIE[ $j['m'] ]['kroky'];
	if ( (int) ( $in['i'] ?? -1 ) !== $j['i'] ) { // odpoveď na predošlý krok sa stratila a hra ho poslala znova
		return (int) ( $in['i'] ?? -1 ) === $j['i'] - 1 ? array( 'i' => $j['i'] ) : $zle( 'Tento krok teraz nie je na rade.' );
	}
	$k = $K[ $j['i'] ];
	$b = $k['p'] ?? MYTN_LIS_STROMY[ $j['x'] ];
	$p = mytn_rogalo_poloha( $uid, $now );
	if ( ! $p || mytn_vzd( $p['x'], $p['y'], $b[0], $b[1] ) > MYTN_LIS_KM + ( 'otazka' === $k['typ'] ? 2 : 0 ) ) {
		return $zle( 'Server tvoje rogalo na tomto mieste ešte nevidí. Chvíľu počkaj.' );
	}
	if ( 'pristan' === $k['typ'] && ( $p['z'] || $p['v'] > 3 ) ) {
		return $zle( 'Najprv pristaň a zastav.' );
	}
	$o  = 0 === $j['i'] ? MYTN_LIS_DOMA : ( $K[ $j['i'] - 1 ]['p'] ?? MYTN_LIS_STROMY[ $j['x'] ] );
	$km = max( 0, mytn_vzd( $o[0], $o[1], $b[0], $b[1] ) - MYTN_LIS_KM ); // rýchlejšie ako 115 km/h rogalo neletí
	if ( $now - $j['cas'] < $km / 115 * 3600000 ) {
		return $zle( 'Rogalo by tam tak rýchlo nedoletelo, misia sa neráta.' );
	}
	if ( 'otazka' === $k['typ'] ) {
		$ok = 'scp' === $j['m'] ? $j['pos'] : MYTN_LIS_STROMY[ $j['x'] ][3];
		if ( (int) ( $in['odp'] ?? -1 ) !== $ok ) {
			return array( 'i' => $j['i'], 'nie' => 'scp' === $j['m'] ? 'Papierni to nesedí. Zakrúž ešte raz a spočítaj vagóny znova.' : 'Dispečer tam strom nevidí. Pozri sa na mapu, medzi ktorými stanicami si.' );
		}
	}
	if ( $j['i'] < count( $K ) - 1 ) {
		++$j['i'];
		$j['cas'] = $now;
		mytn_lej_uloz( $uid, 'mytn_rogalo', $j );
		return array( 'i' => $j['i'] );
	}
	$m = $j['m'];
	$q = MYTN_LIS_MISIE[ $m ];
	if ( ! delete_user_meta( $uid, 'mytn_rogalo' ) || in_array( $m, mytn_lis_dnes( $uid ), true ) ) {
		return $zle( 'Misia už bola započítaná.' );
	}
	$mes = $q['min'] && $now - $j['od'] > $q['min'] * 60000;
	$eur = (int) round( $q['eur'] * ( $mes ? 0.7 : 1 ) );
	if ( ! mytn_na_ucet( $uid, $eur, 'uloha', 'Misia s rogalom: ' . $q['n'], 'rogalo-' . $m . '-' . wp_date( 'Y-m-d' ) . '-' . $uid ) ) {
		return $zle( 'Za túto misiu si dnes odmenu už dostal.' );
	}
	mytn_lej_uloz( $uid, 'mytn_rogalo_dnes', array( 'den' => wp_date( 'Y-m-d' ), 'm' => array_merge( mytn_lis_dnes( $uid ), array( $m ) ) ) );
	mytn_pripis( $uid, $q['xp'], 0, 0, false, 'rogalo', false );
	return array( 'hotovo' => 1, 'eur' => $eur, 'xp' => $q['xp'], 'mes' => $mes ? 1 : 0, 'profil' => mytn_profil( $uid ), 'stav' => mytn_lis_stav( $uid ) );
}
