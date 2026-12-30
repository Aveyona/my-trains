<?php
/**
 * My Trains: vlastné depá hráčov. Hráč si kúpi pozemok pri skutočnom depe (assets/pozemky.json), stavia naň objekty (data/depo-objekty.json) a vystavuje vlastné vozidlá.
 * Tabuľka mytn_pozemky má na pozemok najviac jeden riadok a na hráča najviac jeden z každého druhu stavby (zatiaľ len depo), stĺpec data je zoznam objektov { i, t, x, z, r, c, k, v }: číslo, druh, miesto v metroch od stredu pozemku,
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
  UNIQUE KEY hrac (user_id,druh)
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
	$zaklad = array( 'stavat' => 1, 'vidiet' => 1, 'ceny' => array(), 'promile' => 8, 'hala' => 60, 'sklad' => 10, 'vykup' => 70, 'spolu' => 15, 'c' => array(), 'bez' => array() );
	$o      = get_option( 'mytn_pozemky_nast', array() );
	$o      = array_merge( $zaklad, is_array( $o ) ? array_intersect_key( $o, $zaklad ) : array() );
	foreach ( mytn_poz_druhy() as $k => $d ) {
		$o['c'][ $k ] = isset( $o['c'][ $k ] ) ? (int) $o['c'][ $k ] : (int) $d['c'];
	}
	foreach ( mytn_poz_miesta() as $m ) {
		$o['ceny'][ $m['m'] ] = (int) ( $o['ceny'][ $m['m'] ] ?? $m['cena'] );
	}
	return $o;
}

/** Cena pozemku podľa miesta, starý pozemok bez prípojky má cenu svojho mesta. */
function mytn_poz_cena( $poz ) {
	return (int) ( mytn_poz_nast()['ceny'][ mytn_poz_miesta()[ $poz ]['m'] ?? '' ] ?? 0 );
}

const MYTN_POZ_NAJMENEJ = 500; // eur denne, toľko zarábala kancelária na starých lacných pozemkoch

/** Denný príjem z kancelárie v eurách: podiel zo zaplatenej ceny pozemku, aj po bezplatnom presune. Bez $plat z dnešnej ceny pozemku. Rovnaký výpočet je v denne() v src/depo-pravidla.js. */
function mytn_poz_denne( $poz, $plat = null ) {
	$pm = mytn_poz_nast()['promile'];
	return $pm > 0 ? max( MYTN_POZ_NAJMENEJ, (int) round( ( null === $plat ? mytn_poz_cena( $poz ) : (int) $plat ) * $pm / 1000 ) ) : 0;
}

/** Dá sa pozemok kúpiť? Staré pozemky bez prípojky (star) sa už nepredávajú. */
function mytn_poz_vponuke( $poz ) {
	$m = mytn_poz_miesta()[ $poz ] ?? null;
	return $m && empty( $m['star'] ) && ! in_array( $m['m'], mytn_poz_nast()['bez'], true );
}

/** Os prípojky je 14 m od stredu pozemku smerom k trati (rovnako v src/depo-pravidla.js). */
const MYTN_POZ_OS = 14;

/** Koľko metrov vedie prípojka vnútri pozemku: až do haly na jej osi, inak pred prvú prekážku. 0 = pozemok bez prípojky alebo ešte bez haly. */
function mytn_poz_kolaj( $O, $m ) {
	if ( empty( $m['od'] ) || ! in_array( 'hala', array_column( $O, 't' ), true ) ) {
		return 0;
	}
	$l = $m['w'] - 2;
	foreach ( $O as $o ) {
		if ( in_array( $o['t'], array( 'plot', 'plocha' ), true ) ) {
			continue;
		}
		$q = mytn_poz_rohy( $o );
		$z = array_column( $q, 1 );
		$x = array_map( fn( $b ) => $m['sm'] > 0 ? $b[0] + $m['w'] / 2 : $m['w'] / 2 - $b[0], $q );
		if ( min( $z ) >= MYTN_POZ_OS + 2.2 || max( $z ) <= MYTN_POZ_OS - 2.2 ) {
			continue;
		}
		$l = min( $l, 'hala' === $o['t'] && 0 === (int) $o['r'] % 180 && abs( $o['z'] - MYTN_POZ_OS ) < 0.3 ? max( $x ) - 2.5 : min( $x ) - 2 );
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
		$P[ $i ] = array_merge( $O[ $i ], array( 'x' => $m['sm'] > 0 ? $x - $m['w'] / 2 : $m['w'] / 2 - $x, 'z' => MYTN_POZ_OS, 'r' => 0 ) );
		if ( '' === mytn_poz_zle( $P, $m, mytn_poz_nast() ) && abs( mytn_poz_kolaj( $P, $m ) - $x - 10.5 ) < 0.2 ) {
			return $P;
		}
	}
	return $O;
}

/** Prípojky všetkých diep s halou pre hru: kód pozemku => metre vnútri pozemku. */
function mytn_poz_pripojky() {
	global $wpdb;
	$o = array();
	foreach ( mytn_poz_nast()['vidiet'] ? (array) $wpdb->get_results( 'SELECT poz, data FROM ' . mytn_poz_tab() . " WHERE skry = 0 AND data LIKE '%hala%'" ) : array() as $r ) { // phpcs:ignore WordPress.DB
		$l = mytn_poz_kolaj( mytn_poz_objekty( $r ), mytn_poz_miesta()[ $r->poz ] ?? array() );
		if ( $l ) {
			$o[ $r->poz ] = $l;
		}
	}
	return (object) $o;
}

/** Depo hráča alebo null. */
function mytn_poz_moje( $uid ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_poz_tab() . " WHERE user_id = %d AND druh = 'depo'", $uid ) ); // phpcs:ignore WordPress.DB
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
		if ( mytn_poz_ma( mytn_poz_moje( $u ), 'bunker' ) ) {
			return true;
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
		$r = $uid ? mytn_poz_moje( $uid ) : null;
		if ( $r ) {
			$n  = mytn_poz_nast();
			$k *= mytn_poz_ma( $r, 'hala' ) ? 1 - $n['hala'] / 100 : 1;
			$k *= mytn_poz_ma( $r, 'sklad' ) ? 1 - $n['sklad'] / 100 : 1;
		}
		$p[ $uid ] = $k;
	}
	return $p[ $uid ];
}

/** Denný príjem z kancelárie po dokončenej jazde online, najviac raz za deň. Vráti pripísané eurá. */
function mytn_poz_prijem( $uid ) {
	global $wpdb;
	$r   = mytn_poz_moje( $uid );
	$den = wp_date( 'Y-m-d' );
	$eur = $r ? mytn_poz_denne( $r->poz, $r->plat ) : 0;
	if ( ! $r || $eur <= 0 || $r->prijem === $den || ! mytn_poz_ma( $r, 'kanc' ) ) {
		return 0;
	}
	$wpdb->update( mytn_poz_tab(), array( 'prijem' => $den ), array( 'id' => (int) $r->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	if ( ! mytn_na_ucet( $uid, $eur, 'depo', 'Denný príjem z depa', 'depo-' . $uid . '-' . $den ) ) { // kľúč s dňom nepustí druhú výplatu ani po predaji a novej kúpe
		return 0;
	}
	$viac = mytn_poz_zivy( $r ) ? mytn_zivy( $eur, 0, $uid ) - $eur : 0;
	return $eur + ( $viac > 0 && mytn_na_ucet( $uid, $viac, 'depo', 'Depo využil živý hráč', 'depo-hraci-' . $uid . '-' . $den ) ? $viac : 0 );
}

/** Začal alebo skončil včera v stanici pri tomto depe dokončenú jazdu iný živý hráč? Skúšobné účty sa nerátajú. */
function mytn_poz_zivy( $r ) {
	global $wpdb;
	$i = array_search( mytn_poz_miesta()[ $r->poz ]['m'] ?? '', array_column( mytn_stanice_siet(), 0 ), true );
	return false !== $i && null !== $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE stav = 'hotova' AND koniec >= %d AND koniec < %d AND (zac = %d OR ciel = %d) AND user_id <> %d" . mytn_bez_testerov() . ' LIMIT 1', mytn_polnoc( 1 ), mytn_polnoc(), $i, $i, $r->user_id ) ); // phpcs:ignore WordPress.DB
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
	if ( count( $O ) > $n['spolu'] ) {
		return 'Na tento pozemok sa zmestí najviac ' . $n['spolu'] . ' objektov.';
	}
	foreach ( array_count_values( array_column( $O, 't' ) ) as $k => $p ) {
		if ( $p > $D[ $k ]['max'] ) {
			return $D[ $k ]['n'] . ': najviac ' . $D[ $k ]['max'] . '.';
		}
	}
	$R = array();
	foreach ( $O as $o ) {
		if ( 'plot' === $o['t'] ) {
			continue;
		}
		$q = mytn_poz_rohy( $o );
		foreach ( $q as $b ) {
			if ( abs( $b[0] ) > $m['w'] / 2 + 0.01 || abs( $b[1] ) > $m['h'] / 2 + 0.01 ) {
				return $D[ $o['t'] ]['n'] . ' je mimo pozemku.';
			}
		}
		foreach ( $R as $s ) {
			if ( ( 'plocha' === $s[0] ) === ( 'plocha' === $o['t'] ) && mytn_poz_kryje( $q, $s[1] ) ) {
				return $D[ $o['t'] ]['n'] . ' a ' . $D[ $s[0] ]['n'] . ' stoja cez seba.';
			}
		}
		$R[] = array( $o['t'], $q );
	}
	return '';
}

/** Meno majiteľa pre ostatných hráčov. */
function mytn_poz_meno( $uid ) {
	$u = get_userdata( $uid );
	return $u ? mytn_text_von( $u->display_name, 40 ) : '';
}

/** Vlastné depo pre hru. */
function mytn_poz_von( $r ) {
	return $r ? array( 'poz' => $r->poz, 'nazov' => $r->nazov, 'rev' => (int) $r->rev, 'plat' => (int) $r->plat, 'skry' => (int) $r->skry, 'dnes' => $r->prijem === wp_date( 'Y-m-d' ), 'o' => mytn_poz_objekty( $r ) ) : null;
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
		$o[] = array( 'p' => $r->poz, 'n' => $r->nazov, 'm' => mytn_poz_meno( (int) $r->user_id ), 'o' => array_map( fn( $q ) => array( $q['t'], $q['x'], $q['z'], $q['r'], array_values( array_intersect( $q['v'] ?? array(), $mam ) ) ), $O ), 'k' => mytn_poz_kolaj( $O, mytn_poz_miesta()[ $r->poz ] ?? array() ) );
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

/** Stav obrazovky Môj biznis. */
function mytn_poz_stav( $uid ) {
	global $wpdb;
	$R = (array) $wpdb->get_results( 'SELECT poz, user_id FROM ' . mytn_poz_tab() ); // phpcs:ignore WordPress.DB
	return array( 'ja' => mytn_poz_von( mytn_poz_moje( $uid ) ), 'obs' => array_column( $R, 'poz' ), 'maj' => (object) array_map( fn( $u ) => mytn_poz_meno( (int) $u ), array_column( $R, 'user_id', 'poz' ) ), 'nast' => mytn_poz_nast(), 'zamok' => mytn_poz_zamknute( $uid ) ); // phpcs:ignore WordPress.DB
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
	$ok  = function () use ( $uid ) {
		mytn_poz_opravy( $uid, true );
		return mytn_poz_stav( $uid ) + array( 'profil' => mytn_profil( $uid ), 'garaz' => mytn_garaz_stav( $uid ) ) + ( function_exists( 'mytn_vojna_vlak' ) && mytn_vojna_vlak( $uid ) ? array( 'hlavne' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( $uid ) ) : array() ); // bunker otvára vojenské misie hneď, bez nového načítania hry
	};
	$eur = fn( $e ) => number_format( $e, 0, ',', ' ' ) . ' €';
	if ( 'stav' === $a ) {
		return mytn_poz_stav( $uid );
	}
	$r = mytn_poz_moje( $uid );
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
		if ( $r ) {
			return $zle( 'Depo už máš. Každý hráč môže mať jedno.' );
		}
		if ( ! $naz ) {
			return $zle( 'Napíš slušný názov depa, najviac 28 znakov.', 400 );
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
		return $ok();
	}

	if ( ! $r ) {
		return $zle( 'Zatiaľ nemáš depo.' );
	}

	if ( 'premenuj' === $a ) {
		if ( ! $naz ) {
			return $zle( 'Napíš slušný názov depa, najviac 28 znakov.', 400 );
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
			return $ok();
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
		$V   = mytn_poz_vozidla( $uid, array_filter( array_merge( array(), ...array_map( fn( $o ) => is_array( $o['v'] ?? null ) ? array_slice( $o['v'], 0, 6 ) : array(), array_filter( array_slice( (array) ( $in['o'] ?? array() ), 0, 60 ), 'is_array' ) ) ), 'is_string' ) );
		$O   = array();
		$zam = mytn_poz_zamknute( $uid );
		$e   = 0;
		foreach ( array_slice( (array) ( $in['o'] ?? array() ), 0, 60 ) as $o ) {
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
