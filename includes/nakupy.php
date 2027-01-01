<?php
/**
 * My Trains: história nákupov v Mojom biznise a kto čo vlastní teraz. Kreslí ju src/nakupy.js, správca ju číta tými istými funkciami mytn_nakupy() a mytn_nakupy_majetok().
 * Tabuľka mytn_nakupy: co = kup, predaj, obchod (medzi hráčmi), prevod, odober, vratit (zásahy správcu), storno (vrátená platba, nikdy sa neukazuje); druh ako v mytn_boh_majetok(); vec = kľúč majetku alebo ''; ks = percentá stanice a banky alebo kusy vozidiel;
 * eur je vždy kladné; uid = komu sa zápis týka, pri obchode a prevode nový majiteľ; od = predošlý majiteľ alebo 0; cas v sekundách, 0 = dátum sa nevie.
 * Nič sa do nej nezapisuje priamo. Pred čítaním sa sama doplní z pohybov na účtoch, z obchodov medzi hráčmi a zo záznamu zásahov správcu, preto sú v nej aj nákupy spred jej vzniku. Kľúč raz nepustí ten istý zápis druhýkrát.
 * Nový druh majetku: texty pohybov „Kúpa: názov“ a „Predaj: názov“ rozozná sama, stačí doplniť MYTN_NAK_DRUH a mytn_nak_kluce().
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_NAK_DRUH   = array( 'depo' => 'Vlastné depo', 'stanica' => 'Podiely v staniciach', 'priemysel' => 'Priemyselné podniky', 'sypka' => 'Obilné silá', 'farma' => 'Farmy', 'letisko' => 'Letiská', 'kupalisko' => 'Kúpaliská a aquaparky', 'rdepo' => 'Rušňové depá', 'urad' => 'Dopravný úrad', 'psych' => 'Vyšetrovňa rušňovodičov', 'stadion' => 'Futbalové štadióny', 'bana' => 'Zlaté bane', 'kupele' => 'Kúpele', 'cbanka' => 'Centrálna banka', 'vozidlo' => 'Rušne a vozne' );
const MYTN_NAK_STRANA = 40;
const MYTN_NAK_PRESAH = 300; // sekúnd: posledné pohyby sa čítajú znova, lebo súbežný nákup sa môže potvrdiť neskôr ako novší

function mytn_nak_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_nakupy';
}

function mytn_nakupy_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( 'CREATE TABLE ' . mytn_nak_tab() . " (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  co varchar(8) NOT NULL,
  druh varchar(12) NOT NULL,
  vec varchar(60) NOT NULL DEFAULT '',
  nazov varchar(120) NOT NULL DEFAULT '',
  ks int(11) NOT NULL DEFAULT 1,
  eur bigint(20) NOT NULL DEFAULT 0,
  uid bigint(20) unsigned NOT NULL,
  od bigint(20) unsigned NOT NULL DEFAULT 0,
  raz varchar(40) NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY raz (raz),
  KEY cas (cas),
  KEY uid (uid,cas),
  KEY od (od,cas)
) {$wpdb->get_charset_collate()};" );
}

// ---------------------------------------------------------------- dopĺňanie

/** Názov majetku tak, ako stojí v pohyboch => jeho kľúč, podľa druhu. */
function mytn_nak_kluce() {
	$n = fn( $M ) => array_flip( array_map( fn( $q ) => $q['n'], $M ) );
	return array(
		'depo'      => $n( mytn_poz_miesta() ),
		'farma'     => $n( MYTN_FARMY ),
		'bana'      => $n( MYTN_BANE ),
		'priemysel' => $n( mytn_prm_miesta() ),
		'letisko'   => $n( mytn_let_vsetky() ),
		'kupalisko' => $n( MYTN_KUPALISKA ),
		'rdepo'     => $n( mytn_rdepa() ),
		'urad'      => $n( MYTN_URAD ),
		'psych'     => $n( MYTN_PSYCH ),
		'stadion'   => $n( MYTN_STADIONY ),
		'kupele'    => $n( MYTN_KUP_MIEST ),
		'cbanka'    => array( MYTN_CB_MIESTO['n'] => 'cbanka' ),
	);
}

/** Názov majetku podľa kľúča, taký istý vo všetkých zápisoch. */
function mytn_nak_nazov( $druh, $vec, $inak = '' ) {
	static $K = null;
	$K = $K ?? array_map( 'array_flip', mytn_nak_kluce() );
	if ( 'sypka' === $druh ) {
		return 'Silo ' . $vec;
	}
	if ( 'stadion' === $druh && isset( MYTN_STADIONY[ $vec ] ) ) {
		return MYTN_STADIONY[ $vec ]['n'] . ', ' . MYTN_STADIONY[ $vec ]['m'];
	}
	return (string) ( $K[ $druh ][ $vec ] ?? ( '' !== $inak ? $inak : $vec ) );
}

function mytn_nak_vloz( $z ) {
	global $wpdb;
	$z += array( 'vec' => '', 'ks' => 1, 'eur' => 0, 'od' => 0 );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_nak_tab() . ' (cas, co, druh, vec, nazov, ks, eur, uid, od, raz) VALUES (%d, %s, %s, %s, %s, %d, %d, %d, %d, %s)', $z['cas'], $z['co'], $z['druh'], mb_substr( $z['vec'], 0, 60 ), mb_substr( $z['nazov'], 0, 120 ), $z['ks'], abs( $z['eur'] ), $z['uid'], $z['od'], $z['raz'] ) ); // phpcs:ignore WordPress.DB
}

/** Rozozná v pohybe na účte nákup alebo predaj majetku: array( co, druh, vec, nazov, ks ), inak null. */
function mytn_nak_z_pohybu( $druh, $suma, $popis, $K, $V ) {
	$co = $suma < 0 ? 'kup' : 'predaj';
	if ( ( 'vozidlo' === $druh && $suma < 0 ) || ( 'predaj' === $druh && $suma > 0 ) ) {
		if ( ! preg_match( '/^(Rušeň|Vozeň) (.+?)(?:, (\d+) ks)?$/u', $popis, $m ) ) {
			return null;
		}
		$t = $V[ 'Rušeň' === $m[1] ? 'r' : 'v' ][ $m[2] ] ?? array( $m[2], $m[1] . ' ' . $m[2] );
		return array( 'co' => $co, 'druh' => 'vozidlo', 'vec' => $t[0], 'nazov' => $t[1], 'ks' => (int) ( $m[3] ?? 1 ) );
	}
	if ( ! isset( MYTN_NAK_DRUH[ $druh ] ) || 'vozidlo' === $druh ) {
		return null;
	}
	if ( 'depo' === $druh ) {
		$n = array( 'Stavba v depe' => 'Stavba v depe', 'Zbúrané v depe' => 'Zbúraná stavba v depe', 'Predaj depa' => 'Vlastné depo aj so stavbami' )[ $popis ] ?? '';
		if ( '' === $n && ! preg_match( '/^Pozemok (.+)$/u', $popis, $m ) ) {
			return null;
		}
		return array( 'co' => $co, 'druh' => 'depo', 'vec' => '' === $n ? (string) ( $K['depo'][ $m[1] ] ?? '' ) : '', 'nazov' => '' === $n ? 'Pozemok ' . $m[1] : $n, 'ks' => 1 );
	}
	if ( ! preg_match( $suma < 0 ? '/^(?:Podiel (?:(\d+) %|s misiami)|Kúpa farmy|Kúpa(?: [^:]+)?):? (.+)$/u' : '/^Predaj(?: podielu (\d+) %| [^:]+)?: (.+)$/u', $popis, $m ) ) {
		return null;
	}
	$vec = in_array( $druh, array( 'stanica', 'sypka' ), true ) ? $m[2] : (string) ( $K[ $druh ][ $m[2] ] ?? '' );
	return array( 'co' => $co, 'druh' => $druh, 'vec' => $vec, 'nazov' => '' === $vec ? $m[2] : mytn_nak_nazov( $druh, $vec ), 'ks' => max( 1, (int) $m[1] ) );
}

/** Doplní zápisy, ktoré od posledného čítania pribudli. */
function mytn_nakupy_dopln() {
	global $wpdb;
	$t = mytn_nak_tab();
	$s = get_option( 'mytn_nakupy_po' );
	$s = ( is_array( $s ) ? $s : array() ) + array( 'p' => 0, 'o' => 0, 'v' => 0, 'z' => 0 );
	if ( ! $s['z'] && $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $wpdb->esc_like( $t ) ) ) !== $t ) { // phpcs:ignore WordPress.DB
		mytn_nakupy_install();
	}
	$teraz = time();
	$K     = mytn_nak_kluce();
	$V     = array();
	foreach ( mytn_cennik() as $r => $C ) {
		foreach ( $C as $typ => $q ) {
			$V[ $r ][ strtoupper( $typ ) ] = array( (string) $typ, (string) ( $q['n'] ?? $typ ) );
		}
	}
	// phpcs:disable WordPress.DB -- vlastné tabuľky
	$P   = $wpdb->prefix . 'mytn_pohyby';
	$po  = (int) $s['p'];
	$ist = $po; // po tento pohyb je všetko isto potvrdené
	do {
		$L = (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, user_id, cas, druh, suma, popis FROM $P WHERE id > %d AND suma <> 0 AND (popis LIKE %s OR popis LIKE %s OR popis LIKE %s OR popis LIKE %s OR popis LIKE %s OR popis LIKE %s OR popis LIKE %s OR popis LIKE %s OR popis LIKE %s) ORDER BY id LIMIT 1000", $po, 'Kúpa%', 'Predaj%', 'Podiel%', 'Pozemok %', 'Rušeň %', 'Vozeň %', 'Stavba v depe', 'Zbúrané v depe', 'Vrátená platba za stavbu' ) );
		foreach ( $L as $r ) {
			$po = (int) $r->id;
			$z  = array( 'cas' => intdiv( (int) $r->cas, 1000 ), 'uid' => (int) $r->user_id, 'eur' => (int) $r->suma, 'raz' => 'p' . $po );
			if ( 'depo' === $r->druh && 'Vrátená platba za stavbu' === $r->popis ) { // stavba sa nepodarila: vrátená platba zruší svoj nákup, a to len raz
				if ( mytn_nak_vloz( array( 'co' => 'storno', 'druh' => 'depo', 'nazov' => $r->popis ) + $z ) ) {
					$i = $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $t WHERE uid = %d AND druh = 'depo' AND co = 'kup' AND nazov = 'Stavba v depe' AND eur = %d ORDER BY id DESC LIMIT 1", $r->user_id, $r->suma ) );
					$i && $wpdb->update( $t, array( 'co' => 'storno' ), array( 'id' => (int) $i ) );
				}
				continue;
			}
			$q = mytn_nak_z_pohybu( $r->druh, (int) $r->suma, (string) $r->popis, $K, $V );
			$q && mytn_nak_vloz( $q + $z );
		}
	} while ( count( $L ) === 1000 );
	$ist = max( $ist, (int) $wpdb->get_var( $wpdb->prepare( "SELECT MAX(id) FROM $P WHERE id > %d AND cas < %d", $ist, ( $teraz - MYTN_NAK_PRESAH ) * 1000 ) ) );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_obch_tab() . " WHERE stav = 'hotova' AND druh <> 'eur' AND plati > 0 AND dostane > 0 AND koniec >= %d", $s['o'] ) ) as $r ) {
		$x = 'vozidlo' === $r->druh ? '' : (string) $r->vec; // číslo vozidla nie je jeho typ
		mytn_nak_vloz( array( 'cas' => (int) $r->koniec, 'co' => 'obchod', 'druh' => $r->druh, 'vec' => $x, 'nazov' => '' === $x ? $r->popis : mytn_nak_nazov( $r->druh, $x, $r->popis ), 'ks' => (int) $r->ks, 'eur' => (int) $r->cena, 'uid' => (int) $r->plati, 'od' => (int) $r->dostane, 'raz' => 'o' . $r->id ) );
	}
	foreach ( function_exists( 'mytn_vlast_tab' ) ? (array) $wpdb->get_results( $wpdb->prepare( 'SELECT id, cas, typ, kde, od, komu, co, popis, eur FROM ' . mytn_vlast_tab() . " WHERE co IN ('prevod', 'odober', 'vratit') AND cas >= %d", $s['v'] ) ) : array() as $r ) {
		$d = 'podiel' === $r->typ ? 'stanica' : $r->typ;
		$x = 'cbanka' === $d ? 'cbanka' : ( in_array( $d, array( 'stanica', 'sypka', 'vozidlo' ), true ) ? $r->kde : (string) ( $K[ $d ][ $r->kde ] ?? '' ) );
		foreach ( '' === $x ? $K[ $d ] ?? array() : array() as $men => $k ) { // pri podnikoch je v stĺpci kde stanica a názov stojí na konci popisu
			$x = str_ends_with( $r->popis, (string) $men ) ? (string) $k : $x;
		}
		$n    = 'depo' === $d ? 'Vlastné depo, ' . $r->kde : ( 'vozidlo' === $d ? preg_replace( '/^Vozidlo /u', '', $r->popis ) : mytn_nak_nazov( $d, $x, 'stanica' === $d ? '' : $r->popis ) );
		$ks   = in_array( $d, array( 'stanica', 'cbanka' ), true ) && preg_match( '/^(\d+) %/', $r->popis, $m ) ? (int) $m[1] : 1;
		$komu = 'prevod' === $r->co && $r->komu ? (int) $r->komu : 0;
		mytn_nak_vloz( array( 'cas' => intdiv( (int) $r->cas, 1000 ), 'co' => $r->co, 'druh' => $d, 'vec' => $x, 'nazov' => $n, 'ks' => $ks, 'eur' => (int) $r->eur, 'uid' => $komu ? $komu : (int) $r->od, 'od' => $komu ? (int) $r->od : 0, 'raz' => 'v' . $r->id ) );
	}
	if ( ! $s['z'] ) {
		mytn_nak_stare( (int) get_option( 'mytn_pohyby_od', 0 ) );
	}
	// phpcs:enable
	$n = array( 'p' => $ist, 'o' => $teraz - MYTN_NAK_PRESAH, 'v' => ( $teraz - MYTN_NAK_PRESAH ) * 1000, 'z' => 1 );
	if ( '' === (string) $wpdb->last_error && ( $n['p'] !== (int) $s['p'] || ! $s['z'] || $n['o'] - (int) $s['o'] > 3600 ) ) {
		update_option( 'mytn_nakupy_po', $n, false );
	}
}

/** Raz: majetok kúpený skôr, ako hra začala zapisovať pohyby ($od v ms). Dátum a cena sú z tabuľky majetku; kde dátum chýba, ostane 0. Čo hráč medzitým predal, sa už zistiť nedá. */
function mytn_nak_stare( $od ) {
	global $wpdb;
	$daj = function ( $druh, $vec, $nazov, $uid, $plat, $cas, $ks = 1 ) use ( $od ) {
		$cas = (int) $cas > 1500000000 ? (int) $cas : 0;
		if ( $plat > 0 && $cas * 1000 < $od ) {
			mytn_nak_vloz( array( 'cas' => $cas, 'co' => 'kup', 'druh' => $druh, 'vec' => $vec, 'nazov' => $nazov, 'ks' => $ks, 'eur' => (int) $plat, 'uid' => (int) $uid, 'raz' => 's' . md5( "$druh|$vec|$uid|$cas" ) ) );
		}
	};
	// phpcs:disable WordPress.DB
	foreach ( (array) $wpdb->get_results( 'SELECT poz, user_id, plat, cas FROM ' . mytn_poz_tab() . " WHERE druh = 'depo'" ) as $r ) {
		$daj( 'depo', $r->poz, 'Pozemok ' . ( mytn_poz_miesta()[ $r->poz ]['n'] ?? $r->poz ), $r->user_id, $r->plat, $r->cas );
	}
	foreach ( (array) $wpdb->get_results( 'SELECT st, user_id, cas, COUNT(*) ks, SUM(plat) plat FROM ' . mytn_pod_tab() . ' GROUP BY st, user_id, cas' ) as $r ) {
		$daj( 'stanica', $r->st, $r->st, $r->user_id, $r->plat, $r->cas, (int) $r->ks );
	}
	foreach ( array( 'sypka' => array( mytn_syp_prehlad(), 'st' ), 'farma' => array( mytn_far_prehlad(), 'farma' ), 'bana' => array( mytn_ban_prehlad(), 'bana' ), 'priemysel' => array( mytn_prm_prehlad(), 'podnik' ), 'letisko' => array( mytn_let_prehlad(), 'letisko' ), 'kupalisko' => array( mytn_kpa_prehlad(), 'kupalisko' ), 'rdepo' => array( mytn_rdp_prehlad(), 'rdepo' ), 'urad' => array( mytn_ur_prehlad(), 'urad' ), 'psych' => array( mytn_psych_prehlad(), 'budova' ), 'stadion' => array( mytn_sta_prehlad(), 'stadion' ), 'kupele' => array( mytn_kup_prehlad(), 'kupele' ) ) as $d => $q ) {
		foreach ( $q[0] as $r ) {
			$daj( $d, (string) $r->{$q[1]}, mytn_nak_nazov( $d, (string) $r->{$q[1]} ), $r->user_id, $r->plat, $r->cas );
		}
	}
	$c = mytn_cennik();
	foreach ( (array) $wpdb->get_results( "SELECT user_id, rusen, typ, cas, COUNT(*) ks, SUM(cena) plat FROM {$wpdb->prefix}mytn_garaz GROUP BY user_id, rusen, typ, cas" ) as $r ) {
		$daj( 'vozidlo', $r->typ, $c[ $r->rusen ? 'r' : 'v' ][ $r->typ ]['n'] ?? $r->typ, $r->user_id, $r->plat, $r->cas, (int) $r->ks );
	}
	// phpcs:enable
}

// ---------------------------------------------------------------- čítanie

/** Má hráč tento druh majetku vidieť? Kúpele, kým nie sú zapnuté, nie. */
function mytn_nak_druhy( $spravca = false ) {
	return $spravca || ( function_exists( 'mytn_kup_zap' ) && mytn_kup_zap() ) ? MYTN_NAK_DRUH : array_diff_key( MYTN_NAK_DRUH, array( 'kupele' => 1 ) );
}

/** Herné meno; zmazaný účet meno nemá. */
function mytn_nak_meno( $uid ) {
	return get_userdata( (int) $uid ) ? ( mytn_text_von( mytn_meno( (int) $uid ), 40 ) ?: 'Hráč' ) : 'Zrušený účet';
}

/** Čísla hráčov, ktorí v histórii sú => herné meno, podľa abecedy. */
function mytn_nakupy_hraci( $spravca = false ) {
	global $wpdb;
	$t = mytn_nak_tab();
	$T = $spravca ? array() : mytn_testeri();
	$I = array_diff( array_map( 'intval', (array) $wpdb->get_col( "SELECT uid FROM $t UNION SELECT od FROM $t WHERE od > 0" ) ), $T ); // phpcs:ignore WordPress.DB
	$I && cache_users( $I );
	$o = array();
	foreach ( $I as $u ) {
		$o[ $u ] = mytn_nak_meno( $u );
	}
	uasort( $o, fn( $a, $b ) => strcoll( mb_strtolower( $a ), mb_strtolower( $b ) ) );
	return $o;
}

/**
 * História od najnovšieho, zápisy bez dátumu sú na konci. $f: hrac = číslo alebo čísla hráčov (kúpil aj predal), druh, co, q = text v názve majetku alebo v mene hráča, str = strana od 1, na = riadkov na stranu, spravca = aj skúšobné účty a vypnuté kúpele.
 * Vráti array( n => počet spolu, r => riadky tabuľky ).
 */
function mytn_nakupy( $f = array() ) {
	global $wpdb;
	mytn_nakupy_dopln();
	$t = mytn_nak_tab();
	$S = ! empty( $f['spravca'] );
	$D = array_keys( mytn_nak_druhy( $S ) );
	$w = "co <> 'storno' AND druh IN ('" . implode( "','", $D ) . "')" . ( $S ? '' : mytn_bez_testerov( 'uid' ) . mytn_bez_testerov( 'od' ) );
	if ( ! empty( $f['druh'] ) ) {
		$w .= $wpdb->prepare( ' AND druh = %s', $f['druh'] );
	}
	if ( ! empty( $f['co'] ) ) {
		$w .= $wpdb->prepare( ' AND co = %s', $f['co'] );
	}
	if ( isset( $f['hrac'] ) && array() !== $f['hrac'] && ! $f['hrac'] ) {
		unset( $f['hrac'] );
	}
	if ( isset( $f['hrac'] ) ) {
		$i  = implode( ',', array_map( 'intval', (array) $f['hrac'] ) ) ?: '0';
		$w .= " AND (uid IN ($i) OR (od > 0 AND od IN ($i)))";
	}
	$q = trim( (string) ( $f['q'] ?? '' ) );
	if ( '' !== $q ) {
		$m  = remove_accents( mb_strtolower( $q ) );
		$i  = implode( ',', array_keys( array_filter( mytn_nakupy_hraci( $S ), fn( $n ) => str_contains( remove_accents( mb_strtolower( $n ) ), $m ) ) ) ) ?: '0';
		$w .= $wpdb->prepare( ' AND (nazov LIKE %s', '%' . $wpdb->esc_like( $q ) . '%' ) . " OR uid IN ($i) OR (od > 0 AND od IN ($i)))";
	}
	$na = max( 1, min( 500, (int) ( $f['na'] ?? MYTN_NAK_STRANA ) ) );
	// phpcs:disable WordPress.DB -- podmienka je poskladaná z čísel a prepare()
	return array(
		'n' => (int) $wpdb->get_var( "SELECT COUNT(*) FROM $t WHERE $w" ),
		'r' => (array) $wpdb->get_results( "SELECT * FROM $t WHERE $w ORDER BY cas DESC, id DESC LIMIT $na OFFSET " . ( max( 1, (int) ( $f['str'] ?? 1 ) ) - 1 ) * $na ),
	);
	// phpcs:enable
}

/** Kto čo vlastní teraz: riadky array( druh, vec, n názov, v => array( array( uid, ks, plat, cas od kedy, 0 = nevie sa ) ) od najväčšieho podielu ), podľa názvu. Vychádza z tých istých riadkov ako karta Hráči. */
function mytn_nakupy_majetok( $spravca = false ) {
	$o = array();
	$D = mytn_nak_druhy( $spravca );
	$T = $spravca ? array() : mytn_testeri();
	foreach ( mytn_boh_majetok() as $u => $M ) {
		foreach ( in_array( $u, $T, true ) || ( ! $spravca && ! get_userdata( $u ) ) ? array() : $M as $q ) {
			if ( ! isset( $D[ $q[0] ] ) ) {
				continue;
			}
			$k             = $q[0] . '|' . ( 'vozidlo' === $q[0] ? $q[1] : $q[2] );
			$o[ $k ]       = $o[ $k ] ?? array( 'druh' => $q[0], 'vec' => $q[2], 'n' => $q[1], 'v' => array() );
			$o[ $k ]['v'][] = array( $u, 'farma' === $q[0] ? 0 : $q[3], $q[4], $q[6] ?? 0 );
		}
	}
	$por = array_flip( array_keys( MYTN_NAK_DRUH ) );
	foreach ( $o as &$q ) {
		usort( $q['v'], fn( $a, $b ) => array( $b[1], $b[2], $a[0] ) <=> array( $a[1], $a[2], $b[0] ) );
	}
	unset( $q );
	usort( $o, fn( $a, $b ) => array( $por[ $a['druh'] ], remove_accents( $a['n'] ) ) <=> array( $por[ $b['druh'] ], remove_accents( $b['n'] ) ) );
	return $o;
}

// ---------------------------------------------------------------- pre hru

/** Von idú len herné mená, čísla hráčov nikdy. $in: co = hist alebo maj, q, hrac = herné meno alebo *ja, druh, str. */
function mytn_nakupy_rest( $rq ) {
	$uid = get_current_user_id();
	$in  = json_decode( $rq->get_body(), true );
	$t   = fn( $k, $n ) => is_array( $in ) && is_string( $in[ $k ] ?? null ) ? mb_substr( sanitize_text_field( $in[ $k ] ), 0, $n ) : '';
	$men = array();
	$taj = mytn_biz_tajne( $uid ); // kto čo vlastní, vidí len správca: hráč dostane len svoje riadky a cudzie meno nikdy
	$kto = function ( $u ) use ( &$men, $taj, $uid ) {
		return $men[ $u ] = $men[ $u ] ?? ( $taj && (int) $u !== $uid ? MYTN_BIZ_INY : mytn_nak_meno( $u ) );
	};
	if ( 'maj' === $t( 'co', 8 ) ) {
		$M = mytn_nakupy_majetok();
		if ( $taj ) {
			$M = array_values( array_filter( array_map( fn( $q ) => array( 'v' => array_values( array_filter( $q['v'], fn( $v ) => (int) $v[0] === $uid ) ) ) + $q, $M ), fn( $q ) => $q['v'] ) );
		}
		$I = array_values( array_unique( array_merge( array(), ...array_map( fn( $q ) => array_column( $q['v'], 0 ), $M ) ) ) );
		$I && cache_users( $I );
		return array( 'tajne' => $taj ? 1 : 0, 'druhy' => mytn_nak_druhy(), 'l' => array_map( fn( $q ) => array( $q['druh'], $q['vec'], $q['n'], array_map( fn( $v ) => array( $kto( $v[0] ), $v[1], $v[2], $v[3], $v[0] === $uid ? 1 : 0 ), $q['v'] ) ), $M ) );
	}
	$f = array( 'q' => $t( 'q', 60 ), 'druh' => $t( 'druh', 12 ), 'str' => max( 1, (int) ( $in['str'] ?? 1 ) ) );
	$h = $t( 'hrac', 40 );
	if ( '' !== $h ) {
		$f['hrac'] = '*ja' === $h ? array( $uid ) : array_keys( mytn_nakupy_hraci(), $h, true );
	}
	if ( $taj ) {
		$f['hrac'] = array( $uid );
	}
	$r = mytn_nakupy( $f );
	$H = $taj ? array() : mytn_nakupy_hraci();
	return array(
		'n'     => $r['n'],
		'tajne' => $taj ? 1 : 0,
		'na'    => MYTN_NAK_STRANA,
		'druhy' => mytn_nak_druhy(),
		'hraci' => array_values( array_unique( array_filter( $H, fn( $u ) => $u !== $uid, ARRAY_FILTER_USE_KEY ) ) ),
		'r'     => array_map( fn( $q ) => array( 't' => (int) $q->cas, 'co' => $q->co, 'k' => $q->druh, 'n' => $q->nazov, 'ks' => (int) $q->ks, 'eur' => (int) $q->eur, 'm' => $kto( (int) $q->uid ), 'od' => $q->od ? $kto( (int) $q->od ) : '', 'ja' => (int) $q->uid === $uid ? 1 : ( (int) $q->od === $uid ? 2 : 0 ) ), $r['r'] ),
	);
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/nakupy', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => 'mytn_nakupy_rest' ) );
} );
