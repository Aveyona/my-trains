<?php
/**
 * My Trains: futbalové štadióny v Mojom biznise a zápasy na nich. Ten istý štadión si môže kúpiť viac hráčov, každý za plnú cenu a s celým ziskom. Stávky sú v includes/stavky.php.
 * Zápasy: L = liga podľa zverejneného rozpisu ( data/liga.json, ďalšie kolá pridáva správca ), P = prípravný, hra ho rozpíše sama, keď sa liga nehrá.
 * Výsledok ligového zápasu zapíše správca ( skut = 1 ). Keď ho nezapíše do MYTN_STA_CAKA dní, a pri prípravných vždy, ho vyžrebuje server až po uzavretí stávok.
 * Poradie: mytn_sta_plan() rozpíše, mytn_sta_zreb() vyžrebuje, mytn_sta_vyplat() vyplatí raz. Vyplatený výsledok sa už nemení.
 * Vlastníctvo sa pri predaji nemaže, len sa uzavrie ( kon ), lebo výsledok príde až po zápase a zisk patrí tomu, kto štadión vlastnil v čase zápasu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** m = mesto ( tak sa v hre volá aj tím ), st = najbližšia stanica, kap = miest, z18, b18 = zápasy a body po jeseni 2026. Polohy: © prispievatelia OpenStreetMap. Ceny schválil majiteľ 30. 12. 2026. */
const MYTN_STADIONY = array(
	'bratislava' => array( 'n' => 'Štadión Tehelné pole', 'm' => 'Bratislava', 'st' => 'Bratislava hlavná stanica', 'lo' => 17.1369, 'la' => 48.1636, 'kap' => 22500, 'cena' => 2400000, 'b18' => 38 ),
	'trnava'     => array( 'n' => 'Štadión Antona Malatinského', 'm' => 'Trnava', 'st' => 'Trnava', 'lo' => 17.5916, 'la' => 48.3737, 'kap' => 18200, 'cena' => 2000000, 'b18' => 35 ),
	'dstreda'    => array( 'n' => 'Štadión Dunajská Streda', 'm' => 'Dunajská Streda', 'st' => 'Dunajská Streda', 'lo' => 17.6191, 'la' => 47.9990, 'kap' => 12700, 'cena' => 2000000, 'b18' => 45 ),
	'kosice'     => array( 'n' => 'Košická futbalová aréna', 'm' => 'Košice', 'st' => 'Košice', 'lo' => 21.2452, 'la' => 48.6968, 'kap' => 12555, 'cena' => 1200000, 'b18' => 25 ),
	'zilina'     => array( 'n' => 'Štadión pod Dubňom', 'm' => 'Žilina', 'st' => 'Žilina osobná stanica', 'lo' => 18.7449, 'la' => 49.2292, 'kap' => 10897, 'cena' => 1000000, 'b18' => 38 ),
	'komarno'    => array( 'n' => 'Štadión Komárno', 'm' => 'Komárno', 'st' => 'Komárno', 'lo' => 18.1368, 'la' => 47.7583, 'kap' => 5160, 'cena' => 800000, 'b18' => 14 ),
	'bystrica'   => array( 'n' => 'Národný atletický štadión', 'm' => 'Banská Bystrica', 'st' => 'Banská Bystrica', 'lo' => 19.1310, 'la' => 48.7319, 'kap' => 7381, 'cena' => 800000, 'b18' => 18 ),
	'trencin'    => array( 'n' => 'Štadión Sihoť', 'm' => 'Trenčín', 'st' => 'Trenčín', 'lo' => 18.0447, 'la' => 48.8986, 'kap' => 6466, 'cena' => 640000, 'b18' => 14 ),
	'michalovce' => array( 'n' => 'Mestský futbalový štadión', 'm' => 'Michalovce', 'st' => 'Michalovce', 'lo' => 21.9096, 'la' => 48.7631, 'kap' => 4440, 'cena' => 560000, 'b18' => 16 ),
	'ruzomberok' => array( 'n' => 'Štadión pod Čebraťom', 'm' => 'Ružomberok', 'st' => 'Ružomberok', 'lo' => 19.2839, 'la' => 49.0823, 'kap' => 4876, 'cena' => 480000, 'b18' => 15 ),
	'skalica'    => array( 'n' => 'Mestský štadión', 'm' => 'Skalica', 'st' => 'Skalica na Slovensku', 'lo' => 17.2266, 'la' => 48.8397, 'kap' => 3300, 'cena' => 400000, 'b18' => 15 ),
	'podbrezova' => array( 'n' => 'Štadión Podbrezová', 'm' => 'Podbrezová', 'st' => 'Podbrezová', 'lo' => 19.5232, 'la' => 48.8075, 'kap' => 4000, 'cena' => 400000, 'b18' => 22 ),
);
/** spoločné nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_STA_CISLA = array(
	'liga'  => array( 'Zisk za domáci ligový zápas (tisíciny ceny)', 0, 500, 125 ),
	'pri'   => array( 'Zisk za domáci prípravný zápas (tisíciny ceny)', 0, 500, 50 ),
	'vyhra' => array( 'Pri výhre domácich navyše (%)', 0, 200, 25 ),
	'vykup' => array( 'Pri predaji sa vráti (%)', 0, 100, 80 ),
	'smax'  => array( 'Najvyššia stávka na zápas (€)', 10, 100000, 500 ),
	'sden'  => array( 'Najviac stavené za deň (€)', 10, 1000000, 2000 ),
	'srez'  => array( 'Na účte musí po stávke ostať (€)', 0, 1000000, 5000 ),
	'marza' => array( 'Koľko si zo stávok necháva hra (%)', 1, 50, 8 ),
);
const MYTN_STA_UZAV  = 10;   // hodina v deň zápasu, keď sa uzavrú stávky; ten istý čas rozhoduje, komu štadión patrí
const MYTN_STA_ZREB  = 18;   // hodina, keď sa žrebujú prípravné zápasy
const MYTN_STA_CAKA  = 2;    // dní po ligovom zápase sa čaká na správcu, potom výsledok vyžrebuje hra
const MYTN_STA_OPRAV = 1800; // s po zápise správcom sa dá výsledok ešte opraviť, až potom sa vypláca
const MYTN_STA_KROK  = 3;    // prípravné zápasy sú každý tretí deň
const MYTN_STA_VOPRED = 7;   // dní dopredu sa rozpisujú prípravné zápasy
const MYTN_LIGA_VER  = '2026-27-1';

function mytn_sta_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_stadiony';
}

function mytn_zap_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_zapasy';
}

function mytn_stadiony_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$c = $wpdb->get_charset_collate();
	dbDelta( 'CREATE TABLE ' . mytn_sta_tab() . " (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  stadion varchar(20) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  kon bigint(20) unsigned NOT NULL DEFAULT 0,
  zar bigint(20) NOT NULL DEFAULT 0,
  zapasy int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  UNIQUE KEY kus (stadion,user_id,kon),
  KEY hrac (user_id)
) $c;" );
	dbDelta( 'CREATE TABLE ' . mytn_zap_tab() . " (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  druh char(1) NOT NULL,
  kolo int(11) NOT NULL DEFAULT 0,
  den char(10) NOT NULL,
  dom varchar(20) NOT NULL,
  hos varchar(20) NOT NULL,
  stav tinyint(4) NOT NULL DEFAULT 0,
  gd int(11) NOT NULL DEFAULT 0,
  gh int(11) NOT NULL DEFAULT 0,
  skut tinyint(4) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  vypl tinyint(4) NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  UNIQUE KEY zapas (druh,den,dom),
  KEY den (den)
) $c;" );
	mytn_liga_napln();
}

/** Rozpis ligy sa zapíše raz pre každú verziu data/liga.json, aby neprepísal dni, ktoré zmenil správca. */
function mytn_liga_napln() {
	if ( MYTN_LIGA_VER === get_option( 'mytn_liga_ver' ) ) {
		return;
	}
	$d = json_decode( (string) file_get_contents( MYTN_DIR . 'data/liga.json' ), true );
	$n = 0;
	foreach ( (array) ( $d['kola'] ?? array() ) as $k ) {
		foreach ( $k['z'] as $z ) {
			$n += (int) mytn_zap_pridaj( 'L', $k['kolo'], $k['den'], $z[0], $z[1] );
		}
	}
	if ( $n ) {
		update_option( 'mytn_liga_ver', MYTN_LIGA_VER );
	}
}

function mytn_zap_pridaj( $druh, $kolo, $den, $dom, $hos ) {
	global $wpdb;
	return isset( MYTN_STADIONY[ $dom ], MYTN_STADIONY[ $hos ] ) && $dom !== $hos && 1 === (int) $wpdb->query( $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_zap_tab() . ' (druh, kolo, den, dom, hos) VALUES (%s, %d, %s, %s, %s)', $druh, $kolo, $den, $dom, $hos ) ); // phpcs:ignore WordPress.DB
}

function mytn_sta_polia() {
	$p = MYTN_STA_CISLA;
	foreach ( MYTN_STADIONY as $id => $b ) {
		$p[ 'cena_' . $id ] = array( $b['n'] . ', ' . $b['m'] . ': cena (€)', 1, 100000000, $b['cena'] );
	}
	return $p;
}

/** zap = kupovanie, szap = stávky, mimo = štadióny, ktorých klub vypadol z ligy: nepredávajú sa, nehrá sa na nich a hra ich vykúpi za celú cenu. */
function mytn_sta_nast() {
	$o = get_option( 'mytn_stadiony_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ), 'szap' => (int) ( $o['szap'] ?? 1 ), 'mimo' => array_values( array_intersect( (array) ( $o['mimo'] ?? array() ), array_keys( MYTN_STADIONY ) ) ) );
	foreach ( mytn_sta_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

/** Zisk majiteľa za domáci zápas. */
function mytn_sta_zisk( $id, $druh, $vyhra, $n ) {
	return (int) round( $n[ 'cena_' . $id ] * $n[ 'L' === $druh ? 'liga' : 'pri' ] / 1000 * ( $vyhra ? 1 + $n['vyhra'] / 100 : 1 ) );
}

function mytn_sta_riadok( $id, $uid ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_sta_tab() . ' WHERE stadion = %s AND user_id = %d AND kon = 0', $id, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Štadióny, ktoré teraz niekto vlastní, od najstaršieho majiteľa. Číta ich aj administrácia, karta hráča a rebríček. */
function mytn_sta_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_sta_tab() . ' WHERE kon = 0 ORDER BY stadion, cas, user_id' ); // phpcs:ignore WordPress.DB
}

/** Vlastní hráč aspoň jeden štadión? Podľa toho sa otvárajú stávky aj misie s fanúšikmi. */
function mytn_sta_ma( $uid ) {
	global $wpdb;
	return $uid && (bool) $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM ' . mytn_sta_tab() . ' WHERE user_id = %d AND kon = 0 LIMIT 1', $uid ) ); // phpcs:ignore WordPress.DB
}

function mytn_sta_vykup( $r, $n ) {
	return (int) floor( $r->plat * ( in_array( $r->stadion, $n['mimo'], true ) ? 100 : $n['vykup'] ) / 100 );
}

// ---------------------------------------------------------------- zápasy

/** Hodina dňa na Slovensku ako čas v sekundách. */
function mytn_sta_cas( $den, $hod ) {
	return ( new DateTimeImmutable( $den . sprintf( ' %02d:00:00', $hod ), mytn_zona() ) )->getTimestamp();
}

function mytn_sta_den( $cas ) {
	return ( new DateTimeImmutable( '@' . $cas ) )->setTimezone( mytn_zona() )->format( 'Y-m-d' );
}

/** Deň posunutý o $n dní. */
function mytn_sta_posun( $den, $n ) {
	return gmdate( 'Y-m-d', strtotime( $den . ' UTC' ) + $n * DAY_IN_SECONDS );
}

/** Dvojice prípravného kola: každý s každým, odveta hneď v ďalšom kole, takže každý hrá doma presne raz za dve kolá. */
function mytn_sta_dvojice( $kolo ) {
	$T = array_keys( MYTN_STADIONY );
	$p = array_shift( $T );
	$n = count( $T );
	$r = intdiv( $kolo, 2 ) % $n;
	$T = array_merge( array( $p ), array_slice( $T, $r ), array_slice( $T, 0, $r ) );
	$o = array();
	for ( $i = 0; $i <= $n; $i++ ) {
		if ( $i < $n - $i ) {
			$o[] = $kolo % 2 ? array( $T[ $n - $i ], $T[ $i ] ) : array( $T[ $i ], $T[ $n - $i ] );
		}
	}
	return $o;
}

/** Rozpíše prípravné zápasy na najbližšie dni. Tam, kde je do dvoch dní ligový zápas, sa prípravný nehrá. */
function mytn_sta_plan( $now ) {
	global $wpdb;
	mytn_liga_napln();
	$dnes = mytn_sta_den( $now );
	$mimo = mytn_sta_nast()['mimo'];
	$L    = array_flip( (array) $wpdb->get_col( $wpdb->prepare( 'SELECT DISTINCT den FROM ' . mytn_zap_tab() . " WHERE druh = 'L' AND stav <> 2 AND den >= %s AND den <= %s", mytn_sta_posun( $dnes, -2 ), mytn_sta_posun( $dnes, MYTN_STA_VOPRED + 2 ) ) ) ); // phpcs:ignore WordPress.DB
	for ( $i = 1; $i <= MYTN_STA_VOPRED; $i++ ) {
		$den  = mytn_sta_posun( $dnes, $i );
		$c    = intdiv( strtotime( $den . ' UTC' ), DAY_IN_SECONDS );
		$liga = array_filter( range( -2, 2 ), fn( $j ) => isset( $L[ mytn_sta_posun( $den, $j ) ] ) );
		if ( $c % MYTN_STA_KROK || $liga ) {
			continue;
		}
		foreach ( mytn_sta_dvojice( intdiv( $c, MYTN_STA_KROK ) ) as $z ) {
			if ( ! array_intersect( $z, $mimo ) ) {
				mytn_zap_pridaj( 'P', 0, $den, $z[0], $z[1] );
			}
		}
	}
}

/** Body na zápas po jeseni a po ligových výsledkoch z hry. Štyri zápasy priemeru navyše krotia začiatok sezóny. */
function mytn_sta_sila() {
	global $wpdb;
	$z = array_fill_keys( array_keys( MYTN_STADIONY ), 18 );
	$b = array_map( fn( $q ) => $q['b18'], MYTN_STADIONY );
	foreach ( (array) $wpdb->get_results( 'SELECT dom, hos, gd, gh FROM ' . mytn_zap_tab() . " WHERE druh = 'L' AND stav = 1" ) as $r ) { // phpcs:ignore WordPress.DB
		if ( isset( $z[ $r->dom ], $z[ $r->hos ] ) ) {
			++$z[ $r->dom ];
			++$z[ $r->hos ];
			$b[ $r->dom ] += $r->gd > $r->gh ? 3 : (int) ( $r->gd === $r->gh );
			$b[ $r->hos ] += $r->gh > $r->gd ? 3 : (int) ( $r->gd === $r->gh );
		}
	}
	$o = array();
	foreach ( $z as $id => $n ) {
		$o[ $id ] = ( $b[ $id ] + 1.35 * 4 ) / ( $n + 4 );
	}
	return $o;
}

/** Šance [ domáci, remíza, hostia ] v desaťtisícinách, spolu 10 000. Podľa nich sa žrebuje aj počíta kurz. */
function mytn_sta_sance( $dom, $hos, $S ) {
	$d = max( -1.5, min( 1.5, ( $S[ $dom ] ?? 1.35 ) - ( $S[ $hos ] ?? 1.35 ) ) );
	$v = (int) round( 4500 + 1600 * $d );
	$r = (int) round( 2600 - 400 * abs( $d ) );
	return array( $v, $r, 10000 - $v - $r );
}

/** Náhodné skóre: najprv kto vyhrá podľa šancí, potom počet gólov. random_int je bezpečný generátor, vopred sa uhádnuť nedá. */
function mytn_sta_skore( $sance ) {
	$x = random_int( 1, 10000 );
	$o = array( 0, 0, 0, 1, 1, 1, 1, 2, 2, 3 )[ random_int( 0, 9 ) ]; // góly slabšieho alebo oboch pri remíze
	$v = $o + array( 1, 1, 1, 1, 1, 2, 2, 2, 3, 4 )[ random_int( 0, 9 ) ];
	return $x <= $sance[0] ? array( $v, $o ) : ( $x <= $sance[0] + $sance[1] ? array( $o, $o ) : array( $o, $v ) );
}

/** Kedy zápas vyžrebuje hra, ak výsledok dovtedy nezapíše správca. */
function mytn_sta_kedy( $r ) {
	return 'L' === $r->druh ? mytn_sta_cas( mytn_sta_posun( $r->den, MYTN_STA_CAKA ), MYTN_STA_UZAV ) : mytn_sta_cas( $r->den, MYTN_STA_ZREB );
}

function mytn_sta_zreb( $now ) {
	global $wpdb;
	$S = null;
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_zap_tab() . ' WHERE stav = 0 AND den <= %s ORDER BY den, id', mytn_sta_den( $now ) ) ) as $r ) { // phpcs:ignore WordPress.DB
		if ( $now < mytn_sta_kedy( $r ) ) {
			continue;
		}
		$S = $S ?? mytn_sta_sila();
		$g = mytn_sta_skore( mytn_sta_sance( $r->dom, $r->hos, $S ) );
		$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_zap_tab() . ' SET stav = 1, skut = 0, gd = %d, gh = %d, cas = %d WHERE id = %d AND stav = 0 AND den = %s', $g[0], $g[1], $now, $r->id, $r->den ) ); // phpcs:ignore WordPress.DB -- podmienka stav = 0: druhý súbežný žreb nič nezmení
	}
}

/** Vyplatí stávky a zisk majiteľom. vypl = 1 zápas zamkne, 2 je hotový; po prerušení sa pokračuje a kľúč pohybu nedovolí platiť dvakrát. */
function mytn_sta_vyplat( $now ) {
	global $wpdb;
	$t = mytn_zap_tab();
	$n = mytn_sta_nast();
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET vypl = 1 WHERE vypl = 0 AND ((stav = 1 AND skut = 0) OR (stav > 0 AND cas <= %d))", $now - MYTN_STA_OPRAV ) ); // phpcs:ignore WordPress.DB
	foreach ( (array) $wpdb->get_results( "SELECT * FROM $t WHERE vypl = 1 ORDER BY den, id" ) as $z ) { // phpcs:ignore WordPress.DB
		if ( ! mytn_stavky_vyplat( $z ) ) {
			continue; // databáza zlyhala, skúsi sa to znova o hodinu
		}
		$hotovo = true;
		$uz     = mytn_sta_cas( $z->den, MYTN_STA_UZAV );
		$V      = 1 === (int) $z->stav && isset( MYTN_STADIONY[ $z->dom ] ) ? (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_sta_tab() . ' WHERE stadion = %s AND cas <= %d AND (kon = 0 OR kon > %d)', $z->dom, $uz - DAY_IN_SECONDS, $uz ) ) : array(); // phpcs:ignore WordPress.DB
		foreach ( $V as $r ) {
			$raz = 'stadion-' . (int) $z->id . '-' . (int) $r->user_id;
			$e   = mytn_sta_zisk( $z->dom, $z->druh, (int) $z->gd > (int) $z->gh, $n );
			if ( mytn_na_ucet( (int) $r->user_id, $e, 'stadion', MYTN_STADIONY[ $z->dom ]['n'] . ': ' . mytn_zap_popis( $z ), $raz ) ) {
				$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_sta_tab() . ' SET zar = zar + %d, zapasy = zapasy + 1 WHERE id = %d', $e, $r->id ) ); // phpcs:ignore WordPress.DB
			} elseif ( $e > 0 && ! mytn_pohyb_je( $raz ) ) {
				$hotovo = false;
			}
		}
		if ( $hotovo ) {
			$wpdb->query( $wpdb->prepare( "UPDATE $t SET vypl = 2 WHERE id = %d", $z->id ) ); // phpcs:ignore WordPress.DB
		}
	}
}

/** „Žilina – Trnava 2 : 1“ do pohybov na účte. */
function mytn_zap_popis( $z ) {
	return ( MYTN_STADIONY[ $z->dom ]['m'] ?? $z->dom ) . ' – ' . ( MYTN_STADIONY[ $z->hos ]['m'] ?? $z->hos ) . ( 1 === (int) $z->stav ? ' ' . (int) $z->gd . ' : ' . (int) $z->gh : '' );
}

function mytn_sta_tik( $now ) {
	mytn_sta_plan( $now );
	mytn_sta_zreb( $now );
	mytn_sta_vyplat( $now );
}

add_action( 'init', function () {
	if ( function_exists( 'wp_next_scheduled' ) && ! wp_next_scheduled( 'mytn_stadiony_tik' ) ) {
		wp_schedule_event( time() + 60, 'hourly', 'mytn_stadiony_tik' );
	}
} );

add_action( 'mytn_stadiony_tik', fn() => mytn_sta_tik( time() ) );

// ---------------------------------------------------------------- hra

/** Stav pre hráča: p = štadióny ( liga, pri = zisk za domáci zápas ), z = zápasy posledných 10 a najbližších 14 dní, s = pravidlá stávok. */
function mytn_sta_stav( $uid, $now = 0 ) {
	global $wpdb;
	$now = $now ? $now : time();
	$n   = mytn_sta_nast();
	$K   = array();
	foreach ( mytn_sta_prehlad() as $r ) {
		$K[ $r->stadion ][] = $r;
	}
	$o = array();
	foreach ( MYTN_STADIONY as $id => $b ) {
		$V   = $K[ $id ] ?? array();
		$r   = current( array_filter( $V, fn( $q ) => (int) $q->user_id === (int) $uid ) );
		$o[] = array( 'id' => $id, 'n' => $b['n'], 'm' => $b['m'], 'st' => $b['st'], 'lo' => $b['lo'], 'la' => $b['la'], 'kap' => $b['kap'], 'cena' => $n[ 'cena_' . $id ], 'liga' => mytn_sta_zisk( $id, 'L', false, $n ), 'pri' => mytn_sta_zisk( $id, 'P', false, $n ), 'mimo' => in_array( $id, $n['mimo'], true ), 'ja' => (bool) $r, 'v' => mytn_biz_majitelia( array_column( $V, 'user_id' ), $uid ) )
			+ ( $r ? array( 'plat' => (int) $r->plat, 'zar' => (int) $r->zar, 'zapasy' => (int) $r->zapasy, 'vykup' => mytn_sta_vykup( $r, $n ) ) : array() );
	}
	$dnes = mytn_sta_den( $now );
	$Z    = (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_zap_tab() . ' WHERE den >= %s AND den <= %s ORDER BY den, id', mytn_sta_posun( $dnes, -10 ), mytn_sta_posun( $dnes, 14 ) ) ); // phpcs:ignore WordPress.DB
	return array( 'p' => $o, 'z' => mytn_stavky_zapasy( $Z, $uid, $n, $now ), 's' => mytn_stavky_pravidla( $uid, $n, $now ), 'zap' => $n['zap'], 'vyhra' => $n['vyhra'], 'vykup' => $n['vykup'], 'uzav' => MYTN_STA_UZAV, 'zreb' => MYTN_STA_ZREB, 'caka' => MYTN_STA_CAKA );
}

/** Uzavrie vlastníctvo, riadok ostane kvôli zápasu, ktorý sa už hral. */
function mytn_sta_zavri( $r ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_sta_tab() . ' SET kon = %d WHERE id = %d AND kon = 0', time(), $r->id ) ); // phpcs:ignore WordPress.DB
}

function mytn_sta_otvor( $id, $uid, $plat ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_sta_tab() . ' (stadion, user_id, plat, cas) VALUES (%s, %d, %d, %d)', $id, $uid, $plat, time() ) ); // phpcs:ignore WordPress.DB
}

function mytn_sta_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$id  = is_string( $in['stadion'] ?? null ) ? $in['stadion'] : '';
	$e   = (int) ( $in['cena'] ?? -1 );
	$n   = mytn_sta_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'stadion', $x, array( 'status' => $s ) );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	$ok  = fn( $mis = false ) => mytn_sta_stav( $uid ) + array( 'profil' => mytn_profil( $uid ) ) + ( $mis && defined( 'MYTN_FAN' ) ? array( 'hlavne' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( $uid ) ) : array() ); // štadión otvára misie s fanúšikmi hneď
	if ( 'stav' === $a ) {
		return mytn_sta_stav( $uid );
	}
	if ( 'stavka' === $a ) {
		$x = mytn_stavka( $uid, $in, $n, time() );
		return '' === $x ? $ok() : $zle( $x );
	}
	if ( ! isset( MYTN_STADIONY[ $id ] ) ) {
		return $zle( 'Tento štadión nie je v ponuke.', 400 );
	}
	$men = MYTN_STADIONY[ $id ]['n'];
	if ( 'kup' === $a ) {
		if ( ! $n['zap'] ) {
			return $zle( 'Kupovanie štadiónov je teraz vypnuté. To, čo máš, ostáva a zarába ďalej.' );
		}
		if ( in_array( $id, $n['mimo'], true ) ) {
			return $zle( 'Na tomto štadióne sa liga teraz nehrá, preto sa nepredáva.' );
		}
		if ( $e !== $n[ 'cena_' . $id ] ) {
			return $zle( $men . ' stojí ' . $eur( $n[ 'cena_' . $id ] ) . '. Potvrď kúpu znova.' );
		}
		if ( mytn_profil( $uid )['peniaze'] < $e ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		if ( ! mytn_sta_otvor( $id, $uid, $e ) ) {
			if ( mytn_sta_riadok( $id, $uid ) ) {
				return $zle( 'Tento štadión je už tvoj.' );
			}
			mytn_stadiony_install(); // tabuľka po vydaní nevznikla
			if ( ! mytn_sta_otvor( $id, $uid, $e ) ) {
				return $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
			}
		}
		$r = mytn_sta_riadok( $id, $uid );
		if ( ! mytn_zaplat( $uid, $e, 'stadion', 'Kúpa: ' . $men ) ) {
			$wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_sta_tab() . ' WHERE id = %d', $r->id ?? 0 ) ); // phpcs:ignore WordPress.DB
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		return $ok( true );
	}
	if ( 'predaj' === $a ) {
		$r = mytn_sta_riadok( $id, $uid );
		if ( ! $r ) {
			return $zle( 'Tento štadión ti nepatrí.' );
		}
		$v = mytn_sta_vykup( $r, $n );
		if ( $v !== $e ) {
			return $zle( 'Za štadión dostaneš ' . $eur( $v ) . '. Potvrď predaj znova.' );
		}
		if ( mytn_sta_zavri( $r ) ) {
			mytn_na_ucet( $uid, $e, 'stadion', 'Predaj: ' . $men );
		}
		return $ok( true );
	}
	return $zle( 'Neznáma akcia.', 400 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/stadiony', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_sta_rest' ) ) );
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( mytn_sta_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( mytn_stavky_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

// ---------------------------------------------------------------- obchod medzi hráčmi (includes/obchod.php)

/** Štadión sa predáva vcelku. Presun beží v transakcii obchodu, preto tu žiadna nie je. Starý riadok sa uzavrie, nový majiteľ začína od nuly. */
add_filter( 'mytn_obchod_druhy', function ( $D ) {
	$D['stadion'] = array(
		'n'       => 'Štadióny',
		'pct'     => 0,
		'majetok' => function ( $uid, $star ) {
			$n = mytn_sta_nast();
			return array_map( fn( $r ) => array( 'vec' => $r->stadion, 'n' => MYTN_STADIONY[ $r->stadion ]['n'], 'ks' => 1, 'hodnota' => $n[ 'cena_' . $r->stadion ], 'nie' => (int) $r->cas <= $star ? '' : 'Štadión máš krátko, predať inému hráčovi ho môžeš neskôr.' ), array_values( array_filter( mytn_sta_prehlad(), fn( $r ) => (int) $r->user_id === (int) $uid && isset( MYTN_STADIONY[ $r->stadion ] ) && ! in_array( $r->stadion, $n['mimo'], true ) ) ) );
		},
		'miesto'  => fn( $vec, $ks, $uid ) => ! isset( MYTN_STADIONY[ $vec ] ) || 1 !== (int) $ks ? 'Tento štadión nie je v ponuke.' : ( mytn_sta_riadok( $vec, $uid ) ? 'Kupujúci už tento štadión má.' : '' ),
		'presun'  => function ( $vec, $ks, $od, $komu, $star ) {
			$r = 1 === (int) $ks ? mytn_sta_riadok( $vec, $od ) : null;
			return $r && (int) $r->cas <= $star && mytn_sta_zavri( $r ) && mytn_sta_otvor( $vec, $komu, (int) $r->plat );
		},
	);
	return $D;
} );

// ---------------------------------------------------------------- správca

/** Prevedie štadión na iného hráča bez platby. Kto ho už má, druhýkrát ho nedostane. */
function mytn_sta_admin_prevod( $id, $od, $komu ) {
	$r = $komu > 0 && $komu !== $od && get_userdata( $komu ) && ! mytn_sta_riadok( $id, $komu ) ? mytn_sta_riadok( $id, $od ) : null;
	if ( ! $r ) {
		return false;
	}
	mytn_profil_zaloz( $komu );
	return mytn_sta_otvor( $id, $komu, (int) $r->plat ) && mytn_sta_zavri( $r );
}

/** Zoberie štadión hráčovi; s náhradou dostane, čo zaplatil. Vráti array( podarilo sa, vrátené € ). */
function mytn_sta_admin_odober( $id, $od, $nahrada ) {
	$r = mytn_sta_riadok( $id, $od );
	if ( ! $r || ! mytn_sta_zavri( $r ) ) {
		return array( false, 0 );
	}
	$e = $nahrada ? (int) $r->plat : 0;
	mytn_na_ucet( (int) $r->user_id, $e, 'stadion', 'Náhrada od správcu: ' . ( MYTN_STADIONY[ $id ]['n'] ?? $id ) );
	return array( true, $e );
}
