<?php
/**
 * My Trains: spoločné misie dvoch hráčov. Jeden vedie vlak, druhý je výpravca (dáva mu odchod zo staníc), posunovač (pripraví mu vozne) alebo sprievodca (includes/dvaja.php).
 * Dvojica je v user meta mytn_spol u oboch hráčov a drží najviac 3 hodiny. Pomocník dostane polovicu odmeny podľa toho, koľko práce urobil,
 * vodič príplatok do 20 %. Prácu pomocníka overuje server podľa ohlásenej polohy vlaku a podľa odstavených vozňov.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_SPOL_MS   = 10800000;
const MYTN_SPOL_VOZ  = 3; // toľko pripravených vozňov je celá práca posunovača
const MYTN_SPOL_ROLE = array( 'vypravca', 'posunovac', 'sprievodca', 'domino', 'pumpar', 'vozmajster', 'veterinar', 'strazca', 'strelec', 'usporiadatel', 'tunelar', 'banik', 'taxikar' ); // taxikar: includes/letiska-jazdy.php, banik: includes/bana-misie.php, sprievodca: includes/dvaja.php, domino, vozmajster, veterinar a strazca: includes/karci.php, pumpar: includes/drezina-misie.php

function mytn_spol_meta( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_spol', true ), true );
	return is_array( $d ) ? $d : null;
}

/** Platná dvojica z pohľadu hráča: array( s = druhý hráč, vodic, rola = práca pomocníka, od, cis, st, voz ) alebo null. */
function mytn_spol( $uid, $now ) {
	$d = mytn_spol_meta( $uid );
	$e = $d && $d['od'] > $now - MYTN_SPOL_MS ? mytn_spol_meta( $d['s'] ) : null;
	return $e && $e['s'] === $uid && $e['cis'] === $d['cis'] ? $d : null;
}

function mytn_spol_uloz( $uid, $d ) {
	update_user_meta( $uid, 'mytn_spol', wp_json_encode( $d ) );
}

/** Pre hru: s kým, kto vedie, akú prácu má pomocník a čo je hotové. */
function mytn_spol_stav( $uid, $now ) {
	$d = mytn_spol( $uid, $now );
	if ( ! $d ) {
		return null;
	}
	$v = $d['vodic'] === $uid ? $d : mytn_spol_meta( $d['vodic'] );
	$j = json_decode( (string) get_user_meta( $d['s'], 'mytn_vezie', true ), true ); // pomocník vo vlaku vodiča nie je v zozname vlakov
	return array( 'vovlaku' => is_array( $j ) && 'h' . $d['vodic'] === ( $j['k'] ?? '' ) && ( $j['cas'] ?? 0 ) > $now - 40000 ? 1 : 0, 's' => $d['s'], 'meno' => mytn_meno( $d['s'] ), 'vediem' => $d['vodic'] === $uid ? 1 : 0, 'rola' => $d['rola'], 'odchody' => count( $v['st'] ?? array() ), 'posl' => $v['st'] ? end( $v['st'] ) : -1, 'voz' => (int) ( $v['voz'] ?? 0 ) ) + ( 'sprievodca' === $d['rola'] ? mytn_dvaja_stav( $v, $now ) : array() ) + ( isset( mytn_praca_roly()[ $d['rola'] ] ) ? mytn_karci_uloha( $v ) : array() ) + ( 'domino' === $d['rola'] ? array( 'kur' => mytn_kuric_kolko( $d['vodic'] ), 'hr' => $d['vodic'] === $uid && is_array( $j ) && ( $j['cas'] ?? 0 ) > $now - 12000 ? ( $j['hr'] ?? null ) : null ) : array() ) + ( 'pumpar' === $d['rola'] ? mytn_drez_uloha( $v, $now ) : array() ) + ( 'taxikar' === $d['rola'] ? array( 'let' => (int) ( $v['let'] ?? 0 ), 'lid' => empty( $v['lid'] ) ? 0 : 1 ) : array() );
}

function mytn_spol_sprava( $od, $komu, $typ, $text, $ciel, $now ) {
	global $wpdb;
	$wpdb->insert( $wpdb->prefix . 'mytn_spravy', array( 'od' => $od, 'komu' => $komu, 'typ' => $typ, 'text' => $text, 'ciel' => $ciel, 'cas' => $now ), array( '%d', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
}

function mytn_spol_koniec( $uid, $now ) {
	$d = mytn_spol( $uid, $now );
	delete_user_meta( $uid, 'mytn_spol' );
	if ( $d ) {
		delete_user_meta( $d['s'], 'mytn_spol' );
		mytn_spol_sprava( $uid, $d['s'], 'spolkoniec', '', -1, $now );
	}
}

/** Akcie spolpozvi, spolpozvanka (podrobnosti pozvánky z upozornenia), spolano, spolnie, spolodchod a spolkoniec. */
function mytn_spol_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'spol', $t, array( 'status' => $s ) );
	};
	$a = $in['akcia'];
	if ( 'spolkoniec' === $a ) {
		mytn_spol_koniec( $uid, $now );
		return array( 'ok' => true, 'spol' => null );
	}
	if ( 'spolpozvi' === $a ) { // text = práca pomocníka, ciel 1 = pomáhať chce ten, kto pozýva
		$komu = (int) ( $in['komu'] ?? 0 );
		$rola = in_array( $in['rola'] ?? '', MYTN_SPOL_ROLE, true ) ? $in['rola'] : '';
		if ( ! $rola || $komu === $uid || ! get_userdata( $komu ) ) {
			return $zle( 'Tohto hráča nemožno pozvať.' );
		}
		if ( 'sprievodca' === $rola && ! mytn_spr_smie( empty( $in['pomaham'] ) ? $komu : $uid ) ) {
			return $zle( empty( $in['pomaham'] ) ? 'Tento hráč ešte nemá výcvik sprievodcu.' : 'Najprv si sprav krátky výcvik sprievodcu.' );
		}
		$mimo = ! mytn_vezie_kde( $komu, mytn_vezie_vsetci( $now ), $now ) && ! $wpdb->get_var( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $komu, $now - 40000 ) ); // phpcs:ignore WordPress.DB
		if ( mytn_spol( $komu, $now ) ) { // nižšie: mimo hry dostane pozvánku ako upozornenie
			return $zle( 'Tento hráč už s niekým jazdí.' );
		}
		if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_spravy WHERE od = %d AND komu = %d AND typ = 'spolpozvi' AND cas > %d", $uid, $komu, $now - 30000 ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Pozvánka už odišla, počkaj na odpoveď.' );
		}
		if ( $mimo ) {
			$ch = mytn_push_pozvi( $uid, $komu );
			if ( $ch ) {
				return $zle( $ch );
			}
		}
		mytn_spol_sprava( $uid, $komu, 'spolpozvi', $rola, empty( $in['pomaham'] ) ? 0 : 1, $now );
		if ( $mimo ) {
			mytn_push_pozvanka( $uid, $komu, (int) $wpdb->insert_id, $rola, ! empty( $in['pomaham'] ) );
		}
		return array( 'ok' => true );
	}
	if ( 'spolano' === $a || 'spolnie' === $a || 'spolpozvanka' === $a ) {
		$p = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_spravy WHERE id = %d AND komu = %d AND typ IN ( 'spolpozvi', %s, %s ) AND cas > %d", (int) ( $in['pozvanka'] ?? 0 ), $uid, 'spolpozvanka' === $a ? 'vezpozvi' : 'spolpozvi', 'spolpozvanka' === $a ? 'herpozvi' : 'spolpozvi', $now - 900000 ) ); // phpcs:ignore WordPress.DB
		if ( $p && 'spolpozvanka' === $a ) {
			return array( 'ok' => true, 'meno' => mytn_meno( (int) $p->od ), 'rola' => array( 'vezpozvi' => 'cestujuci', 'herpozvi' => 'herna' )[ $p->typ ] ?? $p->text, 'pomaham' => (int) $p->ciel );
		}
		if ( ! $p || 1 !== (int) $wpdb->delete( $wpdb->prefix . 'mytn_spravy', array( 'id' => (int) $p->id ), array( '%d' ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Pozvánka už neplatí.' );
		}
		$od = (int) $p->od;
		if ( 'spolnie' === $a ) {
			mytn_spol_sprava( $uid, $od, 'spolnie', '', -1, $now );
			return array( 'ok' => true );
		}
		if ( mytn_spol( $od, $now ) || mytn_spol( $uid, $now ) ) {
			return $zle( 'Jeden z vás už jazdí s niekým iným.' );
		}
		$d = array( 'vodic' => (int) $p->ciel ? $uid : $od, 'rola' => $p->text, 'od' => $now, 'cis' => (int) $p->id, 'st' => array(), 'voz' => 0 );
		mytn_spol_uloz( $od, array( 's' => $uid ) + $d );
		mytn_spol_uloz( $uid, array( 's' => $od ) + $d );
		mytn_spol_sprava( $uid, $od, 'spolano', '', -1, $now );
		return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
	}
	// výpravca dáva vodičovi odchod zo stanice, v ktorej jeho vlak naozaj stojí
	$d = mytn_spol( $uid, $now );
	if ( ! $d || $d['vodic'] === $uid || ! in_array( $d['rola'], array( 'vypravca', 'sprievodca' ), true ) ) {
		return $zle( 'Odchod dáva len výpravca alebo sprievodca vo dvojici.' );
	}
	$h = $wpdb->get_row( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $d['s'], $now - 40000 ) ); // phpcs:ignore WordPress.DB
	$h = $h ? json_decode( $h->data, true ) : null;
	$s = (int) ( $in['st'] ?? -1 );
	$v = mytn_spol_meta( $d['s'] );
	if ( ! $h || $s < 0 || (int) $h['stoji'] !== $s || abs( $h['v'] ) > 0.1 ) {
		return $zle( 'Vlak v tejto stanici nestojí.' );
	}
	if ( $v['st'] && end( $v['st'] ) === $s ) {
		return $zle( 'Odchod z tejto stanice už má.' );
	}
	$v['st'] = array_slice( array_merge( $v['st'], array( $s ) ), -60 );
	mytn_spol_uloz( $d['s'], $v );
	mytn_spol_sprava( $uid, $d['s'], 'spolodchod', '', $s, $now );
	return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
}

/** Nová misia vodiča: odchody sa počítajú od začiatku, pripravené vozne ostávajú. */
function mytn_spol_misia( $uid, $now, $id = '' ) {
	$d = mytn_spol( $uid, $now );
	if ( $d && $d['vodic'] === $uid && ( $d['st'] || in_array( $d['rola'], array( 'sprievodca', 'domino', 'pumpar', 'vozmajster', 'veterinar', 'strazca', 'strelec', 'usporiadatel', 'tunelar', 'taxikar' ), true ) ) ) {
		$d       = mytn_drez_nova( mytn_dvaja_nova( $d ), $id );
		unset( $d['kar'], $d['karc'], $d['kark'], $d['karn'], $d['karp'], $d['karx'], $d['let'], $d['lid'] );
		if ( 'taxikar' === $d['rola'] && defined( 'MYTN_LEJ_DVAJA' ) && MYTN_LEJ_DVAJA === $id ) {
			$d['lid'] = $now; // odkedy vlak čaká na taxík
		}
		$d['st'] = array();
		mytn_spol_uloz( $uid, $d );
	}
}

/** Vodič si vzal vozne, ktoré mu pripravil posunovač. */
function mytn_spol_vozne( $uid, $majitel, $n, $kedy, $now ) {
	$d = mytn_spol( $uid, $now );
	if ( $d && $d['vodic'] === $uid && 'posunovac' === $d['rola'] && $majitel === $d['s'] && $kedy >= $d['od'] ) {
		$d['voz'] += $n;
		mytn_spol_uloz( $uid, $d );
		mytn_spol_sprava( $uid, $d['s'], 'spolvozne', (string) $n, -1, $now );
	}
}

/** Podiel hotovej práce pomocníka 0 až 1; $zast = z koľkých staníc vlak odchádzal. */
function mytn_spol_podiel( $d, $zast ) {
	if ( 'sprievodca' === $d['rola'] ) {
		return mytn_dvaja_podiel( $d );
	}
	if ( isset( mytn_praca_roly()[ $d['rola'] ] ) ) {
		return mytn_karci_podiel( $d );
	}
	if ( 'pumpar' === $d['rola'] ) {
		return mytn_drez_podiel( $d );
	}
	if ( 'taxikar' === $d['rola'] ) {
		return (int) ( $d['let'] ?? 0 ) / 100;
	}
	return 'vypravca' === $d['rola'] ? min( 1, count( $d['st'] ) / max( 1, min( 60, $zast ) ) ) : min( 1, $d['voz'] / MYTN_SPOL_VOZ );
}

/** Po splnenej misii: príplatok vodičovi a odmena pomocníkovi. Vráti údaje na kartu alebo null. */
function mytn_spol_odmena( $uid, $eur, $xp, $zast, $now, $vl = '' ) {
	$d = mytn_spol( $uid, $now );
	if ( ! $d || $d['vodic'] !== $uid ) {
		return null;
	}
	$p = mytn_spol_podiel( $d, $zast );
	$o = array( 'meno' => mytn_meno( $d['s'] ), 'rola' => $d['rola'], 'podiel' => (int) round( $p * 100 ), 'eur' => (int) round( $eur * 0.2 * $p ), 'xp' => (int) round( $xp * 0.2 * $p ), 'jeho' => (int) round( $eur * 0.5 * $p ) );
	$pol = 0.5;
	if ( 'pumpar' === $d['rola'] ) { // misie s drezinou: celú odmenu dostane každý, vodič nemá príplatok
		$o   = array( 'eur' => 0, 'xp' => 0, 'jeho' => mytn_drez_jeho( $d ) ) + $o;
		$pol = $o['jeho'] ? 1 : 0;
	}
	if ( in_array( $d['rola'], array( 'vozmajster', 'strelec', 'usporiadatel', 'tunelar', 'taxikar' ), true ) || ( 'domino' === $d['rola'] && in_array( $vl, array_merge( MYTN_LAZNICKY, MYTN_ZACHRANA ), true ) ) ) { // záchranná elektráreň, lazníčky, opravárske, vojenské a futbalové misie a misie z Handlovej pre dvoch: vodič má celú odmenu za misiu a pomocník rovnakú
		$pol = 1;
		$o   = array( 'eur' => 0, 'xp' => 0, 'jeho' => (int) round( $eur * $p ) ) + $o;
	}
	$d        = mytn_drez_nova( mytn_dvaja_nova( $d ) );
	unset( $d['kar'], $d['karc'], $d['kark'], $d['karn'], $d['karp'], $d['karx'], $d['drj'], $d['let'], $d['lid'] );
	$d['st']  = array();
	$d['voz'] = 0;
	mytn_spol_uloz( $uid, $d );
	if ( $p > 0 && ! mytn_cheat( $d['s'] ) ) {
		mytn_pripis( $uid, $o['xp'], $o['eur'], 0, false, 'spolu', false );
		mytn_pripis( $d['s'], (int) round( $xp * $pol * $p ), $o['jeho'], 0, false, 'spolu', false );
		mytn_spol_sprava( $uid, $d['s'], 'spolodmena', $o['jeho'] . ' € a ' . (int) round( $xp * $pol * $p ) . ' XP', -1, $now );
	}
	return $o;
}
