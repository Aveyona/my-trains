<?php
/**
 * My Trains: havárie. Hráč nahlási zrážku, trať sa uzavrie, kým ju servisné vlaky neodpracú (najviac na hodinu), a vinu určí vyšetrovateľ:
 * najprv pravidlá z okolností nehody, potom záver napíše Gemini (My Hermes). Bez neho platia pravidlá.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_HAV_TRVA = 3600000; // ms, potom trať odprace čata správcu
const MYTN_HAV_STARE = 7200000; // ms, ako dlho po otvorení trate ešte hra pozná nehodu, aby čakajúce vlaky neskočili dopredu
const MYTN_HAV_EXTRA = array( 1500, 200 ); // € a XP navyše za otvorenie trate, najviac trikrát za hodinu
const MYTN_HAV_PRACE = array( 34, 52, 43 ); // najmenej sekúnd na hasenie, odťah a opravu koľaje, dĺžky v hre sú v src/havarie.js

function mytn_havarie_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_havarie (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  cas bigint(20) unsigned NOT NULL,
  a bigint(20) unsigned NOT NULL DEFAULT 0,
  b bigint(20) unsigned NOT NULL DEFAULT 0,
  stav varchar(10) NOT NULL DEFAULT 'nova',
  data longtext NOT NULL,
  PRIMARY KEY  (id),
  KEY cas (cas)
) {$wpdb->get_charset_collate()};" );
}

/** Okolnosti jedného účastníka z hlásenia hráča, len čísla a áno/nie. */
function mytn_hav_ucast( $u ) {
	$u = is_array( $u ) ? $u : array();
	$n = function ( $k, $hi ) use ( $u ) {
		return isset( $u[ $k ] ) && is_numeric( $u[ $k ] ) ? round( max( 0, min( $hi, (float) $u[ $k ] ) ), 1 ) : 0;
	};
	$o = array( 'cislo' => mytn_text_von( $u['cislo'] ?? 'vlak', 24 ), 'v' => $n( 'v', 70 ), 'vystraha' => (int) $n( 'vystraha', 600 ), 'nadrych' => (int) $n( 'nadrych', 200 ) );
	foreach ( array( 'naraza', 'cervena', 'bezpov', 'brzdil', 'cuval', 'stalPred', 'vrak' ) as $k ) {
		$o[ $k ] = ! empty( $u[ $k ] );
	}
	return $o;
}

/** Previnenia: array( body, dôvody ), rovnaké pravidlá ako v src/havarie.js. */
function mytn_hav_previnenia( $u, $ai, $typ, $druhy ) {
	$b = 0;
	$d = array();
	$p = function ( $n, $t ) use ( &$b, &$d ) {
		$b  += $n;
		$d[] = $t;
	};
	if ( $ai ) {
		if ( 'zozadu' === $typ && $u['naraza'] ) {
			$p( 2, 'automatika včas nezastavila' );
		}
		return array( $b, $d );
	}
	if ( $u['cervena'] ) {
		$p( 3, 'prešiel návestidlo Stoj' );
	}
	if ( $u['bezpov'] ) {
		$p( 3, 'odišiel zo stanice bez povolenia' );
	}
	if ( $u['naraza'] && 'zozadu' === $typ && ! $druhy['cuval'] ) {
		$p( $u['vystraha'] >= 12 || $u['stalPred'] ? 3 : 1, 'zákruta' === ( $druhy['cislo'] ?? '' ) ? 'išiel v zákrute rýchlejšie, než bolo bezpečné' : ( 'zarážadlo' === ( $druhy['cislo'] ?? '' ) ? 'nezastavil pred zarážadlom' : ( 'odstavené vozne' === ( $druhy['cislo'] ?? '' ) ? 'narazil do odstavených vozňov' : 'narazil do vlaku pred sebou' ) ) );
	}
	if ( $u['vystraha'] >= 12 && ! $u['brzdil'] && $u['v'] > 1 ) {
		$p( 2, 'napriek výstrahe nebrzdil' );
	}
	if ( $u['nadrych'] > 5 ) {
		$p( 1, 'išiel o ' . $u['nadrych'] . ' km/h rýchlejšie, než bolo povolené' );
	}
	if ( $u['cuval'] ) {
		$p( 3, 'cúval proti vlaku' );
	}
	if ( 'oproti' === $typ && $u['v'] > 1 && $u['vystraha'] >= 20 && ! $u['brzdil'] ) {
		$p( 1, 'nezastavil pred protiidúcim vlakom' );
	}
	return array( $b, $d );
}

/** Najviac $n použití za hodinu na hráča; chráni trať pred zaplavením vymyslenými hláseniami. */
function mytn_hav_casto( $co, $uid, $n ) {
	$k = 'mytn_' . $co . '_' . (int) $uid . '_' . gmdate( 'ymdH' );
	$p = (int) get_transient( $k );
	if ( $p >= $n ) {
		return true;
	}
	set_transient( $k, $p + 1, HOUR_IN_SECONDS );
	return false;
}

/** Ako vlak po náraze leží: ktorým koncom narazil, na ktorú stranu vybočil a ako silno ho náraz zasiahol. */
function mytn_hav_stav( $s ) {
	$s = is_array( $s ) ? $s : array();
	$o = array( 'zad' => ! empty( $s['zad'] ), 'strana' => (int) ( $s['strana'] ?? 1 ) < 0 ? -1 : 1 );
	return isset( $s['s'] ) && is_numeric( $s['s'] ) ? $o + array( 's' => round( max( 0.3, min( 1, (float) $s['s'] ) ), 2 ) ) : $o;
}

/** Hlásenie havárie od hráča. $svedok = zrážku videl server sám (rozhodca), inak tvrdenia o druhom hráčovi platia, až keď ich potvrdí server alebo on sám. */
function mytn_hav_nahlas( $uid, $in, $now, $svedok = false ) {
	global $wpdb;
	// jeden zámok na dvojicu hráčov: keď nehodu nahlásia obaja naraz, druhý počká a pridá sa k prvému záznamu
	$iny = $in['z']['iny'] ?? null;
	$iny = 'hrac' === ( $iny['typ'] ?? '' ) ? (int) ( $iny['id'] ?? 0 ) : 0;
	$zam = 'mytn_hav_' . min( (int) $uid, $iny ) . '_' . max( (int) $uid, $iny );
	if ( '0' === (string) $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, 5)', $zam ) ) ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'havaria', 'Skús to znova.', array( 'status' => 409 ) ); // hra hlásenie zopakuje sama
	}
	$r = mytn_hav_nahlas_zapis( $uid, $in, $now, $svedok );
	$wpdb->get_var( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $zam ) ); // phpcs:ignore WordPress.DB
	return $r;
}

function mytn_hav_nahlas_zapis( $uid, $in, $now, $svedok ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_havarie';
	$z = is_array( $in['z'] ?? null ) ? $in['z'] : array();
	$x = round( max( 16, min( 23, (float) ( $z['x'] ?? 0 ) ) ), 5 );
	$y = round( max( 47, min( 50, (float) ( $z['y'] ?? 0 ) ) ), 5 );
	$m = $wpdb->get_row( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND rezim = 'online' AND cas > %d", $uid, $now - 60000 ) ); // phpcs:ignore WordPress.DB
	$m = $m ? json_decode( $m->data, true ) : null;
	if ( ! $m || mytn_vzd( $m['x'], $m['y'], $x, $y ) > 4 ) {
		return new WP_Error( 'havaria', 'Server tvoj vlak na mieste nehody nevidel.', array( 'status' => 409 ) );
	}
	$r = (int) $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $t WHERE a = %d AND cas > %d AND stav = 'nova' ORDER BY id DESC LIMIT 1", $uid, $now - 45000 ) ); // phpcs:ignore WordPress.DB
	if ( $r ) {
		return array( 'id' => $r ); // to isté hlásenie prišlo znova
	}
	if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $t WHERE ( a = %d OR b = %d ) AND cas > %d AND stav <> 'nova' LIMIT 1", $uid, $uid, $now - 45000 ) ) ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'havaria', 'Haváriu si práve nahlásil.', array( 'status' => 429 ) );
	}
	if ( ! $svedok && mytn_hav_casto( 'havn', $uid, 15 ) ) {
		return new WP_Error( 'havaria', 'Nahlásil si priveľa nehôd, skús to neskôr.', array( 'status' => 429 ) );
	}
	$iny  = is_array( $z['iny'] ?? null ) ? $z['iny'] : array();
	$druh = 'hrac' === ( $iny['typ'] ?? '' ) ? (int) ( $iny['id'] ?? 0 ) : 0;
	$ja   = mytn_hav_ucast( $z['ja'] ?? null ) + array( 'id' => $uid );
	$ja        = mytn_rozhodca_ucast( $uid, $ja, $now );
	$ja['poz'] = mytn_poloha_clean( $z['poz'] ?? null );
	$gvd  = (int) ( $in['gvd'] ?? 0 );
	if ( $gvd && (int) ( $m['gvd'] ?? 0 ) !== $gvd && ! $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND gvd = %d AND stav = 'ide' LIMIT 1", $uid, $gvd ) ) ) { // phpcs:ignore WordPress.DB
		$gvd = 0; // zrušiť sa dá len vlak, ktorý hráč naozaj vedie
	}
	$st   = array();
	foreach ( array( 'h' . $uid => mytn_hav_stav( $z ) ) as $k => $v ) {
		$st[ $k ] = $v;
	}
	// misia hráča končí haváriou
	$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'havaria', 'koniec' => $now ), array( 'user_id' => $uid, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB

	if ( $druh ) { // druhý hráč už tú istú zrážku nahlásil
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE a = %d AND b = %d AND cas > %d AND stav = 'nova' ORDER BY id DESC LIMIT 1", $druh, $uid, $now - 60000 ) ); // phpcs:ignore WordPress.DB
		if ( $r && $svedok ) {
			return array( 'id' => (int) $r->id ); // hráč bol rýchlejší než rozhodca, vlastné hlásenie druhého ešte príde
		}
		if ( $r ) {
			$d            = json_decode( $r->data, true );
			$d['hraci'][1] = $ja + array( 'hlasil' => true );
			$d['stav']    += $st;
			if ( $gvd ) {
				$d['zrusene'][] = $gvd;
			}
			$wpdb->update( $t, array( 'data' => wp_json_encode( $d, JSON_UNESCAPED_UNICODE ) ), array( 'id' => $r->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
			return array( 'id' => (int) $r->id );
		}
		// tá istá zrážka sa už vyšetruje: druhá nehoda s tými istými vlakmi nevznikne
		$r = (int) $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $t WHERE ( ( a = %d AND b = %d ) OR ( a = %d AND b = %d ) ) AND cas > %d ORDER BY id DESC LIMIT 1", $druh, $uid, $uid, $druh, $now - 60000 ) ); // phpcs:ignore WordPress.DB
		if ( $r ) {
			return array( 'id' => $r );
		}
		$h = $wpdb->get_row( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND rezim = 'online' AND cas > %d", $druh, $now - 30000 ) ); // phpcs:ignore WordPress.DB
		$p = $h ? json_decode( $h->data, true ) : null;
		unset( $p['cb'], $p['sk'], $p['sod'] );
		$j = mytn_poloha_clean( $z['poz'] ?? null );
		if ( ! $p || ! $j || mytn_vzd( $p['x'], $p['y'], $j['x'], $j['y'] ) > 1.5 || mytn_vzd( $p['x'], $p['y'], $m['x'], $m['y'] ) > 4 ) {
			return new WP_Error( 'havaria', 'Druhý vlak pri tebe nie je.', array( 'status' => 409 ) );
		}
	}
	$aig = $druh ? 0 : (int) ( $iny['gvd'] ?? 0 );
	$aig = $aig && mytn_gvd_pri( $aig, $x, $y, $now ) ? $aig : 0;
	$d   = array(
		'typ'     => 'oproti' === ( $z['typ'] ?? '' ) ? 'oproti' : 'zozadu',
		'sila'    => round( max( 0.1, min( 1, (float) ( $z['sila'] ?? 0.5 ) ) ), 2 ),
		'x'       => $x,
		'y'       => $y,
		'stanica' => max( -1, min( 5000, (int) ( $z['stanica'] ?? -1 ) ) ),
		'useky'   => array_slice( array_values( array_filter( array_map( 'intval', is_array( $z['useky'] ?? null ) ? $z['useky'] : array() ), function ( $v ) {
			return $v >= 0 && $v < 99999;
		} ) ), 0, 24 ),
		'vlaky'   => $aig ? array( $aig ) : array(),
		'tp'      => $aig ? array( $aig => (int) min( $now, max( $now - 1200000, (int) ( $z['tp'] ?? $now ) ) ) ) : array(),
		'zrusene' => $gvd ? array( $gvd ) : array(),
		'stav'    => $st,
		'hraci'   => array( $ja + array( 'hlasil' => true ) ),
	);
	$ini = mytn_hav_ucast( $iny );
	if ( 'vozne' === ( $iny['typ'] ?? '' ) ) {
		$od = mytn_hav_odst( $z['odst'] ?? null, $uid, $d['x'], $d['y'] );
		if ( $od ) {
			$d['odst'] = $od[0];
		}
	}
	if ( $druh ) {
		if ( ! $svedok ) { // obvinenia druhého hráča: len to, čo videl server
			$sd  = mytn_skrinka_sucet( $druh, $now );
			$ini = array( 'cervena' => $sd && $sd['stoj'], 'nadrych' => $sd ? (int) $sd['nad'] : 0, 'bezpov' => (bool) ( (int) ( $p['por'] ?? 0 ) & 4 ), 'vystraha' => 0, 'cuval' => false ) + $ini;
		}
		$ini = mytn_rozhodca_ucast( $druh, $ini, $now );
		if ( 'zozadu' === $d['typ'] && isset( $ini['server'], $ja['server'] ) ) { // kto do koho narazil, rozhodne rýchlosť na serveri
			$sa = mytn_skrinka_sucet( $uid, $now, 15 );
			$sb = mytn_skrinka_sucet( $druh, $now, 15 );
			if ( $sa && $sb && $sa['stal'] !== $sb['stal'] ) {
				$d['hraci'][0]['naraza'] = ! $sa['stal'];
				$ini['naraza']           = ! $sb['stal'];
			}
		}
		$d['hraci'][1] = $ini + array( 'id' => $druh, 'poz' => $p, 'hlasil' => false );
		$d['hraci'][1]['svedok'] = $svedok;
		if ( $svedok ) {
			mytn_hav_druhy( $d, $druh, $p, $now );
		}
	} else {
		$d['ai'] = $ini;
		if ( $aig && is_array( $z['stav'][ $aig ] ?? null ) ) {
			$d['stav'][ $aig ] = mytn_hav_stav( $z['stav'][ $aig ] );
		}
	}
	$wpdb->insert( $t, array( 'cas' => $now, 'a' => $uid, 'b' => $druh, 'data' => wp_json_encode( $d, JSON_UNESCAPED_UNICODE ) ), array( '%d', '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	return $wpdb->insert_id ? array( 'id' => (int) $wpdb->insert_id ) : new WP_Error( 'havaria', 'Haváriu sa nepodarilo zapísať.', array( 'status' => 500 ) );
}

/** Zrážka platí aj pre druhého hráča: jeho vlak z grafikonu nejde ďalej a misia sa mu končí. */
function mytn_hav_druhy( &$d, $druh, $p, $now ) {
	global $wpdb;
	if ( ! empty( $p['gvd'] ) ) {
		$d['zrusene'][] = (int) $p['gvd'];
	}
	$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'havaria', 'koniec' => $now ), array( 'user_id' => $druh, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
}

/** Odstavené vozne, do ktorých niekto narazil: zmiznú zo zoznamu a ostanú ako vrak pri nehode. Vráti array( záznam, majiteľ ) alebo null. */
function mytn_hav_odst( $o, $uid, $x, $y ) {
	global $wpdb;
	if ( ! is_array( $o ) ) {
		return null;
	}
	$id  = (int) ( $o['id'] ?? 0 );
	$maj = $uid;
	if ( $id ) {
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT user_id, data FROM {$wpdb->prefix}mytn_vozne WHERE id = %d", $id ) ); // phpcs:ignore WordPress.DB
		$p = $r ? json_decode( $r->data, true ) : null;
		if ( ! $p || mytn_vzd( $p['x'], $p['y'], $x, $y ) > 1.5 || 1 !== (int) ( empty( $p['zam'] ) ? $wpdb->delete( $wpdb->prefix . 'mytn_vozne', array( 'id' => $id ), array( '%d' ) ) : ( empty( $p['von'] ) && empty( $p['bezk'] ) && mytn_zam_naraz( $id, $r, $p ) ) ) ) { // phpcs:ignore WordPress.DB
			return null; // tú istú nehodu už nahlásil iný hráč
		}
		$maj = (int) $r->user_id;
	} else {
		$p = mytn_poloha_clean( $o['poz'] ?? null );
		if ( ! $p || ! $p['voz'] || ! $p['P'] || mytn_vzd( $p['x'], $p['y'], $x, $y ) > 1.5 ) {
			return null;
		}
	}
	return array( array( 'kod' => $id ? 'v' . $id : mb_substr( preg_replace( '/[^a-z0-9-]/', '', (string) ( $o['kod'] ?? '' ) ), 0, 30 ), 'poz' => array_intersect_key( $p, array_flip( array( 'e', 's', 'd', 'x', 'y', 'P', 'voz', 'nl' ) ) ), ) + mytn_hav_stav( $o ), $maj );
}

/** Nehoda automatického vlaku: narazil do odstavených vozňov, do iného automatického vlaku alebo do vraku. Hlási ju hráč, ktorý je pri nej. */
function mytn_hav_ai( $uid, $z, $now ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_havarie';
	$x = round( max( 16, min( 23, (float) ( $z['x'] ?? 0 ) ) ), 5 );
	$y = round( max( 47, min( 50, (float) ( $z['y'] ?? 0 ) ) ), 5 );
	$h = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$p = $h ? json_decode( $h->data, true ) : null;
	if ( ! $p || $now - (int) $h->cas > 40000 || mytn_vzd( $p['x'], $p['y'], $x, $y ) > 6 ) {
		return new WP_Error( 'havaria', 'Nie si pri mieste nehody.', array( 'status' => 409 ) );
	}
	$vl = array();
	$tp = array();
	$st = array();
	foreach ( is_array( $z['vlaky'] ?? null ) ? array_slice( $z['vlaky'], 0, 2 ) : array() as $id ) {
		$id = (int) $id;
		$g  = mytn_gvd( $id );
		if ( ! $g || in_array( $id, $vl, true ) || ! mytn_gvd_pri( $id, $x, $y, $now ) ) {
			continue;
		}
		$vl[]      = $id;
		$tp[ $id ] = (int) min( $now, max( $now - 1200000, (int) ( $z['tp'][ $id ] ?? $now ) ) );
		$st[ $id ] = mytn_hav_stav( $z['stav'][ $id ] ?? null );
	}
	if ( ! $vl ) {
		return new WP_Error( 'havaria', 'Taký vlak dnes nejazdí.', array( 'status' => 400 ) );
	}
	$blizko = 0;
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE cas > %d", $now - MYTN_HAV_TRVA ) ) as $r ) { // phpcs:ignore WordPress.DB
		$e = json_decode( $r->data, true );
		if ( ! $e || mytn_hav_koniec( $r, $e ) <= $now ) {
			continue;
		}
		if ( array_intersect( $vl, $e['vlaky'] ?? array() ) ) {
			return array( 'id' => (int) $r->id ); // ten istý vlak už havaroval, nehodu videlo viac hráčov
		}
		$blizko += mytn_vzd( $e['x'], $e['y'], $x, $y ) <= 0.8 ? 1 : 0;
	}
	if ( $blizko >= 4 || $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE gvd IN (" . implode( ',', $vl ) . ") AND stav = 'ide' AND %d LIMIT 1", 1 ) ) ) { // phpcs:ignore WordPress.DB -- samé celé čísla
		return new WP_Error( 'havaria', 'Tento vlak vedie hráč alebo je na mieste priveľa vrakov.', array( 'status' => 409 ) );
	}
	if ( mytn_hav_casto( 'hava', $uid, 8 ) ) {
		return new WP_Error( 'havaria', 'Nahlásil si priveľa nehôd, skús to neskôr.', array( 'status' => 429 ) );
	}
	$od = mytn_hav_odst( $z['odst'] ?? null, $uid, $x, $y );
	$tx = mb_substr( sanitize_text_field( is_string( $z['text'] ?? null ) ? $z['text'] : '' ), 0, 200 );
	if ( ! preg_match( '~^Vlak [\p{L}\d ./-]{1,30} narazil [\p{L}\d ,./-]{1,120}, rýchlosť nárazu \d{1,3} km/h\.$~u', $tx ) || ! mytn_text_slusny( $tx ) ) {
		$tx = 'Automatický vlak havaroval.'; // vetu vidia všetci hráči, vlastný text do nej nepatrí
	}
	$d  = array(
		'typ'     => 'oproti' === ( $z['typ'] ?? '' ) ? 'oproti' : 'zozadu',
		'sila'    => round( max( 0.1, min( 1, (float) ( $z['sila'] ?? 0.5 ) ) ), 2 ),
		'x'       => $x,
		'y'       => $y,
		'stanica' => max( -1, min( 5000, (int) ( $z['stanica'] ?? -1 ) ) ),
		'useky'   => array_slice( array_values( array_filter( array_map( 'intval', is_array( $z['useky'] ?? null ) ? $z['useky'] : array() ), function ( $v ) {
			return $v >= 0 && $v < 99999;
		} ) ), 0, 24 ),
		'vlaky'   => $vl,
		'tp'      => $tp,
		'zrusene' => array(),
		'stav'    => $st,
		'hraci'   => array(),
		'ai'      => array( 'cislo' => count( $vl ) > 1 ? 'dva automatické vlaky' : ( $od ? 'automatický vlak a odstavené vozne' : 'automatický vlak' ) ),
		'verdikt' => $tx,
		'podpis'  => 'Vyšetrovacia komisia My Trains',
	);
	if ( $od ) {
		$d['odst']    = $od[0];
		$d['vinnici'] = array( $od[1] ); // kto vozne nechal na trati, za odpratanie nehody odmenu nedostane
	}
	$wpdb->insert( $t, array( 'cas' => $now, 'a' => 0, 'b' => 0, 'stav' => 'hotova', 'data' => wp_json_encode( $d, JSON_UNESCAPED_UNICODE ) ), array( '%d', '%d', '%d', '%s', '%s' ) ); // phpcs:ignore WordPress.DB
	return $wpdb->insert_id ? array( 'id' => (int) $wpdb->insert_id ) : new WP_Error( 'havaria', 'Nehodu sa nepodarilo zapísať.', array( 'status' => 500 ) );
}

/** Údaje havárie pre hru. */
function mytn_hav_ven( $r ) {
	$d = json_decode( $r->data, true );
	unset( $d['zac'], $d['pt'], $d['vinnici'] );
	return array( 'id' => (int) $r->id, 'cas' => (int) $r->cas, 'koniec' => mytn_hav_koniec( $r, $d ), 'prace' => (int) ( $d['prace'] ?? 0 ), 'tp' => (object) ( $d['tp'] ?? array() ), 'stav' => (object) ( $d['stav'] ?? array() ) ) + $d;
}

/** Kedy sa trať otvorila alebo otvorí. */
function mytn_hav_koniec( $r, $d ) {
	return min( (int) $r->cas + MYTN_HAV_TRVA, (int) ( $d['koniec'] ?? PHP_INT_MAX ) );
}

/** Havárie na trati a skrátene aj nedávno odpratané. */
function mytn_havarie_teraz( $now ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_havarie WHERE cas > %d ORDER BY id DESC LIMIT 30", $now - MYTN_HAV_TRVA - MYTN_HAV_STARE ) ) as $r ) { // phpcs:ignore WordPress.DB
		$h = mytn_hav_ven( $r );
		if ( $h['koniec'] < $now - MYTN_HAV_STARE ) {
			continue;
		}
		if ( $h['koniec'] < $now - 120000 ) {
			$h = array_intersect_key( $h, array_flip( array( 'id', 'cas', 'koniec', 'tp', 'useky', 'vlaky', 'zrusene', 'prace' ) ) ) + array( 'hraci' => array() );
		}
		$o[] = $h;
	}
	return $o;
}

/** Odstraňovanie nehody: začiatok práce na mieste a potvrdenie jednej z troch prác. Rýchlosť, polohu a čas stráži server. */
function mytn_hav_praca( $uid, $in, $now ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_havarie';
	$r = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE id = %d", (int) ( $in['havaria'] ?? 0 ) ) ); // phpcs:ignore WordPress.DB
	$d = $r ? json_decode( $r->data, true ) : null;
	if ( ! $d ) {
		return new WP_Error( 'havaria', 'Takúto nehodu server nepozná.', array( 'status' => 404 ) );
	}
	$n = (int) ( $d['prace'] ?? 0 );
	$k = count( MYTN_HAV_PRACE );
	if ( $n >= $k || mytn_hav_koniec( $r, $d ) <= $now ) {
		return array( 'prace' => $k, 'koniec' => mytn_hav_koniec( $r, $d ) );
	}
	$h = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$p = $h ? json_decode( $h->data, true ) : null;
	if ( ! $p || $now - (int) $h->cas > 40000 || abs( (float) $p['v'] ) > 2 || mytn_vzd( $p['x'], $p['y'], $d['x'], $d['y'] ) > 1.5 ) {
		return new WP_Error( 'havaria', 'Servisný vlak nestojí pri nehode.', array( 'status' => 409 ) );
	}
	$zapis = function ( $d ) use ( $wpdb, $t, $r ) {
		return 1 === $wpdb->query( $wpdb->prepare( "UPDATE $t SET data = %s WHERE id = %d AND data = %s", wp_json_encode( $d, JSON_UNESCAPED_UNICODE ), $r->id, $r->data ) ); // phpcs:ignore WordPress.DB
	};
	if ( 'havzac' === $in['akcia'] ) {
		$d['zac'][ $uid ] = $now;
		return $zapis( $d ) ? array( 'prace' => $n ) : new WP_Error( 'havaria', 'Skús to znova.', array( 'status' => 409 ) );
	}
	if ( (int) ( $in['faza'] ?? -1 ) !== $n ) { // prácu medzitým dokončila iná čata
		return array( 'prace' => $n );
	}
	if ( empty( $d['zac'][ $uid ] ) || $now - max( (int) $d['zac'][ $uid ], (int) ( $d['pt'] ?? 0 ) ) < MYTN_HAV_PRACE[ $n ] * 1000 ) {
		if ( empty( $d['zac'][ $uid ] ) ) {
			$d['zac'][ $uid ] = $now;
			$zapis( $d );
		}
		return new WP_Error( 'havaria', 'Práca ešte nie je hotová, stoj pri nehode.', array( 'status' => 409 ) );
	}
	$d['prace'] = $n + 1;
	$d['pt']    = $now;
	$hotovo     = $n + 1 >= $k;
	if ( $hotovo ) {
		$d['koniec'] = $now;
	}
	if ( ! $zapis( $d ) ) {
		return new WP_Error( 'havaria', 'Skús to znova.', array( 'status' => 409 ) );
	}
	$vinny = function ( $kto ) use ( $d ) {
		foreach ( $d['hraci'] as $u ) {
			if ( (int) $u['id'] === $kto && ( ! empty( $u['vinny'] ) || empty( $d['verdikt'] ) ) ) {
				return true;
			}
		}
		return in_array( $kto, array_map( 'intval', $d['vinnici'] ?? array() ), true );
	};
	$vin = $vinny( $uid );
	$o = array( 'prace' => $n + 1, 'koniec' => mytn_hav_koniec( $r, $d ), 'vinnik' => $vin );
	if ( ! $vin && ! mytn_smie_odmenu( $uid ) ) {
		$o['bez'] = 1; // práca platí, odmena je len v jazde online bez cheatu
	} elseif ( ! $vin ) { // kto nehodu zavinil, za jej odpratanie odmenu nedostane
		$ex = $hotovo && ! mytn_hav_casto( 'havx', $uid, 3 ) ? MYTN_HAV_EXTRA : array( 0, 0 );
		$o += array( 'peniaze' => ( $hotovo ? 750 : 250 ) + $ex[0], 'xp' => ( $hotovo ? 240 : 80 ) + $ex[1], 'extra' => $ex[0] );
		mytn_pripis( $uid, $o['xp'], $o['peniaze'], 0, false, $hotovo ? 'nehoda' : 'nehodapraca', false, $hotovo ? 40 : 15 );
		$dv = $hotovo ? mytn_spol( $uid, $now ) : null;
		if ( $dv && ! $vinny( (int) $dv['s'] ) ) { // vo dvojici má podiel aj pomocník
			$o['spol'] = mytn_spol_odmena( $uid, $o['peniaze'], $o['xp'], 1, $now );
		}
	}
	if ( $hotovo ) {
		// ďalšie nehody na tom istom mieste čata odpratala tiež
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE cas > %d AND id <> %d", $now - MYTN_HAV_TRVA, $r->id ) ) as $q ) { // phpcs:ignore WordPress.DB
			$e = json_decode( $q->data, true );
			if ( $e && mytn_hav_koniec( $q, $e ) > $now && mytn_vzd( $e['x'], $e['y'], $d['x'], $d['y'] ) <= 0.6 ) {
				$e['prace']  = $k;
				$e['koniec'] = $now;
				$wpdb->update( $t, array( 'data' => wp_json_encode( $e, JSON_UNESCAPED_UNICODE ) ), array( 'id' => $q->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
			}
		}
		// čakanie na otvorenie trate nie je meškanie hráčov
		$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_misie SET plan = plan + %d - GREATEST( start, %d ) WHERE stav = 'ide' AND gvd = 0 AND druh <> 'preteky' AND start < %d", $now, (int) $r->cas, $now ) ); // phpcs:ignore WordPress.DB
	}
	return $o + array( 'profil' => mytn_profil( $uid ) );
}

/** Vyšetrenie: raz na haváriu, druhému hráčovi sa dá 8 sekúnd na vlastné hlásenie. */
function mytn_hav_vysetri( $uid, $id, $now ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_havarie';
	$r = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE id = %d AND ( a = %d OR b = %d )", $id, $uid, $uid ) ); // phpcs:ignore WordPress.DB
	if ( ! $r ) {
		return new WP_Error( 'havaria', 'Takúto haváriu server nepozná.', array( 'status' => 404 ) );
	}
	$d = json_decode( $r->data, true );
	if ( 'hotova' !== $r->stav ) {
		$caka = $r->b && empty( $d['hraci'][1]['hlasil'] ) && $now - (int) $r->cas < 8000;
		if ( $caka || 1 !== $wpdb->query( $wpdb->prepare( "UPDATE $t SET stav = 'vysetruje' WHERE id = %d AND ( stav = 'nova' OR ( stav = 'vysetruje' AND cas < %d ) )", $id, $now - 60000 ) ) ) { // phpcs:ignore WordPress.DB
			return array( 'id' => $id, 'caka' => true );
		}
		if ( $r->b && empty( $d['hraci'][1]['hlasil'] ) && empty( $d['hraci'][1]['svedok'] ) ) { // druhý hráč zrážku nepotvrdil
			$h2 = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", (int) $r->b ) ); // phpcs:ignore WordPress.DB
			$p2 = $h2 ? json_decode( $h2->data, true ) : null;
			if ( $p2 && $now - (int) $h2->cas < 15000 && abs( (float) $p2['v'] ) > 1 ) { // jeho vlak ide normálne ďalej, žiadna zrážka sa mu nestala
				$ne = 1;
				$d['hraci'][1] = array( 'cervena' => false, 'bezpov' => false, 'nadrych' => 0, 'naraza' => false, 'cuval' => false, 'vystraha' => 0, 'brzdil' => true ) + $d['hraci'][1];
			} else {
				mytn_hav_druhy( $d, (int) $r->b, $d['hraci'][1]['poz'] ?? array(), $now );
			}
		}
		$hr = $d['hraci'];
		$b  = $hr[1] ?? $d['ai'];
		$A  = mytn_hav_previnenia( $hr[0], false, $d['typ'], $b );
		$B  = mytn_hav_previnenia( $b, ! isset( $hr[1] ), $d['typ'], $hr[0] );
		$v  = array( $A[0] >= 2, $B[0] >= 2 );
		$tx = mytn_hav_text( $hr[0]['cislo'], $b['cislo'], $v, $A[1], $B[1] );
		$po = 'Vyšetrovacia komisia My Trains';
		$ai = 'zákruta' === ( $d['ai']['cislo'] ?? '' ) ? null : mytn_hav_gemini( $d, $hr[0], $b, ! isset( $hr[1] ), $A, $B, $uid );
		if ( $ai ) {
			$v  = $ai['v'];
			$tx = $ai['text'];
			$po = 'Vyšetril AI vyšetrovateľ (Gemini) z návestidiel, rýchlostí a vysielačky';
		}
		$d['hraci'][0]['vinny'] = $v[0];
		if ( isset( $hr[1] ) ) {
			$d['hraci'][1]['vinny'] = $v[1];
		} else {
			$d['ai']['vinny'] = $v[1];
		}
		$fr = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM $t WHERE id = %d", $id ) ), true ); // phpcs:ignore WordPress.DB -- čata mohla medzitým začať pracovať
		foreach ( array( 'prace', 'pt', 'zac', 'koniec' ) as $kl ) {
			if ( isset( $fr[ $kl ] ) ) {
				$d[ $kl ] = $fr[ $kl ];
			}
		}
		$d['verdikt'] = $tx;
		$d['podpis']  = $po;
		if ( 1 === $wpdb->query( $wpdb->prepare( "UPDATE $t SET stav = 'hotova', data = %s WHERE id = %d AND stav = 'vysetruje'", wp_json_encode( $d, JSON_UNESCAPED_UNICODE ), $id ) ) ) { // phpcs:ignore WordPress.DB
			mytn_hav_zapis( (int) $r->a, $v[0], $id, $hr[0]['cervena'], $now, array( 'zarážadlo' => 'zarazadlo', 'zákruta' => 'vykol' )[ $d['ai']['cislo'] ?? '' ] ?? 'vlak' );
			if ( $r->b && empty( $ne ) ) {
				mytn_hav_zapis( (int) $r->b, $v[1], $id, $hr[1]['cervena'], $now );
			}
		}
		$r->data = wp_json_encode( $d );
	}
	return mytn_hav_ven( $r ) + array( 'trest' => mytn_trest_hav( $uid, $id ), 'profil' => mytn_profil( $uid ) );
}

function mytn_hav_text( $a, $b, $v, $da, $db ) {
	$t = $v[0] && $v[1] ? 'Vinu nesú obaja.' : ( $v[0] ? "Vinníkom je $a." : ( $v[1] ? "Vinníkom je $b." : 'Nehodu nezavinil nikto, zhoda okolností.' ) );
	foreach ( array( array( $a, $da ), array( $b, $db ) ) as $u ) {
		if ( $u[1] ) {
			$t .= ' ' . $u[0] . ' ' . implode( ', ', $u[1] ) . '.';
		}
	}
	return $t;
}

/** Zápis do profilu, vinník dostane aj trest (includes/tresty.php). */
function mytn_hav_zapis( $uid, $vinny, $id, $stoj, $now, $co = 'vlak' ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_profil';
	$dych = mytn_dych_vyber( $uid, $now );
	mytn_profil_zaloz( $uid );
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET havarie = havarie + 1, zavinene = zavinene + %d WHERE user_id = %d", $vinny ? 1 : 0, $uid ) ); // phpcs:ignore WordPress.DB
	if ( $vinny ) {
		mytn_potrestaj( $uid, $co, false, ! empty( $stoj ), $now, (int) $id, $dych );
	}
}

/** Záver AI vyšetrovateľa alebo null. Do otázky idú len čísla a áno/nie, najviac 150 vyšetrení denne. */
function mytn_hav_gemini( $d, $a, $b, $b_ai, $A, $B, $uid ) {
	if ( ! function_exists( 'mhr_gemini' ) || ! function_exists( 'mhr_opt' ) ) {
		return null;
	}
	$k = 'mytn_hav_den_' . gmdate( 'ymd' );
	$n = (int) get_transient( $k );
	if ( $n >= 150 ) {
		return null;
	}
	set_transient( $k, $n + 1, 2 * DAY_IN_SECONDS );
	$op = function ( $u, $m, $ai, $P ) {
		return $m . ( $ai ? ' (riadila ho automatika)' : ' (rušňovodič je hráč)' ) . ': rýchlosť pri náraze ' . round( $u['v'] * 3.6 ) . ' km/h; narazil do druhého: ' . ( $u['naraza'] ? 'áno' : 'nie' ) . '; prešiel návestidlo Stoj: ' . ( $u['cervena'] ? 'áno' : 'nie' ) . '; odišiel bez povolenia: ' . ( $u['bezpov'] ? 'áno' : 'nie' ) . '; cúval: ' . ( $u['cuval'] ? 'áno' : 'nie' ) . '; výstraha vysielačkou pred nárazom: ' . ( $u['vystraha'] ? $u['vystraha'] . ' s' : 'žiadna' ) . '; brzdil: ' . ( $u['brzdil'] || $ai ? 'áno' : 'nie' ) . '; prekročenie rýchlosti: ' . $u['nadrych'] . ' km/h; zistené previnenia: ' . ( $P[1] ? implode( ', ', $P[1] ) : 'žiadne' ) . ' (závažnosť ' . $P[0] . ').';
	};
	$r = mhr_gemini(
		'Si vyšetrovateľ železničných nehôd v počítačovej hre My Trains. Z okolností rozhodni, kto nehodu zavinil. Vlak A a vlak B. Drž sa len uvedených okolností, nič si nevymýšľaj, zranených ani mŕtvych nespomínaj. Závažnosť 2 a viac znamená vinu, 0 znamená nevinu, pri 1 rozhodni podľa súvislostí. Vinní môžu byť obaja alebo nikto. Vráť len JSON: {"vina":"A|B|obaja|nikto","zdovodnenie":"2 až 3 krátke vety po slovensky, vlaky volaj Vlak A a Vlak B"}.',
		'Typ nehody: ' . ( 'oproti' === $d['typ'] ? 'čelná zrážka' : 'náraz zozadu' ) . ".\n" . $op( $a, 'Vlak A', false, $A ) . "\n" . $op( $b, 'Vlak B', $b_ai, $B ),
		(string) ( mhr_opt()['guard_model'] ?? '' ), 700, true, 20, array( 'kind' => 'text', 'uid' => $uid, 'nick' => 'My Trains' )
	);
	$j = is_wp_error( $r ) ? null : json_decode( trim( preg_replace( '/^```(?:json)?|```$/m', '', $r ) ), true );
	$s = is_array( $j ) ? mb_strtolower( (string) ( $j['vina'] ?? '' ) ) : '';
	$x = is_array( $j ) ? sanitize_text_field( (string) ( $j['zdovodnenie'] ?? '' ) ) : '';
	if ( ! in_array( $s, array( 'a', 'b', 'obaja', 'nikto' ), true ) || mb_strlen( $x ) < 15 ) {
		return null;
	}
	$v = array( 'a' === $s || 'obaja' === $s, 'b' === $s || 'obaja' === $s );
	// záver nesmie odporovať okolnostiam: kto nič neporušil, nemôže byť vinný, a jasný vinník nemôže byť nevinný
	foreach ( array( $A[0], $B[0] ) as $i => $p ) {
		if ( ( 0 === $p && $v[ $i ] ) || ( $p >= 2 && ! $v[ $i ] ) ) {
			return null;
		}
	}
	return array( 'v' => $v, 'text' => mb_substr( str_replace( array( 'Vlak A', 'Vlaku A', 'Vlak B', 'Vlaku B' ), array( $a['cislo'], $a['cislo'], $b['cislo'], $b['cislo'] ), $x ), 0, 500 ) );
}
