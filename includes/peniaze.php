<?php
/**
 * My Trains: herný účet hráča. Každá zmena zostatku (mytn_profil.peniaze) ide cez funkcie v tomto súbore a zapíše sa do tabuľky mytn_pohyby.
 * mytn_na_ucet() pripíše, mytn_zaplat() strhne, len ak má hráč dosť, mytn_z_uctu() strhne najviac toľko, koľko má. Ide len o hernú menu.
 * Nový hráč dostane raz peniaze na uvítanie. Pohyby sa zapisujú od času v nastavení mytn_pohyby_od, staršie hra nepozná.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_UVITANIE   = 100000; // € pre nového hráča, mení sa v My Trains, Prehľad
const MYTN_EUR_MAX    = 10000000; // najviac naraz od správcu
const MYTN_FIN_MALO   = 5000; // € na účte, pod ktorými je hráč v problémoch
const MYTN_POHYB_DRUH = array( 'jazda' => 'Jazdy', 'uloha' => 'Úlohy a výzvy', 'sutaz' => 'Súťaže', 'predaj' => 'Predaj vozidiel', 'depo' => 'Vlastné pozemky', 'stanica' => 'Podiely v staniciach', 'sypka' => 'Sýpky', 'farma' => 'Farmy', 'bana' => 'Zlaté bane', 'priemysel' => 'Priemyselné podniky', 'kupele' => 'Kúpele Korytnica', 'cbanka' => 'Centrálna banka', 'obchod' => 'Obchody s hráčmi', 'poslane' => 'Eurá medzi hráčmi', 'letisko' => 'Letiská', 'kupalisko' => 'Kúpaliská a aquaparky', 'rdepo' => 'Rušňové depá', 'urad' => 'Dopravný úrad a polícia', 'psych' => 'Vyšetrovňa rušňovodičov', 'vysetrenie' => 'Vyšetrenia', 'stadion' => 'Futbalové štadióny', 'stavka' => 'Stávky na futbal', 'pozicka' => 'Pôžička od banky', 'spravca' => 'Od správcu', 'akcia' => 'Akcie', 'kod' => 'Darčekové kódy', 'uvitanie' => 'Na uvítanie', 'vozidlo' => 'Nákup vozidiel', 'uprava' => 'Úpravy vozidiel', 'oprava' => 'Opravy a odťah', 'pokuta' => 'Pokuty', 'herna' => 'Herňa', 'byt' => 'Ružomberský byt', 'misia' => 'Reštart misie', 'kolok' => 'Kolky', 'uplatok' => 'Úplatky', 'ine' => 'Ostatné' );
const MYTN_POHYB_CO   = array( 'osobak' => 'Osobný vlak', 'rychlik' => 'Rýchlik', 'ic' => 'InterCity', 'nocny' => 'Nočný rýchlik', 'naklad' => 'Nákladný vlak', 'servis' => 'Servis trate', 'rusen' => 'Presun rušňa', 'posun' => 'Posun v stanici', 'preteky' => 'Preteky', 'pretekyex' => 'Preteky', 'sutaz' => 'Výhra v súťaži', 'vyzva' => 'Splnená výzva', 'spolu' => 'Spoločná jazda', 'sprievodca' => 'Práca sprievodcu', 'zmena' => 'Odpracovaná zmena', 'vypravca' => 'Odmena výpravcu', 'bocna' => 'Vedľajšia úloha', 'udalost' => 'Mimoriadna udalosť', 'drezina' => 'Misia s drezinou', 'nehoda' => 'Odpratanie nehody', 'nehodapraca' => 'Pomoc pri nehode', 'odtah' => 'Odtiahnutie vozňov' );

function mytn_peniaze_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_pohyby (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  cas bigint(20) unsigned NOT NULL,
  druh varchar(12) NOT NULL,
  suma bigint(20) NOT NULL,
  popis varchar(200) NOT NULL DEFAULT '',
  raz varchar(64) DEFAULT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY raz (raz),
  KEY hrac (user_id,cas)
) {$wpdb->get_charset_collate()};" );
	if ( ! get_option( 'mytn_pohyby_od' ) ) {
		update_option( 'mytn_pohyby_od', time() * 1000, true );
	}
}

// ---------------------------------------------------------------- účet

/** Zapíše pohyb. $raz = kľúč, s ktorým sa ten istý pohyb druhýkrát nezapíše; vtedy vráti false. */
function mytn_pohyb( $uid, $suma, $druh, $popis = '', $raz = null ) {
	global $wpdb;
	$q = $wpdb->prepare( "INSERT IGNORE INTO {$wpdb->prefix}mytn_pohyby (user_id, cas, druh, suma, popis, raz) VALUES (%d, %d, %s, %d, %s, ", $uid, time() * 1000, isset( MYTN_POHYB_DRUH[ $druh ] ) ? $druh : 'ine', $suma, mb_substr( $popis, 0, 200 ) ) . ( null === $raz ? 'NULL)' : $wpdb->prepare( '%s)', $raz ) );
	return 1 === (int) $wpdb->query( $q ); // phpcs:ignore WordPress.DB
}

/** Pripíše peniaze. S kľúčom $raz sa tá istá suma druhýkrát nepripíše a vráti false. */
function mytn_na_ucet( $uid, $eur, $druh, $popis = '', $raz = null ) {
	global $wpdb;
	if ( $eur <= 0 || ( ! mytn_pohyb( $uid, $eur, $druh, $popis, $raz ) && null !== $raz ) ) {
		return false;
	}
	return 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_profil SET peniaze = peniaze + %d WHERE user_id = %d", $eur, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Je už zapísaný pohyb s týmto kľúčom? */
function mytn_pohyb_je( $raz ) {
	global $wpdb;
	return (bool) $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_pohyby WHERE raz = %s", $raz ) ); // phpcs:ignore WordPress.DB
}

/**
 * Strhne peniaze, len ak ich hráč má. S kľúčom $raz sa druhýkrát nestrhnú a vráti false.
 * Pohyb sa zapisuje vždy až po strhnutí: kto pohyb s kľúčom vidí, môže veriť, že je zaplatené, aj keď beží viac požiadaviek naraz.
 * Strhnutie a zápis s kľúčom sú v jednej transakcii (InnoDB), pád medzi nimi teda nič nezmení. Poradie je bezpečné aj na tabuľkách bez transakcií.
 */
function mytn_zaplat( $uid, $eur, $druh = 'ine', $popis = '', $raz = null ) {
	global $wpdb;
	if ( $eur <= 0 ) {
		return true;
	}
	if ( function_exists( 'mytn_banka_vyrovnaj' ) && ! in_array( $druh, MYTN_BANKA_PRED, true ) ) {
		mytn_banka_vyrovnaj( $uid ); // omeškané splátky pôžičky majú prednosť pred nákupom
	}
	$profil = $wpdb->prefix . 'mytn_profil';
	if ( null !== $raz ) {
		$wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB
	}
	$ok = 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE $profil SET peniaze = peniaze - %d WHERE user_id = %d AND peniaze >= %d", $eur, $uid, $eur ) ); // phpcs:ignore WordPress.DB
	if ( $ok && ! mytn_pohyb( $uid, -$eur, $druh, $popis, $raz ) && null !== $raz ) {
		$ok = false;
		if ( '' !== (string) $wpdb->last_error ) { // chyba databázy, nie druhá platba: zruší sa aj strhnutie
			$wpdb->query( 'ROLLBACK' ); // phpcs:ignore WordPress.DB
			return false;
		}
		$wpdb->query( $wpdb->prepare( "UPDATE $profil SET peniaze = peniaze + %d WHERE user_id = %d", $eur, $uid ) ); // phpcs:ignore WordPress.DB -- už zaplatené skôr, peniaze sa vrátia
	}
	if ( null !== $raz ) {
		$wpdb->query( 'COMMIT' ); // phpcs:ignore WordPress.DB
	}
	return $ok;
}

/**
 * Požiadavky jedného hráča na kúpu a predaj idú po jednej: $co() sa spustí, až keď skončí predošlá.
 * Kúpa zapíše vec skôr, ako ju zaplatí; bez tohto by sa dala v druhom okne predať ešte nezaplatená. Zámok drží databáza a pri páde požiadavky ho sama uvoľní.
 */
function mytn_po_jednom( $uid, $co ) {
	global $wpdb;
	$zam = 'mytn_hrac_' . substr( md5( DB_NAME . $wpdb->prefix ), 0, 12 ) . '_' . (int) $uid; // databázový server môže mať viac webov
	if ( '0' === (string) $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, 10)', $zam ) ) ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'mytn_caka', 'Tvoja predošlá požiadavka sa ešte spracúva. Skús to o chvíľu znova.', array( 'status' => 409 ) );
	}
	try {
		return $co();
	} finally {
		$wpdb->get_var( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $zam ) ); // phpcs:ignore WordPress.DB
	}
}

/** To isté pre adresu s kúpou a predajom. Samotné čítanie stavu nečaká. */
function mytn_rest_po_jednom( $q, $f ) {
	$in = json_decode( $q->get_body(), true );
	return 'stav' === ( is_array( $in ) ? $in['akcia'] ?? '' : '' ) ? $f( $q ) : mytn_po_jednom( get_current_user_id(), fn() => $f( $q ) );
}

/** Strhne najviac toľko, koľko hráč má. Vráti, koľko sa naozaj strhlo. */
function mytn_z_uctu( $uid, $eur, $druh, $popis = '' ) {
	global $wpdb;
	for ( $i = 0; $i < 20; $i++ ) { // keď sa zostatok medzitým zmenil, skúsi to znova s novým
		$n = min( (int) $eur, (int) $wpdb->get_var( $wpdb->prepare( "SELECT peniaze FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ) ); // phpcs:ignore WordPress.DB
		if ( $n <= 0 ) {
			return 0;
		}
		if ( mytn_zaplat( $uid, $n, $druh, $popis ) ) {
			return $n;
		}
	}
	return 0;
}

// ---------------------------------------------------------------- nový hráč

function mytn_uvitanie() {
	return max( 0, min( MYTN_EUR_MAX, (int) get_option( 'mytn_uvitanie', MYTN_UVITANIE ) ) );
}

/** Založí hráčovi herný účet, ak ho ešte nemá. Kto ho založil, je nový hráč a dostane raz peniaze na uvítanie; po zmazaní účtu a novej registrácii s tým istým e-mailom už nie. */
function mytn_profil_zaloz( $uid ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_profil';
	if ( $uid < 1 || $wpdb->get_var( $wpdb->prepare( "SELECT user_id FROM $t WHERE user_id = %d", $uid ) ) ) { // phpcs:ignore WordPress.DB
		return;
	}
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (user_id, druhy) VALUES (%d, '{}')", $uid ) ) ) { // phpcs:ignore WordPress.DB -- z viacerých požiadaviek naraz uspeje jedna
		return;
	}
	$eur = mytn_uvitanie();
	$u   = get_userdata( $uid );
	if ( ! $eur || ! $u || in_array( (int) $uid, mytn_testeri(), true ) ) {
		return;
	}
	$raz = 'uvitanie-' . substr( hash_hmac( 'sha256', strtolower( trim( (string) ( $u->user_email ?? '' ) ) ) . ( empty( $u->user_email ) ? $uid : '' ), wp_salt() ), 0, 48 );
	if ( mytn_na_ucet( $uid, $eur, 'uvitanie', 'Peniaze na uvítanie', $raz ) ) {
		mytn_rv_zapis( $uid, 0, 'uvitanie', 'Vitaj v hre! Na začiatok máš na účte ' . mytn_rv_eur( $eur ) . '.' );
	}
}

add_action( 'deleted_user', function ( $uid ) { // z uvítania ostane len odtlačok bez čísla účtu, aby sa nedalo získať znova
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_pohyby';
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET user_id = 0 WHERE user_id = %d AND druh = 'uvitanie'", $uid ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( $t, array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

// ---------------------------------------------------------------- prehľad

/** Hodnota vlastných vozidiel: n = počet, kup = za koľko ich hráč kúpil, hod = čo by teraz dostal pri predaji, opr = koľko stojí oprava všetkého opotrebenia. */
function mytn_fin_vozidla( $riadky ) {
	$o = array( 'n' => 0, 'kup' => 0, 'hod' => 0, 'opr' => 0 );
	foreach ( $riadky as $r ) {
		$x = mytn_oprava_cena( $r );
		++$o['n'];
		$o['kup'] += (int) $r->cena;
		$o['opr'] += $x;
		$o['hod'] += max( 0, (int) round( $r->cena * MYTN_VYKUP ) - $x );
	}
	return $o;
}

/** Je hráč v problémoch? Vráti array( kód zle | pozor | ok, prečo ). $zar a $vyd = zárobky bez darov a výdavky za 30 dní. */
function mytn_fin_stav( $zost, $opr, $zar, $vyd ) {
	if ( $zost < MYTN_FIN_MALO ) {
		return array( 'zle', 'Na účte má menej ako ' . mytn_rv_eur( MYTN_FIN_MALO ) );
	}
	if ( $opr > $zost ) {
		return array( 'zle', 'Nemá na opravu vozidiel za ' . mytn_rv_eur( $opr ) );
	}
	if ( $vyd - $zar > $zost ) {
		return array( 'pozor', 'Pri takom míňaní mu peniaze do 30 dní dôjdu' );
	}
	return array( 'ok', 'V poriadku' );
}

/** Financie jedného hráča. Vidí ich len on na svojej karte a správca. */
function mytn_financie( $uid, $pohybov = 12 ) {
	global $wpdb;
	$t    = $wpdb->prefix . 'mytn_pohyby';
	$zost = (int) $wpdb->get_var( $wpdb->prepare( "SELECT peniaze FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$zac  = (int) get_option( 'mytn_pohyby_od', time() * 1000 );
	$od   = mytn_polnoc( 29 );
	$o    = array( 'zostatok' => $zost, 'od' => $zac, 'mesiac' => array( 'plus' => array(), 'minus' => array() ), 'spolu' => array( 'plus' => array(), 'minus' => array() ), 'vyvoj' => array(), 'pohyby' => array() );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT druh, SUM(IF(suma > 0, suma, 0)) a, SUM(IF(suma < 0, -suma, 0)) b, SUM(IF(suma > 0 AND cas >= %d, suma, 0)) ma, SUM(IF(suma < 0 AND cas >= %d, -suma, 0)) mb FROM $t WHERE user_id = %d GROUP BY druh", $od, $od, $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		foreach ( array( array( 'spolu', 'plus', $r->a ), array( 'spolu', 'minus', $r->b ), array( 'mesiac', 'plus', $r->ma ), array( 'mesiac', 'minus', $r->mb ) ) as $q ) {
			if ( $q[2] > 0 ) {
				$o[ $q[0] ][ $q[1] ][ $r->druh ] = (int) $q[2];
			}
		}
	}
	foreach ( array( 'spolu', 'mesiac' ) as $k ) {
		arsort( $o[ $k ]['plus'] );
		arsort( $o[ $k ]['minus'] );
	}
	// zostatok na konci každého dňa sa ráta odzadu od dnešného; pred začiatkom zapisovania ho nepoznáme
	$dni = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT cas, suma FROM $t WHERE user_id = %d AND cas >= %d", $uid, $od ) ) as $r ) { // phpcs:ignore WordPress.DB
		$k         = mytn_ms_datum( (int) $r->cas );
		$dni[ $k ] = ( $dni[ $k ] ?? 0 ) + (int) $r->suma;
	}
	$z = $zost;
	for ( $i = 0; $i < 30 && mytn_polnoc( $i - 1 ) > $zac; $i++ ) {
		$k            = mytn_ms_datum( mytn_polnoc( $i ) );
		$o['vyvoj'][] = array( 'den' => $k, 'eur' => $z );
		$z           -= $dni[ $k ] ?? 0;
	}
	$o['vyvoj'] = array_reverse( $o['vyvoj'] );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT cas, druh, suma, popis FROM $t WHERE user_id = %d ORDER BY id DESC LIMIT %d", $uid, $pohybov ) ) as $r ) { // phpcs:ignore WordPress.DB
		$o['pohyby'][] = array( 't' => (int) $r->cas, 'druh' => MYTN_POHYB_DRUH[ $r->druh ] ?? 'Ostatné', 'eur' => (int) $r->suma, 'popis' => (string) $r->popis );
	}
	$o['vozidla'] = mytn_fin_vozidla( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, user_id, rusen, typ, cena, op FROM {$wpdb->prefix}mytn_garaz WHERE user_id = %d", $uid ) ) ); // phpcs:ignore WordPress.DB
	$o['jazdy']   = (int) $wpdb->get_var( $wpdb->prepare( "SELECT SUM(peniaze) FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'hotova'", $uid ) ); // phpcs:ignore WordPress.DB
	$dar          = ( $o['mesiac']['plus']['spravca'] ?? 0 ) + ( $o['mesiac']['plus']['uvitanie'] ?? 0 ) + ( $o['mesiac']['plus']['pozicka'] ?? 0 ) + ( $o['mesiac']['plus']['obchod'] ?? 0 ) + ( $o['mesiac']['plus']['poslane'] ?? 0 ); // požičané nie je zárobok
	$o['stav']    = mytn_fin_stav( $zost, $o['vozidla']['opr'], array_sum( $o['mesiac']['plus'] ) - $dar, array_sum( $o['mesiac']['minus'] ) );
	foreach ( array( 'spolu', 'mesiac' ) as $k ) { // názvy pre hru aj administráciu
		foreach ( array( 'plus', 'minus' ) as $s ) {
			$o[ $k ][ $s ] = array_map( function ( $d, $n ) {
				return array( MYTN_POHYB_DRUH[ $d ] ?? 'Ostatné', $n );
			}, array_keys( $o[ $k ][ $s ] ), $o[ $k ][ $s ] );
		}
	}
	return $o;
}

/** Financie všetkých hráčov pre správcu: najprv tí v problémoch, od najmenšieho zostatku. Skúšobné účty sa nerátajú. */
function mytn_financie_vsetci() {
	global $wpdb;
	$p = $wpdb->prefix;
	$V = array();
	$M = array();
	$D = array();
	foreach ( (array) $wpdb->get_results( "SELECT id, user_id, rusen, typ, cena, op FROM {$p}mytn_garaz" ) as $r ) { // phpcs:ignore WordPress.DB
		$V[ (int) $r->user_id ][] = $r;
	}
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, SUM(IF(suma > 0, suma, 0)) a, SUM(IF(suma > 0 AND druh IN ('spravca','uvitanie','pozicka','obchod','poslane'), suma, 0)) d, SUM(IF(suma < 0, -suma, 0)) b FROM {$p}mytn_pohyby WHERE cas >= %d GROUP BY user_id", mytn_polnoc( 29 ) ) ) as $r ) { // phpcs:ignore WordPress.DB
		$M[ (int) $r->user_id ] = $r;
	}
	foreach ( (array) $wpdb->get_results( "SELECT user_id, MAX(den) den FROM {$p}mytn_dni GROUP BY user_id" ) as $r ) { // phpcs:ignore WordPress.DB
		$D[ (int) $r->user_id ] = $r->den;
	}
	$L = array();
	foreach ( (array) $wpdb->get_results( "SELECT p.user_id, p.peniaze FROM {$p}mytn_profil p JOIN {$wpdb->users} u ON u.ID = p.user_id WHERE 1 = 1" . mytn_bez_testerov( 'p.user_id' ) ) as $r ) { // phpcs:ignore WordPress.DB
		$u   = (int) $r->user_id;
		$v   = mytn_fin_vozidla( $V[ $u ] ?? array() );
		$m   = $M[ $u ] ?? (object) array( 'a' => 0, 'b' => 0, 'd' => 0 );
		$L[] = array( 'id' => $u, 'eur' => (int) $r->peniaze, 'plus' => (int) $m->a, 'minus' => (int) $m->b, 'voz' => $v, 'den' => $D[ $u ] ?? '', 'stav' => mytn_fin_stav( (int) $r->peniaze, $v['opr'], (int) $m->a - (int) $m->d, (int) $m->b ) );
	}
	usort( $L, function ( $a, $b ) {
		$k = array( 'zle' => 0, 'pozor' => 1, 'ok' => 2 );
		return array( $k[ $a['stav'][0] ], $a['eur'], $a['id'] ) <=> array( $k[ $b['stav'][0] ], $b['eur'], $b['id'] );
	} );
	return $L;
}
