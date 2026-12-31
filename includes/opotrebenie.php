<?php
/**
 * My Trains: stav a opravy vozidiel. Jazdou online sa opotrebúvajú vlastné aj požičané rušne a vozne, po zrážke ostane rušeň znečistený a poškodený.
 * Stav je v tabuľke mytn_garaz v stĺpci op (vlastné) alebo v user meta mytn_pozicane (požičané, podľa typu) ako čísla oddelené čiarkou v stotinách percenta,
 * poradie je v MYTN_OPRAVA. Oprava stojí časť ceny vozidla. Účinok na jazdu počíta src/moje.js, časti opisuje src/stav.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** cena opravy pri úplnom opotrebovaní v percentách ceny vozidla: podvozok a kolesá, brzdy, motor, elektrina, náter, čistota, kontrola, znečistenie po zrážke, čelné sklo, krv na skle (umyje sa spolu so znečistením) a pokrivený predok */
const MYTN_OPRAVA = array( 3, 2, 4, 2, 2.5, 0.2, 0.4, 0.6, 0.9, 0, 1.5 );
/** časť ceny opravy, keď vlak stojí v depe pri stanici */
const MYTN_DEPO_ZLAVA = 0.5;
/** časť ceny opravy požičaného vozidla, ktorú platí hráč */
const MYTN_POZICANE = 0.5;

/** Stav vozidla: čísla v stotinách percenta. */
function mytn_op( $r ) {
	$o = array_map( 'intval', explode( ',', (string) ( $r->op ?? '' ) ) );
	$p = array();
	foreach ( MYTN_OPRAVA as $i => $x ) {
		$ma  = $r->rusen ? true : ( 3 === $i ? ! empty( mytn_cennik()['v'][ $r->typ ]['o'] ) : ! in_array( $i, array( 2, 7, 8, 9, 10 ), true ) );
		$p[] = $ma ? max( 0, min( 10000, $o[ $i ] ?? 0 ) ) : 0;
	}
	return $p;
}

/** Cena, z ktorej sa počítajú opravy a vylepšenia: vozidlo získané za misie má zaplatenú cenu 0, berie sa cenník. */
function mytn_zaklad( $r ) {
	return (int) $r->cena ? (int) $r->cena : (int) ( mytn_cennik()[ $r->rusen ? 'r' : 'v' ][ $r->typ ]['c'] ?? 0 );
}

/** Ceny opravy jednotlivých častí v eurách, 0 = nie je čo opravovať. */
function mytn_oprava_casti( $r ) {
	$c = array();
	$k = empty( $r->poz ) ? ( function_exists( 'mytn_poz_opravy' ) ? mytn_poz_opravy( (int) ( $r->user_id ?? 0 ) ) : 1 ) : MYTN_POZICANE; // vlastná hala a sklad opravy zlacnia (includes/pozemky.php)
	foreach ( mytn_op( $r ) as $i => $v ) {
		$e   = mytn_zaklad( $r ) * MYTN_OPRAVA[ $i ] / 100 * $v / 10000 * $k;
		$c[] = $e > 0 ? max( 1, (int) round( $e ) ) : 0;
	}
	return $c;
}

/** Cena opravy celého vozidla, 0 = nie je čo opravovať. */
function mytn_oprava_cena( $r ) {
	return array_sum( mytn_oprava_casti( $r ) );
}

/** V depe pri stanici stojí oprava polovicu ceny z depa v menu. */
function mytn_oprava_pol( $e ) {
	return $e ? max( 1, (int) round( $e * MYTN_DEPO_ZLAVA ) ) : 0;
}

/** Vozidlo pre hru. */
function mytn_vozidlo_von( $r ) {
	$c = mytn_oprava_casti( $r );
	return array( 'kod' => empty( $r->poz ) ? mytn_garaz_kod( $r ) : $r->typ, 'typ' => $r->typ, 'rusen' => (int) $r->rusen, 'cena' => mytn_zaklad( $r ), 'op' => mytn_op( $r ), 'casti' => $c, 'oprava' => array_sum( $c ) ) + ( empty( $r->poz ) ? array() : array( 'poz' => 1 ) ) + ( empty( $r->poz ) && ! (int) $r->cena ? array( 'dar' => 1 ) : array() );
}

/** Požičané vozidlo daného typu alebo null. */
function mytn_pozicane_r( $typ, $rusen, $op = '' ) {
	$c = mytn_cennik()[ $rusen ? 'r' : 'v' ][ $typ ] ?? null;
	return $c ? (object) array( 'id' => 0, 'poz' => 1, 'typ' => (string) $typ, 'rusen' => $rusen ? 1 : 0, 'cena' => (int) $c['c'], 'op' => $op ) : null;
}

/** Stav požičaných vozidiel hráča: kľúč r350 alebo vB => riadok. */
function mytn_pozicane( $uid ) {
	$o = array();
	$m = json_decode( (string) get_user_meta( $uid, 'mytn_pozicane', true ), true );
	foreach ( is_array( $m ) ? $m : array() as $k => $op ) {
		$r = mytn_pozicane_r( substr( $k, 1 ), 'r' === $k[0], $op );
		if ( $r ) {
			$o[ $k ] = $r;
		}
	}
	return $o;
}

function mytn_pozicane_uloz( $uid, $P ) {
	$m = array();
	foreach ( $P as $k => $r ) {
		if ( array_sum( mytn_op( $r ) ) > 0 ) {
			$m[ $k ] = implode( ',', mytn_op( $r ) );
		}
	}
	update_user_meta( $uid, 'mytn_pozicane', wp_json_encode( (object) $m ) );
}

/** Pripočíta jazdu k stavu vozidla. Po termíne kontroly sa všetko opotrebúva o polovicu rýchlejšie. $rych = km opotrebenia navyše za jazdu nad rýchlosť rušňa (src/pretah.js), len podvozok a motor rušňa. */
function mytn_opotrebuj_r( $r, $km, $b, $s, $e, $rych = 0 ) {
	$p = mytn_op( $r );
	$n = $p[6] >= 10000 ? 1.5 : 1;
	// stotiny percenta: 1 km = 0,08 % podvozka a 0,05 % motora, zastavenie z 80 km/h = 0,12 % bŕzd, špinavé je vozidlo asi po 400 km, kontrola je po 1000 km
	$x = $r->rusen ? $rych : 0;
	$d = array( 8 * ( $km + $x ) + $s * ( $r->rusen ? 2 : 0 ) + $e * 15, 0.15 * $b + $e * 20, 5 * ( $km + $x ) + $s, 3 * $km + $e * 10, 1.5 * $km );
	$V = empty( $r->poz ) && function_exists( 'mytn_vylepsenia' ) ? mytn_vylepsenia( $r->data ?? '' ) : array();
	if ( in_array( 'podv', $V, true ) ) { // odolnejší podvozok a motor: o tretinu pomalšie
		$d[0] *= 2 / 3;
		$d[2] *= 2 / 3;
	}
	$nat   = in_array( 'nat', $V, true ) ? 0.5 : 1; // ochranný náter: hrdza a špina o polovicu pomalšie
	$d[4] *= $nat;
	foreach ( $d as $i => $x ) {
		$p[ $i ] += $x * $n;
	}
	$p[5] += 25 * $km * $nat;
	$p[6] += 10 * $km;
	$r->op = implode( ',', array_map( function ( $x ) {
		return (int) min( 10000, round( $x ) );
	}, $p ) );
	$r->op = implode( ',', mytn_op( $r ) );
}

/**
 * Pripočíta opotrebovanie za hlásenú jazdu. $in: voz = kódy vozidiel vo vlaku, b = zbrzdené km/h, s = sekundy preklzu, e = rýchlobrzdy, r = km navyše za jazdu nad rýchlosť rušňa (najviac deväťnásobok prejdených); $m = metre.
 * Vráti array( kód => vozidlo pre hru ).
 */
function mytn_opotrebuj( $uid, $in, $m ) {
	global $wpdb;
	$K = array();
	$T = array();
	foreach ( is_array( $in['voz'] ?? null ) ? array_slice( $in['voz'], 0, 60 ) : array() as $i => $k ) {
		$id = mytn_garaz_cislo( $k );
		if ( $id ) {
			$K[ $id ] = 1;
		} elseif ( is_string( $k ) && preg_match( '/^[A-Za-z0-9]{1,12}$/', $k ) ) {
			$T[ ( 0 === $i ? 'r' : 'v' ) . $k ] = 1;
		}
	}
	if ( ( ! $K && ! $T ) || $m <= 0 || ! mytn_smie_odmenu( $uid ) ) {
		return array();
	}
	$n  = function ( $k, $hi ) use ( $in ) {
		return isset( $in[ $k ] ) && is_numeric( $in[ $k ] ) ? max( 0, min( $hi, (float) $in[ $k ] ) ) : 0;
	};
	$km = $m / 1000;
	$t  = $wpdb->prefix . 'mytn_garaz';
	$o  = array();
	$R  = $K ? (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE user_id = %d AND id IN (" . implode( ',', array_keys( $K ) ) . ')', $uid ) ) : array(); // phpcs:ignore WordPress.DB -- samé celé čísla
	foreach ( $R as $r ) {
		mytn_opotrebuj_r( $r, $km, $n( 'b', 4000 ), $n( 's', 600 ), $n( 'e', 20 ), $n( 'r', 9 * $km ) );
		$wpdb->update( $t, array( 'op' => $r->op ), array( 'id' => (int) $r->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		$o[ mytn_garaz_kod( $r ) ] = mytn_vozidlo_von( $r );
	}
	if ( $T ) {
		$P = mytn_pozicane( $uid );
		foreach ( array_keys( $T ) as $k ) {
			$r = $P[ $k ] ?? mytn_pozicane_r( substr( $k, 1 ), 'r' === $k[0] );
			if ( $r ) {
				mytn_opotrebuj_r( $r, $km, $n( 'b', 4000 ), $n( 's', 600 ), $n( 'e', 20 ), $n( 'r', 9 * $km ) );
				$P[ $k ]      = $r;
				$o[ $r->typ ] = mytn_vozidlo_von( $r );
			}
		}
		mytn_pozicane_uloz( $uid, $P );
	}
	return $o;
}

/** Zrážka v jazde online: znečistí a poškodí rušeň. $in: rus = kód rušňa, co = druh, v = rýchlosť v km/h. */
function mytn_poskod( $uid, $in, $now ) {
	global $wpdb;
	$T   = json_decode( (string) file_get_contents( MYTN_DIR . 'data/poskodenie.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	$co  = (string) ( $in['co'] ?? '' );
	$rus = (string) ( $in['rus'] ?? '' );
	if ( ! is_array( $T[ $co ] ?? null ) || ! mytn_smie_odmenu( $uid ) || $now - (float) get_user_meta( $uid, 'mytn_poskod', true ) < 5000 ) {
		return array( 'vozidlo' => null );
	}
	$P = mytn_pozicane( $uid );
	$r = mytn_garaz_cislo( $rus ) ? mytn_garaz_vozidlo( $uid, $rus ) : ( $P[ 'r' . $rus ] ?? mytn_pozicane_r( $rus, 1 ) );
	if ( ! $r || ! $r->rusen ) {
		return array( 'vozidlo' => null );
	}
	update_user_meta( $uid, 'mytn_poskod', $now );
	$k = max( 0.2, min( 1, (float) ( $in['v'] ?? 0 ) / 90 ) );
	$k *= empty( $r->poz ) && function_exists( 'mytn_vylepsenia' ) && in_array( 'celo', mytn_vylepsenia( $r->data ?? '' ), true ) ? 0.6 : 1; // zosilnené čelo
	$p = mytn_op( $r );
	foreach ( array( 9, 7, 8, 0, 3, 4, 10 ) as $i => $kam ) {
		$p[ $kam ] = (int) min( 10000, round( $p[ $kam ] + $T[ $co ][ $i ] * $k ) );
	}
	$p[6]  = 10000; // po zrážke treba kontrolu
	$r->op = implode( ',', $p );
	if ( empty( $r->poz ) ) {
		$wpdb->update( $wpdb->prefix . 'mytn_garaz', array( 'op' => $r->op ), array( 'id' => (int) $r->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	} else {
		$P[ 'r' . $rus ] = $r;
		mytn_pozicane_uloz( $uid, $P );
	}
	return array( 'vozidlo' => mytn_vozidlo_von( $r ) );
}

/** Vlak hráča, ktorý práve stojí v depe pri stanici: array( stanica, kódy vozidiel ) alebo null. Polohu hráč ohlasuje každé 3 sekundy. */
function mytn_v_depe( $uid ) {
	global $wpdb;
	$h = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$d = $h && microtime( true ) * 1000 - (int) $h->cas < 40000 ? json_decode( $h->data, true ) : null;
	if ( ! is_array( $d ) || ! isset( $d['x'], $d['y'] ) || abs( $d['v'] ?? 0 ) > 0.5 ) {
		return null;
	}
	foreach ( (array) json_decode( (string) file_get_contents( MYTN_DIR . 'assets/depa.json' ), true ) as $q ) { // phpcs:ignore WordPress.WP.AlternativeFunction
		if ( ! empty( $q['t'] ) ) {
			continue; // sklad alebo výrobná hala, tam sa neopravuje
		}
		$x = $q['p'][0] / 1e7;
		$y = $q['p'][1] / 1e7;
		if ( abs( $x - $d['x'] ) > 0.01 || abs( $y - $d['y'] ) > 0.01 ) {
			continue;
		}
		$m = 0;
		foreach ( $q['o'] as $b ) {
			$m = max( $m, mytn_vzd( 0, 0, $b[0] / 1e7, $b[1] / 1e7 ) );
		}
		if ( mytn_vzd( $x, $y, $d['x'], $d['y'] ) <= $m + 0.04 ) {
			return array( $q['s'], array_merge( array( (string) ( $d['rus'] ?? '' ) ), (array) ( $d['voz'] ?? array() ) ) );
		}
	}
	return null;
}

const MYTN_SERVISAK = 120; // výjazd technika k poruche na trati v €
const MYTN_ODTAH    = 400; // odtiahnutie vlaku do depa v €

/** Technik na trati provizórne opraví jednu časť. Čím je zanedbanejšia, tým skôr to nejde a vlak musí do depa. $in: kod, rus = 1 pri rušni, cast = 0 až 3. */
function mytn_servisak( $uid, $in, $now ) {
	global $wpdb;
	$kod = (string) ( $in['kod'] ?? '' );
	$rus = ! empty( $in['rus'] );
	$i   = (int) ( $in['cast'] ?? -1 );
	if ( $i < 0 || $i > 3 || ! mytn_smie_odmenu( $uid ) || $now - (float) get_user_meta( $uid, 'mytn_servisak', true ) < 60000 ) {
		return array( 'ok' => 1, 'eur' => 0 );
	}
	$P = mytn_pozicane( $uid );
	$k = ( $rus ? 'r' : 'v' ) . $kod;
	$r = mytn_garaz_cislo( $kod ) ? mytn_garaz_vozidlo( $uid, $kod ) : ( $P[ $k ] ?? null );
	if ( ! $r ) {
		return array( 'ok' => 1, 'eur' => 0 );
	}
	$p = mytn_op( $r );
	if ( wp_rand( 0, 99 ) < ( $p[ $i ] >= 9500 ? 60 : ( $p[ $i ] >= 8000 ? 30 : 10 ) ) ) {
		return array( 'ok' => 0 );
	}
	update_user_meta( $uid, 'mytn_servisak', $now );
	$p[ $i ] = min( $p[ $i ], 5900 );
	$r->op   = implode( ',', $p );
	if ( empty( $r->poz ) ) {
		$wpdb->update( $wpdb->prefix . 'mytn_garaz', array( 'op' => $r->op ), array( 'id' => (int) $r->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	} else {
		mytn_pozicane_uloz( $uid, $P );
	}
	mytn_z_uctu( $uid, MYTN_SERVISAK, 'oprava', 'Oprava na trati' );
	return array( 'ok' => 1, 'eur' => MYTN_SERVISAK, 'vozidlo' => mytn_vozidlo_von( $r ), 'profil' => mytn_profil( $uid ) );
}

/** Odtiahnutie vlaku s poruchou do depa: misia sa končí. */
function mytn_odtah( $uid, $now ) {
	global $wpdb;
	if ( ! mytn_smie_odmenu( $uid ) || $now - (float) get_user_meta( $uid, 'mytn_odtah', true ) < 60000 ) {
		return array( 'eur' => 0 );
	}
	update_user_meta( $uid, 'mytn_odtah', $now );
	mytn_z_uctu( $uid, MYTN_ODTAH, 'oprava', 'Odtiahnutie do depa' );
	$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_misie SET stav = 'zrusena', koniec = %d WHERE user_id = %d AND stav = 'ide'", $now, $uid ) ); // phpcs:ignore WordPress.DB
	return array( 'eur' => MYTN_ODTAH, 'profil' => mytn_profil( $uid ) );
}

/**
 * Oprava jedného vozidla ($kod) alebo všetkých (''); vráti zaplatenú sumu alebo chybu. $co = číslo časti alebo null = všetko.
 * $len = opraví sa len vlak s týmito kódmi v depe pri stanici, za polovicu.
 */
function mytn_oprav( $uid, $kod, $cena, $len = null, $co = null ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_garaz';
	$P = mytn_pozicane( $uid );
	$R = array();
	$e = 0;
	foreach ( array_merge( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE user_id = %d", $uid ) ), array_values( $P ) ) as $r ) { // phpcs:ignore WordPress.DB
		$k = empty( $r->poz ) ? mytn_garaz_kod( $r ) : $r->typ;
		if ( ( '' !== $kod && $k !== $kod ) || ( null !== $len && ! in_array( $k, $len, true ) ) ) {
			continue;
		}
		$c = 0;
		foreach ( mytn_oprava_casti( $r ) as $i => $x ) {
			if ( null === $co || $i === $co ) {
				$c += null === $len ? $x : mytn_oprava_pol( $x );
			}
		}
		if ( $c ) {
			$R[] = $r;
			$e  += $c;
		}
	}
	if ( ! $R ) {
		return mytn_garaz_chyba( 'Nič nie je opotrebované.', 409 );
	}
	if ( $cena !== $e ) {
		return mytn_garaz_chyba( 'Oprava stojí ' . number_format( $e, 0, ',', ' ' ) . ' €. Potvrď ju znova.', 409 );
	}
	if ( ! mytn_zaplat( $uid, $e, 'oprava', 'Oprava vozidiel' ) ) {
		return mytn_garaz_chyba( 'Na účte nemáš dosť peňazí.', 409 );
	}
	$poz = false;
	foreach ( $R as $r ) {
		$p = mytn_op( $r );
		foreach ( $p as $i => $x ) {
			if ( null === $co || $i === $co || ( 7 === $co && 9 === $i ) ) {
				$p[ $i ] = 0;
			}
		}
		$r->op = array_sum( $p ) ? implode( ',', $p ) : '';
		if ( empty( $r->poz ) ) {
			$wpdb->update( $t, array( 'op' => $r->op ), array( 'id' => (int) $r->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		} else {
			$poz = true; // riadky sú tie isté objekty ako v $P
		}
	}
	if ( $poz ) {
		mytn_pozicane_uloz( $uid, $P );
	}
	return $e;
}
