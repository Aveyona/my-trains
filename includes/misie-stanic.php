<?php
/**
 * My Trains: ktoré stanice majú misie a aké. Jeden zoznam pre Mapu vlakov, Môj biznis a hru (src/misie-stanic.js).
 * Sú v ňom len misie, ktoré sa dajú naozaj spustiť: zapnuté v administrácii a so stanicou, ktorú hra pozná.
 * Každá misia je základná (hrá sa hneď, najviac treba úroveň) alebo špeciálna (treba ju odomknúť, hlavne podielom v stanici), pole typ = 'zakladna' alebo 'specialna'.
 * Iné časti (herňa, posun pre dvoch) sa pridajú filtrom mytn_misie_stanic, netreba meniť tento súbor.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Stanice, ktorých misie odomyká podiel: kto 'ja' = vlastný podiel, 'dvojica' = vlastný podiel alebo podiel druhého hráča z dvojice; id = misie z administrácie, dvaja = tie, ktoré sa hrajú vo dvojici. */
const MYTN_MISIE_PODIEL = array(
	'Čierny Balog'      => array( 'n' => 'Karčiho misie', 'kto' => 'ja', 'id' => array( 'hkarci1', 'hkarci2', 'hkarci3', 'hkarci4', 'hkarci5', 'hkarci6', 'hkarci7' ), 'dvaja' => array() ),
	'Liptovský Mikuláš' => array( 'n' => 'Opravárske misie', 'kto' => 'dvojica', 'id' => array( 'hmik1', 'hmik2', 'hmik3', 'hmik4', 'hmik5', 'hmik6' ), 'dvaja' => array( 'hmik4', 'hmik5', 'hmik6' ) ),
);

/** Je stanica v sieti hry? */
function mytn_misie_st( $st ) {
	return '' !== (string) $st && mytn_stanica_index( $st ) >= 0;
}

/** Stanice s misiami naviazanými na podiel: st, n = názov skupiny, kto, kde = kde sa spustia, m = misie ( id, n, t, hraci 1 alebo 2, eur = základ alebo null, druh ). Skupina s kto je špeciálna; inú podmienku odomknutia ohlási skupina alebo misia poľom typ = 'specialna' a prípadne pod = veta, kým je zamknutá. */
function mytn_misie_stanic() {
	$H = mytn_misie_moje()['hlavne'];
	$o = array();
	foreach ( MYTN_MISIE_PODIEL as $st => $q ) {
		$m = array();
		foreach ( $q['id'] as $id ) {
			if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) { // začínať môže aj v inej stanici na trati
				$m[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'], 'hraci' => in_array( $id, $q['dvaja'], true ) ? 2 : 1, 'eur' => (int) $H[ $id ]['eur'] ?: null, 'druh' => 'pribeh' ) + ( $H[ $id ]['zac'] === $st ? array() : array( 'zo' => $H[ $id ]['zac'] ) );
			}
		}
		$o[] = array( 'st' => $st, 'n' => $q['n'], 'kto' => $q['kto'], 'kde' => 'Hrať online', 'm' => $m );
	}
	$moje = ! isset( $GLOBALS['mytn_misie_raz'] ); // nastavenie misií je veľké, počas skladania zoznamu sa rozbalí len raz
	if ( $moje ) {
		$GLOBALS['mytn_misie_raz'] = mytn_misie_moje();
	}
	try {
		$o = (array) apply_filters( 'mytn_misie_stanic', $o );
	} finally {
		if ( $moje ) {
			unset( $GLOBALS['mytn_misie_raz'] );
		}
	}
	return array_values( array_filter( $o, fn( $r ) => ! empty( $r['m'] ) && mytn_misie_st( $r['st'] ?? '' ) ) );
}

/** Podmienka skupiny pre hráča: array( splnená, veta ). */
function mytn_misie_pod( $uid, $st, $kto ) {
	if ( 'ja' === $kto ) {
		return array( function_exists( 'mytn_podiel_ma' ) && mytn_podiel_ma( $uid, $st ), 'Kúp si podiel v tejto stanici.' );
	}
	if ( 'dvojica' === $kto ) {
		return array( mytn_misie_podiel_dvojice( $uid, $st ), 'Kúp si podiel v tejto stanici. Vo dvojici stačí, že ho má jeden z vás.' );
	}
	return array( true, '' );
}

/** Má podiel v stanici hráč alebo ten, s kým je vo dvojici? */
function mytn_misie_podiel_dvojice( $uid, $st ) {
	if ( ! $uid || ! function_exists( 'mytn_pod_cisla' ) ) {
		return false;
	}
	if ( count( mytn_pod_cisla( $st, $uid ) ) > 0 ) {
		return true;
	}
	$d = mytn_spol( $uid, (int) round( microtime( true ) * 1000 ) );
	return mytn_spol_volna( $d ) && count( mytn_pod_cisla( $st, (int) $d['s'] ) ) > 0;
}

/** Čo má hráč kúpiť, aby sa misie skupiny odomkli: array( 'st' alebo 'farma', stanica alebo farma, cena, najmenej percent ) alebo null. Vlastnú podmienku dá skupina poľom kup. Pri pevnej cene podielu je percent 0. */
function mytn_misie_kup( $s, $ok ) {
	if ( isset( $s['kup'] ) || $ok || empty( $s['kto'] ) || ! function_exists( 'mytn_pod_nast' ) ) {
		return $s['kup'] ?? null;
	}
	if ( 'ja' === $s['kto'] && isset( mytn_pod_misijne()[ $s['st'] ] ) ) {
		return array( 'st', $s['st'], (int) mytn_pod_nast()['misie'], 0 );
	}
	return mytn_misie_kup_podiel( $s['st'], 1 );
}

/** Kúpa $n percent stanice pre pole kup, null = podiely stanice sa nepredávajú. */
function mytn_misie_kup_podiel( $st, $n ) {
	$p = function_exists( 'mytn_pod_priemer' ) ? mytn_pod_priemer()[ $st ] ?? null : null;
	return $p && ! mytn_bez_osobnej( $st ) ? array( 'st', $st, $n * mytn_pod_cena( $p, mytn_pod_nast(), $st ), $n ) : null;
}

/** Druh misie zo skupiny: 'specialna' treba odomknúť, 'zakladna' je dostupná hneď. */
function mytn_misia_typ_skupiny( $s, $m = array() ) {
	$t = $m['typ'] ?? ( $s['typ'] ?? '' );
	return in_array( $t, array( 'zakladna', 'specialna' ), true ) ? $t : ( empty( $s['kto'] ) ? 'zakladna' : 'specialna' );
}

/** Druh misie podľa jej id, aj keď je vypnutá alebo jej stanica ešte nie je v sieti: 'zakladna' alebo 'specialna'. Pre administráciu a editor. */
function mytn_misia_typ( $id ) {
	foreach ( mytn_misie_stanic() as $s ) {
		foreach ( $s['m'] as $m ) {
			if ( (string) ( $m['id'] ?? '' ) === (string) $id ) {
				return mytn_misia_typ_skupiny( $s, $m );
			}
		}
	}
	return in_array( (string) $id, array_merge( ...array_values( array_column( MYTN_MISIE_PODIEL, 'id' ) ) ), true ) ? 'specialna' : 'zakladna';
}

/** Zoznam pre hru, jeden riadok na misiu: st, id, n, t, hraci, eur = [od, do] podľa obtiažnosti alebo null, pod = podmienka slovami, ok = hráč ju smie hrať, druh, kde, typ = 'zakladna' alebo 'specialna', hl = 1 pri misiách zo skupín stanice; tie majú aj sk = názov skupiny, hot = 1, keď ju hráč už splnil, a kup podľa mytn_misie_kup(), kým sú zamknuté. cudz = 1: misia patrí k areálu, ktorý hráč nevlastní, hra ju neukáže (includes/misie-majetok.php). nema = 1: zamknutú misiu odomkne až kúpa, ktorú pole kup nevie ponúknuť (letisko, prestavba, bunker), hra ju tiež neukáže; ohlási ju skupina alebo misia poľom nema. dnes = 1: dnes je už splnená a pôjde znova po polnoci, v ponuke je celkom dole. */
function mytn_misie_stanic_cfg( $uid ) {
	$o   = array();
	$ma  = array();
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$eur = fn( $e, $nasob ) => is_array( $e ) ? $e : ( $e ? ( $nasob ? array( (int) round( $e * min( $ob ) ), (int) round( $e * max( $ob ) ) ) : array( (int) $e, (int) $e ) ) : null );
	$h   = mytn_hlavne_hotove( $uid );
	$H   = mytn_misie_moje()['hlavne'];
	$zn  = mytn_spol_znova( $uid, (int) round( microtime( true ) * 1000 ) ); // pozvaný vodič smie aj misie, ktoré dnes už mal
	$S   = mytn_mj_hrac( $uid );
	foreach ( mytn_misie_stanic() as $s ) {
		list( $ok, $pod ) = mytn_misie_pod( $uid, $s['st'], $s['kto'] ?? '' );
		$kup             = mytn_misie_kup( $s, $ok );
		foreach ( $s['m'] as $m ) {
			$id   = (string) ( $m['id'] ?? '' );
			$mj   = mytn_mj_viazana( $id ); // misia areálu na kúpu
			$cudz = $mj && ! mytn_mj_vlastnik( $uid, $id, $S );
			$mjp  = $mj ? mytn_mj_preco( $uid, $id, $S ) : '';
			$prec = (string) ( $m['pod'] ?? ( $s['pod'] ?? '' ) );
			$prec = $ok && '' === $prec && function_exists( 'mytn_karci_preco' ) ? mytn_karci_preco( $uid, $id ) : $prec;
			$prec = $ok && '' === $prec && function_exists( 'mytn_drez_preco' ) ? mytn_drez_preco( $uid, $id, true ) : $prec;
			$prec = '' !== $mjp ? $mjp : $prec;
			$raz  = $ok && '' === $prec && ! $mj && ! $zn && isset( $H[ $id ] ) && ! mytn_hlavna_volna( $H[ $id ], $h[ $id ] ?? 0 );
			$den  = $raz && 'raz' !== $H[ $id ]['opak'];
			$prec = $raz ? ( $den ? 'Dnes si ju už splnil, znova pôjde po polnoci.' : 'Túto misiu si už splnil, hrá sa len raz.' ) : $prec;
			$dnes = $den || ( '' !== $mjp && ! $cudz ) || ( '' !== $prec && ! empty( $m['dnes'] ) );
			$nema = ( ! $ok && ! empty( $s['kto'] ) ) || ( '' !== $prec && ( ! empty( $s['nema'] ) || ! empty( $m['nema'] ) ) );
			$o[]  = array( 'st' => $s['st'], 'id' => $id, 'n' => $m['n'], 't' => trim( ( $m['t'] ?? '' ) . ( empty( $m['zo'] ) ? '' : ' Začína sa v stanici ' . $m['zo'] . '.' ) ), 'hraci' => (int) ( $m['hraci'] ?? 1 ), 'eur' => $eur( $m['eur'] ?? null, in_array( $id, array_merge( ...array_column( MYTN_MISIE_PODIEL, 'id' ) ), true ) ), 'pod' => $ok ? $prec : $pod, 'ok' => $ok && '' === $prec, 'druh' => $m['druh'] ?? 'ina', 'kde' => $s['kde'] ?? '', 'typ' => mytn_misia_typ_skupiny( $s, $m ), 'hl' => 1, 'sk' => (string) ( $s['n'] ?? '' ), 'hot' => empty( $h[ $id ] ) && empty( $m['hot'] ) ? 0 : 1 ) + ( $kup || $cudz ? array( 'kup' => $cudz ? mytn_mj_kup( $id ) : $kup ) : array() ) + ( $cudz ? array( 'cudz' => 1 ) : array() ) + ( $nema ? array( 'nema' => 1 ) : array() ) + ( $dnes ? array( 'dnes' => 1 ) : array() ) + ( isset( $m['kl'] ) ? array( 'kl' => $m['kl'], 'sam' => (int) $m['sam'] ) : array() );
			$ma[ $id ] = 1;
		}
	}
	foreach ( MYTN_MISIE_PODIEL as $q ) {
		$ma += array_fill_keys( $q['id'], 1 ); // bez podielu sa neukážu ako obyčajné misie
	}
	$ma += array_fill_keys( defined( 'MYTN_FAN_CASTI' ) ? MYTN_FAN_CASTI : array(), 1 ); // z častí jednej misie sa ukáže len tá, ktorá je na rade
	$ur = $uid ? (int) mytn_profil( $uid )['uroven'] : 1;
	foreach ( mytn_misie_moje()['hlavne'] + ( function_exists( 'mytn_dna_dnes' ) ? mytn_dna_dnes() : array() ) as $id => $m ) {
		if ( empty( $m['zap'] ) || isset( $ma[ $id ] ) || '' !== mytn_mj_preco( $uid, $id, $S ) || ! mytn_misie_st( $m['zac'] ?? '' ) ) {
			continue;
		}
		$pod = $ur < (int) $m['uroven'] ? 'Od úrovne ' . (int) $m['uroven'] . '.' : ( $zn || mytn_mj_viazana( $id ) || mytn_hlavna_volna( $m, $h[ $id ] ?? 0 ) ? '' : 'Dnes si ju už splnil.' );
		$o[] = array( 'st' => $m['zac'], 'id' => (string) $id, 'n' => $m['nazov'], 't' => $m['t'], 'hraci' => 1, 'eur' => $eur( (int) $m['eur'], true ), 'pod' => $pod, 'ok' => '' === $pod, 'druh' => 'pribeh', 'kde' => 'Hrať online', 'typ' => 'zakladna', 'hl' => 0 );
	}
	return $o;
}
