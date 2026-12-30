<?php
/**
 * My Trains: sýpky hráčov. Hráč si kúpi skutočné obilné silo pri trati (data/sypky.json, vyrába ho tools/sypky.mjs) a dostane peniaze za každý vlak hráča, ktorý z neho dovezie obilie tam, kde sa naozaj vykladá.
 * Zásoba bráni zneužitiu: v sile je najviac `zasoba` vlakov a jeden sa dopĺňa každých `dopln` hodín. Stĺpec od = čas, od ktorého sa zásoba ráta: vlakov je toľko, koľkokrát sa `dopln` zmestí medzi od a teraz.
 * Odvezený vlak posunie od jedným príkazom, takže dva vlaky naraz nemôžu vziať tú istú zásobu. O náklade rozhoduje server: stanica sila, cieľ, vozne na obilie, dokončená nakládka a overený príchod misie.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** číselné nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_SYP_CISLA = array(
	'cena'   => array( 'Cena sila (€)', 1, 100000000, 50000 ),
	'vlak'   => array( 'Základný zárobok majiteľa za odvezený vlak (€)', 0, 1000000, 800 ),
	'zasoba' => array( 'Koľko vlakov sa zmestí do sila', 1, 100, 3 ),
	'dopln'  => array( 'Jeden vlak obilia pribudne každých (hodín)', 1, 720, 8 ),
	'jazdec' => array( 'Rušňovodič dostane k odmene navyše (%)', 0, 100, 10 ),
	'najviac' => array( 'Najviac síl pre jedného hráča', 1, 100, 2 ),
	'vykup'  => array( 'Pri predaji sa vráti (%)', 0, 100, 50 ),
);

function mytn_syp_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_sypky';
}

function mytn_sypky_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_syp_tab();
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE $t (
  st varchar(60) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  od bigint(20) unsigned NOT NULL DEFAULT 0,
  zar bigint(20) NOT NULL DEFAULT 0,
  vlaky int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (st),
  KEY hrac (user_id)
) $c;" );
	dbDelta( "CREATE TABLE {$t}_jazdy (
  misia bigint(20) unsigned NOT NULL,
  st varchar(60) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  kto bigint(20) unsigned NOT NULL,
  cas bigint(20) unsigned NOT NULL,
  eur int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (misia),
  KEY silo (st,cas)
) $c;" );
}

function mytn_syp_nast() {
	$o = get_option( 'mytn_sypky_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ) );
	foreach ( MYTN_SYP_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	$n['nasob'] = mytn_biz_nasob();
	return $n;
}

/** s = silá podľa stanice, v = stanice, kde sa obilie vykladá. */
function mytn_syp_miesta() {
	static $m = null;
	if ( null === $m ) {
		$j = json_decode( (string) file_get_contents( MYTN_DIR . 'data/sypky.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$m = array( 's' => array_column( $j['s'] ?? array(), null, 'st' ), 'v' => $j['v'] ?? array() );
	}
	return $m;
}

function mytn_syp_silo( $st ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_syp_tab() . ' WHERE st = %s', $st ) ); // phpcs:ignore WordPress.DB
}

/** Koľko vlakov obilia je v sile teraz. */
function mytn_syp_zasoba( $r, $n ) {
	return max( 0, min( $n['zasoba'], intdiv( time() - (int) $r->od, $n['dopln'] * 3600 ) ) );
}

// ---------------------------------------------------------------- odvezený náklad

/** Údaj do misie pri prijatí: vlak vezie obilie zo stanice so silom tam, kde sa vykladá. Volá mytn_misia_rest( prijat ). */
function mytn_syp_misia( $druh, $co, $z, $c ) {
	$s = mytn_stanice_siet();
	$m = mytn_syp_miesta();
	return 'naklad' === $druh && 'obilie' === $co && isset( $s[ $z ], $s[ $c ], $m['s'][ $s[ $z ][0] ] ) && in_array( $s[ $c ][0], $m['v'], true ) ? array( 'sypka' => $s[ $z ][0] ) : array();
}

/**
 * Dokončená misia: ak viezla obilie z kúpeného sila, majiteľ dostane zárobok a rušňovodič príplatok. Volá sa po overení príchodu.
 * $hotova = nakládka bola dokončená, $eur = odmena rušňovodiča. Vráti null alebo array( silo, príplatok, je silo jeho, € pre majiteľa ).
 */
function mytn_syp_odviezol( $uid, $m, $dat, $hotova, $eur ) {
	global $wpdb;
	$st = is_array( $dat ) ? (string) ( $dat['sypka'] ?? '' ) : '';
	$r  = '' !== $st && $hotova && ! in_array( (int) $uid, mytn_testeri(), true ) ? mytn_syp_silo( $st ) : null;
	if ( ! $r ) {
		return null;
	}
	$p = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ), true ); // phpcs:ignore WordPress.DB
	if ( ! preg_grep( '/^(TDS|HAD)/', array_filter( (array) ( $p['voz'] ?? array() ), 'is_string' ) ) ) {
		return null; // vo vlaku nie je vozeň na obilie
	}
	$n   = mytn_syp_nast();
	$now = time();
	$t   = mytn_syp_tab();
	$krk = $n['dopln'] * 3600;
	$e   = mytn_zivy( $n['vlak'], $uid, $r->user_id );
	// jeden vlak zo zásoby; keď je silo prázdne alebo ho medzitým kúpil iný hráč, nič sa neplatí
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET od = GREATEST(od, %d) + %d, zar = zar + %d, vlaky = vlaky + 1 WHERE st = %s AND user_id = %d AND od <= %d", $now - $n['zasoba'] * $krk, $krk, $e, $st, $r->user_id, $now - $krk ) ) ) { // phpcs:ignore WordPress.DB
		return null;
	}
	$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$t}_jazdy (misia, st, user_id, kto, cas, eur) VALUES (%d, %s, %d, %d, %d, %d)", $m->id, $st, $r->user_id, $uid, $now, $e ) ); // phpcs:ignore WordPress.DB
	mytn_na_ucet( (int) $r->user_id, $e, 'sypka', 'Odvezené obilie: ' . $st, 'sypka-' . $m->id );
	$pr = (int) round( $eur * $n['jazdec'] / 100 );
	if ( ! mytn_na_ucet( $uid, $pr, 'jazda', 'Príplatok za obilie zo sila hráča: ' . $st, 'sypkaj-' . $m->id ) ) {
		$pr = 0;
	}
	return array( 'st' => $st, 'pr' => $pr, 'moje' => (int) $r->user_id === (int) $uid, 'eur' => $e );
}

// ---------------------------------------------------------------- správca

/** Kúpené silá pre administráciu: st, user_id, plat, cas (sekundy), zar, vlaky. */
function mytn_syp_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT st, user_id, plat, cas, zar, vlaky FROM ' . mytn_syp_tab() . ' ORDER BY st' ); // phpcs:ignore WordPress.DB
}

/** Posledné odvezené náklady zo sila od jeho kúpy súčasným majiteľom: kto, cas, eur. */
function mytn_syp_jazdy( $st, $kolko = 10 ) {
	global $wpdb;
	$r = mytn_syp_silo( $st );
	return $r ? (array) $wpdb->get_results( $wpdb->prepare( 'SELECT kto, cas, eur FROM ' . mytn_syp_tab() . '_jazdy WHERE st = %s AND user_id = %d AND cas >= %d ORDER BY cas DESC, misia DESC LIMIT %d', $st, $r->user_id, $r->cas, $kolko ) ) : array(); // phpcs:ignore WordPress.DB
}

/** Prevedie silo na iného hráča bez platby. Strop na hráča tu neplatí. */
function mytn_syp_admin_prevod( $st, $komu ) {
	global $wpdb;
	if ( $komu < 1 || ! get_userdata( $komu ) ) {
		return false;
	}
	mytn_profil_zaloz( $komu );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_syp_tab() . ' SET user_id = %d WHERE st = %s AND user_id <> %d', $komu, $st, $komu ) ); // phpcs:ignore WordPress.DB
}

/** Zoberie silo; s náhradou majiteľ dostane, čo zaplatil. Vráti array( podarilo sa, vrátené € ). */
function mytn_syp_admin_odober( $st, $nahrada ) {
	$r = mytn_syp_silo( $st );
	if ( ! $r || ! mytn_syp_zmaz( $r ) ) {
		return array( false, 0 );
	}
	$e = $nahrada ? (int) $r->plat : 0;
	mytn_na_ucet( (int) $r->user_id, $e, 'sypka', 'Náhrada za silo od správcu: ' . $st );
	return array( true, $e );
}

function mytn_syp_zmaz( $r ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_syp_tab() . ' WHERE st = %s AND user_id = %d', $r->st, $r->user_id ) ); // phpcs:ignore WordPress.DB
}

// ---------------------------------------------------------------- hra

/** Všetky silá, verejné: st stanica, n názov, lo a la poloha, m meno majiteľa ('' = voľné), z zásoba vlakov (voľné silo nemá zásobu). */
function mytn_syp_vsetky() {
	$n = mytn_syp_nast();
	$K = array_column( mytn_syp_tab_riadky(), null, 'st' );
	$o = array();
	foreach ( mytn_syp_miesta()['s'] as $st => $q ) {
		$r   = $K[ $st ] ?? null;
		$o[] = $q + array( 'm' => $r ? ( mytn_poz_meno( (int) $r->user_id ) ?: 'Hráč' ) : '', 'z' => $r ? mytn_syp_zasoba( $r, $n ) : 0 );
	}
	return $o;
}

function mytn_syp_tab_riadky() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_syp_tab() ); // phpcs:ignore WordPress.DB
}

/** Stav pre hráča: ja = jeho silá s poslednými jazdami, sila = všetky, ciele = kam sa obilie vozí. */
function mytn_syp_stav( $uid ) {
	$n  = mytn_syp_nast();
	$ja = array();
	foreach ( mytn_syp_tab_riadky() as $r ) {
		if ( (int) $r->user_id === (int) $uid ) {
			$z    = mytn_syp_zasoba( $r, $n );
			$ja[] = array( 'st' => $r->st, 'plat' => (int) $r->plat, 'zar' => (int) $r->zar, 'vlaky' => (int) $r->vlaky, 'z' => $z, 'dalsi' => $z < $n['zasoba'] ? $n['dopln'] * 3600 - ( time() - (int) $r->od ) % ( $n['dopln'] * 3600 ) : 0, 'vykup' => mytn_syp_vykup( $r, $n ), 'j' => array_map( fn( $j ) => array( mytn_poz_meno( (int) $j->kto ) ?: 'Hráč', (int) $j->cas, (int) $j->eur ), mytn_syp_jazdy( $r->st, 5 ) ) );
		}
	}
	return array( 'ja' => $ja, 'sila' => mytn_syp_vsetky(), 'ciele' => mytn_syp_miesta()['v'], 'nast' => $n );
}

function mytn_syp_vykup( $r, $n ) {
	return (int) floor( $r->plat * $n['vykup'] / 100 );
}

function mytn_syp_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$st  = is_string( $in['st'] ?? null ) ? $in['st'] : '';
	$e   = (int) ( $in['cena'] ?? -1 );
	$n   = mytn_syp_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'sypka', $x, array( 'status' => $s ) );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	$ok  = fn() => mytn_syp_stav( $uid ) + array( 'profil' => mytn_profil( $uid ) );
	$moj = fn() => (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM ' . mytn_syp_tab() . ' WHERE user_id = %d', $uid ) ); // phpcs:ignore WordPress.DB
	$lim = 'Jeden hráč môže mať najviac ' . $n['najviac'] . ( $n['najviac'] < 2 ? ' silo.' : ( $n['najviac'] < 5 ? ' silá.' : ' síl.' ) );
	if ( 'stav' === $a ) {
		return mytn_syp_stav( $uid );
	}
	if ( 'kup' === $a ) {
		if ( ! $n['zap'] ) {
			return $zle( 'Kupovanie síl je teraz vypnuté. To, čo máš, ostáva a zarába ďalej.' );
		}
		if ( ! isset( mytn_syp_miesta()['s'][ $st ] ) ) {
			return $zle( 'Toto silo nie je v ponuke.' );
		}
		if ( $e !== $n['cena'] ) {
			return $zle( 'Silo stojí ' . $eur( $n['cena'] ) . '. Potvrď kúpu znova.' );
		}
		if ( $moj() >= $n['najviac'] ) {
			return $zle( $lim );
		}
		if ( mytn_profil( $uid )['peniaze'] < $e ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$now = time();
		$sql = $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_syp_tab() . ' (st, user_id, plat, cas, od) VALUES (%s, %d, %d, %d, %d)', $st, $uid, $e, $now, $now - $n['zasoba'] * $n['dopln'] * 3600 );
		$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		if ( false === $ok1 ) { // tabuľka po vydaní nevznikla
			mytn_sypky_install();
			$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		}
		if ( 1 !== (int) $ok1 ) {
			return mytn_syp_silo( $st ) ? $zle( 'Toto silo práve kúpil iný hráč, nič sme ti nestrhli.' ) : $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
		}
		$r = mytn_syp_silo( $st );
		if ( $moj() > $n['najviac'] ) { // až po zápise, aby strop platil aj pri dvoch kúpach naraz
			mytn_syp_zmaz( $r );
			return $zle( $lim );
		}
		if ( ! mytn_zaplat( $uid, $e, 'sypka', 'Kúpa sila: ' . $st ) ) {
			mytn_syp_zmaz( $r );
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		return $ok();
	}
	if ( 'predaj' === $a ) {
		$r = mytn_syp_silo( $st );
		if ( ! $r || (int) $r->user_id !== $uid ) {
			return $zle( 'Toto silo ti nepatrí.' );
		}
		if ( mytn_syp_vykup( $r, $n ) !== $e ) {
			return $zle( 'Za silo dostaneš ' . $eur( mytn_syp_vykup( $r, $n ) ) . '. Potvrď predaj znova.' );
		}
		if ( mytn_syp_zmaz( $r ) ) {
			mytn_na_ucet( $uid, $e, 'sypka', 'Predaj sila: ' . $st );
		}
		return $ok();
	}
	return $zle( 'Neznáma akcia.', 400 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/sypky', array(
		array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_syp_rest' ) ),
		array( 'methods' => 'GET', 'permission_callback' => '__return_true', 'callback' => 'mytn_syp_vsetky' ), // tabule s menom majiteľa vidia všetci
	) );
} );

add_action( 'deleted_user', function ( $uid ) { // silo zmazaného hráča je znova voľné
	global $wpdb;
	$wpdb->delete( mytn_syp_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );
