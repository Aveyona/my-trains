<?php
/**
 * My Trains: herňa Disrespect na poschodí stanice Ružomberok. Vojde do nej každý prihlásený hráč, ale len pešo dverami stanice (úkon „vstup“, polohu cestujúceho overí mytn_cestujuci_kde). Z prehier majú podiel majitelia stanice (includes/podiely.php cez mytn_herna_prehry). Hrá sa len o hernú menu, za skutočné peniaze sa nedá nič kúpiť ani vybrať.
 * RULETA JE JEDNA PRE VŠETKÝCH: kolá idú podľa hodín servera, každé má číslo ( čas / MYTN_HERNA_KOLO ). Prvých MYTN_HERNA_STAVKY sekúnd sa stavia, potom server vylosuje číslo ( random_int, 0 až 36 ) a zapíše ho raz do mytn_herna_kola. Losuje sa vždy až po uzavretí stávok, dovtedy číslo nikde neexistuje, takže sa nedá zistiť vopred. Z prehliadača prídu len stávky.
 * Hráč má v jednom kole jednu stávku ( riadok kolo + user_id ). Platí sa s kľúčom herna-s-KOLO-HRÁČ, výhra s kľúčom herna-v-KOLO-HRÁČ, takže sa po výpadku ani pri súbehu nezapíše dvakrát. Kolá dorovná prvá požiadavka, ktorá príde po losovaní, aj hráčom, ktorí už odišli.
 * Strop je na číslo a na jedno kolo, počet kôl ani denná prehra obmedzené nie sú (majiteľ 30. 12.). Posledné peniaze na účte sa staviť nedajú.
 * Stávka na vlak: hráč si vopred zvolí tri čísla. Ak padnú v troch kolách po sebe presne v tomto poradí, dostane rušeň s vozňami. Šanca je 1 : 37³ = 1 k 50 653 a hra ju hráčovi ukazuje.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_HERNA_ST      = 'Ružomberok';
const MYTN_HERNA_KOLO    = 45000; // ms trvá jedno kolo
const MYTN_HERNA_STAVKY  = 30000; // ms od začiatku kola sa dá staviť
const MYTN_HERNA_LOS     = 31000; // ms od začiatku kola sa losuje; medzera je na stávky, ktoré sú práve na ceste
const MYTN_HERNA_VNUTRI  = 600000; // ms bez ozvania, potom hráč už nie je v herni
const MYTN_HERNA_VIDNO   = 20000; // ms od posledného ohlásenia miesta hráča vnútri stanice ešte vidno
const MYTN_HERNA_ZETON   = 10; // € najmenší žetón, stávky sú jeho násobky
const MYTN_HERNA_CISLO   = 5000; // € najviac na jedno číslo
const MYTN_HERNA_TOCENIE = 50000; // € najviac na jedno kolo spolu
const MYTN_HERNA_REZERVA = 5000; // € vždy ostane na účte
const MYTN_HERNA_VLAK    = 10; // € stojí stávka na vlak
const MYTN_HERNA_VYHRA   = array( array( 1, '350' ), array( 0, 'B' ), array( 0, 'B' ), array( 0, 'B' ) ); // vlak: rušeň? a typ z cenníka
const MYTN_HERNA_CERVENE = array( 1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36 );

function mytn_herna_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_herna (
  user_id bigint(20) unsigned NOT NULL,
  den varchar(10) NOT NULL DEFAULT '',
  prehra int(11) NOT NULL DEFAULT 0,
  tocenia int(10) unsigned NOT NULL DEFAULT 0,
  vsadene bigint(20) NOT NULL DEFAULT 0,
  vyhrate bigint(20) NOT NULL DEFAULT 0,
  tipy varchar(12) NOT NULL DEFAULT '',
  trafene tinyint(3) unsigned NOT NULL DEFAULT 0,
  odkola bigint(20) unsigned NOT NULL DEFAULT 0,
  vnutri bigint(20) unsigned NOT NULL DEFAULT 0,
  kde varchar(250) NOT NULL DEFAULT '',
  kdems bigint(20) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (user_id),
  KEY vnutri (vnutri),
  KEY kdems (kdems)
) {$wpdb->get_charset_collate()};" );
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_herna_dni (
  den varchar(10) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  prehra int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (den,user_id)
) {$wpdb->get_charset_collate()};" );
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_herna_kola (
  kolo bigint(20) unsigned NOT NULL,
  cislo tinyint(3) unsigned NOT NULL,
  PRIMARY KEY  (kolo)
) {$wpdb->get_charset_collate()};" );
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_herna_stavky (
  kolo bigint(20) unsigned NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  den varchar(10) NOT NULL DEFAULT '',
  eur int(11) NOT NULL DEFAULT 0,
  vyhra int(11) NOT NULL DEFAULT 0,
  stav tinyint(3) unsigned NOT NULL DEFAULT 0,
  stavky text NOT NULL,
  PRIMARY KEY  (kolo,user_id),
  KEY stav (stav,kolo)
) {$wpdb->get_charset_collate()};" );
}

/** Pripočíta hráčovi k danému dňu čistú prehru (výhra je záporná). Z týchto riadkov sa vypláca zisk majiteľom stanice. */
function mytn_herna_den( $uid, $den, $eur ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_herna_dni';
	$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (den, user_id) VALUES (%s, %d)", $den, $uid ) ); // phpcs:ignore WordPress.DB
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET prehra = prehra + %d WHERE den = %s AND user_id = %d", $eur, $den, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Čisté prehry hráčov za deň ( 'Y-m-d' slovenského času ): user_id => €, pri výhre záporné. Bez skúšobných účtov. */
function mytn_herna_prehry( $den ) {
	global $wpdb;
	$o = array();
	mytn_herna_vyrovnaj();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, prehra FROM {$wpdb->prefix}mytn_herna_dni WHERE den = %s", $den ) . mytn_bez_testerov() ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ (int) $r->user_id ] = (int) $r->prehra;
	}
	return $o;
}

/** Koľkonásobok stávky sa vráti (aj so vkladom), keď padne číslo $n. Neznáme pole vráti null. */
function mytn_herna_nasobok( $pole, $n ) {
	if ( preg_match( '/^n(\d|[12]\d|3[0-6])$/', $pole, $m ) ) {
		return (int) $m[1] === $n ? 36 : 0;
	}
	if ( preg_match( '/^([ts])([123])$/', $pole, $m ) ) { // tucet, stĺpec
		return $n > 0 && ( 't' === $m[1] ? intdiv( $n - 1, 12 ) : ( $n - 1 ) % 3 ) === (int) $m[2] - 1 ? 3 : 0;
	}
	$c = in_array( $n, MYTN_HERNA_CERVENE, true );
	$v = array( 'cervena' => $c, 'cierna' => ! $c, 'parne' => 0 === $n % 2, 'neparne' => 1 === $n % 2, 'male' => $n <= 18, 'velke' => $n > 18 );
	return isset( $v[ $pole ] ) ? ( $n > 0 && $v[ $pole ] ? 2 : 0 ) : null;
}

/** Skontroluje stávky z prehliadača: pole => €. Vráti array( stávky, chyba ). */
function mytn_herna_stavky( $in ) {
	$s = array();
	foreach ( is_array( $in ) ? $in : array() as $k => $e ) {
		if ( null === mytn_herna_nasobok( (string) $k, 0 ) || ! is_int( $e ) || $e < MYTN_HERNA_ZETON || $e % MYTN_HERNA_ZETON ) {
			return array( array(), 'Táto stávka neplatí.' );
		}
		if ( 'n' === $k[0] && 'neparne' !== $k && $e > MYTN_HERNA_CISLO ) {
			return array( array(), 'Na jedno číslo môžeš staviť najviac ' . mytn_rv_eur( MYTN_HERNA_CISLO ) . '.' );
		}
		$s[ $k ] = $e;
	}
	return array( $s, array_sum( $s ) > MYTN_HERNA_TOCENIE ? 'V jednom kole môžeš staviť spolu najviac ' . mytn_rv_eur( MYTN_HERNA_TOCENIE ) . '.' : '' );
}

/** Riadok hráča, prvýkrát ho založí. Denná prehra sa o polnoci začína rátať od nuly. */
function mytn_herna_riadok( $uid ) {
	global $wpdb;
	$t   = $wpdb->prefix . 'mytn_herna';
	$q   = $wpdb->prepare( "SELECT * FROM $t WHERE user_id = %d", $uid ); // phpcs:ignore WordPress.DB
	$r   = $wpdb->get_row( $q ); // phpcs:ignore WordPress.DB
	$den = mytn_ms_datum( time() * 1000 );
	if ( ! $r ) {
		if ( false === $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (user_id, den) VALUES (%d, %s)", $uid, $den ) ) ) { // phpcs:ignore WordPress.DB
			mytn_herna_install();
			$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (user_id, den) VALUES (%d, %s)", $uid, $den ) ); // phpcs:ignore WordPress.DB
		}
		$r = $wpdb->get_row( $q ); // phpcs:ignore WordPress.DB
	}
	if ( $r && $r->den !== $den ) {
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET den = %s, prehra = 0 WHERE user_id = %d AND den <> %s", $den, $uid, $den ) ); // phpcs:ignore WordPress.DB
		$r = $wpdb->get_row( $q ); // phpcs:ignore WordPress.DB
	}
	return $r;
}

/** Hodiny kôl: array( číslo kola, koľko ms z neho uplynulo ). */
function mytn_herna_kolo() {
	$t = mytn_herna_cas();
	return array( intdiv( $t, MYTN_HERNA_KOLO ), $t % MYTN_HERNA_KOLO );
}
if ( ! function_exists( 'mytn_herna_cas' ) ) { // skúška si čas posúva sama
	function mytn_herna_cas() {
		return (int) ( microtime( true ) * 1000 );
	}
}

/** Číslo, ktoré padlo v kole $k; null, kým sa ešte nesmie losovať. Losuje prvá požiadavka po uzavretí, ostatné dostanú to isté číslo. */
function mytn_herna_cislo( $k ) {
	global $wpdb;
	list( $teraz, $ms ) = mytn_herna_kolo();
	if ( $k > $teraz || ( $k === $teraz && $ms < MYTN_HERNA_LOS ) ) {
		return null;
	}
	$t = $wpdb->prefix . 'mytn_herna_kola';
	$q = $wpdb->prepare( "SELECT cislo FROM $t WHERE kolo = %d", $k ); // phpcs:ignore WordPress.DB
	$n = $wpdb->get_var( $q ); // phpcs:ignore WordPress.DB
	if ( null === $n ) {
		$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (kolo, cislo) VALUES (%d, %d)", $k, random_int( 0, 36 ) ) ); // phpcs:ignore WordPress.DB
		$n = $wpdb->get_var( $q ); // phpcs:ignore WordPress.DB
	}
	return null === $n ? null : (int) $n;
}

/** Výhra zo stávok pole => € pri čísle $n: array( €, vyhraté polia ). */
function mytn_herna_vyhra( $S, $n ) {
	$v = 0;
	$k = array();
	foreach ( $S as $p => $e ) {
		$z = $e * mytn_herna_nasobok( $p, $n );
		$v += $z;
		if ( $z ) {
			$k[] = $p;
		}
	}
	return array( $v, $k );
}

/** Vyplatí stávky z vylosovaných kôl. Bez $uid najviac 50 najstarších od všetkých, aj tých, čo už odišli. */
function mytn_herna_vyrovnaj( $uid = 0 ) {
	global $wpdb;
	list( $k, $ms ) = mytn_herna_kolo();
	$t = $wpdb->prefix . 'mytn_herna_stavky';
	$h = $wpdb->prefix . 'mytn_herna';
	$q = $wpdb->prepare( "SELECT * FROM $t WHERE stav < 2 AND kolo < %d", $ms < MYTN_HERNA_LOS ? $k : $k + 1 ) . ( $uid ? $wpdb->prepare( ' AND user_id = %d', $uid ) : '' ) . ' ORDER BY kolo LIMIT 50'; // phpcs:ignore WordPress.DB
	foreach ( (array) $wpdb->get_results( $q ) as $r ) { // phpcs:ignore WordPress.DB
		$kto   = (int) $r->user_id;
		$kolo  = (int) $r->kolo;
		$nova  = 0 === (int) $r->stav; // požiadavka spadla medzi platbou a označením, alebo ešte beží
		if ( $nova && ! mytn_pohyb_je( "herna-s-$kolo-$kto" ) ) {
			if ( $kolo < $k - 4 ) {
				$wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE kolo = %d AND user_id = %d AND stav = 0", $kolo, $kto ) ); // phpcs:ignore WordPress.DB
			}
			continue;
		}
		$n = mytn_herna_cislo( $kolo );
		if ( null === $n ) {
			continue;
		}
		list( $v ) = mytn_herna_vyhra( (array) json_decode( $r->stavky, true ), $n );
		$wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB -- označenie, výhra aj denný súčet sa zapíšu naraz alebo vôbec
		$ok = 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET stav = 2, vyhra = %d WHERE kolo = %d AND user_id = %d AND stav = %d", $v, $kolo, $kto, $r->stav ) ); // phpcs:ignore WordPress.DB
		if ( $ok && $v && ! mytn_na_ucet( $kto, $v, 'herna', "Ruleta, výhra na čísle $n", "herna-v-$kolo-$kto" ) && ! mytn_pohyb_je( "herna-v-$kolo-$kto" ) ) {
			$wpdb->query( 'ROLLBACK' ); // phpcs:ignore WordPress.DB
			$wpdb->query( $wpdb->prepare( "UPDATE $t SET stav = %d, vyhra = 0 WHERE kolo = %d AND user_id = %d", $r->stav, $kolo, $kto ) ); // phpcs:ignore WordPress.DB -- tabuľky bez transakcií
			continue;
		}
		if ( $ok ) {
			if ( $v ) {
				$wpdb->query( $wpdb->prepare( "UPDATE $h SET vyhrate = vyhrate + %d, prehra = prehra - IF(den = %s, %d, 0) WHERE user_id = %d", $v, $r->den, $v, $kto ) ); // phpcs:ignore WordPress.DB
			}
			mytn_herna_den( $kto, $r->den, ( $nova ? (int) $r->eur : 0 ) - $v );
		}
		$wpdb->query( 'COMMIT' ); // phpcs:ignore WordPress.DB
	}
}

/** Posunie stávku na vlak o všetky kolá, ktoré už padli. Vráti aktuálny riadok hráča. */
function mytn_herna_vlak( $uid, $r ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_herna';
	while ( '' !== $r->tipy ) {
		$T = array_map( 'intval', explode( ',', $r->tipy ) );
		$i = (int) $r->trafene;
		if ( ! (int) $r->odkola ) { // stávka spred spoločnej rulety pokračuje od najbližšieho kola
			list( $k, $ms ) = mytn_herna_kolo();
			$wpdb->query( $wpdb->prepare( "UPDATE $t SET odkola = %d WHERE user_id = %d AND odkola = 0", $k + ( $ms < MYTN_HERNA_STAVKY ? 0 : 1 ) - $i, $uid ) ); // phpcs:ignore WordPress.DB
		} else {
			$n = mytn_herna_cislo( (int) $r->odkola + $i );
			if ( null === $n ) {
				break;
			}
			$ok  = $T[ $i ] === $n;
			$kon = ! $ok || 2 === $i;
			$z   = 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET tipy = %s, trafene = %d, odkola = %d WHERE user_id = %d AND odkola = %d AND trafene = %d AND tipy = %s", $kon ? '' : $r->tipy, $kon ? 0 : $i + 1, $kon ? 0 : $r->odkola, $uid, $r->odkola, $i, $r->tipy ) ); // phpcs:ignore WordPress.DB
			if ( $z && $ok && 2 === $i && mytn_pohyb( $uid, 0, 'herna', 'Výhra vlaku v herni', "herna-w-{$r->odkola}-$uid" ) ) {
				mytn_herna_daj_vlak( $uid );
			}
		}
		$r = mytn_herna_riadok( $uid );
	}
	return $r;
}

/** Kto je pri stole a čo stavil v kole $k; najprv ja. Mená sú verejné mená hráčov, čísla účtov sa neposielajú. */
function mytn_herna_stol( $uid, $k, $n ) {
	global $wpdb;
	$p = $wpdb->prefix;
	$L = array( $uid => null );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, eur, stavky FROM {$p}mytn_herna_stavky WHERE kolo = %d AND stav > 0 ORDER BY eur DESC LIMIT 40", $k ) ) as $r ) { // phpcs:ignore WordPress.DB
		$L[ (int) $r->user_id ] = $r;
	}
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT user_id FROM {$p}mytn_herna WHERE vnutri > %d ORDER BY vnutri DESC LIMIT 40", mytn_herna_cas() - 90000 ) ) as $u ) { // phpcs:ignore WordPress.DB
		$L += array( (int) $u => null );
	}
	$o = array();
	foreach ( $L as $u => $r ) {
		$S   = $r ? (array) json_decode( $r->stavky, true ) : array();
		$o[] = array( 'id' => (int) $u, 'm' => mytn_meno( $u ), 'ja' => $u === $uid, 'e' => $r ? (int) $r->eur : 0, 's' => (object) $S, 'v' => $r && null !== $n ? mytn_herna_vyhra( $S, $n )[0] : null );
	}
	return $o;
}

function mytn_herna_stav( $uid ) {
	global $wpdb;
	mytn_herna_vyrovnaj( $uid );
	mytn_herna_vyrovnaj();
	$r = mytn_herna_vlak( $uid, mytn_herna_riadok( $uid ) );
	$c = mytn_cennik();
	$e = 0;
	foreach ( MYTN_HERNA_VYHRA as $v ) {
		$e += (int) ( $c[ $v[0] ? 'r' : 'v' ][ $v[1] ]['c'] ?? 0 );
	}
	list( $k, $ms ) = mytn_herna_kolo();
	$n = mytn_herna_cislo( $k );
	return array(
		'tipy'    => '' === $r->tipy ? array() : array_map( 'intval', explode( ',', $r->tipy ) ),
		'trafene' => (int) $r->trafene,
		'odkola'  => (int) $r->odkola,
		'kolo'    => $k,
		'ms'      => $ms,
		'cislo'   => $n,
		'polia'   => array_values( array_filter( array_map( 'strval', array_merge( array_map( fn( $i ) => 'n' . $i, range( 0, 36 ) ), array( 't1', 't2', 't3', 's1', 's2', 's3', 'cervena', 'cierna', 'parne', 'neparne', 'male', 'velke' ) ) ), fn( $p ) => null !== $n && mytn_herna_nasobok( $p, $n ) ) ),
		'stol'    => mytn_herna_stol( $uid, $k, $n ),
		'hist'    => array_map( 'intval', (array) $wpdb->get_col( "SELECT cislo FROM {$wpdb->prefix}mytn_herna_kola ORDER BY kolo DESC LIMIT 8" ) ), // phpcs:ignore WordPress.DB
		'nast'    => array( 'cislo' => MYTN_HERNA_CISLO, 'tocenie' => MYTN_HERNA_TOCENIE, 'rezerva' => MYTN_HERNA_REZERVA, 'vlak' => MYTN_HERNA_VLAK, 'cena' => $e, 'kolo' => MYTN_HERNA_KOLO, 'stavky' => MYTN_HERNA_STAVKY, 'los' => MYTN_HERNA_LOS ),
		'profil'  => mytn_profil( $uid ),
	);
}

/** Strhne vklad s kľúčom, z účtu nikdy viac, než na ňom je. Vráti text chyby alebo ''. */
function mytn_herna_vklad( $uid, $eur, $popis, $raz ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_herna';
	$r = mytn_herna_riadok( $uid );
	if ( mytn_profil( $uid )['peniaze'] - $eur < MYTN_HERNA_REZERVA ) {
		return 'Posledných ' . mytn_rv_eur( MYTN_HERNA_REZERVA ) . ' na účte ti herňa nechá, tie sa staviť nedajú.';
	}
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET tocenia = tocenia + 1, prehra = prehra + IF(den = %s, %d, 0), vsadene = vsadene + %d WHERE user_id = %d", $r->den, $eur, $eur, $uid ) ); // phpcs:ignore WordPress.DB
	if ( ! mytn_zaplat( $uid, $eur, 'herna', $popis, $raz ) ) {
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET prehra = prehra - IF(den = %s, %d, 0), vsadene = vsadene - %d WHERE user_id = %d", $r->den, $eur, $eur, $uid ) ); // phpcs:ignore WordPress.DB
		return mytn_pohyb_je( $raz ) ? '' : 'Na účte nemáš dosť peňazí.';
	}
	return '';
}

/** Prijme stávky do kola $kolo. Tá istá požiadavka poslaná znova už nič nestrhne. Vráti text chyby alebo ''. */
function mytn_herna_stav_kolo( $uid, $kolo, $in ) {
	global $wpdb;
	$t   = $wpdb->prefix . 'mytn_herna_stavky';
	$raz = "herna-s-$kolo-$uid";
	$kde = $wpdb->prepare( 'kolo = %d AND user_id = %d', $kolo, $uid );
	$je  = $wpdb->get_row( "SELECT stav FROM $t WHERE $kde" ); // phpcs:ignore WordPress.DB
	if ( $je && ( (int) $je->stav || mytn_pohyb_je( $raz ) ) ) {
		return ''; // odpoveď sa hráčovi cestou stratila, stávka platí
	}
	if ( $je ) {
		return 'Tvoja stávka sa ešte spracúva.';
	}
	list( $S, $x ) = mytn_herna_stavky( $in );
	if ( '' !== $x || ! $S ) {
		return '' !== $x ? $x : 'Najprv polož stávku.';
	}
	list( $k, $ms ) = mytn_herna_kolo();
	if ( $kolo !== $k || $ms >= MYTN_HERNA_STAVKY ) {
		return 'Stávky v tomto kole sú už uzavreté. Skús ďalšie kolo.';
	}
	$e   = array_sum( $S );
	$den = mytn_herna_riadok( $uid )->den;
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (kolo, user_id, den, eur, stavky) VALUES (%d, %d, %s, %d, %s)", $kolo, $uid, $den, $e, wp_json_encode( $S ) ) ) ) { // phpcs:ignore WordPress.DB
		return 'Tvoja stávka sa ešte spracúva.';
	}
	$x = $wpdb->get_var( $wpdb->prepare( "SELECT kolo FROM {$wpdb->prefix}mytn_herna_kola WHERE kolo = %d", $kolo ) ) ? 'Stávky v tomto kole sú už uzavreté. Skús ďalšie kolo.' : mytn_herna_vklad( $uid, $e, 'Ruleta, stávka', $raz ); // phpcs:ignore WordPress.DB
	if ( '' !== $x ) {
		$wpdb->query( "DELETE FROM $t WHERE $kde AND stav = 0" ); // phpcs:ignore WordPress.DB
		return $x;
	}
	if ( 1 === (int) $wpdb->query( "UPDATE $t SET stav = 1 WHERE $kde AND stav = 0" ) ) { // phpcs:ignore WordPress.DB
		mytn_herna_den( $uid, $den, $e );
	}
	return '';
}

/** Vyhraný vlak pribudne medzi vlastné vozidlá hráča. Vráti názvy vozidiel. */
function mytn_herna_daj_vlak( $uid ) {
	global $wpdb;
	$o = array();
	foreach ( MYTN_HERNA_VYHRA as $v ) {
		$c = mytn_cennik()[ $v[0] ? 'r' : 'v' ][ $v[1] ] ?? null;
		if ( $c ) {
			$wpdb->insert( $wpdb->prefix . 'mytn_garaz', array( 'user_id' => $uid, 'rusen' => $v[0], 'typ' => $v[1], 'cena' => $c['c'], 'cas' => time(), 'data' => '{}' ), array( '%d', '%d', '%s', '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
			$o[] = $c['n'];
		}
	}
	return $o;
}

/**
 * Pozvánka k rulete ( správa herpozvi cez mytn_spravy, odpoveď herano alebo hernie ). Vráti '' alebo prečo sa nedá poslať.
 * Toho istého hráča možno pozvať raz za MYTN_HERNA_POZV sekúnd, aj keď odmietol, a za hodinu poslať najviac 10 pozvánok.
 */
defined( 'MYTN_HERNA_POZV' ) || define( 'MYTN_HERNA_POZV', 900 );
function mytn_herna_pozvi( $uid, $komu ) {
	global $wpdb;
	if ( $komu < 1 || $komu === (int) $uid || ! get_userdata( $komu ) || in_array( (int) $uid, mytn_vys_stlmeni( $komu ), true ) ) {
		return 'Tohto hráča nemožno pozvať.';
	}
	$r = mytn_herna_riadok( $komu );
	if ( $r && (int) $r->vnutri >= mytn_herna_cas() - 90000 ) {
		return mytn_meno( $komu ) . ' už v herni je.';
	}
	$kl = 'mytn_herpozv_' . $uid . '_' . $komu;
	$do = (int) get_transient( $kl ) - time();
	if ( $do > 0 ) {
		return 'Tohto hráča si už pozval. Znova ho môžeš pozvať o ' . (int) ceil( $do / 60 ) . ' min.';
	}
	$n = (int) get_transient( 'mytn_herpozvy_' . $uid );
	if ( $n >= 10 ) {
		return 'Poslal si priveľa pozvánok, skús to o hodinu.';
	}
	$now  = (int) round( microtime( true ) * 1000 );
	$mimo = ! mytn_vezie_kde( $komu, mytn_vezie_vsetci( $now ), $now ) && ! $wpdb->get_var( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $komu, $now - 40000 ) ); // phpcs:ignore WordPress.DB
	if ( $mimo && ! mytn_push_moze( $komu, 'pozvanka' ) ) {
		return 'Tento hráč teraz nie je v hre a upozornenie sa mu poslať nedá.';
	}
	set_transient( $kl, time() + MYTN_HERNA_POZV, MYTN_HERNA_POZV );
	set_transient( 'mytn_herpozvy_' . $uid, $n + 1, HOUR_IN_SECONDS );
	mytn_spol_sprava( $uid, $komu, 'herpozvi', '', -1, $now );
	if ( $mimo ) {
		mytn_push_posli( $komu, array( 'title' => mytn_meno( $uid ) . ' ťa volá k rulete', 'body' => 'Herňa Disrespect je v stanici ' . MYTN_HERNA_ST . '. Pozvánka platí 15 minút.', 'tag' => 'mytn-pozvanka', 'pozvanka' => (int) $wpdb->insert_id, 'ttl' => 840 ) );
	}
	return '';
}

/** Odpoveď na pozvánku: true, ak ešte platila. $hned = príde hneď, inak až po svojej jazde. */
function mytn_herna_odpoved( $uid, $id, $ano, $hned ) {
	global $wpdb;
	$ts  = $wpdb->prefix . 'mytn_spravy';
	$now = (int) round( microtime( true ) * 1000 );
	$p   = $wpdb->get_row( $wpdb->prepare( "SELECT id, od FROM $ts WHERE id = %d AND komu = %d AND typ = 'herpozvi' AND cas > %d", $id, $uid, $now - 900000 ) ); // phpcs:ignore WordPress.DB
	if ( ! $p || 1 !== (int) $wpdb->delete( $ts, array( 'id' => (int) $p->id ), array( '%d' ) ) ) { // phpcs:ignore WordPress.DB
		return false;
	}
	mytn_spol_sprava( $uid, (int) $p->od, $ano ? 'herano' : 'hernie', $ano && $hned ? '1' : '', -1, $now );
	return true;
}

/**
 * Miesto hráča vnútri budovy a ostatní skutoční hráči v tej istej miestnosti. $in: m = i herňa, h hala Ružomberok, t Liptovská Teplá; s = 1 sedí pri stole; p = body, ktorými od minula prešiel [x, výška, z, natočenie] v centimetroch a stotinách radiánu.
 * Vráti null, ak údaje neplatia. Odpoveď: h = [{ id, m = meno, s, p, t = kedy sa ohlásil, e = jeho stávka v kole kolo }], najviac 12.
 */
function mytn_herna_kde( $uid, $in ) {
	global $wpdb;
	$m = $in['m'] ?? '';
	$p = $in['p'] ?? null;
	if ( ! in_array( $m, array( 'i', 'h', 't' ), true ) || ! is_array( $p ) || ! $p || count( $p ) > 8 ) {
		return null;
	}
	$P = array();
	foreach ( $p as $b ) {
		if ( ! is_array( $b ) || 4 !== count( $b ) ) {
			return null;
		}
		foreach ( array_values( $b ) as $n ) {
			if ( ! is_int( $n ) || abs( $n ) > 3000 ) {
				return null;
			}
		}
		$P[] = implode( ',', $b );
	}
	$t  = $wpdb->prefix . 'mytn_herna';
	$ms = mytn_herna_cas();
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET kde = %s, kdems = %d WHERE user_id = %d", $m . ( empty( $in['s'] ) ? 0 : 1 ) . implode( ';', $P ), $ms, $uid ) ); // phpcs:ignore WordPress.DB
	$k = mytn_herna_kolo()[0];
	$o = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT h.user_id, h.kde, h.kdems, s.eur FROM $t h LEFT JOIN {$wpdb->prefix}mytn_herna_stavky s ON s.kolo = %d AND s.user_id = h.user_id AND s.stav > 0 WHERE h.kdems > %d AND h.kde LIKE %s AND h.user_id <> %d ORDER BY h.user_id LIMIT 12", $k, $ms - MYTN_HERNA_VIDNO, $m . '%', $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$o[] = array( 'id' => (int) $r->user_id, 'm' => mytn_meno( (int) $r->user_id ), 's' => (int) $r->kde[1], 'p' => array_map( fn( $b ) => array_map( 'intval', explode( ',', $b ) ), explode( ';', substr( $r->kde, 2 ) ) ), 't' => (int) $r->kdems, 'e' => 'i' === $m ? (int) $r->eur : 0 );
	}
	return array( 'h' => $o, 'kolo' => $k );
}

function mytn_herna_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$t   = $wpdb->prefix . 'mytn_herna';
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'herna', $x, array( 'status' => $s ) );
	if ( ! get_option( 'mytn_herna_zap', 1 ) ) {
		return $zle( 'Herňa je teraz zatvorená.' );
	}
	$r = mytn_herna_riadok( $uid );
	if ( ! $r || ! property_exists( $r, 'kdems' ) ) {
		mytn_herna_install();
		$r = mytn_herna_riadok( $uid );
	}
	if ( ! $r ) {
		return $zle( 'Herňa sa nedá načítať. Skús to o chvíľu znova.', 500 );
	}
	$ms = mytn_herna_cas();
	if ( 'odchod' === $a ) {
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET vnutri = 0" . ( empty( $in['von'] ) ? '' : ', kdems = 0' ) . ' WHERE user_id = %d', $uid ) ); // phpcs:ignore WordPress.DB -- von = odišiel z celej budovy
		return array( 'ok' => true );
	}
	if ( 'odpoved' === $a ) { // pozvaný hráč ešte v herni nie je
		return mytn_herna_odpoved( $uid, (int) ( $in['pozvanka'] ?? 0 ), ! empty( $in['ano'] ), ! empty( $in['hned'] ) ) ? array( 'ok' => true ) : $zle( 'Pozvánka už neplatí.' );
	}
	if ( 'kde' === $a && 'i' !== ( $in['m'] ?? '' ) ) { // hala stanice, k rulete sa takto nedostane
		return mytn_herna_kde( $uid, $in ) ?? $zle( 'Toto miesto neplatí.', 400 );
	}
	$kde = in_array( $a, array( 'vstup', 'stavka', 'vlak' ), true ) ? mytn_cestujuci_kde( $uid ) : null; // null = server jeho polohu nevie
	if ( null !== $kde && MYTN_HERNA_ST !== $kde ) {
		return $zle( 'K rulete sa dostaneš len pešo v stanici ' . MYTN_HERNA_ST . '. Ak v nej práve stojíš, skús to o chvíľu znova.' );
	}
	if ( 'vstup' === $a && null === $kde ) { // majiteľ: hrá len ten, kto prišiel ako cestujúci alebo vystúpil z vlaku; pri stole krátky výpadok spojenia neprekáža
		return $zle( 'Server nevie, že si v stanici ' . MYTN_HERNA_ST . '. V ponuke Hrať online vyber Cestujúci a začni v nej, alebo tam vystúp z vlaku. Ak si to práve urobil, skús to o chvíľu znova.' );
	}
	if ( 'vstup' !== $a && (int) $r->vnutri < $ms - MYTN_HERNA_VNUTRI ) {
		return $zle( 'Najprv vojdi do herne dverami v stanici ' . MYTN_HERNA_ST . '.' );
	}
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET vnutri = %d WHERE user_id = %d", $ms, $uid ) ); // phpcs:ignore WordPress.DB
	if ( 'kde' === $a ) {
		return mytn_herna_kde( $uid, $in ) ?? $zle( 'Toto miesto neplatí.', 400 );
	}
	if ( 1 === random_int( 1, 300 ) ) { // staré vyplatené stávky netreba
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->prefix}mytn_herna_stavky WHERE stav = 2 AND kolo < %d", intdiv( $ms - 7 * DAY_IN_SECONDS * 1000, MYTN_HERNA_KOLO ) ) ); // phpcs:ignore WordPress.DB
	}
	if ( 'stav' === $a || 'vstup' === $a ) {
		return mytn_herna_stav( $uid ) + ( empty( $in['garaz'] ) ? array() : array( 'garaz' => mytn_garaz_stav( $uid ) ) );
	}
	if ( 'pozvi' === $a ) {
		$x = mytn_herna_pozvi( $uid, (int) ( $in['komu'] ?? 0 ) );
		return '' === $x ? array( 'ok' => true ) : $zle( $x );
	}
	if ( 'stavka' === $a ) {
		$x = is_int( $in['kolo'] ?? null ) ? mytn_herna_stav_kolo( $uid, $in['kolo'], $in['stavky'] ?? null ) : 'Táto stávka neplatí.';
		return '' === $x ? mytn_herna_stav( $uid ) : $zle( $x );
	}
	if ( 'vlak' === $a ) {
		$T = array_values( array_filter( is_array( $in['tipy'] ?? null ) ? $in['tipy'] : array(), fn( $n ) => is_int( $n ) && $n >= 0 && $n <= 36 ) );
		if ( 3 !== count( $T ) ) {
			return $zle( 'Vyber tri čísla od 0 do 36.' );
		}
		$r = mytn_herna_vlak( $uid, $r );
		list( $k, $f ) = mytn_herna_kolo();
		$k += $f < MYTN_HERNA_STAVKY ? 0 : 1; // po uzavretí platí až od ďalšieho kola
		$p  = implode( ',', $T );
		if ( '' !== $r->tipy || 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET tipy = %s, trafene = 0, odkola = %d WHERE user_id = %d AND tipy = ''", $p, $k, $uid ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Stávka na vlak už beží, počkaj, kým sa skončí.' );
		}
		$x = mytn_herna_vklad( $uid, MYTN_HERNA_VLAK, 'Stávka na vlak: ' . implode( ', ', $T ), "herna-t-$k-$uid" );
		if ( '' !== $x ) {
			$wpdb->query( $wpdb->prepare( "UPDATE $t SET tipy = '', odkola = 0 WHERE user_id = %d AND odkola = %d", $uid, $k ) ); // phpcs:ignore WordPress.DB
			return $zle( $x );
		}
		mytn_herna_den( $uid, $r->den, MYTN_HERNA_VLAK );
		return mytn_herna_stav( $uid );
	}
	return $zle( 'tocit' === $a ? 'Ruleta je odteraz spoločná pre všetkých. Načítaj hru znova.' : 'Neznáma akcia.', 'tocit' === $a ? 409 : 400 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/herna', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => 'mytn_herna_rest' ) );
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( $wpdb->prefix . 'mytn_herna', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( $wpdb->prefix . 'mytn_herna_dni', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( $wpdb->prefix . 'mytn_herna_stavky', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

/** herňa v zozname staníc, ktoré majú čo ponúknuť (includes/misie-stanic.php) */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	if ( get_option( 'mytn_herna_zap', 1 ) ) {
		$o[] = array( 'st' => MYTN_HERNA_ST, 'n' => 'Herňa', 'kto' => '', 'kde' => 'Len pešo: začni v stanici Ružomberok ako cestujúci alebo tam vystúp z vlaku, vojdi do budovy a choď po schodoch hore', 'm' => array( array( 'id' => 'herna', 'n' => 'Herňa Disrespect', 't' => 'Spoločná ruleta o herné eurá na poschodí stanice.', 'hraci' => 1, 'eur' => null, 'druh' => 'ina' ) ) );
	}
	return $o;
} );
