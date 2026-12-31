<?php
/**
 * My Trains: vyšetrovňa rušňovodičov v Pezinku. Podnik má vždy len jedného majiteľa, kľúčom tabuľky je preto samotná budova.
 * Zarába pevnú sumu denne a poplatky za vyšetrenia. Kto 60 dní nehrá, tomu sa budova predá za výkupnú cenu.
 * Vyšetrenie: 1. psychotest (includes/psychotesty.php), 2. tri kontrolné otázky, ktoré vyberie majiteľ, 3. povolenie majiteľa. Povinné je len po pozastavení preukazu za 12 trestných bodov
 * a kým nie je povolené, hráč nevedie vlak online. Majiteľ má na rozhodnutie 6 hodín, potom rozhodne test sám; tak isto, keď budova majiteľa nemá alebo je vyšetrovaný on.
 * Stavy: pozv (pozvánka), nie (odmietnutá pozvánka), test, vyber (majiteľ vyberá otázky), otazky (hráč odpovedá), rozhod (majiteľ rozhoduje), opak (opakovaný test, rozhoduje len on), hotovo.
 * Hra sa na zdravie nepýta. Výsledok vidí len hráč, majiteľ budovy a správca a po 30 dňoch sa zmaže.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PSYCH       = array(
	'pezinok' => array( 'n' => 'Vyšetrovňa rušňovodičov Pezinok', 'st' => 'Pezinok', 'lo' => 17.2530, 'la' => 48.3163 ),
);
const MYTN_PSYCH_CISLA = array(
	'cena'  => array( 'Cena (€)', 1, 100000000, 3000000 ),
	'vykup' => array( 'Pri predaji sa vráti (%)', 0, 100, 80 ),
	'den'   => array( 'Zárobok za deň (€)', 0, 1000000, 10000 ),
	'dni'   => array( 'Po koľkých dňoch bez hrania sa budova predá sama', 7, 3650, 60 ),
	'epov'  => array( 'Poplatok za povinné vyšetrenie (€)', 0, 100000, 1000 ),
	'edob'  => array( 'Poplatok za dobrovoľné vyšetrenie (€)', 0, 100000, 300 ),
	'hod'   => array( 'Koľko hodín má majiteľ na rozhodnutie', 1, 72, 6 ),
);
const MYTN_PSYCH_OPAK  = 3600000; // ms, o koľko sa vyšetrenie po odmietnutí opakuje
const MYTN_PSYCH_DRZI  = 2592000000; // ms, po 30 dňoch sa výsledok zmaže
const MYTN_PSYCH_POZV  = 604800000; // ms, pozvánka platí týždeň a skôr sa tomu istému hráčovi neposiela
const MYTN_PSYCH_POZVI = 20; // toľko pozvánok môže čakať naraz
const MYTN_PSYCH_VYPL  = 7; // za koľko posledných dní sa výplata dá dobehnúť

/** Kontrolné otázky, z ktorých majiteľ vyberá: číslo => array( otázka, správna odpoveď, zlá, zlá ). Číslo je uložené vo vyšetrení, preto sa nemení. */
const MYTN_PSYCH_OT = array(
	1  => array( 'Návestidlo ukazuje Stoj a ty meškáš 10 minút. Čo spravíš?', 'Zastavím a počkám, kým návestidlo dovolí jazdu.', 'Prejdem pomaly, meškanie je dôležitejšie.', 'Zahúkam a idem ďalej.' ),
	2  => array( 'Na trati stojí krava a tvári sa, že má prednosť. Čo spravíš?', 'Húkam, brzdím a ohlásim ju výpravcovi.', 'Pridám, určite uhne.', 'Vystúpim a ukážem jej grafikon.' ),
	3  => array( 'Návestidlo ukazuje Výstrahu. Čo to pre teba znamená?', 'Začnem brzdiť, pri ďalšom môže byť Stoj.', 'Pridám, kým je ešte voľno.', 'Nič, týka sa len nákladných vlakov.' ),
	4  => array( 'Rozsvietila sa kontrolka bdelosti. Čo spravíš?', 'Hneď ju potvrdím.', 'Počkám, či zhasne sama.', 'Prelepím ju, ruší ma.' ),
	5  => array( 'Na trati platí 40 km/h a cestujúci sa ponáhľajú domov. Ako rýchlo pôjdeš?', 'Najviac 40 km/h.', '60 km/h, tých pár minút sa zíde.', 'Podľa toho, kto sa ponáhľa najviac.' ),
	6  => array( 'Na priecestí pred tebou stojí auto. Čo spravíš ako prvé?', 'Použijem rýchlobrzdu a húkam.', 'Počkám, či odíde.', 'Bliknem naň svetlami a držím rýchlosť.' ),
	7  => array( 'Výpravca niečo hovorí vysielačkou a ty si mu nerozumel. Čo spravíš?', 'Požiadam ho, aby to zopakoval.', 'Domyslím si to.', 'Poviem „rozumiem“ a idem ďalej.' ),
	8  => array( 'V kabíne cítiš dym. Čo spravíš?', 'Zastavím, ohlásim to a pohľadám príčinu.', 'Otvorím okno a idem ďalej.', 'Dojedem do cieľa, tam sa to vyrieši.' ),
	9  => array( 'Vlak do niečoho narazil, ale ide ďalej. Čo spravíš?', 'Zastavím a ohlásim to.', 'Idem ďalej, veď nič nesvieti.', 'Nahlásim to až po zmene.' ),
	10 => array( 'V poslednom vozni sú otvorené dvere a je čas odchodu. Čo spravíš?', 'Neodídem, kým nie sú zavreté.', 'Odídem, zavrú sa rozjazdom.', 'Zahúkam a odídem.' ),
	11 => array( 'Počas jazdy ti volá kamarát. Čo spravíš?', 'Nezdvihnem, ozvem sa mu po jazde.', 'Porozprávam sa s ním, trať je rovná.', 'Pošlem mu fotku z kabíny.' ),
	12 => array( 'Prší a na koľajniciach je mokré lístie. Ako budeš brzdiť?', 'Skôr a jemnejšie ako za sucha.', 'Tak isto ako vždy.', 'Neskôr, lístie vlak pribrzdí.' ),
	13 => array( 'Cestujúci ťa prosí, aby si mu zastavil pred domom. Čo spravíš?', 'Zastavím až v najbližšej stanici podľa grafikonu.', 'Zastavím, je to po ceste.', 'Len spomalím, nech vyskočí.' ),
	14 => array( 'Pred jazdou sa ti zatvárajú oči. Čo spravíš?', 'Ohlásim to a nechám sa vystriedať.', 'Pustím si hlasnejšie rádio a idem.', 'Zdriemnem si na rovnom úseku.' ),
);

function mytn_psych_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_psychiatria';
}

function mytn_psych_vys_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_vysetrenia';
}

/** bol = kedy majiteľ naposledy hral (sekundy). Vo vyšetrení je od = test musí byť novší, lehota = dokedy rozhoduje majiteľ, vys = 1 spôsobilý, data = { ok, b, t test, q čísla otázok, p poradie odpovedí, o odpovede, d dobré, kto rozhodol }. */
function mytn_psych_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$c = $wpdb->get_charset_collate();
	dbDelta( 'CREATE TABLE ' . mytn_psych_tab() . " (
  budova varchar(20) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  zar bigint(20) NOT NULL DEFAULT 0,
  dni int(11) NOT NULL DEFAULT 0,
  bol bigint(20) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (budova),
  KEY hrac (user_id)
) $c;" );
	dbDelta( 'CREATE TABLE ' . mytn_psych_vys_tab() . " (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  pov tinyint(3) unsigned NOT NULL DEFAULT 0,
  stav varchar(8) NOT NULL,
  cas bigint(20) unsigned NOT NULL,
  od bigint(20) unsigned NOT NULL DEFAULT 0,
  lehota bigint(20) unsigned NOT NULL DEFAULT 0,
  koniec bigint(20) unsigned NOT NULL DEFAULT 0,
  vys tinyint(3) unsigned NOT NULL DEFAULT 0,
  data text NOT NULL,
  PRIMARY KEY  (id),
  KEY hrac (user_id,stav),
  KEY stav (stav,koniec)
) $c;" );
}

/** zap = budova sa dá kúpiť, pov = po 12 trestných bodoch treba vyšetrenie. */
function mytn_psych_nast() {
	$o = get_option( 'mytn_psych_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ), 'pov' => (int) ( $o['pov'] ?? 1 ) );
	foreach ( MYTN_PSYCH_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

// ---------------------------------------------------------------- majiteľ

/** Kúpená budova: budova, user_id, plat, cas (sekundy), zar, dni (vyplatené dni), bol. Najviac jeden riadok na budovu. */
function mytn_psych_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_psych_tab() . ' ORDER BY cas' ); // phpcs:ignore WordPress.DB
}

function mytn_psych_riadok( $id = 'pezinok' ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_psych_tab() . ' WHERE budova = %s', $id ) ); // phpcs:ignore WordPress.DB
}

/** Číslo majiteľa alebo 0. */
function mytn_psych_majitel() {
	return (int) ( mytn_psych_riadok()->user_id ?? 0 );
}

function mytn_psych_vykup( $r, $n ) {
	return (int) floor( $r->plat * $n['vykup'] / 100 );
}

function mytn_psych_zmaz( $r ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_psych_tab() . ' WHERE budova = %s AND user_id = %d', $r->budova, $r->user_id ) ); // phpcs:ignore WordPress.DB
}

/** Pripíše majiteľovi zárobok, za ten istý kľúč len raz. */
function mytn_psych_zarobok( $uid, $eur, $popis, $raz, $den = 0 ) {
	global $wpdb;
	if ( mytn_na_ucet( $uid, $eur, 'psych', $popis, $raz ) ) {
		$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_psych_tab() . ' SET zar = zar + %d, dni = dni + %d WHERE user_id = %d', $eur, $den, $uid ) ); // phpcs:ignore WordPress.DB
	}
}

/** Vyplatí skončené dni. Deň patrí tomu, kto budovu vlastnil na jeho konci, preto má kľúč len dátum. */
function mytn_psych_vyplat() {
	$n = mytn_psych_nast();
	foreach ( mytn_psych_prehlad() as $r ) {
		for ( $i = MYTN_PSYCH_VYPL; $i >= 1; $i-- ) {
			if ( (int) $r->cas * 1000 < mytn_polnoc( $i - 1 ) ) {
				$den = mytn_ms_datum( mytn_polnoc( $i ) );
				mytn_psych_zarobok( (int) $r->user_id, $n['den'], 'Vyšetrovňa Pezinok, ' . mytn_ms_datum( mytn_polnoc( $i ), 'j. n.' ), 'psych-den-' . $r->budova . '-' . $den, 1 );
			}
		}
	}
}

/** Majiteľ, ktorý dlho nehral, o budovu príde a na účet dostane výkupnú cenu. */
function mytn_psych_opustena( $now = 0 ) {
	$now = $now ? $now : time();
	$n   = mytn_psych_nast();
	foreach ( mytn_psych_prehlad() as $r ) {
		if ( max( (int) $r->bol, (int) $r->cas ) < $now - $n['dni'] * DAY_IN_SECONDS && mytn_psych_zmaz( $r ) ) {
			$e = mytn_psych_vykup( $r, $n );
			mytn_na_ucet( (int) $r->user_id, $e, 'psych', 'Predaj po ' . $n['dni'] . ' dňoch bez hrania: ' . ( MYTN_PSYCH[ $r->budova ]['n'] ?? $r->budova ) );
			mytn_rv_zapis( (int) $r->user_id, 0, 'majetok', 'Vyšetrovňa v Pezinku sa predala, lebo si ' . $n['dni'] . ' dní nehral. Na účet prišlo ' . mytn_rv_eur( $e ) . '.' );
		}
	}
}

/** Majiteľ práve hrá: stačí zapísať raz za hodinu. */
function mytn_psych_bol( $uid ) {
	global $wpdb;
	$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_psych_tab() . ' SET bol = %d WHERE user_id = %d AND bol < %d', time(), $uid, time() - 3600 ) ); // phpcs:ignore WordPress.DB
}

add_filter( 'rest_request_after_callbacks', function ( $odp, $h, $q ) {
	if ( in_array( $q->get_route(), array( '/my-trains/v1/sync', '/my-trains/v1/karta', '/my-trains/v1/biznis' ), true ) && get_current_user_id() ) {
		$u = get_current_user_id();
		if ( ! wp_cache_get( 'psych-' . $u, 'mytn' ) ) { // s trvalou pamäťou sa databáza pýta raz za päť minút
			wp_cache_set( 'psych-' . $u, 1, 'mytn', 300 );
			mytn_psych_bol( $u );
		}
	}
	return $odp;
}, 10, 3 );

add_action( 'init', function () {
	if ( function_exists( 'wp_next_scheduled' ) && ! wp_next_scheduled( 'mytn_psych_tik' ) ) {
		wp_schedule_event( time() + 150, 'hourly', 'mytn_psych_tik' );
	}
} );

add_action( 'mytn_psych_tik', function () {
	mytn_psych_vyplat();
	mytn_psych_opustena();
	mytn_psych_uprac( mytn_rv_teraz() );
} );

// ---------------------------------------------------------------- vyšetrenie

function mytn_psych_vys( $id ) {
	global $wpdb;
	return $id > 0 ? $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_psych_vys_tab() . ' WHERE id = %d', $id ) ) : null; // phpcs:ignore WordPress.DB
}

function mytn_psych_data( $r ) {
	$d = json_decode( (string) $r->data, true );
	return is_array( $d ) ? $d : array();
}

/** Zmení vyšetrenie, len ak je ešte v stave, z ktorého sa vychádzalo. Kto príde druhý, nič nezmení a dostane false. */
function mytn_psych_zmen( $r, $z, $d = null ) {
	global $wpdb;
	$z['data'] = wp_json_encode( ( $d ?? array() ) + mytn_psych_data( $r ) );
	$s         = array();
	foreach ( $z as $k => $v ) {
		$s[] = $wpdb->prepare( "$k = " . ( is_int( $v ) ? '%d' : '%s' ), $v ); // phpcs:ignore WordPress.DB -- názvy stĺpcov sú z kódu
	}
	if ( 1 !== (int) $wpdb->query( 'UPDATE ' . mytn_psych_vys_tab() . ' SET ' . implode( ', ', $s ) . $wpdb->prepare( ' WHERE id = %d AND stav = %s AND od = %d', $r->id, $r->stav, $r->od ) ) ) { // phpcs:ignore WordPress.DB
		return false;
	}
	foreach ( $z as $k => $v ) {
		$r->$k = $v;
	}
	return true;
}

/** Správa bez podrobností, výsledok je len v okne vyšetrovne. */
function mytn_psych_sprava( $uid, $text ) {
	mytn_rv_zapis( $uid, 0, 'vysetrenie', $text );
}

/** Rozbehnuté vyšetrenie hráča alebo null. */
function mytn_psych_moje( $uid, $now ) {
	global $wpdb;
	$r = $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_psych_vys_tab() . " WHERE user_id = %d AND stav IN ('test','vyber','otazky','rozhod','opak') ORDER BY pov DESC, id DESC LIMIT 1", $uid ) ); // phpcs:ignore WordPress.DB
	return $r ? mytn_psych_posun( $r, $now ) : null;
}

/** Hráč je spôsobilý jazdiť. $kto = majitel alebo test. */
function mytn_psych_povol( $r, $kto, $now ) {
	if ( mytn_psych_zmen( $r, array( 'stav' => 'hotovo', 'vys' => 1, 'koniec' => $now ), array( 'kto' => $kto ) ) ) {
		if ( (int) $r->pov ) {
			delete_user_meta( (int) $r->user_id, 'mytn_psych' );
		}
		mytn_psych_sprava( (int) $r->user_id, 'Vyšetrenie sa skončilo, vo vyšetrovni si pozri, ako dopadlo.' );
	}
	return $r;
}

/** Posunie vyšetrenie, keď pribudol test, uplynula lehota alebo budova zostala bez majiteľa. Volá sa pri každom čítaní, časovač netreba. */
function mytn_psych_posun( $r, $now ) {
	$uid = (int) $r->user_id;
	$n   = mytn_psych_nast();
	$maj = mytn_psych_majitel();
	$sam = ! $maj || $maj === $uid;
	if ( in_array( $r->stav, array( 'test', 'opak' ), true ) ) {
		$v = function_exists( 'mytn_psy_vysledok' ) ? mytn_psy_vysledok( $uid ) : null;
		if ( ! $v || (int) $v['t'] <= (int) $r->od ) {
			return $r;
		}
		$d = array( 'ok' => (int) (bool) $v['ok'], 'b' => (int) $v['b'], 't' => (int) $v['t'] );
		if ( $d['ok'] && ( $sam || 'opak' === $r->stav ) ) {
			$r->data = wp_json_encode( $d + mytn_psych_data( $r ) );
			return mytn_psych_povol( $r, 'test', $now );
		}
		if ( $sam || 'opak' === $r->stav ) {
			mytn_psych_zmen( $r, array( 'stav' => 'opak', 'od' => (int) $v['t'] ), $d ); // test sa dá hneď zopakovať
			return $r;
		}
		if ( mytn_psych_zmen( $r, array( 'stav' => 'vyber', 'lehota' => $now + $n['hod'] * 3600000 ), $d ) ) {
			$e = $n[ $r->pov ? 'epov' : 'edob' ];
			if ( $e > 0 && mytn_zaplat( $uid, $e, 'vysetrenie', 'Vyšetrenie v Pezinku', 'vysetrenie-' . (int) $r->id ) ) { // kto na poplatok nemá, má vyšetrenie zadarmo
				mytn_psych_zmen( $r, array( 'stav' => 'vyber' ), array( 'eur' => $e ) );
				mytn_psych_zarobok( $maj, $e, 'Poplatok za vyšetrenie', 'psych-popl-' . (int) $r->id );
			}
			mytn_psych_sprava( $maj, 'Vo vyšetrovni v Pezinku čaká rušňovodič na kontrolné otázky. Rozhodnúť môžeš do ' . mytn_rv_cas( $r->lehota ) . ', potom rozhodne test.' );
		}
		return $r;
	}
	if ( in_array( $r->stav, array( 'vyber', 'otazky', 'rozhod' ), true ) && ( $sam || (int) $r->lehota <= $now ) ) {
		if ( ! empty( mytn_psych_data( $r )['ok'] ) ) {
			return mytn_psych_povol( $r, 'test', $now );
		}
		if ( mytn_psych_zmen( $r, array( 'stav' => 'opak', 'od' => $now ) ) ) {
			mytn_psych_sprava( $uid, 'Vyšetrovňa v Pezinku: urob ešte raz psychotest, rozhodne už len on.' );
		}
	}
	return $r;
}

/** Potrebuje hráč povolenie, aby smel viesť vlak online? Bez psychotestov by sa vyšetrenie nedalo dokončiť, vtedy sa nevyžaduje. */
function mytn_psych_treba( $uid ) {
	$id = (int) get_user_meta( $uid, 'mytn_psych', true );
	if ( ! $id || ! function_exists( 'mytn_psy_vysledok' ) || ! mytn_psych_nast()['pov'] ) {
		return false;
	}
	$r = mytn_psych_vys( $id );
	if ( ! $r || (int) $r->user_id !== (int) $uid ) {
		delete_user_meta( $uid, 'mytn_psych' );
		return false;
	}
	return 'hotovo' !== mytn_psych_posun( $r, mytn_rv_teraz() )->stav;
}

function mytn_psych_zaloz( $uid, $pov, $stav, $now ) {
	global $wpdb;
	return $wpdb->insert( mytn_psych_vys_tab(), array( 'user_id' => $uid, 'pov' => $pov, 'stav' => $stav, 'cas' => $now, 'od' => $now, 'data' => '{}' ), array( '%d', '%d', '%s', '%d', '%d', '%s' ) ) ? (int) $wpdb->insert_id : 0; // phpcs:ignore WordPress.DB
}

/** Zmaže nedokončené vyšetrenia a pozvánky hráča. */
function mytn_psych_vycisti( $uid ) {
	global $wpdb;
	$wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_psych_vys_tab() . " WHERE user_id = %d AND stav <> 'hotovo'", $uid ) ); // phpcs:ignore WordPress.DB
}

/** Server pozastavil preukaz za 12 trestných bodov: hráč musí na vyšetrenie. Volá to mytn_rv_po_treste(). */
function mytn_psych_predvolaj( $uid, $now ) {
	if ( ! function_exists( 'mytn_psy_vysledok' ) || ! mytn_psych_nast()['pov'] || mytn_psych_treba( $uid ) ) {
		return;
	}
	mytn_psych_vycisti( $uid ); // rozbehnuté dobrovoľné vyšetrenie nahradí povinné
	$id = mytn_psych_zaloz( $uid, 1, 'test', $now );
	if ( $id ) {
		update_user_meta( $uid, 'mytn_psych', $id );
		mytn_psych_sprava( $uid, 'Vyšetrovňa v Pezinku ťa predvoláva na vyšetrenie. Začína sa psychotestom, urobiť ho môžeš hneď.' );
	}
}

/** Vyšetrenie zrušil správca: hráč povolenie nepotrebuje. */
function mytn_psych_zrus( $uid ) {
	if ( get_user_meta( $uid, 'mytn_psych', true ) ) {
		delete_user_meta( $uid, 'mytn_psych' );
		mytn_psych_vycisti( $uid );
	}
}

/** Zmaže výsledky a správy o vyšetrení po 30 dňoch a staré pozvánky. */
function mytn_psych_uprac( $now ) {
	global $wpdb;
	$wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_psych_vys_tab() . " WHERE ( stav = 'hotovo' AND koniec < %d ) OR ( stav IN ('pozv','nie') AND cas < %d ) OR ( pov = 0 AND stav IN ('test','opak') AND cas < %d )", $now - MYTN_PSYCH_DRZI, $now - MYTN_PSYCH_POZV, $now - MYTN_PSYCH_DRZI ) ); // phpcs:ignore WordPress.DB
	$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->prefix}mytn_zasahy_rv WHERE co = 'vysetrenie' AND cas < %d", $now - MYTN_PSYCH_DRZI ) ); // phpcs:ignore WordPress.DB
}

/** Hráč dokončil psychotest: vyšetrenie sa posunie hneď a majiteľ dostane správu. */
add_action( 'mytn_psy_hotovo', function ( $uid ) {
	mytn_psych_moje( (int) $uid, mytn_rv_teraz() );
} );

// ---------------------------------------------------------------- hra

/** Vyšetrenie pre hráča alebo majiteľa. $vidi = 1: aj s tým, ktorá odpoveď je dobrá (majiteľ). */
function mytn_psych_von( $r, $vidi ) {
	$d = mytn_psych_data( $r );
	$o = array( 'id' => (int) $r->id, 'pov' => (int) $r->pov, 'stav' => $r->stav, 'cas' => (int) $r->cas, 'od' => (int) $r->od, 'lehota' => (int) $r->lehota, 'koniec' => (int) $r->koniec, 'vys' => (int) $r->vys, 'kto' => (string) ( $d['kto'] ?? '' ), 'eur' => (int) ( $d['eur'] ?? 0 ) );
	if ( isset( $d['t'] ) ) {
		$o['test'] = array( 'ok' => (int) $d['ok'], 'b' => (int) $d['b'] );
	}
	foreach ( $d['q'] ?? array() as $i => $c ) {
		$x        = array( 'q' => MYTN_PSYCH_OT[ $c ][0], 'o' => array_map( fn( $j ) => MYTN_PSYCH_OT[ $c ][ $j ], $d['p'][ $i ] ) );
		$o['q'][] = $x + ( isset( $d['o'] ) ? array( 'v' => $d['o'][ $i ], 'ok' => (int) ( 1 === $d['p'][ $i ][ $d['o'][ $i ] ] ) ) : array() );
	}
	return $o + ( $vidi ? array( 'smie' => mytn_psych_smie_nie( $r ) ? 1 : 0, 'meno' => mytn_meno( (int) $r->user_id ) ) : array() );
}

/** Odmietnuť sa dá len ten, kto nezvládol test alebo väčšinu otázok. Druhýkrát už rozhoduje test, preto sa to stane najviac raz. */
function mytn_psych_smie_nie( $r ) {
	$d = mytn_psych_data( $r );
	return 'rozhod' === $r->stav && ( empty( $d['ok'] ) || (int) ( $d['d'] ?? 3 ) < 2 );
}

/** Stav pre hráča: p = budova v tvare ostatných podnikov, moje = moje vyšetrenie, stare = skončené za 30 dní, pozv = číslo pozvánky, maj = pracovňa majiteľa, psy = psychotesty sú v hre. */
function mytn_psych_stav( $uid ) {
	global $wpdb;
	$now = mytn_rv_teraz();
	$n   = mytn_psych_nast();
	$t   = mytn_psych_vys_tab();
	$o   = array();
	$ja  = false;
	mytn_psych_uprac( $now );
	foreach ( MYTN_PSYCH as $id => $b ) {
		$r   = mytn_psych_riadok( $id );
		$ja  = $r && (int) $r->user_id === (int) $uid;
		$o[] = array( 'id' => $id, 'n' => $b['n'], 'st' => $b['st'], 'lo' => $b['lo'], 'la' => $b['la'], 'cena' => $n['cena'], 'ja' => $ja, 'v' => mytn_biz_majitelia( $r ? array( $r->user_id ) : array(), $uid ) )
			+ ( $ja ? array( 'plat' => (int) $r->plat, 'zar' => (int) $r->zar, 'dni' => (int) $r->dni, 'vykup' => mytn_psych_vykup( $r, $n ) ) : array() );
	}
	$m = mytn_psych_moje( $uid, $now );
	$s = array( 'p' => $o, 'zap' => $n['zap'], 'vykup' => $n['vykup'], 'den' => $n['den'], 'dni' => $n['dni'], 'epov' => $n['epov'], 'edob' => $n['edob'], 'hod' => $n['hod'], 'psy' => function_exists( 'mytn_psy_vysledok' ) ? 1 : 0, 'teraz' => $now,
		'moje'  => $m && 'hotovo' !== $m->stav ? mytn_psych_von( $m, 0 ) : null,
		'stare' => array_map( fn( $r ) => mytn_psych_von( $r, 0 ), (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE user_id = %d AND stav = 'hotovo' ORDER BY id DESC LIMIT 5", $uid ) ) ), // phpcs:ignore WordPress.DB
		'pozv'  => (int) $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $t WHERE user_id = %d AND stav = 'pozv' ORDER BY id DESC LIMIT 1", $uid ) ) ); // phpcs:ignore WordPress.DB
	if ( ! $ja ) {
		return $s;
	}
	$L = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE stav IN ('vyber','otazky','rozhod') AND user_id <> %d ORDER BY lehota LIMIT 100", $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$L[] = mytn_psych_posun( $r, $now );
	}
	$obs = (array) $wpdb->get_col( "SELECT user_id FROM $t WHERE stav <> 'hotovo'" ); // phpcs:ignore WordPress.DB
	$H   = array_map( 'intval', (array) $wpdb->get_col( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_hraci WHERE cas > %d AND user_id <> %d ORDER BY cas DESC LIMIT 100", $now - 7 * 86400000, $uid ) ) ); // phpcs:ignore WordPress.DB
	$H   = array_values( array_diff( $H, array_map( 'intval', $obs ) ) );
	$H && cache_users( $H );
	$s['maj'] = array(
		'caka' => array_values( array_map( fn( $r ) => mytn_psych_von( $r, 1 ), array_filter( $L, fn( $r ) => in_array( $r->stav, array( 'vyber', 'otazky', 'rozhod' ), true ) ) ) ),
		'stare' => array_map( fn( $r ) => mytn_psych_von( $r, 1 ), (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE stav = 'hotovo' AND user_id <> %d AND koniec >= %d AND data LIKE %s ORDER BY id DESC LIMIT 20", $uid, 1000 * (int) mytn_psych_riadok()->cas, '%"kto":"majitel"%' ) ) ), // phpcs:ignore WordPress.DB
		'ot'    => array_map( fn( $c, $q ) => array( $c, $q[0], $q[1] ), array_keys( MYTN_PSYCH_OT ), MYTN_PSYCH_OT ),
		'hraci' => array_map( fn( $u ) => array( $u, mytn_meno( $u ) ), $H ),
	);
	return $s;
}

function mytn_psych_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$n   = mytn_psych_nast();
	$now = mytn_rv_teraz();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'psychiatria', $x, array( 'status' => $s ) );
	$ok  = fn() => mytn_psych_stav( $uid ) + array( 'profil' => mytn_profil( $uid ) );
	if ( 'stav' === $a ) {
		return $ok();
	}
	if ( 'kup' === $a || 'predaj' === $a ) {
		return mytn_psych_obchod( $uid, $a, $in, $n, $zle, $ok );
	}
	$maj = mytn_psych_majitel();
	// ---- vyšetrovaný
	if ( 'objednaj' === $a || 'prijmi' === $a ) {
		if ( ! function_exists( 'mytn_psy_vysledok' ) ) {
			return $zle( 'Psychotesty sa ešte pripravujú.' );
		}
		if ( mytn_psych_moje( $uid, $now ) && ( mytn_psych_moje( $uid, $now )->stav ?? 'hotovo' ) !== 'hotovo' ) {
			return $zle( 'Jedno vyšetrenie už máš rozbehnuté.' );
		}
		if ( 'prijmi' === $a && ! $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM ' . mytn_psych_vys_tab() . " WHERE id = %d AND user_id = %d AND stav = 'pozv'", (int) ( $in['id'] ?? 0 ), $uid ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Pozvánka už neplatí.' );
		}
		mytn_psych_vycisti( $uid );
		return mytn_psych_zaloz( $uid, 0, 'test', $now ) ? $ok() : $zle( 'Vyšetrenie sa nepodarilo založiť, skús to o chvíľu.', 500 );
	}
	$r = mytn_psych_vys( (int) ( $in['id'] ?? 0 ) );
	if ( in_array( $a, array( 'odmietni', 'zrus', 'odpovede' ), true ) ) {
		if ( ! $r || (int) $r->user_id !== $uid ) {
			return $zle( 'Toto vyšetrenie nie je tvoje.', 403 );
		}
		if ( 'odmietni' === $a ) {
			return 'pozv' === $r->stav && mytn_psych_zmen( $r, array( 'stav' => 'nie', 'cas' => $now ) ) ? $ok() : $zle( 'Pozvánka už neplatí.' );
		}
		if ( 'zrus' === $a ) {
			if ( (int) $r->pov || ! in_array( $r->stav, array( 'test', 'opak' ), true ) ) {
				return $zle( 'Toto vyšetrenie sa už zrušiť nedá.' );
			}
			mytn_psych_vycisti( $uid );
			return $ok();
		}
		$r = mytn_psych_posun( $r, $now );
		$d = mytn_psych_data( $r );
		$O = is_array( $in['o'] ?? null ) ? array_values( $in['o'] ) : array();
		if ( 'otazky' !== $r->stav ) {
			return $zle( 'Na otázky sa už odpovedať nedá.' );
		}
		if ( 3 !== count( $O ) || array_filter( $O, fn( $x ) => ! in_array( $x, array( 0, 1, 2 ), true ) ) ) {
			return $zle( 'Odpovedz na všetky tri otázky.', 400 );
		}
		$dob = count( array_filter( array( 0, 1, 2 ), fn( $i ) => 1 === $d['p'][ $i ][ $O[ $i ] ] ) );
		if ( mytn_psych_zmen( $r, array( 'stav' => 'rozhod' ), array( 'o' => $O, 'd' => $dob ) ) ) {
			mytn_psych_sprava( $maj, 'Vo vyšetrovni v Pezinku sú odpovede na kontrolné otázky. Rozhodnúť môžeš do ' . mytn_rv_cas( $r->lehota ) . '.' );
		}
		return $ok();
	}
	// ---- majiteľ
	if ( ! in_array( $a, array( 'pozvi', 'otazky', 'povol', 'zamietni' ), true ) ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	if ( $maj !== $uid ) {
		return $zle( 'Toto môže len majiteľ vyšetrovne.', 403 );
	}
	if ( 'pozvi' === $a ) {
		$komu = (int) ( $in['komu'] ?? 0 );
		$t    = mytn_psych_vys_tab();
		if ( $komu < 1 || $komu === $uid || ! get_userdata( $komu ) ) {
			return $zle( 'Tohto hráča nemožno pozvať.' );
		}
		if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $t WHERE user_id = %d AND stav <> 'hotovo' LIMIT 1", $komu ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Tohto hráča teraz pozvať nemôžeš.' );
		}
		if ( (int) $wpdb->get_var( "SELECT COUNT(*) FROM $t WHERE stav = 'pozv'" ) >= MYTN_PSYCH_POZVI ) { // phpcs:ignore WordPress.DB
			return $zle( 'Na odpoveď čaká už ' . MYTN_PSYCH_POZVI . ' pozvánok, ďalšiu pošli neskôr.' );
		}
		mytn_psych_zaloz( $komu, 0, 'pozv', $now );
		mytn_psych_sprava( $komu, 'Vyšetrovňa v Pezinku ťa pozýva na dobrovoľné vyšetrenie. Môžeš ho odmietnuť, nič sa nestane.' );
		return $ok();
	}
	if ( ! $r || (int) $r->user_id === $uid ) {
		return $zle( 'Toto vyšetrenie už nie je v zozname.' );
	}
	$r = mytn_psych_posun( $r, $now );
	if ( 'otazky' === $a ) {
		$Q = array_values( array_unique( array_map( 'intval', is_array( $in['q'] ?? null ) ? $in['q'] : array() ) ) );
		if ( 3 !== count( $Q ) || array_diff( $Q, array_keys( MYTN_PSYCH_OT ) ) ) {
			return $zle( 'Vyber práve tri otázky.', 400 );
		}
		$P = array_map( function () {
			$p = array( 1, 2, 3 );
			shuffle( $p );
			return $p;
		}, $Q );
		if ( 'vyber' !== $r->stav || ! mytn_psych_zmen( $r, array( 'stav' => 'otazky' ), array( 'q' => $Q, 'p' => $P ) ) ) {
			return $zle( 'Otázky sa už vybrať nedajú.' );
		}
		mytn_psych_sprava( (int) $r->user_id, 'Vyšetrovňa v Pezinku ti poslala tri kontrolné otázky.' );
		return $ok();
	}
	if ( 'rozhod' !== $r->stav ) {
		return $zle( 'O tomto vyšetrení sa teraz rozhodnúť nedá.' );
	}
	if ( 'povol' === $a ) {
		mytn_psych_povol( $r, 'majitel', $now );
		return $ok();
	}
	if ( ! mytn_psych_smie_nie( $r ) ) {
		return $zle( 'Rušňovodič zvládol test aj otázky, povolenie mu patrí.' );
	}
	if ( mytn_psych_zmen( $r, array( 'stav' => 'opak', 'od' => $now + MYTN_PSYCH_OPAK ), array( 'kto' => '' ) ) ) {
		mytn_psych_sprava( (int) $r->user_id, 'Vyšetrenie sa bude opakovať. Od ' . mytn_rv_cas( $r->od ) . ' urob nový psychotest, rozhodne už len on a nič nestojí.' );
	}
	return $ok();
}

/** Kúpa a predaj budovy. Primárny kľúč tabuľky nepustí druhého majiteľa ani pri dvoch kúpach naraz. */
function mytn_psych_obchod( $uid, $a, $in, $n, $zle, $ok ) {
	global $wpdb;
	$id = is_string( $in['budova'] ?? null ) ? $in['budova'] : '';
	$e  = (int) ( $in['cena'] ?? -1 );
	if ( ! isset( MYTN_PSYCH[ $id ] ) ) {
		return $zle( 'Táto budova nie je v ponuke.', 400 );
	}
	$men = MYTN_PSYCH[ $id ]['n'];
	$r   = mytn_psych_riadok( $id );
	if ( 'predaj' === $a ) {
		if ( ! $r || (int) $r->user_id !== $uid ) {
			return $zle( 'Táto budova ti nepatrí.' );
		}
		if ( mytn_psych_vykup( $r, $n ) !== $e ) {
			return $zle( 'Za budovu dostaneš ' . mytn_rv_eur( mytn_psych_vykup( $r, $n ) ) . '. Potvrď predaj znova.' );
		}
		mytn_psych_vyplat(); // skončené dni ešte patria jemu
		if ( mytn_psych_zmaz( $r ) ) {
			mytn_na_ucet( $uid, $e, 'psych', 'Predaj: ' . $men );
		}
		return $ok();
	}
	if ( ! $n['zap'] ) {
		return $zle( 'Kupovanie vyšetrovne je teraz vypnuté.' );
	}
	if ( $r ) {
		return $zle( (int) $r->user_id === $uid ? 'Táto budova je už tvoja.' : 'Táto budova už má majiteľa. Kúpiť sa dá, až keď ju predá.' );
	}
	if ( $e !== $n['cena'] ) {
		return $zle( $men . ' stojí ' . mytn_rv_eur( $n['cena'] ) . '. Potvrď kúpu znova.' );
	}
	if ( mytn_profil( $uid )['peniaze'] < $e ) {
		return $zle( 'Na účte nemáš dosť peňazí.' );
	}
	$sql = $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_psych_tab() . ' (budova, user_id, plat, cas, bol) VALUES (%s, %d, %d, %d, %d)', $id, $uid, $e, time(), time() );
	$x   = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
	if ( 1 !== (int) $x && ! mytn_psych_riadok( $id ) ) { // tabuľka po vydaní nevznikla
		mytn_psych_install();
		$x = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
	}
	if ( 1 !== (int) $x ) {
		return mytn_psych_riadok( $id ) ? $zle( 'Budovu práve kúpil iný hráč, nič sme ti nestrhli.' ) : $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
	}
	if ( ! mytn_zaplat( $uid, $e, 'psych', 'Kúpa: ' . $men ) ) {
		mytn_psych_zmaz( mytn_psych_riadok( $id ) );
		return $zle( 'Na účte nemáš dosť peňazí.' );
	}
	return $ok();
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/psychiatria', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_psych_rest' ) ) );
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( mytn_psych_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( mytn_psych_vys_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

// ---------------------------------------------------------------- správca

/** Prevedie budovu na iného hráča bez platby. */
function mytn_psych_admin_prevod( $id, $od, $komu ) {
	global $wpdb;
	if ( $komu < 1 || $komu === $od || ! get_userdata( $komu ) ) {
		return false;
	}
	mytn_profil_zaloz( $komu );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_psych_tab() . ' SET user_id = %d, cas = %d, bol = %d, zar = 0, dni = 0 WHERE budova = %s AND user_id = %d', $komu, time(), time(), $id, $od ) ); // phpcs:ignore WordPress.DB
}

/** Zoberie budovu hráčovi; s náhradou dostane, čo zaplatil. Vráti array( podarilo sa, vrátené € ). */
function mytn_psych_admin_odober( $id, $od, $nahrada ) {
	$r = mytn_psych_riadok( $id );
	if ( ! $r || (int) $r->user_id !== (int) $od || ! mytn_psych_zmaz( $r ) ) {
		return array( false, 0 );
	}
	$e = $nahrada ? (int) $r->plat : 0;
	mytn_na_ucet( (int) $r->user_id, $e, 'psych', 'Náhrada od správcu: ' . ( MYTN_PSYCH[ $id ]['n'] ?? $id ) );
	return array( true, $e );
}

add_action( 'admin_post_mytn_psych_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_psych_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1, 'pov' => empty( $_POST['pov'] ) ? 0 : 1 );
	foreach ( MYTN_PSYCH_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_psych_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

/** Vyšetrovňa na stránke Stavby hráčov: vypínače, cena a poplatky. */
function mytn_admin_psych() {
	$n = mytn_psych_nast();
	?>
		<h2>Vyšetrovňa rušňovodičov v Pezinku</h2>
		<p>Budovu vlastní vždy len jeden hráč. Rušňovodič, ktorému hra pozastavila preukaz za 12 trestných bodov, musí na vyšetrenie a do povolenia nevedie vlak online. Vyšetrenie zrušíš na stránke <a href="<?php echo esc_url( mytn_rv_url() ); ?>">Rušňovodiči</a> tlačidlom Odomknúť preukaz.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_psych_nast">
			<?php wp_nonce_field( 'mytn_psych_nast' ); ?>
			<p><label><input type="checkbox" name="zap" value="1" <?php checked( $n['zap'] ); ?>> Hráči môžu budovu kúpiť. Po vypnutí ostane tomu, kto ju má.</label></p>
			<p><label><input type="checkbox" name="pov" value="1" <?php checked( $n['pov'] ); ?>> Po 12 trestných bodoch treba vyšetrenie. Po vypnutí ho nepotrebuje nikto, ani kto ho má rozbehnuté.</label></p>
			<table class="form-table">
				<?php foreach ( MYTN_PSYCH_CISLA as $k => $q ) : ?>
				<tr><th><label for="psych_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="psych_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Uložiť vyšetrovňu' ); ?>
		</form>
	<?php
}
