<?php
/**
 * My Trains: vlastné depá hráčov. Hráč si kúpi pozemok pri skutočnom depe (assets/pozemky.json), stavia naň objekty (data/depo-objekty.json) a vystavuje vlastné vozidlá.
 * Tabuľka mytn_pozemky má na pozemok najviac jeden riadok a hráč ich môže mať, koľko chce, stĺpec data je zoznam objektov { i, t, x, z, r, c, k, v }: číslo, druh, miesto v metroch od stredu pozemku,
 * otočenie v stupňoch, zaplatená cena, čas stavby v sekundách a kódy vystavených vozidiel. Peniaze, miesto aj cenu vždy overuje server, hra (src/moje-depo.js) robí tie isté kontroly len pre hráča vopred.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function mytn_poz_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_pozemky';
}

function mytn_pozemky_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_poz_tab();
	$c = $wpdb->get_charset_collate();
	if ( $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $wpdb->esc_like( $t ) ) ) && $wpdb->get_results( "SHOW INDEX FROM $t WHERE Key_name = 'hrac'" ) ) { // phpcs:ignore WordPress.DB
		$wpdb->query( "ALTER TABLE $t DROP INDEX hrac" ); // phpcs:ignore WordPress.DB -- do 1.0.4 mohol mať hráč len jeden pozemok, dbDelta kľúče neodstraňuje
	}
	dbDelta( "CREATE TABLE $t (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  poz varchar(8) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  druh varchar(12) NOT NULL DEFAULT 'depo',
  nazov varchar(60) NOT NULL DEFAULT '',
  data longtext NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  rev int(11) NOT NULL DEFAULT 1,
  skry tinyint(1) NOT NULL DEFAULT 0,
  prijem varchar(10) NOT NULL DEFAULT '',
  cas bigint(20) NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  UNIQUE KEY poz (poz),
  KEY majitel (user_id)
) $c;" );
}

/** Druhy objektov: kód => n názov, l dĺžka, w šírka, h výška, c cena, max počet, p popis. */
function mytn_poz_druhy() {
	static $d = null;
	if ( null === $d ) {
		$d = (array) json_decode( (string) file_get_contents( MYTN_DIR . 'data/depo-objekty.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	}
	return $d;
}

/** Pozemky: kód => miesto v metroch a na mape. */
function mytn_poz_miesta() {
	static $m = null;
	if ( null === $m ) {
		$j = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/pozemky.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$m = array_column( is_array( $j ) ? $j['p'] : array(), null, 'id' );
	}
	return $m;
}

/** Ceny, výhody a vypínače; správca ich mení na stránke Stavby hráčov. */
function mytn_poz_nast() {
	$zaklad = array( 'stavat' => 1, 'vidiet' => 1, 'ceny' => array(), 'hala' => 60, 'sklad' => 10, 'vykup' => 70, 'stavieb' => 40, 'pct' => 100, 'c' => array(), 'bez' => array() );
	$o      = get_option( 'mytn_pozemky_nast', array() );
	if ( is_array( $o ) && ! isset( $o['pct'] ) ) {
		unset( $o['ceny'] ); // ceny uložené pred zdražením pozemkov 31. 12. 2026
	}
	$o      = array_merge( $zaklad, is_array( $o ) ? array_intersect_key( $o, $zaklad ) : array() );
	foreach ( mytn_poz_druhy() as $k => $d ) {
		$o['c'][ $k ] = isset( $o['c'][ $k ] ) ? (int) $o['c'][ $k ] : (int) $d['c'];
	}
	foreach ( mytn_poz_miesta() as $m ) {
		if ( ! empty( $m['nv'] ) ) {
			continue; // nové pozemky majú cenu v údajoch a mení ich spoločné percento
		}
		$o['ceny'][ $m['m'] ] = (int) ( $o['ceny'][ $m['m'] ] ?? $m['cena'] );
	}
	return $o;
}

/** Cena pozemku podľa miesta, starý pozemok bez prípojky má cenu svojho mesta. */
function mytn_poz_cena( $poz ) {
	$m = mytn_poz_miesta()[ $poz ] ?? null;
	$n = mytn_poz_nast();
	return ! $m ? 0 : ( ! empty( $m['nv'] ) ? (int) round( $m['cena'] * $n['pct'] / 100 ) : (int) ( $n['ceny'][ $m['m'] ] ?? 0 ) );
}

/** Dá sa pozemok kúpiť? Staré pozemky bez prípojky (star) sa už nepredávajú. */
function mytn_poz_vponuke( $poz ) {
	$m = mytn_poz_miesta()[ $poz ] ?? null;
	return $m && empty( $m['star'] ) && ! in_array( $m['m'], mytn_poz_nast()['bez'], true );
}

/**
 * Pozemok pri letisku (pole let = kľúč letiska) smie kúpiť len hráč s právom na tom letisku:
 * pri malom letisku a Liskovej 10 akcií, pri veľkom letisku jeho majiteľ. Vracia '' alebo dôvod pre hráča.
 */
function mytn_poz_let_brani( $uid, $m ) {
	$l = (string) ( $m['let'] ?? '' );
	if ( '' === $l || ! function_exists( 'mytn_let_riadok' ) ) {
		return '';
	}
	if ( function_exists( 'mypl_akcie_je' ) && mypl_akcie_je( $l ) ) {
		return mypl_akcie_ma( $uid, $l, 'pozemok' ) ? '' : 'Pozemok pri tomto letisku môže kúpiť len hráč, ktorý má ' . MYPL_AKC_PRAVA['pozemok'] . ' akcií tohto letiska. Akcie kúpiš na Mape v hre My Planes.';
	}
	return mytn_let_riadok( $l, $uid ) ? '' : 'Pozemok pri tomto letisku môže kúpiť len jeho majiteľ. Letisko kúpiš v časti Moje impérium.';
}

/** Os prípojky: metre od stredu pozemku smerom k trati (rovnako v src/depo-pravidla.js). */
function mytn_poz_os( $m ) {
	return (int) ( $m['os'] ?? 14 );
}

/** Najviac stavieb na pozemku podľa veľkosti: m malý, s stredný, v veľký. */
function mytn_poz_strop( $m, $n ) {
	return (int) round( $n['stavieb'] * array( 'm' => 1, 's' => 1.5, 'v' => 2 )[ $m['v'] ?? 'm' ] );
}

const MYTN_POZ_AUTA   = 8; // autá na parkovisko, zoznam AUTA je v src/depo-pravidla.js
const MYTN_POZ_MOTIVY = 8; // hotové motívy billboardov, zoznam je v src/billboard.js

/** Koľko metrov vedie prípojka vnútri pozemku: až do haly na jej osi, inak pred prvú prekážku. 0 = pozemok bez prípojky alebo ešte bez haly. */
function mytn_poz_kolaj( $O, $m ) {
	if ( empty( $m['od'] ) || ! in_array( 'hala', array_column( $O, 't' ), true ) ) {
		return 0;
	}
	$l  = $m['w'] - 2;
	$os = mytn_poz_os( $m );
	foreach ( $O as $o ) {
		if ( 'plot' === $o['t'] || 'tocna' === $o['t'] || ! empty( mytn_poz_druhy()[ $o['t'] ]['zem'] ) ) {
			continue; // cez točňu koľaj pokračuje
		}
		$q = mytn_poz_rohy( $o );
		$z = array_column( $q, 1 );
		$x = array_map( fn( $b ) => $m['sm'] > 0 ? $b[0] + $m['w'] / 2 : $m['w'] / 2 - $b[0], $q );
		if ( min( $z ) >= $os + 2.2 || max( $z ) <= $os - 2.2 ) {
			continue;
		}
		$l = min( $l, 'hala' === $o['t'] && 0 === (int) $o['r'] % 180 && abs( $o['z'] - $os ) < 0.3 ? max( $x ) - 2.5 : min( $x ) - 2 );
	}
	return round( max( 2, $l ), 1 );
}

/** Halu postaví na os prípojky, keď sa tam zmestí. */
function mytn_poz_zarovnaj( $O, $m ) {
	$i = array_search( 'hala', array_column( $O, 't' ), true );
	if ( empty( $m['od'] ) || false === $i ) {
		return $O;
	}
	for ( $x = 24.0; $x <= $m['w'] - 13; $x += 0.5 ) {
		$P       = $O;
		$P[ $i ] = array_merge( $O[ $i ], array( 'x' => $m['sm'] > 0 ? $x - $m['w'] / 2 : $m['w'] / 2 - $x, 'z' => mytn_poz_os( $m ), 'r' => 0 ) );
		if ( '' === mytn_poz_zle( $P, $m, mytn_poz_nast() ) && abs( mytn_poz_kolaj( $P, $m ) - $x - 10.5 ) < 0.2 ) {
			return $P;
		}
	}
	return $O;
}

/** Prípojky všetkých diep s halou pre hru: kód pozemku => metre vnútri pozemku, s točňou [ metre, 1 ]. */
function mytn_poz_pripojky() {
	global $wpdb;
	$o = array();
	foreach ( mytn_poz_nast()['vidiet'] ? (array) $wpdb->get_results( 'SELECT poz, data FROM ' . mytn_poz_tab() . " WHERE skry = 0 AND data LIKE '%hala%'" ) : array() as $r ) { // phpcs:ignore WordPress.DB
		$l = mytn_poz_kolaj( mytn_poz_objekty( $r ), mytn_poz_miesta()[ $r->poz ] ?? array() );
		if ( $l ) {
			$o[ $r->poz ] = mytn_poz_ma( $r, 'tocna' ) ? array( $l, 1 ) : $l;
		}
	}
	return (object) $o;
}

/** Všetky pozemky hráča od najstaršieho. */
function mytn_poz_vsetky_moje( $uid ) {
	global $wpdb;
	return (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_poz_tab() . " WHERE user_id = %d AND druh = 'depo' ORDER BY id", $uid ) ); // phpcs:ignore WordPress.DB
}

/** Pozemok hráča s kódom $poz, bez kódu jeho prvý; null = taký nemá. */
function mytn_poz_moje( $uid, $poz = '' ) {
	foreach ( mytn_poz_vsetky_moje( $uid ) as $r ) {
		if ( '' === $poz || $r->poz === $poz ) {
			return $r;
		}
	}
	return null;
}

function mytn_poz_objekty( $r ) {
	$o = $r ? json_decode( (string) $r->data, true ) : null;
	return is_array( $o ) ? $o : array();
}

/** Má depo hráča aspoň jeden objekt daného druhu? */
function mytn_poz_ma( $r, $druh ) {
	return in_array( $druh, array_column( mytn_poz_objekty( $r ), 't' ), true );
}

/** Má hráč pri svojom depe bunker, ktorý odomyká vojenské misie? Vo dvojici stačí bunker jedného, partner je id druhého hráča. */
function mytn_bunker_ma( $uid, $partner = 0 ) {
	foreach ( array_filter( array( (int) $uid, (int) $partner ), fn( $u ) => $u > 0 ) as $u ) {
		foreach ( mytn_poz_vsetky_moje( $u ) as $r ) {
			if ( mytn_poz_ma( $r, 'bunker' ) ) {
				return true;
			}
		}
	}
	return false;
}

/** Akú časť ceny opravy vlastného vozidla hráč platí: 1 bez haly, inak menej. Pamätá sa len počas jednej požiadavky, $znova ju po stavbe prepočíta. */
function mytn_poz_opravy( $uid, $znova = false ) {
	static $p = array();
	if ( $znova ) {
		unset( $p[ $uid ] );
	}
	if ( ! isset( $p[ $uid ] ) ) {
		$k = 1;
		$R = $uid ? mytn_poz_vsetky_moje( $uid ) : array();
		if ( $R ) { // ďalšia hala ani ďalší sklad na inom pozemku zľavu nezvýšia
			$n  = mytn_poz_nast();
			$ma = fn( $t ) => (bool) array_filter( $R, fn( $r ) => mytn_poz_ma( $r, $t ) );
			$k *= $ma( 'hala' ) ? 1 - $n['hala'] / 100 : 1;
			$k *= $ma( 'sklad' ) ? 1 - $n['sklad'] / 100 : 1;
		}
		$p[ $uid ] = $k;
	}
	return $p[ $uid ];
}

/** Rohy objektu na pozemku v metroch. */
function mytn_poz_rohy( $o ) {
	$d = mytn_poz_druhy()[ $o['t'] ];
	$a = deg2rad( $o['r'] );
	$r = array();
	foreach ( array( array( -1, -1 ), array( 1, -1 ), array( 1, 1 ), array( -1, 1 ) ) as $q ) {
		$x   = $q[0] * $d['l'] / 2;
		$z   = $q[1] * $d['w'] / 2;
		$r[] = array( $o['x'] + $x * cos( $a ) - $z * sin( $a ), $o['z'] + $x * sin( $a ) + $z * cos( $a ) );
	}
	return $r;
}

/** Prekrývajú sa dva otočené obdĺžniky? Dotyk sa nepočíta. */
function mytn_poz_kryje( $A, $B ) {
	foreach ( array( $A, $B ) as $P ) {
		for ( $i = 0; $i < 2; $i++ ) {
			$x = $P[ $i + 1 ][0] - $P[ $i ][0];
			$z = $P[ $i + 1 ][1] - $P[ $i ][1];
			$l = hypot( $x, $z );
			$f = fn( $q ) => ( $q[0] * $x + $q[1] * $z ) / $l;
			$a = array_map( $f, $A );
			$b = array_map( $f, $B );
			if ( max( $a ) <= min( $b ) + 0.05 || max( $b ) <= min( $a ) + 0.05 ) {
				return false;
			}
		}
	}
	return true;
}

/** Prečo sa takto postaviť nedá, '' = dá sa. */
function mytn_poz_zle( $O, $m, $n ) {
	$D = mytn_poz_druhy();
	$S = mytn_poz_strop( $m, $n );
	if ( count( $O ) > $S ) {
		return 'Na tento pozemok sa zmestí najviac ' . $S . ' stavieb.';
	}
	foreach ( array_count_values( array_column( $O, 't' ) ) as $k => $p ) {
		if ( $p > $D[ $k ]['max'] ) {
			return $D[ $k ]['n'] . ': najviac ' . $D[ $k ]['max'] . '.';
		}
	}
	$R = array();
	$V = array( 'm' => 0, 's' => 1, 'v' => 2 );
	foreach ( $O as $o ) {
		$d = $D[ $o['t'] ];
		if ( $V[ $d['mv'] ?? 'm' ] > $V[ $m['v'] ?? 'm' ] ) {
			return $d['n'] . ' sa zmestí len na ' . ( 'v' === $d['mv'] ? 'veľký pozemok.' : 'stredný a veľký pozemok.' );
		}
		if ( 'prijazd' === $o['t'] && empty( $m['pr'] ) ) {
			return 'K tomuto pozemku sa cesta priviesť nedá, v okolí nie je vhodná.';
		}
		if ( 'plot' === $o['t'] || 'prijazd' === $o['t'] ) { // patria celému pozemku
			continue;
		}
		if ( 'tocna' === $o['t'] ) { // pevné miesto na osi prípojky, 14 metrov za vjazdom (rovnako TOC_X v src/depo-pravidla.js)
			if ( empty( $m['od'] ) ) {
				return 'Točňu možno postaviť len na pozemku s koľajou z trate.';
			}
			$x = $m['sm'] > 0 ? 14 - $m['w'] / 2 : $m['w'] / 2 - 14;
			if ( abs( $x - $o['x'] ) > 0.01 || abs( mytn_poz_os( $m ) - $o['z'] ) > 0.01 || (int) $o['r'] ) {
				return 'Točňa môže stáť len na koľaji hneď za vjazdom.';
			}
		}
		$q = mytn_poz_rohy( $o );
		foreach ( $q as $b ) {
			if ( abs( $b[0] ) > $m['w'] / 2 + 0.01 || abs( $b[1] ) > $m['h'] / 2 + 0.01 ) {
				return $D[ $o['t'] ]['n'] . ' je mimo pozemku.';
			}
			if ( $d['h'] > 10 && empty( $d['pas'] ) && $b[1] > $m['h'] / 2 - 12 ) { // výhľad na návestidlá a priecestia
				return $d['n'] . ' je príliš blízko pri trati, vysoké stavby stoja aspoň 12 metrov od nej.';
			}
		}
		foreach ( $R as $s ) {
			if ( empty( $D[ $s[0] ]['zem'] ) === empty( $d['zem'] ) && mytn_poz_kryje( $q, $s[1] ) ) {
				return $D[ $o['t'] ]['n'] . ' a ' . $D[ $s[0] ]['n'] . ' stoja cez seba.';
			}
		}
		$R[] = array( $o['t'], $q );
	}
	return '';
}

/** Meno majiteľa pre ostatných hráčov. */
function mytn_poz_meno( $uid ) {
	$ja = get_current_user_id();
	if ( (int) $uid !== $ja && ( ! function_exists( 'mytn_biz_tajne' ) || mytn_biz_tajne( $ja ) ) ) {
		return ''; // kto čo vlastní, vidí len správca; hra napíše „Patrí inému hráčovi“
	}
	$u = get_userdata( $uid );
	return $u ? mytn_text_von( $u->display_name, 40 ) : '';
}

/** Vlastné depo pre hru. */
function mytn_poz_von( $r ) {
	return $r ? array( 'poz' => $r->poz, 'nazov' => $r->nazov, 'rev' => (int) $r->rev, 'plat' => (int) $r->plat, 'skry' => (int) $r->skry, 'o' => mytn_poz_objekty( $r ) ) : null;
}

/** Všetky depá pre krajinu, verejné: p pozemok, n názov, m majiteľ, o objekty [ druh, x, z, otočenie, vozidlá ]. Predané vozidlá sa vynechajú. */
function mytn_poz_vsetky() {
	global $wpdb;
	if ( ! mytn_poz_nast()['vidiet'] ) {
		return array();
	}
	$o = array();
	foreach ( (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_poz_tab() . ' WHERE skry = 0 ORDER BY id' ) as $r ) { // phpcs:ignore WordPress.DB
		$O   = mytn_poz_objekty( $r );
		$mam = mytn_poz_vozidla( (int) $r->user_id, array_merge( array(), ...array_column( $O, 'v' ) ) );
		$o[] = array( 'p' => $r->poz, 'n' => $r->nazov, 'm' => mytn_poz_meno( (int) $r->user_id ), 'o' => array_map( fn( $q ) => array_merge( array( $q['t'], $q['x'], $q['z'], $q['r'], array_values( array_intersect( $q['v'] ?? array(), $mam ) ) ), isset( $q['b'] ) ? array( $q['b'] ) : array() ), $O ), 'k' => mytn_poz_kolaj( $O, mytn_poz_miesta()[ $r->poz ] ?? array() ) );
	}
	return $o;
}

/** Ktoré z kódov sú vozidlá hráča. */
function mytn_poz_vozidla( $uid, $K ) {
	global $wpdb;
	$id = array_filter( array_unique( array_map( 'mytn_garaz_cislo', $K ) ) );
	$o  = array();
	foreach ( $id ? (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, rusen, typ FROM {$wpdb->prefix}mytn_garaz WHERE user_id = %d AND id IN (" . implode( ',', $id ) . ')', $uid ) ) : array() as $r ) { // phpcs:ignore WordPress.DB -- samé celé čísla
		$o[] = mytn_garaz_kod( $r );
	}
	return $o;
}

/** Stavby, ktoré hráč ešte nemôže kúpiť: v údajoch majú „rusen“ a taký vlastný rušeň v garáži nemá. Už postavené mu ostávajú. */
function mytn_poz_zamknute( $uid ) {
	global $wpdb;
	return array_keys( array_filter( mytn_poz_druhy(), fn( $d ) => ! empty( $d['rusen'] ) && ! $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_garaz WHERE user_id = %d AND rusen = 1 AND typ = %s LIMIT 1", $uid, $d['rusen'] ) ) ) ); // phpcs:ignore WordPress.DB
}

/** Stav obrazovky Môj biznis; $poz = pozemok, na ktorom hráč práve stavia. */
function mytn_poz_stav( $uid, $poz = '' ) {
	global $wpdb;
	$M = array_map( fn( $r ) => array( 'poz' => $r->poz, 'nazov' => $r->nazov, 'n' => count( mytn_poz_objekty( $r ) ) ), mytn_poz_vsetky_moje( $uid ) );
	$R = (array) $wpdb->get_results( 'SELECT poz, user_id FROM ' . mytn_poz_tab() ); // phpcs:ignore WordPress.DB
	return array( 'ja' => mytn_poz_von( mytn_poz_moje( $uid, $poz ) ?? mytn_poz_moje( $uid ) ), 'moje' => $M, 'obs' => array_column( $R, 'poz' ), 'maj' => (object) array_map( fn( $u ) => mytn_poz_meno( (int) $u ), array_column( $R, 'user_id', 'poz' ) ), 'nast' => mytn_poz_nast(), 'zamok' => mytn_poz_zamknute( $uid ) ); // phpcs:ignore WordPress.DB
}

/** Suma, ktorú hráč dostane za predaj celého depa. */
function mytn_poz_vykup( $r ) {
	return (int) round( ( $r->plat + array_sum( array_column( mytn_poz_objekty( $r ), 'c' ) ) ) * mytn_poz_nast()['vykup'] / 100 );
}

function mytn_poz_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$t   = mytn_poz_tab();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$n   = mytn_poz_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'pozemok', $x, array( 'status' => $s ) );
	$moj = is_string( $in['moj'] ?? null ) ? $in['moj'] : ''; // kód vlastného pozemku, ktorého sa akcia týka
	$ok  = function ( $p = '' ) use ( $uid, $moj ) {
		mytn_poz_opravy( $uid, true );
		return mytn_poz_stav( $uid, $p ? $p : $moj ) + array( 'profil' => mytn_profil( $uid ), 'garaz' => mytn_garaz_stav( $uid ) ) + ( function_exists( 'mytn_vojna_vlak' ) && mytn_vojna_vlak( $uid ) ? array( 'hlavne' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( $uid ) ) : array() ); // bunker otvára vojenské misie hneď, bez nového načítania hry
	};
	$eur = fn( $e ) => number_format( $e, 0, ',', ' ' ) . ' €';
	if ( 'stav' === $a ) {
		return mytn_poz_stav( $uid, $moj );
	}
	$r = mytn_poz_moje( $uid, $moj );
	if ( in_array( $a, array( 'kup', 'uloz' ), true ) && ! $n['stavat'] ) {
		return $zle( 'Stavanie diep je teraz vypnuté. To, čo máš postavené, ostáva.' );
	}
	$naz = trim( mytn_text_von( $in['nazov'] ?? '', 28 ) );

	if ( 'kup' === $a ) {
		$p = (string) ( $in['poz'] ?? '' );
		$m = mytn_poz_miesta()[ $p ] ?? null;
		if ( ! mytn_poz_vponuke( $p ) ) {
			return $zle( 'Tento pozemok nie je v ponuke.' );
		}
		if ( ! $naz ) {
			return $zle( 'Napíš slušný názov pozemku, najviac 28 znakov.', 400 );
		}
		$br = mytn_poz_let_brani( $uid, $m );
		if ( $br ) {
			return $zle( $br );
		}
		$c = mytn_poz_cena( $p );
		if ( (int) ( $in['cena'] ?? 0 ) !== $c ) {
			return $zle( 'Pozemok stojí ' . $eur( $c ) . '. Potvrď kúpu znova.' );
		}
		if ( mytn_profil( $uid )['peniaze'] < $c ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$je  = fn() => $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $t WHERE poz = %s", $p ) ); // phpcs:ignore WordPress.DB
		$zap = fn() => $wpdb->insert( $t, array( 'poz' => $p, 'user_id' => $uid, 'nazov' => $naz, 'data' => '[]', 'plat' => $c, 'cas' => time() ), array( '%s', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
		if ( $je() ) {
			return $zle( 'Tento pozemok práve kúpil iný hráč, nič sme ti nestrhli. Vyber si iný voľný.' );
		}
		if ( ! $zap() ) { // zapisuje sa pred platbou, pri chybe hráč o peniaze nepríde
			if ( $je() ) {
				return $zle( 'Tento pozemok práve kúpil iný hráč, nič sme ti nestrhli. Vyber si iný voľný.' );
			}
			mytn_pozemky_install(); // tabuľka po vydaní nevznikla alebo jej chýba stĺpec
			if ( ! $zap() ) {
				error_log( 'My Trains, pozemky: ' . $wpdb->last_error ); // phpcs:ignore WordPress.PHP.DevelopmentFunctions
				return $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
			}
		}
		if ( ! mytn_zaplat( $uid, $c, 'depo', 'Pozemok ' . $m['n'] ) ) {
			$wpdb->delete( $t, array( 'poz' => $p, 'user_id' => $uid ), array( '%s', '%d' ) ); // phpcs:ignore WordPress.DB
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		return $ok( $p );
	}

	if ( ! $r ) {
		return $zle( $moj ? 'Tento pozemok nie je tvoj.' : 'Zatiaľ nemáš pozemok.' );
	}

	if ( 'premenuj' === $a ) {
		if ( ! $naz ) {
			return $zle( 'Napíš slušný názov pozemku, najviac 28 znakov.', 400 );
		}
		$wpdb->update( $t, array( 'nazov' => $naz ), array( 'id' => (int) $r->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		return $ok();
	}

	if ( 'presun' === $a ) { // depo zo starého pozemku bez prípojky sa presunie zadarmo, zaplatená cena sa nemení
		$p = (string) ( $in['poz'] ?? '' );
		if ( empty( mytn_poz_miesta()[ $r->poz ]['star'] ) ) {
			return $zle( 'Toto depo už stojí na pozemku s prípojkou. Zadarmo sa presúva len zo starého pozemku.' );
		}
		if ( ! mytn_poz_vponuke( $p ) ) {
			return $zle( 'Tento pozemok nie je v ponuke.' );
		}
		$O = mytn_poz_zarovnaj( mytn_poz_objekty( $r ), mytn_poz_miesta()[ $p ] );
		if ( ! $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $t WHERE poz = %s", $p ) ) && 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET poz = %s, data = %s, rev = rev + 1 WHERE id = %d AND rev = %d", $p, wp_json_encode( $O ), $r->id, $r->rev ) ) ) { // phpcs:ignore WordPress.DB -- jedinečný kľúč poz nepustí dvoch hráčov na jedno miesto
			return $ok( $p );
		}
		return $zle( 'Tento pozemok práve obsadil iný hráč, tvoje depo ostalo na pôvodnom mieste. Vyber si iný voľný.' );
	}

	if ( 'predaj' === $a ) {
		$e = mytn_poz_vykup( $r );
		if ( (int) ( $in['cena'] ?? -1 ) !== $e ) {
			return $zle( 'Za depo dostaneš ' . $eur( $e ) . '. Potvrď predaj znova.' );
		}
		if ( 1 === (int) $wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE id = %d AND rev = %d", $r->id, $r->rev ) ) ) { // phpcs:ignore WordPress.DB
			mytn_na_ucet( $uid, $e, 'depo', 'Predaj depa' );
		}
		return $ok();
	}

	if ( 'uloz' === $a ) {
		if ( (int) ( $in['rev'] ?? 0 ) !== (int) $r->rev ) {
			return $zle( 'Depo sa medzitým zmenilo v inom okne. Otvor ho znova.' );
		}
		$mam = array_column( mytn_poz_objekty( $r ), null, 'i' );
		$dal = $mam ? max( array_keys( $mam ) ) + 1 : 1;
		$V   = mytn_poz_vozidla( $uid, array_filter( array_merge( array(), ...array_map( fn( $o ) => is_array( $o['v'] ?? null ) ? array_slice( $o['v'], 0, 6 ) : array(), array_filter( array_slice( (array) ( $in['o'] ?? array() ), 0, 200 ), 'is_array' ) ) ), 'is_string' ) );
		$inde = array(); // vozidlo vystavené na inom pozemku nemôže stáť aj tu
		foreach ( mytn_poz_vsetky_moje( $uid ) as $q ) {
			$inde = $q->id === $r->id ? $inde : array_merge( $inde, ...array_column( mytn_poz_objekty( $q ), 'v' ) );
		}
		$V   = array_diff( $V, $inde );
		$O   = array();
		$zam = mytn_poz_zamknute( $uid );
		$e   = 0;
		foreach ( array_slice( (array) ( $in['o'] ?? array() ), 0, 200 ) as $o ) {
			$d = is_array( $o ) && is_string( $o['t'] ?? null ) ? ( mytn_poz_druhy()[ $o['t'] ] ?? null ) : null;
			if ( ! $d ) {
				return $zle( 'Neznámy objekt.', 400 );
			}
			$i = (int) ( $o['i'] ?? 0 );
			$s = $mam[ $i ] ?? null;
			$x = array( 'i' => $s ? $i : $dal++, 't' => $o['t'], 'x' => round( (float) ( $o['x'] ?? 0 ), 2 ), 'z' => round( (float) ( $o['z'] ?? 0 ), 2 ), 'r' => ( mytn_cele( $o['r'] ?? 0, 0, 359 ) ), 'c' => $s ? (int) $s['c'] : (int) $n['c'][ $o['t'] ], 'k' => $s ? (int) ( $s['k'] ?? 0 ) : time() ); // k = kedy bol postavený, 0 = nezapísané
			if ( $s && $s['t'] !== $o['t'] ) {
				return $zle( 'Neznámy objekt.', 400 );
			}
			if ( ! $s && in_array( $o['t'], $zam, true ) ) {
				return $zle( $d['zamok'], 403 );
			}
			unset( $mam[ $i ] );
			$e += $s ? 0 : $x['c'];
			if ( 'kolaj' === $o['t'] ) {
				$x['v'] = array_values( array_slice( array_intersect( array_unique( (array) ( $o['v'] ?? array() ) ), $V ), 0, 4 ) );
				$V      = array_diff( $V, $x['v'] ); // jedno vozidlo stojí len na jednej koľaji
			}
			if ( ! empty( $d['auto'] ) && preg_match( '/^#(\d)$/', is_string( $o['b'] ?? null ) ? $o['b'] : '', $z ) && (int) $z[1] < MYTN_POZ_AUTA ) { // odparkované auto
				$x['b'] = $o['b'];
			}
			if ( ! empty( $d['txt'] ) ) { // billboard: '#číslo' motívu alebo krátky text, ktorý prejde kontrolou slušnosti
				$b = trim( is_string( $o['b'] ?? null ) ? $o['b'] : '' );
				$m = preg_match( '/^#(\d)$/', $b, $z ) && (int) $z[1] < MYTN_POZ_MOTIVY;
				if ( ! $m && '' !== $b && $b !== ( $s['b'] ?? '' ) ) {
					$b = trim( ltrim( mytn_text_von( $b, 40 ), '#' ) );
					if ( '' === $b ) {
						return $zle( 'Text na billboarde nie je slušný. Napíš iný, najviac 40 znakov.', 400 );
					}
				}
				$x['b'] = $b;
			}
			$O[] = $x;
		}
		foreach ( $mam as $o ) { // zbúrané objekty
			$e -= (int) round( $o['c'] * $n['vykup'] / 100 );
		}
		$ch = mytn_poz_zle( $O, mytn_poz_miesta()[ $r->poz ] ?? array( 'w' => 90, 'h' => 40 ), $n );
		if ( $ch ) {
			return $zle( $ch );
		}
		if ( (int) ( $in['cena'] ?? 0 ) !== $e ) {
			return $zle( 'Cena sa zmenila na ' . $eur( $e ) . '. Potvrď ju znova.' );
		}
		if ( ! mytn_zaplat( $uid, max( 0, $e ), 'depo', 'Stavba v depe' ) ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$ide = 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET data = %s, rev = rev + 1 WHERE id = %d AND rev = %d", wp_json_encode( $O ), $r->id, $r->rev ) ); // phpcs:ignore WordPress.DB
		mytn_na_ucet( $uid, $ide ? max( 0, -$e ) : max( 0, $e ), 'depo', $ide ? 'Zbúrané v depe' : 'Vrátená platba za stavbu' ); // vrátené za zbúrané, alebo celá platba, keď sa depo medzitým zmenilo
		return $ide ? $ok() : $zle( 'Depo sa medzitým zmenilo v inom okne. Otvor ho znova.' );
	}
	return $zle( 'Neznáma akcia.', 400 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/pozemky', array(
		array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => function_exists( 'mytn_rest_po_jednom' ) ? mytn_rest_po_jednom( $q, 'mytn_poz_rest' ) : mytn_poz_rest( $q ) ),
		array( 'methods' => 'GET', 'permission_callback' => '__return_true', 'callback' => 'mytn_poz_vsetky' ), // depá v krajine vidia všetci
	) );
} );

/** Texty na billboardoch, ktoré napísali hráči: id pozemku, číslo objektu, kód pozemku, hráč, text. */
function mytn_poz_texty() {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_poz_tab() . " WHERE data LIKE '%\"b\":%' ORDER BY id DESC" ) as $r ) { // phpcs:ignore WordPress.DB
		foreach ( mytn_poz_objekty( $r ) as $q ) {
			if ( ! empty( $q['b'] ) && ! preg_match( '/^#\d$/', $q['b'] ) ) {
				$o[] = array( 'id' => (int) $r->id, 'i' => (int) $q['i'], 'poz' => $r->poz, 'uid' => (int) $r->user_id, 'b' => $q['b'] );
			}
		}
	}
	return $o;
}

/** Zmaže text z billboardu. Zmaže sa len ten, ktorý správca videl. */
function mytn_poz_zmaz_text( $id, $i, $b, $kto ) {
	global $wpdb;
	$r = $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_poz_tab() . ' WHERE id = %d', $id ) ); // phpcs:ignore WordPress.DB
	$n = 0;
	$O = array_map( function ( $o ) use ( $i, $b, &$n ) {
		if ( (int) $o['i'] === $i && ( $o['b'] ?? '' ) === $b ) {
			$o['b'] = '';
			++$n;
		}
		return $o;
	}, mytn_poz_objekty( $r ) );
	if ( ! $n || 1 !== (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_poz_tab() . ' SET data = %s, rev = rev + 1 WHERE id = %d AND rev = %d', wp_json_encode( $O ), $id, $r->rev ) ) ) { // phpcs:ignore WordPress.DB
		return false;
	}
	if ( function_exists( 'mytn_rv_zapis' ) ) {
		mytn_rv_zapis( (int) $r->user_id, $kto, 'majetok', 'Správca zmazal text z tvojho billboardu, ' . ( mytn_poz_miesta()[ $r->poz ]['n'] ?? $r->poz ) . '.', 'Nevhodný text.' );
	}
	return true;
}
