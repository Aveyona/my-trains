<?php
/**
 * My Trains: farmy proti nákaze. Hráč si kúpi farmu pri trati (tú istú môže mať každý) a tá mu odomkne tri misie, ktoré idú za sebou. Po tretej je farma natrvalo zachránená a zarába.
 * Tabuľka mytn_farmy: jeden riadok na hráča a farmu. Stĺpec hotove má jeden bit na misiu, zach = čas záchrany, zar = zarobené príjmom, prijem = deň poslednej výplaty.
 * Misie sú v data/misie-farmy.json a do nastavenia sa pridajú raz. Prvá farma nemá časový limit, preto sa v jej misiách meškanie neráta.
 * Druhá a tretia farma sa hrajú len vo dvojici: majiteľ farmy vedie vlak a druhý hráč je veterinár (includes/spolocne.php, úlohy veterinára prijíma includes/karci.php). Tretia farma má misie na čas.
 * Nákaza 0 až 100 (počíta ju src/farmy-misia.js): pod 50 plná odmena, 50 až 99 polovica, pri 100 sa misia nepodarila.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Farmy: n názov, st stanica, lo a la stred budov, cena, prijem € za deň po záchrane, hraci = najmenej hráčov, m = misie po poradí, cas = limity misií v minútach (rovnaké sú v src/farmy-misia.js) alebo 0, pred = čo má veterinár urobiť ešte pred odchodom. */
const MYTN_FARMY = array(
	'agat' => array( 'n' => 'Agátový dvor', 'st' => 'Zemianska Olča', 'lo' => 17.85344, 'la' => 47.80661, 'cena' => 60000, 'prijem' => 1000, 'hraci' => 1, 'cas' => 0, 'm' => array( 'hfarma1', 'hfarma2', 'hfarma3' ) ),
	'topol' => array( 'n' => 'Topoľový majer', 'st' => 'Čata', 'lo' => 18.64685, 'la' => 47.95268, 'cena' => 90000, 'prijem' => 1500, 'hraci' => 2, 'cas' => 0, 'm' => array( 'hfarma4', 'hfarma5', 'hfarma6' ), 'pred' => array( 'hfarma5' => 'pecat', 'hfarma6' => 'pecat' ) ),
	'cer' => array( 'n' => 'Cerový dvor', 'st' => 'Hajnáčka', 'lo' => 19.93, 'la' => 48.236, 'cena' => 120000, 'prijem' => 2000, 'hraci' => 2, 'cas' => array( 'hfarma7' => 45, 'hfarma8' => 80, 'hfarma9' => 155 ), 'm' => array( 'hfarma7', 'hfarma8', 'hfarma9' ), 'pred' => array( 'hfarma8' => 'vzorky', 'hfarma9' => 'stado' ) ),
);
const MYTN_FAR_MISIE_VER = 2; // zvýšiť, keď do data/misie-farmy.json pribudnú misie

/** spoločné číselné nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_FAR_CISLA = array(
	'opak' => array( 'Odmena za opakovanú misiu (%)', 0, 100, 25 ),
	'vsetky' => array( 'Jednorazová odmena za záchranu všetkých fariem (€)', 0, 10000000, 50000 ),
);

function mytn_far_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_farmy';
}

function mytn_farmy_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_far_tab();
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE $t (
  user_id bigint(20) unsigned NOT NULL,
  farma varchar(12) NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  hotove int(11) NOT NULL DEFAULT 0,
  zach bigint(20) unsigned NOT NULL DEFAULT 0,
  zar bigint(20) NOT NULL DEFAULT 0,
  prijem varchar(10) NOT NULL DEFAULT '',
  PRIMARY KEY  (user_id,farma)
) $c;" );
}

/** Nastavenie: zap, opak a pre každú farmu cena_ a prijem_ s jej kľúčom. */
function mytn_far_cisla() {
	$o = MYTN_FAR_CISLA;
	foreach ( MYTN_FARMY as $f => $q ) {
		$o[ 'cena_' . $f ]   = array( $q['n'] . ': cena (€)', 1, 100000000, $q['cena'] );
		$o[ 'prijem_' . $f ] = array( $q['n'] . ': denný príjem po záchrane (€)', 0, 1000000, $q['prijem'] );
	}
	return $o;
}

function mytn_far_nast() {
	$o = get_option( 'mytn_farmy_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ) );
	foreach ( mytn_far_cisla() as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

/** Farmy hráča podľa kľúča. */
function mytn_far_moje( $uid ) {
	global $wpdb;
	return $uid ? array_intersect_key( array_column( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_far_tab() . ' WHERE user_id = %d', $uid ) ), null, 'farma' ), MYTN_FARMY ) : array(); // phpcs:ignore WordPress.DB
}

/** Ku ktorej farme misia patrí: array( farma, poradie ) alebo null. */
function mytn_far_misia( $id ) {
	foreach ( MYTN_FARMY as $f => $q ) {
		$i = array_search( (string) $id, $q['m'], true );
		if ( false !== $i ) {
			return array( $f, $i );
		}
	}
	return null;
}

// ---------------------------------------------------------------- misie

/** Pridá misie do nastavenia raz; čo správca neskôr zmení alebo zmaže, ostane podľa neho. */
add_action( 'init', function () {
	$bola = (int) get_option( 'mytn_farmy_misie', 0 );
	if ( $bola >= MYTN_FAR_MISIE_VER ) {
		return;
	}
	update_option( 'mytn_farmy_misie', MYTN_FAR_MISIE_VER );
	$z = json_decode( (string) file_get_contents( MYTN_DIR . 'data/misie-farmy.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( is_array( $z ) ) {
		$z = mytn_misie_clean( $z );
		if ( $bola ) { // misie prvej farmy už boli pridané, čo z nich správca zmazal, sa nevráti
			$z['hlavne'] = array_diff_key( $z['hlavne'], array_flip( MYTN_FARMY['agat']['m'] ) );
			$z['bocne']  = array_filter( $z['bocne'], fn( $k ) => ! preg_match( '/^xfar[123]/', $k ), ARRAY_FILTER_USE_KEY );
		}
		$o            = mytn_misie_moje();
		$o['hlavne'] += $z['hlavne'];
		$o['bocne']  += $z['bocne'];
		update_option( 'mytn_misie_moje', $o, false );
	}
}, 20 );

/** Prečo hráč nesmie misiu prijať; prázdne = smie. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	$m = '' === $pre ? mytn_far_misia( $id ) : null;
	if ( ! $m ) {
		return $pre;
	}
	$q = MYTN_FARMY[ $m[0] ];
	$r = mytn_far_moje( $uid )[ $m[0] ] ?? null;
	if ( ! $r ) {
		return 'Odomkne sa kúpou farmy ' . $q['n'] . ' v Mojom biznise.';
	}
	return $m[1] && ! ( (int) $r->hotove >> ( $m[1] - 1 ) & 1 ) ? 'Najprv splň predchádzajúcu misiu tejto farmy.' : '';
}, 10, 3 );

/** Základná odmena: opakovaná misia dáva len časť. */
add_filter( 'mytn_misia_eur', function ( $eur, $uid, $id ) {
	$m = mytn_far_misia( $id );
	$r = $m ? mytn_far_moje( $uid )[ $m[0] ] ?? null : null;
	return $r && (int) $r->hotove >> $m[1] & 1 ? (int) round( $eur * mytn_far_nast()['opak'] / 100 ) : $eur;
}, 10, 3 );

/** Špeciálne misie v spoločnom zozname staníc. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H   = mytn_misie_moje()['hlavne'];
	$uid = get_current_user_id();
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$ma  = mytn_far_moje( $uid );
	$n   = mytn_far_nast();
	foreach ( MYTN_FARMY as $f => $q ) {
		foreach ( $q['m'] as $id ) {
			if ( empty( $H[ $id ]['zap'] ) ) {
				continue;
			}
			$e = (int) apply_filters( 'mytn_misia_eur', (int) $H[ $id ]['eur'], $uid, $id );
			$o[] = array( 'st' => $H[ $id ]['zac'], 'n' => $q['n'], 'kup' => isset( $ma[ $f ] ) ? null : array( 'farma', $f, (int) $n[ 'cena_' . $f ], 0 ), 'kde' => 'Hrať, Jazda online', 'typ' => 'specialna', 'm' => array( array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'], 'hraci' => $q['hraci'], 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) ) );
		}
	}
	return $o;
} );

/** Pri dokončení: misia farmy s nákazou ( f, i, nak, k = podiel odmeny, cas ) alebo null, keď misia k farme nepatrí. */
function mytn_far_ciel( $dat, $in, $uid = 0, $mes = 0, $now = 0 ) {
	$m = is_array( $dat ) ? mytn_far_misia( $dat['vl'] ?? '' ) : null;
	if ( ! $m ) {
		return null;
	}
	$n = isset( $in['nak'] ) ? mytn_cele( $in['nak'], 0, 100, 0 ) : 50; // hra, ktorá nákazu nepošle, dostane polovicu
	$q   = MYTN_FARMY[ $m[0] ];
	$po  = $q['cas'] && $mes > 0 ? 1 : 0; // po termíne
	$vet = $q['hraci'] > 1 ? mytn_far_veterinar( $uid, $now ) : 0;
	$sam = $q['hraci'] > 1 && ! ( $vet && mytn_karci_podiel( mytn_spol_meta( $uid ) ) > 0 ) ? 1 : 0; // veterinár odišiel alebo nič neurobil
	return array( 'f' => $m[0], 'i' => $m[1], 'nak' => $n, 'k' => $n < 50 && ! $po && ! $sam ? 1 : ( $n < 100 ? 0.5 : 0 ), 'cas' => $q['cas'] ? 1 : 0, 'po' => $po, 'sam' => $sam, 'vet' => $vet );
}

/** Zapíše splnenú misiu; po poslednej farmu zachráni. Vráti údaje na kartu. Volá sa po pripísaní odmeny. */
function mytn_far_hotova( $uid, $c ) {
	global $wpdb;
	$q   = MYTN_FARMY[ $c['f'] ];
	$t   = mytn_far_tab();
	$dar = 0;
	$vse = ( 1 << count( $q['m'] ) ) - 1;
	if ( ! $c['sam'] ) { // misiu pre dvoch, ktorú hráč dokončil sám, farma neráta
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET hotove = hotove | %d WHERE user_id = %d AND farma = %s", 1 << $c['i'], $uid, $c['f'] ) ); // phpcs:ignore WordPress.DB
	}
	$zach = 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET zach = %d WHERE user_id = %d AND farma = %s AND zach = 0 AND hotove = %d", time(), $uid, $c['f'], $vse ) ); // phpcs:ignore WordPress.DB
	if ( $zach && count( array_filter( mytn_far_moje( $uid ), fn( $x ) => $x->zach ) ) === count( MYTN_FARMY ) && mytn_na_ucet( $uid, mytn_far_nast()['vsetky'], 'farma', 'Záchrana všetkých fariem', 'farmy-vsetky-' . $uid ) ) {
		$dar = mytn_far_nast()['vsetky'];
		mytn_pripis( $uid, 0, 0, 0, false, 'farmar', false ); // odznak na Karte rušňovodiča
	}
	$r    = mytn_far_moje( $uid )[ $c['f'] ] ?? null;
	$h    = $r ? (int) $r->hotove : 0;
	$ma   = 0;
	foreach ( $q['m'] as $i => $x ) {
		$ma += $h >> $i & 1;
	}
	return array( 'n' => $q['n'], 'nak' => $c['nak'], 'pol' => $c['k'] < 1 ? 1 : 0, 'po' => $c['po'], 'sam' => $c['sam'], 'dar' => $dar, 'ma' => $ma, 'z' => count( $q['m'] ), 'zach' => $zach ? 1 : 0, 'prijem' => mytn_far_nast()[ 'prijem_' . $c['f'] ], 'cas' => $c['cas'], 'misie' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( $uid ), 'farmy' => mytn_far_hra( $uid ) );
}

/** Číslo hráča, ktorý ide s vodičom $uid ako veterinár, inak 0. */
function mytn_far_veterinar( $uid, $now ) {
	$d = mytn_spol( $uid, $now );
	return $d && 'veterinar' === $d['rola'] && $d['vodic'] === $uid ? (int) $d['s'] : 0;
}

/** Misie fariem, ktoré sa hrajú vo dvojici s veterinárom. */
function mytn_far_dvaja() {
	return array_merge( ...array_values( array_map( fn( $f ) => $f['hraci'] > 1 ? $f['m'] : array(), MYTN_FARMY ) ) );
}

/** Úlohy veterinára v misii po poradí: čo treba pred odchodom a potom kroky misie. */
function mytn_far_ulohy( $dat ) {
	$m = mytn_far_misia( $dat['vl'] ?? '' );
	$p = $m && MYTN_FARMY[ $m[0] ]['hraci'] > 1 ? MYTN_FARMY[ $m[0] ]['pred'][ $dat['vl'] ] ?? '' : null;
	return null === $p ? array() : array_merge( $p ? array( $p ) : array(), array_values( mytn_misia_kroky( $dat ) ) );
}

/** Prečo sa misia teraz nedá začať: misie pre dvoch potrebujú veterinára. Do ponuky misií táto podmienka nepatrí, tam sa misia ukáže vždy. */
function mytn_far_prijat( $uid, $id, $now ) {
	$m = mytn_far_misia( $id );
	return $m && MYTN_FARMY[ $m[0] ]['hraci'] > 1 && ! mytn_far_veterinar( $uid, $now ) ? 'Túto misiu nemôžeš hrať sám. Pozvi druhého hráča ako veterinára: Karta rušňovodiča, Spolujazdci, alebo klikni na hráča v Mape. Keď pozvánku prijme, spusti misiu znova.' : '';
}

/** Termín misie na čas v ms; ostatné misie si nechajú svoj $plan. Navyše sú 3 minúty na odchod zo stanice, ich hodiny ukazuje aj hra. */
function mytn_far_plan( $id, $chce, $now, $plan, $vmax = 0 ) {
	$m = mytn_far_misia( $id );
	$l = $m ? (int) round( ( MYTN_FARMY[ $m[0] ]['cas'][ $id ] ?? 0 ) * ( $vmax > 0 && $vmax < 80 ? 80 / $vmax : 1 ) ) * 60000 : 0; // rušeň pomalší ako 80 km/h má pomerne viac, rovnako limitMisie v src/farmy-misia.js
	return $l ? max( $now + $l, min( $now + $l + 180000, (int) $chce ) ) : $plan;
}

/** Denný príjem zo zachránených fariem, raz za deň po dokončenej jazde. Vráti pripísanú sumu. */
function mytn_far_prijem( $uid ) {
	global $wpdb;
	$den = wp_date( 'Y-m-d' );
	$n   = mytn_far_nast();
	$sum = 0;
	foreach ( mytn_far_moje( $uid ) as $f => $r ) {
		$e = $n[ 'prijem_' . $f ];
		if ( $r->zach && $e > 0 && $r->prijem !== $den && mytn_na_ucet( $uid, $e, 'farma', 'Denný príjem z farmy ' . MYTN_FARMY[ $f ]['n'], 'farma-' . $uid . '-' . $f . '-' . $den ) ) {
			$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_far_tab() . ' SET zar = zar + %d, prijem = %s WHERE user_id = %d AND farma = %s', $e, $den, $uid, $f ) ); // phpcs:ignore WordPress.DB
			$sum += $e;
		}
	}
	return $sum;
}

// ---------------------------------------------------------------- hra

/** Pre krajinu: ktoré farmy hráč má, 1 = v nákaze, 2 = zachránená. */
function mytn_far_hra( $uid ) {
	return (object) array_map( fn( $r ) => $r->zach ? 2 : 1, mytn_far_moje( $uid ) );
}

/** Všetky farmy pre Môj biznis. */
function mytn_far_stav( $uid ) {
	$n = mytn_far_nast();
	$R = mytn_far_moje( $uid );
	$H = mytn_misie_moje()['hlavne'];
	$V = array();
	foreach ( mytn_far_prehlad() as $r ) {
		$V[ $r->farma ][ (int) $r->cas . '.' . (int) $r->user_id ] = (int) $r->user_id;
	}
	$o = array();
	foreach ( MYTN_FARMY as $f => $q ) {
		$r   = $R[ $f ] ?? null;
		$v   = $V[ $f ] ?? array();
		ksort( $v, SORT_NATURAL );
		$m   = array();
		foreach ( $q['m'] as $i => $id ) {
			if ( isset( $H[ $id ] ) ) {
				$m[] = array( 'n' => $H[ $id ]['nazov'], 'zac' => $H[ $id ]['zac'], 'ciel' => $H[ $id ]['ciel'], 'eur' => (int) $H[ $id ]['eur'], 'min' => $q['cas'][ $id ] ?? 0, 'ok' => $r ? (int) $r->hotove >> $i & 1 : 0 );
			}
		}
		$o[] = array( 'id' => $f, 'n' => $q['n'], 'st' => $q['st'], 'lo' => $q['lo'], 'la' => $q['la'], 'hraci' => $q['hraci'], 'cena' => $n[ 'cena_' . $f ], 'prijem' => $n[ 'prijem_' . $f ], 'cas' => $q['cas'] ? 1 : 0, 'ja' => $r ? 1 : 0, 'v' => mytn_biz_majitelia( array_values( $v ), $uid ), 'zach' => $r && $r->zach ? 1 : 0, 'zar' => $r ? (int) $r->zar : 0, 'm' => $m );
	}
	return array( 'farmy' => $o, 'zap' => $n['zap'], 'opak' => $n['opak'], 'vsetky' => $n['vsetky'] );
}

function mytn_far_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$f   = is_string( $in['farma'] ?? null ) ? $in['farma'] : '';
	$n   = mytn_far_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'farma', $x, array( 'status' => $s ) );
	if ( 'stav' === ( $in['akcia'] ?? '' ) ) {
		return mytn_far_stav( $uid );
	}
	if ( 'kup' !== ( $in['akcia'] ?? '' ) ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	if ( ! $n['zap'] ) {
		return $zle( 'Kupovanie fariem je teraz vypnuté. To, čo máš, ostáva.' );
	}
	if ( ! isset( MYTN_FARMY[ $f ] ) ) {
		return $zle( 'Táto farma nie je v ponuke.' );
	}
	$e = $n[ 'cena_' . $f ];
	if ( (int) ( $in['cena'] ?? -1 ) !== $e ) {
		return $zle( 'Farma stojí ' . number_format( $e, 0, ',', ' ' ) . ' €. Potvrď kúpu znova.' );
	}
	if ( mytn_profil( $uid )['peniaze'] < $e ) {
		return $zle( 'Na účte nemáš dosť peňazí.' );
	}
	$sql = $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_far_tab() . ' (user_id, farma, plat, cas) VALUES (%d, %s, %d, %d)', $uid, $f, $e, time() );
	$ok  = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
	if ( false === $ok ) { // tabuľka po vydaní nevznikla
		mytn_farmy_install();
		$ok = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
	}
	if ( 1 !== (int) $ok ) {
		return isset( mytn_far_moje( $uid )[ $f ] ) ? $zle( 'Táto farma je už tvoja, nič sme ti nestrhli.' ) : $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
	}
	if ( ! mytn_zaplat( $uid, $e, 'farma', 'Kúpa farmy ' . MYTN_FARMY[ $f ]['n'] ) ) {
		$wpdb->delete( mytn_far_tab(), array( 'user_id' => $uid, 'farma' => $f ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		return $zle( 'Na účte nemáš dosť peňazí.' );
	}
	return mytn_far_stav( $uid ) + array( 'profil' => mytn_profil( $uid ), 'misie' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( $uid ), 'hra' => mytn_far_hra( $uid ) );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/farmy', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => 'mytn_far_rest' ) );
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( mytn_far_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

// ---------------------------------------------------------------- správca

/** Kúpené farmy všetkých hráčov pre administráciu, najnovšie prvé: farma, user_id, plat, cas (sekundy), hotove, zach, zar. */
function mytn_far_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT farma, user_id, plat, cas, hotove, zach, zar FROM ' . mytn_far_tab() . ' ORDER BY cas DESC, user_id, farma' ); // phpcs:ignore WordPress.DB
}

/** Prevedie farmu na iného hráča bez platby, aj s postupom misií a záchranou. Kto ju už má, druhú nedostane. Volá sa v transakcii. */
function mytn_far_admin_prevod( $f, $od, $komu ) {
	global $wpdb;
	if ( $komu < 1 || (int) $od === (int) $komu || ! get_userdata( $komu ) || isset( mytn_far_moje( $komu )[ $f ] ) ) {
		return false;
	}
	mytn_profil_zaloz( $komu );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE IGNORE ' . mytn_far_tab() . ' SET user_id = %d WHERE user_id = %d AND farma = %s', $komu, $od, $f ) ); // phpcs:ignore WordPress.DB
}

/** Zoberie farmu; s náhradou hráč dostane, čo zaplatil. Vráti array( podarilo sa, vrátené € ). Volá sa v transakcii. */
function mytn_far_admin_odober( $f, $uid, $nahrada ) {
	global $wpdb;
	$plat = $wpdb->get_var( $wpdb->prepare( 'SELECT plat FROM ' . mytn_far_tab() . ' WHERE user_id = %d AND farma = %s', $uid, $f ) ); // phpcs:ignore WordPress.DB
	if ( null === $plat || 1 !== (int) $wpdb->delete( mytn_far_tab(), array( 'user_id' => $uid, 'farma' => $f ), array( '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
		return array( false, 0 );
	}
	$e = $nahrada ? (int) $plat : 0;
	mytn_na_ucet( (int) $uid, $e, 'farma', 'Náhrada za farmu od správcu: ' . ( MYTN_FARMY[ $f ]['n'] ?? $f ) );
	return array( true, $e );
}

add_action( 'admin_post_mytn_far_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_far_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1 );
	foreach ( mytn_far_cisla() as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_farmy_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

/** Farmy v stránke Stavby hráčov: vypínač, cena, príjem a opakovanie. Odmeny misií sa menia v Misiách. */
function mytn_admin_farmy() {
	$n = mytn_far_nast();
	?>
		<h2>Farmy</h2>
		<p>Kúpa farmy odomkne jej misie proti nákaze. Druhú a tretiu farmu hrajú dvaja: majiteľ vedie vlak a druhý je veterinár. Po splnení všetkých troch misií je farma zachránená a zarába v deň, keď hráč dokončí jazdu. Odmeny misií sa menia na stránke Misie.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_far_nast">
			<?php wp_nonce_field( 'mytn_far_nast' ); ?>
			<p><label><input type="checkbox" name="zap" value="1" <?php checked( $n['zap'] ); ?>> Hráči môžu kupovať farmy. Po vypnutí im kúpené ostanú.</label></p>
			<table class="form-table">
				<?php foreach ( mytn_far_cisla() as $k => $q ) : ?>
				<tr><th><label for="f_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="f_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Uložiť farmy' ); ?>
		</form>
	<?php
}
