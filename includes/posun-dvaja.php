<?php
/**
 * My Trains: posunová misia pre dvoch v konkrétnej stanici. Výhybkár vlastní podiel v stanici a stavia cestu, posunovač vedie rušeň, pripája a odstavuje vozne.
 * Stanice, úlohy a odmeny sú v assets/posun-dvaja.json. K = kroky úlohy: { a: vezmi | odstav, e: koľaj, n: počet vozňov }.
 * Každý krok: posunovač si vypýta cestu (zoznam výhybiek), výhybkár ju postaví, posunovač prácu dokončí a stojí. Pri zmene smeru si vypýta ďalšiu cestu, aj viackrát v jednom kroku.
 * Poradie, vlastníctvo, časy aj odmenu stráži server. Priebeh je v user meta mytn_pd u oboch hráčov spoločný: { id, st, p, v, i, f, od, t, r, c }; f = 0 čaká na žiadosť, 1 čaká na výhybkára, 2 cesta stojí,
 * t = začiatok kroku, r = poradie zmeny, c = pýtané výhybky [kľúč, hrana]. Kde stojí posunovač, je v mytn_pd_tu, mení sa každé dve sekundy.
 * Chyba (tvrdý náraz, vykoľajenie, výhybka prestavená pod vlakom) misiu ukončí bez odmeny. Odmenu má hráč v každej stanici najviac raz za deň.
 * Kľúč misie v súbore je názov stanice, alebo ľubovoľný text a stanica je v poli st. sam = 1: hrá ju jeden hráč, cesty si stavia hra. volna = 1: výhybkár nepotrebuje podiel v stanici.
 * Krok pusti (zvážny pahorok): posunovač tlačí vozne cez vrchol, výhybkár ich odvesí (pdpust), u = krok, v ktorom sú odvesené.
 * Hrať sa dá aj bez kurzu; kto má vlastný kurz (výhybkár výpravcu, posunovač preukaz rušňovodiča), dostane dvojnásobok.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PD_DO    = 5400000; // ms, najdlhšie trvanie misie
const MYTN_PD_KROK  = 12000;   // ms, najkratší krok
const MYTN_PD_BLIZO = 3000;    // m, ako ďaleko od stanice smie byť rušeň
const MYTN_PD_KURZ  = 2;       // koľkokrát vyššia odmena s kurzom
const MYTN_PD_CHYBY = array(
	'naraz' => 'Tvrdý náraz do vozňov. K vozňom sa ide najviac 5 km/h.',
	'kolaj' => 'Rušeň mal nehodu.',
	'vyh'   => 'Výhybka sa prestavila pod vlakom.',
	'cesta' => 'Rušeň prešiel bez postavenej cesty.',
	'cas'   => 'Koľaj nebola uvoľnená včas.',
	'pahorok' => 'Vozne išli cez pahorok príliš rýchlo a dole do seba tvrdo narazili.',
);

/** Tabuľka vyplatených misií: jeden riadok na hráča, stanicu a deň, preto sa odmena nedá vyplatiť dvakrát. */
function mytn_pd_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_posun_dvaja (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  kluc varchar(120) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  UNIQUE KEY kluc (kluc)
) {$wpdb->get_charset_collate()};" );
}

/** Misie podľa názvu stanice; hrať sa dajú len tie, ktoré majú kroky. */
function mytn_pd_misie() {
	static $m = null;
	if ( null === $m ) {
		$m = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/posun-dvaja.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$m = is_array( $m ) ? $m : array();
	}
	return $GLOBALS['mytn_pd_skuska'] ?? $m; // skúška si úlohy skráti, pozri tools/skusky/posun-dvaja.php
}

/** Misia rozohranej hry $d. Keď má viac podôb (pole var), jednu určí číslo hry; hl = koľaj a poradie hľadaného vozňa. */
function mytn_pd_hra( $d ) {
	$m = mytn_pd_misie()[ $d['st'] ] ?? null;
	if ( $m && ! empty( $m['var'] ) ) {
		$v       = $m['var'][ $d['id'] % count( $m['var'] ) ];
		$m['K']  = $v['K'];
		$m['hl'] = array( 'e' => $v['e'], 'p' => $v['p'] );
	}
	return $m;
}

/** Názov skutočnej stanice misie $st. */
function mytn_pd_st( $st ) {
	return mytn_pd_misie()[ $st ]['st'] ?? $st;
}

/** Vlastní hráč aspoň jedno percento stanice? Bez podielov (includes/podiely.php) nikto. Voľné misie podiel nepotrebujú. */
function mytn_pd_vlastni( $uid, $st ) {
	$m = mytn_pd_misie()[ $st ] ?? array();
	if ( mytn_mj_viazana( 'pd:' . $st ) ) { // misia areálu na kúpu
		return mytn_mj_ma( $uid, 'pd:' . $st );
	}
	if ( $uid > 0 && ( ! empty( $m['volna'] ) || ! empty( $m['sam'] ) ) ) {
		return true;
	}
	$st = mytn_pd_st( $st );
	return function_exists( 'mytn_pod_cisla' ) && $uid > 0 && count( mytn_pod_cisla( $st, $uid ) ) > 0;
}

function mytn_pd_kluc( $uid, $st, $now ) {
	return ( new DateTime( '@' . intdiv( $now, 1000 ) ) )->setTimezone( wp_timezone() )->format( 'Y-m-d' ) . '|' . $uid . '|' . $st;
}

/** Na čo sa zapíše dnešná odmena: pozvaný hráč ju má pri misii areálu zvlášť za každého vlastníka $v, svoj denný pokus tak neminie. */
function mytn_pd_ucet( $uid, $v, $st ) {
	return (int) $uid !== (int) $v && mytn_mj_viazana( 'pd:' . $st ) ? $st . '|' . (int) $v : $st;
}

/** Má hráč dnes odmenu z tejto stanice už vyplatenú? */
function mytn_pd_dnes( $uid, $st, $now ) {
	global $wpdb;
	return (bool) $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_posun_dvaja WHERE kluc = %s", mytn_pd_kluc( $uid, $st, $now ) ) ); // phpcs:ignore WordPress.DB
}

/** Posuny, ktoré hráč už niekedy splnil: stanica alebo kľúč misie => 1. */
function mytn_pd_hotove( $uid ) {
	global $wpdb;
	$o = array();
	foreach ( $uid ? (array) $wpdb->get_col( $wpdb->prepare( "SELECT kluc FROM {$wpdb->prefix}mytn_posun_dvaja WHERE user_id = %d", $uid ) ) : array() as $k ) { // phpcs:ignore WordPress.DB
		$o[ explode( '|', $k )[2] ?? '' ] = 1;
	}
	return $o;
}

/** Rozohraná misia hráča alebo null. Platí, len kým ju majú obaja rovnakú. */
function mytn_pd( $uid, $now ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_pd', true ), true );
	if ( ! is_array( $d ) || $now - $d['od'] > MYTN_PD_DO ) {
		return null;
	}
	$iny = json_decode( (string) get_user_meta( $d['p'] === $uid ? $d['v'] : $d['p'], 'mytn_pd', true ), true );
	return is_array( $iny ) && $iny['id'] === $d['id'] ? $d : null;
}

function mytn_pd_uloz( $d ) {
	foreach ( array( $d['p'], $d['v'] ) as $u ) {
		update_user_meta( $u, 'mytn_pd', wp_slash( wp_json_encode( $d ) ) ); // názov stanice má mäkčene
	}
}

function mytn_pd_zmaz( $d ) {
	foreach ( array( $d['p'], $d['v'] ) as $u ) {
		delete_user_meta( $u, 'mytn_pd' );
		delete_user_meta( $u, 'mytn_pd_tu' );
	}
}

/** Má hráč kurz na svoju prácu? Každému sa ráta jeho vlastný. */
function mytn_pd_kurz( $uid, $posunovac ) {
	return $posunovac ? mytn_vycvik_ma( $uid ) : mytn_vycvik( $uid, 'v' )['ok'] > 0;
}

/** Odmena hráča: eur, xp, kurz = má ho, eurk a xpk = koľko je to s kurzom. */
function mytn_pd_odmena( $uid, $posunovac, $m ) {
	if ( isset( $m['st'] ) ) { // misie s príbehom majú pevnú odmenu
		return array( 'p' => $posunovac ? 1 : 0, 'eur' => (int) $m['eur'], 'xp' => (int) $m['xp'], 'pevna' => 1 );
	}
	$k = mytn_pd_kurz( $uid, $posunovac );
	$n = $k ? MYTN_PD_KURZ : 1;
	return array( 'p' => $posunovac ? 1 : 0, 'eur' => $n * (int) $m['eur'], 'xp' => $n * (int) $m['xp'], 'kurz' => $k ? 1 : 0, 'eurk' => MYTN_PD_KURZ * (int) $m['eur'], 'xpk' => MYTN_PD_KURZ * (int) $m['xp'] );
}

/** Čo má hráč robiť teraz, jednou vetou. */
function mytn_pd_teraz( $d, $som_p, $krok ) {
	if ( 'najdi' === $krok['a'] ) {
		return $som_p ? 'Stoj a počkaj, kolega hľadá vozeň s liekmi.' : 'Choď pešo medzi koľaje a nájdi vozeň s liekmi.';
	}
	if ( 'rus' === $krok['a'] ) {
		return $krok['t'] . '.';
	}
	$co = 'vezmi' === $krok['a'] ? 'k vozňom' : 'na vyznačenú koľaj';
	if ( 0 === $d['f'] ) {
		return $som_p ? "Vypýtaj si cestu $co." : 'Počkaj, posunovač si vypýta cestu.';
	}
	if ( 1 === $d['f'] ) {
		return $som_p ? 'Stoj a počkaj, výhybkár ti stavia cestu.' : "Postav posunovačovi cestu $co.";
	}
	$n = (int) $krok['n'];
	if ( 'pusti' === $krok['a'] ) {
		return $som_p ? 'Tlač vozne krokom cez pahorok.' : 'Keď sú vozne na pahorku, odves ich.';
	}
	return $som_p ? ( 'vezmi' === $krok['a'] ? "Cesta je postavená. Choď k vozňom krokom a pripoj ich ($n)." : "Cesta je postavená. Odstav vozne ($n) a zastav." ) : 'Cesta je postavená. Nemeň výhybky, kým posunovač neskončí.';
}

/** Údaje pre hru alebo null. */
function mytn_pd_stav( $uid, $now ) {
	$d = mytn_pd( $uid, $now );
	$m = $d ? mytn_pd_hra( $d ) : null;
	if ( ! $m || ! isset( $m['K'][ $d['i'] ] ) ) {
		return null;
	}
	$p = $d['p'] === $uid;
	return array( 'id' => $d['id'], 'st' => mytn_pd_st( $d['st'] ), 'kl' => $d['st'], 'sam' => empty( $m['sam'] ) ? 0 : 1, 'noc' => empty( $m['noc'] ) ? 0 : 1, 'u' => $d['u'] ?? -1, 'P' => $m['P'] ?? null, 'rot' => $m['rot'] ?? null, 'hlad' => empty( $m['hlad'] ) ? 0 : 1, 'hl' => $p ? null : ( $m['hl'] ?? null ), 'n' => $m['n'], 'posunovac' => $p ? 1 : 0, 's' => $p ? $d['v'] : $d['p'], 'meno' => mytn_meno( $p ? $d['v'] : $d['p'] ), 'i' => $d['i'], 'z' => count( $m['K'] ), 'f' => $d['f'], 'r' => $d['r'], 'od' => $d['od'], 'c' => $d['c'], 'S' => $m['S'], 'K' => $m['K'], 'tu' => $p ? null : json_decode( (string) get_user_meta( $d['p'], 'mytn_pd_tu', true ), true ), 'ide' => $now - $d['od'], 'teraz' => mytn_pd_teraz( $d, $p, $m['K'][ $d['i'] ] ) ) + mytn_pd_odmena( $uid, $p, $m );
}

/** Zoznam dvojíc celých čísel od hráča, najviac 60; čokoľvek iné vynechá. */
function mytn_pd_dvojice( $x ) {
	$o = array();
	foreach ( is_array( $x ) ? array_slice( $x, 0, 60 ) : array() as $q ) {
		if ( is_array( $q ) && isset( $q[0], $q[1] ) && is_numeric( $q[0] ) && is_numeric( $q[1] ) ) {
			$o[] = array( (int) $q[0], (int) $q[1] );
		}
	}
	return $o;
}

/** Ponuka misií pre okno Posun vo dvojici. */
function mytn_pd_zoznam( $uid, $now ) {
	$o = array();
	foreach ( mytn_pd_misie() as $st => $m ) {
		if ( ! empty( $m['K'] ) ) {
			$o[] = array( 'st' => $st, 'stan' => mytn_pd_st( $st ), 'sam' => empty( $m['sam'] ) ? 0 : 1, 'volna' => empty( $m['volna'] ) ? 0 : 1, 'n' => $m['n'], 't' => $m['t'], 'kroky' => count( $m['K'] ), 'moja' => mytn_pd_vlastni( $uid, $st ) ? 1 : 0, 'dnes' => mytn_pd_dnes( $uid, $st, $now ) ? 1 : 0 ) + mytn_pd_odmena( $uid, false, $m );
		}
	}
	return $o;
}

/** Posun vo dvojici v spoločnom zozname misií staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$uz  = mytn_pd_hotove( $uid );
	foreach ( mytn_pd_zoznam( $uid, (int) round( microtime( true ) * 1000 ) ) as $q ) {
		$sam = $q['sam'];
		if ( $q['stan'] !== $q['st'] ) { // misie s príbehom, podiel v stanici nepotrebujú
			$o[] = array( 'st' => $q['stan'], 'n' => 'Nákladná stanica ' . $q['stan'], 'kto' => '', 'typ' => 'specialna', 'kde' => 'Hrať online, Príbehy staníc', 'm' => array( array( 'id' => 'pd:' . $q['st'], 'n' => $q['n'], 't' => $q['t'], 'hraci' => $sam ? 1 : 2, 'eur' => array( $q['eur'], $q['eur'] ), 'druh' => 'posun', 'kl' => $q['st'], 'sam' => $sam, 'hot' => isset( $uz[ $q['st'] ] ), 'dnes' => $q['dnes'], 'pod' => $q['dnes'] ? 'Dnes si ju už splnil, znova pôjde po polnoci.' : '' ) ) );
			continue;
		}
		$o[] = array( 'st' => $q['st'], 'n' => 'Posun vo dvojici', 'kto' => '', 'typ' => 'specialna', 'kde' => 'Hrať online, Príbehy staníc', 'nema' => ! $q['moja'], 'kup' => $q['moja'] ? null : mytn_misie_kup_podiel( $q['st'], 1 ), 'm' => array( array( 'id' => 'pd:' . $q['st'], 'n' => $q['n'], 't' => $q['t'], 'hraci' => 2, 'eur' => $q['eur'], 'druh' => 'posun', 'hot' => isset( $uz[ $q['st'] ] ), 'dnes' => $q['dnes'], 'pod' => $q['moja'] ? ( $q['dnes'] ? 'Dnes si ju už splnil, znova pôjde po polnoci.' : '' ) : 'Kúp si aspoň 1 % tejto stanice, alebo počkaj na pozvánku od majiteľa.' ) ) );
	}
	return $o;
} );

/** Stojí rušeň posunovača pri stanici? Vráti text chyby alebo ''. */
function mytn_pd_poloha( $d, $now ) {
	global $wpdb;
	$h = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $d['p'], $now - 40000 ) ), true ); // phpcs:ignore WordPress.DB
	if ( ! $h ) {
		return 'Posunovač teraz nie je v hre.';
	}
	foreach ( mytn_stanice_siet() as $s ) {
		if ( mytn_pd_st( $d['st'] ) === $s[0] ) {
			$m = hypot( ( $h['x'] - $s[1] / 1e7 ) * 73200, ( $h['y'] - $s[2] / 1e7 ) * 111200 );
			return $m > MYTN_PD_BLIZO ? 'Rušeň nie je v stanici ' . $s[0] . '.' : ( abs( $h['v'] ) > 0.3 ? 'Najprv zastav.' : '' );
		}
	}
	return 'Takúto stanicu server nepozná.';
}

/** Vyplatí hráčovi odmenu $o, v stanici raz za deň. Vráti, či ju dostal. */
function mytn_pd_vyplat( $uid, $st, $o, $now ) {
	global $wpdb;
	if ( mytn_cheat( $uid ) ) {
		return false;
	}
	$q = $wpdb->prepare( "INSERT IGNORE INTO {$wpdb->prefix}mytn_posun_dvaja (kluc, user_id, cas) VALUES (%s, %d, %d)", mytn_pd_kluc( $uid, $st, $now ), $uid, $now );
	$r = $wpdb->query( $q ); // phpcs:ignore WordPress.DB
	if ( false === $r ) { // tabuľka po vydaní nevznikla
		mytn_pd_install();
		$r = $wpdb->query( $q ); // phpcs:ignore WordPress.DB
	}
	if ( 1 !== (int) $r ) {
		return false;
	}
	mytn_pripis( $uid, $o['xp'], $o['eur'], 0, false, 'spolu', false );
	return true;
}

/**
 * Akcie: pdpozvi (výhybkár pozve posunovača: komu, st), pdano a pdnie (pozvanka), pdziadaj (posunovač chce cestu: sw), pdcesta (výhybkár ju postavil: sw),
 * pdkrok (posunovač prácu dokončil), pdchyba (typ), pdkoniec, pdstav a pdzoznam. Kroky posielajú id misie a poradie i, aby oneskorená správa nič nepokazila.
 */
function mytn_pd_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'pd', $t, array( 'status' => $s ) );
	};
	$a = $in['akcia'];
	$M = mytn_pd_misie();
	if ( 'pdzoznam' === $a ) {
		return array( 'misie' => array_values( array_filter( mytn_pd_zoznam( $uid, $now ), fn( $q ) => $q['moja'] || ! mytn_mj_viazana( 'pd:' . $q['st'] ) ) ), 'profil' => mytn_profil( $uid ) );
	}
	if ( 'pdstav' === $a ) { // hra sa pýta každé dve sekundy, posunovač pritom pošle, na ktorých koľajach stojí
		$d = mytn_pd( $uid, $now );
		if ( $d && $d['p'] === $uid && isset( $in['tu'] ) ) {
			update_user_meta( $uid, 'mytn_pd_tu', wp_json_encode( mytn_pd_dvojice( $in['tu'] ) ) );
		}
		return array( 'pd' => mytn_pd_stav( $uid, $now ) );
	}
	if ( 'pdsam' === $a ) { // misia pre jedného: posunovač aj výhybkár je ten istý hráč, cestu si stavia hra
		$st = (string) ( $in['st'] ?? '' );
		if ( empty( $M[ $st ]['K'] ) || empty( $M[ $st ]['sam'] ) ) {
			return $zle( 'Takúto misiu server nepozná.' );
		}
		if ( '' !== mytn_mj_preco( $uid, 'pd:' . $st ) ) {
			return $zle( mytn_mj_preco( $uid, 'pd:' . $st ) );
		}
		if ( mytn_pd( $uid, $now ) || mytn_spol( $uid, $now ) ) {
			return $zle( 'Už máš rozohranú inú misiu.' );
		}
		if ( array_filter( array( mytn_tresty( $uid, 0, $now )['s'] > $now, mytn_tresty( $uid, 0, $now )['pr'] ?? 0, mytn_tresty( $uid, 0, $now )['ps'] ?? 0 ) ) ) {
			return $zle( 'Preukaz máš pozastavený, posunovať teraz nemôžeš.', 403 );
		}
		mytn_pd_uloz( array( 'id' => (int) ( $now % 2000000000 ), 'st' => $st, 'p' => $uid, 'v' => $uid, 'i' => 0, 'f' => 2, 'od' => $now, 't' => $now, 'r' => 0, 'c' => array() ) );
		return array( 'ok' => true, 'pd' => mytn_pd_stav( $uid, $now ), 'bezodmeny' => mytn_pd_dnes( $uid, $st, $now ) ? 1 : 0 );
	}
	if ( 'pdpozvi' === $a ) {
		$komu = (int) ( $in['komu'] ?? 0 );
		$st   = (string) ( $in['st'] ?? '' );
		if ( empty( $M[ $st ]['K'] ) || ! empty( $M[ $st ]['sam'] ) ) {
			return $zle( 'V tejto stanici spoločný posun nie je.' );
		}
		if ( ! mytn_pd_vlastni( $uid, $st ) ) {
			return $zle( mytn_mj_viazana( 'pd:' . $st ) ? mytn_mj_preco( $uid, 'pd:' . $st ) : 'Výhybkár musí vlastniť podiel v stanici ' . mytn_pd_st( $st ) . '. Kúpiš ho v ponuke Moje impérium.' );
		}
		if ( $komu === $uid || ! get_userdata( $komu ) ) {
			return $zle( 'Tohto hráča nemožno pozvať.' );
		}
		if ( mytn_pd_dnes( $uid, $st, $now ) ) {
			return $zle( 'Odmenu z tejto stanice si dnes už dostal. Zajtra môžeš hrať znova.' );
		}
		foreach ( array( $uid, $komu ) as $u ) {
			if ( mytn_pd( $u, $now ) || mytn_spol( $u, $now ) ) {
				return $zle( 'Jeden z vás už s niekým hrá.' );
			}
		}
		if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_spravy WHERE od = %d AND komu = %d AND typ = 'pdpozvi' AND cas > %d", $uid, $komu, $now - 30000 ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Pozvánka už odišla, počkaj na odpoveď.' );
		}
		mytn_spol_sprava( $uid, $komu, 'pdpozvi', $st, -1, $now );
		return array( 'ok' => true );
	}
	if ( 'pdano' === $a || 'pdnie' === $a ) {
		$p = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_spravy WHERE id = %d AND komu = %d AND typ = 'pdpozvi' AND cas > %d", (int) ( $in['pozvanka'] ?? 0 ), $uid, $now - 900000 ) ); // phpcs:ignore WordPress.DB
		if ( ! $p || 1 !== (int) $wpdb->delete( $wpdb->prefix . 'mytn_spravy', array( 'id' => (int) $p->id ), array( '%d' ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Pozvánka už neplatí.' );
		}
		$v = (int) $p->od;
		if ( 'pdnie' === $a ) {
			mytn_spol_sprava( $uid, $v, 'pdnie', '', -1, $now );
			return array( 'ok' => true );
		}
		if ( array_filter( array( mytn_tresty( $uid, 0, $now )['s'] > $now, mytn_tresty( $uid, 0, $now )['pr'] ?? 0, mytn_tresty( $uid, 0, $now )['ps'] ?? 0 ) ) ) { // kurz netreba, ale pozastavený preukaz platí aj tu
			return $zle( 'Preukaz máš pozastavený, posunovať teraz nemôžeš.', 403 );
		}
		if ( empty( $M[ $p->text ]['K'] ) || ! mytn_pd_vlastni( $v, $p->text ) ) { // podiel mohol medzitým predať
			return $zle( mytn_mj_viazana( 'pd:' . $p->text ) ? 'Hráč, ktorý ťa pozval, už areál nevlastní.' : 'Výhybkár už v tejto stanici podiel nemá.' );
		}
		foreach ( array( $uid, $v ) as $u ) {
			if ( mytn_pd( $u, $now ) || mytn_spol( $u, $now ) ) {
				return $zle( 'Jeden z vás už s niekým hrá.' );
			}
		}
		mytn_pd_uloz( array( 'id' => (int) $p->id, 'st' => $p->text, 'p' => $uid, 'v' => $v, 'i' => 0, 'f' => 0, 'od' => $now, 't' => $now, 'r' => 0, 'c' => array() ) );
		mytn_spol_sprava( $uid, $v, 'pdano', $p->text, -1, $now );
		return array( 'ok' => true, 'pd' => mytn_pd_stav( $uid, $now ), 'bezodmeny' => mytn_pd_dnes( $uid, mytn_pd_ucet( $uid, $v, $p->text ), $now ) ? 1 : 0 );
	}
	$d = mytn_pd( $uid, $now );
	if ( ! $d || ( isset( $in['id'] ) && (int) $in['id'] !== $d['id'] ) ) {
		return $zle( 'Táto misia sa už skončila.' );
	}
	$ja_p = $d['p'] === $uid;
	$iny  = $ja_p ? $d['v'] : $d['p'];
	if ( 'pdkoniec' === $a || 'pdchyba' === $a ) {
		$t = 'pdchyba' === $a ? ( MYTN_PD_CHYBY[ $in['typ'] ?? '' ] ?? '' ) : 'Spoluhráč misiu ukončil.';
		if ( '' === $t ) {
			return $zle( 'Neznáma chyba.', 400 );
		}
		mytn_pd_zmaz( $d );
		if ( $iny !== $uid ) {
			mytn_spol_sprava( $uid, $iny, 'pdkoniec', $t, 'pdchyba' === $a ? 1 : 0, $now );
		}
		return array( 'ok' => true, 'pd' => null, 'preco' => 'pdchyba' === $a ? $t : '' );
	}
	$m = mytn_pd_hra( $d );
	if ( ! $m || ! isset( $m['K'][ $d['i'] ] ) || (int) ( $in['i'] ?? -1 ) !== $d['i'] ) {
		return $zle( 'Tento krok je už hotový.' );
	}
	if ( 'pdnasiel' === $a ) { // hľadač otvoril správny vozeň, posunovač môže ísť poň
		if ( $ja_p || 'najdi' !== $m['K'][ $d['i'] ]['a'] || (int) ( $in['e'] ?? 0 ) !== ( $m['hl']['e'] ?? -1 ) || $now - $d['t'] < MYTN_PD_KROK ) {
			return $zle( 'Tento vozeň nesedí.' );
		}
		++$d['i'];
		++$d['r'];
		$d['f'] = 0;
		$d['t'] = $now;
		$d['c'] = array();
		mytn_pd_uloz( $d );
		return array( 'ok' => true, 'pd' => mytn_pd_stav( $uid, $now ) );
	}
	if ( 'najdi' === $m['K'][ $d['i'] ]['a'] ) {
		return $zle( 'Najprv treba nájsť vozeň.' );
	}
	if ( 'pdpust' === $a ) { // výhybkár odvesil vozne na pahorku
		if ( $ja_p ) {
			return $zle( 'Vozne odvesuje výhybkár.' );
		}
		if ( 'pusti' !== $m['K'][ $d['i'] ]['a'] || 2 !== $d['f'] ) {
			return $zle( 'Teraz niet čo odvesiť.' );
		}
		if ( ( $d['u'] ?? -1 ) !== $d['i'] ) {
			$d['u'] = $d['i'];
			++$d['r'];
			mytn_pd_uloz( $d );
		}
		return array( 'ok' => true, 'pd' => mytn_pd_stav( $uid, $now ) );
	}
	$f = array( 'pdziadaj' => 0, 'pdcesta' => 1, 'pdkrok' => 2 )[ $a ] ?? -1;
	if ( $f < 0 ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	if ( ( 1 === $f ) === $ja_p ) {
		return $zle( 1 === $f ? 'Cestu stavia výhybkár.' : 'Toto robí posunovač.' );
	}
	if ( $f !== $d['f'] && ! ( 0 === $f && 2 === $d['f'] ) ) { // po ceste s úvraťou si posunovač vypýta ďalšiu
		return $zle( 2 === $f ? 'Cesta ešte nie je postavená.' : ( 1 === $f ? 'Posunovač si cestu ešte nevypýtal.' : 'O cestu si už požiadal.' ) );
	}
	if ( 1 !== $f ) { // vlak pri žiadosti aj na konci kroku stojí v stanici
		$x = mytn_pd_poloha( $d, $now );
		if ( $x ) {
			return $zle( $x );
		}
	}
	if ( 2 === $f && 'pusti' === $m['K'][ $d['i'] ]['a'] && ( $d['u'] ?? -1 ) !== $d['i'] ) {
		return $zle( 'Vozne ešte nie sú odvesené.' );
	}
	if ( 2 === $f && $now - $d['t'] < MYTN_PD_KROK ) {
		return $zle( 'Príliš rýchlo, skús to znova.' );
	}
	$do = (int) ( $m['K'][ $d['i'] ]['do'] ?? 0 );
	if ( 2 === $f && $do && $now - $d['od'] > ( $do + 15 ) * 1000 ) { // 15 s na oneskorenú správu
		return mytn_pd_rest( $uid, array( 'akcia' => 'pdchyba', 'typ' => 'cas' ), $now );
	}
	if ( 0 === $f ) {
		$d['c'] = mytn_pd_dvojice( $in['sw'] ?? null );
	} elseif ( 1 === $f ) {
		$ma = array_column( mytn_pd_dvojice( $in['sw'] ?? null ), 1, 0 );
		foreach ( $d['c'] as $q ) {
			if ( ( $ma[ $q[0] ] ?? -1 ) !== $q[1] ) {
				return $zle( 'Niektorá výhybka ešte nevedie správne.' );
			}
		}
	} else {
		++$d['i'];
		$d['c'] = array();
		$d['t'] = $now;
	}
	$d['f'] = empty( $m['sam'] ) ? ( $f + 1 ) % 3 : 2; // sám hráč na cestu nečaká
	++$d['r'];
	if ( isset( $m['K'][ $d['i'] ] ) ) {
		mytn_pd_uloz( $d );
		return array( 'ok' => true, 'pd' => mytn_pd_stav( $uid, $now ) );
	}
	mytn_pd_zmaz( $d );
	$o = array();
	foreach ( array_unique( array( $d['p'], $d['v'] ) ) as $u ) {
		$q       = mytn_pd_odmena( $u, $u === $d['p'], $m );
		$o[ $u ] = mytn_pd_vyplat( $u, mytn_pd_ucet( $u, $d['v'], $d['st'] ), $q, $now ) ? $q : array( 'eur' => 0, 'xp' => 0 ) + $q;
	}
	if ( $iny !== $uid ) {
		mytn_spol_sprava( $uid, $iny, 'pdhotovo', wp_json_encode( $o[ $iny ] ), -1, $now );
	}
	return array( 'ok' => true, 'pd' => null, 'hotovo' => $o[ $uid ], 'profil' => mytn_profil( $uid ) ) + ( mytn_mj_viazana( 'pd:' . $d['st'] ) ? mytn_mj_ponuka( $uid ) : array() );
}
