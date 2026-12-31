<?php
/**
 * My Trains: rušňovodiči s trestnými bodmi. Žiadosť o vrátenie preukazu, priepustka, výnimka, zákaz jazdy online, nehoda pri posune a správy hráčovi.
 * Body a pozastavenie preukazu ráta includes/tresty.php, stránku pre správcu má includes/admin-rusnovodici.php, okno v hre src/rusnovodic.js.
 * User meta mytn_rv: st = kedy bol preukaz pozastavený, ban = { od, do, dovod, auto }, pp = priepustka { od, do } alebo { od, n }, vy = výnimka { do } (0 = bez konca),
 * zi = žiadosť { t, co, text, stav, odp }, sp = neprečítané správy. História je v tabuľke mytn_zasahy_rv (kto: 0 = hra, inak číslo účtu).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Nastavenie zo stránky Rušňovodiči: zap = zákazy dáva hra sama, n = pri koľkom pozastavení, okno = za koľko dní, d1 a d2 = dĺžka prvého a ďalších zákazov v dňoch, p* = nehoda pri posune, ceur a cxp = cestujúci bez lístka (includes/cestujuci.php). */
const MYTN_RV_NAST = array( 'zap' => 1, 'n' => 3, 'okno' => 30, 'd1' => 7, 'd2' => 30, 'pkmh' => 15, 'peur' => 3000, 'pxp' => 200, 'pb' => 3, 'ceur' => 60, 'cxp' => 20 );
const MYTN_RV_MEDZE = array( 'zap' => array( 0, 1 ), 'n' => array( 2, 20 ), 'okno' => array( 1, 365 ), 'd1' => array( 1, 365 ), 'd2' => array( 1, 365 ), 'pkmh' => array( 7, 60 ), 'peur' => array( 0, 100000 ), 'pxp' => array( 0, 10000 ), 'pb' => array( 1, 12 ), 'ceur' => array( 0, 10000 ), 'cxp' => array( 0, 1000 ) );
const MYTN_RV_DEN = 86400000;

/** Čo smie so zákazom jazdy online: dokončiť vyšetrovanie a skončiť, čo beží. Všetko ostatné, aj nové akcie, je zakázané. */
const MYTN_RV_SMIE = array( 'cheat', 'zrusit', 'havaria', 'vysetri', 'zrazkazac', 'zrazka', 'zrazkautek', 'autovlak', 'podvlakom', 'poskod', 'zamzrus', 'zmenakoniec', 'spolnie', 'spolpozvanka', 'spolodchod', 'spolkoniec', 'preteky' );

function mytn_rv_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_zasahy_rv (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  kto bigint(20) unsigned NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL,
  co varchar(12) NOT NULL,
  text varchar(400) NOT NULL DEFAULT '',
  dovod varchar(500) NOT NULL DEFAULT '',
  PRIMARY KEY  (id),
  KEY hrac (user_id,id)
) {$wpdb->get_charset_collate()};" );
}

function mytn_rv_teraz() {
	return (int) round( microtime( true ) * 1000 );
}

function mytn_rv_nast() {
	$o = get_option( 'mytn_rv_nast' );
	$r = MYTN_RV_NAST;
	foreach ( is_array( $o ) ? $o : array() as $k => $v ) {
		if ( isset( $r[ $k ] ) ) {
			$r[ $k ] = max( MYTN_RV_MEDZE[ $k ][0], min( MYTN_RV_MEDZE[ $k ][1], (int) $v ) );
		}
	}
	return $r;
}

function mytn_rv( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_rv', true ), true );
	return ( is_array( $d ) ? $d : array() ) + array( 'st' => array(), 'ban' => null, 'pp' => null, 'vy' => null, 'zi' => null, 'sp' => 0 );
}

function mytn_rv_uloz( $uid, $d ) {
	update_user_meta( $uid, 'mytn_rv', wp_slash( wp_json_encode( $d ) ) ); // WordPress pri ukladaní lomky odstráni
}

/** Dátum a čas na Slovensku. */
function mytn_rv_cas( $ms ) {
	return ( new DateTimeImmutable( '@' . intdiv( (int) $ms, 1000 ) ) )->setTimezone( new DateTimeZone( 'Europe/Bratislava' ) )->format( 'j. n. Y G:i' );
}

function mytn_rv_eur( $n ) {
	return number_format( $n, 0, ',', ' ' ) . ' €';
}

/** Číslo so slovom v správnom tvare: 1 bod, 2 body, 5 bodov. */
function mytn_rv_pocet( $n, $a, $b, $c ) {
	return $n . ' ' . ( 1 === (int) $n ? $a : ( $n > 1 && $n < 5 ? $b : $c ) );
}

/** Zapíše zásah do histórie. $text číta hráč v hre, $sprava = 0 znamená, že ho naň hra neupozorní. */
function mytn_rv_zapis( $uid, $kto, $co, $text, $dovod = '', $sprava = 1 ) {
	global $wpdb;
	$wpdb->insert( $wpdb->prefix . 'mytn_zasahy_rv', array( 'user_id' => $uid, 'kto' => $kto, 'cas' => mytn_rv_teraz(), 'co' => $co, 'text' => mb_substr( $text, 0, 400 ), 'dovod' => mb_substr( $dovod, 0, 500 ) ), array( '%d', '%d', '%d', '%s', '%s', '%s' ) ); // phpcs:ignore WordPress.DB
	if ( $sprava ) {
		$d = mytn_rv( $uid );
		++$d['sp'];
		mytn_rv_uloz( $uid, $d );
	}
}

function mytn_rv_historia( $uid, $n ) {
	global $wpdb;
	return (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_zasahy_rv WHERE user_id = %d ORDER BY id DESC LIMIT %d", $uid, $n ) ); // phpcs:ignore WordPress.DB
}

// ---------------------------------------------------------------- stav

/** Platný zákaz jazdy online alebo null. */
function mytn_rv_zakaz( $uid, $now = 0 ) {
	$b = mytn_rv( $uid )['ban'];
	return $b && $b['do'] > ( $now ? $now : mytn_rv_teraz() ) ? $b : null;
}

/** Platí výnimka? Preukaz sa vtedy nepozastaví a hra zákaz nedá. */
function mytn_rv_vynimka( $d, $now ) {
	return $d['vy'] && ( ! $d['vy']['do'] || $d['vy']['do'] > $now );
}

/** Platná priepustka: array( do ) alebo array( zostáva, z koľkých ), inak null. Jazdy sa rátajú z misií, na ktoré treba preukaz. */
function mytn_rv_priepustka( $uid, $d, $now ) {
	global $wpdb;
	$p = $d['pp'];
	if ( ! $p ) {
		return null;
	}
	if ( isset( $p['do'] ) ) {
		return $p['do'] > $now ? array( 'do' => (int) $p['do'] ) : null;
	}
	$n = (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND start >= %d AND druh NOT IN ('" . implode( "','", MYTN_TB_SMIE ) . "')", $uid, $p['od'] ) ); // phpcs:ignore WordPress.DB -- samé stále názvy druhov
	return $n < $p['n'] ? array( 'n' => $p['n'] - $n, 'z' => (int) $p['n'] ) : null;
}

/** Doplní stav z mytn_tresty(): s výnimkou alebo priepustkou je preukaz platný. zk = zákaz, pp = priepustka, vy = výnimka, pr = treba preskúšanie vo výcviku (includes/dychova-skuska.php), ps = treba povolenie vyšetrovne (includes/psychiatria.php), zi = čaká žiadosť, sp = neprečítané správy. */
function mytn_rv_stav( $uid, $o, $now ) {
	$d = mytn_rv( $uid );
	if ( mytn_rv_vynimka( $d, $now ) ) {
		$o['s']  = 0;
		$o['vy'] = array( 'do' => (int) $d['vy']['do'] );
	} elseif ( $o['s'] || mytn_rv_skuska( $uid ) ) {
		$p = mytn_rv_priepustka( $uid, $d, $now );
		if ( ! $p && mytn_psych_treba( $uid ) ) {
			$o['ps'] = 1; // do povolenia vyšetrovne nevedie žiadny vlak
		}
		if ( ! $p && mytn_presk_treba( $uid ) ) {
			$o['pr'] = 1; // preukaz sa vráti až po preskúšaní
		}
		if ( $p ) {
			$o['pp'] = $p + array( 's' => $o['s'] );
			$o['s']  = 0;
		}
	}
	$b = mytn_rv_zakaz( $uid, $now );
	if ( $b ) {
		$o['zk'] = array( 'do' => (int) $b['do'], 'dovod' => (string) $b['dovod'] );
	}
	if ( mytn_rv_caka( $uid, $d, $now ) ) {
		$o['zi'] = 1;
	}
	if ( $d['sp'] ) {
		$o['sp'] = (int) $d['sp'];
	}
	return $o;
}

/** Preukaz sa nevráti sám, treba preskúšanie alebo vyšetrenie. */
function mytn_rv_skuska( $uid ) {
	return mytn_presk_treba( $uid ) || mytn_psych_treba( $uid );
}

/** Čaká žiadosť na správcu? Keď medzitým trest vypršal alebo ho správca zrušil, už nie je o čom rozhodovať. */
function mytn_rv_caka( $uid, $d, $now ) {
	if ( ! $d['zi'] || 'caka' !== $d['zi']['stav'] ) {
		return false;
	}
	return 'zakaz' === $d['zi']['co'] ? (bool) mytn_rv_zakaz( $uid, $now ) : mytn_tresty_stav( $uid )['s'] > $now || mytn_rv_skuska( $uid );
}

function mytn_rv_zakaz_chyba( $b ) {
	return new WP_Error( 'zakaz', 'Jazdu online máš zakázanú do ' . mytn_rv_cas( $b['do'] ) . '. Dôvod: ' . rtrim( $b['dovod'], '.' ) . '. Voľná jazda bez pripojenia ti ostáva.', array( 'status' => 409 ) );
}

// ---------------------------------------------------------------- tresty od hry

/** Volá mytn_potrestaj() po zavinenej nehode: zápis do histórie, koniec priepustky, varovanie a zákaz jazdy online. $nove = preukaz bol teraz pozastavený. */
function mytn_rv_po_treste( $uid, $co, $r, $nove, $now ) {
	$meno = array( 'auto' => 'zrážka s autom', 'zarazadlo' => 'prerazené zarážadlo', 'vykol' => 'vykoľajenie v zákrute', 'traktor' => 'zrážka s traktorom', 'motorka' => 'zrážka s motorkou', 'nakladne' => 'zrážka s nákladným autom', 'autobus' => 'zrážka s autobusom', 'clovek' => 'zrážka s človekom', 'vlak' => 'zrážka s vlakom alebo vozňami', 'posun' => 'tvrdý náraz pri posune' )[ $co ] ?? $co;
	mytn_rv_zapis( $uid, 0, 'nehoda', 'Zavinená nehoda: ' . $meno . '. Pokuta ' . mytn_rv_eur( $r['peniaze'] ) . ', trestné body +' . $r['tb']['n'] . ', spolu ' . $r['tb']['b'] . ' z ' . MYTN_TB_MAX . '.' . ( empty( $r['dych'] ) ? '' : ' Dychová skúška pozitívna.' . ( $r['presk'] ? ' Preukaz sa vráti až po preskúšaní vo výcviku.' : '' ) ) . ( $nove ? ' Preukaz pozastavený do ' . mytn_rv_cas( $r['tb']['s'] ) . '.' : '' ), '', 0 );
	$d = mytn_rv( $uid );
	if ( $d['pp'] ) {
		$d['pp'] = null;
		mytn_rv_uloz( $uid, $d );
		mytn_rv_zapis( $uid, 0, 'priepustka', 'Priepustka skončila, lebo si zavinil ďalšiu nehodu.' );
		$d = mytn_rv( $uid );
	}
	if ( ! $nove ) {
		return;
	}
	if ( $r['tb']['b'] >= MYTN_TB_MAX ) {
		mytn_psych_predvolaj( $uid, $now ); // povinné vyšetrenie, includes/psychiatria.php
	}
	$n         = mytn_rv_nast();
	$d['st']   = array_values( array_filter( $d['st'], function ( $t ) use ( $now, $n ) {
		return $t > $now - $n['okno'] * MYTN_RV_DEN;
	} ) );
	$d['st'][] = $now;
	$k         = count( $d['st'] );
	mytn_rv_uloz( $uid, $d );
	if ( ! $n['zap'] ) {
		return;
	}
	if ( $k >= $n['n'] ) {
		$dni = $k > $n['n'] ? $n['d2'] : $n['d1'];
		$do  = max( $now + $dni * MYTN_RV_DEN, (int) ( mytn_rv_zakaz( $uid, $now )['do'] ?? 0 ) ); // dlhší zákaz od správcu sa neskráti
		mytn_rv_daj_zakaz( $uid, 0, $do, 'preukaz ti bol pozastavený ' . $k . '-krát za ' . mytn_rv_pocet( $n['okno'], 'deň', 'dni', 'dní' ), $now );
	} elseif ( $k === $n['n'] - 1 ) {
		mytn_rv_zapis( $uid, 0, 'varovanie', 'Varovanie: preukaz ti bol pozastavený už ' . $k . '-krát za ' . mytn_rv_pocet( $n['okno'], 'deň', 'dni', 'dní' ) . '. Pri ďalšom pozastavení dostaneš zákaz jazdy online na ' . mytn_rv_pocet( $n['d1'], 'deň', 'dni', 'dní' ) . '.' );
	}
}

/** Zákaz jazdy online do času $do. */
function mytn_rv_daj_zakaz( $uid, $kto, $do, $dovod, $now ) {
	$d        = mytn_rv( $uid );
	$d['ban'] = array( 'od' => $now, 'do' => $do, 'dovod' => $dovod, 'auto' => $kto ? 0 : 1 );
	mytn_rv_uloz( $uid, $d );
	mytn_rv_zapis( $uid, $kto, 'zakaz', 'Zákaz jazdy online do ' . mytn_rv_cas( $do ) . '.', $dovod );
}

/** Nehoda pri posune: hráč hlási tvrdý náraz do vozňov alebo zarážadla. Platí len s rozpracovaným posunom, ten sa tým končí. */
function mytn_rv_posun( $uid, $in, $now ) {
	global $wpdb;
	$n = mytn_rv_nast();
	if ( (int) ( $in['kmh'] ?? 0 ) < $n['pkmh'] || ! mytn_smie_odmenu( $uid ) ) {
		return array( 'vinny' => false );
	}
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_misie SET stav = 'havaria', koniec = %d WHERE id = %d AND user_id = %d AND druh = 'posun' AND stav = 'ide'", $now, (int) ( $in['id'] ?? 0 ), $uid ) ) ) { // phpcs:ignore WordPress.DB -- to isté hlásenie druhýkrát nič nezmení
		return new WP_Error( 'posun', 'Tento posun už nie je aktívny.', array( 'status' => 409 ) );
	}
	mytn_pripis( $uid, 0, 0, 0, false, 'posunvina', false );
	return array( 'vinny' => true ) + mytn_potrestaj( $uid, 'posun', false, false, $now ) + array( 'profil' => mytn_profil( $uid ) );
}

// ---------------------------------------------------------------- zákaz na serveri

/** So zákazom server hráča neukáže ostatným, nedá mu misiu ani riadenie premávky. Ostáva mu mapa a voľná jazda. */
function mytn_rv_brana( $odp, $h, $q ) {
	$cesta = (string) $q->get_route();
	if ( is_wp_error( $odp ) || ! in_array( $cesta, array( '/my-trains/v1/sync', '/my-trains/v1/misia' ), true ) ) {
		return $odp;
	}
	$b = mytn_rv_zakaz( get_current_user_id() );
	if ( ! $b ) {
		return $odp;
	}
	$in = json_decode( $q->get_body(), true );
	$in = is_array( $in ) ? $in : array();
	if ( '/my-trains/v1/misia' === $cesta ) {
		return in_array( $in['akcia'] ?? '', MYTN_RV_SMIE, true ) ? $odp : mytn_rv_zakaz_chyba( $b );
	}
	unset( $in['ja'], $in['poslat'], $in['zt'] );
	$in['rezim'] = 'mapa';
	$q->set_body( wp_json_encode( $in ) );
	return $odp;
}
add_filter( 'rest_request_before_callbacks', 'mytn_rv_brana', 10, 3 );

/** K pravidelnej odpovedi pridá počet neprečítaných správ a zákaz, aby sa o nich hráč dozvedel aj počas jazdy. */
function mytn_rv_k_odpovedi( $odp, $h, $q ) {
	if ( '/my-trains/v1/sync' !== $q->get_route() || ! $odp instanceof WP_REST_Response || ! isset( $odp->data['hraci'] ) ) {
		return $odp;
	}
	$uid = get_current_user_id();
	$b   = mytn_rv_zakaz( $uid );
	$odp->data['rv'] = array( 'sp' => (int) mytn_rv( $uid )['sp'], 'zk' => $b ? (int) $b['do'] : 0 );
	return $odp;
}
add_filter( 'rest_request_after_callbacks', 'mytn_rv_k_odpovedi', 10, 3 );

// ---------------------------------------------------------------- hra

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/rusnovodic', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => 'mytn_rv_rest',
	) );
} );

/** Akcie: stav, videl { id } (správy po toto číslo si prečítal), ziadost { text }, posunnehoda { id, kmh }. */
function mytn_rv_rest( WP_REST_Request $q ) {
	$uid = get_current_user_id();
	$now = mytn_rv_teraz();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? 'stav';
	if ( 'posunnehoda' === $a ) {
		return mytn_rv_posun( $uid, $in, $now );
	}
	if ( 'ziadost' === $a ) {
		$x = mytn_rv_poziadaj( $uid, is_string( $in['text'] ?? null ) ? $in['text'] : '', $now );
		if ( is_wp_error( $x ) ) {
			return $x;
		}
	} elseif ( 'videl' === $a ) {
		$H = mytn_rv_historia( $uid, 1 );
		if ( ! $H || (int) $H[0]->id <= (int) ( $in['id'] ?? 0 ) ) { // novšia správa ostane neprečítaná
			$d       = mytn_rv( $uid );
			$d['sp'] = 0;
			mytn_rv_uloz( $uid, $d );
		}
	}
	$d = mytn_rv( $uid );
	$H = array_map( function ( $r ) {
		return array( 'id' => (int) $r->id, 'cas' => (int) $r->cas, 'co' => $r->co, 'text' => $r->text, 'dovod' => $r->dovod, 'kto' => 'ziadost' === $r->co ? 'ja' : ( $r->kto ? 'spravca' : 'hra' ) );
	}, mytn_rv_historia( $uid, 20 ) );
	$z = $d['zi'];
	return array( 'spravy' => $H, 'ziadost' => $z ? array( 't' => (int) $z['t'], 'text' => $z['text'], 'stav' => 'caka' === $z['stav'] && ! mytn_rv_caka( $uid, $d, $now ) ? 'koniec' : $z['stav'], 'odp' => $z['odp'] ) : null, 'profil' => mytn_profil( $uid ) );
}

/** Žiadosť o vrátenie preukazu alebo o zrušenie zákazu; naraz jedna, najviac tri za deň. */
function mytn_rv_poziadaj( $uid, $text, $now ) {
	global $wpdb;
	$zle  = function ( $t ) {
		return new WP_Error( 'ziadost', $t, array( 'status' => 409 ) );
	};
	$text = mb_substr( trim( sanitize_textarea_field( $text ) ), 0, 500 );
	$d    = mytn_rv( $uid );
	$t    = mytn_tresty( $uid, 0, $now );
	$co   = mytn_rv_zakaz( $uid, $now ) ? 'zakaz' : ( $t['s'] || ! empty( $t['pr'] ) || ! empty( $t['ps'] ) ? 'preukaz' : '' );
	if ( ! $co ) {
		return $zle( 'Preukaz máš platný, nie je o čo žiadať.' );
	}
	if ( mytn_rv_caka( $uid, $d, $now ) ) {
		return $zle( 'Jednu žiadosť už máš podanú, počkaj na odpoveď.' );
	}
	if ( mb_strlen( $text ) < 10 ) {
		return $zle( 'Napíš aspoň jednou vetou, prečo žiadaš.' );
	}
	if ( (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$wpdb->prefix}mytn_zasahy_rv WHERE user_id = %d AND co = 'ziadost' AND cas > %d", $uid, $now - MYTN_RV_DEN ) ) >= 3 ) { // phpcs:ignore WordPress.DB
		return $zle( 'Dnes si už podal tri žiadosti, ďalšiu môžeš poslať zajtra.' );
	}
	$d['zi'] = array( 't' => $now, 'co' => $co, 'text' => $text, 'stav' => 'caka', 'odp' => '' );
	mytn_rv_uloz( $uid, $d );
	mytn_rv_zapis( $uid, $uid, 'ziadost', 'zakaz' === $co ? 'Žiadosť o zrušenie zákazu jazdy online.' : 'Žiadosť o vrátenie preukazu.', $text, 0 );
	return true;
}

// ---------------------------------------------------------------- zásahy správcu

/** Hráč musí mať riadok v profile, inak by sa peniaze nemali kam zapísať. */
function mytn_rv_profil( $uid ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_profil';
	mytn_profil_zaloz( $uid );
	return $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
}

/** Nastaví trestné body a koniec pozastavenia, mazanie bodov sa počíta odznova. */
function mytn_rv_body( $uid, $b, $s, $now ) {
	$x      = mytn_tresty_stav( $uid );
	$x['b'] = $b;
	$x['s'] = $s;
	$x['t'] = $now;
	$x['k'] = (int) mytn_rv_profil( $uid )->km;
	update_user_meta( $uid, 'mytn_tresty', wp_slash( wp_json_encode( $x ) ) );
}

/** Vráti preukaz: ostane najviac 6 bodov a toto pozastavenie sa neráta do zákazu. */
function mytn_rv_odomkni( $uid, $now ) {
	$t = mytn_tresty( $uid, (int) mytn_rv_profil( $uid )->km, $now );
	mytn_rv_body( $uid, min( MYTN_TB_PO, $t['b'] ), 0, $now );
	$d = mytn_rv( $uid );
	array_pop( $d['st'] );
	$d['pp'] = null;
	mytn_rv_uloz( $uid, $d );
	mytn_presk_zrus( $uid );
	mytn_psych_zrus( $uid );
}

/**
 * Zásah správcu $kto do účtu hráča. $in: n = číslo, jed = hodiny | jazdy, do = koniec zákazu (dátum a čas na Slovensku), text = dôvod alebo odpoveď.
 * Vráti vetu pre správcu alebo WP_Error. Oprávnenie a nonce overuje volajúci.
 */
function mytn_rv_zasah( $uid, $kto, $co, $in, $now ) {
	global $wpdb;
	$zle  = function ( $t ) {
		return new WP_Error( 'zasah', $t );
	};
	$n    = (int) ( $in['n'] ?? 0 );
	$text = mb_substr( trim( sanitize_textarea_field( (string) ( $in['text'] ?? '' ) ) ), 0, 500 );
	$p    = mytn_rv_profil( $uid );
	$d    = mytn_rv( $uid );
	$t    = mytn_tresty( $uid, (int) $p->km, $now );
	$s    = (int) mytn_tresty_stav( $uid )['s']; // skutočné pozastavenie, aj keď ho práve prekrýva priepustka
	$poz  = $s > $now;
	switch ( $co ) {
		case 'schval':
		case 'zamietni':
			if ( ! mytn_rv_caka( $uid, $d, $now ) ) {
				return $zle( 'Táto žiadosť už nečaká na rozhodnutie.' );
			}
			if ( 'zamietni' === $co && '' === $text ) {
				return $zle( 'Pri zamietnutí napíš hráčovi odpoveď.' );
			}
			$zak             = 'zakaz' === $d['zi']['co'];
			$d['zi']['stav'] = 'schval' === $co ? 'ano' : 'nie';
			$d['zi']['odp']  = $text;
			if ( 'schval' === $co && $zak ) {
				$d['ban'] = null;
			}
			mytn_rv_uloz( $uid, $d );
			if ( 'schval' === $co && ! $zak ) {
				mytn_rv_odomkni( $uid, $now );
			}
			mytn_rv_zapis( $uid, $kto, $co, ( 'schval' === $co ? 'Žiadosť schválená, ' . ( $zak ? 'môžeš znova jazdiť online.' : 'preukaz máš späť.' ) : 'Žiadosť zamietnutá.' ), $text );
			return 'schval' === $co ? 'Žiadosť je schválená.' : 'Žiadosť je zamietnutá.';
		case 'odomkni':
			if ( ! $poz && ! mytn_rv_skuska( $uid ) ) {
				return $zle( 'Tento hráč nemá pozastavený preukaz.' );
			}
			mytn_rv_odomkni( $uid, $now );
			mytn_rv_zapis( $uid, $kto, $co, 'Správca ti vrátil preukaz.', $text );
			return 'Preukaz je odomknutý.';
		case 'priepustka':
			if ( ! $poz && ! mytn_rv_skuska( $uid ) ) {
				return $zle( 'Priepustka má zmysel len pri pozastavenom preukaze.' );
			}
			$j = 'jazdy' === ( $in['jed'] ?? '' );
			if ( $n < 1 || $n > ( $j ? 50 : 720 ) ) {
				return $zle( $j ? 'Zadaj 1 až 50 jázd.' : 'Zadaj 1 až 720 hodín.' );
			}
			$d['pp'] = array( 'od' => $now ) + ( $j ? array( 'n' => $n ) : array( 'do' => $now + $n * 3600000 ) );
			mytn_rv_uloz( $uid, $d );
			mytn_rv_zapis( $uid, $kto, $co, 'Dostal si priepustku ' . ( $j ? 'na ' . mytn_rv_pocet( $n, 'jazdu', 'jazdy', 'jázd' ) : 'do ' . mytn_rv_cas( $d['pp']['do'] ) ) . '. Dovtedy môžeš viesť všetky vlaky, ďalšia zavinená nehoda ju zruší.', $text );
			return 'Priepustka je udelená.';
		case 'priepkoniec':
			if ( ! $d['pp'] ) {
				return $zle( 'Tento hráč priepustku nemá.' );
			}
			$d['pp'] = null;
			mytn_rv_uloz( $uid, $d );
			mytn_rv_zapis( $uid, $kto, $co, 'Priepustka je zrušená.', $text );
			return 'Priepustka je zrušená.';
		case 'vynimka': // n = dní, 0 = bez konca
			if ( $n < 0 || $n > 365 ) {
				return $zle( 'Zadaj 0 až 365 dní, nula znamená bez konca.' );
			}
			$d['vy'] = array( 'do' => $n ? $now + $n * MYTN_RV_DEN : 0 );
			mytn_rv_uloz( $uid, $d );
			mytn_rv_zapis( $uid, $kto, $co, 'Dostal si výnimku ' . ( $n ? 'do ' . mytn_rv_cas( $d['vy']['do'] ) : 'bez časového obmedzenia' ) . '. Preukaz ti hra dovtedy nepozastaví, pokuty a body za nehody platia ďalej.', $text );
			return 'Výnimka je udelená.';
		case 'vynkoniec':
			if ( ! $d['vy'] ) {
				return $zle( 'Tento hráč výnimku nemá.' );
			}
			$d['vy'] = null;
			mytn_rv_uloz( $uid, $d );
			mytn_rv_zapis( $uid, $kto, $co, 'Výnimka je zrušená.', $text );
			return 'Výnimka je zrušená.';
		case 'body':
			$b = max( 0, min( MYTN_TB_MAX, $t['b'] + $n ) );
			if ( ! $n || $b === $t['b'] ) {
				return $zle( 'Body sa nezmenili, hráč ich má ' . $t['b'] . ' z ' . MYTN_TB_MAX . '.' );
			}
			$z = ! $poz && $b >= MYTN_TB_MAX && ! mytn_rv_vynimka( $d, $now );
			mytn_rv_body( $uid, $b, $poz ? $s : ( $z ? $now + MYTN_TB_STOP : 0 ), $now );
			mytn_rv_zapis( $uid, $kto, $co, ( $n > 0 ? 'Správca ti pridal ' : 'Správca ti odobral ' ) . mytn_rv_pocet( abs( $b - $t['b'] ), 'trestný bod', 'trestné body', 'trestných bodov' ) . ', máš ich ' . $b . ' z ' . MYTN_TB_MAX . '.' . ( $z ? ' Preukaz máš pozastavený na 24 hodín.' : '' ), $text );
			return 'Hráč má teraz ' . mytn_rv_pocet( $b, 'bod', 'body', 'bodov' ) . '.' . ( $poz && $n < 0 ? ' Preukaz ostáva pozastavený, vrátiš ho tlačidlom Odomknúť preukaz.' : '' );
		case 'zakaz':
			$z  = DateTimeImmutable::createFromFormat( '!Y-m-d\TH:i', (string) ( $in['do'] ?? '' ), new DateTimeZone( 'Europe/Bratislava' ) );
			$do = $z ? $z->getTimestamp() * 1000 : 0;
			if ( $do <= $now || $do > $now + 3660 * MYTN_RV_DEN ) {
				return $zle( 'Zadaj koniec zákazu v budúcnosti, najviac o desať rokov.' );
			}
			if ( '' === $text ) {
				return $zle( 'Pri zákaze napíš dôvod, hráč ho uvidí.' );
			}
			mytn_rv_daj_zakaz( $uid, $kto, $do, $text, $now );
			// rozbehnutá jazda sa končí hneď, vlak podľa grafikonu vedie ďalej automatika
			mytn_navrat_prevezmi( $uid, $now );
			$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $uid, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
			$wpdb->delete( $wpdb->prefix . 'mytn_hraci', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
			mytn_spol_koniec( $uid, $now );
			return 'Zákaz jazdy online platí do ' . mytn_rv_cas( $do ) . '.';
		case 'zakkoniec':
			if ( ! mytn_rv_zakaz( $uid, $now ) ) {
				return $zle( 'Tento hráč zákaz nemá.' );
			}
			$d['ban'] = null;
			mytn_rv_uloz( $uid, $d );
			mytn_rv_zapis( $uid, $kto, $co, 'Zákaz jazdy online je zrušený.', $text );
			return 'Zákaz je zrušený.';
		case 'pokuta':
		case 'odmena':
			if ( $n < 1 || $n > MYTN_EUR_MAX ) {
				return $zle( 'Zadaj sumu 1 až ' . mytn_rv_eur( MYTN_EUR_MAX ) . '.' );
			}
			if ( '' === $text ) {
				return $zle( 'pokuta' === $co ? 'Napíš, za čo je pokuta.' : 'Napíš, za čo je odmena.' );
			}
			if ( 'pokuta' === $co ) {
				$n = min( $n, (int) $p->peniaze );
				if ( $n < 1 ) {
					return $zle( 'Hráč nemá na účte žiadne peniaze.' );
				}
				mytn_strhni( $uid, $n, 0, 'Od správcu: ' . $text );
				$x      = mytn_tresty_stav( $uid );
				$x['e'] = (int) $x['e'] + $n; // súčet pokút na Karte rušňovodiča
				update_user_meta( $uid, 'mytn_tresty', wp_slash( wp_json_encode( $x ) ) );
				mytn_rv_zapis( $uid, $kto, $co, 'Pokuta od správcu ' . mytn_rv_eur( $n ) . '.', $text );
				return 'Pokuta ' . mytn_rv_eur( $n ) . ' je strhnutá.';
			}
			$wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB -- pohyb, zostatok aj správa naraz, alebo nič
			if ( ! mytn_na_ucet( $uid, $n, 'spravca', $text, empty( $in['raz'] ) ? null : 'spravca-' . $kto . '-' . substr( md5( $in['raz'] ), 0, 24 ) ) ) {
				$wpdb->query( 'ROLLBACK' ); // phpcs:ignore WordPress.DB
				return new WP_Error( 'raz', 'Tieto peniaze sú už odoslané, druhýkrát sa neposlali.' );
			}
			mytn_rv_zapis( $uid, $kto, $co, 'Na účet ti prišlo ' . mytn_rv_eur( $n ) . ' od správcu.', $text );
			$wpdb->query( 'COMMIT' ); // phpcs:ignore WordPress.DB
			return mytn_rv_eur( $n ) . ' je na účte.';
	}
	return $zle( 'Taký zásah stránka nepozná.' );
}

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( $wpdb->prefix . 'mytn_zasahy_rv', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );
