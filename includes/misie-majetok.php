<?php
/**
 * My Trains: misie areálov a dep na kúpu. Hráč ich vidí a hrá, až keď miesto vlastní, každú raz za deň. Jediné miesto, kde sa to rozhoduje; misie areálov si vlastnú kontrolu kúpy ani denného limitu nepíšu.
 * Väzba misia – miesto: pole mis ( zoznam id misií ) pri podniku v data/priemysel.json, pri rušňových depách riadok { "kľúč depa": ["id"] } v data/rdepa-misie.json. Id s predponou pd: je misia posunu z assets/posun-dvaja.json.
 * Tá istá misia môže byť pri viacerých miestach, potom stačí vlastniť jedno z nich.
 * Vo dvojici stačí, keď miesto vlastní ten, kto pozval. Denný pokus sa ráta vlastníkovi, pozvanému nie. Ráta sa len dokončená misia, deň sa mení o polnoci.
 * Kto má misiu dnes hotovú, je v user meta mytn_mj: id misie => deň ( Ymd ). Vlastník rozohratej misie je v jej údajoch pod kľúčom mj, preto ju predaj miesta nepreruší.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** id misie => miesta: array( druh priemysel alebo rdepo, id, n názov, cena, st stanica ) */
function mytn_mj_vazby() {
	static $V = null;
	if ( null !== $V ) {
		return $V;
	}
	$V = array();
	$n = mytn_prm_nast();
	foreach ( mytn_prm_miesta() as $id => $b ) {
		foreach ( (array) ( $b['mis'] ?? array() ) as $m ) {
			$V[ $m ][] = array( 'druh' => 'priemysel', 'id' => $id, 'n' => $b['n'], 'cena' => $n[ 'cena_' . $id ], 'st' => $b['st'] );
		}
	}
	$f = MYTN_DIR . 'data/rdepa-misie.json';
	$R = is_file( $f ) && function_exists( 'mytn_rdepa' ) ? json_decode( (string) file_get_contents( $f ), true ) : array(); // phpcs:ignore WordPress.WP.AlternativeFunctions
	$n = $R ? mytn_rdp_nast() : array();
	foreach ( array_intersect_key( (array) $R, $R ? mytn_rdepa() : array() ) as $id => $M ) {
		$b = mytn_rdepa()[ $id ];
		foreach ( (array) $M as $m ) {
			$V[ $m ][] = array( 'druh' => 'rdepo', 'id' => $id, 'n' => $b['n'], 'cena' => $n[ 'cena_' . $id ], 'st' => $b['st'] );
		}
	}
	return $V;
}

function mytn_mj_viazana( $id ) {
	return isset( mytn_mj_vazby()[ (string) $id ] );
}

/** Miesta hráča: array( 'priemysel:id' => 1 ). */
function mytn_mj_miesta( $uid ) {
	global $wpdb;
	$o = array();
	if ( $uid ) {
		foreach ( (array) $wpdb->get_col( $wpdb->prepare( 'SELECT podnik FROM ' . mytn_prm_tab() . ' WHERE user_id = %d', $uid ) ) as $x ) { // phpcs:ignore WordPress.DB
			$o[ 'priemysel:' . $x ] = 1;
		}
		foreach ( function_exists( 'mytn_rdp_tab' ) ? (array) $wpdb->get_col( $wpdb->prepare( 'SELECT rdepo FROM ' . mytn_rdp_tab() . ' WHERE user_id = %d', $uid ) ) : array() as $x ) { // phpcs:ignore WordPress.DB
			$o[ 'rdepo:' . $x ] = 1;
		}
	}
	return $o;
}

/** Vlastní hráč miesto, ktoré misiu odomyká? $M = mytn_mj_miesta(), keď sa pýtame na viac misií naraz. */
function mytn_mj_ma( $uid, $id, $M = null ) {
	$M = $M ?? mytn_mj_miesta( $uid );
	foreach ( mytn_mj_vazby()[ (string) $id ] ?? array() as $q ) {
		if ( isset( $M[ $q['druh'] . ':' . $q['id'] ] ) ) {
			return true;
		}
	}
	return false;
}

/** Kto hráča pozval do dvojice, v ktorej vedie vlak; inak 0. */
function mytn_mj_pozval( $uid ) {
	$now = (int) round( microtime( true ) * 1000 );
	return $uid && mytn_spol_znova( $uid, $now ) ? (int) mytn_spol( $uid, $now )['s'] : 0;
}

/** Všetko, čo treba vedieť o hráčovi, na jedno načítanie: p = kto ho pozval, P = miesta toho hráča, J = vlastné miesta. Pri zozname misií sa podáva ďalej, aby sa databáza nečítala pri každej misii. */
function mytn_mj_hrac( $uid ) {
	$p = mytn_mj_pozval( $uid );
	return array( 'p' => $p, 'P' => $p ? mytn_mj_miesta( $p ) : array(), 'J' => mytn_mj_miesta( $uid ) );
}

/** Na koho miesto hráč misiu hrá: ten, kto ho pozval, inak on sám; 0 = ani jeden miesto nevlastní. */
function mytn_mj_vlastnik( $uid, $id, $S = null ) {
	$S = $S ?? mytn_mj_hrac( $uid );
	return $S['p'] && mytn_mj_ma( $S['p'], $id, $S['P'] ) ? $S['p'] : ( mytn_mj_ma( $uid, $id, $S['J'] ) ? (int) $uid : 0 );
}

function mytn_mj_den() {
	return ( new DateTimeImmutable( 'now', function_exists( 'mytn_zona' ) ? mytn_zona() : wp_timezone() ) )->format( 'Ymd' );
}

/** Má vlastník misiu dnes hotovú? */
function mytn_mj_dnes( $vlastnik, $id ) {
	if ( 0 === strpos( $id, 'pd:' ) ) { // posun si splnené misie zapisuje sám, spolu s výplatou
		return mytn_pd_dnes( $vlastnik, substr( $id, 3 ), (int) round( microtime( true ) * 1000 ) );
	}
	$d = get_user_meta( $vlastnik, 'mytn_mj', true );
	return is_array( $d ) && mytn_mj_den() === (string) ( $d[ $id ] ?? '' );
}

/** Misia je v cieli: vlastníkovi sa zapíše dnešný pokus. */
function mytn_mj_zapis( $vlastnik, $id ) {
	if ( ! $vlastnik || ! ( mytn_mj_viazana( $id ) || 0 === strpos( $id, 'bm-' ) ) ) { // bm- = misia pod zemou, vlastníctvo bane stráži includes/bana-misie.php
		return;
	}
	wp_cache_delete( $vlastnik, 'user_meta' ); // vlastník môže byť druhý hráč, ktorého údaje sa práve menili
	$den = mytn_mj_den();
	$d   = get_user_meta( $vlastnik, 'mytn_mj', true );
	update_user_meta( $vlastnik, 'mytn_mj', array( $id => $den ) + array_filter( is_array( $d ) ? $d : array(), fn( $x ) => (string) $x === $den ) );
}

/** Názvy miest, ktoré misiu odomykajú: „A“ alebo „B“. */
function mytn_mj_kde( $id ) {
	return implode( ' alebo ', array_map( fn( $q ) => '„' . $q['n'] . '“', mytn_mj_vazby()[ $id ] ?? array() ) );
}

/** Prečo hráč misiu teraz nesmie hrať, prázdne = smie alebo k žiadnemu miestu nepatrí. */
function mytn_mj_preco( $uid, $id, $S = null ) {
	$id = (string) $id;
	if ( ! mytn_mj_viazana( $id ) ) {
		return '';
	}
	$v = mytn_mj_vlastnik( $uid, $id, $S );
	if ( ! $v ) {
		return 'Misiu odomkne kúpa: ' . mytn_mj_kde( $id ) . '. Nájdeš to v časti Moje impérium.';
	}
	return mytn_mj_dnes( $v, $id ) ? ( (int) $uid === $v ? 'Dnes si ju už splnil, znova pôjde po polnoci.' : 'Hráč, ktorý ťa pozval, ju má dnes už splnenú. Znova pôjde po polnoci.' ) : '';
}

/** Údaj do rozohratej misie: na koho miesto sa hrá. */
function mytn_mj_data( $uid, $id ) {
	$v = mytn_mj_viazana( $id ) ? mytn_mj_vlastnik( $uid, $id ) : 0;
	return $v ? array( 'mj' => $v ) : array();
}

/** Čo kúpiť, aby sa misia odomkla: tvar ako mytn_misie_kup(), najlacnejšie miesto. */
function mytn_mj_kup( $id ) {
	$V = mytn_mj_vazby()[ $id ] ?? array();
	usort( $V, fn( $a, $b ) => $a['cena'] <=> $b['cena'] );
	return $V ? array( $V[0]['druh'], $V[0]['id'], (int) $V[0]['cena'], 0 ) : null;
}

/** Misie, ktoré odomkne každé miesto, na jeho kartu: 'priemysel:id' => zoznam array( n názov, hraci, eur [ od, do ] ). Len tie, ktoré sú v hre. Pre všetkých hráčov je rovnaký, drží sa 10 minút, lebo zoznam misií staníc číta databázu veľakrát. */
function mytn_mj_karty() {
	$k = 'mytn_mj_karty_' . MYTN_VERSION;
	$o = get_transient( $k );
	if ( is_array( $o ) ) {
		return $o;
	}
	$o = array();
	foreach ( mytn_misie_stanic() as $s ) {
		foreach ( $s['m'] as $m ) {
			foreach ( mytn_mj_vazby()[ (string) ( $m['id'] ?? '' ) ] ?? array() as $q ) {
				$e = $m['eur'] ?? null;
				$o[ $q['druh'] . ':' . $q['id'] ][] = array( 'n' => $m['n'], 'hraci' => (int) ( $m['hraci'] ?? 1 ), 'eur' => is_array( $e ) ? $e : array( (int) $e, (int) $e ) );
			}
		}
	}
	set_transient( $k, $o, 600 );
	return $o;
}

/** Ponuka misií po kúpe alebo predaji miesta. */
function mytn_mj_ponuka( $uid ) {
	return array( 'hlavne' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( $uid ) );
}

/** Pre administráciu: id misie => koľko vlastníkov ju má dnes hotovú, bez skúšobných účtov. */
function mytn_mj_dnes_pocty() {
	global $wpdb;
	$o   = array();
	$den = mytn_mj_den();
	foreach ( (array) $wpdb->get_col( "SELECT meta_value FROM {$wpdb->usermeta} WHERE meta_key = 'mytn_mj'" . mytn_bez_testerov() ) as $r ) { // phpcs:ignore WordPress.DB
		$d = maybe_unserialize( $r );
		foreach ( is_array( $d ) ? $d : array() as $id => $x ) {
			if ( (string) $x === $den && mytn_mj_viazana( $id ) ) {
				$o[ $id ] = ( $o[ $id ] ?? 0 ) + 1;
			}
		}
	}
	$z = explode( '|', mytn_pd_kluc( 0, '', (int) round( microtime( true ) * 1000 ) ) )[0] . '|';
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT kluc FROM {$wpdb->prefix}mytn_posun_dvaja WHERE kluc LIKE %s", $wpdb->esc_like( $z ) . '%' ) . mytn_bez_testerov() ) as $k ) { // phpcs:ignore WordPress.DB
		$id = 'pd:' . explode( '|', $k, 3 )[2];
		if ( mytn_mj_viazana( $id ) ) { // odmena pozvaného má za názvom ešte vlastníka, tá sa neráta
			$o[ $id ] = ( $o[ $id ] ?? 0 ) + 1;
		}
	}
	return $o;
}
