<?php
/**
 * My Trains: zamknutý vlak. Hráč odstaví vlak na bočnej koľaji, zamkne ho a neskôr sa vráti presne tam, kde stál.
 * Vlak je v tabuľke mytn_vozne aj s rušňom (kód R + typ) a so značkou zam, takže ho vidia všetci; odviezť ho nemôže nikto iný ani posunovač.
 * Záznam sa nemaže ani po odomknutí: má čas von a vlak sa po páde hry alebo zavretí stránky dá vybrať znova na mieste, kde bol zamknutý. Zmaže ho len hráč (zamzrus) alebo nové zamknutie toho istého vlaku (bol).
 * Uložená jazda (jz) sa posiela len majiteľovi. Misia má dovtedy stav 'caka' a čas státia sa neráta ako meškanie.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ZAM_NAJ    = 10; // zamknutých vozidiel jedného hráča, ktoré nevlastní, vlaky a autá spolu; vlastné sa nerátajú
const MYTN_ZAM_MISIA  = 7; // dní čaká misia zamknutého vlaku, vlak ostáva natrvalo
const MYTN_ZAM_PRESUN = 8; // km, na ktoré posunovač odvezie vlak, ktorý pri zamykaní prekáža
const MYTN_ZAM_ZNOVA  = 600000; // ms po odomknutí, počas ktorých sa dá začať znova aj s misiou (hra sa nenačítala)

/** Riadky zamknutých vlakov aj s rozobratými údajmi v d; $uid = 0 všetkých hráčov. */
function mytn_zam_riadky( $uid = 0 ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_vozne';
	$R = (array) ( $uid ? $wpdb->get_results( $wpdb->prepare( "SELECT id, user_id, cas, data FROM $t WHERE user_id = %d AND data LIKE %s ORDER BY id DESC", $uid, '%"zam":1%' ) ) : $wpdb->get_results( $wpdb->prepare( "SELECT id, user_id, cas, data FROM $t WHERE data LIKE %s ORDER BY id DESC LIMIT 3000", '%"zam":1%' ) ) ); // phpcs:ignore WordPress.DB
	foreach ( $R as $r ) {
		$r->d = json_decode( $r->data, true );
	}
	return array_values( array_filter( $R, fn( $r ) => is_array( $r->d ) && ! empty( $r->d['zam'] ) ) );
}

/** Zamknutý vlak sa už po týždni nemaže. Funkcia ostáva len preto, že ju počas nahrávania ešte volá starší vozne.php. */
function mytn_zam_stary( $r, $now ) {}

/** Kúpený rušeň, ktorý je na čele zamknutého vlaku, alebo ''. */
function mytn_zam_kupeny( $uid, $voz ) {
	$k = strtolower( substr( (string) ( $voz[0] ?? '' ), 1 ) );
	return $k && function_exists( 'mytn_garaz_vozidlo' ) && mytn_garaz_vozidlo( $uid, $k ) ? $k : '';
}

/** Zamknuté vlaky hráča pre menu. vl = rušeň je jeho, von = naposledy v ňom išiel a nezamkol ho, pres = stanica, kam ho odviezol posunovač, bezk = čaká v najbližšej stanici, mzr = zrušená misia. */
function mytn_zamknute( $uid ) {
	$o   = array();
	$mam = array();
	foreach ( mytn_zam_riadky( $uid ) as $r ) {
		$d  = $r->d;
		$c  = $d['jz']['cp'] ?? null;
		$k  = mytn_zam_kupeny( $uid, $d['voz'] );
		$vl = $k && ! isset( $mam[ $k ] ) ? 1 : 0; // to isté vozidlo sa ako vlastné ráta raz
		$mam[ $k ] = 1;
		$o[] = array( 'id' => (int) $r->id, 'x' => $d['x'], 'y' => $d['y'], 'rus' => (string) ( $d['jz']['rus'] ?? '' ), 'voz' => count( $d['voz'] ) - 1, 'misia' => is_array( $c ) ? (string) ( $c['misia']['nazov'] ?? '' ) : '', 'vl' => $vl ) + ( is_array( $c ) ? array( 'do' => (int) $r->cas + MYTN_ZAM_MISIA * DAY_IN_SECONDS * 1000 ) : array() ) + array_filter( array_intersect_key( $d, array_flip( array( 'von', 'pres', 'bezk', 'mzr', 'nar' ) ) ) );
	}
	return $o;
}

/** Koľko zamknutých vozidiel, ktoré nevlastní, hráč má; $bez = vlak, ktorý sa práve zamyká znova. */
function mytn_zam_pocet( $uid, $bez = 0 ) {
	return count( array_filter( mytn_zamknute( $uid ), fn( $q ) => ! $q['vl'] && $q['id'] !== $bez ) ) + ( function_exists( 'mytn_autozam' ) ? count( mytn_autozam( $uid ) ) : 0 );
}

function mytn_zam_plno() {
	return 'Zamknutých vozidiel, ktoré nevlastníš, môžeš mať najviac ' . MYTN_ZAM_NAJ . ', vlaky a autá spolu. Najprv niektoré v ponuke Hrať, Zamknuté vozidlá, uvoľni.';
}

/** Uloží zmenený záznam, len ak ho medzitým nikto nezmenil. Uložená jazda ostáva posledná. */
function mytn_zam_uloz( $r, $d ) {
	global $wpdb;
	$jz = $d['jz'] ?? null;
	unset( $d['jz'] );
	$d['jz'] = $jz;
	delete_transient( 'mytn_zam_mapa' );
	return 1 === (int) $wpdb->update( $wpdb->prefix . 'mytn_vozne', array( 'data' => wp_json_encode( $d ) ), array( 'id' => (int) $r->id, 'data' => $r->data ), array( '%s' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
}

/** Do zamknutého vlaku niekto narazil: z trate zmizne ako vrak, majiteľ ho má v zozname ďalej a začne s ním v najbližšej stanici. */
function mytn_zam_naraz( $id, $r, $d ) {
	return mytn_zam_uloz( (object) array( 'id' => $id, 'data' => $r->data ), array( 'bezk' => 1, 'nar' => 1 ) + $d ) ? 1 : 0;
}

/** Hrany, na ktorých stoja odstavené vozne a zamknuté vlaky, okrem záznamu $bez. */
function mytn_zam_plne( $bez = 0 ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( "SELECT id, data FROM {$wpdb->prefix}mytn_vozne LIMIT 3000" ) as $r ) { // phpcs:ignore WordPress.DB
		$d = (int) $r->id === $bez ? null : json_decode( $r->data, true );
		foreach ( $d && empty( $d['veza'] ) ? $d['P'] ?? array() : array() as $p ) {
			$o[ $p[0] ] = 1;
		}
	}
	return $o;
}

/** Presunie vlak na najbližšiu voľnú bočnú koľaj do $km kilometrov, alebo null. Zmení polohu aj v uloženej jazde. */
function mytn_zam_presun( $d, $plne, $km ) {
	$k = mytn_bocna_pre( $d, $plne, $km );
	if ( ! $k ) {
		return null;
	}
	list( $q, $l ) = $k;
	$n = array( 'e' => $q[0], 's' => round( $q[3] / 2 + $q[2] * $l / 2, 2 ), 'd' => $q[2], 'x' => $q[4], 'y' => $q[5], 'P' => array( array( $q[0], $q[2] ) ) );
	unset( $d['bezk'], $d['jz']['geo'], $d['jz']['toc'] );
	$d['jz']['c'] = array();
	$d['jz']         = array_merge( $d['jz'], $n, array( 'ver' => $d['ver'], 'pres' => 1 ) );
	$d['jz']['odst'] = null;
	$d['pres']       = (string) ( mytn_stanice_siet()[ $q[1] ][0] ?? '' );
	return array_merge( $d, $n );
}

/** Zamknuté vlaky, ktoré vidno v krajine: najviac 60 do 40 km od miesta; bez miesta prvých 200. Zoznam sa skladá po zmene, inak raz za 5 minút. */
function mytn_zam_mapa( $now, $x = null, $y = null ) {
	$L = get_transient( 'mytn_zam_mapa' );
	if ( ! is_array( $L ) ) {
		$L = mytn_zam_upratuj( $now );
		set_transient( 'mytn_zam_mapa', $L, 300 );
	}
	if ( null === $x ) {
		return array_slice( $L, 0, 200 );
	}
	$o = array();
	foreach ( $L as $q ) {
		$m = mytn_vzd( $q['x'], $q['y'], $x, $y );
		if ( $m < 40 ) {
			$o[] = array( $m, $q );
		}
	}
	usort( $o, fn( $a, $b ) => $a[0] <=> $b[0] );
	return array_column( array_slice( $o, 0, 60 ), 1 );
}

/** Zruší misie, ktoré čakali dlhšie než týždeň, a vlak, ktorý prekáža (po novej verzii hry jazdia po jeho koľaji iné vlaky), odvezie na voľnú koľaj. Vlak sa nikdy nemaže. Vráti zoznam pre krajinu. */
function mytn_zam_upratuj( $now ) {
	global $wpdb;
	$o    = array();
	$plne = null;
	$siet = MYTN_DIR . 'assets/siet/index.json';
	$ver  = '?ver=' . ( is_file( $siet ) ? filemtime( $siet ) : 0 );
	foreach ( mytn_zam_riadky() as $r ) {
		$d = $r->d;
		$z = 0;
		if ( ! empty( $d['mis'] ) && (int) $r->cas <= $now - MYTN_ZAM_MISIA * DAY_IN_SECONDS * 1000 ) {
			$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'id' => (int) $d['mis'], 'stav' => 'caka' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
			$d['mzr']      = mb_substr( (string) ( $d['jz']['cp']['misia']['nazov'] ?? '' ), 0, 80 );
			$d['mis']      = 0;
			$d['jz']['cp'] = null;
			$z             = 1;
		}
		if ( empty( $d['von'] ) && empty( $d['bezk'] ) && ( $d['ver'] ?? '' ) === $ver && mytn_odt_blokuje( $d['P'] ) ) {
			$plne = $plne ?? mytn_zam_plne();
			$n    = mytn_zam_presun( $d, $plne, 60 );
			$d    = $n ?? array( 'bezk' => 1 ) + $d;
			$z    = 1;
			$n && $plne[ $n['e'] ] = 1;
		}
		if ( $z && ! mytn_zam_uloz( $r, $d ) ) {
			continue;
		}
		if ( empty( $d['von'] ) && empty( $d['bezk'] ) ) {
			unset( $d['jz'], $d['mis'], $d['pres'], $d['mzr'] );
			$o[] = array( 'id' => (int) $r->id, 'uid' => (int) $r->user_id, 'meno' => mytn_meno( (int) $r->user_id ) ) + $d;
		}
	}
	return $o;
}

/** Akcie zamkni, odomkni a zamzrus. */
function mytn_zam_rest( $uid, $in, $now ) {
	global $wpdb;
	$t   = $wpdb->prefix . 'mytn_vozne';
	$tm  = $wpdb->prefix . 'mytn_misie';
	$zle = function ( $s ) {
		return new WP_Error( 'zamok', $s, array( 'status' => 409 ) );
	};
	if ( 'zamkni' === $in['akcia'] ) {
		$p  = mytn_poloha_clean( $in['d'] ?? null );
		$jz = is_array( $in['jazda'] ?? null ) ? $in['jazda'] : null;
		if ( ! $p || ! $p['voz'] || count( $p['voz'] ) !== count( (array) ( $in['d']['voz'] ?? array() ) ) || ! $p['P'] || ! $jz || strlen( (string) wp_json_encode( $jz ) ) > 120000 ) {
			return $zle( 'Vlak sa nepodarilo prečítať, skús to znova.' );
		}
		$h = $wpdb->get_row( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND rezim = 'online' AND cas > %d", $uid, $now - 40000 ) ); // phpcs:ignore WordPress.DB
		$h = $h ? json_decode( $h->data, true ) : null;
		if ( ! $h || ! mytn_vozne_pri( $uid, $p['x'], $p['y'], $now ) ) {
			return $zle( 'Server práve nevidí tvoj vlak na trati. Počkaj pár sekúnd a skús to znova.' );
		}
		if ( abs( $h['v'] ) > 0.3 ) {
			return $zle( 'Vlak musí stáť. Zastav a skús to o chvíľu.' );
		}
		if ( mytn_cheat( $uid ) ) {
			return $zle( 'So zapnutým cheatom sa vlak zamknúť nedá.' );
		}
		$bol = $wpdb->get_row( $wpdb->prepare( "SELECT id, data FROM $t WHERE id = %d AND user_id = %d", (int) ( $in['bol'] ?? 0 ), $uid ) ); // phpcs:ignore WordPress.DB
		$bol = $bol && ! empty( json_decode( $bol->data, true )['von'] ) ? (int) $bol->id : 0; // ten istý vlak sa zamyká na novom mieste
		$kup = mytn_zam_kupeny( $uid, $p['voz'] );
		foreach ( $kup ? mytn_zam_riadky( $uid ) : array() as $q ) {
			$kup = (int) $q->id !== $bol && mytn_zam_kupeny( $uid, $q->d['voz'] ) === $kup ? '' : $kup;
		}
		if ( ! $kup && mytn_zam_pocet( $uid, $bol ) >= MYTN_ZAM_NAJ ) {
			return $zle( mytn_zam_plno() );
		}
		$m = $wpdb->get_row( $wpdb->prepare( "SELECT id, gvd, druh FROM $tm WHERE user_id = %d AND stav = 'ide' ORDER BY id DESC LIMIT 1", $uid ) ); // phpcs:ignore WordPress.DB
		$c = is_array( $jz['cp'] ?? null ) ? $jz['cp'] : null;
		if ( ! $c ) {
			$m = null;
		} elseif ( ! $m || (int) ( $c['misia']['id'] ?? 0 ) !== (int) $m->id ) {
			$jz['cp'] = null; // misia už nebeží
			$m        = null;
		} elseif ( $m->gvd || in_array( $m->druh, array( 'posun', 'preteky' ), true ) ) {
			return $zle( $m->gvd ? 'Vlak podľa cestovného poriadku čakať nemôže. Dovez ho do cieľa alebo ho odovzdaj.' : 'Túto jazdu najprv dokonči.' );
		}
		$d = array_intersect_key( $p, array_flip( array( 'e', 's', 'd', 'x', 'y', 'P', 'voz', 'nl' ) ) ) + array( 'ver' => mb_substr( preg_replace( '/[^0-9a-z?=.]/', '', (string) ( $in['ver'] ?? '' ) ), 0, 40 ), 'zam' => 1, 'mis' => $m ? (int) $m->id : 0, 'jz' => $jz );
		if ( mytn_odt_blokuje( $p['P'] ) ) {
			$n = $m ? null : mytn_zam_presun( $d, mytn_zam_plne( $bol ), MYTN_ZAM_PRESUN );
			if ( ! $n ) {
				return $zle( $m ? 'Vlak stojí na koľaji, po ktorej jazdia iné vlaky. Počas misie ho odstav celý na bočnú koľaj sám.' : 'Vlak stojí na koľaji, po ktorej jazdia iné vlaky, a do ' . MYTN_ZAM_PRESUN . ' km nie je voľná bočná koľaj. Prejdi s ním bližšie k stanici.' );
			}
			$d = $n;
		}
		if ( ! $wpdb->insert( $t, array( 'user_id' => $uid, 'cas' => $now, 'data' => wp_json_encode( $d ) ), array( '%d', '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Vlak sa nepodarilo uložiť, skús to znova.' );
		}
		if ( $m ) {
			$wpdb->update( $tm, array( 'stav' => 'caka' ), array( 'id' => (int) $m->id, 'stav' => 'ide' ), array( '%s' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		}
		$bol && $wpdb->delete( $t, array( 'id' => $bol ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		delete_transient( 'mytn_zam_mapa' );
		$wpdb->delete( $wpdb->prefix . 'mytn_hraci', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		return array( 'ok' => true, 'zamknute' => mytn_zamknute( $uid ) ) + ( isset( $d['pres'] ) ? array( 'pres' => $d['pres'] ) : array() );
	}
	$r = $wpdb->get_row( $wpdb->prepare( "SELECT id, cas, data FROM $t WHERE id = %d AND user_id = %d", (int) ( $in['vlak'] ?? 0 ), $uid ) ); // phpcs:ignore WordPress.DB
	$d = $r ? json_decode( $r->data, true ) : null;
	if ( ! $d || empty( $d['zam'] ) ) {
		return $zle( 'Tento vlak tam už nestojí.' );
	}
	$mis = (int) ( $d['mis'] ?? 0 );
	if ( 'zamzrus' === $in['akcia'] ) {
		if ( 1 !== $wpdb->delete( $t, array( 'id' => (int) $r->id ), array( '%d' ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Tento vlak tam už nestojí.' );
		}
		delete_transient( 'mytn_zam_mapa' );
		if ( $mis ) {
			$wpdb->update( $tm, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'id' => $mis, 'stav' => 'caka' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		}
		return array( 'ok' => true, 'zamknute' => mytn_zamknute( $uid ) );
	}
	$von  = (int) ( $d['von'] ?? 0 );
	$stav = $mis ? (string) $wpdb->get_var( $wpdb->prepare( "SELECT stav FROM $tm WHERE id = %d AND user_id = %d", $mis, $uid ) ) : ''; // phpcs:ignore WordPress.DB
	if ( $mis && 'caka' !== $stav && ! ( 'ide' === $stav && $von && $now - $von < MYTN_ZAM_ZNOVA ) ) { // misia sa medzitým skončila alebo pokračovala inde
		$mis           = 0;
		$d['mis']      = 0;
		$d['jz']['cp'] = null;
	}
	$jz       = $d['jz'];
	$stan     = ! empty( $d['bezk'] );
	$d['von'] = $now;
	unset( $d['pres'], $d['mzr'], $d['nar'] );
	if ( ! mytn_zam_uloz( $r, $d ) ) {
		return $zle( 'Vlak sa nepodarilo odomknúť, skús to znova.' );
	}
	$wpdb->query( $wpdb->prepare( "UPDATE $tm SET stav = 'zrusena', koniec = %d WHERE user_id = %d AND stav = 'ide' AND id <> %d", $now, $uid, $mis ) ); // phpcs:ignore WordPress.DB
	if ( $mis ) {
		$od = 'ide' === $stav ? $von : (int) $r->cas; // pri druhom pokuse sa posúva len o čas od prvého
		$x  = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM $tm WHERE id = %d", $mis ) ), true ); // phpcs:ignore WordPress.DB
		if ( is_array( $x ) && ! empty( $x['noc'] ) ) { // státie zamknutého vlaku sa do nočnej jazdy neráta
			$x['stal'][] = array( $od, $now );
			$wpdb->update( $tm, array( 'data' => wp_json_encode( $x ) ), array( 'id' => $mis ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		}
		$wpdb->query( $wpdb->prepare( "UPDATE $tm SET stav = 'ide', plan = plan + %d WHERE id = %d", $now - $od + ( 'ide' === $stav ? 0 : 60000 ), $mis ) ); // phpcs:ignore WordPress.DB
	}
	return array( 'ok' => true, 'jazda' => $jz, 'stal' => $now - (int) $r->cas, 'stanica' => $stan ? 1 : 0, 'zamknute' => mytn_zamknute( $uid ) );
}
