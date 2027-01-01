<?php
/**
 * My Trains: letiská Bratislava, Košice, Poprad a Lisková na kúpu. Lisková nezarába, má dennú dotáciu (includes/letisko-liskova.php), všetko ostatné tu platí pre prvé tri. To isté letisko si môže kúpiť viac hráčov, každý za plnú cenu a s celým ziskom.
 * Zisk závisí od skutočných príletov a odletov za predošlý deň (v UTC), ktoré zachytila sieť FlyItalyADSB (CC BY-SA 4.0, zdroj sa musí uvádzať). Kľúč a mesačný strop otázok má doplnok My Map.
 * Počíta len server v úlohe mytn_letiska_tik, raz pre všetkých: mytn_let_dopln() doplní chýbajúce dni, mytn_let_vyplat() ich vyplatí. Keď zdroj neodpovie do MYTN_LET_ODHAD hodín, použije sa priemer posledných dní.
 * Poprad v zozname letísk zdroja nie je, preto sa predáva, až keď hra napočíta MYTN_LET_TYZDEN dní. Zisk za let sa vtedy raz doladí tak, aby bežný deň ostal na schválenej sume.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** kod = kód ICAO, cena, let = zisk za prílet alebo odlet, letov = za bežný deň, meraj = predáva sa až po týždni počítania. Čísla schválil majiteľ 30. 12. 2026. */
const MYTN_LETISKA = array(
	'bratislava' => array( 'n' => 'Letisko Bratislava', 'kod' => 'LZIB', 'st' => 'Bratislava hlavná stanica', 'lo' => 17.2127, 'la' => 48.1702, 'cena' => 12000000, 'let' => 1200, 'letov' => 78, 'meraj' => 0 ),
	'kosice'     => array( 'n' => 'Letisko Košice', 'kod' => 'LZKZ', 'st' => 'Košice', 'lo' => 21.2411, 'la' => 48.6631, 'cena' => 8000000, 'let' => 3500, 'letov' => 18, 'meraj' => 0 ),
	'poprad'     => array( 'n' => 'Letisko Poprad', 'kod' => 'LZTT', 'st' => 'Poprad-Tatry', 'lo' => 20.2411, 'la' => 49.0736, 'cena' => 6000000, 'let' => 1800, 'letov' => 27, 'meraj' => 1 ),
	'liskova'    => array( 'n' => 'Letisko Lisková', 'kod' => '', 'st' => 'Lisková zastávka', 'lo' => 19.3686, 'la' => 49.0855, 'cena' => 400000, 'let' => 0, 'letov' => 0, 'meraj' => 0, 'dot' => 2500 ), // športové letisko: nezarába, majiteľ platí dennú dotáciu (includes/letisko-liskova.php), 2 500 € určil majiteľ 31. 12. 2026
);
/**
 * Veľké letiská stoja od 1. 1. 2027 nad 5 000 000 € (rozhodnutie majiteľa): 12, 8 a 6 miliónov. Zisk za let je zvýšený tak, aby sa cena vrátila za rovnaký čas ako predtým (asi 128 dní bežnej prevádzky).
 * Tu sú čísla spred zmeny. Kde ich má správca v nastaveniach nezmenené, platia nové; čo si zmenil sám, ostáva.
 * Kto kúpil letisko za starú cenu, ostáva majiteľom bez doplatku a dostáva zo zisku taký diel, aký diel dnešnej ceny zaplatil (mytn_let_podiel): zarába presne toľko ako predtým. Rozdiel môže doplatiť (akcia doplat) a brať celý zisk.
 */
const MYTN_LET_STARE = array( 'cena_bratislava' => 4000000, 'let_bratislava' => 400, 'cena_kosice' => 1600000, 'let_kosice' => 700, 'cena_poprad' => 800000, 'let_poprad' => 240 );
/** spoločné nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_LET_CISLA  = array(
	'min'   => array( 'Najmenej za deň (% bežného dňa)', 0, 100, 50 ),
	'max'   => array( 'Najviac za deň (% bežného dňa)', 100, 1000, 150 ),
	'vykup' => array( 'Pri predaji sa vráti (%)', 0, 100, 80 ),
);
const MYTN_LET_TYZDEN = 7;  // dní dozadu, ktoré zdroj dá zadarmo; toľko dní treba aj na odhad a na otvorenie Popradu
const MYTN_LET_DNI    = 14; // dní dozadu sa dopĺňa odhad a výplata
const MYTN_LET_ODHAD  = 14; // hodín po polnoci UTC sa čaká na zdroj
const MYTN_LET_OTAZOK = 18; // najviac otázok na zdroj v jednej úlohe, zdroj dovolí 30 za minútu

/** Všetko, čo sa dá vlastniť: štyri letiská vyššie a letiská My Planes (includes/planes-letiska.php). Zarábajú, platia dotáciu a majú misie len tie štyri. */
function mytn_let_vsetky() {
	return MYTN_LETISKA + ( function_exists( 'mypl_letiska' ) ? mypl_letiska() : array() );
}

/** Cena letiska: štyri hlavné ju majú v nastaveniach, ostatné v data/letiska-planes.json. */
function mytn_let_cena( $id, $n ) {
	return (int) ( $n[ 'cena_' . $id ] ?? mytn_let_vsetky()[ $id ]['cena'] );
}

function mytn_let_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_letiska';
}

function mytn_letiska_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_let_tab();
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE $t (
  letisko varchar(20) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  zar bigint(20) NOT NULL DEFAULT 0,
  dni int(11) NOT NULL DEFAULT 0,
  ks int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (letisko,user_id),
  KEY hrac (user_id)
) $c;" );
	dbDelta( "CREATE TABLE {$t}_dni (
  letisko varchar(20) NOT NULL,
  den char(10) NOT NULL,
  pril int(11) NOT NULL DEFAULT 0,
  odl int(11) NOT NULL DEFAULT 0,
  eur int(11) NOT NULL DEFAULT 0,
  skut tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY  (letisko,den)
) $c;" );
}

function mytn_let_polia() {
	$p = MYTN_LET_CISLA;
	foreach ( MYTN_LETISKA as $id => $b ) {
		$p[ 'cena_' . $id ] = array( $b['n'] . ': cena (€)', 1, 100000000, $b['cena'] );
		if ( ! empty( $b['dot'] ) ) {
			$p[ 'dot_' . $id ] = array( $b['n'] . ': denná dotácia (zrušená 1. 1. 2027, letisko sa kupuje po akciách, číslo sa nepoužíva)', 0, 1000000, $b['dot'] );
			continue;
		}
		$p[ 'let_' . $id ]   = array( $b['n'] . ': zisk za jeden prílet alebo odlet (€)', 0, 1000000, $b['let'] );
		$p[ 'letov_' . $id ] = array( $b['n'] . ': letov za bežný deň', 1, 3000, $b['letov'] );
	}
	return $p + ( function_exists( 'mytn_lej_polia' ) ? mytn_lej_polia() : array() );
}

/** Letiská, ktoré zarábajú zo skutočných letov. */
function mytn_let_ziskove() {
	return array_filter( MYTN_LETISKA, fn( $b ) => empty( $b['dot'] ) );
}

function mytn_let_nast() {
	$o = get_option( 'mytn_letiska_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ) );
	foreach ( mytn_let_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( isset( MYTN_LET_STARE[ $k ] ) && (int) ( $o[ $k ] ?? 0 ) === MYTN_LET_STARE[ $k ] ? $q[3] : ( $o[ $k ] ?? $q[3] ), $q[1], $q[2], $q[3] );
	}
	foreach ( MYTN_LETISKA as $id => $b ) { // letisko, ktorému hra po týždni merania sama doladila zisk za let na starý bežný deň (Poprad): doladí sa na nový
		$l = (int) ( $o[ 'let_' . $id ] ?? 0 );
		$x = (int) ( $o[ 'letov_' . $id ] ?? 0 );
		if ( ! empty( $b['meraj'] ) && $l > 0 && $x > 0 && $l !== MYTN_LET_STARE[ 'let_' . $id ] && abs( $l * $x - MYTN_LET_STARE[ 'let_' . $id ] * $b['letov'] ) <= $x ) {
			$n[ 'let_' . $id ] = (int) round( $b['let'] * $b['letov'] / $x );
		}
	}
	return $n;
}

/** Zisk letiska za deň s daným počtom letov, v medziach bežného dňa. */
function mytn_let_zisk( $id, $letov, $n ) {
	$b = $n[ 'let_' . $id ] * $n[ 'letov_' . $id ];
	return (int) round( max( $b * $n['min'] / 100, min( $b * $n['max'] / 100, $letov * $n[ 'let_' . $id ] ) ) );
}

function mytn_let_riadok( $id, $uid ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_let_tab() . ' WHERE letisko = %s AND user_id = %d', $id, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Kúpené letiská od najstaršieho majiteľa: letisko, user_id, plat, cas (sekundy), zar, dni. Číta ich aj administrácia, karta hráča a rebríček. */
function mytn_let_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_let_tab() . ' ORDER BY letisko, cas, user_id' ); // phpcs:ignore WordPress.DB
}

/** Posledné spočítané dni letiska od najnovšieho; $skut = len skutočné, bez odhadov. */
function mytn_let_posledne( $id, $kolko = MYTN_LET_TYZDEN, $skut = false ) {
	global $wpdb;
	return (array) $wpdb->get_results( $wpdb->prepare( 'SELECT den, pril, odl, eur, skut FROM ' . mytn_let_tab() . '_dni WHERE letisko = %s' . ( $skut ? ' AND skut = 1' : '' ) . ' ORDER BY den DESC LIMIT %d', $id, $kolko ) ); // phpcs:ignore WordPress.DB
}

/** Priemer letov za deň zo spočítaných dní. */
function mytn_let_priemer( $L ) {
	return $L ? array_sum( array_map( fn( $q ) => $q->pril + $q->odl, $L ) ) / count( $L ) : 0;
}

/** Dni, ktoré sa rátajú do týždňa pred otvorením predaja: skutočné a aspoň s jedným letom, lebo samé nuly znamenajú, že zdroj letisko nevidí. */
function mytn_let_tyzden( $id ) {
	global $wpdb;
	return (array) $wpdb->get_results( $wpdb->prepare( 'SELECT den, pril, odl FROM ' . mytn_let_tab() . '_dni WHERE letisko = %s AND skut = 1 AND pril + odl > 0 ORDER BY den DESC LIMIT %d', $id, MYTN_LET_TYZDEN ) ); // phpcs:ignore WordPress.DB
}

/** Aký diel zisku majiteľ dostáva (0 až 1): koľko z dnešnej ceny veľkého letiska zaplatil. Kto kúpil za plnú cenu alebo drahšie, má 1. */
function mytn_let_podiel( $r, $n ) {
	$c = isset( MYTN_LETISKA[ $r->letisko ] ) && empty( MYTN_LETISKA[ $r->letisko ]['dot'] ) ? (int) $n[ 'cena_' . $r->letisko ] : 0;
	return $c > 0 ? min( 1, max( 0, (int) $r->plat ) / $c ) : 1;
}

function mytn_let_vykup( $r, $n ) {
	return (int) floor( $r->plat * $n['vykup'] / 100 );
}

/** Koľko dní ešte treba napočítať, kým sa letisko začne predávať. 0 = predáva sa. */
function mytn_let_caka( $id ) {
	return empty( MYTN_LETISKA[ $id ]['meraj'] ) || get_option( 'mytn_letiska_' . $id ) ? 0 : max( 1, MYTN_LET_TYZDEN - count( mytn_let_tyzden( $id ) ) );
}

// ---------------------------------------------------------------- skutočné lety

/** Počet príletov alebo odletov letiska za deň (UTC), alebo null, keď ho zdroj nedal. */
function mytn_let_zdroj( $kod, $typ, $den ) {
	$kluc = function_exists( 'mymap_opt' ) ? (string) mymap_opt( 'adsb_key' ) : '';
	$cap  = '' !== $kluc ? (int) mymap_opt( 'adsb_cap' ) : 0;
	if ( '' === $kluc || ( $cap && mymap_planes_usage() >= $cap ) ) {
		return null;
	}
	mymap_planes_usage( 1 );
	$r = wp_remote_get( 'https://api.flyitalyadsb.com/v2/flights/airport/' . $kod . '?type=' . $typ . '&date=' . $den, array( 'timeout' => 10, 'headers' => array( 'X-Api-Key' => $kluc, 'Accept' => 'application/json' ) ) );
	$d = is_wp_error( $r ) || 200 !== (int) wp_remote_retrieve_response_code( $r ) ? null : json_decode( wp_remote_retrieve_body( $r ), true );
	return is_array( $d ) && is_int( $d['count'] ?? null ) && $d['count'] >= 0 && ( $d['date'] ?? $den ) === $den && ( $d['type'] ?? $typ ) === $typ ? $d['count'] : null;
}

/** Zapíše deň letiska. Už zapísaný deň sa nemení, lebo môže byť vyplatený. */
function mytn_let_zapis( $id, $den, $pril, $odl, $skut, $n ) {
	global $wpdb;
	$wpdb->query( $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_let_tab() . '_dni (letisko, den, pril, odl, eur, skut) VALUES (%s, %s, %d, %d, %d, %d)', $id, $den, $pril, $odl, mytn_let_zisk( $id, $pril + $odl, $n ), $skut ) ); // phpcs:ignore WordPress.DB
}

/** Doplní chýbajúce dni: skutočné lety zo zdroja, a keď ich niet a niekto letisko vlastní, odhad z posledných dní. Od najnovšieho dňa. */
function mytn_let_dopln( $now ) {
	global $wpdb;
	$n    = mytn_let_nast();
	$dnes = intdiv( $now, DAY_IN_SECONDS ) * DAY_IN_SECONDS;
	$mam  = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT letisko, den FROM ' . mytn_let_tab() . '_dni WHERE den >= %s', gmdate( 'Y-m-d', $dnes - MYTN_LET_DNI * DAY_IN_SECONDS ) ) ) as $r ) { // phpcs:ignore WordPress.DB
		$mam[ $r->letisko . $r->den ] = 1;
	}
	$prvy = array(); // odkedy má letisko aspoň jedného majiteľa
	foreach ( mytn_let_prehlad() as $r ) {
		$prvy[ $r->letisko ] = min( $prvy[ $r->letisko ] ?? PHP_INT_MAX, (int) $r->cas );
	}
	$ot  = 0;
	$ide = true;
	for ( $i = 1; $i <= MYTN_LET_DNI; $i++ ) {
		$den   = gmdate( 'Y-m-d', $dnes - $i * DAY_IN_SECONDS );
		$chyba = array_filter( array_keys( mytn_let_ziskove() ), fn( $id ) => ! isset( $mam[ $id . $den ] ) );
		$hotov = ! isset( $chyba[0] ); // Bratislava má lety každý deň: kým ich zdroj nemá, deň ešte nie je spracovaný a nuly inde nič neznamenajú
		foreach ( $chyba as $id ) {
			if ( ! $ide || $i > MYTN_LET_TYZDEN || $ot + 2 > MYTN_LET_OTAZOK || ( ! $hotov && 'bratislava' !== $id ) ) {
				break;
			}
			$ot += 2;
			$p   = mytn_let_zdroj( MYTN_LETISKA[ $id ]['kod'], 'arrivals', $den );
			$o   = null === $p ? null : mytn_let_zdroj( MYTN_LETISKA[ $id ]['kod'], 'departures', $den );
			if ( null === $o ) {
				$ide = 'bratislava' !== $id; // zdroj nejde, v tejto úlohe sa ho už nepýtame; chyba jedného letiska ostatné nezastaví
				continue;
			}
			if ( 'bratislava' === $id && $p + $o < 1 ) {
				continue;
			}
			$hotov = true;
			mytn_let_zapis( $id, $den, $p, $o, 1, $n );
			$mam[ $id . $den ] = 1;
		}
		foreach ( $chyba as $id ) {
			if ( isset( $mam[ $id . $den ] ) || ( $prvy[ $id ] ?? PHP_INT_MAX ) >= $dnes - ( $i - 1 ) * DAY_IN_SECONDS || $now < $dnes - ( $i - 1 ) * DAY_IN_SECONDS + MYTN_LET_ODHAD * HOUR_IN_SECONDS ) {
				continue;
			}
			$L = mytn_let_posledne( $id, MYTN_LET_TYZDEN, true );
			$x = $L ? (int) round( mytn_let_priemer( $L ) ) : $n[ 'letov_' . $id ];
			mytn_let_zapis( $id, $den, intdiv( $x, 2 ), $x - intdiv( $x, 2 ), 0, $n );
		}
	}
	foreach ( MYTN_LETISKA as $id => $b ) {
		$L = $b['meraj'] && ! get_option( 'mytn_letiska_' . $id ) ? mytn_let_tyzden( $id ) : array();
		if ( count( $L ) >= MYTN_LET_TYZDEN ) { // týždeň je spočítaný: letisko sa otvorí a bežný deň ostane na rovnakej sume
			$x                 = max( 1, (int) round( mytn_let_priemer( $L ) ) );
			$o                 = (array) get_option( 'mytn_letiska_nast', array() );
			$o[ 'let_' . $id ] = (int) round( $n[ 'let_' . $id ] * $n[ 'letov_' . $id ] / $x );
			$o[ 'letov_' . $id ] = $x;
			update_option( 'mytn_letiska_nast', $o );
			update_option( 'mytn_letiska_' . $id, $now );
			$n = mytn_let_nast();
			foreach ( mytn_let_posledne( $id, MYTN_LET_DNI ) as $d ) { // letisko ešte nikto nemal, starší prehľad sa prepočíta podľa nového zisku
				$wpdb->update( mytn_let_tab() . '_dni', array( 'eur' => mytn_let_zisk( $id, $d->pril + $d->odl, $n ) ), array( 'letisko' => $id, 'den' => $d->den ) ); // phpcs:ignore WordPress.DB
			}
		}
	}
}

/** Vyplatí spočítané dni majiteľom. Deň sa platí tomu, kto letisko pred jeho koncom vlastnil; kľúč pohybu nedovolí vyplatiť ho dvakrát. */
function mytn_let_vyplat( $now ) {
	global $wpdb;
	$n = mytn_let_nast();
	$od = (string) get_option( 'mytn_let_zdrazenie', '' ); // prvý deň (UTC) s novým ziskom: deň, keď táto verzia prvýkrát vyplácala
	if ( '' === $od ) {
		$od = gmdate( 'Y-m-d', $now );
		update_option( 'mytn_let_zdrazenie', $od, false );
	}
	$D = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_let_tab() . '_dni WHERE den >= %s ORDER BY den', gmdate( 'Y-m-d', $now - MYTN_LET_DNI * DAY_IN_SECONDS ) ) ) as $d ) { // phpcs:ignore WordPress.DB
		$D[ $d->letisko ][] = $d;
	}
	foreach ( mytn_let_prehlad() as $r ) {
		$P = array();
		foreach ( isset( MYTN_LETISKA[ $r->letisko ] ) ? ( $D[ $r->letisko ] ?? array() ) : array() as $d ) {
			if ( $d->eur > 0 && $d->den >= gmdate( 'Y-m-d', (int) $r->cas ) ) {
				$P[ 'letisko-' . $r->letisko . '-' . $d->den . '-' . (int) $r->user_id ] = $d;
			}
		}
		if ( ! $P ) {
			continue;
		}
		$uz = (array) $wpdb->get_col( $wpdb->prepare( "SELECT raz FROM {$wpdb->prefix}mytn_pohyby WHERE raz IN (" . implode( ',', array_fill( 0, count( $P ), '%s' ) ) . ')', ...array_keys( $P ) ) ); // phpcs:ignore WordPress.DB
		foreach ( array_diff_key( $P, array_flip( $uz ) ) as $raz => $d ) {
			$l   = $d->pril + $d->odl;
			$eur = (int) round( (int) $d->eur * ( $d->den < $od ? 1 : mytn_let_podiel( $r, $n ) ) ); // kto kúpil za starú cenu, berie svoj diel; dni spočítané ešte za starý zisk sa platia celé
			if ( mytn_na_ucet( (int) $r->user_id, $eur, 'letisko', MYTN_LETISKA[ $r->letisko ]['n'] . ', ' . gmdate( 'j. n.', strtotime( $d->den . ' UTC' ) ) . ': ' . ( $d->skut ? $l . ' ' . ( 1 === $l ? 'let' : ( $l > 1 && $l < 5 ? 'lety' : 'letov' ) ) : 'odhad ' . $l . ' letov' ), $raz ) ) {
				$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_let_tab() . ' SET zar = zar + %d, dni = dni + 1 WHERE letisko = %s AND user_id = %d', $eur, $r->letisko, $r->user_id ) ); // phpcs:ignore WordPress.DB
			}
		}
	}
}

add_action( 'init', function () {
	if ( function_exists( 'wp_next_scheduled' ) && ! wp_next_scheduled( 'mytn_letiska_tik' ) ) {
		wp_schedule_event( time() + 90, 'hourly', 'mytn_letiska_tik' );
	}
} );

add_action( 'mytn_letiska_tik', function () {
	mytn_let_dopln( time() );
	mytn_let_vyplat( time() );
	mytn_lis_dotacie( time() );
} );

// ---------------------------------------------------------------- hra

/** Stav pre hráča: p = letiská; ja = je moje, v = majitelia [ meno, som to ja ], let = € za let, bezny = € za bežný deň, caka = koľko dní ešte treba napočítať pred predajom, d = posledné dni [ deň, prílety, odlety, €, skutočné ]. */
function mytn_let_stav( $uid ) {
	$n = mytn_let_nast();
	$K = array();
	foreach ( mytn_let_prehlad() as $r ) {
		$K[ $r->letisko ][] = $r;
	}
	$o = array();
	function_exists( 'mypl_akcie_db' ) && mypl_akcie_db(); // stĺpec s akciami a jednorazový prechod Liskovej a malých letísk
	$K = array();
	foreach ( mytn_let_prehlad() as $r ) {
		$K[ $r->letisko ][] = $r;
	}
	foreach ( MYTN_LETISKA as $id => $b ) {
		$n  += empty( $b['dot'] ) ? array() : array( 'let_' . $id => 0, 'letov_' . $id => 0 );
		$V   = $K[ $id ] ?? array();
		$r   = current( array_filter( $V, fn( $q ) => (int) $q->user_id === (int) $uid ) );
		$o[] = array( 'id' => $id, 'n' => $b['n'], 'st' => $b['st'], 'lo' => $b['lo'], 'la' => $b['la'], 'cena' => $n[ 'cena_' . $id ], 'let' => $n[ 'let_' . $id ], 'letov' => $n[ 'letov_' . $id ], 'bezny' => $n[ 'let_' . $id ] * $n[ 'letov_' . $id ], 'taxi' => $n[ 'taxi_' . $id ] ?? 0, 'caka' => mytn_let_caka( $id ), 'ja' => (bool) $r, 'v' => mytn_biz_majitelia( array_column( $V, 'user_id' ), $uid ),
			'd' => array_map( fn( $q ) => array( $q->den, (int) $q->pril, (int) $q->odl, (int) $q->eur, (int) $q->skut ), mytn_let_posledne( $id ) ) )
			+ ( empty( $b['dot'] ) ? array() : array( 'lis' => 1, 'mis' => mytn_lis_stav( $uid )['m'] ) + ( function_exists( 'mypl_akcie_stav' ) ? array( 'akc' => mypl_akcie_stav( $id, $r ?: null, $V, $n ) ) : array() ) )
			+ ( $r ? array( 'plat' => (int) $r->plat, 'zar' => (int) $r->zar, 'vykup' => mytn_let_vykup( $r, $n ) ) + ( empty( $b['dot'] ) && mytn_let_podiel( $r, $n ) < 1 ? array( 'podiel' => (int) floor( 100 * mytn_let_podiel( $r, $n ) ), 'doplat' => $n[ 'cena_' . $id ] - (int) $r->plat ) : array() ) : array() );
	}
	$mp = array(); // letiská kúpené v My Planes, len hráčove
	foreach ( array_diff_key( $K, MYTN_LETISKA ) as $id => $V ) {
		foreach ( isset( mytn_let_vsetky()[ $id ] ) ? $V : array() as $r ) {
			if ( (int) $r->user_id === (int) $uid ) {
				$mp[] = array( 'id' => $id, 'n' => mytn_let_vsetky()[ $id ]['n'], 'dr' => mytn_let_vsetky()[ $id ]['dr'] ?? 0, 'plat' => (int) $r->plat, 'vykup' => mytn_let_vykup( $r, $n ), 'ks' => (int) ( $r->ks ?? 0 ) );
			}
		}
	}
	return array( 'p' => $o, 'mp' => $mp ) + array_intersect_key( $n, MYTN_LET_CISLA + array( 'zap' => 1, 'jazd' => 1, 'maj' => 1, 'majx' => 1 ) );
}

function mytn_let_zmaz( $r ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_let_tab() . ' WHERE letisko = %s AND user_id = %d', $r->letisko, $r->user_id ) ); // phpcs:ignore WordPress.DB
}

function mytn_let_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$id  = is_string( $in['letisko'] ?? null ) ? $in['letisko'] : '';
	$e   = (int) ( $in['cena'] ?? -1 );
	$n   = mytn_let_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'letisko', $x, array( 'status' => $s ) );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	$ok  = fn() => mytn_let_stav( $uid ) + ( function_exists( 'mypl_letiska_stav' ) && ( ! isset( MYTN_LETISKA[ $id ] ) || ( function_exists( 'mypl_akcie_je' ) && mypl_akcie_je( $id ) ) ) ? array( 'planes' => mypl_letiska_stav( $uid ) ) : array() ) + array( 'profil' => mytn_profil( $uid ), 'hlavne' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( $uid ) ); // s letiskom sa odomkli alebo zamkli misie
	if ( 'planes' === $a && function_exists( 'mypl_letiska_stav' ) ) { // My Planes: všetky letiská na kúpu
		return array( 'zap' => $n['zap'], 'vykup' => $n['vykup'], 'planes' => mypl_letiska_stav( $uid ) );
	}
	if ( 'stav' === $a ) {
		return mytn_let_stav( $uid );
	}
	if ( in_array( $a, array( 'jazdy', 'jazda', 'krok', 'ciel', 'jzrus' ), true ) ) { // taxík na letisko
		return mytn_lej_rest( $uid, $in, (int) round( microtime( true ) * 1000 ) );
	}
	if ( in_array( $a, array( 'rogalo', 'rzac', 'rkrok', 'rzrus', 'rotvor' ), true ) ) { // letisko Lisková
		return mytn_lis_rest( $uid, $in, (int) round( microtime( true ) * 1000 ) );
	}
	if ( 'vyvoz' === $a && function_exists( 'mytn_choc_vyvoz' ) ) { // My Planes: vyvezenie na Predný Choč
		return mytn_choc_vyvoz( $uid, $in );
	}
	if ( ! isset( mytn_let_vsetky()[ $id ] ) ) {
		return $zle( 'Toto letisko nie je v ponuke.', 400 );
	}
	$men = mytn_let_vsetky()[ $id ]['n'];
	if ( function_exists( 'mypl_akcie_je' ) && mypl_akcie_je( $id ) && in_array( $a, array( 'kup', 'predaj' ), true ) ) { // malé letiská sa kupujú po akciách (includes/planes-letiska.php)
		$r = mypl_akcie_rest( $uid, $id, $a, $in, $n );
		return is_wp_error( $r ) ? $r : $ok();
	}
	if ( 'kup' === $a ) {
		if ( ! isset( MYTN_LETISKA[ $id ] ) && ! ( function_exists( 'mytn_planes_smie' ) && mytn_planes_smie() ) ) { // kým je My Planes zavretá, kupuje jej letiská len správca
			return $zle( 'Toto letisko zatiaľ nie je v ponuke.', 403 );
		}
		if ( ! $n['zap'] ) {
			return $zle( 'Kupovanie letísk je teraz vypnuté. To, čo máš, ostáva a zarába ďalej.' );
		}
		if ( mytn_let_caka( $id ) ) {
			return $zle( $men . ' sa začne predávať, keď hra napočíta týždeň jeho letov.' );
		}
		if ( $e !== mytn_let_cena( $id, $n ) ) {
			return $zle( $men . ' stojí ' . $eur( mytn_let_cena( $id, $n ) ) . '. Potvrď kúpu znova.' );
		}
		if ( mytn_profil( $uid )['peniaze'] < $e ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$sql = $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_let_tab() . ' (letisko, user_id, plat, cas) VALUES (%s, %d, %d, %d)', $id, $uid, $e, time() );
		$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		if ( 1 !== (int) $ok1 && ! mytn_let_riadok( $id, $uid ) ) { // tabuľka po vydaní nevznikla
			mytn_letiska_install();
			$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		}
		$r = mytn_let_riadok( $id, $uid );
		if ( 1 !== (int) $ok1 ) {
			return $r ? $zle( 'Toto letisko je už tvoje.' ) : $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
		}
		if ( ! mytn_zaplat( $uid, $e, 'letisko', 'Kúpa: ' . $men ) ) {
			mytn_let_zmaz( $r );
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		return $ok();
	}
	if ( 'doplat' === $a ) { // majiteľ spred zdraženia doplatí rozdiel do dnešnej ceny a berie celý zisk
		$r = mytn_let_riadok( $id, $uid );
		$c = isset( MYTN_LETISKA[ $id ] ) && empty( MYTN_LETISKA[ $id ]['dot'] ) ? mytn_let_cena( $id, $n ) : 0;
		if ( ! $r || ! $c || (int) $r->plat >= $c ) {
			return $zle( 'Tu nie je čo doplatiť.' );
		}
		$d = $c - (int) $r->plat;
		if ( $e !== $d ) {
			return $zle( 'Do plnej ceny chýba ' . $eur( $d ) . '. Potvrď doplatok znova.' );
		}
		if ( ! mytn_zaplat( $uid, $d, 'letisko', 'Doplatok do plnej ceny: ' . $men ) ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		if ( 1 !== (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_let_tab() . ' SET plat = %d WHERE letisko = %s AND user_id = %d AND plat = %d', $c, $id, $uid, (int) $r->plat ) ) ) { // phpcs:ignore WordPress.DB
			mytn_na_ucet( $uid, $d, 'letisko', 'Vrátené, doplatok sa neuložil: ' . $men );
			return $zle( 'Doplatok sa nepodarilo uložiť, peniaze sme ti vrátili.', 500 );
		}
		return $ok();
	}
	if ( 'predaj' === $a ) {
		$r = mytn_let_riadok( $id, $uid );
		if ( ! $r ) {
			return $zle( 'Toto letisko ti nepatrí.' );
		}
		if ( mytn_let_vykup( $r, $n ) !== $e ) {
			return $zle( 'Za letisko dostaneš ' . $eur( mytn_let_vykup( $r, $n ) ) . '. Potvrď predaj znova.' );
		}
		if ( mytn_let_zmaz( $r ) ) {
			mytn_na_ucet( $uid, $e, 'letisko', 'Predaj: ' . $men );
		}
		return $ok();
	}
	return $zle( 'Neznáma akcia.', 400 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/letiska', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_let_rest' ) ) );
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( mytn_let_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

// ---------------------------------------------------------------- obchod medzi hráčmi (includes/obchod.php)

/** Letisko sa predáva vcelku. Presun beží v transakcii obchodu, preto tu žiadna nie je. Od predaja sa zárobok počíta novému majiteľovi od nuly. */
add_filter( 'mytn_obchod_druhy', function ( $D ) {
	$D['letisko'] = array(
		'n'       => 'Letiská',
		'pct'     => 0,
		'majetok' => function ( $uid, $star ) {
			$n = mytn_let_nast();
			return array_map( fn( $r ) => array( 'vec' => $r->letisko, 'n' => mytn_let_vsetky()[ $r->letisko ]['n'] . ( (int) ( $r->ks ?? 0 ) ? ', akcie: ' . (int) $r->ks : '' ), 'ks' => 1, 'hodnota' => (int) ( $r->ks ?? 0 ) && function_exists( 'mypl_akcia_cena' ) ? (int) $r->ks * mypl_akcia_cena( $r->letisko, $n ) : mytn_let_cena( $r->letisko, $n ), 'nie' => (int) $r->cas <= $star ? '' : 'Letisko máš krátko, predať inému hráčovi ho môžeš neskôr.' ), array_values( array_filter( mytn_let_prehlad(), fn( $r ) => (int) $r->user_id === (int) $uid && isset( mytn_let_vsetky()[ $r->letisko ] ) ) ) );
		},
		'miesto'  => fn( $vec, $ks, $uid ) => ! isset( mytn_let_vsetky()[ $vec ] ) || 1 !== (int) $ks ? 'Toto letisko nie je v ponuke.' : ( mytn_let_riadok( $vec, $uid ) ? 'Kupujúci už toto letisko má.' : '' ),
		'presun'  => function ( $vec, $ks, $od, $komu, $star ) {
			global $wpdb;
			return 1 === (int) $ks && 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE IGNORE ' . mytn_let_tab() . ' SET user_id = %d, cas = %d, zar = 0, dni = 0 WHERE letisko = %s AND user_id = %d AND cas <= %d', $komu, time(), $vec, $od, $star ) ); // phpcs:ignore WordPress.DB
		},
	);
	return $D;
} );

// ---------------------------------------------------------------- správca

/** Prevedie letisko na iného hráča bez platby. Kto ho už má, druhýkrát ho nedostane. Čas sa mení, inak by nový majiteľ dostal aj dni pred prevodom. */
function mytn_let_admin_prevod( $id, $od, $komu ) {
	global $wpdb;
	if ( $komu < 1 || $komu === $od || ! get_userdata( $komu ) || mytn_let_riadok( $id, $komu ) ) {
		return false;
	}
	mytn_profil_zaloz( $komu );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_let_tab() . ' SET user_id = %d, cas = %d, zar = 0, dni = 0 WHERE letisko = %s AND user_id = %d', $komu, time(), $id, $od ) ); // phpcs:ignore WordPress.DB
}

/** Zoberie letisko hráčovi; s náhradou dostane, čo zaplatil. Vráti array( podarilo sa, vrátené € ). */
function mytn_let_admin_odober( $id, $od, $nahrada ) {
	$r = mytn_let_riadok( $id, $od );
	if ( ! $r || ! mytn_let_zmaz( $r ) ) {
		return array( false, 0 );
	}
	$e = $nahrada ? (int) $r->plat : 0;
	mytn_na_ucet( (int) $r->user_id, $e, 'letisko', 'Náhrada od správcu: ' . ( mytn_let_vsetky()[ $id ]['n'] ?? $id ) );
	return array( true, $e );
}

add_action( 'admin_post_mytn_let_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_let_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1 );
	foreach ( mytn_let_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_letiska_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

/** Letiská na stránke Stavby hráčov: vypínač, ceny, zisk a posledné spočítané dni. */
function mytn_admin_letiska() {
	$n = mytn_let_nast();
	?>
		<h2>Letiská</h2>
		<p>Letisko si môže kúpiť viac hráčov, každý za plnú cenu a s celým ziskom. Zisk chodí raz denne sám podľa skutočných príletov a odletov za predošlý deň. Letisko Lisková je iné: nezarába, majiteľ zaň každý deň platí dotáciu a má tri misie s rogalom. Lety: <a href="https://flyitalyadsb.com/" target="_blank" rel="noopener">FlyItalyADSB</a> (CC BY-SA 4.0), kľúč je v nastaveniach My Map.<?php echo function_exists( 'mymap_opt' ) && mymap_opt( 'adsb_key' ) ? '' : ' <strong>Kľúč teraz chýba, zisk sa počíta odhadom a Poprad sa nepredáva.</strong>'; ?></p>
		<table class="widefat striped" style="max-width:760px"><thead><tr><th>Letisko</th><th>Predaj</th><th>Posledné dni (letov)</th></tr></thead><tbody>
			<?php foreach ( mytn_let_ziskove() as $id => $b ) : ?>
			<tr><td><?php echo esc_html( $b['n'] ); ?></td><td><?php echo mytn_let_caka( $id ) ? 'O ' . (int) mytn_let_caka( $id ) . ' spočítaných dní' : 'Otvorený'; ?></td><td><?php echo esc_html( implode( ', ', array_map( fn( $q ) => gmdate( 'j. n.', strtotime( $q->den . ' UTC' ) ) . ' ' . ( $q->pril + $q->odl ) . ( $q->skut ? '' : ' (odhad)' ), mytn_let_posledne( $id ) ) ) ?: 'zatiaľ nič' ); ?></td></tr>
			<?php endforeach; ?>
		</tbody></table>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_let_nast">
			<?php wp_nonce_field( 'mytn_let_nast' ); ?>
			<p><label><input type="checkbox" name="zap" value="1" <?php checked( $n['zap'] ); ?>> Hráči môžu kupovať letiská. Po vypnutí im kúpené ostanú a zarábajú ďalej.</label></p>
			<table class="form-table">
				<?php foreach ( mytn_let_polia() as $k => $q ) : ?>
				<tr><th><label for="l_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="l_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Uložiť letiská' ); ?>
		</form>
	<?php
}
