<?php
/**
 * My Trains: podiely hráčov v staniciach. Štát vlastní vždy 51 %, hráči si delia najviac 49 %.
 * Tabuľka mytn_podiely má na každé predané percento jeden riadok: st = názov stanice, c = číslo percenta 1 až 49, spolu primárny kľúč. Preto sa ani pri dvoch kúpach naraz
 * nedá predať viac než 49 % a to isté percento nemôžu mať dvaja. Riadok bez platného čísla sa nesmie zapísať inak než cez mytn_pod_pridaj().
 * Vyťaženosť sa ráta z grafikonu (vlaky, ktoré v stanici naozaj zastavia) a zo zastavení hráčov v dokončených jazdách. Hodnota stanice = jej priemerný denný zisk × návratnosť v dňoch.
 * Zisk za včerajšok sa vypláca raz denne po prvej dokončenej jazde online (mytn_pod_prijem). Kto nejazdí, nezarába.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_POD_HRACI = 49; // percent pre všetkých hráčov spolu, zvyšok má vždy štát

/**
 * Stanice s pevnou cenou podielu, ktorý odomkne misie: názov => krátky text pre hráča. Každý hráč ho kúpi raz, natrvalo a bez obmedzenia počtu (tabuľka mytn_pod_vstupy).
 * Prvých 49 kupujúcich k nemu dostane aj 1 % stanice, ďalší už len misie, takže 49 % platí aj tu.
 * Zisk takej stanice nie je z grafikonu, ale z nových hráčov: každý hráč s týmto podielom sa započíta raz, v deň, keď dokončí svoju prvú misiu (mytn_pod_misie_odohral). V ponuke sú, až keď je stanica na trati. Či hráč misie má, povie mytn_podiel_ma().
 */
const MYTN_POD_MISIE = array( 'Čierny Balog' => 'Podiel ti natrvalo odomkne štyri misie s Karčim.' );

/** Stanica s drahým podielom: 1 % má pevnú cenu, od zlmisie percent odomkne misie so zlatom a každý vlak so zlatom vyplatí majiteľov hneď (includes/zlato.php). Zisk z bežných vlakov má ako ostatné stanice. */
const MYTN_POD_ZLATO = 'Kremnica';

/** číselné nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_POD_CISLA = array(
	'os'     => array( 'Zisk stanice za zastavenie osobného vlaku (€)', 0, 100000, 10 ),
	'ry'     => array( 'Zisk za zastavenie rýchlika alebo expresu (€)', 0, 100000, 25 ),
	'na'     => array( 'Zisk za zastavenie nákladného vlaku (€)', 0, 100000, 15 ),
	'hr'     => array( 'Zisk navyše za zastavenie hráča (€), pre majiteľa sa násobí odmenou za živého hráča', 0, 100000, 20 ),
	'hrmax'  => array( 'Hráči zvýšia denný zisk stanice najviac o (%)', 0, 1000, 50 ),
	'navrat' => array( 'Hodnota stanice = koľko dní jej priemerného zisku', 1, 10000, 100 ),
	'minc'   => array( 'Najnižšia cena za 1 % (€)', 1, 10000000, 100 ),
	'hrac'   => array( 'Najviac percent jednej stanice pre jedného hráča', 1, MYTN_POD_HRACI, 20 ),
	'vykup'  => array( 'Pri predaji podielu sa vráti (%)', 0, 100, 80 ),
	'misie'  => array( 'Podiel, ktorý odomkne misie (€)', 1, 100000000, 20000 ),
	'novy'   => array( 'Zisk stanice s misiami za nového hráča, ktorý prvú misiu dokončí (€)', 0, 10000000, 10000 ),
	'novymax' => array( 'Najviac započítaných nových hráčov za deň', 0, 10000, 10 ),
	'zlcena' => array( 'Kremnica: pevná cena za 1 % (€)', 1, 10000000, 10000 ),
	'zlmisie' => array( 'Kremnica: od koľkých percent sa odomknú misie so zlatom', 1, MYTN_POD_HRACI, 10 ),
	'zlvlak' => array( 'Kremnica: zisk za jeden vlak so zlatom na každé 1 % (€)', 0, 1000000, 100 ),
	'strop'  => array( 'Najviac základného zisku pre hráča za deň zo všetkých staníc (€), odmena za živých hráčov ide navyše', 0, 100000000, 2000 ),
	'herna'  => array( 'Koľko zo zisku herne patrí stanici (%), majiteľ z toho dostane svoj podiel', 0, 100, 100 ),
	'hernamax' => array( 'Najviac príjmu z herne pre majiteľa podielu za deň (€)', 0, 100000000, 1000 ),
);

function mytn_pod_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_podiely';
}

function mytn_podiely_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_pod_tab();
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE $t (
  st varchar(60) NOT NULL,
  c smallint(5) unsigned NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  zar double NOT NULL DEFAULT 0,
  PRIMARY KEY  (st,c),
  KEY hrac (user_id)
) $c;" );
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_pod_vstupy (
  st varchar(60) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  hral bigint(20) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (st,user_id),
  KEY hrac (user_id)
) $c;" );
}

/** Stanice s misiami, ktoré už na trati naozaj sú: názov => text. */
function mytn_pod_misijne() {
	static $o = null;
	if ( null === $o ) {
		$o = array_intersect_key( MYTN_POD_MISIE, array_flip( array_column( mytn_stanice_siet(), 0 ) ) );
	}
	return $o;
}

/** Má hráč podiel, ktorý odomyká misie tejto stanice? */
function mytn_podiel_ma( $uid, $st = 'Čierny Balog' ) {
	global $wpdb;
	return $uid > 0 && null !== $wpdb->get_var( $wpdb->prepare( "SELECT cas FROM {$wpdb->prefix}mytn_pod_vstupy WHERE st = %s AND user_id = %d", $st, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Má v tejto stanici aspoň 1 % ktorýkoľvek hráč? */
function mytn_pod_ma_vlastnika( $st ) {
	global $wpdb;
	return (bool) $wpdb->get_var( $wpdb->prepare( 'SELECT 1 FROM ' . mytn_pod_tab() . ' WHERE st = %s LIMIT 1', $st ) ); // phpcs:ignore WordPress.DB
}

/** Hráč dokončil misiu tejto stanice. Volá sa zo servera po každej overenej misii, zisk stanici prinesie len prvá v živote hráča. */
function mytn_pod_misie_odohral( $uid, $st = 'Čierny Balog' ) {
	global $wpdb;
	return ! in_array( (int) $uid, mytn_testeri(), true ) && 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_pod_vstupy SET hral = %d WHERE st = %s AND user_id = %d AND hral = 0", time(), $st, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Zisk stanice s misiami pre majiteľa $uid: array( priemer na deň za posledných 30 dní, včera, noví hráči včera, základ za včera bez odmeny za živých hráčov ). Za seba má majiteľ len základ. */
function mytn_pod_misie_zisk( $st, $n, $uid = 0 ) {
	global $wpdb;
	$D = array();
	$E = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, hral FROM {$wpdb->prefix}mytn_pod_vstupy WHERE st = %s AND hral >= %d AND hral < %d ORDER BY hral", $st, intdiv( mytn_polnoc( 30 ), 1000 ), intdiv( mytn_polnoc(), 1000 ) ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = mytn_ms_datum( $r->hral * 1000 );
		if ( ( $D[ $d ] ?? 0 ) < $n['novymax'] ) {
			$D[ $d ] = ( $D[ $d ] ?? 0 ) + 1;
			$E[ $d ] = ( $E[ $d ] ?? 0 ) + mytn_zivy( $n['novy'], $r->user_id, $uid );
		}
	}
	$v = mytn_ms_datum( mytn_polnoc( 1 ) );
	return array( array_sum( $E ) / 30, $E[ $v ] ?? 0, $D[ $v ] ?? 0, ( $D[ $v ] ?? 0 ) * $n['novy'] );
}

/** Zapíše alebo zruší odomknutie misií, bez platby. Vráti true, keď sa niečo zmenilo. Volá ho kúpa aj správca. */
function mytn_pod_misie_daj( $st, $uid, $dat = true, $plat = 0 ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_pod_vstupy';
	return 1 === (int) $wpdb->query( $dat ? $wpdb->prepare( "INSERT IGNORE INTO $t (st, user_id, plat, cas) VALUES (%s, %d, %d, %d)", $st, $uid, $plat, time() ) : $wpdb->prepare( "DELETE FROM $t WHERE st = %s AND user_id = %d", $st, $uid ) ); // phpcs:ignore WordPress.DB
}

function mytn_pod_nast() {
	$o = get_option( 'mytn_podiely_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ) );
	foreach ( MYTN_POD_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	$n['nasob'] = mytn_biz_nasob();
	return $n;
}

// ---------------------------------------------------------------- vyťaženosť

/** Druh vlaku pre vyťaženosť: 0 osobný, 1 rýchlik a expres, 2 nákladný a služobný. */
function mytn_pod_druh( $cislo ) {
	$t = strtok( (string) $cislo, ' ' );
	return in_array( $t, array( 'Os', 'REX', 'Zr' ), true ) ? 0 : ( in_array( $t, array( 'Pn', 'Sl' ), true ) ? 2 : 1 );
}

/** Vlaky, ktoré v staniciach zastavia: názov => array( osobné, rýchliky, nákladné, minúty státia ). $den = deň grafikonu, null = priemer na deň za celý grafikon. */
function mytn_pod_spocitaj( $den = null ) {
	$g   = mytn_gvd_subor();
	$st  = mytn_stanice_siet();
	$mim = isset( $g['mim'] ) && ! mytn_mimoriadnosti()['naklad'] ? (int) $g['mim'] : PHP_INT_MAX;
	$P   = array(); // kalendár => ako často vlak ide, 0 až 1
	foreach ( $g['cal'] as $i => $c ) {
		if ( null !== $den ) {
			$P[ $i ] = hexdec( $c[ $den >> 2 ] ) >> ( $den & 3 ) & 1;
			continue;
		}
		$n = 0;
		foreach ( str_split( $c ) as $h ) {
			$n += substr_count( decbin( hexdec( $h ) ), '1' );
		}
		$P[ $i ] = $n / max( 1, $g['dni'] );
	}
	$o = array();
	foreach ( $g['tr'] as $i => $t ) {
		$p = $P[ $t[2] ] ?? 0;
		if ( ! $p || $i >= $mim ) {
			continue;
		}
		$d = mytn_pod_druh( $t[0] );
		for ( $k = 0, $n = count( $t[5] ); $k < $n; $k += 3 ) {
			$s = $st[ $t[5][ $k ] ][0] ?? '';
			if ( '' === $s ) {
				continue;
			}
			$o[ $s ]        = $o[ $s ] ?? array( 0, 0, 0, 0 );
			$o[ $s ][ $d ] += $p;
			$o[ $s ][3]    += $p * max( 0.5, ( $t[5][ $k + 2 ] - $t[5][ $k + 1 ] ) / 2 ); // grafikon ráta po pol minúte
		}
	}
	return $o;
}

/** Uložený výsledok výpočtu; počíta sa znova po zmene grafikonu, dňa alebo zapnutí mimoriadnych vlakov. */
function mytn_pod_pamat( $meno, $kluc, $vyrob ) {
	$f = MYTN_DIR . 'assets/grafikon.json';
	$k = $kluc . '-' . filesize( $f ) . '-' . filemtime( $f ) . '-' . (int) mytn_mimoriadnosti()['naklad'];
	$o = get_option( $meno );
	if ( ! is_array( $o ) || ( $o['k'] ?? '' ) !== $k ) {
		$o = array( 'k' => $k, 'd' => $vyrob() );
		update_option( $meno, $o, false );
	}
	return $o['d'];
}

/** Priemerný deň stanice podľa grafikonu. */
function mytn_pod_priemer() {
	return mytn_pod_pamat( 'mytn_pod_priemer', 'p', function () {
		$o = array_map( fn( $q ) => array_map( fn( $x ) => round( $x, 2 ), $q ), mytn_pod_spocitaj() );
		return array_filter( $o, fn( $q ) => $q[0] + $q[1] + $q[2] >= 1 ); // kde nezastaví ani vlak denne, sa podiely nepredávajú
	} ) + array_fill_keys( array_keys( mytn_pod_misijne() ), array( 0, 0, 0, 0 ) );
}

/** Zastavenia hráčov v dokončených jazdách medzi dvoma časmi: názov => array( hráč => array( 6 počtov: osobné, rýchliky, nákladné z grafikonu a tie isté mimo neho ) ). Ten istý hráč sa v stanici ráta najviac trikrát, skúšobné účty vôbec. */
function mytn_pod_hraci( $od, $do ) {
	global $wpdb;
	$st = mytn_stanice_siet();
	$P  = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, druh, ciel, gvd, data FROM {$wpdb->prefix}mytn_misie WHERE stav = 'hotova' AND koniec >= %d AND koniec < %d" . mytn_bez_testerov(), $od, $do ) ) as $m ) { // phpcs:ignore WordPress.DB
		$S = array( (int) $m->ciel );
		$c = $m->gvd ? mytn_gvd_subor()['tr'][ (int) $m->gvd % 10000 ][0] ?? '' : '';
		$x = '' !== $c ? mytn_pod_druh( $c ) : 3 + ( 'osobak' === $m->druh ? 0 : ( in_array( $m->druh, array( 'rychlik', 'ic', 'nocny', 'preteky' ), true ) ? 1 : 2 ) );
		$d = $m->gvd ? json_decode( (string) $m->data, true ) : null;
		$t = $d ? ( mytn_gvd_subor()['tr'][ (int) $m->gvd % 10000 ][5] ?? array() ) : array();
		$i = (int) ( $d['i'] ?? 0 );
		if ( $t && $i - (int) ( $d['od'] ?? 0 ) === (int) ( $d['n'] ?? -1 ) ) { // bez vynechaných zastávok, inak sa ráta len cieľ
			for ( $k = (int) $d['od'] + 1; $k <= $i; $k++ ) {
				$S[] = (int) ( $t[ 3 * $k ] ?? -1 );
			}
		}
		foreach ( array_unique( $S ) as $s ) {
			$q = $P[ $s ][ (int) $m->user_id ] ?? array( 0, 0, 0, 0, 0, 0 );
			if ( array_sum( $q ) < 3 ) {
				++$q[ $x ];
				$P[ $s ][ (int) $m->user_id ] = $q;
			}
		}
	}
	$o = array();
	foreach ( $P as $s => $q ) {
		if ( isset( $st[ $s ] ) ) {
			$o[ $st[ $s ][0] ] = $q;
		}
	}
	return $o;
}

/** Včerajší deň: v = vlaky podľa grafikonu, u = zastavenia hráčov ( mytn_pod_hraci ). */
function mytn_pod_vcera() {
	$od = mytn_polnoc( 1 );
	$k  = mytn_ms_datum( $od );
	return mytn_pod_pamat( 'mytn_pod_vcera', $k . 'u', function () use ( $od, $k ) {
		$g   = mytn_gvd_subor();
		$den = (int) round( ( strtotime( $k . ' 12:00:00 UTC' ) - strtotime( $g['od'] . ' 12:00:00 UTC' ) ) / 86400 );
		return array( 'v' => $den >= 0 && $den < $g['dni'] ? mytn_pod_spocitaj( $den ) : mytn_pod_priemer(), 'u' => mytn_pod_hraci( $od, mytn_polnoc( 0 ) ) );
	} );
}

/** Zisk stanice v € z vlakov podľa grafikonu. */
function mytn_pod_zisk( $v, $n ) {
	return $v[0] * $n['os'] + $v[1] * $n['ry'] + $v[2] * $n['na'];
}

/**
 * Zisk stanice navyše zo zastavení hráčov pre majiteľa $uid: array( skutočný, základný bez odmeny za živých hráčov ).
 * Základ je hr, mimo grafikonu najmenej toľko, čo za rovnaký automatický vlak. Za iného živého hráča je celé zastavenie násobené, za vlastnú jazdu ostáva základ. Strop hrmax platí pre základ, teda pre počet zastavení.
 */
function mytn_pod_hrac_zisk( $U, $priem, $n, $uid = 0 ) {
	$T = array( $n['os'], $n['ry'], $n['na'] );
	$z = 0;
	$s = 0;
	foreach ( $U as $kto => $K ) {
		foreach ( $K as $i => $x ) {
			$t  = $T[ $i % 3 ];
			$b  = $i < 3 ? $n['hr'] : max( $n['hr'], $t );
			$z += $x * $b;
			$s += $x * ( (int) $kto === (int) $uid ? $b : ( $i < 3 ? ( $t + $b ) * $n['nasob'] / 100 - $t : $b * $n['nasob'] / 100 ) ); // vlak z grafikonu má základ už v mytn_pod_zisk
		}
	}
	$f = $z > 0 ? min( 1, mytn_pod_zisk( $priem, $n ) * $n['hrmax'] / 100 / $z ) : 0;
	return array( $s * $f, $z * $f );
}

/** Cena za 1 % stanice. Závisí len od grafikonu a nastavení, hráči ju svojimi jazdami nezmenia. */
function mytn_pod_cena( $priem, $n, $st = '' ) {
	if ( MYTN_POD_ZLATO === $st ) {
		return $n['zlcena'];
	}
	return max( $n['minc'], (int) round( mytn_pod_zisk( $priem, $n ) * $n['navrat'] / 100 ) );
}

// ---------------------------------------------------------------- podiely

/** Zapíše hráčovi $kolko voľných percent stanice. Vráti zapísané čísla percent; keď sa nezmestia všetky, nezapíše nič a vráti prázdne pole. */
function mytn_pod_pridaj( $st, $uid, $kolko, $plat ) {
	global $wpdb;
	$t = mytn_pod_tab();
	$C = array();
	for ( $c = 1; $c <= MYTN_POD_HRACI && count( $C ) < $kolko; $c++ ) {
		if ( 1 === (int) $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (st, c, user_id, plat, cas) VALUES (%s, %d, %d, %d, %d)", $st, $c, $uid, $plat, time() ) ) ) { // phpcs:ignore WordPress.DB
			$C[] = $c;
		}
	}
	if ( count( $C ) < $kolko ) {
		mytn_pod_zrus( $st, $uid, $C );
		return array();
	}
	return $C;
}

/** Zmaže hráčovi dané percentá. Vráti, za koľko ich mal kúpené: číslo => cena; len tie, ktoré naozaj zmazala táto požiadavka. */
function mytn_pod_zrus( $st, $uid, $C ) {
	global $wpdb;
	$t = mytn_pod_tab();
	$o = array();
	foreach ( $C as $c ) {
		$p = $wpdb->get_var( $wpdb->prepare( "SELECT plat FROM $t WHERE st = %s AND c = %d AND user_id = %d", $st, $c, $uid ) ); // phpcs:ignore WordPress.DB
		if ( null !== $p && 1 === (int) $wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE st = %s AND c = %d AND user_id = %d", $st, $c, $uid ) ) ) { // phpcs:ignore WordPress.DB
			$o[ $c ] = (int) $p;
		}
	}
	return $o;
}

/** Čísla percent hráča v stanici, od naposledy kúpených. */
function mytn_pod_cisla( $st, $uid ) {
	global $wpdb;
	return array_map( 'intval', (array) $wpdb->get_col( $wpdb->prepare( 'SELECT c FROM ' . mytn_pod_tab() . ' WHERE st = %s AND user_id = %d ORDER BY cas DESC, c DESC', $st, $uid ) ) ); // phpcs:ignore WordPress.DB
}

/** Prehľad pre administráciu, jeden riadok na stanicu a hráča: st názov, user_id, ks percent, plat zaplatené, cas prvá kúpa v sekundách, zar koľko podiel zatiaľ zarobil. */
function mytn_pod_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT st, user_id, COUNT(*) ks, SUM(plat) plat, MIN(cas) cas, ROUND(SUM(zar)) zar FROM ' . mytn_pod_tab() . ' GROUP BY st, user_id ORDER BY st, ks DESC' ); // phpcs:ignore WordPress.DB
}

/** Kto čo vlastní: názov => array( hráč => array( percent, zaplatené, z toho kúpené dnes ) ). */
function mytn_pod_vlastnici( $uid = 0 ) {
	global $wpdb;
	$o = array();
	$d = intdiv( mytn_polnoc(), 1000 );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT st, user_id, COUNT(*) n, SUM(plat) p, SUM(CASE WHEN cas >= %d THEN 1 ELSE 0 END) d FROM ' . mytn_pod_tab() . ' WHERE user_id = %d OR %d = 0 GROUP BY st, user_id ORDER BY n DESC, user_id', $d, $uid, $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ $r->st ][ (int) $r->user_id ] = array( (int) $r->n, (int) $r->p, (int) $r->d );
	}
	return $o;
}

/** Majitelia staníc od najväčšieho podielu: názov => array( hráč => percentá ). Pri rovnakom podiele je prvý ten, kto ho dosiahol skôr. */
function mytn_pod_majitelia( $st = null ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( 'SELECT st, user_id, COUNT(*) n, MAX(cas) m, MIN(cas) od FROM ' . mytn_pod_tab() . ( null === $st ? '' : $wpdb->prepare( ' WHERE st = %s', $st ) ) . ' GROUP BY st, user_id ORDER BY n DESC, m, od, MIN(c)' ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ $r->st ][ (int) $r->user_id ] = (int) $r->n;
	}
	return $o;
}

/** Hráč s najväčším podielom v stanici (presný názov zo siete), 0 = podiel tu nikto nemá. Pri rovnakom podiele ten, kto ho dosiahol skôr. Používa ho riadenie premávky. */
function mytn_podiel_najvacsi( $st ) {
	return (int) array_key_first( mytn_pod_majitelia( $st )[ $st ] ?? array() );
}

/** Zisk hráča za včerajšok po staniciach, pred stropom: názov => array( z automatických vlakov, od živých hráčov, z toho základ od hráčov ). Podiely kúpené dnes zarábajú až od zajtra. */
function mytn_pod_moj_zisk( $uid ) {
	$V = mytn_pod_vlastnici( $uid );
	if ( ! $V ) {
		return array();
	}
	$n = mytn_pod_nast();
	$P = mytn_pod_priemer();
	$d = mytn_pod_vcera();
	$o = array();
	foreach ( $V as $st => $q ) {
		$nic = array( 0, 0, 0, 0 );
		if ( isset( mytn_pod_misijne()[ $st ] ) ) {
			$m = mytn_pod_misie_zisk( $st, $n, $uid );
			$z = array( 0, $m[1], $m[3] );
		} else {
			$z = array_merge( array( mytn_pod_zisk( $d['v'][ $st ] ?? $nic, $n ) ), mytn_pod_hrac_zisk( $d['u'][ $st ] ?? array(), $P[ $st ] ?? $nic, $n, $uid ) );
		}
		$o[ $st ] = array_map( fn( $x ) => $x * ( $q[ $uid ][0] - $q[ $uid ][2] ) / 100, $z );
	}
	return $o;
}

/** Koľko hráč za včerajšok dostane: array( z automatických vlakov, od živých hráčov, stanica => spolu pred stropom ). Strop platí pre základné sumy. */
function mytn_pod_moj_den( $uid ) {
	$Z = mytn_pod_moj_zisk( $uid );
	$s = fn( $i ) => array_sum( array_column( $Z, $i ) );
	$k = $s( 0 ) + $s( 2 );
	$k = $k > 0 ? min( 1, mytn_pod_nast()['strop'] / $k ) : 0;
	$h = (int) round( $s( 1 ) * $k );
	return array( (int) round( ( $s( 0 ) + $s( 1 ) ) * $k ) - $h, $h, array_map( fn( $q ) => $q[0] + $q[1], $Z ) );
}

/**
 * Podiel hráča na včerajšom zisku herne: stanica => €. Čisté prehry hráčov ( pri výhre záporné ) dáva mytn_herna_prehry( $den ) v includes/herna.php.
 * Ráta sa zisk celej herne po odčítaní výhier, z vlastnej prehry hráč nič nemá. Vlastná výhra zisk znižuje, inak by dvaja hráči stavili proti sebe a majiteľ by si peniaze vyrobil.
 */
function mytn_pod_herna_zisk( $uid ) {
	if ( ! function_exists( 'mytn_herna_prehry' ) || ! defined( 'MYTN_HERNA_ST' ) ) {
		return array();
	}
	$k = mytn_pod_stare( MYTN_HERNA_ST, $uid ); // podiely kúpené dnes ešte nezarábajú
	if ( ! $k ) {
		return array();
	}
	$P = (array) mytn_herna_prehry( mytn_ms_datum( mytn_polnoc( 1 ) ) );
	$s = array_sum( $P ) - max( 0, $P[ $uid ] ?? 0 );
	return $s > 0 ? array( MYTN_HERNA_ST => $s * mytn_pod_nast()['herna'] / 100 * $k / 100 ) : array();
}

/** Rozpíše vyplatené eurá k podielom, len pre prehľad. $Z = stanica => zisk pred stropom. */
function mytn_pod_zarobili( $uid, $Z, $e ) {
	global $wpdb;
	$s = array_sum( $Z );
	$d = intdiv( mytn_polnoc(), 1000 );
	$K = array_column( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT st, COUNT(*) n FROM ' . mytn_pod_tab() . ' WHERE user_id = %d AND cas < %d GROUP BY st', $uid, $d ) ), 'n', 'st' ); // phpcs:ignore WordPress.DB -- koľko percent mal pred dneškom
	foreach ( array_chunk( $Z, 100, true ) as $C ) { // po stovkách, hráč môže mať podiel v každej stanici
		$w = array();
		foreach ( $C as $st => $x ) {
			array_push( $w, (string) $st, $x * $e / $s / max( 1, (int) ( $K[ $st ] ?? 0 ) ) );
		}
		$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_pod_tab() . ' SET zar = zar + CASE st' . str_repeat( ' WHEN %s THEN %f', count( $C ) ) . ' ELSE 0 END WHERE user_id = %d AND cas < %d AND st IN (' . implode( ',', array_fill( 0, count( $C ), '%s' ) ) . ')', array_merge( $w, array( $uid, $d ), array_map( 'strval', array_keys( $C ) ) ) ) ); // phpcs:ignore WordPress.DB
	}
}

/** Vyplatí hráčovi zisk zo staníc a z herní, najviac raz za deň. Volá sa po dokončenej jazde online. Vráti pripísané eurá. */
function mytn_pod_prijem( $uid ) {
	$n = mytn_pod_nast();
	$d = mytn_pod_moj_den( $uid );
	$h = mytn_pod_herna_zisk( $uid );
	$o = 0;
	foreach ( array( array( $d[0], $d[2], 'Zisk zo staníc, automatické vlaky', '' ), array( $d[1], $d[2], 'Zisk zo staníc, živí hráči', 'hraci-' ), array( (int) min( $n['hernamax'], round( array_sum( $h ) ) ), $h, 'Podiel zo zisku herne', 'herna-' ) ) as list( $e, $Z, $co, $kluc ) ) {
		if ( $e > 0 && mytn_na_ucet( $uid, $e, 'stanica', $co, 'stanice-' . $kluc . $uid . '-' . mytn_ms_datum( mytn_polnoc() ) ) ) { // kľúč s dňom nepustí druhú výplatu
			mytn_pod_zarobili( $uid, $Z, $e );
			$o += $e;
		}
	}
	return $o;
}

/** Koľko percent stanice mal hráč už pred dneškom. */
function mytn_pod_stare( $st, $uid ) {
	global $wpdb;
	return (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM ' . mytn_pod_tab() . ' WHERE st = %s AND user_id = %d AND cas < %d', $st, $uid, intdiv( mytn_polnoc(), 1000 ) ) ); // phpcs:ignore WordPress.DB
}

// ---------------------------------------------------------------- zásahy správcu

/** Prevedie $kolko percent stanice na iného hráča bez platby. Cena aj deň kúpy ostávajú. Vráti počet prevedených. Strop na hráča tu neplatí, 49 % ostáva dodržaných vždy. */
function mytn_pod_admin_prevod( $st, $od, $komu, $kolko ) {
	global $wpdb;
	if ( $komu < 1 || $komu === $od || ! get_userdata( $komu ) ) {
		return 0;
	}
	mytn_profil_zaloz( $komu );
	$i = 0;
	foreach ( array_slice( mytn_pod_cisla( $st, $od ), 0, max( 0, $kolko ) ) as $c ) {
		$i += (int) $wpdb->update( mytn_pod_tab(), array( 'user_id' => $komu ), array( 'st' => $st, 'c' => $c, 'user_id' => $od ), array( '%d' ), array( '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
	}
	return $i;
}

/** Zoberie hráčovi $kolko percent stanice; s náhradou mu vráti, čo za ne zaplatil. Percentá sú hneď znova v ponuke. Vráti array( počet, vrátené € ). */
function mytn_pod_admin_odober( $st, $uid, $kolko, $nahrada ) {
	$o = mytn_pod_zrus( $st, $uid, array_slice( mytn_pod_cisla( $st, $uid ), 0, max( 0, $kolko ) ) );
	$e = $nahrada ? array_sum( $o ) : 0;
	mytn_na_ucet( $uid, $e, 'stanica', 'Náhrada za podiel od správcu: ' . $st );
	return array( count( $o ), $e );
}

// ---------------------------------------------------------------- hra

/** Všetky stanice pre hru, verejné: n názov, v priemerné vlaky za deň [ osobné, rýchliky, nákladné, minúty státia ], h včerajšie zastavenia hráčov, z priemerný a y včerajší zisk celej stanice, c cena za 1 %, p predané percentá. */
function mytn_pod_stanice() {
	global $wpdb;
	$n = mytn_pod_nast();
	$d = mytn_pod_vcera();
	$V = array();
	foreach ( (array) $wpdb->get_results( 'SELECT st, COUNT(*) n FROM ' . mytn_pod_tab() . ' GROUP BY st' ) as $r ) { // phpcs:ignore WordPress.DB
		$V[ $r->st ] = (int) $r->n;
	}
	$o = array();
	foreach ( mytn_pod_priemer() as $st => $q ) {
		$h   = $d['u'][ $st ] ?? array();
		$o[] = array( 'n' => (string) $st, 'v' => array_map( fn( $x ) => round( $x, 1 ), $q ), 'h' => (int) array_sum( array_map( 'array_sum', $h ) ), 'z' => (int) round( mytn_pod_zisk( $q, $n ) ), 'y' => (int) round( mytn_pod_zisk( $d['v'][ $st ] ?? array( 0, 0, 0, 0 ), $n ) + mytn_pod_hrac_zisk( $h, $q, $n )[0] ), 'c' => mytn_pod_cena( $q, $n, (string) $st ), 'p' => $V[ $st ] ?? 0 ) + ( isset( mytn_pod_misijne()[ $st ] ) ? mytn_pod_misie_von( $st, $n ) : array() ) + ( MYTN_POD_ZLATO === (string) $st ? array( 'zl' => array( $n['zlmisie'], $n['zlvlak'] ) ) : array() ) + ( mytn_bez_osobnej( $st ) ? array( 'bez' => 1 ) : array() ); // bez = osobné vlaky tu nestoja, podiely sa už nepredávajú, kúpené ostávajú
	}
	return $o;
}

/** Údaje navyše pri stanici s misiami: m = text, mc = pevná cena, mn = zisk za jedného nového hráča, mz = priemerný zisk za deň, včerajší zisk a noví hráči včera. */
function mytn_pod_misie_von( $st, $n ) {
	$z = mytn_pod_misie_zisk( $st, $n );
	return array( 'm' => mytn_pod_misijne()[ $st ], 'mc' => $n['misie'], 'mn' => (int) round( $n['novy'] * $n['nasob'] / 100 ), 'mz' => array( (int) round( $z[0] ), (int) $z[1], $z[2] ) );
}

/** Stav pre hráča: ja = jeho podiely, dnes = koľko dostane po dnešnej jazde (alebo už dostal), hraci = koľko z toho je od živých hráčov, maja = majitelia podľa stanice od najväčšieho podielu [ herné meno, som to ja, percentá ]. */
function mytn_pod_stav( $uid ) {
	global $wpdb;
	$n  = mytn_pod_nast();
	$P  = mytn_pod_priemer();
	$ja = array();
	$ce = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT st, plat FROM ' . mytn_pod_tab() . ' WHERE user_id = %d ORDER BY cas DESC, c DESC', $uid ) ) as $r ) { // phpcs:ignore WordPress.DB -- naraz za všetky stanice, hráč ich môže mať stovky
		$ce[ $r->st ][] = (int) $r->plat;
	}
	foreach ( mytn_pod_vlastnici( $uid ) as $s => $q ) {
		$c = isset( $P[ $s ] ) ? mytn_pod_cena( $P[ $s ], $n, (string) $s ) : 0;
		$x = 0;
		$V = array();
		foreach ( $ce[ $s ] ?? array() as $p ) {
			$x  += mytn_pod_vykup( $p, $c, $n );
			$V[] = $x;
		}
		$ja[] = array( 'n' => (string) $s, 'ks' => $q[ $uid ][0], 'plat' => $q[ $uid ][1], 'nove' => $q[ $uid ][2], 'vykup' => $V ); // vykup[i] = koľko dostane za i + 1 percent
	}
	$maja = array();
	foreach ( mytn_pod_majitelia() as $s => $q ) {
		$maja[ $s ] = array_map( fn( $m, $ks ) => array( $m[0], $m[1], $ks ), mytn_biz_majitelia( array_keys( $q ), $uid ), $q );
	}
	$den = $uid . '-' . mytn_ms_datum( mytn_polnoc() );
	$raz = $wpdb->get_var( $wpdb->prepare( "SELECT SUM(suma) FROM {$wpdb->prefix}mytn_pohyby WHERE raz IN (%s, %s)", 'stanice-' . $den, 'stanice-hraci-' . $den ) ); // phpcs:ignore WordPress.DB
	$d   = mytn_pod_moj_den( $uid );
	return array( 'ja' => $ja, 'dnes' => null === $raz ? $d[0] + $d[1] : (int) $raz, 'hraci' => $d[1], 'mam' => null !== $raz, 'maja' => (object) $maja, 'maj' => array() /* pre stránky otvorené pred 0.616 */, 'misie' => array_values( array_filter( array_keys( mytn_pod_misijne() ), fn( $x ) => mytn_podiel_ma( $uid, $x ) ) ), 'he' => (int) min( $n['hernamax'], round( array_sum( mytn_pod_herna_zisk( $uid ) ) ) ), 'nast' => $n );
}

/** Koľko hráč dostane pri predaji jedného percenta: časť z nižšej z dvoch cien, zaplatenej a dnešnej, aby sa na zmene ceny nedalo zarobiť. */
function mytn_pod_vykup( $plat, $cena, $n ) {
	return (int) floor( min( $plat, $cena ) * $n['vykup'] / 100 );
}

function mytn_pod_rest( WP_REST_Request $q ) {
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$st  = is_string( $in['st'] ?? null ) ? $in['st'] : '';
	$ks  = mytn_cele( $in['ks'] ?? 0, 0, MYTN_POD_HRACI );
	$e   = (int) ( $in['cena'] ?? -1 );
	$n   = mytn_pod_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'podiel', $x, array( 'status' => $s ) );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	$ok  = fn() => mytn_pod_stav( $uid ) + array( 'profil' => mytn_profil( $uid ), 'stanice' => mytn_pod_stanice() ) + ( function_exists( 'mytn_misie_stanic_cfg' ) ? array( 'misieStanic' => mytn_misie_stanic_cfg( $uid ) ) : array() ) + ( MYTN_POD_ZLATO === $st || ( defined( 'MYTN_PANCIER_ST' ) && MYTN_PANCIER_ST === $st ) || ( defined( 'MYTN_CADCA_ST' ) && MYTN_CADCA_ST === $st ) || ( defined( 'MYTN_CIERNA_ST' ) && MYTN_CIERNA_ST === $st ) || ( defined( 'MYTN_HANDLOVA_ST' ) && MYTN_HANDLOVA_ST === $st ) || isset( ( defined( 'MYTN_MISIE_PODIEL' ) ? MYTN_MISIE_PODIEL : MYTN_POD_MISIE )[ $st ] ) ? array( 'hlavne' => mytn_misie_cfg()['hlavne'] ) : array() );
	if ( 'stav' === $a ) {
		return mytn_pod_stav( $uid );
	}
	if ( 'misie' === $a ) { // podiel s pevnou cenou, ktorý odomkne misie
		if ( ! isset( mytn_pod_misijne()[ $st ] ) || ! $n['zap'] ) {
			return $zle( 'Tento podiel teraz nie je v ponuke.' );
		}
		if ( $e !== $n['misie'] ) {
			return $zle( 'Podiel stojí ' . $eur( $n['misie'] ) . '. Potvrď kúpu znova.' );
		}
		if ( mytn_podiel_ma( $uid, $st ) ) {
			return $zle( 'Misie už máš odomknuté.' );
		}
		if ( ! mytn_pod_misie_daj( $st, $uid, true, $e ) ) { // pred platbou, dve kúpy naraz sa nestrhnú dvakrát
			return $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
		}
		if ( ! mytn_zaplat( $uid, $e, 'stanica', 'Podiel s misiami: ' . $st ) ) {
			mytn_pod_misie_daj( $st, $uid, false );
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		mytn_pod_pridaj( $st, $uid, 1, 0 ); // 1 % stanice, kým nie je predaných 49 %
		return $ok();
	}
	if ( isset( mytn_pod_misijne()[ $st ] ) ) {
		return $zle( 'V tejto stanici sa predáva len podiel, ktorý odomkne misie. Predať sa nedá.' );
	}
	if ( ! in_array( $a, array( 'kup', 'predaj' ), true ) || $ks < 1 ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	$P = mytn_pod_priemer()[ $st ] ?? null;
	$c = $P ? mytn_pod_cena( $P, $n, $st ) : 0;
	if ( 'kup' === $a ) {
		if ( ! $n['zap'] ) {
			return $zle( 'Kupovanie podielov je teraz vypnuté. To, čo máš, ostáva a zarába ďalej.' );
		}
		if ( ! $P ) {
			return $zle( 'Táto stanica nie je v ponuke.' );
		}
		if ( mytn_bez_osobnej( $st ) ) {
			return $zle( 'Osobné vlaky v tejto stanici nestoja, preto sa ďalšie podiely nepredávajú. Čo máš, to ti ostáva.' );
		}
		if ( $e !== $c * $ks ) {
			return $zle( $ks . ' % stojí ' . $eur( $c * $ks ) . '. Potvrď kúpu znova.' );
		}
		if ( mytn_profil( $uid )['peniaze'] < $e ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$C = mytn_pod_pridaj( $st, $uid, $ks, $c );
		if ( ! $C ) {
			global $wpdb;
			$v = MYTN_POD_HRACI - (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM ' . mytn_pod_tab() . ' WHERE st = %s', $st ) ); // phpcs:ignore WordPress.DB
			return $v >= $ks ? $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 ) : $zle( $v > 0 ? "Voľných je už len $v %. Nič sme ti nestrhli." : 'Všetky podiely tejto stanice sú predané. Nič sme ti nestrhli.' );
		}
		if ( count( mytn_pod_cisla( $st, $uid ) ) > $n['hrac'] ) { // až po zápise, aby strop platil aj pri dvoch kúpach naraz
			mytn_pod_zrus( $st, $uid, $C );
			return $zle( 'Jeden hráč môže mať najviac ' . $n['hrac'] . ' % jednej stanice.' );
		}
		if ( ! mytn_zaplat( $uid, $e, 'stanica', 'Podiel ' . $ks . ' %: ' . $st ) ) {
			mytn_pod_zrus( $st, $uid, $C );
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		return $ok();
	}
	$C = mytn_pod_cisla( $st, $uid );
	if ( count( $C ) < $ks ) {
		return $zle( 'Toľko percent tejto stanice nemáš.' );
	}
	foreach ( mytn_pod_stav( $uid )['ja'] as $j ) {
		if ( $j['n'] === $st && $j['vykup'][ $ks - 1 ] !== $e ) {
			return $zle( 'Za ' . $ks . ' % dostaneš ' . $eur( $j['vykup'][ $ks - 1 ] ) . '. Potvrď predaj znova.' );
		}
	}
	$v = 0;
	foreach ( mytn_pod_zrus( $st, $uid, array_slice( $C, 0, $ks ) ) as $p ) {
		$v += mytn_pod_vykup( $p, $c, $n );
	}
	mytn_na_ucet( $uid, $v, 'stanica', 'Predaj podielu ' . $ks . ' %: ' . $st );
	return $ok();
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/podiely', array(
		array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_pod_rest' ) ),
		array( 'methods' => 'GET', 'permission_callback' => '__return_true', 'callback' => 'mytn_pod_stanice' ), // vyťaženosť a hodnotu staníc vidia všetci
	) );
} );

add_action( 'deleted_user', function ( $uid ) { // podiely aj pozemok zmazaného hráča sú znova voľné
	global $wpdb;
	$wpdb->delete( mytn_pod_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( $wpdb->prefix . 'mytn_pod_vstupy', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( mytn_poz_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );
