<?php
/**
 * My Trains: pôžičky od banky v herných eurách, karta Banka v Mojom biznise (src/banka.js), nastavenia v includes/admin-banka.php.
 * Hráč má naraz jednu pôžičku. Do sumy `volne` ju dostane každý, nad ňu musí jeho priemerný príjem uniesť dennú splátku aj s úrokom.
 * Do príjmu sa ráta len to, čo hráč naozaj zarobil: jazdy, úlohy a majetok. Dary, uvítanie, predaj, súťaže, výhry v herni a požičané peniaze nie.
 * Každú polnoc sa zúčtuje jeden deň: istina klesne a splátka pribudne do `dlzne`, odtiaľ ju banka strhne z účtu. Čo na účte chýba, ostane omeškané, rastie o pokutu a má prednosť pred nákupmi (mytn_zaplat).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_BANKA_CISLA = array(
	'max'     => array( 'Najvyššia pôžička (€)', 1000, 100000000, 1500000 ),
	'volne'   => array( 'Do akej sumy netreba príjem (€)', 0, 100000000, 50000 ),
	'urok'    => array( 'Úrok za deň z dlžnej sumy (desatiny percenta, 2 = 0,2 %)', 0, 50, 2 ),
	'podiel'  => array( 'Splátka môže byť najviac (% z denného príjmu)', 1, 100, 50 ),
	'okno'    => array( 'Príjem sa ráta z posledných (dní)', 1, 60, 14 ),
	'dnimax'  => array( 'Najdlhšie splácanie (dní)', 10, 365, 90 ),
	'odklad'  => array( 'Prvá splátka po (dňoch)', 1, 30, 3 ),
	'pokuta'  => array( 'Pokuta za deň omeškania (% z nezaplatených splátok)', 0, 50, 1 ),
	'pokmax'  => array( 'Všetky pokuty spolu najviac (% z pôžičky)', 0, 100, 10 ),
);
const MYTN_BANKA_MIN    = 1000; // najmenšia pôžička v €
const MYTN_BANKA_LEHOTY = array( 10, 30, 60, 90 );
const MYTN_BANKA_DNI    = 7; // príjem nového hráča sa delí aspoň toľkými dňami, jeden dobrý deň nestačí
const MYTN_BANKA_PRIJEM = array( 'jazda', 'uloha', 'bdepo', 'bdepoh', 'bstanica', 'bstanicah', 'bherna', 'bsypka', 'bfarma', 'bbana', 'bpriemysel', 'bkupele', 'bletisko', 'bkupalisko', 'bcbanka', 'bstadion' ); // druhy z mytn_biz_druh()
const MYTN_BANKA_PRED   = array( 'pozicka', 'oprava', 'pokuta', 'kolok', 'ine' ); // platby, pred ktorými banka omeškané splátky nesťahuje, aby hráč mohol jazdiť ďalej

function mytn_banka_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_pozicky';
}

/** aktivna = číslo hráča, kým pôžička trvá, potom NULL; jedinečný kľúč nepustí dve naraz. den = posledný zúčtovaný deň, n = koľko splátok už bolo. */
function mytn_banka_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( 'CREATE TABLE ' . mytn_banka_tab() . " (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  aktivna bigint(20) unsigned DEFAULT NULL,
  suma bigint(20) NOT NULL,
  urok int(11) NOT NULL DEFAULT 0,
  dni int(11) NOT NULL,
  splatka bigint(20) NOT NULL,
  istina bigint(20) NOT NULL,
  dlzne bigint(20) NOT NULL DEFAULT 0,
  zapl bigint(20) NOT NULL DEFAULT 0,
  pok bigint(20) NOT NULL DEFAULT 0,
  n int(11) NOT NULL DEFAULT 0,
  mesk int(11) NOT NULL DEFAULT 0,
  den char(10) NOT NULL,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  koniec bigint(20) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  UNIQUE KEY aktivna (aktivna),
  KEY hrac (user_id)
) {$wpdb->get_charset_collate()};" );
}

function mytn_banka_nast() {
	$o = get_option( 'mytn_banka_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ) );
	foreach ( MYTN_BANKA_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

function mytn_banka_lehoty( $n ) {
	$l = array_filter( MYTN_BANKA_LEHOTY, fn( $d ) => $d < $n['dnimax'] );
	return array_values( array_merge( $l, array( $n['dnimax'] ) ) );
}

function mytn_banka_urok( $istina, $urok ) {
	return (int) ceil( $istina * $urok / 1000 );
}

/** Rovnaká denná splátka na celý čas. Rovnaký výpočet je v src/banka.js. */
function mytn_banka_splatka( $suma, $dni, $urok ) {
	$r = $urok / 1000;
	return (int) ceil( ( $r > 0 ? $suma * $r / ( 1 - ( 1 + $r ) ** -$dni ) : $suma / $dni ) - 1e-6 );
}

/** Priemerný čistý príjem hráča za deň: zárobky bez opráv a pokút. */
function mytn_banka_prijem( $uid, $n ) {
	return mytn_banka_prijmy( $n, $uid )[ (int) $uid ] ?? 0;
}

/** To isté pre všetkých naraz: hráč => € za deň. $len = len tento hráč, 0 = všetci. Používa to aj rebríček hráčov (includes/bohati.php). */
function mytn_banka_prijmy( $n, $len = 0 ) {
	global $wpdb;
	$S = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, cas, druh, suma, raz FROM {$wpdb->prefix}mytn_pohyby WHERE ( user_id = %d OR %d = 0 ) AND cas >= %d AND suma <> 0 ORDER BY cas", $len, $len, mytn_polnoc( $n['okno'] - 1 ) ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = mytn_biz_druh( $r->druh, (int) $r->suma, (string) $r->raz );
		if ( $r->suma > 0 ? in_array( $d, MYTN_BANKA_PRIJEM, true ) : in_array( $d, array( 'oprava', 'pokuta' ), true ) ) {
			$u       = (int) $r->user_id;
			$S[ $u ] = array( ( $S[ $u ][0] ?? 0 ) + (int) $r->suma, $S[ $u ][1] ?? (int) $r->cas );
		}
	}
	$zajtra = mytn_polnoc( -1 );
	return array_map( fn( $q ) => max( 0, intdiv( $q[0], max( min( MYTN_BANKA_DNI, $n['okno'] ), min( $n['okno'], (int) ceil( ( $zajtra - $q[1] ) / 86400000 ) ) ) ) ), $S );
}

function mytn_banka_riadok( $uid ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_banka_tab() . ' WHERE aktivna = %d', $uid ) ); // phpcs:ignore WordPress.DB
}

/** Zmení pôžičku, len ak ju medzitým nezmenila iná požiadavka. Splatenú uzavrie. */
function mytn_banka_zmen( $r, $z ) {
	global $wpdb;
	$q = (object) array_merge( (array) $r, $z );
	$k = (int) $q->istina + (int) $q->dlzne > 0 ? '' : $wpdb->prepare( ', aktivna = NULL, koniec = %d', time() );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_banka_tab() . " SET istina = %d, dlzne = %d, zapl = %d, pok = %d, n = %d, mesk = %d, den = %s$k WHERE id = %d AND aktivna = %d AND istina = %d AND dlzne = %d AND den = %s", $q->istina, $q->dlzne, $q->zapl, $q->pok, $q->n, $q->mesk, $q->den, $r->id, $r->user_id, $r->istina, $r->dlzne, $r->den ) ); // phpcs:ignore WordPress.DB
}

/** Strhne z účtu $eur a pôžičku zmení podľa $z, oboje naraz alebo nič. */
function mytn_banka_plat( $r, $eur, $z, $popis ) {
	global $wpdb;
	$wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB
	$ok = mytn_banka_zmen( $r, $z + array( 'zapl' => $r->zapl + $eur ) ) && mytn_zaplat( (int) $r->user_id, $eur, 'pozicka', $popis );
	$wpdb->query( $ok ? 'COMMIT' : 'ROLLBACK' ); // phpcs:ignore WordPress.DB
	return $ok;
}

/** Zmena pôžičky za jeden ďalší deň: pokuta za omeškané, úrok a splátka. */
function mytn_banka_den( $r, $n ) {
	$u = mytn_banka_urok( $r->istina, $r->urok );
	$s = $r->n + 1 >= $r->dni ? $r->istina + $u : min( $r->istina + $u, (int) $r->splatka );
	$p = min( (int) ceil( $r->dlzne * $n['pokuta'] / 100 ), max( 0, intdiv( $r->suma * $n['pokmax'], 100 ) - $r->pok ) );
	return array(
		'istina' => $r->istina + $u - $s,
		'dlzne'  => $r->dlzne + $s + $p,
		'pok'    => $r->pok + $p,
		'n'      => $r->istina > 0 ? $r->n + 1 : $r->n,
		'mesk'   => $r->dlzne > 0 ? $r->mesk + 1 : 0,
		'den'    => ( new DateTimeImmutable( $r->den ) )->modify( '+1 day' )->format( 'Y-m-d' ),
	);
}

/** Zúčtuje všetky dni do dneška a stiahne, čo je dlžné a na účte sú na to peniaze. Vráti trvajúcu pôžičku alebo null. */
function mytn_banka_vyrovnaj( $uid ) {
	global $wpdb;
	$n    = null;
	$dnes = mytn_ms_datum( mytn_polnoc() );
	for ( $i = 0; $i < 1000; $i++ ) {
		$r = mytn_banka_riadok( $uid );
		if ( ! $r ) {
			return null;
		}
		$n = $n ? $n : mytn_banka_nast();
		$x = $r->dlzne > 0 ? min( (int) $r->dlzne, (int) $wpdb->get_var( $wpdb->prepare( "SELECT peniaze FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ) ) : 0; // phpcs:ignore WordPress.DB
		if ( $x > 0 ) {
			mytn_banka_plat( $r, $x, array( 'dlzne' => $r->dlzne - $x ), 'Splátka pôžičky' );
		} elseif ( $r->den < $dnes ) {
			$z = mytn_banka_den( $r, $n );
			if ( mytn_banka_zmen( $r, $z ) && 1 === $z['mesk'] ) {
				mytn_rv_zapis( $uid, 0, 'banka', 'Na splátku pôžičky si nemal dosť peňazí. Banke dlhuješ ' . mytn_rv_eur( $z['dlzne'] ) . ', stiahne si ich z ďalších zárobkov.' );
			}
		} else {
			return $r;
		}
	}
	return $r;
}

/** Koľko stojí splatenie hneď: dlžná suma, omeškané splátky a úrok za dnešok. */
function mytn_banka_vsetko( $r ) {
	return (int) $r->istina + (int) $r->dlzne + mytn_banka_urok( $r->istina, $r->urok );
}

/** Údaj pre mapu v Mojom biznise. */
function mytn_banka_kratko( $uid ) {
	$n = mytn_banka_nast();
	$r = mytn_banka_riadok( $uid );
	return array( 'zap' => $n['zap'], 'max' => $n['max'], 'dlh' => $r ? (int) $r->istina + (int) $r->dlzne : 0 );
}

function mytn_banka_stav( $uid ) {
	$r = mytn_banka_vyrovnaj( $uid );
	$n = mytn_banka_nast();
	$e = mytn_banka_prijem( $uid, $n );
	return $n + array(
		'min'    => MYTN_BANKA_MIN,
		'lehoty' => mytn_banka_lehoty( $n ),
		'prijem' => $e,
		'unesie' => intdiv( $e * $n['podiel'], 100 ),
		'p'      => $r ? array( 'suma' => (int) $r->suma, 'dlh' => (int) $r->istina + (int) $r->dlzne, 'dlzne' => (int) $r->dlzne, 'splatka' => (int) $r->splatka, 'zostava' => max( 0, $r->dni - $r->n ), 'zapl' => (int) $r->zapl, 'urok' => (int) $r->urok, 'vsetko' => mytn_banka_vsetko( $r ), 'dalsia' => ( new DateTimeImmutable( $r->den ) )->modify( '+1 day' )->format( 'Y-m-d' ) ) : null,
		'profil' => mytn_profil( $uid ),
	);
}

/** Vyplatí pôžičku. Vráti true alebo text chyby. */
function mytn_banka_pozicaj( $uid, $suma, $dni, $splatka ) {
	global $wpdb;
	$n = mytn_banka_nast();
	if ( ! $n['zap'] ) {
		return 'Banka teraz nové pôžičky nedáva.';
	}
	if ( $suma < MYTN_BANKA_MIN || $suma > $n['max'] ) {
		return 'Banka požičiava od ' . mytn_rv_eur( MYTN_BANKA_MIN ) . ' do ' . mytn_rv_eur( $n['max'] ) . '.';
	}
	if ( ! in_array( $dni, mytn_banka_lehoty( $n ), true ) ) {
		return 'Takú dobu splácania banka nemá v ponuke.';
	}
	$mam = 'Jednu pôžičku už máš. Najprv ju splať, potom si môžeš požičať znova.';
	if ( mytn_banka_vyrovnaj( $uid ) ) {
		return $mam;
	}
	$s = mytn_banka_splatka( $suma, $dni, $n['urok'] );
	if ( abs( $s - $splatka ) > 1 ) { // 1 € je rozdiel v zaokrúhlení medzi prehliadačom a serverom
		return 'Podmienky banky sa medzitým zmenili, splátka je ' . mytn_rv_eur( $s ) . ' za deň. Otvor kartu Banka znova.';
	}
	if ( $suma > $n['volne'] ) {
		$u = intdiv( mytn_banka_prijem( $uid, $n ) * $n['podiel'], 100 );
		if ( $s > $u ) {
			return 'Na takú pôžičku nemáš dosť vysoký príjem. Splátka by bola ' . mytn_rv_eur( $s ) . ' za deň, z tvojho príjmu môže byť najviac ' . mytn_rv_eur( $u ) . '.';
		}
	}
	mytn_profil_zaloz( $uid );
	$den = mytn_ms_datum( mytn_polnoc( 1 - $n['odklad'] ) );
	$sql = $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_banka_tab() . ' (user_id, aktivna, suma, urok, dni, splatka, istina, den, cas) VALUES (%d, %d, %d, %d, %d, %d, %d, %s, %d)', $uid, $uid, $suma, $n['urok'], $dni, $s, $suma, $den, time() );
	for ( $i = 0; $i < 2; $i++ ) {
		$wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB
		$je = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		if ( 1 === (int) $je && mytn_na_ucet( $uid, $suma, 'pozicka', 'Pôžička od banky' ) ) {
			$wpdb->query( 'COMMIT' ); // phpcs:ignore WordPress.DB
			return true;
		}
		$wpdb->query( 'ROLLBACK' ); // phpcs:ignore WordPress.DB
		if ( false !== $je ) {
			break;
		}
		mytn_banka_install(); // tabuľka po vydaní nevznikla
	}
	return mytn_banka_riadok( $uid ) ? $mam : 'Pôžičku sa nepodarilo zapísať, nič sa nezmenilo. Skús to o chvíľu znova.';
}

/** Splatí celú pôžičku naraz. Vráti true alebo text chyby. */
function mytn_banka_splat( $uid, $cena ) {
	$r = mytn_banka_vyrovnaj( $uid );
	if ( ! $r ) {
		return 'Pôžička je už splatená.';
	}
	$e = mytn_banka_vsetko( $r );
	if ( $e !== $cena ) {
		return 'Na splatenie treba ' . mytn_rv_eur( $e ) . '. Otvor kartu Banka znova.';
	}
	if ( mytn_profil( $uid )['peniaze'] < $e ) {
		return 'Na účte nemáš dosť peňazí.';
	}
	return mytn_banka_plat( $r, $e, array( 'istina' => 0, 'dlzne' => 0 ), 'Splatenie celej pôžičky' ) ? true : 'Splatenie sa nepodarilo, nič sme ti nestrhli. Skús to znova.';
}

function mytn_banka_rest( WP_REST_Request $q ) {
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$c   = fn( $k ) => is_int( $in[ $k ] ?? null ) ? $in[ $k ] : -1;
	$r   = 'stav' === $a ? true : ( 'pozicaj' === $a ? mytn_banka_pozicaj( $uid, $c( 'suma' ), $c( 'dni' ), $c( 'splatka' ) ) : ( 'splat' === $a ? mytn_banka_splat( $uid, $c( 'cena' ) ) : 'Neznáma akcia.' ) );
	return true === $r ? mytn_banka_stav( $uid ) : new WP_Error( 'banka', $r, array( 'status' => 409 ) );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/banka', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => 'mytn_banka_rest' ) );
} );

add_action( 'init', function () {
	if ( function_exists( 'wp_next_scheduled' ) && ! wp_next_scheduled( 'mytn_banka_tik' ) ) {
		wp_schedule_event( time() + 120, 'hourly', 'mytn_banka_tik' );
	}
} );

/** Každú hodinu: splátky hráčov, ktorí teraz nehrajú. Čo nestihne za 20 sekúnd, dokončí ďalšia hodina. */
add_action( 'mytn_banka_tik', function () {
	global $wpdb;
	$z = microtime( true );
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( 'SELECT user_id FROM ' . mytn_banka_tab() . ' WHERE aktivna IS NOT NULL AND (den < %s OR dlzne > 0) ORDER BY den', mytn_ms_datum( mytn_polnoc() ) ) ) as $u ) { // phpcs:ignore WordPress.DB
		mytn_banka_vyrovnaj( (int) $u );
		if ( microtime( true ) - $z > 20 ) {
			return;
		}
	}
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( mytn_banka_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );
