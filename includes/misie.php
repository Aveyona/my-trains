<?php
/**
 * My Trains: misie, peniaze, XP a odznaky. Odmenu počíta server: pri prijatí podľa vzdialenosti staníc,
 * pri dokončení overí, že vlak naozaj stojí pri cieli a že cesta trvala primerane dlho.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** druh => array( € za km, XP za km, priemerná rýchlosť ) */
const MYTN_MISIE = array(
	'osobak'  => array( 14, 12, 50 ),
	'rychlik' => array( 18, 10, 70 ),
	'ic'      => array( 22, 11, 78 ),
	'nocny'   => array( 20, 10, 68 ),
	'naklad'  => array( 26, 12, 46 ),
	'rusen'   => array( 6, 5, 60 ),
	'servis'  => array( 20, 12, 38 ),
);

/** Rušne pomalšie ako 100 km/h => najvyššia rýchlosť. Zoznam porovnáva s modelmi hry tools/skusky/casy.mjs. */
const MYTN_POMALE = array(
	'banik' => 10, 'drezina' => 25, 'u37' => 60, 'elektraren' => 40, '3202' => 50, 't47' => 60, '710' => 60, '720' => 60, '69muv' => 60, '69muvr' => 60,
	'730' => 80, '731' => 80, '721' => 80, '110' => 80, '210' => 80, '810' => 80, '811' => 80, '425' => 80, '495' => 80, '812' => 88,
	'742' => 90, '735' => 90, '736' => 90, '770' => 90, '771' => 90, '181' => 90, '183' => 90, '813' => 90, '8131' => 90,
);

/** Najvyššia rýchlosť rušňa v km/h aj s úpravou správcu; 0 = 100 a viac alebo neznámy rušeň, časy ostávajú bez zmeny. */
function mytn_vmax( $rus ) {
	$rus = is_string( $rus ) ? preg_replace( '/^([a-z0-9]+?)q[0-9a-z]{1,8}$/', '$1', strtolower( $rus ) ) : '';
	$m   = function_exists( 'mytn_modely' ) ? mytn_modely() : array();
	$v   = (int) ( $m[ 'R' . $rus ]['spec']['vmax'] ?? MYTN_POMALE[ $rus ] ?? 0 );
	return $v < 100 ? $v : 0;
}

/** Priemer, s ktorým ráta poriadok pomalého rušňa; rovnako priemer v src/cestovny.js. */
function mytn_priemer( $v, $vmax ) {
	return $vmax > 0 && $vmax < 100 ? min( $v, $vmax * ( $vmax > 60 ? 0.75 : 0.65 ) ) : $v;
}

function mytn_misie_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_profil (
  user_id bigint(20) unsigned NOT NULL,
  xp bigint(20) unsigned NOT NULL DEFAULT 0,
  peniaze bigint(20) NOT NULL DEFAULT 0,
  body bigint(20) unsigned NOT NULL DEFAULT 0,
  havarie int(10) unsigned NOT NULL DEFAULT 0,
  zavinene int(10) unsigned NOT NULL DEFAULT 0,
  misie int(10) unsigned NOT NULL DEFAULT 0,
  km int(10) unsigned NOT NULL DEFAULT 0,
  nacas int(10) unsigned NOT NULL DEFAULT 0,
  druhy text NOT NULL,
  PRIMARY KEY  (user_id)
) $c;" );
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_misie (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  druh varchar(12) NOT NULL,
  zac int(11) NOT NULL,
  ciel int(11) NOT NULL,
  km int(10) unsigned NOT NULL DEFAULT 0,
  plan bigint(20) unsigned NOT NULL DEFAULT 0,
  start bigint(20) unsigned NOT NULL DEFAULT 0,
  koniec bigint(20) unsigned NOT NULL DEFAULT 0,
  stav varchar(8) NOT NULL DEFAULT 'ide',
  vypravca bigint(20) unsigned NOT NULL DEFAULT 0,
  peniaze int(11) NOT NULL DEFAULT 0,
  xp int(11) NOT NULL DEFAULT 0,
  gvd bigint(20) unsigned NOT NULL DEFAULT 0,
  data varchar(600) NOT NULL DEFAULT '',
  hod tinyint(3) unsigned NOT NULL DEFAULT 0,
  trasa varchar(160) NOT NULL DEFAULT '',
  PRIMARY KEY  (id),
  KEY hrac (user_id,stav),
  KEY gvd (gvd)
) $c;" );
}

/** Úroveň: 1 na začiatku, potom každá ďalšia o 100 × n² XP. */
function mytn_uroven( $xp ) {
	return 1 + (int) floor( sqrt( max( 0, $xp ) / 100 ) );
}

function mytn_profily( array $ids ) {
	global $wpdb;
	$ids = array_values( array_unique( array_map( 'intval', $ids ) ) );
	$o   = array();
	if ( $ids ) {
		foreach ( (array) $wpdb->get_results( "SELECT user_id, xp FROM {$wpdb->prefix}mytn_profil WHERE user_id IN (" . implode( ',', $ids ) . ')' ) as $r ) { // phpcs:ignore WordPress.DB -- samé celé čísla
			$o[ (int) $r->user_id ] = mytn_uroven( (int) $r->xp );
		}
	}
	return $o;
}

function mytn_profil( $uid ) {
	global $wpdb;
	$r  = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$xp = $r ? (int) $r->xp : 0;
	$u  = mytn_uroven( $xp );
	$d  = $r ? json_decode( $r->druhy, true ) : array();
	$d  = is_array( $d ) ? $d : array();
	$km = $r ? (int) $r->km : 0;
	$m  = $r ? (int) $r->misie : 0;
	$od = array_keys( array_filter( array(
		'prva'     => $m >= 1,
		'desat'    => $m >= 10,
		'sto'      => $m >= 100,
		'km100'    => $km >= 100,
		'km1000'   => $km >= 1000,
		'presny'   => $r && (int) $r->nacas >= 10,
		'naklad'   => ( $d['naklad'] ?? 0 ) >= 5,
		'nocny'    => ( $d['nocny'] ?? 0 ) >= 1,
		'udrzbar'  => ( $d['servis'] ?? 0 ) >= 5,
		'tisic'    => ( $d['ludia'] ?? 0 ) >= 1000,
		'dialka'   => ( $d['dialka'] ?? 0 ) >= 1,
		'vypravca' => ( $d['vypravca'] ?? 0 ) >= 5,
		'rozpis'   => ( $d['zastnacas'] ?? 0 ) >= 50,
		'pretekar' => ( $d['preteky'] ?? 0 ) + ( $d['pretekyex'] ?? 0 ) >= 1,
		'expres'   => ( $d['pretekyex'] ?? 0 ) >= 1,
		'pomocnik' => ( $d['bocna'] ?? 0 ) >= 10,
		'zasah'    => ( $d['udalost'] ?? 0 ) >= 1,
		'odprac'   => ( $d['nehoda'] ?? 0 ) >= 1,
		'posunovac' => ( $d['posun'] ?? 0 ) >= 10,
		'hrdina'   => ( $d['udalost'] ?? 0 ) >= 10,
		'vyzyvatel' => ( $d['vyzva'] ?? 0 ) >= 10,
		'dvojica'  => ( $d['spolu'] ?? 0 ) >= 5,
		'zmena'    => ( $d['zmena'] ?? 0 ) >= 1,
		'farmar'   => ( $d['farmar'] ?? 0 ) >= 1,
		'kronikar' => (bool) get_user_meta( (int) $uid, 'mytn_kronikar', true ), // prečítal históriu hry na základnom kameni
		'dukat'    => ( $d['dukat'] ?? 0 ) >= 1,
		'pristav'  => function_exists( 'mytn_cierna_vsetko' ) && mytn_cierna_vsetko( (int) $uid ),
	) ) );
	return array( 'xp' => $xp, 'body' => $r ? (int) $r->body : 0, 'havarie' => $r ? (int) $r->havarie : 0, 'zavinene' => $r ? (int) $r->zavinene : 0, 'zrazky' => array( (int) ( $d['zrazka'] ?? 0 ) + (int) ( $d['zrazkavina'] ?? 0 ), (int) ( $d['zrazkavina'] ?? 0 ) ), 'peniaze' => $r ? (int) $r->peniaze : 0, 'misie' => $m, 'km' => $km, 'uroven' => $u, 'zamky' => (object) mytn_kariera_zamky( $uid, $u ), 'tresty' => mytn_tresty( $uid, $km ), 'vycvik' => mytn_vycvik_profil( $uid ), 'priplatok' => mytn_priplatok( $u ), 'od' => 100 * ( $u - 1 ) ** 2, 'do' => 100 * $u ** 2, 'odznaky' => $od ) + (array) apply_filters( 'mytn_profil_navyse', array(), $uid ); // odzn = ďalšie odznaky ( kľúč => názov ), veci = predmety do kabíny (src/veci-kabiny.js)
}

/** Pripíše odmenu. */
function mytn_pripis( $uid, $xp, $eur, $km, $nacas, $druh, $misia, $body = 0, $ludia = 0 ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_profil';
	mytn_profil_zaloz( $uid );
	$d = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT druhy FROM $t WHERE user_id = %d", $uid ) ), true ); // phpcs:ignore WordPress.DB
	$d = is_array( $d ) ? $d : array();
	$d[ $druh ] = (int) ( $d[ $druh ] ?? 0 ) + 1;
	if ( $ludia ) {
		$d['ludia'] = (int) ( $d['ludia'] ?? 0 ) + $ludia;
	}
	if ( $km >= 300 ) {
		$d['dialka'] = (int) ( $d['dialka'] ?? 0 ) + 1;
	}
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET xp = xp + %d, peniaze = peniaze + %d, body = body + %d, misie = misie + %d, km = km + %d, nacas = nacas + %d, druhy = %s WHERE user_id = %d", $xp, $eur, $body, $misia ? 1 : 0, $misia ? $km : 0, $nacas ? 1 : 0, wp_json_encode( $d ), $uid ) ); // phpcs:ignore WordPress.DB
	if ( $eur ) {
		mytn_pohyb( $uid, $eur, $misia ? 'jazda' : ( 'sutaz' === $druh ? 'sutaz' : 'uloha' ), MYTN_POHYB_CO[ $druh ] ?? '' );
	}
	if ( $misia && function_exists( 'mytn_akcia_bonus' ) ) { // vyššia odmena počas akcie, includes/akcie.php
		mytn_akcia_bonus( $uid, $eur, $xp, $druh );
	}
}

/** Stanice zo siete: array( názov, dĺžka, šírka ). */
function mytn_stanice_siet() {
	static $o = array(); // zvlášť pre zapnutú a vypnutú Korytničku, správca ju môže prepnúť v tej istej požiadavke
	$kor = function_exists( 'mytn_korytnica_zap' ) && mytn_korytnica_zap() ? 1 : 0;
	if ( ! isset( $o[ $kor ] ) ) {
		$j = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/siet/index.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$s = is_array( $j ) && isset( $j['st'] ) ? $j['st'] : array();
		if ( ! empty( $j['kor'] ) && ! $kor ) { // Korytnička je vypnutá, jej stanice sú v zozname posledné (src/korytnicka.js)
			array_splice( $s, (int) $j['kor'][0], (int) $j['kor'][1] );
		}
		$o[ $kor ] = $s;
	}
	return $o[ $kor ];
}

function mytn_vzd( $x1, $y1, $x2, $y2 ) {
	return hypot( ( $x1 - $x2 ) * 73.2, ( $y1 - $y2 ) * 111.2 );
}

/** Dĺžka trasy v km, ktorá vedie cez určené stanice (pole cez v misii); $km = priama trasa, platí bez zastávok na ceste. */
function mytn_trasa_cez( $z, $cez, $c, $km ) {
	if ( ! $cez ) {
		return $km;
	}
	$km = 0;
	foreach ( array_merge( array_map( 'mytn_stanica_index', $cez ), array( $c ) ) as $k ) {
		$km += mytn_trasa_km( $z, $k );
		$z   = $k;
	}
	return $km;
}

/**
 * Dĺžka najkratšej trasy medzi stanicami v km po koľajach, bez zmeny smeru cestou, rovnako ako ciel() v src/misie.js.
 * Keď trasa v grafe nie je, odhadne sa zo vzdušnej čiary.
 */
function mytn_trasa_km( $z, $c ) {
	static $g = null;
	if ( null === $g ) {
		$j = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/mapa-sr.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$g = is_array( $j ) && isset( $j['g'] ) ? $j['g'] : array();
	}
	$d = array( 2 * $z => 0, 2 * $z + 1 => 0 );
	$h = new SplPriorityQueue();
	$h->setExtractFlags( SplPriorityQueue::EXTR_BOTH );
	$h->insert( 2 * $z, 0 );
	$h->insert( 2 * $z + 1, 0 );
	while ( ! $h->isEmpty() ) {
		$q = $h->extract();
		$k = $q['data'];
		if ( -$q['priority'] > $d[ $k ] ) {
			continue;
		}
		if ( $k >> 1 === $c ) {
			return max( 1, (int) round( $d[ $k ] / 1000 ) );
		}
		foreach ( $g[ $k >> 1 ][ $k & 1 ] ?? array() as $s ) {
			$v = $d[ $k ] + $s[1];
			if ( ! isset( $d[ $s[0] ] ) || $v < $d[ $s[0] ] ) {
				$d[ $s[0] ] = $v;
				$h->insert( $s[0], -$v );
			}
		}
	}
	$s = mytn_stanice_siet();
	return max( 1, (int) round( 1.25 * mytn_vzd( $s[ $z ][1] / 1e7, $s[ $z ][2] / 1e7, $s[ $c ][1] / 1e7, $s[ $c ][2] / 1e7 ) ) );
}

/** Hlásil hráč v posledných 40 s polohu pri stanici? */
function mytn_pri_stanici( $uid, $c, $now ) {
	global $wpdb;
	$h = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$d = $h ? json_decode( $h->data, true ) : null;
	return $d && $now - (int) $h->cas <= 40000 && mytn_vzd( $d['x'], $d['y'], $c[1] / 1e7, $c[2] / 1e7 ) <= ( $c['r'] ?? 2.5 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/misia', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => 'mytn_misia_rest',
	) );
} );

/** Zapol hráč v tejto jazde cheat? */
function mytn_cheat( $uid ) {
	return (bool) get_user_meta( $uid, 'mytn_cheat', true );
}

/** Odmena patrí len hráčovi v režime online bez cheatu. */
function mytn_smie_odmenu( $uid ) {
	global $wpdb;
	return ! mytn_cheat( $uid ) && 'online' === $wpdb->get_var( $wpdb->prepare( "SELECT rezim FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
}

/**
 * Je hráč v hre online, aj keď práve nevedie vlak? Riadok v mytn_hraci má len ten, kto vlak posiela. Kto prišiel pešo (Ísť na nástupište), šoféruje alebo sa vezie taxíkom,
 * ho nemá a pozná sa podľa čerstvého auta alebo cestujúceho. Voľná jazda riadok má (volne), preto sa v nej nestrháva nič. Na odmeny za vlak je mytn_smie_odmenu().
 */
function mytn_je_online( $uid, $now ) {
	global $wpdb;
	if ( mytn_cheat( $uid ) ) {
		return false;
	}
	$r = $wpdb->get_var( $wpdb->prepare( "SELECT rezim FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	if ( $r ) {
		return 'online' === $r;
	}
	if ( function_exists( 'mytn_auto_poloha' ) && ( mytn_auto_poloha( $uid, $now ) || ( function_exists( 'mytn_rogalo_poloha' ) && mytn_rogalo_poloha( $uid, $now ) ) ) ) {
		return true;
	}
	$v = json_decode( (string) get_user_meta( $uid, 'mytn_vezie', true ), true );
	return is_array( $v ) && ! empty( $v['cest'] ) && $v['cas'] > $now - 40000;
}

/** Nočný príplatok: noc je od 22:00 do 6:00 slovenského času a musí na ňu pripadnúť aspoň polovica jazdy. Rovnako v src/nocny.js. */
const MYTN_NOC = array( 'od' => 22, 'do' => 6, 'nas' => 1.4, 'podiel' => 0.5 );

/** Koľko ms z času $a až $b (ms, hodiny servera) pripadá na noc. */
function mytn_noc_ms( $a, $b ) {
	$p  = 1000 * ( new DateTimeZone( 'Europe/Bratislava' ) )->getOffset( new DateTime( '@' . intdiv( (int) $a, 1000 ) ) );
	$a += $p;
	$b += $p;
	$s  = 0;
	for ( $d = intdiv( (int) $a, 86400000 ) - 1; $d * 86400000 < $b; $d++ ) {
		$s += max( 0, min( $b, ( $d + 1 ) * 86400000 + MYTN_NOC['do'] * 3600000 ) - max( $a, $d * 86400000 + MYTN_NOC['od'] * 3600000 ) );
	}
	return $s;
}

/** Násobok odmeny za nočnú jazdu; $d = údaje misie, noc = začiatok jazdy, ak mal hráč pri prijatí noc zapnutú, stal = časy, keď vlak stál zamknutý. */
function mytn_noc_nasobok( $d, $zap, $now ) {
	$od = (int) ( $d['noc'] ?? 0 );
	if ( ! $zap || ! $od || $now <= $od ) {
		return 1;
	}
	$spolu = $now - $od;
	$noc   = mytn_noc_ms( $od, $now );
	foreach ( (array) ( $d['stal'] ?? array() ) as $q ) {
		$spolu -= $q[1] - $q[0];
		$noc   -= mytn_noc_ms( $q[0], $q[1] );
	}
	return $spolu > 0 && $noc >= $spolu * MYTN_NOC['podiel'] ? MYTN_NOC['nas'] : 1;
}

/** Začiatky misií jedného hráča idú po jednom: viac požiadaviek naraz by inak nechalo rozohratých viac misií. */
function mytn_misia_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	if ( ! in_array( $in['akcia'] ?? '', array( 'prijat', 'posunzac', 'pretekystart', 'bmzac', 'hotovo' ), true ) ) {
		return mytn_misia_akcia( $uid, $in );
	}
	$z = 'mytn_misia_' . $wpdb->prefix . $uid;
	if ( '0' === (string) $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, 8)', $z ) ) ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'misia', 'Misia sa ešte pripravuje, skús to o chvíľu znova.', array( 'status' => 409 ) );
	}
	wp_cache_delete( $uid, 'user_meta' ); // predošlá požiadavka mohla údaje hráča zmeniť
	try {
		if ( 'hotovo' !== $in['akcia'] ) {
			return mytn_misia_akcia( $uid, $in );
		}
		$h = 'mytn_hotovo_' . $uid . '_' . (int) ( $in['id'] ?? 0 );
		$o = get_transient( $h );
		if ( is_array( $o ) ) { // odmena je pripísaná, len odpoveď sa cestou k hráčovi stratila
			return $o;
		}
		$o = mytn_misia_akcia( $uid, $in );
		if ( is_array( $o ) ) {
			set_transient( $h, $o, 900 );
		}
		return $o;
	} finally {
		$wpdb->get_var( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $z ) ); // phpcs:ignore WordPress.DB
	}
}

function mytn_misia_akcia( $uid, $in ) {
	global $wpdb;
	$t   = $wpdb->prefix . 'mytn_misie';
	$a   = $in['akcia'] ?? '';
	$now = (int) round( microtime( true ) * 1000 );
	$st  = mytn_stanice_siet();

	// cheat 666: misia sa zruší a do novej jazdy sa nič nepripisuje
	if ( 'cheat' === $a ) {
		if ( empty( $in['on'] ) ) {
			delete_user_meta( $uid, 'mytn_cheat' );
		} else {
			update_user_meta( $uid, 'mytn_cheat', 1 );
			$wpdb->update( $t, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $uid, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		}
		return array( 'ok' => true );
	}
	if ( ! empty( $in['nova'] ) && in_array( $a, array( 'prijat', 'pretekystart' ), true ) ) {
		delete_user_meta( $uid, 'mytn_cheat' );
	}
	if ( mytn_cheat( $uid ) && in_array( $a, array( 'prijat', 'pretekystart', 'pretekyst', 'pretekyzr', 'zastavka', 'bocna', 'hotovo', 'udalostzac', 'udalost', 'posunzac', 'posunhotovo', 'odtzac' ), true ) ) {
		return new WP_Error( 'cheat', 'V tejto jazde bol zapnutý cheat, misie a odmeny sa nepočítajú. Začni novú jazdu.', array( 'status' => 409 ) );
	}
	if ( 'prijat' === $a && ! empty( $in['gvd'] ) ) {
		return mytn_gvd_prijat( $uid, (int) $in['gvd'], (int) ( $in['od'] ?? 0 ), $now, max( 0, min( 3600, (int) ( $in['cak'] ?? 0 ) ) ) * 1000, (string) ( $in['obt'] ?? '' ), ! empty( $in['noc'] ) );
	}
	if ( 'odtzac' === $a ) {
		return mytn_odt_zac( $uid, $in, $now );
	}
	if ( 'posunzac' === $a ) {
		return mytn_posun_zac( $uid, $in, $now );
	}
	if ( 'udalostzac' === $a || 'udalost' === $a ) {
		return mytn_udalost_rest( $uid, $in, $now );
	}
	if ( 'kamene' === $a ) {
		return mytn_kamene_prec( $uid, $in, $now );
	}
	if ( 'servisak' === $a ) {
		return mytn_servisak( $uid, $in, $now );
	}
	if ( 'odtah' === $a ) {
		return mytn_odtah( $uid, $now );
	}
	if ( in_array( $a, array( 'poskod', 'zrazkazac', 'havaria' ), true ) && mytn_v_pretekoch( $uid, $now ) ) { // zrážky v pretekoch sa netrestajú
		return 'poskod' === $a ? array( 'vozidlo' => null ) : new WP_Error( 'preteky', 'V pretekoch sa zrážky netrestajú.', array( 'status' => 409 ) );
	}
	if ( 'poskod' === $a ) {
		return mytn_poskod( $uid, $in, $now );
	}
	if ( 'podvlakom' === $a ) {
		return mytn_podvlakom( $uid, $now );
	}
	if ( 'zvertrat' === $a ) {
		return mytn_zver_trat( $uid, $now );
	}
	if ( in_array( $a, array( 'zrazkazac', 'zrazka', 'zrazkautek' ), true ) ) {
		return mytn_zrazka_rest( $uid, $in, $now );
	}
	if ( in_array( $a, array( 'zamkni', 'odomkni', 'zamzrus' ), true ) ) {
		return mytn_zam_rest( $uid, $in, $now );
	}
	if ( in_array( $a, array( 'zmenazac', 'zmenaplan', 'zmenakoniec' ), true ) ) {
		return mytn_zmena_rest( $uid, $in, $now );
	}
	if ( in_array( $a, array( 'spolpozvi', 'spolpozvanka', 'spolano', 'spolnie', 'spolodchod', 'spolkoniec' ), true ) ) {
		return mytn_spol_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_pomoc_rest' ) && in_array( $a, array( 'pomstoj', 'pomhot', 'pomkon', 'pomlis' ), true ) ) {
		return mytn_pomoc_rest( $uid, $in, $now );
	}
	if ( 'lispod' === $a && function_exists( 'mytn_listky_rest' ) ) {
		return mytn_listky_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_sprievodca_rest' ) && in_array( $a, array( 'sprstart', 'sprkoniec', 'sprhlas', 'sprodp' ), true ) ) {
		return mytn_sprievodca_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_res_rest' ) && in_array( $a, array( 'resinfo', 'resziadaj', 'resodp' ), true ) ) {
		return mytn_res_rest( $uid, $in, $now );
	}
	if ( 'pokr' === $a ) {
		return mytn_pokr_rest( $uid, $in, $now );
	}
	if ( 0 === strpos( $a, 'bm' ) ) {
		return mytn_bm_rest( $uid, $in, $now );
	}
	if ( in_array( $a, array( 'parazac', 'paraprid', 'paranoc', 'paraprec', 'parachyt', 'parautek' ), true ) ) {
		return mytn_para_rest( $uid, $in, $now );
	}
	if ( in_array( $a, array( 'vykzac', 'vykprid', 'vyknoc', 'vykprec', 'vykchyt', 'vykutek' ), true ) ) {
		return mytn_vykres_rest( $uid, $in, $now );
	}
	if ( in_array( $a, array( 'kockazac', 'kockaprid', 'kockanoc', 'kockaprec', 'kockachyt', 'kockautek' ), true ) ) {
		return mytn_kocka_rest( $uid, $in, $now );
	}
	if ( 0 === strpos( $a, 'drez' ) ) {
		return mytn_drez_rest( $uid, $in, $now );
	}
	if ( 'kurpriloz' === $a ) {
		return mytn_kuric_rest( $uid, $now );
	}
	if ( 'zilnav' === $a ) {
		return mytn_zilina_navadz( $uid, $in, $now );
	}
	if ( 'kvstav' === $a ) {
		return mytn_kv_rest( $uid, $in, $now );
	}
	if ( 'karkrok' === $a || 'karstoj' === $a ) {
		return mytn_karci_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_dvaja_rest' ) && in_array( $a, array( 'dvudal', 'dvkrok', 'dvchyba', 'dvlis' ), true ) ) {
		return mytn_dvaja_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_listok_rest' ) && in_array( $a, array( 'cesinfo', 'cesstart', 'ceskoniec', 'cescas' ), true ) ) {
		return mytn_listok_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_lod_rest' ) && 'lodlistok' === $a ) {
		return mytn_lod_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_kufor_rest' ) && in_array( $a, array( 'kufstav', 'kufzac', 'kufvlak', 'kufhotovo', 'kufchyt', 'kufkoniec', 'kufhlas', 'kuftip' ), true ) ) {
		return mytn_kufor_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_autozam_rest' ) && in_array( $a, array( 'autozamkni', 'autoodomkni', 'autookolie' ), true ) ) {
		return mytn_autozam_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_auto_rest' ) && in_array( $a, array( 'autovezmi', 'taxi', 'taximiesta' ), true ) ) {
		return mytn_auto_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_vezie_rest' ) && in_array( $a, array( 'vezpozvi', 'vezodp', 'vezrec' ), true ) ) {
		return mytn_vezie_rest( $uid, $in, $now );
	}
	if ( 'chodec' === $a && function_exists( 'mytn_chodec_rest' ) ) {
		return mytn_chodec_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_cestujuci_rest' ) && in_array( $a, array( 'cespokuta', 'ceskontrola', 'cesvyhod' ), true ) ) {
		return mytn_cestujuci_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_stali_rest' ) && in_array( $a, array( 'stalinfo', 'stalkrok' ), true ) ) {
		return mytn_stali_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_pd_rest' ) && 0 === strpos( (string) $a, 'pd' ) ) {
		return mytn_pd_rest( $uid, $in, $now );
	}
	if ( 'preteky' === $a ) {
		return mytn_pret_info( $uid, (string) ( $in['trat'] ?? '' ) );
	}
	if ( 'pretekystart' === $a && empty( $in['prek'] ) ) { // stará hra otvorená spred zmeny pravidiel by prekážky nehlásila
		return new WP_Error( 'preteky', 'Preteky majú nové pravidlá. Obnov stránku a skús to znova.', array( 'status' => 409 ) );
	}
	if ( 'pretekystart' === $a ) {
		return mytn_pret_start( $uid, (string) ( $in['trat'] ?? '' ), $now );
	}
	if ( in_array( $a, array( 'havaria', 'havaiav', 'havpraca', 'voznenechaj', 'voznevezmi', 'voznestan', 'voznegvd', 'voznehrac' ), true ) ) {
		mytn_server_ohlas( true ); // zmena na trati ide na server hneď
	}
	if ( 'havaria' === $a ) {
		mytn_dych_zapis( $uid, $in['z']['dy'] ?? null, $now );
		return mytn_hav_nahlas( $uid, $in, $now );
	}
	if ( 'havaiav' === $a ) {
		return mytn_hav_ai( $uid, is_array( $in['z'] ?? null ) ? $in['z'] : array(), $now );
	}
	if ( in_array( $a, array( 'voznenechaj', 'voznevezmi', 'voznestan', 'voznegvd', 'voznehrac' ), true ) ) {
		return mytn_vozne_rest( $uid, $in, $now );
	}
	if ( in_array( $a, array( 'stanprevezmi', 'stanuvolni', 'prisadni', 'prisadniodp', 'prisadnistav', 'prisadnizrus' ), true ) ) {
		return mytn_stanvlak_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_kanon_rest' ) && in_array( $a, array( 'vystrel', 'naboje', 'kanonziadam', 'kanonpusti' ), true ) ) {
		return mytn_kanon_rest( $uid, $in, $now );
	}
	if ( 'autovlak' === $a && function_exists( 'mytn_av_rest' ) ) {
		return mytn_av_rest( $uid, $in, $now );
	}
	if ( function_exists( 'mytn_nic_rest' ) && in_array( $a, array( 'kanon', 'kanonpovol' ), true ) ) {
		return mytn_nic_rest( $uid, $in, $now );
	}
	if ( 'havzac' === $a || 'havpraca' === $a ) {
		return mytn_hav_praca( $uid, $in, $now );
	}
	if ( 'vysetri' === $a ) {
		return mytn_hav_vysetri( $uid, (int) ( $in['havaria'] ?? 0 ), $now );
	}
	if ( 'prijat' === $a ) {
		$druh = (string) ( $in['druh'] ?? '' );
		$z    = (int) ( $in['zac'] ?? -1 );
		$c    = (int) ( $in['ciel'] ?? -1 );
		$okr  = defined( 'MYTN_OKRUHY' ) && $z === $c ? ( MYTN_OKRUHY[ (string) ( $in['vlastna'] ?? '' ) ] ?? 0 ) : 0; // km zo stanice do areálu závodu a späť
		if ( ! isset( MYTN_MISIE[ $druh ], $st[ $z ], $st[ $c ] ) || ( $z === $c && ! $okr ) ) {
			return new WP_Error( 'misia', 'Takúto misiu server nepozná.', array( 'status' => 400 ) );
		}
		$km = $okr ? $okr : mytn_trasa_km( $z, $c );
		$p  = mytn_misia_druh( $druh );
		$vl = null; // misia z editora
		$pl = null; // plán trasy vlastného vlaku: cesta cez zastávky a zvoleným smerom, includes/trasa.php
		if ( isset( $in['cez'] ) && empty( $in['vlastna'] ) && empty( $in['ponuka'] ) && function_exists( 'mytn_plan_trasa' ) ) {
			$cez = mytn_plan_cez( $in['cez'], $z, $c );
			$pl  = null === $cez ? null : mytn_plan_trasa( $z, $cez, $c, in_array( $in['smer'] ?? null, array( 0, 1 ), true ) ? $in['smer'] : null );
			if ( ! $pl ) {
				return new WP_Error( 'plan', 'Túto trasu sa nedá prejsť. Zmeň zastávky alebo smer.', array( 'status' => 400 ) );
			}
			$pl += array( 'zkm' => $km, 'zeur' => 80 + $km * $p[0], 'zxp' => 40 + $km * $p[1] ); // najkratšia cesta, keď hráč plán nedodrží
			$km  = max( 1, (int) round( $pl['m'] / 1000 ) );
		}
		$pkm = $pl ? max( 1, (int) round( $pl['plat'] / 1000 ) ) : $km; // platené km, ten istý úsek len raz
		$eur = 80 + $pkm * $p[0];
		$xp  = 40 + $pkm * $p[1];
		mytn_spol_nastav( $uid, $now, mytn_spol_rola_misie( ! empty( $in['vlastna'] ) ? (string) $in['vlastna'] : '', $druh ) ); // prácu druhého hráča určí misia
		if ( ! empty( $in['vlastna'] ) ) {
			$vl = mytn_hlavna_over( $uid, (string) $in['vlastna'], $druh, $z, $c, $km, max( 0, (int) ( $in['va'] ?? 0 ) ) );
			if ( is_wp_error( $vl ) ) {
				return $vl;
			}
			$km  = mytn_trasa_cez( $z, $vl['cez'] ?? array(), $c, $km );
			$sam = ( function_exists( 'mytn_kv_prijat' ) ? mytn_kv_prijat( $uid, (string) $in['vlastna'], $now ) : '' ) ?: mytn_far_prijat( $uid, (string) $in['vlastna'], $now ) ?: mytn_zlato_prijat( $uid, (string) $in['vlastna'], $now ) ?: ( function_exists( 'mytn_vojna_prijat' ) ? mytn_vojna_prijat( $uid, (string) $in['vlastna'], $now ) : '' ) ?: ( function_exists( 'mytn_zlatovce_prijat' ) ? mytn_zlatovce_prijat( $uid, (string) $in['vlastna'], $now ) : '' ) ?: ( function_exists( 'mytn_vaz_prijat' ) ? mytn_vaz_prijat( $uid, (string) $in['vlastna'], $now ) : '' ) ?: ( function_exists( 'mytn_fan_prijat' ) ? mytn_fan_prijat( $uid, (string) $in['vlastna'], $now ) : '' ) ?: ( function_exists( 'mytn_handlova_prijat' ) ? mytn_handlova_prijat( $uid, (string) $in['vlastna'], $now ) : '' ) ?: ( function_exists( 'mytn_lej_prijat' ) ? mytn_lej_prijat( $uid, (string) $in['vlastna'], $now ) : '' ) ?: ( function_exists( 'mytn_pol_prijat' ) ? mytn_pol_prijat( $uid, (string) $in['vlastna'], $now ) : '' ) ?: ( function_exists( 'mytn_varin_prijat' ) ? mytn_varin_prijat( $uid, (string) $in['vlastna'], $now ) : '' ); // misia pre dvoch potrebuje veterinára, strážcu alebo strelca
			if ( $sam ) {
				return new WP_Error( 'dvaja', $sam, array( 'status' => 409 ) );
			}
			if ( ! empty( $vl['sadz'] ) ) { // variácia s iným druhom vlaku má odmenu ako základná misia
				$s   = mytn_misia_druh( $vl['sadz'] );
				$eur = 80 + $km * $s[0];
				$xp  = 40 + $km * $s[1];
			}
			$eur = mytn_drez_eur( $uid, (string) $in['vlastna'], $vl['eur'] ? (int) apply_filters( 'mytn_misia_eur', $vl['eur'], $uid, (string) $in['vlastna'] ) : $eur );
			$xp  = $vl['xp'] ? $vl['xp'] : $xp;
		}
		if ( 'naklad' === $druh && ! $vl && ! empty( $in['nasyp'] ) ) { // nakladacia koľaj: nakládka za jazdy, o 15 % viac
			$eur = (int) round( $eur * 1.15 );
			$xp  = (int) round( $xp * 1.15 );
		}
		$ob  = mytn_obtiaznosti() ? (string) ( $in['obt'] ?? '' ) : '';
		$nas = mytn_obtiaznosti()[ $ob ] ?? null;
		$eur = (int) round( $eur * ( $nas ?? 1 ) );
		$vy  = 0;
		if ( ! empty( $in['ponuka'] ) ) { // ponuka od výpravcu
			$vy = (int) $wpdb->get_var( $wpdb->prepare( "SELECT od FROM {$wpdb->prefix}mytn_spravy WHERE id = %d AND komu = %d AND typ = 'misia' AND ciel = %d", (int) $in['ponuka'], $uid, $c ) ); // phpcs:ignore WordPress.DB
		}
		$zam = $vl || $vy ? mytn_preukaz_chyba( $uid, $druh ) : mytn_kariera_chyba( $uid, $druh, $km ); // zvláštne misie a ponuky výpravcu oprávnenie nepotrebujú
		if ( $zam ) {
			return $zam;
		}
		if ( $vl && ! empty( $in['restart'] ) && function_exists( 'mytn_res_plat' ) ) { // začiatok odznova za polovicu ceny odomknutia, includes/restart.php
			$res = mytn_res_plat( $uid, (string) $in['vlastna'], $in['restart'], $now );
			if ( $res ) {
				return $res;
			}
		}
		mytn_spol_misia( $uid, $now, $vl ? (string) $in['vlastna'] : '' );
		if ( $vl && function_exists( 'mytn_kv_zac' ) ) {
			mytn_kv_zac( $uid, (string) $in['vlastna'], $now );
		}
		$pr   = 'servis' === $druh ? max( 0, min( 4, (int) ( $in['prace'] ?? 0 ) ) ) : 0; // počet pracovísk na trati
		$vmax = mytn_vmax( ! empty( $vl['rus'] ) ? $vl['rus'] : ( $in['rus'] ?? '' ) );
		$strop = fn( $x ) => $now + (int) ( $km / mytn_priemer( $p[2], $x ) * 3600000 * 1.6 ) + 1200000 + $pr * 180000 + ( 'elektraren' === ( $vl['rus'] ?? '' ) ? 1800000 : 0 );
		$termin = function ( $x ) use ( $strop, $in, $vl, $now, $km ) { // najneskorší uznaný príchod s rušňom, ktorý ide najviac $x km/h
			$t = min( $strop( $x ), max( $now + (int) ( $km / 160 * 3600000 ), (int) ( $in['plan'] ?? 0 ) ) );
			$t = $vl ? mytn_far_plan( (string) $in['vlastna'], $in['plan'] ?? 0, $now, $t, $x ) : $t; // misie na čas
			return $vl && function_exists( 'mytn_vaz_plan' ) ? mytn_vaz_plan( (string) $in['vlastna'], $in['plan'] ?? 0, $now, $t, $x ) : $t;
		};
		$plan = $termin( $vmax );
		$bez  = $vmax ? $termin( 0 ) : $plan;
		$wpdb->update( $t, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $uid, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		$wpdb->insert( $t, array( 'user_id' => $uid, 'druh' => $druh, 'zac' => $z, 'ciel' => $c, 'km' => $km, 'plan' => $plan, 'start' => $now, 'vypravca' => $vy !== $uid ? $vy : 0, 'peniaze' => $eur, 'xp' => $xp, 'data' => wp_json_encode( array( 'prace' => $pr, 'sk' => mytn_rozhodca_teraz( $uid, $now ) ) + ( $bez < $plan ? array( 'vm' => $vmax, 'bez' => $bez ) : array() ) + ( empty( $vl['op'] ) ? array() : array( 'op' => 1 ) ) + ( $vl ? array( 'vl' => (string) $in['vlastna'] ) + mytn_mj_data( $uid, (string) $in['vlastna'] ) + ( empty( $in['va'] ) ? array() : array( 'va' => (int) $in['va'] ) ) : array() ) + ( $nas ? array( 'ob' => $ob, 'na' => $nas ) : array() ) + ( empty( $in['noc'] ) ? array() : array( 'noc' => $now ) ) + ( function_exists( 'mytn_syp_misia' ) ? mytn_syp_misia( $druh, (string) ( $in['co'] ?? '' ), $z, $c ) : array() ) + mytn_prm_misia( $druh, (string) ( $in['co'] ?? '' ), $z, $c ) + mytn_kup_misia( $druh, (string) ( $in['co'] ?? '' ), $z, $c ) ) ), array( '%d', '%s', '%d', '%d', '%d', '%d', '%d', '%d', '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		$id = (int) $wpdb->insert_id;
		if ( $pl ) {
			$zn = 'naklad' === $druh && ! empty( $in['nasyp'] ) ? 1.15 : 1;
			$zt = $now + (int) ( $pl['zkm'] / mytn_priemer( $p[2], $vmax ) * 3600000 * 1.6 ) + 1200000 + $pr * 180000;
			update_user_meta( $uid, 'mytn_plan', array( 'id' => $id, 'i' => 0, 'b' => $pl['b'], 'pkm' => $pkm, 'km' => $pl['zkm'], 'eur' => (int) round( round( $pl['zeur'] * $zn ) * ( $nas ?? 1 ) ), 'xp' => (int) round( $pl['zxp'] * $zn ), 'plan' => min( $plan, $zt ) ) );
		} else {
			delete_user_meta( $uid, 'mytn_plan' );
		}
		if ( $vy ) { // ponuka platí raz
			$wpdb->delete( $wpdb->prefix . 'mytn_spravy', array( 'id' => (int) $in['ponuka'], 'komu' => $uid ), array( '%d', '%d' ) ); // phpcs:ignore WordPress.DB
		}
		return array( 'id' => $id, 'km' => $km, 'pkm' => $pkm, 'peniaze' => $eur, 'xp' => $xp, 'ob' => $nas ? $ob : '' );
	}

	$m = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE id = %d AND user_id = %d AND stav = 'ide'", (int) ( $in['id'] ?? 0 ), $uid ) ); // phpcs:ignore WordPress.DB
	if ( ! $m ) {
		return new WP_Error( 'misia', 'Misia už nie je aktívna.', array( 'status' => 409 ) );
	}
	if ( 'navrat' === $a ) {
		return mytn_navrat_rest( $uid, $m, $in, $now );
	}
	if ( 'zrusit' === $a ) {
		mytn_odt_zrus( $m );
		$wpdb->update( $t, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'id' => $m->id ), array( '%s', '%d' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		mytn_spol_po_misii( $uid, $now );
		return array( 'ok' => true, 'profil' => mytn_profil( $uid ) );
	}
	if ( 'nastartovane' === $a ) { // náročná misia: čas spúšťania rušňa nie je meškanie, posunie sa raz
		$d  = json_decode( (string) $m->data, true );
		$ms = max( 0, min( MYTN_START_MS, $now - (int) $m->start, (int) ( $in['ms'] ?? 0 ) ) );
		if ( $m->gvd || ! is_array( $d ) || 'narocna' !== ( $d['ob'] ?? '' ) || ! empty( $d['st'] ) || ! mytn_misia_data( $m, ( empty( $d['bez'] ) ? array() : array( 'bez' => (int) $d['bez'] + $ms ) ) + $d + array( 'st' => 1 ) ) ) {
			return array( 'ms' => 0 );
		}
		$wpdb->update( $t, array( 'plan' => (int) $m->plan + $ms ), array( 'id' => $m->id ), array( '%d' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		return array( 'ms' => $ms );
	}
	if ( 'posun' === $m->druh ) {
		return 'posunhotovo' === $a ? mytn_posun_hotovo( $uid, $m, $in, $now ) : new WP_Error( 'misia', 'Neznáma akcia.', array( 'status' => 400 ) );
	}
	if ( 'preteky' === $m->druh && 'pretekystav' === $a ) { // hráč sa vracia do zavretej hry
		return array( 'ok' => true );
	}
	if ( 'preteky' === $m->druh ) { // preteky majú vlastné overenie času
		if ( 'pretekyzr' === $a ) {
			return mytn_pret_zrazenie( $m, $in );
		}
		return 'pretekyst' === $a ? mytn_pret_zastavka( $uid, $m, $in, $now ) : new WP_Error( 'misia', 'Neznáma akcia.', array( 'status' => 400 ) );
	}
	if ( 'zastavka' === $a ) {
		return mytn_gvd_zastavka( $uid, $m, (int) ( $in['i'] ?? -1 ), $now, max( 0, min( 3600, (int) ( $in['cak'] ?? 0 ) ) ) * 1000 );
	}
	if ( 'bocna' === $a ) {
		return mytn_gvd_bocna( $uid, $m, (string) ( $in['typ'] ?? '' ) );
	}
	if ( 'hotovo' !== $a ) {
		return new WP_Error( 'misia', 'Neznáma akcia.', array( 'status' => 400 ) );
	}
	if ( ! mytn_smie_odmenu( $uid ) ) {
		return new WP_Error( 'misia', 'Odmena je len v jazde online.', array( 'status' => 409 ) );
	}
	if ( mytn_zrazka_otvorena( $uid, $now ) ) { // 503: hra to o chvíľu skúsi znova
		return new WP_Error( 'zrazka', 'Vyšetrovanie zrážky sa ešte neskončilo.', array( 'status' => 503 ) );
	}
	// overenie: posledná poloha pri cieli a primeraný čas jazdy
	$dm = json_decode( (string) $m->data, true ); // misia s koncom v areáli závodu, includes/magnezitka.php
	if ( ! mytn_pri_stanici( $uid, ( defined( 'MYTN_AREAL_KONIEC' ) ? MYTN_AREAL_KONIEC[ (string) ( $dm['vl'] ?? '' ) ] ?? null : null ) ?? $st[ (int) $m->ciel ], $now ) ) {
		return new WP_Error( 'misia', 'Vlak ešte nie je v cieľovej stanici.', array( 'status' => 409 ) );
	}
	$pln = function_exists( 'mytn_plan_over' ) ? mytn_plan_over( $uid, $m->id ) : null;
	if ( $pln && ! $pln['ok'] ) { // plán trasy nedodržal, platí najkratšia cesta
		$m->km      = min( (int) $m->km, $pln['P']['km'] );
		$m->peniaze = min( (int) $m->peniaze, $pln['P']['eur'] );
		$m->xp      = min( (int) $m->xp, $pln['P']['xp'] );
		$m->plan    = min( (int) $m->plan, $pln['P']['plan'] );
	}
	$dat   = json_decode( (string) $m->data, true );
	$prace = 'servis' === $m->druh ? max( 0, min( (int) ( $dat['prace'] ?? 0 ), (int) ( $in['prace'] ?? 0 ) ) ) : 0;
	if ( $now - (int) $m->start < $m->km / 1.25 / 175 * 3600000 + $prace * 35000 ) {
		return new WP_Error( 'misia', 'Misia skončila príliš rýchlo, odmenu nemožno pripísať.', array( 'status' => 409 ) );
	}
	$zle = mytn_trasa_over( $uid, $m, $now );
	if ( $zle ) {
		return $zle;
	}
	$cak   = $m->gvd ? max( 0, min( 3600, (int) ( $in['cak'] ?? 0 ) ) ) * 1000 : 0; // čakanie na križovanie nie je meškanie hráča
	$cak  += max( 0, min( 1800, (int) ( $in['kriz'] ?? 0 ) ) ) * 1000; // státie pred protiidúcim vlakom, najviac 30 minút
	$cak  += 'naklad' === $m->druh ? max( 0, min( 900, (int) ( $in['nakl'] ?? 0 ) ) ) * 1000 : 0; // čas nakládky po plánovanom odchode, najviac 15 minút (NAKL_MS v src/praca.js)
	$plan  = (int) $m->plan;
	if ( ! empty( $dat['bez'] ) ) { // dlhší čas platí len pomalému rušňu; kto prišiel rýchlejším, má čas ako ostatní
		$r    = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ), true )['rus'] ?? ''; // phpcs:ignore WordPress.DB
		$plan = '' !== $r && ( mytn_vmax( $r ) ?: 999 ) > (int) $dat['vm'] ? min( $plan, (int) $dat['bez'] ) : $plan;
	}
	$mes   = max( 0, (int) round( ( $now - $cak - $plan ) / 60000 ) );
	$far   = mytn_far_ciel( $dat, $in, $uid, $mes, $now ); // misia farmy proti nákaze (includes/farmy.php), inak null
	if ( $far && 100 === $far['nak'] ) {
		$wpdb->update( $t, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'id' => $m->id ), array( '%s', '%d' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		return new WP_Error( 'misia', 'Nákaza sa rozšírila, misia sa nepodarila. Môžeš ju hneď skúsiť znova.', array( 'status' => 409 ) );
	}
	$mes   = $far && ! $far['cas'] ? 0 : $mes; // bez časového limitu sa meškanie neráta
	$nacas = $mes <= ( $far && $far['cas'] ? 0 : 3 );
	$vyn   = max( 0, min( 20, (int) ( $in['vynechane'] ?? 0 ) ) );
	if ( $m->gvd ) { // pri vlaku z grafikonu pozná vynechané zastávky server
		$v   = mytn_gvd( (int) $m->gvd );
		$g   = json_decode( $m->data, true );
		$vyn = $v && is_array( $g ) ? max( 0, ( $g['do'] ?? count( $v['z'] ) - 1 ) - $g['od'] - $g['n'] ) : $vyn;
	}
	$vyn   = $pln && $pln['ok'] ? max( $vyn, $pln['nestal'] ) : $vyn; // v zastávke plánu server nevidel vlak zastaviť
	$ryc   = max( 0, min( 20, (int) ( $in['rychlost'] ?? 0 ) ) );
	$srv   = mytn_rozhodca_misia( $uid, $dat['sk'] ?? array(), $now ); // čo videl server
	$ryc   = max( $ryc, min( 20, $srv[1] ) );
	$hod   = mytn_hodnotenie( is_array( $in['hod'] ?? null ) ? $in['hod'] : array(), $mes, $vyn, $srv );
	$k     = max( 0.4, ( $nacas ? 1.2 : 1 - min( 0.4, $mes * 0.01 ) ) - $vyn * 0.05 - $ryc * 0.03 );
	$k     = $far ? $far['k'] * max( 0.4, 1 - $vyn * 0.05 - $ryc * 0.03 ) : $k; // bez bonusu za čas, rozhoduje nákaza
	if ( 'servis' === $m->druh && ! empty( $dat['prace'] ) ) { // bez hotovej práce je z jazdy len polovica
		$k *= 0.5 + 0.5 * $prace / $dat['prace'];
	} elseif ( 'naklad' === $m->druh && ! $m->gvd && isset( $in['prace'] ) && (int) $in['prace'] < 2 ) { // nedokončená nakládka
		$k *= 0.6;
	}
	// príplatok za hotové pracoviská a za prepravených cestujúcich, najviac podľa dĺžky cesty
	$ludia = ! in_array( $dat['vl'] ?? '', MYTN_ELEKTRAREN, true ) && in_array( $m->druh, array( 'osobak', 'rychlik', 'ic', 'nocny' ), true ) ? max( 0, min( 1500, 150 + ( $pln ? min( (int) $m->km, $pln['P']['pkm'] ) : (int) $m->km ) * 10, (int) ( $in['ludia'] ?? 0 ) ) ) : 0;
	$bonus = $prace * 220 + (int) round( $ludia / 2 );
	$k    *= 1 === $hod['z'] ? 1.1 : 1; // jazda na jednotku
	$ulohy = is_array( $dat ) ? mytn_misia_kroky( $dat ) : array(); // misia s krokmi: za všetky splnené je odmena vyššia
	$nic   = array_filter( $ulohy, fn( $k, $i ) => ! ( (int) ( $dat['kr'] ?? 0 ) >> $i & 1 ) && in_array( $k, array_slice( (array) ( $in['nic'] ?? array() ), 0, 5 ), true ), ARRAY_FILTER_USE_BOTH ); // hra ich nemala kde zadať, do bonusu sa nerátajú
	$ulohy = array_diff_key( $ulohy, $nic );
	$splne = count( array_filter( array_keys( $ulohy ), fn( $i ) => (int) ( $dat['kr'] ?? 0 ) >> $i & 1 ) );
	$k    *= $ulohy && count( $ulohy ) === $splne ? MYTN_KROKY_BONUS : 1;
	$usiel = function_exists( 'mytn_lev_usiel' ) && mytn_lev_usiel( (string) ( $dat['vl'] ?? '' ), $mes, $in ); // vlaková misia letiska: lietadlo už odletelo
	$k     = $usiel ? min( $k, 1 ) / 3 : $k;
	$pozde = $mes > 0 && function_exists( 'mytn_vaz_cas' ) && mytn_vaz_cas( (string) ( $dat['vl'] ?? '' ) ) > 0; // misia s väzňami po termíne: bez odmeny, nezapíše sa a dá sa ísť hneď znova
	$k     = $pozde ? 0 : $k;
	$bonus = $pozde ? 0 : $bonus;
	$pred  = mytn_profil( $uid );
	$jazda = (int) round( $m->peniaze * $k * ( 1 + $pred['priplatok'] / 100 ) );
	$zakl  = (int) round( $jazda / max( 0.1, (float) ( $dat['na'] ?? 1 ) ) ) + $bonus; // bez násobku obtiažnosti a nočného príplatku: podiel výpravcu a príplatok za zmenu
	$nnas  = mytn_noc_nasobok( $dat, ! empty( $in['noc'] ), $now );
	$nocne = (int) round( $jazda * $nnas ) - $jazda;
	$nosn  = 'naklad' === $m->druh && function_exists( 'mytn_nosnost' ) ? (int) round( $jazda * mytn_nosnost( $uid ) ) : 0; // zosilnené vlastné vozne odvezú viac
	$eur   = $jazda + $nocne + $bonus + $nosn;
	$xp    = (int) round( $m->xp * $k ) + $prace * 50 + (int) round( $ludia / 10 );
	$vl    = (string) ( $dat['vl'] ?? '' );
	$nz    = mytn_dvaja_nezapise( $uid, $vl, $now ) ?: ( $usiel ? 3 : ( $pozde ? 4 : 0 ) ); // misia pre dvoch bez práce pomocníka
	$uz    = ! empty( $dat['op'] ) && ! $nz ? array( 0, 0 ) : mytn_dvaja_dnes( $uid, $vl, $now, (int) ( $dat['mj'] ?? 0 ) ); // op = opakovanie na pozvánku, platí sa celé (majiteľ 30. 12.)
	$kv    = function_exists( 'mytn_kv_ciel' ) ? mytn_kv_ciel( $uid, $vl, $eur, $xp, $now ) : null; // dva vlaky dvoch hráčov, includes/kosice-dvaja.php
	if ( $kv ) {
		list( $eur, $xp ) = $kv;
		$zakl = $eur ? $zakl : 0;
	}
	$cele  = array( $eur, $xp ); // pomocník má odmenu z celej sumy, aj keď vodič časť dostal už pri prvej jazde
	$eur   = max( 0, $eur - $uz[0] );
	$xp    = max( 0, $xp - $uz[1] );
	$zakl  = $uz[0] ? min( $zakl, $eur ) : $zakl;
	if ( ! $wpdb->update( $t, array( 'stav' => 'hotova', 'koniec' => $now, 'peniaze' => $eur, 'xp' => $xp, 'hod' => max( 1, $hod['b'] ), 'data' => wp_json_encode( ( $nz || ! empty( $far['sam'] ) ? array( 'nz' => 1 ) : array() ) + array( 'h' => array( mytn_cele( $in['hod']['trh'] ?? 0, 0, 99 ) + mytn_cele( $in['hod']['em'] ?? 0, 0, 99 ), $mes, $ludia ) ) + ( is_array( $dat ) ? $dat : array() ) ) ), array( 'id' => $m->id, 'stav' => 'ide' ), array( '%s', '%d', '%d', '%d', '%d', '%s' ), array( '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'misia', 'Misia už bola započítaná.', array( 'status' => 409 ) );
	}
	if ( ! $nz ) {
		mytn_mj_zapis( (int) ( $dat['mj'] ?? 0 ), $vl );
	}
	if ( $pln ) {
		$wpdb->update( $t, array( 'km' => (int) $m->km ), array( 'id' => $m->id ), array( '%d' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		delete_user_meta( $uid, 'mytn_plan' );
	}
	mytn_pripis( $uid, $xp, $eur, (int) $m->km, $nacas, $m->druh, true, 0, $ludia );
	if ( $m->vypravca ) { // výpravca, ktorý misiu ponúkol, dostane pätinu
		mytn_pripis( (int) $m->vypravca, (int) round( $xp / 5 ), (int) round( $zakl / 5 ), 0, false, 'vypravca', false );
	}
	$kar   = function_exists( 'mytn_karci_hotova' );
	$dom   = $kar ? mytn_karci_domino( $uid, $now ) : 0; // pred odmenou, tá stav dvojice vynuluje
	$dom   = $dom && mytn_karci_podiel( mytn_spol_meta( $uid ) ) > 0 ? $dom : 0;
	$karci = $kar ? mytn_karci_hotova( $uid, (string) ( $dat['vl'] ?? '' ), $now ) : null;
	$panc  = function_exists( 'mytn_pancier_koniec' ) ? mytn_pancier_koniec( $uid, (string) ( $dat['vl'] ?? '' ), $now ) : null; // tiež pred odmenou
	$cadca = function_exists( 'mytn_cadca_koniec' ) ? mytn_cadca_koniec( $uid, (string) ( $dat['vl'] ?? '' ), $now ) : null; // tiež pred odmenou
	$cier  = function_exists( 'mytn_cierna_koniec' ) ? mytn_cierna_koniec( $uid, (string) ( $dat['vl'] ?? '' ), $now ) : null; // tiež pred odmenou
	$handl = function_exists( 'mytn_handlova_koniec' ) ? mytn_handlova_koniec( $uid, (string) ( $dat['vl'] ?? '' ), $now ) : null; // tiež pred odmenou
	$zachr = function_exists( 'mytn_zachrana_koniec' ) ? mytn_zachrana_koniec( $uid, (string) ( $dat['vl'] ?? '' ), $now ) : null; // tiež pred odmenou
	$vojna = function_exists( 'mytn_vojna_koniec' ) ? mytn_vojna_koniec( $uid, (string) ( $dat['vl'] ?? '' ), $now ) : null; // tiež pred odmenou
	$kory  = function_exists( 'mytn_korytnica_koniec' ) ? mytn_korytnica_koniec( $uid, (string) ( $dat['vl'] ?? '' ) ) : null;
	$kziv  = empty( $dat['kk'] ) ? 0 : mytn_kup_zivy( $uid, $now ); // vezie sa vo vlaku iný hráč; tiež pred odmenou
	$letm  = function_exists( 'mytn_lej_vlak' ) ? mytn_lej_vlak( $uid, $dat, $now ) : null; // misia letiska pokračuje taxíkom
	if ( function_exists( 'mytn_pm_koniec' ) ) { // tiež pred odmenou
		mytn_pm_koniec( $uid, (string) ( $dat['vl'] ?? '' ), $now );
	}
	$fan   = function_exists( 'mytn_fan_koniec' ) ? mytn_fan_koniec( $uid, (string) ( $dat['vl'] ?? '' ), $now ) : null; // tiež pred odmenou
	if ( $karci && $dom ) {
		mytn_karci_hotova( $dom, (string) $dat['vl'], $now );
	}
	$drez  = mytn_drez_hotova( $uid, (string) ( $dat['vl'] ?? '' ), $eur, $now ); // tiež pred odmenou
	mytn_zlato_dukat( $uid, (string) ( $dat['vl'] ?? '' ), $now );
	$pom   = 1 === $nz ? (int) mytn_spol_meta( $uid )['s'] : 0;
	$spol  = mytn_spol_odmena( $uid, $cele[0], $cele[1], $m->gvd ? (int) ( $dat['do'] ?? count( $v['z'] ) - 1 ) - (int) ( $dat['od'] ?? 0 ) : mytn_cele( $in['zastavok'] ?? 1, 1, 60, 1 ), $now, (string) ( $dat['vl'] ?? '' ) );
	if ( $pom ) {
		mytn_spol_sprava( $uid, $pom, 'spolnic', '', -1, $now );
	}
	mytn_spol_po_misii( $uid, $now, $spol ? (int) $spol['podiel'] : 0 );
	$zmena = mytn_zmena_misia( $uid, $m, $zakl, $xp, max( 1, $hod['b'] ), $mes, $now );
	$vyzvy = mytn_vyzvy_vyhodnot( $uid, $now );
	$skus  = mytn_vycvik_po( $uid, $m, $hod, $mes, $dat ); // skúšobná jazda výcviku, inak null
	$stan  = function_exists( 'mytn_pod_prijem' ) ? mytn_pod_prijem( $uid ) : 0; // denný zisk z podielov v staniciach
	$syp   = function_exists( 'mytn_syp_odviezol' ) ? mytn_syp_odviezol( $uid, $m, $dat, (int) ( $in['prace'] ?? 0 ) >= 2, $eur ) : null; // obilie zo sila, ktoré patrí hráčovi
	$farma = $far ? mytn_far_hotova( $uid, $far ) : null;
	if ( $far && $far['vet'] && ! $far['sam'] ) { // veterinárovi sa misia zapíše tiež, ak má tú istú farmu
		mytn_far_hotova( $far['vet'], $far );
	}
	$zlato = mytn_zlato_odviezol( $uid, $m, $dat ); // vlak so zlatom zarobí majiteľom podielov v Kremnici
	$bana  = mytn_ban_odviezol( $uid, $m, $dat, $eur ); // a majiteľovi bane, z ktorej je
	$prm   = mytn_prm_odviezol( $uid, $m, $dat, (int) ( $in['prace'] ?? 0 ) >= 2, $eur ); // tovar z podniku alebo pre podnik hráča
	$kup   = mytn_kup_odviezol( $uid, $m, $dat, (int) ( $in['prace'] ?? 0 ) >= 2, $kziv ); // voda alebo hostia kúpeľov Korytnica
	$farmy = mytn_far_prijem( $uid ); // denný príjem zo zachránených fariem
	$po    = mytn_profil( $uid );
	$opr   = array();
	foreach ( array_diff_key( (array) $pred['zamky'], (array) $po['zamky'] ) as $o => $x ) {
		$opr[] = MYTN_OPRAVNENIA[ $o ][0];
	}
	return ( $karci || $panc || $vojna || $kory || $fan || $cier || $cadca || $handl || $zachr || ! empty( $dat['mj'] ) || 'den' === ( mytn_misie_hlavne()[ $vl ]['opak'] ?? '' ) ? array( 'hlavne' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( $uid ) ) : array() ) + ( $kv ? array( 'kv' => $kv[2] ) : array() ) + array( 'zrazky' => $dat['zr'] ?? array(), 'karci' => $karci, 'pancier' => $panc, 'vojna' => $vojna, 'korytnica' => $kory, 'fan' => $fan, 'cierna' => $cier, 'cadca' => $cadca, 'handlova' => $handl, 'zachrana' => $zachr, 'letmisia' => $letm, 'nezap' => $nz ? array( 'preco' => $nz, 'rola' => mytn_dvaja_povinne()[ $vl ] ?? 'let' ) : null, 'uz' => $uz[0], 'plan' => $pln ? array( 'ok' => $pln['ok'], 'chyba' => $pln['chyba'], 'nestal' => $pln['ok'] ? $pln['nestal'] : 0 ) : null, 'drez' => $drez, 'farma' => $farma, 'farmy' => $farmy, 'zlato' => $zlato, 'bana' => $bana, 'priemysel' => $prm, 'kupele' => $kup, 'nosnost' => $nosn, 'stanice' => $stan, 'sypka' => $syp, 'skuska' => $skus, 'kroky' => $ulohy ? array( $splne, count( $ulohy ), count( $nic ) ) : null, 'zmena' => $zmena, 'spol' => $spol, 'vyzvy' => $vyzvy, 'opravnenia' => $opr, 'priplatok' => $pred['priplatok'], 'noc' => $nocne ? array( 'n' => $nnas, 'eur' => $nocne ) : null, 'peniaze' => $eur, 'xp' => $xp, 'km' => (int) $m->km, 'nacas' => $nacas, 'mes' => $mes, 'vynechane' => $vyn, 'rychlost' => $ryc, 'hod' => $hod, 'bonus' => $bonus, 'prace' => $prace, 'ludia' => $ludia, 'profil' => $po, 'nova' => $po['uroven'] > $pred['uroven'], 'noveOdznaky' => array_values( array_diff( $po['odznaky'], $pred['odznaky'] ) ) );
}
