<?php
/**
 * My Trains: priemyselné podniky hráčov (oceliareň, rafinéria, automobilky, cementárne…). Zoznam aj s cenami je v data/priemysel.json, číta ho aj hra (src/sypky.js, src/biznis.js).
 * Ten istý podnik si môže kúpiť viac hráčov, každý za plnú cenu. Jeden hráč môže mať, koľko podnikov chce, aj všetky. Každý má svoj riadok, zásobu, zárobok aj predaj. Majiteľ dostane peniaze za každý vlak hráča, ktorý odvezie tovar z podniku ( von ) alebo mu dovezie surovinu ( dnu ). Za iného živého hráča je suma vyššia ( mytn_zivy v includes/biznis.php ).
 * Meniareň ( el ) nemá tovar, platí za každý vlak s elektrickým rušňom, ktorý prejde jej stanicou.
 * Zásoba bráni zneužitiu rovnako ako pri silách: najviac `zasoba` vlakov, jeden pribudne každých `dopln` hodín, stĺpec od = čas, od ktorého sa ráta.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** spoločné nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_PRM_CISLA = array(
	'zasoba'  => array( 'Koľko vlakov naraz podnik zvládne', 1, 100, 3 ),
	'dopln'   => array( 'Miesto pre ďalší vlak pribudne každých (hodín)', 1, 720, 8 ),
	'jazdec'  => array( 'Rušňovodič dostane k odmene navyše (%)', 0, 100, 10 ),
	'vykup'   => array( 'Pri predaji sa vráti (%)', 0, 100, 50 ),
);

/** Elektrické rušne a jednotky, ktoré jazdia pod trolejom 3 kV; rovnako SYSTEMY v src/napatie.js (stráži tools/skusky/priemysel.php). */
const MYTN_PRM_EL = array( '110', '130', '131', '140', '162', '163', '181', '183', '350', '361', '362', '363', '381', '383', '193', '1932', '1933', '1934', '1935', '460', '660', '661', '671' );

function mytn_prm_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_priemysel';
}

/** Do 0.615 mohol mať podnik len jeden hráč a kľúč tabuľky bol bez user_id. Kľúč sa vymení jedným príkazom, riadky ostanú; dbDelta primárny kľúč zmeniť nevie. */
function mytn_prm_kluc( $t, $kluc ) {
	global $wpdb;
	$je = array_column( (array) $wpdb->get_results( "SHOW INDEX FROM $t WHERE Key_name = 'PRIMARY'" ), 'Column_name' ); // phpcs:ignore WordPress.DB
	if ( $je && ! in_array( 'user_id', $je, true ) ) {
		$wpdb->query( "ALTER TABLE $t DROP PRIMARY KEY, ADD PRIMARY KEY  ($kluc)" ); // phpcs:ignore WordPress.DB
	}
}

function mytn_priemysel_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_prm_tab();
	$c = $wpdb->get_charset_collate();
	if ( $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $wpdb->esc_like( $t ) ) ) ) { // phpcs:ignore WordPress.DB
		mytn_prm_kluc( $t, 'podnik,user_id' );
	}
	if ( $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $wpdb->esc_like( $t . '_jazdy' ) ) ) ) { // phpcs:ignore WordPress.DB
		mytn_prm_kluc( $t . '_jazdy', 'misia,podnik,user_id' );
	}
	dbDelta( "CREATE TABLE $t (
  podnik varchar(30) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  od bigint(20) unsigned NOT NULL DEFAULT 0,
  zar bigint(20) NOT NULL DEFAULT 0,
  vlaky int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (podnik,user_id),
  KEY hrac (user_id)
) $c;" );
	dbDelta( "CREATE TABLE {$t}_jazdy (
  misia bigint(20) unsigned NOT NULL,
  podnik varchar(30) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  kto bigint(20) unsigned NOT NULL,
  cas bigint(20) unsigned NOT NULL,
  eur int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (misia,podnik,user_id),
  KEY podnik (podnik,cas)
) $c;" );
}

function mytn_prm_data() {
	static $m = null;
	if ( null === $m ) {
		$j = json_decode( (string) file_get_contents( MYTN_DIR . 'data/priemysel.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$m = array( 'p' => array_column( $j['p'] ?? array(), null, 'id' ), 'voz' => $j['voz'] ?? array() );
	}
	return $m;
}

/** id => n názov, st stanica, lo a la poloha, cena a vlak základné €, dnu a von druhy tovaru. */
function mytn_prm_miesta() {
	return mytn_prm_data()['p'];
}

function mytn_prm_polia() {
	$p = MYTN_PRM_CISLA;
	foreach ( mytn_prm_miesta() as $id => $b ) {
		$p[ 'cena_' . $id ] = array( $b['n'] . ': cena (€)', 1, 100000000, $b['cena'] );
		$p[ 'vlak_' . $id ] = array( $b['n'] . ': základný zisk za jeden vlak (€)', 0, 1000000, $b['vlak'] );
	}
	return $p;
}

/** Nastavenia: zap, spoločné čísla a pri každom podniku cena a vlak ( cena_ladce, vlak_ladce ). */
function mytn_prm_nast() {
	$o = get_option( 'mytn_priemysel_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ) );
	foreach ( mytn_prm_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

/** Podnik, ako ho vlastní hráč $uid, alebo null. */
function mytn_prm_riadok( $id, $uid ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_prm_tab() . ' WHERE podnik = %s AND user_id = %d', $id, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Kúpené podniky podľa id, pri každom riadky všetkých majiteľov od najstaršieho. */
function mytn_prm_riadky( $id = null ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_prm_tab() . ( null === $id ? '' : $wpdb->prepare( ' WHERE podnik = %s', $id ) ) . ' ORDER BY cas, user_id' ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ $r->podnik ][] = $r;
	}
	return $o;
}

/** Koľko vlakov podnik teraz zaplatí. */
function mytn_prm_zasoba( $r, $n ) {
	return max( 0, min( $n['zasoba'], intdiv( time() - (int) $r->od, $n['dopln'] * 3600 ) ) );
}

function mytn_prm_vykup( $r, $n ) {
	return (int) floor( $r->plat * $n['vykup'] / 100 );
}

// ---------------------------------------------------------------- odvezený náklad

/** Údaj do misie pri prijatí: poradie tovaru a podniky, z ktorých alebo do ktorých vlak ide. Krátky, stĺpec data v misiách je malý. Volá mytn_misia_rest( prijat ). */
function mytn_prm_misia( $druh, $co, $z, $c ) {
	$s = mytn_stanice_siet();
	$t = array_search( $co, array_keys( mytn_prm_data()['voz'] ), true );
	if ( 'naklad' !== $druh || false === $t || ! isset( $s[ $z ], $s[ $c ] ) || $z === $c ) {
		return array();
	}
	$o = array();
	foreach ( mytn_prm_miesta() as $id => $p ) {
		if ( ( $p['st'] === $s[ $z ][0] && in_array( $co, $p['von'], true ) ) || ( $p['st'] === $s[ $c ][0] && in_array( $co, $p['dnu'], true ) ) ) {
			$o[] = $id;
		}
	}
	return $o ? array( 'pm' => $t . ':' . implode( ',', $o ) ) : array();
}

/** Traťové dielne ( servis ), ktorým zaplatí servisný vlak: oprava trate alebo misia z dielní, ktorá sa v ich stanici začína alebo končí. */
function mytn_prm_servis( $druh, $vl, $z, $c ) {
	if ( 'servis' !== $druh && ! ( defined( 'MYTN_RAMPOVA' ) && in_array( $vl, MYTN_RAMPOVA, true ) ) ) {
		return array();
	}
	$men = array_column( mytn_stanice_siet(), 0 );
	return array_keys( array_filter( mytn_prm_miesta(), fn( $p ) => ! empty( $p['servis'] ) && in_array( $p['st'], array( $men[ $z ] ?? '', $men[ $c ] ?? '' ), true ) ) );
}

/** Meniarne, ktorým zaplatí vlak s rušňom $rus z $z do $c: rušeň je elektrický a trasa vedie cez ich stanicu. */
function mytn_prm_prud( $rus, $z, $c ) {
	$o = array();
	if ( ! in_array( preg_replace( '/^([a-z0-9]+?)q[0-9a-z]{1,8}$/', '$1', $rus ), MYTN_PRM_EL, true ) ) {
		return $o;
	}
	$men = null;
	foreach ( mytn_prm_miesta() as $id => $p ) {
		if ( empty( $p['el'] ) || ! mytn_prm_riadky( $id ) ) { // bez majiteľa netreba hľadať trasu
			continue;
		}
		$men = $men ?? array_column( mytn_stanice_siet(), 0 );
		$s   = array_search( $p['st'], $men, true );
		if ( false === $s || $z === $c ) {
			continue;
		}
		$cez = ( $z === $s ? 0 : mytn_trasa_km( $z, $s ) ) + ( $c === $s ? 0 : mytn_trasa_km( $s, $c ) );
		if ( $cez <= mytn_trasa_km( $z, $c ) + 2 ) { // km sú zaokrúhlené
			$o[] = $id;
		}
	}
	return $o;
}

/**
 * Dokončená misia: každý kúpený podnik na jej začiatku alebo konci zaplatí každému svojmu majiteľovi, ktorý má voľné miesto pre vlak, rušňovodič dostane jeden príplatok. Volá sa po overení príchodu.
 * $hotova = nakládka aj vykládka sú dokončené, $eur = odmena rušňovodiča. Vráti null alebo array( p = [ názov, je jeho, € pre majiteľa ], pr príplatok ).
 */
function mytn_prm_odviezol( $uid, $m, $dat, $hotova, $eur ) {
	global $wpdb;
	$q = explode( ':', is_array( $dat ) && is_string( $dat['pm'] ?? null ) ? $dat['pm'] : '' );
	if ( mytn_cheat( $uid ) || in_array( (int) $uid, mytn_testeri(), true ) ) {
		return null;
	}
	$p   = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ), true ); // phpcs:ignore WordPress.DB
	$voz = 2 === count( $q ) && $hotova ? array_values( mytn_prm_data()['voz'] )[ (int) $q[0] ] ?? '' : '';
	$tov = '' !== $voz && preg_grep( '/^(' . $voz . ')/', array_filter( (array) ( $p['voz'] ?? array() ), 'is_string' ) ) ? explode( ',', $q[1] ) : array(); // vo vlaku musí byť vozeň na tento tovar
	$ser = mytn_prm_servis( (string) $m->druh, is_array( $dat ) ? (string) ( $dat['vl'] ?? '' ) : '', (int) $m->zac, (int) $m->ciel );
	$ids = array_merge( $tov, $ser, mytn_prm_prud( (string) ( $p['rus'] ?? '' ), (int) $m->zac, (int) $m->ciel ) );
	if ( ! $ids ) {
		return null;
	}
	$n   = mytn_prm_nast();
	$now = time();
	$t   = mytn_prm_tab();
	$krk = $n['dopln'] * 3600;
	$o   = array();
	$pre = null; // podnik, pre ktorý sa viezol tovar, len za ten je príplatok
	foreach ( $ids as $id ) {
		foreach ( isset( mytn_prm_miesta()[ $id ] ) ? ( mytn_prm_riadky( $id )[ $id ] ?? array() ) : array() as $r ) {
			$e = mytn_zivy( $n[ 'vlak_' . $id ], $uid, $r->user_id );
			// jeden vlak zo zásoby jedným príkazom, aby dva vlaky naraz nevzali to isté miesto
			if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET od = GREATEST(od, %d) + %d, zar = zar + %d, vlaky = vlaky + 1 WHERE podnik = %s AND user_id = %d AND od <= %d", $now - $n['zasoba'] * $krk, $krk, $e, $id, $r->user_id, $now - $krk ) ) ) { // phpcs:ignore WordPress.DB
				continue;
			}
			$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$t}_jazdy (misia, podnik, user_id, kto, cas, eur) VALUES (%d, %s, %d, %d, %d, %d)", $m->id, $id, $r->user_id, $uid, $now, $e ) ); // phpcs:ignore WordPress.DB
			mytn_na_ucet( (int) $r->user_id, $e, 'priemysel', ( in_array( $id, $tov, true ) ? 'Vlak s nákladom: ' : ( in_array( $id, $ser, true ) ? 'Servisný vlak: ' : 'Elektrický vlak: ' ) ) . mytn_prm_miesta()[ $id ]['n'], 'priemysel-' . (int) $m->id . '-' . $id . '-' . (int) $r->user_id );
			$o[] = array( mytn_prm_miesta()[ $id ]['n'], (int) $r->user_id === (int) $uid, $e );
			$pre = $pre ?? ( in_array( $id, $tov, true ) ? mytn_prm_miesta()[ $id ]['n'] : null );
		}
	}
	if ( ! $o ) {
		return null;
	}
	$pr = null === $pre ? 0 : (int) round( $eur * $n['jazdec'] / 100 );
	if ( $pr && ! mytn_na_ucet( $uid, $pr, 'jazda', 'Príplatok za náklad pre podnik hráča: ' . $pre, 'priemyselj-' . (int) $m->id ) ) {
		$pr = 0;
	}
	return array( 'p' => $o, 'pr' => $pr );
}

// ---------------------------------------------------------------- hra

/** Posledné jazdy pre všetky podniky hráča jedným dotazom: podnik => riadky. $R = jeho riadky z tabuľky podnikov. */
function mytn_prm_jazdy_vsetky( $R, $kolko = 5 ) {
	global $wpdb;
	$o = array();
	foreach ( array_chunk( $R, 25 ) as $C ) {
		$q = array();
		foreach ( $C as $i => $r ) {
			$q[] = $wpdb->prepare( 'SELECT * FROM (SELECT podnik, kto, cas, eur, misia FROM ' . mytn_prm_tab() . "_jazdy WHERE podnik = %s AND user_id = %d AND cas >= %d ORDER BY cas DESC, misia DESC LIMIT %d) t$i", $r->podnik, $r->user_id, $r->cas, $kolko ); // phpcs:ignore WordPress.DB
		}
		foreach ( (array) $wpdb->get_results( implode( ' UNION ALL ', $q ) ) as $j ) { // phpcs:ignore WordPress.DB
			$o[ $j->podnik ][] = $j;
		}
	}
	foreach ( $o as &$L ) {
		usort( $L, fn( $a, $b ) => array( (int) $b->cas, (int) $b->misia ) <=> array( (int) $a->cas, (int) $a->misia ) );
	}
	return $o;
}

/** Stav pre hráča: p = všetky podniky, ja = je môj, v = všetci majitelia od najstaršieho [ meno, som to ja ], z = koľko vlakov mi podnik zaplatí, pri cudzom najviac z jeho majiteľov, j = posledné vlaky [ meno, čas, €, bol to on ]. */
function mytn_prm_stav( $uid ) {
	$n = mytn_prm_nast();
	$K = mytn_prm_riadky();
	$mis = mytn_mj_karty(); // čo kúpa odomkne
	$J   = mytn_prm_jazdy_vsetky( array_values( array_filter( array_merge( array(), ...array_values( $K ) ), fn( $q ) => (int) $q->user_id === (int) $uid ) ) );
	$o = array();
	foreach ( mytn_prm_miesta() as $id => $b ) {
		$V   = $K[ $id ] ?? array();
		$r   = current( array_filter( $V, fn( $q ) => (int) $q->user_id === (int) $uid ) );
		$ja  = (bool) $r;
		$z   = $ja ? mytn_prm_zasoba( $r, $n ) : max( array( 0, ...array_map( fn( $q ) => mytn_prm_zasoba( $q, $n ), $V ) ) );
		$krk = $n['dopln'] * 3600;
		$o[] = array( 'cena' => $n[ 'cena_' . $id ], 'vlak' => $n[ 'vlak_' . $id ], 'ja' => $ja, 'v' => mytn_biz_majitelia( array_column( $V, 'user_id' ), $uid ), 'z' => $z )
			+ ( $ja ? array( 'plat' => (int) $r->plat, 'zar' => (int) $r->zar, 'vlaky' => (int) $r->vlaky, 'vykup' => mytn_prm_vykup( $r, $n ), 'dalsi' => $z < $n['zasoba'] ? $krk - ( time() - (int) $r->od ) % $krk : 0, 'j' => array_map( fn( $j ) => array( mytn_poz_meno( (int) $j->kto ) ?: 'Hráč', (int) $j->cas, (int) $j->eur, (int) $j->kto === (int) $uid ), $J[ $id ] ?? array() ) ) : array() ) + ( isset( $mis[ 'priemysel:' . $id ] ) ? array( 'misie' => $mis[ 'priemysel:' . $id ] ) : array() ) + $b;
	}
	return array( 'p' => $o ) + array_intersect_key( $n, MYTN_PRM_CISLA + array( 'zap' => 1 ) ) + array( 'nasob' => mytn_biz_nasob() );
}

function mytn_prm_zmaz( $r ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_prm_tab() . ' WHERE podnik = %s AND user_id = %d', $r->podnik, $r->user_id ) ); // phpcs:ignore WordPress.DB
}

function mytn_prm_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$id  = is_string( $in['podnik'] ?? null ) ? $in['podnik'] : '';
	$e   = (int) ( $in['cena'] ?? -1 );
	$n   = mytn_prm_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'priemysel', $x, array( 'status' => $s ) );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	$ok  = fn() => mytn_prm_stav( $uid ) + array( 'profil' => mytn_profil( $uid ) ) + mytn_mj_ponuka( $uid ); // kúpa odomkne misie, predaj ich skryje
	if ( 'stav' === $a ) {
		return mytn_prm_stav( $uid );
	}
	if ( ! isset( mytn_prm_miesta()[ $id ] ) ) {
		return $zle( 'Tento podnik nie je v ponuke.', 400 );
	}
	$men = mytn_prm_miesta()[ $id ]['n'];
	if ( 'kup' === $a ) {
		if ( ! $n['zap'] ) {
			return $zle( 'Kupovanie podnikov je teraz vypnuté. To, čo máš, ostáva a zarába ďalej.' );
		}
		if ( $e !== $n[ 'cena_' . $id ] ) {
			return $zle( 'Podnik stojí ' . $eur( $n[ 'cena_' . $id ] ) . '. Potvrď kúpu znova.' );
		}
		if ( mytn_profil( $uid )['peniaze'] < $e ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$now = time();
		$sql = $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_prm_tab() . ' (podnik, user_id, plat, cas, od) VALUES (%s, %d, %d, %d, %d)', $id, $uid, $e, $now, $now - $n['zasoba'] * $n['dopln'] * 3600 );
		$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		if ( 1 !== (int) $ok1 && ! mytn_prm_riadok( $id, $uid ) ) { // tabuľka po vydaní nevznikla alebo má ešte starý kľúč pre jedného majiteľa
			mytn_priemysel_install();
			$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		}
		$r = mytn_prm_riadok( $id, $uid );
		if ( 1 !== (int) $ok1 ) {
			return $r ? $zle( 'Tento podnik je už tvoj.' ) : $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
		}
		if ( ! mytn_zaplat( $uid, $e, 'priemysel', 'Kúpa podniku: ' . $men ) ) {
			mytn_prm_zmaz( $r );
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		return $ok();
	}
	if ( 'predaj' === $a ) {
		$r = mytn_prm_riadok( $id, $uid );
		if ( ! $r ) {
			return $zle( 'Tento podnik ti nepatrí.' );
		}
		if ( mytn_prm_vykup( $r, $n ) !== $e ) {
			return $zle( 'Za podnik dostaneš ' . $eur( mytn_prm_vykup( $r, $n ) ) . '. Potvrď predaj znova.' );
		}
		if ( mytn_prm_zmaz( $r ) ) {
			mytn_na_ucet( $uid, $e, 'priemysel', 'Predaj podniku: ' . $men );
		}
		return $ok();
	}
	return $zle( 'Neznáma akcia.', 400 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/priemysel', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_prm_rest' ) ) );
} );

add_action( 'deleted_user', function ( $uid ) { // ostatným majiteľom podnik ostáva
	global $wpdb;
	$wpdb->delete( mytn_prm_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

// ---------------------------------------------------------------- správca

/** Kúpené podniky pre administráciu: podnik, user_id, plat, cas (sekundy), zar, vlaky. */
function mytn_prm_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT podnik, user_id, plat, cas, zar, vlaky FROM ' . mytn_prm_tab() . ' ORDER BY podnik, cas' ); // phpcs:ignore WordPress.DB
}

/** Prevedie podnik z hráča $od na iného bez platby. Kto ten istý podnik už má, druhý nedostane. Strop na hráča tu neplatí. */
function mytn_prm_admin_prevod( $id, $od, $komu ) {
	global $wpdb;
	if ( $komu < 1 || $komu === $od || ! get_userdata( $komu ) || mytn_prm_riadok( $id, $komu ) ) {
		return false;
	}
	mytn_profil_zaloz( $komu );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_prm_tab() . ' SET user_id = %d WHERE podnik = %s AND user_id = %d', $komu, $id, $od ) ); // phpcs:ignore WordPress.DB
}

/** Zoberie podnik hráčovi $od; s náhradou majiteľ dostane, čo zaplatil. Vráti array( podarilo sa, vrátené € ). */
function mytn_prm_admin_odober( $id, $od, $nahrada ) {
	$r = mytn_prm_riadok( $id, $od );
	if ( ! $r || ! mytn_prm_zmaz( $r ) ) {
		return array( false, 0 );
	}
	$e = $nahrada ? (int) $r->plat : 0;
	mytn_na_ucet( (int) $r->user_id, $e, 'priemysel', 'Náhrada za podnik od správcu: ' . ( mytn_prm_miesta()[ $id ]['n'] ?? $id ) );
	return array( true, $e );
}

add_action( 'admin_post_mytn_prm_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_prm_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1 );
	foreach ( mytn_prm_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_priemysel_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

/** Priemyselné podniky na stránke Stavby hráčov: vypínač, ceny, zisk a zásoba. */
function mytn_admin_priemysel() {
	$n = mytn_prm_nast();
	?>
		<h2>Priemyselné podniky</h2>
		<p>Ten istý podnik si môže kúpiť viac hráčov, každý za plnú cenu a s vlastným zárobkom. Zarobí za každý vlak hráča, ktorý odvezie jeho tovar alebo mu dovezie surovinu. Meniareň zarobí za vlak s elektrickým rušňom, ktorý prejde jej stanicou. Traťové dielne zarobia za servisný vlak, ktorý sa v ich stanici začína alebo končí.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_prm_nast">
			<?php wp_nonce_field( 'mytn_prm_nast' ); ?>
			<p><label><input type="checkbox" name="zap" value="1" <?php checked( $n['zap'] ); ?>> Hráči môžu kupovať podniky. Po vypnutí im kúpené ostanú a zarábajú ďalej.</label></p>
			<table class="form-table">
				<?php foreach ( mytn_prm_polia() as $k => $q ) : ?>
				<tr><th><label for="q_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="q_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Uložiť podniky' ); ?>
		</form>
	<?php
}
