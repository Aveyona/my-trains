<?php
/**
 * My Planes: letecké súťaže. Prvá je najdlhší dolet z Veľkého Choča na závesnom rogale bez motora. Obdoba súťaže Košice – Bratislava vo vlakoch.
 * Každá súťaž je jeden záznam v MYPL_SUTAZE: miesto štartu, druh, stroje, kategórie podľa počasia a trvanie. Ďalšia súťaž = ďalší záznam
 * (a pri inom druhu než 'dolet' vetva v mypl_sutaz_vysledok()). Každá kategória má vlastný rebríček.
 * Pilot sa prihlási na štarte, prihláška platí na jeden zapísaný let. Výsledok meria server: pri dolete priama vzdialenosť
 * od štartu po miesto riadneho pristátia. Let zapisuje includes/planes-lety.php, ten volá mypl_sutaz_start() a mypl_sutaz_koniec().
 * Vstupné nie je, platí sa len bežné vyvezenie na štart. Súťaží sa v mesačných kolách: po skončení mesiaca dostane víťaz každej kategórie
 * zlatý pohár, druhý strieborné a tretí bronzové ocenenie. Eurá sa nevyhrávajú. Poháre vidno na karte pilota aj rušňovodiča.
 */
defined( 'ABSPATH' ) || exit;

const MYPL_SU_DB    = 1;
/**
 * id => n = názov, druh = čo sa meria ('dolet' = priama vzdialenosť od štartu v m, 'cas' = sekundy vo vzduchu, 'trat' = sekundy od odlepenia po pristátie v cieli cez otočné body v body), mensie = 1: vyhráva nižší výsledok, start = štartovisko zo src/startoviska.js,
 * lo, la, km = kde a ako blízko sa treba odlepiť, stroje = povolené stroje zo zápisu letov, kat = kategória => názov pre hráča,
 * podla = čím sa delia kategórie ('pocasie' alebo 'stroj'), pocasie = predvoľba počasia v hre => kategória (pri podla 'stroj' len zoznam povolených počasí), od a do = trvanie ako 'RRRR-MM-DD' v našom čase (prázdne = bez obmedzenia, do vrátane),
 * vmax = najvyššia priemerná rýchlosť voči zemi na celom lete (m/s), rýchlejší výsledok neplatí, najm = najmenší výsledok, ktorý sa ráta.
 */
const MYPL_SUTAZE   = array(
	'velky' => array( 'n' => 'Dolet z Veľkého Choča', 'druh' => 'dolet', 'start' => 'velky', 'lo' => 19.34338, 'la' => 49.15086, 'km' => 0.6, 'stroje' => array( 'zaves' ), 'kat' => array( 'zive' => 'Živé počasie', 'leto' => 'Leto s termikou' ), 'pocasie' => array( 'zive' => 'zive', 'termika' => 'leto' ), 'podla' => 'pocasie', 'od' => '', 'do' => '', 'vmax' => 30, 'najm' => 300 ),
	// prelet na čas cez tri letiská: štart v Liskovej, otočný bod Poprad, pristátie v Košiciach; kategórie podľa stroja zo zápisu letu, vyhráva najkratší čas
	'prelet' => array( 'n' => 'Prelet Lisková – Poprad – Košice', 'druh' => 'trat', 'mensie' => 1, 'start' => 'liskova', 'lo' => 19.3686, 'la' => 49.0855, 'km' => 3, 'stroje' => array( 'motor', 'lietadlo', 'vrtulnik' ), 'kat' => array( 'motor' => 'Motorové rogalo', 'lietadlo' => 'Lietadlo', 'vrtulnik' => 'Vrtuľník' ), 'pocasie' => array( 'zive' => 1, 'termika' => 1, 'svah' => 1, 'rano' => 1, 'vecer' => 1, 'zima' => 1, 'inverzia' => 1, 'burka' => 1 ), 'podla' => 'stroj', 'od' => '', 'do' => '', 'vmax' => 0, 'najm' => 0,
		'body' => array( array( 'n' => 'Poprad', 'lo' => 20.2411, 'la' => 49.0736, 'km' => 3 ), array( 'n' => 'Košice', 'lo' => 21.2411, 'la' => 48.6631, 'km' => 3 ) ) ), // posledný bod je cieľ, tam treba riadne pristáť
	// najdlhší čas vo vzduchu z Predného Choča: kategórie podľa stroja (padák sa na serveri zapisuje ako 'zaves', rozlíši ho vybraný stroj v hangári), lieta sa v oboch počasiach
	'choc'  => array( 'n' => 'Čas vo vzduchu z Predného Choča', 'druh' => 'cas', 'start' => 'choc', 'lo' => 19.32953, 'la' => 49.11789, 'km' => 0.6, 'stroje' => array( 'zaves' ), 'kat' => array( 'rogalo' => 'Závesné rogalo', 'padak' => 'Padákový klzák' ), 'pocasie' => array( 'zive' => 1, 'termika' => 1 ), 'podla' => 'stroj', 'od' => '', 'do' => '', 'vmax' => 0, 'najm' => 60 ),
);
const MYPL_SU_PLATI = 7200;  // prihláška čaká na let najviac dve hodiny (s)
const MYPL_SU_CENY  = array( 1 => 'Zlatý pohár', 2 => 'Strieborné ocenenie', 3 => 'Bronzové ocenenie' ); // miesto v kole => čo zaň pilot dostane
const MYPL_SU_MES   = array( 1 => 'január', 'február', 'marec', 'apríl', 'máj', 'jún', 'júl', 'august', 'september', 'október', 'november', 'december' );

/** Kolo (mesiac) ako 'RRRR-MM': terajšie, alebo posunuté o n mesiacov. */
function mypl_sutaz_kolo( $n = 0 ) {
	return ( new DateTimeImmutable( 'first day of this month 00:00', new DateTimeZone( 'Europe/Bratislava' ) ) )->modify( ( $n >= 0 ? '+' : '' ) . (int) $n . ' month' )->format( 'Y-m' );
}

/** Začiatok a koniec kola v ms. */
function mypl_sutaz_kolo_cas( $kolo ) {
	$d = new DateTimeImmutable( $kolo . '-01 00:00', new DateTimeZone( 'Europe/Bratislava' ) );
	return array( $d->getTimestamp() * 1000, $d->modify( '+1 month' )->getTimestamp() * 1000 );
}

/** Kolo slovom: január 2027. */
function mypl_sutaz_kolo_n( $kolo ) {
	return MYPL_SU_MES[ (int) substr( $kolo, 5, 2 ) ] . ' ' . substr( $kolo, 0, 4 );
}

/** Beží súťaž q práve teraz? */
function mypl_sutaz_bezi( $q ) {
	$d = wp_date( 'Y-m-d', null, new DateTimeZone( 'Europe/Bratislava' ) );
	return ( '' === $q['od'] || $d >= $q['od'] ) && ( '' === $q['do'] || $d <= $q['do'] );
}

function mypl_sutaz_tab() {
	return $GLOBALS['wpdb']->prefix . 'mypl_sutaz';
}

function mypl_sutaz_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mypl_sutaz (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  sut varchar(16) NOT NULL,
  kat varchar(8) NOT NULL,
  cas bigint(20) unsigned NOT NULL,
  m int(10) unsigned NOT NULL,
  s int(10) unsigned NOT NULL,
  lo decimal(8,5) NOT NULL DEFAULT 0,
  la decimal(8,5) NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  KEY hrac (user_id),
  KEY sut (sut,kat,m)
) {$wpdb->get_charset_collate()};" );
}

/** Tabuľka vznikne pri prvom načítaní webu po vydaní, rovnako ako tabuľka letov. */
function mypl_sutaz_priprav() {
	global $wpdb;
	if ( MYPL_SU_DB === (int) get_option( 'mypl_sutaz_db' ) ) {
		return true;
	}
	if ( get_transient( 'mypl_sutaz_skusa' ) ) {
		return false;
	}
	set_transient( 'mypl_sutaz_skusa', 1, 60 );
	mypl_sutaz_install();
	if ( $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $wpdb->esc_like( mypl_sutaz_tab() ) ) ) !== mypl_sutaz_tab() ) { // phpcs:ignore WordPress.DB
		return false;
	}
	update_option( 'mypl_sutaz_db', MYPL_SU_DB, true );
	return true;
}
add_action( 'init', 'mypl_sutaz_priprav' );

/** Zrušenie účtu zmaže aj súťažné lety. Prihláška je v údajoch hráča, tú zmaže WordPress. */
function mypl_sutaz_zmaz( $uid ) {
	global $wpdb;
	if ( (int) $uid > 0 && MYPL_SU_DB === (int) get_option( 'mypl_sutaz_db' ) ) {
		$wpdb->delete( mypl_sutaz_tab(), array( 'user_id' => (int) $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		delete_transient( 'mypl_sutaz_reb' );
	}
}
add_action( 'deleted_user', 'mypl_sutaz_zmaz' );

function mypl_sutaz_vzd( $a, $b ) {
	return hypot( ( $a[0] - $b[0] ) * cos( deg2rad( ( $a[1] + $b[1] ) / 2 ) ) * 111320, ( $a[1] - $b[1] ) * 111250 );
}

/** Platná prihláška hráča ako 'súťaž:kategória', alebo '' keď žiadnu nemá, vypršala alebo súťaž nebeží. */
function mypl_sutaz_prihlaska( $uid ) {
	$p = json_decode( (string) get_user_meta( $uid, 'mypl_sutaz', true ), true );
	$q = is_array( $p ) ? ( MYPL_SUTAZE[ $p['sut'] ?? '' ] ?? null ) : null;
	return $q && isset( $q['kat'][ $p['kat'] ?? '' ] ) && (int) ( $p['k'] ?? 0 ) >= time() - MYPL_SU_PLATI && mypl_sutaz_bezi( $q ) ? $p['sut'] . ':' . $p['kat'] : '';
}

/** Kategória podľa stroja, ktorý má pilot vybraný v hangári: 'padak' alebo 'rogalo'. */
function mypl_sutaz_stroj( $uid ) {
	if ( ! function_exists( 'mypl_hangar_data' ) || ! defined( 'MYPL_HG_ROGALA' ) ) {
		return 'rogalo';
	}
	$D = mypl_hangar_data( $uid );
	return 'padak' === ( MYPL_HG_ROGALA[ $D['r'][ $D['vyb'] ]['id'] ?? '' ][2] ?? '' ) ? 'padak' : 'rogalo';
}

/**
 * Vzlet: let sa označí ako súťažný, keď má pilot prihlášku, letí na povolenom stroji, odlepil sa na štarte súťaže
 * a hra hlási to isté počasie, do akého sa prihlásil. d = rozbehnutý let, in = správa hry. Vráti d.
 */
function mypl_sutaz_start( $uid, $d, $in ) {
	$reg = mypl_sutaz_prihlaska( $uid );
	$q   = '' !== $reg ? MYPL_SUTAZE[ strstr( $reg, ':', true ) ] : null;
	if ( $q && in_array( $d['stroj'], $q['stroje'], true ) && ( 'stroj' !== $q['podla'] || substr( strstr( $reg, ':' ), 1 ) === ( 'trat' === $q['druh'] ? $d['stroj'] : mypl_sutaz_stroj( $uid ) ) ) && ( $in['sut'] ?? '' ) === $reg && mypl_sutaz_vzd( array( (float) $d['lo'], (float) $d['la'] ), array( $q['lo'], $q['la'] ) ) <= $q['km'] * 1000 ) {
		$d['sut'] = $reg;
	}
	return $d;
}

/** Dĺžka trate súťaže v metroch: štart, otočné body, cieľ. */
function mypl_sutaz_trat_m( $q ) {
	$m = 0;
	$a = array( $q['lo'], $q['la'] );
	foreach ( $q['body'] as $b ) {
		$m += mypl_sutaz_vzd( $a, array( $b['lo'], $b['la'] ) );
		$a  = array( $b['lo'], $b['la'] );
	}
	return $m;
}

/**
 * Otočný bod: hra ho ohlási, keď je pilot v jeho okruhu. Server overí, že let je súťažný, bod je na rade, pilot je naozaj pri ňom
 * a že sa tam od vzletu dalo doletieť. Zapíše sa do rozbehnutého letu. Vráti počet zaletených bodov alebo WP_Error.
 */
function mypl_sutaz_bod( $uid, $in ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mypl_let', true ), true );
	$q = is_array( $d ) && is_string( $d['sut'] ?? null ) ? ( MYPL_SUTAZE[ strstr( $d['sut'], ':', true ) ] ?? null ) : null;
	$zle = fn( $t ) => new WP_Error( 'sutaz', $t, array( 'status' => 409 ) );
	if ( ! $q || empty( $q['body'] ) ) {
		return $zle( 'Tento let nie je súťažný.' );
	}
	$i = count( $d['body'] ?? array() );
	if ( $i >= count( $q['body'] ) - 1 ) {
		return array( 'bodov' => $i ); // všetky otočné body sú zaletené, ostáva cieľ
	}
	$b = $q['body'][ $i ];
	$p = array( is_numeric( $in['lo'] ?? null ) ? (float) $in['lo'] : 0.0, is_numeric( $in['la'] ?? null ) ? (float) $in['la'] : 0.0 );
	$m = 0;
	$a = array( $q['lo'], $q['la'] );
	foreach ( array_slice( $q['body'], 0, $i + 1 ) as $x ) {
		$m += mypl_sutaz_vzd( $a, array( $x['lo'], $x['la'] ) );
		$a  = array( $x['lo'], $x['la'] );
	}
	if ( mypl_sutaz_vzd( $p, array( $b['lo'], $b['la'] ) ) > $b['km'] * 1000 || microtime( true ) - (int) $d['k'] / 1000 < ( $m - 2 * $b['km'] * 1000 ) / ( MYPL_LT_STROJE[ $d['stroj'] ][0] ?? 150 ) ) {
		return $zle( 'Otočný bod sa nepodarilo potvrdiť.' );
	}
	$d['body'][] = (int) round( microtime( true ) * 1000 );
	update_user_meta( $uid, 'mypl_let', wp_json_encode( $d ) );
	return array( 'bodov' => $i + 1 );
}

/** Výsledok súťažného letu podľa druhu súťaže. p = miesto konca, s = sekundy. Vráti array( výsledok, prečo neplatí alebo '' ). */
function mypl_sutaz_vysledok( $q, $p, $s, $d = array() ) {
	if ( 'trat' === $q['druh'] ) { // čas meria server od ohláseného vzletu; otočné body hra hlási priebežne (akcia bod) a server ich overuje
		$B   = $q['body'];
		$c   = end( $B );
		$t   = (int) round( microtime( true ) - (int) $d['k'] / 1000 );
		$min = mypl_sutaz_trat_m( $q ) / ( MYPL_LT_STROJE[ $d['stroj'] ][0] ?? 150 );
		return array( $t, count( $d['body'] ?? array() ) < count( $B ) - 1 ? 'Nepreletel si všetky otočné body.' : ( mypl_sutaz_vzd( $p, array( $c['lo'], $c['la'] ) ) > $c['km'] * 1000 ? 'Nepristál si na cieľovom letisku.' : ( $t < $min ? 'Čas nesedí s dĺžkou trate.' : '' ) ) );
	}
	if ( 'cas' === $q['druh'] ) {
		return array( (int) $s, $s < $q['najm'] ? 'Let bol príliš krátky.' : '' );
	}
	$m = (int) round( mypl_sutaz_vzd( $p, array( $q['lo'], $q['la'] ) ) ); // druh 'dolet'
	return array( $m, $m > $s * $q['vmax'] + 300 ? 'Dolet nesedí s časom letu.' : ( $m < $q['najm'] ? 'Pristál si príliš blízko štartu.' : '' ) );
}

/**
 * Koniec zapísaného letu. d = rozbehnutý let, p = miesto konca [dĺžka, šírka], s = sekundy vo vzduchu podľa servera, pristal, in = správa hry.
 * Vráti array() pri nesúťažnom lete, inak array( 'sutaz' => … ) do odpovede hre. Prihláška sa letom minie, aj keď výsledok neplatí.
 */
function mypl_sutaz_koniec( $uid, $d, $p, $s, $pristal, $in ) {
	global $wpdb;
	$reg = is_string( $d['sut'] ?? null ) ? $d['sut'] : '';
	list( $id, $kat ) = explode( ':', $reg . ':' );
	$q = MYPL_SUTAZE[ $id ] ?? null;
	if ( ! $q || ! isset( $q['kat'][ $kat ] ) || ! mypl_sutaz_priprav() ) {
		return array();
	}
	delete_user_meta( $uid, 'mypl_sutaz' );
	list( $m, $zle ) = mypl_sutaz_vysledok( $q, $p, $s, $d );
	if ( ! $pristal || ! empty( $in['naraz'] ) ) {
		$zle = 'Let sa neskončil riadnym pristátím.';
	} elseif ( ( $in['sut'] ?? '' ) !== $reg ) {
		$zle = 'stroj' === $q['podla'] ? 'Počas letu sa zmenilo počasie alebo stroj.' : 'Počas letu sa zmenilo zvolené počasie.';
	}
	$bol = mypl_sutaz_naj( $uid, $id, $kat );
	if ( '' === $zle ) {
		if ( ! $wpdb->insert( mypl_sutaz_tab(), array( 'user_id' => $uid, 'sut' => $id, 'kat' => $kat, 'cas' => (int) round( microtime( true ) * 1000 ), 'm' => $m, 's' => (int) $s, 'lo' => round( $p[0], 5 ), 'la' => round( $p[1], 5 ) ), array( '%d', '%s', '%s', '%d', '%d', '%d', '%f', '%f' ) ) ) { // phpcs:ignore WordPress.DB
			$zle = 'Výsledok sa nepodarilo uložiť.';
		}
		delete_transient( 'mypl_sutaz_reb' );
	}
	$o = mypl_sutaz_stav( $uid );
	return array( 'sutaz' => array( 'id' => $id, 'kat' => $kat, 'm' => $m, 'plati' => '' === $zle ? 1 : 0, 'dovod' => $zle, 'rekord' => '' === $zle && ( ! $bol || ( empty( $q['mensie'] ) ? $m > $bol : $m < $bol ) ) ? 1 : 0 ) + $o );
}

/** Najlepší platný výsledok hráča v kategórii (0 = žiadny). */
function mypl_sutaz_naj( $uid, $id, $kat ) {
	global $wpdb;
	return (int) $wpdb->get_var( $wpdb->prepare( 'SELECT ' . ( empty( MYPL_SUTAZE[ $id ]['mensie'] ) ? 'MAX' : 'MIN' ) . '(m) FROM ' . mypl_sutaz_tab() . ' WHERE user_id = %d AND sut = %s AND kat = %s', $uid, $id, $kat ) ); // phpcs:ignore WordPress.DB
}

/** Rebríčky terajšieho kola: súťaž => kategória => piloti. Každému sa ráta jeho najlepší výsledok v kole. Najviac 10 pilotov a k nim vždy ten, kto sa pozerá. Skúšobné účty v nich nie sú. */
function mypl_sutaz_rebricek( $uid ) {
	global $wpdb;
	$o = get_transient( 'mypl_sutaz_reb' );
	if ( ! is_array( $o ) ) {
		$bez = function_exists( 'mytn_bez_testerov' ) ? mytn_bez_testerov() : '';
		$o   = array();
		list( $od, $do ) = mypl_sutaz_kolo_cas( mypl_sutaz_kolo() );
		foreach ( MYPL_SUTAZE as $id => $q ) {
			foreach ( array_keys( $q['kat'] ) as $k ) {
				$o[ $id ][ $k ] = array_map( fn( $r ) => array( (int) $r->user_id, (int) $r->m, (int) $r->n ), (array) $wpdb->get_results( $wpdb->prepare( 'SELECT user_id, ' . ( empty( $q['mensie'] ) ? 'MAX' : 'MIN' ) . '(m) m, COUNT(*) n FROM ' . mypl_sutaz_tab() . " WHERE sut = %s AND kat = %s AND cas >= %d AND cas < %d$bez GROUP BY user_id ORDER BY m " . ( empty( $q['mensie'] ) ? 'DESC' : 'ASC' ) . ', user_id LIMIT 500', $id, $k, $od, $do ) ) ); // phpcs:ignore WordPress.DB
			}
		}
		set_transient( 'mypl_sutaz_reb', $o, 60 );
	}
	$v = array();
	foreach ( $o as $id => $K ) {
		foreach ( $K as $k => $L ) {
			$v[ $id ][ $k ] = array();
			foreach ( $L as $i => $r ) {
				if ( $i < 10 || $r[0] === (int) $uid ) {
					$v[ $id ][ $k ][] = array( 'por' => $i + 1, 'meno' => mytn_meno( $r[0] ), 'ja' => $r[0] === (int) $uid, 'm' => $r[1], 'n' => $r[2] );
				}
			}
		}
	}
	return $v;
}

/** Zoznam súťaží pre hru: názov, štartovisko, kategórie, z ktorého počasia je ktorá a či práve beží. */
function mypl_sutaz_zoznam() {
	return array_map( fn( $q ) => array( 'n' => $q['n'], 'druh' => $q['druh'], 'start' => $q['start'], 'kat' => $q['kat'], 'pocasie' => $q['pocasie'], 'podla' => $q['podla'], 'body' => array_map( fn( $b ) => array( 'n' => $b['n'], 'lo' => $b['lo'], 'la' => $b['la'], 'km' => $b['km'] ), $q['body'] ?? array() ), 'od' => $q['od'], 'do' => $q['do'], 'bezi' => mypl_sutaz_bezi( $q ) ? 1 : 0 ), MYPL_SUTAZE );
}

/**
 * Uzavrie skončené kolá: traja najlepší v každej kategórii dostanú zlatý pohár, strieborné a bronzové ocenenie. Beží pri načítaní webu,
 * každé kolo sa uzavrie práve raz (zámok vo voľbe). Ocenenia hráča sú v jeho údaji mypl_pohare, poslední víťazi vo voľbe mypl_sutaz_vitazi.
 */
function mypl_sutaz_uzavri() {
	global $wpdb;
	$kolo = mypl_sutaz_kolo( -1 );
	if ( get_option( 'mypl_sutaz_uzavrete' ) === $kolo || MYPL_SU_DB !== (int) get_option( 'mypl_sutaz_db' ) || ! add_option( 'mypl_sutaz_zamok_' . $kolo, 1, '', false ) ) {
		return;
	}
	list( $od, $do ) = mypl_sutaz_kolo_cas( $kolo );
	$bez = function_exists( 'mytn_bez_testerov' ) ? mytn_bez_testerov() : '';
	$V   = (array) get_option( 'mypl_sutaz_vitazi', array() );
	foreach ( MYPL_SUTAZE as $id => $q ) {
		foreach ( array_keys( $q['kat'] ) as $k ) {
			$L = (array) $wpdb->get_results( $wpdb->prepare( 'SELECT user_id, ' . ( empty( $q['mensie'] ) ? 'MAX' : 'MIN' ) . '(m) m FROM ' . mypl_sutaz_tab() . " WHERE sut = %s AND kat = %s AND cas >= %d AND cas < %d$bez GROUP BY user_id ORDER BY m " . ( empty( $q['mensie'] ) ? 'DESC' : 'ASC' ) . ', user_id LIMIT 3', $id, $k, $od, $do ) ); // phpcs:ignore WordPress.DB
			foreach ( $L as $i => $r ) {
				$c   = array( 'sut' => $id, 'kat' => $k, 'kolo' => $kolo, 'miesto' => $i + 1, 'm' => (int) $r->m );
				$P   = json_decode( (string) get_user_meta( (int) $r->user_id, 'mypl_pohare', true ), true );
				$P   = is_array( $P ) ? $P : array();
				$P[] = $c;
				update_user_meta( (int) $r->user_id, 'mypl_pohare', wp_json_encode( $P ) );
				if ( 0 === $i ) {
					$V[] = $c + array( 'uid' => (int) $r->user_id );
				}
			}
		}
	}
	update_option( 'mypl_sutaz_vitazi', array_slice( $V, -40 ), false );
	update_option( 'mypl_sutaz_uzavrete', $kolo, true );
}
add_action( 'init', 'mypl_sutaz_uzavri', 20 );

/** Poháre a ocenenia hráča pre hru, najnovšie prvé: { sut, kat, kolo, miesto, m, n = celý názov, co = Zlatý pohár }. */
function mypl_sutaz_pohare( $uid ) {
	$P = json_decode( (string) get_user_meta( $uid, 'mypl_pohare', true ), true );
	$o = array();
	foreach ( is_array( $P ) ? array_reverse( $P ) : array() as $c ) {
		$q = MYPL_SUTAZE[ $c['sut'] ?? '' ] ?? null;
		if ( $q && isset( $q['kat'][ $c['kat'] ?? '' ], MYPL_SU_CENY[ $c['miesto'] ?? 0 ] ) && preg_match( '/^\d{4}-\d{2}$/', (string) ( $c['kolo'] ?? '' ) ) ) {
			$co  = MYPL_SU_CENY[ $c['miesto'] ];
			$o[] = array( 'sut' => $c['sut'], 'kat' => $c['kat'], 'kolo' => $c['kolo'], 'miesto' => (int) $c['miesto'], 'm' => (int) $c['m'], 'co' => $co, 'n' => $co . ': ' . $q['n'] . ', ' . $q['kat'][ $c['kat'] ] . ', ' . mypl_sutaz_kolo_n( $c['kolo'] ) );
		}
	}
	return $o;
}

/** Poháre vidno aj na karte rušňovodiča medzi odznakmi (profil hráča, pole odzn). */
function mypl_sutaz_odznaky( $n, $uid ) {
	$n = is_array( $n ) ? $n : array();
	foreach ( mypl_sutaz_pohare( (int) $uid ) as $c ) {
		$n['odzn'][ 'pohar-' . $c['sut'] . '-' . $c['kat'] . '-' . $c['kolo'] ] = $c['n'];
	}
	return $n;
}
add_filter( 'mytn_profil_navyse', 'mypl_sutaz_odznaky', 20, 2 );

/** Víťazi naposledy uzavretého kola: [ { sut, kat, meno, m } ]. */
function mypl_sutaz_vitazi() {
	$k = (string) get_option( 'mypl_sutaz_uzavrete' );
	$o = array();
	foreach ( (array) get_option( 'mypl_sutaz_vitazi', array() ) as $c ) {
		if ( is_array( $c ) && ( $c['kolo'] ?? '' ) === $k && isset( MYPL_SUTAZE[ $c['sut'] ] ) ) {
			$o[] = array( 'sut' => $c['sut'], 'kat' => $c['kat'], 'meno' => mytn_meno( (int) $c['uid'] ), 'm' => (int) $c['m'] );
		}
	}
	return $o;
}

/** Čo hra o súťaži ukazuje: prihláška hráča, rebríčky terajšieho kola, kolo, poháre hráča a víťazi minulého kola. */
function mypl_sutaz_stav( $uid ) {
	$k = mypl_sutaz_kolo();
	$p = (string) get_option( 'mypl_sutaz_uzavrete' );
	return array( 'reg' => mypl_sutaz_prihlaska( $uid ), 'reb' => mypl_sutaz_rebricek( $uid ), 'kolo' => array( 'id' => $k, 'n' => mypl_sutaz_kolo_n( $k ), 'do' => gmdate( 'j. n.', (int) ( mypl_sutaz_kolo_cas( $k )[1] / 1000 ) - 86400 + 7200 ), 'min' => preg_match( '/^\d{4}-\d{2}$/', $p ) ? mypl_sutaz_kolo_n( $p ) : '' ), 'pohare' => mypl_sutaz_pohare( $uid ), 'vitazi' => mypl_sutaz_vitazi() );
}

/** Doplní súťaž do údajov hráča pre hru. */
function mypl_sutaz_cfg( $hrac ) {
	$uid = get_current_user_id();
	return is_array( $hrac ) && $uid && ! isset( $hrac['sutaz'] ) && mypl_sutaz_priprav() ? $hrac + array( 'sutaz' => mypl_sutaz_stav( $uid ) + array( 'url' => wp_make_link_relative( rest_url( 'my-planes/v1/sutaz' ) ), 'zoznam' => mypl_sutaz_zoznam() ) ) : $hrac;
}

/** akcia prihlas: { sut, kat }, odhlas, stav, bod: { lo, la } = otočný bod súťaže na trati. Okrem bod vždy vráti { reg, reb }. Či pilot naozaj stojí na štarte, sa overí pri vzlete. */
function mypl_sutaz_rest( WP_REST_Request $q ) {
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	if ( 'prihlas' === $a ) {
		$kat = is_string( $in['kat'] ?? null ) ? $in['kat'] : '';
		$s   = is_string( $in['sut'] ?? null ) ? ( MYPL_SUTAZE[ $in['sut'] ] ?? null ) : null;
		if ( ! $s || ! isset( $s['kat'][ $kat ] ) ) {
			return new WP_Error( 'sutaz', 'Do tejto súťaže sa v tomto počasí prihlásiť nedá.', array( 'status' => 400 ) );
		}
		if ( 'stroj' === $s['podla'] && 'trat' !== $s['druh'] && mypl_sutaz_stroj( $uid ) !== $kat ) {
			return new WP_Error( 'sutaz', 'Do tejto kategórie sa prihlasuje s iným strojom. Vyber si ho v hangári.', array( 'status' => 409 ) );
		}
		if ( ! mypl_sutaz_bezi( $s ) ) {
			return new WP_Error( 'sutaz', 'Táto súťaž teraz nebeží.', array( 'status' => 409 ) );
		}
		update_user_meta( $uid, 'mypl_sutaz', wp_json_encode( array( 'sut' => $in['sut'], 'kat' => $kat, 'k' => time() ) ) );
	} elseif ( 'bod' === $a ) {
		return mypl_sutaz_bod( $uid, $in );
	} elseif ( 'odhlas' === $a ) {
		delete_user_meta( $uid, 'mypl_sutaz' );
	} elseif ( 'stav' !== $a ) {
		return new WP_Error( 'sutaz', 'Neznáma akcia.', array( 'status' => 400 ) );
	}
	return mypl_sutaz_stav( $uid );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-planes/v1', '/sutaz', array(
		'methods'             => 'POST',
		'permission_callback' => fn() => is_user_logged_in() && function_exists( 'mytn_planes_smie' ) && mytn_planes_smie(),
		'callback'            => fn( $q ) => function_exists( 'mytn_rest_po_jednom' ) && mypl_sutaz_priprav() ? mytn_rest_po_jednom( $q, 'mypl_sutaz_rest' ) : new WP_Error( 'sutaz', 'Súťaž sa ešte pripravuje.', array( 'status' => 503 ) ),
	) );
} );
