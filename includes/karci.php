<?php
/**
 * My Trains: štyri Karčiho misie s elektrárňou na koľajniciach. Nie sú povinné ani zvýraznené. Všetky odomkne podiel v stanici Čierny Balog, idú za sebou a elektráreň je v nich požičaná.
 * Kto splní všetky štyri, dostane ju natrvalo. Vo dvojici sa misia ráta Karčimu (vodič) aj Dominovi (pomocník).
 * Postup hráča je v user meta mytn_karci: s = splnené misie, dar = čas, kedy elektráreň dostal.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_KARCI = array( 'hkarci1', 'hkarci2', 'hkarci3', 'hkarci4' ); // poradie misií, rovnaké id sú v data/misie-karci.json
const MYTN_LAZNICKY   = array( 'hkarci5', 'hkarci6', 'hkarci7' ); // Elektrina šteklí (hkarci7) je v data/misie-elektrina.json. Lazníčky idú sadiť: ráno a večer, data/misie-laznicky.json. Do štyroch misií za elektráreň sa nerátajú, vo dvojici dostanú obaja celú odmenu.
const MYTN_ELEKTRAREN = array( 'hkarci1', 'hkarci2', 'hkarci3', 'hkarci4', 'hkarci5', 'hkarci6', 'hkarci7', 'hzach1', 'hzach2', 'hzach3', 'hzach4' ); // misie s požičanou elektrárňou, v ktorej druhý hráč pumpuje naftu

/** Nové trasy Karčiho misií (majiteľ 30. 12. 2026): id => array( staré [ zac, ciel ], nové, variácia => [ zac, ciel ] ). Uložené misie sa zmenia raz a len tie, ktoré správca neupravil. */
const MYTN_KARCI_TRASY = array(
	'hkarci1' => array( null, null, array( 'Mokré polená' => array( 'Prostredná dolina', '' ) ) ),
	'hkarci2' => array( array( 'Vydrovo - Horný tábor', 'Čierny Balog' ), array( 'Nový Krám', 'Hronec námestie' ), array( 'Lístie na koľaji' => array( 'Prostredná dolina', 'Vydrovo - Koliba' ), 'Najprv pohár vody' => array( 'Čierny Balog', 'Vydrovo - Horný tábor' ) ) ),
	'hkarci3' => array( array( 'Čierny Balog', 'Šánske' ), array( 'Nový Krám', 'Dobroč' ), array( 'Koza bola rýchlejšia' => array( 'Šánske', 'Čierny Balog' ), 'Horúci deň' => array( 'Čierny Balog', 'Šánske' ) ) ),
	'hkarci4' => array( null, null, array( 'Hostia na dvoch staniciach' => array( 'Hronec námestie', '' ) ) ),
);

/** misie $H s novými trasami */
function mytn_karci_trasy( $H ) {
	foreach ( MYTN_KARCI_TRASY as $id => list( $stara, $nova, $var ) ) {
		if ( ! isset( $H[ $id ] ) ) {
			continue;
		}
		if ( $stara && array( $H[ $id ]['zac'], $H[ $id ]['ciel'] ) === $stara ) {
			list( $H[ $id ]['zac'], $H[ $id ]['ciel'] ) = $nova;
		}
		foreach ( (array) ( $H[ $id ]['var'] ?? array() ) as $i => $v ) {
			if ( isset( $var[ $v['n'] ] ) && '' === $v['zac'] . $v['ciel'] ) {
				list( $H[ $id ]['var'][ $i ]['zac'], $H[ $id ]['var'][ $i ]['ciel'] ) = $var[ $v['n'] ];
			}
		}
	}
	return $H;
}

add_action( 'init', function () {
	if ( get_option( 'mytn_karci_trasy' ) || ! function_exists( 'mytn_misie_moje' ) ) {
		return;
	}
	$o = mytn_misie_moje();
	if ( ! isset( $o['hlavne']['hkarci1'] ) ) {
		return; // misie ešte nie sú načítané
	}
	update_option( 'mytn_karci_trasy', 1 );
	$n = mytn_karci_trasy( $o['hlavne'] );
	if ( $n !== $o['hlavne'] ) {
		update_option( 'mytn_misie_moje', array( 'hlavne' => $n ) + $o, false );
	}
}, 20 );

/** Misie elektrárne na naftu namiesto dreva a podľa filmu (majiteľ 31. 12. 2026): $n = data/karci-nafta.json. Mení len texty a polia, ktoré správca neupravil. */
function mytn_karci_nafta( $o, $n ) {
	$nove = function ( $x, $t ) use ( &$nove ) {
		return is_array( $x ) ? array_map( fn( $y ) => $nove( $y, $t ), $x ) : ( is_string( $x ) && isset( $t[ $x ] ) ? $t[ $x ] : $x );
	};
	foreach ( array( 'hlavne', 'bocne' ) as $g ) {
		foreach ( (array) ( $o[ $g ] ?? array() ) as $id => $m ) {
			foreach ( $n['polia'][ $id ] ?? array() as $k => list( $stare, $nov ) ) {
				if ( ( $m[ $k ] ?? null ) == $stare ) { // phpcs:ignore Universal.Operators.StrictComparisons -- číslo môže byť uložené ako text
					$m[ $k ] = $nov;
				}
			}
			$o[ $g ][ $id ] = isset( $n['texty'][ $id ] ) ? $nove( $m, array_column( $n['texty'][ $id ], 1, 0 ) ) : $m;
		}
	}
	return $o;
}

add_action( 'init', function () {
	if ( get_option( 'mytn_karci_nafta' ) || ! get_option( 'mytn_karci_trasy' ) || ! function_exists( 'mytn_misie_moje' ) ) {
		return;
	}
	$n = json_decode( (string) file_get_contents( MYTN_DIR . 'data/karci-nafta.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	$o = mytn_misie_moje();
	if ( ! is_array( $n ) || ! isset( $o['hlavne']['hkarci1'], $o['hlavne']['hkarci5'], $o['hlavne']['hzach1'] ) ) {
		return; // sady misií ešte nie sú načítané
	}
	update_option( 'mytn_karci_nafta', 1 );
	$o['bocne'] += mytn_misie_clean( array( 'bocne' => $n['nove'] ) )['bocne']; // stretnutie s chlapmi na bicykloch
	update_option( 'mytn_misie_moje', mytn_karci_nafta( $o, $n ), false );
}, 21 );

/** Elektráreň má podľa filmu malý benzínový motor (majiteľ 31. 12. 2026): v textoch misií sa nafta zmení na benzín, úlohy, trasy ani odmeny nie. */
add_action( 'init', function () {
	if ( get_option( 'mytn_karci_benzin' ) || ! get_option( 'mytn_karci_nafta' ) || ! function_exists( 'mytn_misie_moje' ) ) {
		return;
	}
	$n = json_decode( (string) file_get_contents( MYTN_DIR . 'data/karci-benzin.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	$o = mytn_misie_moje();
	if ( ! is_array( $n ) || ! isset( $o['hlavne']['hkarci1'], $o['hlavne']['hzach1'] ) ) {
		return;
	}
	update_option( 'mytn_karci_benzin', 1 );
	update_option( 'mytn_misie_moje', mytn_karci_nafta( $o, $n ), false );
}, 22 );

function mytn_karci_stav( $uid ) {
	$d = $uid ? get_user_meta( $uid, 'mytn_karci', true ) : array();
	$d = is_array( $d ) ? $d : array();
	return array( 's' => array_values( array_intersect( MYTN_KARCI, (array) ( $d['s'] ?? array() ) ) ), 'laz' => array_values( array_intersect( MYTN_LAZNICKY, (array) ( $d['laz'] ?? array() ) ) ), 'dar' => (int) ( $d['dar'] ?? 0 ) );
}

/** Prečo hráč nesmie misiu prijať, prázdne = smie. Treba podiel v stanici (vo dvojici ho má mať vodič) a splnenú predchádzajúcu misiu. Ostatné misie sa tým neriadia. */
function mytn_karci_preco( $uid, $id ) {
	if ( in_array( $id, MYTN_LAZNICKY, true ) ) {
		if ( ! $uid || ! function_exists( 'mytn_podiel_ma' ) || ! mytn_podiel_ma( $uid, 'Čierny Balog' ) ) {
			return 'Misia s lazníčkami sa odomkne kúpou podielu v stanici Čierny Balog.';
		}
		return 'hkarci6' === $id && ! in_array( 'hkarci5', mytn_karci_stav( $uid )['laz'], true ) ? 'Najprv odvez lazníčky ráno do lesa.' : '';
	}
	$i = array_search( $id, MYTN_KARCI, true );
	if ( false === $i ) {
		return function_exists( 'mytn_opravar_preco' ) ? mytn_opravar_preco( $uid, $id ) : ''; // opravárske misie v Liptovskom Mikuláši
	}
	if ( ! $uid || ! function_exists( 'mytn_podiel_ma' ) || ! mytn_podiel_ma( $uid, 'Čierny Balog' ) ) {
		return 'Karčiho misie sa odomknú kúpou podielu v stanici Čierny Balog.';
	}
	return $i && ! in_array( MYTN_KARCI[ $i - 1 ], mytn_karci_stav( $uid )['s'], true ) ? 'Najprv splň predchádzajúcu Karčiho misiu.' : '';
}

/** Misia je splnená: zapíše ju hráčovi a po štvrtej mu raz pripíše elektráreň. Vráti údaje na kartu alebo null. */
function mytn_karci_hotova( $uid, $id, $now ) {
	if ( $uid && in_array( $id, MYTN_LAZNICKY, true ) ) {
		$d        = mytn_karci_stav( $uid );
		$prva     = ! in_array( $id, $d['laz'], true );
		$d['laz'] = array_values( array_unique( array_merge( $d['laz'], array( $id ) ) ) );
		update_user_meta( $uid, 'mytn_karci', $d );
		if ( function_exists( 'mytn_pod_misie_odohral' ) ) {
			mytn_pod_misie_odohral( $uid );
		}
		return array( 'laz' => $prva && 'hkarci5' === $id ? 1 : 2, 'dar' => 0 );
	}
	if ( ! $uid || ! in_array( $id, MYTN_KARCI, true ) ) {
		return null;
	}
	$d      = mytn_karci_stav( $uid );
	$d['s'] = array_values( array_unique( array_merge( $d['s'], array( $id ) ) ) );
	$dar    = 0;
	if ( ! $d['dar'] && ! array_diff( MYTN_KARCI, $d['s'] ) && function_exists( 'mytn_elektraren_daruj' ) ) {
		$dar      = mytn_elektraren_daruj( $uid ) ? 1 : 0; // kto si ju už kúpil, druhú nedostane
		$d['dar'] = $now;
	}
	update_user_meta( $uid, 'mytn_karci', $d );
	if ( function_exists( 'mytn_pod_misie_odohral' ) ) {
		mytn_pod_misie_odohral( $uid ); // zisk stanice za nového hráča, ráta sa len jeho prvá misia (includes/podiely.php)
	}
	return array( 'n' => count( $d['s'] ), 'z' => count( MYTN_KARCI ), 'dar' => $dar );
}

/** Pomocníci, ktorí robia prácu pri zastávkach vlaku, a misie, v ktorých ju majú. */
function mytn_praca_roly() {
	return array( 'domino' => MYTN_ELEKTRAREN, 'vozmajster' => array_merge( defined( 'MYTN_OPRAVAR_DVAJA' ) ? MYTN_OPRAVAR_DVAJA : array(), defined( 'MYTN_OCEL' ) ? MYTN_OCEL : array(), defined( 'MYTN_MENAREN' ) ? MYTN_MENAREN : array(), defined( 'MYTN_MONDI' ) ? MYTN_MONDI : array(), defined( 'MYTN_KRMIVA' ) ? MYTN_KRMIVA : array(), defined( 'MYTN_SILO' ) ? MYTN_SILO : array(), defined( 'MYTN_ZLATOVCE' ) ? MYTN_ZLATOVCE : array(), defined( 'MYTN_SVIT' ) ? MYTN_SVIT : array(), defined( 'MYTN_PILA' ) ? MYTN_PILA : array(), defined( 'MYTN_CUKROVAR' ) ? MYTN_CUKROVAR : array(), defined( 'MYTN_HRICOV' ) ? MYTN_HRICOV : array(), defined( 'MYTN_KYSAK' ) ? MYTN_KYSAK : array(), defined( 'MYTN_KOSTOLANY' ) ? MYTN_KOSTOLANY : array(), defined( 'MYTN_KROMPACHY' ) ? MYTN_KROMPACHY : array(), defined( 'MYTN_MAGNEZIT' ) ? array_slice( MYTN_MAGNEZIT, 0, 2 ) : array(), defined( 'MYTN_RAMPOVA' ) ? MYTN_RAMPOVA : array(), defined( 'MYTN_KNA' ) ? MYTN_KNA : array(), defined( 'MYTN_ZILINA' ) ? MYTN_ZILINA : array(), defined( 'MYTN_AUTOMOBILKA_VOZ' ) ? MYTN_AUTOMOBILKA_VOZ : array(), defined( 'MYTN_NM' ) ? MYTN_NM : array(), defined( 'MYTN_SROT' ) ? MYTN_SROT : array(), defined( 'MYTN_SLAD' ) ? MYTN_SLAD : array(), defined( 'MYTN_LADCE' ) ? MYTN_LADCE : array(), defined( 'MYTN_STROJ_VOZ' ) ? MYTN_STROJ_VOZ : array(), defined( 'MYTN_PIESTANY' ) ? MYTN_PIESTANY : array(), defined( 'MYTN_PREKLAD' ) ? MYTN_PREKLAD : array(), defined( 'MYTN_PBS_SPOLU' ) ? MYTN_PBS_SPOLU : array(), defined( 'MYTN_KUBRA' ) ? array_slice( MYTN_KUBRA, 0, 3 ) : array(), defined( 'MYTN_LIEH' ) ? MYTN_LIEH : array(), defined( 'MYTN_HNOJ' ) ? MYTN_HNOJ : array(), defined( 'MYTN_PUCHOV' ) ? MYTN_PUCHOV : array(), defined( 'MYTN_TRAFO_VOZ' ) ? MYTN_TRAFO_VOZ : array(), defined( 'MYTN_DEVINSKA' ) ? MYTN_DEVINSKA : array(), defined( 'MYTN_TURANY' ) ? MYTN_TURANY : array(), defined( 'MYTN_SUCANY' ) ? MYTN_SUCANY : array(), defined( 'MYTN_TSK_VOZ' ) ? MYTN_TSK_VOZ : array(), defined( 'MYTN_VARIN' ) ? array( 'hvar4' ) : array(), defined( 'MYTN_OPRAVOVNE' ) ? MYTN_OPRAVOVNE : array(), defined( 'MYTN_VKO_VOZ' ) ? MYTN_VKO_VOZ : array(), defined( 'MYTN_TRNAVA' ) ? array_slice( MYTN_TRNAVA, 0, 2 ) : array(), defined( 'MYTN_TRZ' ) ? array_keys( MYTN_TRZ ) : array(), defined( 'MYTN_RACA' ) ? MYTN_RACA : array(), defined( 'MYTN_TEPLAREN' ) ? MYTN_TEPLAREN : array(), defined( 'MYTN_LEOPOLDOV' ) ? MYTN_LEOPOLDOV : array() ), 'veterinar' => mytn_far_dvaja(), 'strazca' => array_merge( mytn_zlato_dvaja(), array( MYTN_ZLATO_PRIBEH ) ), 'strelec' => defined( 'MYTN_VOJNA' ) ? MYTN_VOJNA : array(), 'usporiadatel' => defined( 'MYTN_FAN_DVAJA' ) ? array( MYTN_FAN_DVAJA ) : array(), 'tunelar' => defined( 'MYTN_HANDLOVA_DVAJA' ) ? MYTN_HANDLOVA_DVAJA : array(), 'vapenkar' => array( 'hvar3' ), 'agent' => array( 'hvar2' ), 'stopar' => array( 'hvar1' ), 'dozorca' => defined( 'MYTN_VAZ_CAS' ) ? array_keys( MYTN_VAZ_CAS ) : array() );
}

const MYTN_KARCI_KROKY = 3; // úloh Domina v každej misii, jedna ku každému kroku misie

/** Číslo pomocníka, keď je vo dvojici Domino a $uid vedie; inak 0. */
function mytn_karci_domino( $uid, $now ) {
	$d = mytn_spol( $uid, $now );
	return $d && 'domino' === $d['rola'] && $d['vodic'] === $uid ? (int) $d['s'] : 0;
}

/** Podiel splnených úloh pomocníka 0 až 1. kar má jeden bit na úlohu, karn = koľko úloh misia má, karx = koľko ich prešlo bez neho (pred jeho príchodom, zrušené, vynechané). */
function mytn_karci_podiel( $d ) {
	$z = max( 1, (int) ( $d['karn'] ?? MYTN_KARCI_KROKY ) );
	$n = -(int) ( $d['karx'] ?? 0 );
	for ( $i = 0; $i < $z; $i++ ) {
		$n += (int) ( $d['kar'] ?? 0 ) >> $i & 1;
	}
	return max( 0, $n / $z );
}

/** Misie povinne pre dvoch, ktoré sa zapíšu, len keď pomocník urobil aspoň jednu úlohu: id => jeho rola. */
function mytn_dvaja_povinne() {
	return ( defined( 'MYTN_VOJNA' ) ? array_fill_keys( MYTN_VOJNA, 'strelec' ) : array() ) + ( defined( 'MYTN_PANCIER_DVAJA' ) ? array( MYTN_PANCIER_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_FAN_DVAJA' ) ? array( MYTN_FAN_DVAJA => 'usporiadatel' ) : array() ) + ( defined( 'MYTN_HNOJ_DVAJA' ) ? array( MYTN_HNOJ_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_LADCE_DVAJA' ) ? array( MYTN_LADCE_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_SLAD_DVAJA' ) ? array( MYTN_SLAD_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_CIERNA_DVAJA' ) ? array( MYTN_CIERNA_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_CADCA_DVAJA' ) ? array( MYTN_CADCA_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_STROJ_DVAJA' ) ? array( MYTN_STROJ_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_VKO_DVAJA' ) ? array( MYTN_VKO_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_PIESTANY_DVAJA' ) ? array( MYTN_PIESTANY_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_PREKLAD_DVAJA' ) ? array( MYTN_PREKLAD_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_OPRAVOVNE_DVAJA' ) ? array( MYTN_OPRAVOVNE_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_HANDLOVA_DVAJA' ) ? array_fill_keys( MYTN_HANDLOVA_DVAJA, 'tunelar' ) : array() ) + ( defined( 'MYTN_LEJ_DVAJA' ) ? array( MYTN_LEJ_DVAJA => 'taxikar' ) : array() ) + ( defined( 'MYTN_PM_DVAJA' ) ? array( MYTN_PM_DVAJA => 'policajt' ) : array() ) + ( defined( 'MYTN_PBS_DVAJA' ) ? array( MYTN_PBS_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_SUCANY_DVAJA' ) ? array( MYTN_SUCANY_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_TSK_DVAJA' ) ? array( MYTN_TSK_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_VARIN_DVAJA' ) ? MYTN_VARIN_DVAJA : array() ) + ( defined( 'MYTN_PEZ_DVAJA' ) ? array( MYTN_PEZ_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_TRZ_DVAJA' ) ? array_fill_keys( MYTN_TRZ_DVAJA, 'vozmajster' ) : array() ) + ( defined( 'MYTN_RACA_DVAJA' ) ? array( MYTN_RACA_DVAJA => 'vozmajster' ) : array() ) + ( defined( 'MYTN_VAZ_CAS' ) ? array_fill_keys( array_keys( MYTN_VAZ_CAS ), 'dozorca' ) : array() );
}

/** Prečo sa misia pre dvoch v cieli nezapíše: 0 = zapíše sa, 1 = pomocník nič neurobil, 2 = pomocník už vo dvojici nie je. Volať pred odmenou, tá prácu dvojice vynuluje. */
function mytn_dvaja_nezapise( $uid, $id, $now ) {
	$r = mytn_dvaja_povinne()[ $id ] ?? '';
	if ( '' === $r ) {
		return 0;
	}
	$d = mytn_spol( $uid, $now );
	return ! $d || $d['rola'] !== $r || $d['vodic'] !== $uid ? 2 : ( mytn_karci_podiel( mytn_spol_meta( $uid ) ) > 0 ? 0 : 1 );
}

/** Koľko dnes hráč za misiu už dostal [eurá, XP]. Nezapísaná misia sa dá ísť hneď znova, ale jej odmena sa za deň vyplatí len raz. */
function mytn_dvaja_dnes( $uid, $id, $now, $mj = 0 ) { // mj = na koho areál sa hralo, jazda na pozvánku od iného vlastníka sa neráta
	global $wpdb;
	$o = array( 0, 0 );
	if ( ! isset( mytn_dvaja_povinne()[ $id ] ) && ! ( defined( 'MYTN_LEV' ) && isset( MYTN_LEV[ $id ] ) ) ) {
		return $o;
	}
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT data, koniec, peniaze, xp FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'hotova' AND koniec > %d", $uid, $now - 90000000 ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( (string) $r->data, true );
		if ( ( $d['vl'] ?? '' ) === $id && (int) ( $d['mj'] ?? 0 ) === $mj && wp_date( 'Ymd', (int) ( $r->koniec / 1000 ) ) === wp_date( 'Ymd', (int) ( $now / 1000 ) ) ) {
			$o = array( $o[0] + (int) $r->peniaze, $o[1] + (int) $r->xp );
		}
	}
	return $o;
}

/** Úlohy pomocníka v rozbehnutej misii; prázdne = misia k jeho práci nepatrí. Veterinár: includes/farmy.php. */
function mytn_karci_ulohy( $rola, $m ) {
	if ( ! in_array( $m['vl'] ?? '', mytn_praca_roly()[ $rola ] ?? array(), true ) ) {
		return array();
	}
	if ( 'usporiadatel' === $rola ) {
		return mytn_fan_ulohy( $m );
	}
	if ( in_array( $rola, array( 'vapenkar', 'agent', 'stopar' ), true ) ) {
		return function_exists( 'mytn_varin_ulohy' ) ? mytn_varin_ulohy( $rola, $m ) : array();
	}
	if ( defined( 'MYTN_PIESTANY_DVAJA' ) && MYTN_PIESTANY_DVAJA === $m['vl'] ) {
		return array_merge( array_slice( mytn_misia_kroky( $m ), 0, 2 ), MYTN_PIESTANY_TRAMY ); // dve úlohy cestou a tri trámy pod sochu, src/piestany.js
	}
	return 'veterinar' === $rola ? mytn_far_ulohy( $m ) : array_slice( array_diff( mytn_misia_kroky( $m ), array_merge( array( 'meranie', 'setrit', 'svpriec', 'ctpostrk', 'ctlampa', 'ctdiviak', 'ctdisp', 'nosnik', 'kosvyk', 'krpomaly', 'podbitie', 'lozisko', 'ladvyp1', 'ladvyp2', 'hrvaha', 'hrhladko', 'dnvkluc', 'dnvfoto', 'pstpocet', 'pstsvetlo', 'pstzel1', 'pstzel2', 'pstlist', 'pstrych1', 'pstrych2', 'dvojca', 'nenapad', 'kacky', 'potichu', 'drotvoz', 'tichy', 'pena', 'tskvlna1', 'tskvlna2', 'tsktien1', 'tsktien2', 'tsksneh1', 'tsksneh2', 'vrucisla', 'vruspanok', 'vrupomaly', 'vruskuska', 'vrubrzda', 'vkom1', 'vkom2', 'vkom3', 'vkon1', 'vkon2', 'vkon3', 'kovbiel', 'kovkruh', 'kovdiely', 'kovtrub', 'kovdrot', 'sklopis', 'sklklz', 'skltok' ), defined( 'MYTN_ZILINA_VODIC' ) ? MYTN_ZILINA_VODIC : array(), defined( 'MYTN_AUTOMOBILKA_VODIC' ) ? MYTN_AUTOMOBILKA_VODIC : array(), defined( 'MYTN_NM_VODIC' ) ? MYTN_NM_VODIC : array(), defined( 'MYTN_RACA_VODIC' ) ? MYTN_RACA_VODIC : array(), defined( 'MYTN_LEO_VODIC' ) ? MYTN_LEO_VODIC : array(), array( 'turteplo', 'bohticho', 'kotula', 'mraz', 'zrkadlo' ), defined( 'MYTN_TEPLAREN_VODIC' ) ? MYTN_TEPLAREN_VODIC : array() ) ), 0, 'tunelar' === $rola || ( defined( 'MYTN_RAMPOVA' ) && in_array( $m['vl'], MYTN_RAMPOVA, true ) ) || 'hboh3' === $m['vl'] ? 5 : MYTN_KARCI_KROKY ); // v tuneli je päť miest, pri moste, stožiaroch a cisternách s hnojivom sú štyri
}

/** Čo má Domino robiť, pre obe hry: misia, koľko úloh je otvorených a kľúč poslednej otvorenej (texty sú v src/karci.js). */
function mytn_karci_uloha( $v ) {
	return array( 'kar' => (int) ( $v['kar'] ?? 0 ), 'karc' => (int) ( $v['karc'] ?? 0 ), 'kark' => (array) ( $v['kark'] ?? array() ), 'karn' => (int) ( $v['karn'] ?? MYTN_KARCI_KROKY ), 'karp' => (array) ( $v['karp'] ?? array( -1, 0 ) ), 'karx' => (int) ( $v['karx'] ?? 0 ), 'karh' => (array) ( $v['karh'] ?? array( -1, 0, 0 ) ), 'karz' => (int) ( $v['karz'] ?? 0 ) ) + ( empty( $v['karv'] ) ? array() : array( 'karv' => $v['karv'] ) );
}

/** Akcia karstoj: Karči zastavil pri kroku i a Domino má prácu. Akcia karkrok: Domino ju splnil. Ráta sa len v Karčiho misii vodiča a po poradí. */
function mytn_karci_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = fn( $t ) => new WP_Error( 'karci', $t, array( 'status' => 409 ) );
	$d   = mytn_spol( $uid, $now );
	$i   = (int) ( $in['i'] ?? -1 );
	$st  = 'karstoj' === ( $in['akcia'] ?? '' );
	$r   = $d['rola'] ?? '';
	$dom = ! in_array( $r, array( 'vozmajster', 'veterinar', 'strazca', 'strelec', 'usporiadatel', 'tunelar', 'vapenkar', 'agent', 'stopar' ), true );
	$kto = array( 'veterinar' => 'Veterinár', 'strazca' => 'Strážca', 'strelec' => 'Strelec', 'usporiadatel' => 'Usporiadateľ', 'tunelar' => 'Pomocník', 'vapenkar' => 'Vápenkár', 'agent' => 'Tajný agent', 'stopar' => 'Stopár' )[ $r ] ?? 'Vozmajster';
	if ( ! $d || ! isset( mytn_praca_roly()[ $r ] ) || ( $d['vodic'] === $uid ) !== $st ) {
		return $zle( $st ? ( $dom ? 'Domino s tebou teraz nejde.' : "$kto s tebou teraz nejde." ) : ( $dom ? 'Túto úlohu robí Domino.' : 'Túto úlohu robí ' . mb_strtolower( $kto ) . '.' ) );
	}
	$m = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' ORDER BY id DESC LIMIT 1", $d['vodic'] ) ), true ); // phpcs:ignore WordPress.DB
	$U = is_array( $m ) ? mytn_karci_ulohy( $r, $m ) : array();
	if ( ! $U ) {
		return $zle( $dom ? 'Karči teraz nemá žiadnu misiu.' : 'Vodič teraz nemá misiu pre dvoch.' );
	}
	$v = mytn_spol_meta( $d['vodic'] );
	$h = (int) ( $v['kar'] ?? 0 );
	if ( $st && isset( $in['hvizd'] ) ) { // vodič zahvízdal brzdárovi povel (src/sklad-ulohy.js): úloha, poradie povelu, ktorý
		if ( $i < 0 || $i >= (int) ( $v['karc'] ?? 0 ) || $h >> $i & 1 ) {
			return $zle( 'Brzdár teraz na povel nečaká.' );
		}
		$v['karh'] = array( $i, max( 0, min( 20, (int) ( $in['n'] ?? 0 ) ) ), max( 1, min( 3, (int) $in['hvizd'] ) ) );
		mytn_spol_uloz( $uid, $v );
		return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
	}
	if ( $st ) {
		$k = $U[ $i ] ?? '';
		if ( '' === $k ) {
			return $zle( 'Taká úloha v misii nie je.' );
		}
		if ( $i >= (int) ( $v['karc'] ?? 0 ) || empty( $v['karz'] ) ) {
			$v['karz'] = random_int( 1, 99999 ); // spoločné číslo novej úlohy, z neho vyjde obom hráčom tá istá objednávka (src/slad-ulohy.js)
		}
		$v['karc']       = max( (int) ( $v['karc'] ?? 0 ), $i + 1 );
		$v['kark'][ $i ] = $k;
		$v['karn']       = count( $U );
		if ( 'stopar' === $r && isset( $in['stopy'] ) && function_exists( 'mytn_varin_stopy' ) ) {
			$v['karv'] = mytn_varin_stopy( $in['stopy'] );
		}
		for ( $j = 0; $j < $i + ( empty( $in['bez'] ) ? 0 : 1 ); $j++ ) { // úlohy spred príchodu pomocníka, zrušené, vynechané a nestihnuté (bez = vlak odišiel bez neho) sa mu nedajú, ale ani nepripíšu, inak by robil staré a vodič by čakal
			if ( ! ( $h >> $j & 1 ) ) {
				$h        |= 1 << $j;
				$v['kar']  = $h;
				$v['karx'] = (int) ( $v['karx'] ?? 0 ) + 1;
			}
		}
		mytn_spol_uloz( $uid, $v );
		return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
	}
	if ( $i >= (int) ( $v['karc'] ?? 0 ) ) {
		return $zle( $dom ? 'Počkaj, kým Karči zastaví.' : 'Počkaj, kým vlak zastaví.' );
	}
	if ( $i < 0 || ! isset( $U[ $i ] ) || ( $h & ( 1 << $i ) - 1 ) !== ( 1 << $i ) - 1 ) {
		return $zle( 'Najprv dokonči predchádzajúcu úlohu.' );
	}
	if ( isset( $in['n'] ) ) { // len časť úlohy: vodičovi ukáže, kde Domino práve pracuje, nič sa nepripíše
		$v['karp'] = array( $i, max( 0, min( 20, (int) $in['n'] ) ) );
		mytn_spol_uloz( $d['vodic'], $v );
		return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
	}
	$v['kar'] = $h | 1 << $i;
	mytn_spol_uloz( $d['vodic'], $v );
	return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
}

const MYTN_KURIC_MS = 4000; // toľko trvá jedno prečerpanie, častejšie sa to nedá

/** Koľkokrát druhý hráč prečerpal vodičovi naftu. Počítadlo len rastie a je zvlášť od úloh, aby si ich dva zápisy naraz neprepísali. */
function mytn_kuric_kolko( $vodic ) {
	return (int) ( ( (array) get_user_meta( $vodic, 'mytn_kuric', true ) )[0] ?? 0 );
}

/** Akcia kurpriloz: druhý hráč prečerpal naftu zo suda do nádržky pri motore. Zásobu počíta hra vodiča (src/agregat.js), server len overí, že idú spolu v Karčiho misii. */
function mytn_kuric_rest( $uid, $now ) {
	global $wpdb;
	$d = mytn_spol( $uid, $now );
	$po = $d && 'vozmajster' === $d['rola'] && defined( 'MYTN_POSTRK' ); // vozmajster pridáva ťah na postrku
	if ( ! $d || ( 'domino' !== $d['rola'] && ! $po ) || $d['vodic'] === $uid ) {
		return new WP_Error( 'karci', 'Naftu pumpuje Domino.', array( 'status' => 409 ) );
	}
	$m = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' ORDER BY id DESC LIMIT 1", $d['vodic'] ) ), true ); // phpcs:ignore WordPress.DB
	if ( ! in_array( $m['vl'] ?? '', $po ? MYTN_POSTRK : MYTN_ELEKTRAREN, true ) ) {
		return new WP_Error( 'karci', $po ? 'Vlak teraz nemá postrk.' : 'Karči teraz nemá žiadnu misiu.', array( 'status' => 409 ) );
	}
	$k = (array) get_user_meta( $d['vodic'], 'mytn_kuric', true );
	if ( (int) ( $k[1] ?? 0 ) <= $now - MYTN_KURIC_MS ) {
		update_user_meta( $d['vodic'], 'mytn_kuric', array( (int) ( $k[0] ?? 0 ) + 1, $now ) );
	}
	return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
}
