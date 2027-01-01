<?php
/**
 * My Trains: centrálna banka v Bratislave, podnik s podielmi po 25 %. Kreslí ju src/centrala.js, správca má includes/admin-centrala.php. Pôžičky sú inde, v includes/banka.php.
 * Tabuľka mytn_cbanka má na každý predaný diel jeden riadok, c = 1 až 4 je primárny kľúč. Preto sa ani pri kúpach naraz nepredá viac než 100 %.
 * Každému majiteľovi chodí raz za deň výplata sama, aj keď nehrá: istá suma a podiel z poplatkov za obchody medzi hráčmi. Stĺpec den = posledný vyplatený deň, posúva sa v tej istej transakcii ako platba.
 * Majiteľ vidí všetky pohyby peňazí v hre a podozrivý môže označiť pre správcu. Zastaviť ani vrátiť cudziu platbu nemôže.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_CB_DIELY  = 4; // po 25 %
const MYTN_CB_MIESTO = array( 'n' => 'Centrálna banka', 'st' => 'Bratislava hlavná stanica', 'lo' => 17.1149, 'la' => 48.1532 );
const MYTN_CB_STRANA = 50; // transakcií na jednej strane prehľadu
const MYTN_CB_ZNACIEK = 30; // koľko transakcií môže jeden majiteľ označiť za deň

/** nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_CB_CISLA = array(
	'cena'     => array( 'Cena celej banky (€), podiel 25 % stojí štvrtinu', 4, 1000000000, 5000000 ),
	'vyplata'  => array( 'Istá výplata za deň za celú banku (€)', 0, 100000000, 40000 ),
	'poplatok' => array( 'Poplatok z obchodu medzi hráčmi (%)', 0, 20, 2 ),
	'strop'    => array( 'Z poplatkov sa majiteľom celej banky vyplatí za deň najviac (€)', 0, 100000000, 20000 ),
	'vykup'    => array( 'Pri predaji podielu sa vráti (%)', 0, 100, 80 ),
);

/** Druhy pohybov, pri ktorých prehľad ukáže aj podrobnosti. Ostatné ukážu len názov druhu, lebo v popise môže byť text správcu, kód alebo príbeh misie. */
const MYTN_CB_POPIS = array( 'depo', 'stanica', 'sypka', 'farma', 'bana', 'priemysel', 'cbanka', 'pozicka', 'predaj', 'vozidlo', 'uprava', 'oprava', 'kolok', 'obchod' );

function mytn_cb_tab( $k = '' ) {
	global $wpdb;
	return $wpdb->prefix . 'mytn_cbanka' . $k;
}

/** Tabuľky vzniknú hneď pri prvom načítaní tohto súboru, nečakajú na nové číslo verzie doplnku. */
add_action( 'init', function () {
	if ( 1 !== (int) get_option( 'mytn_cb_db', 0 ) ) {
		update_option( 'mytn_cb_db', 1 );
		mytn_centrala_install();
	}
}, 5 );

/** _popl = poplatok z jedného obchodu, _oznac = transakcie označené pre správcu, stav 0 čaká, 1 vybavená. */
function mytn_centrala_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$c = $wpdb->get_charset_collate();
	dbDelta( 'CREATE TABLE ' . mytn_cb_tab() . " (
  c tinyint(3) unsigned NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat bigint(20) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  den char(10) NOT NULL,
  zar bigint(20) NOT NULL DEFAULT 0,
  PRIMARY KEY  (c),
  KEY hrac (user_id)
) $c;" );
	dbDelta( 'CREATE TABLE ' . mytn_cb_tab( '_popl' ) . " (
  obchod bigint(20) unsigned NOT NULL,
  den char(10) NOT NULL,
  eur bigint(20) NOT NULL,
  PRIMARY KEY  (obchod),
  KEY den (den)
) $c;" );
	dbDelta( 'CREATE TABLE ' . mytn_cb_tab( '_oznac' ) . " (
  pohyb bigint(20) unsigned NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  cas bigint(20) unsigned NOT NULL,
  text varchar(200) NOT NULL DEFAULT '',
  stav tinyint(3) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (pohyb),
  KEY stav (stav,cas)
) $c;" );
}

function mytn_cb_nast() {
	$o = get_option( 'mytn_cbanka_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ) );
	foreach ( MYTN_CB_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

/** Cena jedného dielu. */
function mytn_cb_cena( $n ) {
	return intdiv( $n['cena'], MYTN_CB_DIELY );
}

/** Predané diely, $uid = len tohto hráča. */
function mytn_cb_diely( $uid = 0 ) {
	global $wpdb;
	return (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_cb_tab() . ' WHERE user_id = %d OR %d = 0 ORDER BY cas DESC, c DESC', $uid, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Koľko percent banky hráč vlastní. Používajú to aj misie banky. */
function mytn_cb_ma( $uid ) {
	return $uid > 0 ? count( mytn_cb_diely( $uid ) ) * intdiv( 100, MYTN_CB_DIELY ) : 0;
}

/** Majitelia od najväčšieho podielu: hráč => percentá, pri rovnakom podiele skorší prvý. */
function mytn_cb_majitelia() {
	$o = array();
	foreach ( array_reverse( mytn_cb_diely() ) as $r ) {
		$o[ (int) $r->user_id ] = ( $o[ (int) $r->user_id ] ?? 0 ) + intdiv( 100, MYTN_CB_DIELY );
	}
	arsort( $o );
	return $o;
}

/** Prehľad pre rebríček a správcu, jeden riadok na hráča: user_id, ks percent, plat, cas, zar. */
function mytn_cb_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( $wpdb->prepare( 'SELECT user_id, COUNT(*) * %d ks, SUM(plat) plat, MIN(cas) cas, SUM(zar) zar FROM ' . mytn_cb_tab() . ' GROUP BY user_id ORDER BY ks DESC, cas', intdiv( 100, MYTN_CB_DIELY ) ) ); // phpcs:ignore WordPress.DB
}

// ---------------------------------------------------------------- denná výplata

/** Koľko poplatkov sa majiteľom celej banky vyplatí za deň $den. */
function mytn_cb_poplatky( $den, $n ) {
	global $wpdb;
	return min( $n['strop'], (int) $wpdb->get_var( $wpdb->prepare( 'SELECT SUM(eur) FROM ' . mytn_cb_tab( '_popl' ) . ' WHERE den = %s', $den ) ) ); // phpcs:ignore WordPress.DB
}

/** V transakcii zamkne najprv účet hráča, rovnako ako obchod medzi hráčmi. Predaj, výplata a obchod naraz sa potom navzájom nezablokujú, len počkajú. */
function mytn_cb_zamok( $uid ) {
	global $wpdb;
	$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_profil SET peniaze = peniaze WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
}

/** Vyplatí hráčovi všetky skončené dni, ktoré ešte nedostal. Diely kúpené v ten istý deň idú spolu, deň kúpy sa neráta. $sama = 0: beží v cudzej transakcii, vlastnú neotvorí. Vráti pripísané eurá, pri chybe v cudzej transakcii false. */
function mytn_cb_vyplat( $uid, $sama = 1 ) {
	global $wpdb;
	$t     = mytn_cb_tab();
	$n     = mytn_cb_nast();
	$vcera = mytn_ms_datum( mytn_polnoc( 1 ) );
	$spolu = 0;
	for ( $i = 0; $i < 1000; $i++ ) {
		$d = $wpdb->get_var( $wpdb->prepare( "SELECT MIN(den) FROM $t WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
		if ( ! $d || $d >= $vcera ) {
			break;
		}
		$den = ( new DateTimeImmutable( $d ) )->modify( '+1 day' )->format( 'Y-m-d' );
		$eur = intdiv( $n['vyplata'] + mytn_cb_poplatky( $den, $n ), MYTN_CB_DIELY );
		$sama && $wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB
		$sama && mytn_cb_zamok( $uid );
		$ks = (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET den = %s, zar = zar + %d WHERE user_id = %d AND den = %s", $den, $eur, $uid, $d ) ); // phpcs:ignore WordPress.DB
		$e  = $ks * $eur;
		$ok = $ks > 0 && ( ! $e || mytn_na_ucet( $uid, $e, 'cbanka', 'Výplata z centrálnej banky za ' . mytn_ms_datum( strtotime( $den . ' 12:00 UTC' ) * 1000, 'j. n.' ), 'cbanka-' . $den . '-' . $uid ) );
		$sama && $wpdb->query( $ok ? 'COMMIT' : 'ROLLBACK' ); // phpcs:ignore WordPress.DB
		if ( ! $ok && ! $sama ) {
			return false;
		}
		if ( ! $ok ) { // deň práve vypláca iná požiadavka alebo zlyhala databáza, dokončí to ďalšia hodina
			break;
		}
		$spolu += $e;
	}
	return $spolu;
}

add_action( 'init', function () {
	if ( function_exists( 'wp_next_scheduled' ) && ! wp_next_scheduled( 'mytn_cb_tik' ) ) {
		wp_schedule_event( intdiv( mytn_polnoc( -1 ), 1000 ) + 60, 'hourly', 'mytn_cb_tik' );
	}
} );

/** Každú hodinu, najbližšie minútu po polnoci: výplaty všetkých majiteľov. */
add_action( 'mytn_cb_tik', function () {
	foreach ( array_keys( mytn_cb_majitelia() ) as $u ) {
		mytn_cb_vyplat( $u );
	}
} );

// ---------------------------------------------------------------- obchody medzi hráčmi (includes/obchod.php)

/** Poplatok banky v celých €, len z obchodov s majetkom, z poslaných eur nie. Platí sa, aj keď banku nikto nevlastní. */
function mytn_cb_poplatok( $eur, $q ) {
	return 'eur' === ( $q['druh'] ?? '' ) ? $eur : $eur + (int) round( max( 0, (int) ( $q['cena'] ?? 0 ) ) * mytn_cb_nast()['poplatok'] / 100 );
}
add_filter( 'mytn_obchod_poplatok', 'mytn_cb_poplatok', 10, 2 );

/** Zapíše poplatok k dnešku. Beží v transakcii obchodu, preto tu nesmie byť iná transakcia ani platba; majitelia ho dostanú v dennej výplate. */
function mytn_cb_obchod( $q, $poplatok ) {
	global $wpdb;
	if ( $poplatok > 0 && ! empty( $q['id'] ) ) {
		$wpdb->query( $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_cb_tab( '_popl' ) . ' (obchod, den, eur) VALUES (%d, %s, %d)', $q['id'], mytn_ms_datum( mytn_polnoc() ), $poplatok ) ); // phpcs:ignore WordPress.DB
	}
}
add_action( 'mytn_obchod_hotovy', 'mytn_cb_obchod', 10, 2 );

/** Diely banky, ktoré hráč môže ponúknuť inému hráčovi: len tie, čo má aspoň od času $star. */
function mytn_cb_obchod_ma( $uid, $star ) {
	$M = mytn_cb_diely( $uid );
	$L = array_filter( $M, fn( $r ) => (int) $r->cas <= $star );
	return $M ? array( array( 'vec' => 'cbanka', 'n' => MYTN_CB_MIESTO['n'], 'ks' => count( $L ?: $M ), 'hodnota' => mytn_cb_cena( mytn_cb_nast() ), 'nie' => $L ? '' : 'Podiel v banke máš len krátko, hráčovi ho môžeš predať neskôr.' ) ) : array();
}

/** Prevedie $ks dielov medzi hráčmi v transakcii obchodu. Skončené dni ešte dostane predávajúci, kupujúcemu sa ráta od zajtra. */
function mytn_cb_obchod_presun( $vec, $ks, $od, $komu, $star ) {
	global $wpdb;
	if ( 'cbanka' !== $vec || $ks < 1 || false === mytn_cb_vyplat( $od, 0 ) ) {
		return false;
	}
	$C = array_slice( array_filter( mytn_cb_diely( $od ), fn( $r ) => (int) $r->cas <= $star ), 0, $ks );
	$n = 0;
	foreach ( $C as $r ) {
		$n += (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_cb_tab() . ' SET user_id = %d, cas = %d, den = %s, zar = 0 WHERE c = %d AND user_id = %d', $komu, time(), mytn_ms_datum( mytn_polnoc() ), $r->c, $od ) ); // phpcs:ignore WordPress.DB
	}
	return $n === (int) $ks;
}

add_filter( 'mytn_obchod_druhy', function ( $D ) {
	return (array) $D + array( 'cbanka' => array(
		'n'       => 'Centrálna banka',
		'pct'     => intdiv( 100, MYTN_CB_DIELY ),
		'majetok' => 'mytn_cb_obchod_ma',
		'miesto'  => fn( $vec, $ks, $uid ) => in_array( (int) $uid, mytn_testeri(), true ) ? 'Skúšobný účet banku vlastniť nemôže.' : '',
		'presun'  => 'mytn_cb_obchod_presun',
	) );
} );

// ---------------------------------------------------------------- kúpa a predaj

function mytn_cb_vykup( $plat, $n ) {
	return (int) floor( min( (int) $plat, mytn_cb_cena( $n ) ) * $n['vykup'] / 100 );
}

function mytn_cb_zmaz( $uid, $C ) {
	global $wpdb;
	$o = array();
	foreach ( $C as $c => $plat ) {
		if ( 1 === (int) $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_cb_tab() . ' WHERE c = %d AND user_id = %d', $c, $uid ) ) ) { // phpcs:ignore WordPress.DB
			$o[ $c ] = (int) $plat;
		}
	}
	return $o;
}

/** Kúpi $ks dielov. Vráti true alebo text chyby. */
function mytn_cb_kup( $uid, $ks, $cena ) {
	global $wpdb;
	$n   = mytn_cb_nast();
	$c1  = mytn_cb_cena( $n );
	$nic = 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.';
	if ( ! $n['zap'] ) {
		return 'Kupovanie banky je teraz vypnuté. To, čo máš, ostáva a zarába ďalej.';
	}
	if ( in_array( (int) $uid, mytn_testeri(), true ) ) {
		return 'Skúšobný účet si banku kúpiť nemôže.';
	}
	if ( $ks < 1 || $ks > MYTN_CB_DIELY ) {
		return 'Podiel sa predáva po 25 %.';
	}
	if ( $cena !== $c1 * $ks ) {
		return $ks * 25 . ' % stojí ' . mytn_rv_eur( $c1 * $ks ) . '. Potvrď kúpu znova.';
	}
	if ( function_exists( 'mytn_banka_vyrovnaj' ) ) {
		mytn_banka_vyrovnaj( $uid ); // omeškané splátky pred vlastnou transakciou, aby ju neprerušili
	}
	if ( mytn_profil( $uid )['peniaze'] < $cena ) {
		return 'Na účte nemáš dosť peňazí.';
	}
	mytn_cb_vyplat( $uid );
	$zam = $wpdb->prefix . 'mytn_cbanka';
	if ( '0' === (string) $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, 5)', $zam ) ) ) { // phpcs:ignore WordPress.DB -- kúpy idú po jednej, inak sa pri rovnakých číslach dielov navzájom zablokujú
		return $nic;
	}
	$r = mytn_cb_kup_teraz( $uid, $ks, $cena, $c1, $nic );
	$wpdb->get_var( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $zam ) ); // phpcs:ignore WordPress.DB
	return $r;
}

/** Samotná kúpa pod zámkom: diely a platba v jednej transakcii. */
function mytn_cb_kup_teraz( $uid, $ks, $cena, $c1, $nic ) {
	global $wpdb;
	$C = array();
	$wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB
	mytn_cb_zamok( $uid );
	for ( $c = 1; $c <= MYTN_CB_DIELY && count( $C ) < $ks; $c++ ) {
		$je = $wpdb->query( $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_cb_tab() . ' (c, user_id, plat, cas, den) VALUES (%d, %d, %d, %d, %s)', $c, $uid, $c1, time(), mytn_ms_datum( mytn_polnoc() ) ) ); // phpcs:ignore WordPress.DB
		if ( false === $je ) {
			$wpdb->query( 'ROLLBACK' ); // phpcs:ignore WordPress.DB
			mytn_centrala_install(); // tabuľka po vydaní nevznikla
			return $nic;
		}
		if ( 1 === (int) $je ) {
			$C[ $c ] = $c1;
		}
	}
	if ( count( $C ) === $ks && mytn_zaplat( $uid, $cena, 'cbanka', 'Podiel ' . $ks * 25 . ' %: ' . MYTN_CB_MIESTO['n'] ) ) {
		$wpdb->query( 'COMMIT' ); // phpcs:ignore WordPress.DB
		delete_transient( 'mytn_bohati' );
		return true;
	}
	$wpdb->query( 'ROLLBACK' ); // phpcs:ignore WordPress.DB
	mytn_cb_zmaz( $uid, $C ); // keby platba transakciu prerušila, alebo tabuľka transakcie nevie
	if ( count( $C ) === $ks ) {
		return 'Na účte nemáš dosť peňazí.';
	}
	$v = MYTN_CB_DIELY - count( mytn_cb_diely() );
	return $v >= $ks ? $nic : ( $v > 0 ? 'Voľných je už len ' . $v * 25 . ' %. Nič sme ti nestrhli.' : 'Celá banka je už predaná. Nič sme ti nestrhli.' );
}

/** Predá $ks naposledy kúpených dielov späť hre. Vráti true alebo text chyby. */
function mytn_cb_predaj( $uid, $ks, $cena ) {
	global $wpdb;
	mytn_cb_vyplat( $uid ); // skončené dni patria ešte jemu
	$n = mytn_cb_nast();
	$C = array_slice( array_column( mytn_cb_diely( $uid ), 'plat', 'c' ), 0, max( 0, $ks ), true );
	if ( $ks < 1 || count( $C ) < $ks ) {
		return 'Taký veľký podiel v banke nemáš.';
	}
	$v = array_sum( array_map( fn( $p ) => mytn_cb_vykup( $p, $n ), $C ) );
	if ( $v !== $cena ) {
		return 'Za ' . $ks * 25 . ' % dostaneš ' . mytn_rv_eur( $v ) . '. Potvrď predaj znova.';
	}
	$wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB
	mytn_cb_zamok( $uid );
	$ok = count( mytn_cb_zmaz( $uid, $C ) ) === $ks && ( ! $v || mytn_na_ucet( $uid, $v, 'cbanka', 'Predaj podielu ' . $ks * 25 . ' %: ' . MYTN_CB_MIESTO['n'] ) );
	$wpdb->query( $ok ? 'COMMIT' : 'ROLLBACK' ); // phpcs:ignore WordPress.DB
	delete_transient( 'mytn_bohati' );
	return $ok ? true : 'Predaj sa nepodarilo uložiť. Skús to o chvíľu znova.';
}

/** Stav pre hráča: v = majitelia [ meno, ja, percentá ], ja = moje percentá, den = čo dostanem za deň istého, popl = moja časť včerajších poplatkov, vykup = koľko dostanem za 1, 2… diely. */
function mytn_cb_stav( $uid ) {
	mytn_cb_vyplat( $uid );
	$n = mytn_cb_nast();
	$V = mytn_cb_majitelia();
	$M = mytn_cb_diely( $uid );
	$o = array();
	$s = 0;
	foreach ( $M as $r ) {
		$s  += mytn_cb_vykup( $r->plat, $n );
		$o[] = $s;
	}
	$V && cache_users( array_keys( $V ) );
	$p = mytn_cb_poplatky( mytn_ms_datum( mytn_polnoc( 1 ) ), $n );
	return MYTN_CB_MIESTO + array(
		'zap'      => $n['zap'],
		'cena'     => mytn_cb_cena( $n ),
		'vyplata'  => intdiv( $n['vyplata'], MYTN_CB_DIELY ),
		'strop'    => intdiv( $n['strop'], MYTN_CB_DIELY ),
		'poplatok' => $n['poplatok'],
		'vykupp'   => $n['vykup'],
		'volne'    => 100 - (int) array_sum( $V ),
		'v'        => array_map( fn( $u, $k ) => array( mytn_biz_tajne( $uid ) && $u !== (int) $uid ? MYTN_BIZ_INY : ( mytn_text_von( mytn_meno( $u ), 40 ) ?: 'Hráč' ), $u === (int) $uid, $k ), array_keys( $V ), $V ),
		'ja'       => count( $M ) * 25,
		'cas'      => $M ? (int) min( array_column( $M, 'cas' ) ) : 0,
		'plat'     => (int) array_sum( array_column( $M, 'plat' ) ),
		'zar'      => (int) array_sum( array_column( $M, 'zar' ) ),
		'popl'     => count( $M ) * intdiv( $p, MYTN_CB_DIELY ),
		'vykup'    => $o,
		'misie'    => function_exists( 'mytn_cb_misie' ) ? mytn_cb_misie() : array(),
	);
}

// ---------------------------------------------------------------- prehľad transakcií

/** Čísla hráčov, ktorých zobrazené meno obsahuje $t. Porovnáva sa meno, ktoré vidia hráči, aby sa hľadaním nedal zistiť e-mail. */
function mytn_cb_hladaj( $t ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT p.user_id FROM {$wpdb->prefix}mytn_profil p JOIN {$wpdb->users} u ON u.ID = p.user_id WHERE u.display_name LIKE %s ORDER BY p.user_id LIMIT 500", '%' . $wpdb->esc_like( $t ) . '%' ) ) as $u ) { // phpcs:ignore WordPress.DB
		if ( false !== mb_stripos( mytn_text_von( mytn_meno( (int) $u ), 40 ), $t ) ) {
			$o[] = (int) $u;
		}
	}
	return $o;
}

/**
 * Jedna strana všetkých pohybov v hre od najnovšieho. $f: meno, druh, smer ( plus | minus ), od najmenšia suma, pred = číslo posledného pohybu predošlej strany.
 * l = [ id, čas v ms, hráč, druh, suma, podrobnosti, označená ], dalej = číslo pre ďalšiu stranu alebo 0. Volať len po overení mytn_cb_ma().
 */
function mytn_cb_transakcie( $f ) {
	global $wpdb;
	$t = mb_substr( trim( sanitize_text_field( is_string( $f['meno'] ?? null ) ? $f['meno'] : '' ) ), 0, 40 );
	$k = "p.user_id > 0 AND p.suma <> 0" . mytn_bez_testerov( 'p.user_id' );
	if ( '' !== $t ) {
		$U = mytn_cb_hladaj( $t );
		if ( ! $U ) {
			return array( 'l' => array(), 'dalej' => 0 );
		}
		$k .= ' AND p.user_id IN (' . implode( ',', $U ) . ')';
	}
	if ( is_string( $f['druh'] ?? null ) && isset( MYTN_POHYB_DRUH[ $f['druh'] ] ) ) {
		$k .= $wpdb->prepare( ' AND p.druh = %s', $f['druh'] );
	}
	$s  = $f['smer'] ?? '';
	$k .= 'plus' === $s ? ' AND p.suma > 0' : ( 'minus' === $s ? ' AND p.suma < 0' : '' );
	$od = mytn_cele( $f['od'] ?? 0, 0, 1000000000 );
	$k .= $od ? $wpdb->prepare( ' AND ABS(p.suma) >= %d', $od ) : '';
	$pr = mytn_cele( $f['pred'] ?? 0, 0, PHP_INT_MAX );
	$k .= $pr ? $wpdb->prepare( ' AND p.id < %d', $pr ) : '';
	$L  = (array) $wpdb->get_results( "SELECT p.id, p.user_id, p.cas, p.druh, p.suma, p.popis, o.pohyb FROM {$wpdb->prefix}mytn_pohyby p LEFT JOIN " . mytn_cb_tab( '_oznac' ) . " o ON o.pohyb = p.id WHERE $k ORDER BY p.id DESC LIMIT " . ( MYTN_CB_STRANA + 1 ) ); // phpcs:ignore WordPress.DB -- časti podmienky sú pripravené vyššie
	$v  = count( $L ) > MYTN_CB_STRANA;
	$L  = array_slice( $L, 0, MYTN_CB_STRANA );
	$L && cache_users( array_unique( array_map( 'intval', array_column( $L, 'user_id' ) ) ) );
	return array(
		'l'     => array_map( fn( $r ) => array( (int) $r->id, (int) $r->cas, mytn_text_von( mytn_meno( (int) $r->user_id ), 40 ) ?: 'Hráč', $r->druh, (int) $r->suma, in_array( $r->druh, MYTN_CB_POPIS, true ) ? (string) $r->popis : '', null === $r->pohyb ? 0 : 1 ), $L ),
		'dalej' => $v ? (int) end( $L )->id : 0,
	);
}

/** Označí pohyb pre správcu. Vráti true alebo text chyby. */
function mytn_cb_oznac( $uid, $id, $text ) {
	global $wpdb;
	$t = mytn_cb_tab( '_oznac' );
	if ( ! $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_pohyby WHERE id = %d AND user_id > 0" . mytn_bez_testerov(), $id ) ) ) { // phpcs:ignore WordPress.DB
		return 'Táto transakcia neexistuje.';
	}
	if ( (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM $t WHERE user_id = %d AND cas >= %d", $uid, intdiv( mytn_polnoc(), 1000 ) ) ) >= MYTN_CB_ZNACIEK ) { // phpcs:ignore WordPress.DB
		return 'Dnes si už označil ' . MYTN_CB_ZNACIEK . ' transakcií, viac môžeš zajtra.';
	}
	$ok = $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (pohyb, user_id, cas, text) VALUES (%d, %d, %d, %s)", $id, $uid, time(), mb_substr( sanitize_text_field( $text ), 0, 200 ) ) ); // phpcs:ignore WordPress.DB
	return false === $ok ? 'Označenie sa nepodarilo uložiť. Skús to o chvíľu znova.' : true; // už označená je tiež v poriadku
}

function mytn_cb_rest( WP_REST_Request $q ) {
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$c   = fn( $k ) => is_int( $in[ $k ] ?? null ) ? $in[ $k ] : -1;
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'centrala', $x, array( 'status' => $s ) );
	if ( 'stav' === $a ) {
		return mytn_cb_stav( $uid );
	}
	if ( in_array( $a, array( 'prehlad', 'oznac' ), true ) ) {
		if ( ! mytn_cb_ma( $uid ) ) { // rozhoduje server pri každej žiadosti, po predaji prístup hneď končí
			return $zle( 'Transakcie vidia len majitelia centrálnej banky.', 403 );
		}
		if ( 'prehlad' === $a ) {
			return mytn_cb_transakcie( $in ) + ( empty( $in['pred'] ) ? array( 'druhy' => MYTN_POHYB_DRUH ) : array() );
		}
		$r = mytn_cb_oznac( $uid, $c( 'id' ), is_string( $in['text'] ?? null ) ? $in['text'] : '' );
		return true === $r ? array( 'ok' => 1 ) : $zle( $r );
	}
	$r = 'kup' === $a ? mytn_cb_kup( $uid, $c( 'ks' ), $c( 'cena' ) ) : ( 'predaj' === $a ? mytn_cb_predaj( $uid, $c( 'ks' ), $c( 'cena' ) ) : 'Neznáma akcia.' );
	return true === $r ? mytn_cb_stav( $uid ) + array( 'profil' => mytn_profil( $uid ) ) + ( function_exists( 'mytn_cb_misie' ) ? mytn_zlato_ponuka( $uid ) : array() ) : $zle( $r );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/centrala', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => 'mytn_cb_rest' ) );
} );

add_action( 'deleted_user', function ( $uid ) { // podiel zmazaného hráča je znova voľný
	global $wpdb;
	$wpdb->delete( mytn_cb_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( mytn_cb_tab( '_oznac' ), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );
