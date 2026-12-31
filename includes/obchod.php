<?php
/**
 * My Trains: obchodovanie medzi hráčmi v Mojom biznise a posielanie herných eur. Kreslí ho src/obchod.js, stropy mení správca v includes/admin-obchod.php.
 * Každý prevod majetku aj peňazí medzi hráčmi ide cez jednu funkciu mytn_obchod_prevod(): jedna transakcia, zámok na oboch hráčoch, buď sa stane všetko, alebo nič.
 * Na prevod sa napája centrálna banka: filter mytn_obchod_smie (text = zákaz), filter mytn_obchod_poplatok (€ z toho, čo dostane príjemca), akcia mytn_obchod_hotovy (pred potvrdením transakcie).
 * Tabuľka mytn_obchod drží ponuky aj hotové prevody, je to zároveň záznam pre správcu. Riadky hotových prevodov sa nemenia ani nemažú.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** číselné nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_OBCH_CISLA = array(
	'uroven'  => array( 'Obchodovať a posielať eurá smie hráč od úrovne', 1, 100, 5 ),
	'posle'   => array( 'Najviac pošle jeden hráč za deň (€)', 0, 100000000, 20000 ),
	'prijme'  => array( 'Najviac dostane jeden hráč za deň poslaním od iných (€)', 0, 100000000, 20000 ),
	'cenaod'  => array( 'Najnižšia cena v ponuke (% hodnoty)', 1, 100, 50 ),
	'cenado'  => array( 'Najvyššia cena v ponuke (% hodnoty)', 100, 1000, 150 ),
	'denne'   => array( 'Najviac obchodov s majetkom na hráča za deň', 1, 100, 5 ),
	'drzat'   => array( 'Kúpený majetok sa dá predať hráčovi až po (hodín)', 0, 720, 24 ),
	'dni'     => array( 'Ponuka platí (dní)', 1, 60, 7 ),
	'ponuk'   => array( 'Najviac otvorených ponúk na hráča', 1, 100, 10 ),
);
const MYTN_OBCH_DRUH   = array( 'eur' => 'Poslané eurá', 'stanica' => 'Podiel v stanici', 'sypka' => 'Obilné silo', 'bana' => 'Zlatá baňa', 'priemysel' => 'Priemyselný podnik', 'vozidlo' => 'Vozidlo' );
const MYTN_OBCH_NOVYCH = 30;    // nových ponúk za deň, aby sa odmietnuté ponuky nedali posielať dookola
const MYTN_OBCH_JAZDA  = 21600; // sekúnd: staršia nedokončená misia už majetok neblokuje
const MYTN_OBCH_POPL   = 20;    // najvyšší poplatok banky v percentách sumy

/**
 * Ďalšie druhy majetku z iných súborov (centrálna banka, letiská): filter mytn_obchod_druhy, druh (najviac 12 písmen) => array(
 *   n       => nadpis skupiny,
 *   pct     => koľko percent celku je jeden diel, 0 = predáva sa celý kus,
 *   majetok => fn( $uid, $star ): riadky array( vec, n názov, ks koľko dielov sa dá predať, hodnota dnešná cena jedného dielu v €, nie = prečo práve nie alebo '' ); rátať len diely kúpené najneskôr v čase $star,
 *   miesto  => fn( $vec, $ks, $uid ): '' alebo prečo si kupujúci nemôže zobrať ďalšie diely,
 *   presun  => fn( $vec, $ks, $od, $komu, $star ): true, len ak zmenilo majiteľa presne $ks dielov hráča $od; beží v transakcii, preto bez START TRANSACTION, COMMIT a mytn_zaplat(), stĺpec cas nastaviť na time() )
 */
function mytn_obch_dalsie() {
	return array_diff_key( (array) apply_filters( 'mytn_obchod_druhy', array() ), MYTN_OBCH_DRUH );
}

function mytn_obch_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_obchod';
}

function mytn_obchod_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( 'CREATE TABLE ' . mytn_obch_tab() . " (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  typ varchar(6) NOT NULL,
  druh varchar(12) NOT NULL,
  vec varchar(60) NOT NULL DEFAULT '',
  ks smallint(5) unsigned NOT NULL DEFAULT 1,
  popis varchar(120) NOT NULL DEFAULT '',
  kto bigint(20) unsigned NOT NULL,
  komu bigint(20) unsigned NOT NULL DEFAULT 0,
  cena bigint(20) NOT NULL,
  hodnota bigint(20) NOT NULL DEFAULT 0,
  poplatok bigint(20) NOT NULL DEFAULT 0,
  stav varchar(8) NOT NULL DEFAULT 'ide',
  cas bigint(20) unsigned NOT NULL,
  koniec bigint(20) unsigned NOT NULL DEFAULT 0,
  plati bigint(20) unsigned NOT NULL DEFAULT 0,
  dostane bigint(20) unsigned NOT NULL DEFAULT 0,
  raz varchar(64) DEFAULT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY raz (raz),
  KEY stav (stav,cas),
  KEY plati (plati,koniec),
  KEY dostane (dostane,koniec),
  KEY kto (kto,cas)
) {$wpdb->get_charset_collate()};" );
}

function mytn_obchod_nast() {
	$o = get_option( 'mytn_obchod_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ) );
	foreach ( MYTN_OBCH_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

/** Herné meno pre iných hráčov. */
function mytn_obch_meno( $uid ) {
	return mytn_text_von( mytn_meno( (int) $uid ), 40 ) ?: 'Hráč';
}

// ---------------------------------------------------------------- kto smie

/** Prečo hráč nesmie obchodovať ani posielať eurá, '' = smie. */
function mytn_obch_hrac( $uid, $n ) {
	global $wpdb;
	if ( ! $n['zap'] ) {
		return 'Obchodovanie medzi hráčmi je teraz vypnuté.';
	}
	if ( mytn_cheat( $uid ) ) {
		return 'S cheatom sa obchodovať nedá.';
	}
	$xp = $wpdb->get_var( $wpdb->prepare( "SELECT xp FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	if ( ! in_array( (int) $uid, mytn_testeri(), true ) && mytn_uroven( (int) $xp ) < $n['uroven'] ) {
		return 'Obchodovať a posielať eurá môžeš od úrovne ' . $n['uroven'] . '. Úroveň zvýšiš jazdami.';
	}
	return '';
}

/** Je $komu hráč, s ktorým môže $uid obchodovať? Skúšobné účty len medzi sebou. '' = áno. */
function mytn_obch_druhy( $uid, $komu ) {
	global $wpdb;
	if ( (int) $uid === (int) $komu ) {
		return 'Vyber iného hráča, nie seba.';
	}
	if ( $komu < 1 || ! get_userdata( $komu ) || null === $wpdb->get_var( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $komu ) ) ) { // phpcs:ignore WordPress.DB
		return 'Tohto hráča hra nenašla.';
	}
	$T = mytn_testeri();
	if ( in_array( (int) $uid, $T, true ) !== in_array( (int) $komu, $T, true ) || mytn_cheat( $komu ) ) {
		return 'S týmto hráčom sa obchodovať nedá.';
	}
	return '';
}

/** Čo hráč dnes poslal, dostal a koľko mal obchodov s majetkom. */
function mytn_obch_dnes( $uid ) {
	global $wpdb;
	$r = $wpdb->get_row( $wpdb->prepare( 'SELECT SUM(CASE WHEN druh = %s AND plati = %d THEN cena ELSE 0 END) a, SUM(CASE WHEN druh = %s AND dostane = %d THEN cena ELSE 0 END) b, SUM(CASE WHEN druh <> %s THEN 1 ELSE 0 END) c FROM ' . mytn_obch_tab() . " WHERE stav = 'hotova' AND koniec >= %d AND (plati = %d OR dostane = %d)", 'eur', $uid, 'eur', $uid, 'eur', intdiv( mytn_polnoc(), 1000 ), $uid, $uid ) ); // phpcs:ignore WordPress.DB
	return array( 'poslal' => (int) ( $r->a ?? 0 ), 'dostal' => (int) ( $r->b ?? 0 ), 'obchody' => (int) ( $r->c ?? 0 ) );
}

// ---------------------------------------------------------------- majetok

/** Nedokončené jazdy ostatných: druh => miesta, z ktorých alebo do ktorých práve ide vlak s nákladom. */
function mytn_obch_jazdy() {
	global $wpdb;
	$o = array( 'sypka' => array(), 'bana' => array(), 'priemysel' => array() );
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_misie WHERE stav = 'ide' AND start > %d AND data <> ''", ( time() - MYTN_OBCH_JAZDA ) * 1000 ) ) as $j ) { // phpcs:ignore WordPress.DB
		$d = json_decode( (string) $j, true );
		if ( ! is_array( $d ) ) {
			continue;
		}
		if ( is_string( $d['sypka'] ?? null ) ) {
			$o['sypka'][ $d['sypka'] ] = 1;
		}
		foreach ( is_string( $d['pm'] ?? null ) ? explode( ',', substr( strstr( $d['pm'], ':' ), 1 ) ) : array() as $id ) {
			$o['priemysel'][ $id ] = 1;
		}
		foreach ( MYTN_BANE as $k => $b ) {
			if ( in_array( (string) ( $d['vl'] ?? '' ), $b['misie'], true ) ) {
				$o['bana'][ $k ] = 1;
			}
		}
	}
	return $o;
}

/** Jazdí hráč práve teraz alebo má rozohratú misiu? Vtedy sa jeho vozidlá nedajú predať. */
function mytn_obch_jazdi( $uid ) {
	global $wpdb;
	$ms = time() * 1000;
	return $wpdb->get_var( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND rezim = 'online' AND cas > %d", $uid, $ms - 150000 ) ) // phpcs:ignore WordPress.DB
		|| $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' AND start > %d LIMIT 1", $uid, $ms - MYTN_OBCH_JAZDA * 1000 ) ); // phpcs:ignore WordPress.DB
}

/** Hodnota vozidla: cenník a zaplatené úpravy bez ceny opravy. */
function mytn_obch_vozidlo( $r ) {
	$d = json_decode( (string) $r->data, true );
	$z = mytn_zaklad( $r );
	return max( 1, $z + mytn_garaz_cena( array(), is_array( $d ) ? $d : array(), (int) $r->rusen, $z ) - mytn_oprava_cena( $r ) );
}

/**
 * Čo z majetku hráča sa dá predať inému hráčovi: riadky druh, vec, n názov, ks najviac kusov (percent), hodnota jedného kusu, nie = prečo práve nie.
 * Chýba tu všetko, čo sa dá len získať: Hurban, vozidlá za misie a z výcviku, podiely zadarmo, stanice s misiami, farmy. Vlastné depo má každý jedno a s pozemkom sa neprevádza.
 */
function mytn_obch_majetok( $uid, $n, $len = null ) {
	global $wpdb;
	$o    = array();
	$now  = time();
	$star = $now - $n['drzat'] * 3600;
	$J    = null === $len || 'sypka' === $len || 'bana' === $len || 'priemysel' === $len ? mytn_obch_jazdy() : array();
	$cas  = fn( $c ) => (int) $c > $star ? 'Kúpené len nedávno, hráčovi sa dá predať až po ' . $n['drzat'] . ' hodinách.' : '';
	$daj  = function ( $druh, $vec, $nazov, $ks, $hod, $nie, $m = '' ) use ( &$o ) { // $m = meno, ktoré vozidlu dal hráč; do popisu ponuky ani pohybu nejde
		$o[] = array( 'druh' => $druh, 'vec' => (string) $vec, 'n' => (string) $nazov, 'ks' => (int) $ks, 'hodnota' => (int) $hod, 'nie' => $nie, 'm' => $m, 'pct' => 'stanica' === $druh ? 1 : 0 );
	};
	$ide  = 'Práve sem ide vlak s nákladom, predaj až po jeho príchode.';
	if ( null === $len || 'stanica' === $len ) {
		$p = mytn_pod_nast();
		$P = mytn_pod_priemer();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT st, COUNT(*) ks, SUM(CASE WHEN cas <= %d THEN 1 ELSE 0 END) st1 FROM ' . mytn_pod_tab() . ' WHERE user_id = %d AND plat > 0 GROUP BY st ORDER BY ks DESC, st', $star, $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
			if ( isset( $P[ $r->st ] ) && ! isset( MYTN_POD_MISIE[ $r->st ] ) ) {
				$daj( 'stanica', $r->st, $r->st, (int) $r->st1 ?: (int) $r->ks, mytn_pod_cena( $P[ $r->st ], $p, $r->st ), (int) $r->st1 ? '' : $cas( $now ) );
			}
		}
	}
	if ( null === $len || 'priemysel' === $len ) {
		$p = mytn_prm_nast();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_prm_tab() . ' WHERE user_id = %d ORDER BY podnik', $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
			if ( isset( mytn_prm_miesta()[ $r->podnik ] ) ) {
				$daj( 'priemysel', $r->podnik, mytn_prm_miesta()[ $r->podnik ]['n'], 1, $p[ 'cena_' . $r->podnik ], isset( $J['priemysel'][ $r->podnik ] ) ? $ide : $cas( $r->cas ) );
			}
		}
	}
	if ( null === $len || 'sypka' === $len ) {
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_syp_tab() . ' WHERE user_id = %d ORDER BY st', $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
			$daj( 'sypka', $r->st, 'Silo ' . $r->st, 1, mytn_syp_nast()['cena'], isset( $J['sypka'][ $r->st ] ) ? $ide : $cas( $r->cas ) );
		}
	}
	if ( null === $len || 'bana' === $len ) {
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_ban_tab() . ' WHERE user_id = %d ORDER BY bana', $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
			if ( isset( MYTN_BANE[ $r->bana ] ) ) {
				$daj( 'bana', $r->bana, MYTN_BANE[ $r->bana ]['n'], 1, mytn_ban_nast()[ 'cena_' . $r->bana ], isset( $J['bana'][ $r->bana ] ) ? $ide : $cas( $r->cas ) );
			}
		}
	}
	if ( null === $len || 'vozidlo' === $len ) {
		$cv = mytn_cvicny_rusen( $uid );
		$jz = mytn_obch_jazdi( $uid ) ? 'Vozidlo sa dá predať, až keď jeho majiteľ dokončí jazdu.' : '';
		$C  = mytn_cennik();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_garaz WHERE user_id = %d AND cena > 0 ORDER BY rusen DESC, cena DESC, id", $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
			if ( $cv !== (int) $r->id && ! in_array( $r->typ, MYTN_LEN_ODMENA, true ) && isset( $C[ $r->rusen ? 'r' : 'v' ][ $r->typ ] ) ) {
				$d = json_decode( (string) $r->data, true );
				$daj( 'vozidlo', (int) $r->id, $C[ $r->rusen ? 'r' : 'v' ][ $r->typ ]['n'], 1, mytn_obch_vozidlo( $r ), $jz ? $jz : $cas( $r->cas ), mytn_text_von( $d['m'] ?? '', 32 ) );
			}
		}
	}
	foreach ( mytn_obch_dalsie() as $k => $q ) {
		foreach ( null === $len || $k === $len ? (array) $q['majetok']( $uid, $star ) : array() as $r ) {
			$daj( $k, $r['vec'], $r['n'], $r['ks'], $r['hodnota'], (string) ( $r['nie'] ?? '' ) );
			$o[ count( $o ) - 1 ]['pct'] = (int) ( $q['pct'] ?? 0 );
		}
	}
	return $o;
}

/** Jedna vec z majetku hráča alebo null. */
function mytn_obch_vec( $druh, $vec, $uid, $n ) {
	foreach ( mytn_obch_majetok( $uid, $n, $druh ) as $q ) {
		if ( $q['vec'] === (string) $vec ) {
			return $q;
		}
	}
	return null;
}

/** Prečo si kupujúci nemôže vec zobrať, '' = môže. Platia tie isté stropy ako pri kúpe od hry. */
function mytn_obch_miesto( $druh, $vec, $ks, $uid ) {
	global $wpdb;
	$kolko = fn( $t ) => (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM $t WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB -- názov tabuľky
	if ( 'stanica' === $druh && count( mytn_pod_cisla( $vec, $uid ) ) + $ks > mytn_pod_nast()['hrac'] ) {
		return 'Jeden hráč môže mať najviac ' . mytn_pod_nast()['hrac'] . ' % jednej stanice.';
	}
	if ( 'priemysel' === $druh && mytn_prm_riadok( $vec, $uid ) ) {
		return 'Kupujúci už tento podnik má.';
	}
	if ( ( 'sypka' === $druh && mytn_syp_silo( $vec, $uid ) ) || ( 'bana' === $druh && mytn_ban_riadok( $vec, $uid ) ) ) {
		return 'bana' === $druh ? 'Kupujúci už túto baňu má.' : 'Kupujúci už toto silo má.';
	}
	if ( 'priemysel' === $druh && $kolko( mytn_prm_tab() ) >= mytn_prm_nast()['najviac'] ) {
		return 'Kupujúci už má najviac podnikov, koľko sa dá (' . mytn_prm_nast()['najviac'] . ').';
	}
	if ( 'sypka' === $druh && $kolko( mytn_syp_tab() ) >= mytn_syp_nast()['najviac'] ) {
		return 'Kupujúci už má najviac síl, koľko sa dá (' . mytn_syp_nast()['najviac'] . ').';
	}
	if ( 'vozidlo' === $druh && $kolko( $wpdb->prefix . 'mytn_garaz' ) >= MYTN_GARAZ_MAX ) {
		return 'Kupujúci má plné depo, zmestí sa doň ' . MYTN_GARAZ_MAX . ' vozidiel.';
	}
	$q = mytn_obch_dalsie()[ $druh ] ?? null;
	return $q ? (string) $q['miesto']( $vec, $ks, $uid ) : '';
}

/** Rozpätie ceny pre vec v hodnote $hod: array( od, do ). */
function mytn_obch_rozpatie( $hod, $n ) {
	return array( max( 1, (int) ceil( $hod * $n['cenaod'] / 100 ) ), max( 1, (int) floor( $hod * $n['cenado'] / 100 ) ) );
}

/** Dlžník sa nesmie zbaviť majetku ani peňazí: nepredá pod hodnotu, nekúpi nad hodnotu a s omeškanou splátkou nekúpi nič. '' = v poriadku. */
function mytn_obch_dlh( $predava, $kupuje, $cena, $hod ) {
	if ( $cena < $hod && mytn_banka_riadok( $predava ) ) {
		return 'Predávajúci spláca pôžičku, preto nemôže predať lacnejšie ako za ' . mytn_rv_eur( $hod ) . '.';
	}
	$b = mytn_banka_riadok( $kupuje );
	if ( $b && (int) $b->dlzne > 0 ) {
		return 'Kupujúci má omeškanú splátku pôžičky, najprv ju musí zaplatiť.';
	}
	return $b && $cena > $hod ? 'Kupujúci spláca pôžičku, preto nemôže zaplatiť viac ako ' . mytn_rv_eur( $hod ) . '.' : '';
}

/** Zmení majiteľa. Vráti true, len ak sa presunulo presne to, čo malo. Volá sa v transakcii. Zaplatená cena ostáva pôvodná, preto výkup hrou nikdy nedá viac, než do majetku niekto vložil. */
function mytn_obch_presun( $druh, $vec, $ks, $od, $komu, $n ) {
	global $wpdb;
	$now = time();
	if ( 'stanica' === $druh ) {
		$i = 0;
		$C = (array) $wpdb->get_col( $wpdb->prepare( 'SELECT c FROM ' . mytn_pod_tab() . ' WHERE st = %s AND user_id = %d AND plat > 0 AND cas <= %d ORDER BY cas, c LIMIT %d', $vec, $od, $now - $n['drzat'] * 3600, $ks ) ); // phpcs:ignore WordPress.DB
		foreach ( $C as $c ) {
			$i += (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_pod_tab() . ' SET user_id = %d, cas = %d, zar = 0 WHERE st = %s AND c = %d AND user_id = %d', $komu, $now, $vec, $c, $od ) ); // phpcs:ignore WordPress.DB
		}
		return $i === (int) $ks;
	}
	if ( 'vozidlo' === $druh ) {
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_garaz WHERE id = %d AND user_id = %d", $vec, $od ) ); // phpcs:ignore WordPress.DB
		if ( ! $r ) {
			return false;
		}
		$d = json_decode( (string) $r->data, true );
		$d = wp_json_encode( (object) mytn_znacky_len_moje( $komu, is_array( $d ) ? $d : array() ), JSON_UNESCAPED_UNICODE ); // nahrané obrázky patria autorovi, na predanom vozidle neostanú
		return 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_garaz SET user_id = %d, cas = %d, data = %s WHERE id = %d AND user_id = %d", $komu, $now, $d, $vec, $od ) ); // phpcs:ignore WordPress.DB
	}
	$T = array( 'priemysel' => array( mytn_prm_tab(), 'podnik' ), 'sypka' => array( mytn_syp_tab(), 'st' ), 'bana' => array( mytn_ban_tab(), 'bana' ) );
	if ( ! isset( $T[ $druh ] ) ) {
		$q = mytn_obch_dalsie()[ $druh ] ?? null;
		return $q && true === $q['presun']( $vec, $ks, $od, $komu, $now - $n['drzat'] * 3600 );
	}
	list( $t, $s ) = $T[ $druh ];
	return 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET user_id = %d, cas = %d, zar = 0, vlaky = 0 WHERE $s = %s AND user_id = %d", $komu, $now, $vec, $od ) ); // phpcs:ignore WordPress.DB
}

// ---------------------------------------------------------------- prevod

/**
 * Jediné miesto, cez ktoré medzi hráčmi prejde majetok alebo peniaze. $r = riadok ponuky, $plati a $dostane = hráči.
 * Vráti '' po úspechu, inak text, prečo sa nič nestalo. Dve prijatia tej istej ponuky, dvojklik ani dve ponuky na tú istú vec neprejdú dvakrát.
 */
function mytn_obchod_prevod( $r, $plati, $dostane ) {
	global $wpdb;
	$plati   = (int) $plati;
	$dostane = (int) $dostane;
	$n       = mytn_obchod_nast();
	$t       = mytn_obch_tab();
	$p       = $wpdb->prefix . 'mytn_profil';
	$cena    = (int) $r->cena;
	$eur     = 'eur' === $r->druh;
	$q       = array( 'id' => (int) $r->id, 'druh' => $r->druh, 'vec' => $r->vec, 'ks' => (int) $r->ks, 'cena' => $cena, 'plati' => $plati, 'dostane' => $dostane, 'popis' => $r->popis );
	mytn_banka_vyrovnaj( $plati ); // má vlastnú transakciu, preto ide pred našou
	$wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB
	$ako = function () use ( $wpdb, $r, $q, $n, $t, $p, $cena, $eur, $plati, $dostane ) {
		$zas = 'Prevod sa nepodaril, nič sa nezmenilo. Skús to o chvíľu znova.';
		// zámok na oboch účtoch, vždy v poradí podľa čísla: ďalší obchod tých istých hráčov počká, preto platia aj denné stropy
		if ( false === $wpdb->query( $wpdb->prepare( "UPDATE $p SET peniaze = peniaze WHERE user_id IN (%d, %d)", min( $plati, $dostane ), max( $plati, $dostane ) ) ) ) { // phpcs:ignore WordPress.DB
			return $zas;
		}
		$z = $wpdb->query( $wpdb->prepare( "UPDATE $t SET stav = 'hotova', koniec = %d, plati = %d, dostane = %d WHERE id = %d AND stav = 'ide' AND cena = %d AND cas > %d", time(), $plati, $dostane, $q['id'], $cena, time() - $n['dni'] * 86400 ) ); // phpcs:ignore WordPress.DB
		if ( 1 !== (int) $z ) {
			return false === $z ? $zas : 'Táto ponuka už neplatí.';
		}
		foreach ( array( $plati, $dostane ) as $u ) {
			$x = $eur && $u === $dostane ? '' : mytn_obch_hrac( $u, $n );
			if ( '' !== $x ) {
				return $x;
			}
		}
		$x = mytn_obch_druhy( $plati, $dostane );
		if ( '' !== $x ) {
			return $x;
		}
		$A = mytn_obch_dnes( $plati ); // tento prevod je v nich už započítaný
		$B = mytn_obch_dnes( $dostane );
		if ( $eur ) {
			if ( mytn_banka_riadok( $plati ) ) {
				return 'Kým splácaš pôžičku, eurá posielať nemôžeš.';
			}
			if ( $A['poslal'] > $n['posle'] ) {
				return 'Za deň môžeš poslať najviac ' . mytn_rv_eur( $n['posle'] ) . '.';
			}
			if ( $B['dostal'] > $n['prijme'] ) {
				return 'Tento hráč dnes už viac prijať nemôže, jeden hráč dostane za deň najviac ' . mytn_rv_eur( $n['prijme'] ) . '.';
			}
		} else {
			if ( max( $A['obchody'], $B['obchody'] ) > $n['denne'] ) {
				return 'Dnes už nie, strop obchodov na hráča za deň je ' . $n['denne'] . '. Skúste to zajtra.';
			}
			$v = mytn_obch_vec( $r->druh, $r->vec, $dostane, $n );
			if ( ! $v || $v['ks'] < $q['ks'] ) {
				return 'Predávajúci to už nemá.';
			}
			if ( '' !== $v['nie'] ) {
				return $v['nie'];
			}
			$h = $v['hodnota'] * $q['ks'];
			$c = mytn_obch_rozpatie( $h, $n );
			if ( $cena < $c[0] || $cena > $c[1] ) {
				return 'Hodnota sa medzitým zmenila, cena musí byť od ' . mytn_rv_eur( $c[0] ) . ' do ' . mytn_rv_eur( $c[1] ) . '.';
			}
			$x = mytn_obch_dlh( $dostane, $plati, $cena, $h );
			$x = '' !== $x ? $x : mytn_obch_miesto( $r->druh, $r->vec, $q['ks'], $plati );
			if ( '' !== $x ) {
				return $x;
			}
		}
		$x = apply_filters( 'mytn_obchod_smie', '', $q );
		if ( is_string( $x ) && '' !== $x ) {
			return $x;
		}
		$f = mytn_obch_popl( $cena, $q );
		if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE $p SET peniaze = peniaze - %d WHERE user_id = %d AND peniaze >= %d", $cena, $plati, $cena ) ) ) { // phpcs:ignore WordPress.DB
			return $eur ? 'Na účte nemáš dosť peňazí.' : 'Kupujúci nemá na účte dosť peňazí.';
		}
		$druh = $eur ? 'poslane' : 'obchod';
		$za   = $f ? ', poplatok banke ' . mytn_rv_eur( $f ) : '';
		if ( ! mytn_pohyb( $plati, -$cena, $druh, ( $eur ? 'Pre hráča ' : 'Kúpa od hráča ' ) . mytn_obch_meno( $dostane ) . ( $eur ? '' : ': ' . $r->popis ), 'obchod-' . $q['id'] . '-a' )
			|| ! mytn_na_ucet( $dostane, $cena - $f, $druh, ( $eur ? 'Od hráča ' : 'Predaj hráčovi ' ) . mytn_obch_meno( $plati ) . ( $eur ? '' : ': ' . $r->popis ) . $za, 'obchod-' . $q['id'] . '-b' ) ) {
			return $zas;
		}
		if ( ! $eur && ! mytn_obch_presun( $r->druh, $r->vec, $q['ks'], $dostane, $plati, $n ) ) {
			return $zas;
		}
		if ( $f && 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET poplatok = %d WHERE id = %d", $f, $q['id'] ) ) ) { // phpcs:ignore WordPress.DB
			return $zas;
		}
		do_action( 'mytn_obchod_hotovy', $q, $f );
		return '';
	};
	try {
		$x = $ako();
	} catch ( Throwable $e ) {
		$x = 'Prevod sa nepodaril, nič sa nezmenilo. Skús to o chvíľu znova.';
	}
	if ( '' !== $x ) {
		$wpdb->query( 'ROLLBACK' ); // phpcs:ignore WordPress.DB
		return $x;
	}
	if ( false === $wpdb->query( 'COMMIT' ) ) { // phpcs:ignore WordPress.DB
		return 'Prevod sa nepodaril, nič sa nezmenilo. Skús to o chvíľu znova.';
	}
	mytn_obch_po( $r, $plati, $dostane );
	return '';
}

/** Po potvrdení prevodu: upratanie predaného vozidla, ostatné ponuky na tú istú vec a banka. */
function mytn_obch_po( $r, $plati, $dostane ) {
	global $wpdb;
	delete_transient( 'mytn_bohati' );
	if ( isset( MYTN_OBCH_DRUH[ $r->druh ] ) && 'eur' !== $r->druh && 'stanica' !== $r->druh ) { // diely môžu ostať, kto ich nemá dosť, toho ponuka sa neukáže
		// len ponuky, ktoré sa týkali starého majiteľa; ten istý podnik môže ponúkať aj iný spolumajiteľ
		$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_obch_tab() . " SET stav = 'zrus', koniec = %d WHERE stav = 'ide' AND druh = %s AND vec = %s AND ( ( typ = 'predaj' AND kto = %d ) OR ( typ = 'kupa' AND komu = %d ) )", time(), $r->druh, $r->vec, $dostane, $dostane ) ); // phpcs:ignore WordPress.DB
	}
	if ( 'vozidlo' === $r->druh ) {
		$v   = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_garaz WHERE id = %d", $r->vec ) ); // phpcs:ignore WordPress.DB
		$kod = $v ? mytn_garaz_kod( $v ) : '';
		$s   = array();
		foreach ( mytn_garaz_supravy( $dostane ) as $x ) {
			$x['voz'] = array_values( array_diff( (array) $x['voz'], array( $kod ) ) );
			$x['rus'] = $x['rus'] === $kod ? '' : $x['rus'];
			$s[]      = $x;
		}
		update_user_meta( $dostane, 'mytn_supravy_moje', wp_slash( wp_json_encode( $s ) ) );
		update_user_meta( $dostane, 'mytn_vzhlad_misii', wp_slash( wp_json_encode( (object) array_diff( mytn_vzhlad_misii( $dostane ), array( $kod ) ) ) ) );
		mytn_garaz_zmena( $dostane );
		mytn_garaz_zmena( $plati );
	}
	mytn_banka_vyrovnaj( $dostane ); // omeškaná splátka sa stiahne z utŕženého hneď
}

// ---------------------------------------------------------------- hra

/** Poplatok, ktorý si centrálna banka nechá z ceny obchodu $q. */
function mytn_obch_popl( $cena, $q ) {
	return max( 0, min( intdiv( $cena * MYTN_OBCH_POPL, 100 ), (int) apply_filters( 'mytn_obchod_poplatok', 0, $q ) ) );
}

/** Ponuka pre hru z pohľadu hráča $uid. */
function mytn_obch_von( $r, $uid, $n ) {
	$predava = 'predaj' === $r->typ ? (int) $r->kto : (int) $r->komu;
	return array( 'id' => (int) $r->id, 'typ' => $r->typ, 'druh' => $r->druh, 'vec' => $r->vec, 'n' => $r->popis, 'ks' => (int) $r->ks, 'cena' => (int) $r->cena, 'hodnota' => (int) $r->hodnota, 'od' => mytn_obch_meno( $r->kto ), 'komu' => (int) $r->komu ? mytn_obch_meno( $r->komu ) : '', 'mne' => (int) $r->komu === (int) $uid, 'moja' => (int) $r->kto === (int) $uid, 'do' => (int) $r->cas + $n['dni'] * 86400, 'predavam' => $predava === (int) $uid, 'popl' => $predava === (int) $uid ? mytn_obch_popl( (int) $r->cena, (array) $r ) : 0 );
}

function mytn_obch_stav( $uid ) {
	global $wpdb;
	$t = mytn_obch_tab();
	$n = mytn_obchod_nast();
	$b = mytn_banka_riadok( $uid );
	$T = in_array( (int) $uid, mytn_testeri(), true );
	$L = array( 'moje' => array(), 'mne' => array(), 'vsetkym' => array() );
	$M = array(); // majetok predávajúceho, spočítaný raz
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE stav = 'ide' AND cas > %d AND (kto = %d OR komu = %d OR komu = 0) ORDER BY id DESC LIMIT 150", time() - $n['dni'] * 86400, $uid, $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$ja = (int) $r->kto === (int) $uid;
		if ( ! $ja && in_array( (int) $r->kto, mytn_testeri(), true ) !== $T ) {
			continue;
		}
		$u = 'predaj' === $r->typ ? (int) $r->kto : (int) $r->komu;
		$k = $u . '|' . $r->druh;
		if ( ! isset( $M[ $k ] ) ) {
			$M[ $k ] = array_column( mytn_obch_majetok( $u, $n, $r->druh ), null, 'vec' );
		}
		$v = $M[ $k ][ $r->vec ] ?? null;
		if ( ! $ja && ( ! $v || $v['ks'] < $r->ks ) ) {
			continue; // predávajúci to už nemá
		}
		$L[ $ja ? 'moje' : ( (int) $r->komu ? 'mne' : 'vsetkym' ) ][] = mytn_obch_von( $r, $uid, $n ) + array( 'nie' => $v ? $v['nie'] : 'Predávajúci to už nemá, ponuku zruš.', 'm' => $v['m'] ?? '' );
	}
	$H = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE stav = 'hotova' AND (plati = %d OR dostane = %d) ORDER BY koniec DESC, id DESC LIMIT 20", $uid, $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$ja  = (int) $r->plati === (int) $uid;
		$H[] = array( 'cas' => (int) $r->koniec, 'druh' => $r->druh, 'n' => $r->popis, 'eur' => $ja ? -(int) $r->cena : (int) $r->cena - (int) $r->poplatok, 'kto' => mytn_obch_meno( $ja ? $r->dostane : $r->plati ) );
	}
	return $L + array( 'nast' => $n, 'nie' => mytn_obch_hrac( $uid, $n ), 'druhy' => (object) array_map( fn( $q ) => $q['n'], mytn_obch_dalsie() ), 'dlh' => $b ? ( (int) $b->dlzne > 0 ? 2 : 1 ) : 0, 'dnes' => mytn_obch_dnes( $uid ), 'majetok' => mytn_obch_majetok( $uid, $n ), 'historia' => $H, 'cas' => time() );
}

/** Hráči podľa začiatku alebo časti mena, najviac 8. Von ide číslo hráča a herné meno, tie isté ako na mape hráčov. */
function mytn_obch_hladaj( $uid, $text ) {
	global $wpdb;
	$b = fn( $t ) => mb_strtolower( function_exists( 'remove_accents' ) ? remove_accents( (string) $t ) : (string) $t );
	$h = $b( trim( mb_substr( sanitize_text_field( $text ), 0, 40 ) ) );
	if ( mb_strlen( $h ) < 2 ) {
		return array();
	}
	$T = mytn_testeri();
	$I = array_map( 'intval', (array) $wpdb->get_col( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_profil WHERE user_id <> %d ORDER BY user_id", $uid ) ) ); // phpcs:ignore WordPress.DB
	$I && cache_users( $I );
	$o = array();
	foreach ( $I as $u ) {
		$p = get_userdata( $u ) && in_array( $u, $T, true ) === in_array( (int) $uid, $T, true ) ? mb_strpos( $b( mytn_obch_meno( $u ) ), $h ) : false;
		if ( false !== $p ) {
			$o[] = array( $p ? 1 : 0, mytn_obch_meno( $u ), $u );
		}
	}
	sort( $o );
	return array_map( fn( $q ) => array( 'id' => $q[2], 'm' => $q[1] ), array_slice( $o, 0, 8 ) );
}

function mytn_obchod_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$t   = mytn_obch_tab();
	$n   = mytn_obchod_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'obchod', $x, array( 'status' => $s ) );
	$ok  = fn( $x = array() ) => mytn_obch_stav( $uid ) + $x + array( 'profil' => mytn_profil( $uid ), 'garaz' => mytn_garaz_stav( $uid ) );
	$iny = mytn_cele( $in['komu'] ?? 0, 0, PHP_INT_MAX );
	if ( 'stav' === $a ) {
		if ( ! $wpdb->get_var( "SHOW TABLES LIKE '$t'" ) ) { // phpcs:ignore WordPress.DB -- tabuľka po vydaní nevznikla
			mytn_obchod_install();
		}
		return $ok();
	}
	if ( 'hladaj' === $a ) {
		return array( 'l' => mytn_obch_hladaj( $uid, is_string( $in['text'] ?? null ) ? $in['text'] : '' ) );
	}
	if ( 'zrus' === $a ) { // vlastnú ponuku zruší, ponuku pre seba odmietne
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE id = %d", (int) ( $in['id'] ?? 0 ) ) ); // phpcs:ignore WordPress.DB
		if ( $r && in_array( $uid, array( (int) $r->kto, (int) $r->komu ), true ) && 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET stav = 'zrus', koniec = %d WHERE id = %d AND stav = 'ide'", time(), $r->id ) ) && (int) $r->komu === $uid ) { // phpcs:ignore WordPress.DB
			mytn_rv_zapis( (int) $r->kto, 0, 'obchod', mytn_obch_meno( $uid ) . ': tvoja ponuka ' . $r->popis . ' za ' . mytn_rv_eur( (int) $r->cena ) . ' je odmietnutá.' );
		}
		return $ok();
	}
	$x = mytn_obch_hrac( $uid, $n );
	if ( '' !== $x ) {
		return $zle( $x );
	}
	if ( 'majetok' === $a ) { // čo sa dá odkúpiť od iného hráča
		$x = mytn_obch_druhy( $uid, $iny );
		return '' !== $x ? $zle( $x ) : array( 'majetok' => mytn_obch_majetok( $iny, $n ) );
	}
	if ( 'posli' === $a ) {
		$e   = is_int( $in['eur'] ?? null ) ? $in['eur'] : 0;
		$raz = is_string( $in['raz'] ?? null ) && preg_match( '/^[a-z0-9]{8,40}$/', $in['raz'] ) ? $uid . '-' . $in['raz'] : '';
		$x   = mytn_obch_druhy( $uid, $iny );
		if ( '' !== $x || $e < 1 || '' === $raz ) {
			return $zle( '' !== $x ? $x : 'Napíš, koľko celých eur chceš poslať.' );
		}
		if ( $e > $n['posle'] ) {
			return $zle( 'Za deň môžeš poslať najviac ' . mytn_rv_eur( $n['posle'] ) . '.' );
		}
		// kľúč z hry je jedinečný: dvojklik alebo zopakovaná požiadavka po výpadku druhýkrát nič nepošle
		if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (typ, druh, popis, kto, komu, cena, cas, raz) VALUES ('eur', 'eur', 'Poslané eurá', %d, %d, %d, %d, %s)", $uid, $iny, $e, time(), $raz ) ) ) { // phpcs:ignore WordPress.DB
			$st = $wpdb->get_var( $wpdb->prepare( "SELECT stav FROM $t WHERE raz = %s", $raz ) ); // phpcs:ignore WordPress.DB
			return 'hotova' === $st ? $ok() : $zle( 'Poslanie sa ešte spracúva alebo sa nepodarilo. Pozri si posledné prevody a skús to znova.' );
		}
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE raz = %s", $raz ) ); // phpcs:ignore WordPress.DB
		$x = $r ? mytn_obchod_prevod( $r, $uid, $iny ) : 'Prevod sa nepodaril, nič sa nezmenilo. Skús to o chvíľu znova.';
		if ( '' !== $x ) {
			$wpdb->query( $wpdb->prepare( "UPDATE $t SET stav = 'zle', koniec = %d WHERE raz = %s AND stav = 'ide'", time(), $raz ) ); // phpcs:ignore WordPress.DB
			return $zle( $x );
		}
		mytn_rv_zapis( $iny, 0, 'obchod', mytn_obch_meno( $uid ) . ' ti posiela ' . mytn_rv_eur( $e ) . '. Peniaze máš na účte.' );
		return $ok();
	}
	if ( 'ponuka' === $a ) {
		$typ  = 'kupa' === ( $in['typ'] ?? '' ) ? 'kupa' : 'predaj';
		$druh = is_string( $in['druh'] ?? null ) ? $in['druh'] : '';
		$vec  = is_scalar( $in['vec'] ?? null ) ? (string) $in['vec'] : '';
		$ks   = mytn_cele( $in['ks'] ?? 1, 1, 100, 1 );
		$cena = is_int( $in['cena'] ?? null ) ? $in['cena'] : 0;
		$x    = $iny || 'kupa' === $typ ? mytn_obch_druhy( $uid, $iny ) : '';
		if ( '' !== $x ) {
			return $zle( $x );
		}
		$v = 'eur' !== $druh && '' !== $druh ? mytn_obch_vec( $druh, $vec, 'predaj' === $typ ? $uid : $iny, $n ) : null;
		if ( ! $v || $v['ks'] < $ks ) {
			return $zle( 'predaj' === $typ ? 'Toto predať nemôžeš.' : 'Tento hráč to predať nemôže.' );
		}
		if ( '' !== $v['nie'] ) {
			return $zle( $v['nie'] );
		}
		$h = $v['hodnota'] * $ks;
		$c = mytn_obch_rozpatie( $h, $n );
		if ( $cena < $c[0] || $cena > $c[1] ) {
			return $zle( 'Cena musí byť od ' . mytn_rv_eur( $c[0] ) . ' do ' . mytn_rv_eur( $c[1] ) . '.' );
		}
		$x = 'predaj' === $typ ? ( $cena < $h && mytn_banka_riadok( $uid ) ? 'Kým splácaš pôžičku, nemôžeš predať lacnejšie ako za ' . mytn_rv_eur( $h ) . '.' : '' ) : mytn_obch_dlh( 0, $uid, $cena, $h );
		if ( '' === $x && 'kupa' === $typ ) {
			$x = mytn_obch_miesto( $druh, $vec, $ks, $uid );
			$x = '' === $x && mytn_profil( $uid )['peniaze'] < $cena ? 'Na účte nemáš dosť peňazí.' : $x;
		}
		if ( '' !== $x ) {
			return $zle( $x );
		}
		$od = time() - $n['dni'] * 86400;
		if ( (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM $t WHERE kto = %d AND stav = 'ide' AND druh <> 'eur' AND cas > %d", $uid, $od ) ) >= $n['ponuk'] ) { // phpcs:ignore WordPress.DB
			return $zle( 'Naraz môžeš mať najviac ' . $n['ponuk'] . ' ponúk. Niektorú najprv zruš.' );
		}
		if ( (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM $t WHERE kto = %d AND druh <> 'eur' AND cas >= %d", $uid, intdiv( mytn_polnoc(), 1000 ) ) ) >= MYTN_OBCH_NOVYCH ) { // phpcs:ignore WordPress.DB
			return $zle( 'Dnes si už dal veľa ponúk, ďalšie môžeš dať zajtra.' );
		}
		if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $t WHERE kto = %d AND komu = %d AND typ = %s AND druh = %s AND vec = %s AND stav = 'ide' AND cas > %d LIMIT 1", $uid, $iny, $typ, $druh, $vec, $od ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Takúto ponuku už máš. Ak ju chceš zmeniť, najprv ju zruš.' );
		}
		$popis = mb_substr( ( $v['pct'] ? 'Podiel ' . $ks * $v['pct'] . ' % ' . ( 'stanica' === $druh ? 'v stanici ' : '' ) : '' ) . $v['n'], 0, 120 );
		if ( ! $wpdb->insert( $t, array( 'typ' => $typ, 'druh' => $druh, 'vec' => $vec, 'ks' => $ks, 'popis' => $popis, 'kto' => $uid, 'komu' => $iny, 'cena' => $cena, 'hodnota' => $h, 'cas' => time() ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Ponuku sa nepodarilo uložiť. Skús to o chvíľu znova.', 500 );
		}
		if ( $iny ) {
			mytn_rv_zapis( $iny, 0, 'obchod', mytn_obch_meno( $uid ) . ( 'predaj' === $typ ? ' ti ponúka: ' : ' chce od teba kúpiť: ' ) . $popis . ' za ' . mytn_rv_eur( $cena ) . '. Odpovedz v Mojom biznise na karte Obchod.' );
		}
		return $ok();
	}
	if ( 'prijmi' === $a ) {
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE id = %d AND stav = 'ide' AND druh <> 'eur'", (int) ( $in['id'] ?? 0 ) ) ); // phpcs:ignore WordPress.DB
		if ( ! $r || (int) $r->kto === $uid || ( (int) $r->komu && (int) $r->komu !== $uid ) ) {
			return $zle( 'Táto ponuka už neplatí.' );
		}
		if ( (int) $r->cena !== ( $in['cena'] ?? null ) ) {
			return $zle( 'Cena je ' . mytn_rv_eur( (int) $r->cena ) . '. Potvrď obchod znova.' );
		}
		$kup = 'predaj' === $r->typ; // kupuje ten, kto ponuku prijal
		$x   = mytn_obchod_prevod( $r, $kup ? $uid : (int) $r->kto, $kup ? (int) $r->kto : $uid );
		if ( '' !== $x ) {
			return $zle( $x );
		}
		mytn_rv_zapis( (int) $r->kto, 0, 'obchod', mytn_obch_meno( $uid ) . ( $kup ? ' od teba kúpil: ' : ' ti predal: ' ) . $r->popis . ' za ' . mytn_rv_eur( (int) $r->cena ) . '.' );
		$m = 'stanica' === $r->druh || isset( mytn_obch_dalsie()[ $r->druh ] ) ? array( 'hlavne' => mytn_misie_cfg()['hlavne'] ) + ( function_exists( 'mytn_misie_stanic_cfg' ) ? array( 'misieStanic' => mytn_misie_stanic_cfg( $uid ) ) : array() ) : array(); // podiel môže otvoriť misie
		return $ok( array( 'zmena' => $r->druh ) + $m );
	}
	return $zle( 'Neznáma akcia.', 400 );
}

/** Nové ponuky jedného hráča idú po jednej, aby rýchle klikanie neuložilo tú istú viackrát. Prijatie čaká na kúpy a predaje predávajúceho, aby nepredal ešte nezaplatené. */
function mytn_obchod_rad( WP_REST_Request $q ) {
	global $wpdb;
	$in = json_decode( $q->get_body(), true );
	$a  = is_array( $in ) ? $in['akcia'] ?? '' : '';
	$u  = 'ponuka' === $a ? get_current_user_id() : 0;
	if ( 'prijmi' === $a ) {
		$r = $wpdb->get_row( $wpdb->prepare( 'SELECT typ, kto FROM ' . mytn_obch_tab() . ' WHERE id = %d', (int) ( $in['id'] ?? 0 ) ) ); // phpcs:ignore WordPress.DB
		$u = $r && 'predaj' === $r->typ ? (int) $r->kto : get_current_user_id();
	}
	return $u ? mytn_po_jednom( $u, fn() => mytn_obchod_rest( $q ) ) : mytn_obchod_rest( $q );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/obchod', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => 'mytn_obchod_rad' ) );
} );

add_action( 'deleted_user', function ( $uid ) { // otvorené ponuky zmazaného hráča zaniknú, hotové prevody ostanú v zázname
	global $wpdb;
	$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_obch_tab() . " SET stav = 'zrus', koniec = %d WHERE stav = 'ide' AND (kto = %d OR komu = %d)", time(), $uid, $uid ) ); // phpcs:ignore WordPress.DB
} );
