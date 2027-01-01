<?php
/**
 * My Trains: zásahy správcu do majetku hráčov a ich záznam. Stránka je v includes/admin-vlastnictvo.php, samotné depá v includes/pozemky.php.
 * Tabuľka mytn_vlast_log: kto zasiahol, kedy, typ majetku (depo, podiel, cbanka alebo kľúč z mytn_vlast_kusy), vec = jeho číslo, kde, od koho, komu, čo urobil, koľko sa vrátilo, dôvod a pred = stav pred zásahom, aby sa dal omyl napraviť, raz = kľúč z potvrdenia.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VLAST_CO = array( 'prevod' => 'Prevedené', 'odober' => 'Odobraté', 'zbur' => 'Zbúrané', 'nazov' => 'Premenované', 'skry' => 'Skryté v hre', 'ukaz' => 'Znova ukázané', 'vratit' => 'Vrátené späť' );

function mytn_vlast_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_vlast_log';
}

function mytn_vlast_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_vlast_tab();
	dbDelta( "CREATE TABLE $t (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  cas bigint(20) NOT NULL,
  kto bigint(20) unsigned NOT NULL,
  typ varchar(12) NOT NULL,
  vec bigint(20) unsigned NOT NULL DEFAULT 0,
  kde varchar(80) NOT NULL DEFAULT '',
  od bigint(20) unsigned NOT NULL DEFAULT 0,
  komu bigint(20) unsigned NOT NULL DEFAULT 0,
  co varchar(12) NOT NULL,
  popis varchar(200) NOT NULL DEFAULT '',
  eur bigint(20) NOT NULL DEFAULT 0,
  dovod varchar(200) NOT NULL DEFAULT '',
  pred longtext NOT NULL,
  raz varchar(40) DEFAULT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY raz (raz),
  KEY vec (typ,vec)
) {$wpdb->get_charset_collate()};" );
}

/** Zapíše zásah. $z = stĺpce tabuľky okrem id a cas. Vráti, či sa to podarilo. */
function mytn_vlast_zapis( $z ) {
	global $wpdb;
	$z  = array( 'cas' => mytn_rv_teraz() ) + $z + array( 'pred' => '' );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_vlast_tab() . ' (' . implode( ',', array_keys( $z ) ) . ') VALUES (' . implode( ',', array_fill( 0, count( $z ), '%s' ) ) . ')', array_values( $z ) ) ); // phpcs:ignore WordPress.DB -- IGNORE: opakovaný kľúč raz nie je chyba, len sa nezapíše
}

function mytn_vlast_depo( $id ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_poz_tab() . ' WHERE id = %d', $id ) ); // phpcs:ignore WordPress.DB
}

function mytn_vlast_kde( $r ) {
	return mytn_poz_miesta()[ $r->poz ]['n'] ?? $r->poz;
}

/** Koľko hráč za depo zaplatil. Pri $obj len za tento objekt. */
function mytn_vlast_plat( $r, $obj = 0 ) {
	$O = mytn_poz_objekty( $r );
	return (int) ( $obj ? array_sum( array_column( array_filter( $O, fn( $o ) => $o['i'] === $obj ), 'c' ) ) : $r->plat + array_sum( array_column( $O, 'c' ) ) );
}

/** Suma, ktorá sa pri zásahu vráti: nic, vykup = ako pri predaji, vsetko. Pri zmazanom účte niet komu. */
function mytn_vlast_vrat( $r, $ako, $obj = 0 ) {
	$e = mytn_vlast_plat( $r, $obj );
	return ! get_userdata( (int) $r->user_id ) ? 0 : ( 'vsetko' === $ako ? $e : ( 'vykup' === $ako ? (int) round( $e * mytn_poz_nast()['vykup'] / 100 ) : 0 ) );
}

/**
 * Skontroluje zásah do depa. $in: co, obj, komu, nazov, vrat, text. Vráti WP_Error, alebo { co, eur, popis, od = správa majiteľovi, komu = správa novému majiteľovi }.
 */
function mytn_vlast_plan( $r, $in ) {
	global $wpdb;
	$zle = fn( $t ) => new WP_Error( 'vlast', $t );
	$co  = $in['co'] ?? '';
	if ( ! $r ) {
		return $zle( 'Toto depo už neexistuje.' );
	}
	if ( ! isset( MYTN_VLAST_CO[ $co ] ) ) {
		return $zle( 'Taký zásah stránka nepozná.' );
	}
	if ( '' === $in['text'] ) {
		return $zle( 'Napíš dôvod, hráč ho uvidí v hre.' );
	}
	$depo = '„' . $r->nazov . '“ (' . mytn_vlast_kde( $r ) . ')';
	$eur  = in_array( $co, array( 'prevod', 'odober', 'zbur' ), true ) ? mytn_vlast_vrat( $r, $in['vrat'], 'zbur' === $co ? $in['obj'] : 0 ) : 0;
	$v    = $eur ? ' Na účet sa ti vrátilo ' . mytn_rv_eur( $eur ) . '.' : '';
	$o    = array( 'co' => $co, 'eur' => $eur, 'popis' => '', 'komu' => '' );
	switch ( $co ) {
		case 'prevod':
			if ( ! get_userdata( $in['komu'] ) || (int) $r->user_id === $in['komu'] ) {
				return $zle( 'Vyber hráča, ktorý depo dostane.' );
			}
			return array( 'od' => 'Správca previedol tvoje depo ' . $depo . ' na iného hráča.' . $v, 'komu' => 'Správca ti dal depo ' . $depo . '. Nájdeš ho v časti Moje impérium.' ) + $o;
		case 'odober':
			return array( 'od' => 'Správca ti odobral depo ' . $depo . '.' . $v ) + $o;
		case 'zbur':
			$x = array_column( mytn_poz_objekty( $r ), null, 'i' )[ $in['obj'] ] ?? null;
			if ( ! $x ) {
				return $zle( 'Tento objekt už v depe nie je.' );
			}
			$n = mytn_poz_druhy()[ $x['t'] ]['n'] ?? $x['t'];
			return array( 'popis' => $n, 'od' => 'Správca zbúral v tvojom depe ' . $depo . ' objekt ' . $n . '.' . $v ) + $o;
		case 'nazov':
			if ( '' === $in['nazov'] || $in['nazov'] === $r->nazov ) {
				return $zle( 'Napíš nový názov, najviac 28 znakov.' );
			}
			return array( 'popis' => 'Z „' . $r->nazov . '“ na „' . $in['nazov'] . '“', 'od' => 'Správca premenoval tvoje depo ' . $depo . ' na „' . $in['nazov'] . '“.' ) + $o;
		default:
			if ( (int) $r->skry === ( 'skry' === $co ? 1 : 0 ) ) {
				return $zle( 'skry' === $co ? 'Depo už skryté je.' : 'Depo je v hre už vidieť.' );
			}
			return array( 'od' => 'skry' === $co ? 'Správca skryl tvoje depo ' . $depo . ', ostatní hráči ho v hre nevidia.' : 'Tvoje depo ' . $depo . ' je v hre znova vidieť.' ) + $o;
	}
}

/** Urobí potvrdený zásah. $rev a $eur sú z potvrdenia: keď sa depo alebo suma medzitým zmenili, nestane sa nič. Vráti text alebo WP_Error. */
function mytn_vlast_urob( $id, $rev, $eur, $in, $kto ) {
	global $wpdb;
	$t   = mytn_poz_tab();
	$r   = mytn_vlast_depo( $id );
	$p   = $r && (int) $r->rev !== $rev ? new WP_Error( 'vlast', 'Depo sa medzitým zmenilo, nič sa nestalo. Skontroluj ho a skús to znova.' ) : mytn_vlast_plan( $r, $in );
	$zle = function ( $x ) use ( $wpdb ) {
		$wpdb->query( 'ROLLBACK' ); // phpcs:ignore WordPress.DB
		return new WP_Error( 'vlast', $x );
	};
	if ( is_wp_error( $p ) ) {
		return $p;
	}
	if ( $p['eur'] !== $eur ) {
		return new WP_Error( 'vlast', 'Suma na vrátenie sa medzitým zmenila, nič sa nestalo. Potvrď zásah znova.' );
	}
	$uid = (int) $r->user_id;
	$O   = mytn_poz_objekty( $r );
	// phpcs:disable WordPress.DB -- zásah, peniaze, záznam aj správa naraz, alebo nič; číslo rev pustí len prvé kliknutie
	$wpdb->query( 'START TRANSACTION' );
	switch ( $p['co'] ) {
		case 'odober':
			$n = $wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE id = %d AND rev = %d", $id, $rev ) );
			break;
		case 'prevod': // vystavené vozidlá patria pôvodnému majiteľovi, na koľajach neostanú
			$n = $wpdb->query( $wpdb->prepare( "UPDATE $t SET user_id = %d, data = %s, rev = rev + 1 WHERE id = %d AND rev = %d", $in['komu'], wp_json_encode( array_map( fn( $o ) => isset( $o['v'] ) ? array( 'v' => array() ) + $o : $o, $O ) ), $id, $rev ) );
			break;
		case 'zbur':
			$n = $wpdb->query( $wpdb->prepare( "UPDATE $t SET data = %s, rev = rev + 1 WHERE id = %d AND rev = %d", wp_json_encode( array_values( array_filter( $O, fn( $o ) => $o['i'] !== $in['obj'] ) ) ), $id, $rev ) );
			break;
		case 'nazov':
			$n = $wpdb->query( $wpdb->prepare( "UPDATE $t SET nazov = %s, rev = rev + 1 WHERE id = %d AND rev = %d", $in['nazov'], $id, $rev ) );
			break;
		default:
			$n = $wpdb->query( $wpdb->prepare( "UPDATE $t SET skry = %d, rev = rev + 1 WHERE id = %d AND rev = %d", 'skry' === $p['co'] ? 1 : 0, $id, $rev ) );
	}
	// phpcs:enable
	if ( 1 !== (int) $n ) {
		return $zle( 'Depo sa medzitým zmenilo, nič sa nestalo. Skontroluj ho a skús to znova.' );
	}
	$komu = 'prevod' === $p['co'] ? $in['komu'] : 0;
	if ( ! mytn_vlast_zapis( array( 'kto' => $kto, 'typ' => 'depo', 'vec' => $id, 'kde' => mytn_vlast_kde( $r ), 'od' => $uid, 'komu' => $komu, 'co' => $p['co'], 'popis' => mb_substr( $p['popis'], 0, 200 ), 'eur' => $eur, 'dovod' => $in['text'], 'pred' => wp_json_encode( $r ) ) ) ) {
		$e = $zle( 'Zásah sa nepodarilo zapísať do záznamu, preto sa nič nestalo. Skús to znova.' );
		mytn_vlast_install(); // tabuľka po vydaní nevznikla
		return $e;
	}
	if ( $eur && ! mytn_na_ucet( $uid, $eur, 'depo', 'Vrátené od správcu, ' . mytn_vlast_kde( $r ) ) ) {
		return $zle( 'Peniaze sa nepodarilo vrátiť, preto sa nič nestalo.' );
	}
	if ( get_userdata( $uid ) ) {
		mytn_rv_zapis( $uid, $kto, 'majetok', $p['od'], $in['text'] );
	}
	if ( $komu ) {
		mytn_rv_zapis( $komu, $kto, 'majetok', $p['komu'], $in['text'] );
	}
	$wpdb->query( 'COMMIT' ); // phpcs:ignore WordPress.DB
	return MYTN_VLAST_CO[ $p['co'] ] . '. ' . ( $eur ? 'Na účet sa vrátilo ' . mytn_rv_eur( $eur ) . '. ' : '' ) . ( get_userdata( $uid ) || $komu ? 'Hráč dostal v hre správu.' : '' );
}

/** Koľko depá zarobili svojmu terajšiemu majiteľovi (len hráčovi $uid, 0 = všetkým): číslo depa => { spolu, d30 }. Rátajú sa len denné príjmy od kúpy alebo posledného prevodu.
 * Kľúč pohybu sa končí kódom pozemku, staršie sa končia dňom a sú z čias, keď mal hráč len jeden pozemok. */
function mytn_vlast_zarobky( $uid = 0 ) {
	global $wpdb;
	$o = array();
	$l = mytn_vlast_tab();
	$q = "SELECT p.id, SUM(q.suma) spolu, SUM(CASE WHEN q.cas >= %d THEN q.suma ELSE 0 END) d30 FROM " . mytn_poz_tab() . " p JOIN {$wpdb->prefix}mytn_pohyby q ON q.user_id = p.user_id AND q.druh = 'depo' AND q.raz LIKE %s AND ( q.raz LIKE CONCAT(%s, p.poz) OR q.raz LIKE %s )
		WHERE " . ( $uid ? 'p.user_id = ' . (int) $uid . ' AND ' : '' ) . "q.cas >= p.cas * 1000 AND q.cas >= COALESCE((SELECT MAX(z.cas) FROM $l z WHERE z.typ = 'depo' AND z.vec = p.id AND z.co = 'prevod'), 0) GROUP BY p.id";
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( $q, mytn_rv_teraz() - 30 * 86400000, 'depo-%', '%-', 'depo-%-20__-__-__' ) ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ (int) $r->id ] = array( 'spolu' => (int) $r->spolu, 'd30' => (int) $r->d30 );
	}
	return $o;
}

// ---------------------------------------------------------------- podiely v staniciach (includes/podiely.php), sýpky (includes/sypky.php), bane (includes/bane.php), podniky (includes/priemysel.php) a farmy (includes/farmy.php)

/** Majetok, ktorý sa prevádza a odoberá celý: karta = parameter záložky, zal = jej názov, n = názov, naj = nadpis zásahu, to = zámená do viet, pr = funkcia s prehľadom, k = stĺpec s kľúčom, co = názvy podľa kľúča (null = kľúč je meno stanice). */
function mytn_vlast_kusy() {
	return array(
		'sypka' => array( 'karta' => 'sypky', 'zal' => 'Sýpky', 'n' => 'Sýpka', 'naj' => 'sýpku', 'to' => array( 'Túto', 'tvoju', 'ju' ), 'pr' => 'mytn_syp_prehlad', 'k' => 'st', 'co' => null ),
		'bana'  => array( 'karta' => 'bane', 'zal' => 'Bane', 'n' => 'Baňa', 'naj' => 'baňu', 'to' => array( 'Túto', 'tvoju', 'ju' ), 'pr' => 'mytn_ban_prehlad', 'k' => 'bana', 'co' => defined( 'MYTN_BANE' ) ? MYTN_BANE : array() ),
		'priemysel' => array( 'karta' => 'priemysel', 'zal' => 'Priemysel', 'n' => 'Podnik', 'naj' => 'podnik', 'to' => array( 'Tento', 'tvoj', 'ho' ), 'pr' => 'mytn_prm_prehlad', 'k' => 'podnik', 'co' => function_exists( 'mytn_prm_miesta' ) ? mytn_prm_miesta() : array() ),
		'kupele' => array( 'karta' => 'kupele', 'zal' => 'Kúpele', 'n' => 'Kúpele', 'naj' => 'kúpele', 'to' => array( 'Tieto', 'tvoje', 'ich' ), 'pr' => 'mytn_kup_prehlad', 'k' => 'kupele', 'co' => defined( 'MYTN_KUP_MIEST' ) ? MYTN_KUP_MIEST : array() ),
		'letisko' => array( 'karta' => 'letiska', 'zal' => 'Letiská', 'n' => 'Letisko', 'naj' => 'letisko', 'to' => array( 'Toto', 'tvoje', 'ho' ), 'pr' => 'mytn_let_prehlad', 'k' => 'letisko', 'co' => function_exists( 'mytn_let_vsetky' ) ? mytn_let_vsetky() : array() ),
		'kupalisko' => array( 'karta' => 'kupaliska', 'zal' => 'Kúpaliská', 'n' => 'Kúpalisko', 'naj' => 'kúpalisko', 'to' => array( 'Toto', 'tvoje', 'ho' ), 'pr' => 'mytn_kpa_prehlad', 'k' => 'kupalisko', 'co' => defined( 'MYTN_KUPALISKA' ) ? MYTN_KUPALISKA : array() ),
		'rdepo' => array( 'karta' => 'rdepa', 'zal' => 'Rušňové depá', 'n' => 'Depo', 'naj' => 'rušňové depo', 'to' => array( 'Toto', 'tvoje', 'ho' ), 'pr' => 'mytn_rdp_prehlad', 'k' => 'rdepo', 'co' => function_exists( 'mytn_rdepa' ) ? mytn_rdepa() : array() ),
		'urad'      => array( 'karta' => 'urad', 'zal' => 'Dopravný úrad', 'n' => 'Areál', 'naj' => 'areál', 'to' => array( 'Tento', 'tvoj', 'ho' ), 'pr' => 'mytn_ur_prehlad', 'k' => 'urad', 'co' => defined( 'MYTN_URAD' ) ? MYTN_URAD : array() ),
		'psych'     => array( 'karta' => 'psychiatria', 'zal' => 'Vyšetrovňa', 'n' => 'Budova', 'naj' => 'budovu', 'to' => array( 'Túto', 'tvoju', 'ju' ), 'pr' => 'mytn_psych_prehlad', 'k' => 'budova', 'co' => defined( 'MYTN_PSYCH' ) ? MYTN_PSYCH : array() ),
		'stadion' => array( 'karta' => 'stadiony', 'zal' => 'Štadióny', 'n' => 'Štadión', 'naj' => 'štadión', 'to' => array( 'Tento', 'tvoj', 'ho' ), 'pr' => 'mytn_sta_prehlad', 'k' => 'stadion', 'co' => defined( 'MYTN_STADIONY' ) ? array_map( fn( $q ) => array( 'n' => $q['n'] . ', ' . $q['m'] ) + $q, MYTN_STADIONY ) : array() ),
		'farma' => array( 'karta' => 'farmy', 'zal' => 'Farmy', 'n' => 'Farma', 'naj' => 'farmu', 'to' => array( 'Túto', 'tvoju', 'ju' ), 'pr' => 'mytn_far_prehlad', 'k' => 'farma', 'co' => defined( 'MYTN_FARMY' ) ? MYTN_FARMY : array() ),
		'vozidlo' => array( 'karta' => 'vozidla', 'zal' => 'Vozidlá', 'n' => 'Vozidlo', 'naj' => 'vozidlo', 'to' => array( 'Toto', 'tvoje', 'ho' ), 'pr' => 'mytn_vlast_voz_prehlad', 'k' => 'id', 'co' => array() ),
	);
}

/** Riadky prehľadu; st = kľúč zásahu, n = názov pre správcu, m = názov do vety, kde = stanica. */
function mytn_vlast_riadky( $typ, $st = '' ) {
	$q = mytn_vlast_kusy()[ $typ ];
	$o = array();
	foreach ( ! function_exists( $q['pr'] ) ? array() : ( 'vozidlo' === $typ ? $q['pr']( (int) $st ) : $q['pr']() ) as $r ) {
		$r->st  = (string) $r->{$q['k']};
		if ( 'vozidlo' === $typ ) { // názov a kód už má
			$r->m = $r->n;
			$o[]  = $r;
			continue;
		}
		$r->n   = null === $q['co'] ? $r->st : ( $q['co'][ $r->st ]['n'] ?? $r->st );
		$r->kde = null === $q['co'] ? $r->st : ( $q['co'][ $r->st ]['st'] ?? '' );
		$r->m   = str_starts_with( $r->n, $q['n'] . ' ' ) ? mb_substr( $r->n, mb_strlen( $q['n'] ) + 1 ) : $r->n; // za slovom baňa sa slovo Baňa neopakuje
		$o[]    = $r;
	}
	return $o;
}

/** Prevedie alebo odoberie celý kus. Vráti array( podarilo sa, vrátené € ). */
function mytn_vlast_kus_urob( $in, $co, $nahrada ) {
	list( $typ, $st, $od, $komu ) = array( $in['typ'], $in['st'], $in['hrac'], $in['komu'] );
	if ( 'vozidlo' === $typ ) {
		return mytn_vlast_voz_urob( $in, $co, $nahrada );
	}
	if ( 'priemysel' === $typ ) {
		return 'prevod' === $co ? array( mytn_prm_admin_prevod( $st, $od, $komu ), 0 ) : mytn_prm_admin_odober( $st, $od, $nahrada );
	}
	if ( 'stadion' === $typ ) {
		return 'prevod' === $co ? array( mytn_sta_admin_prevod( $st, $od, $komu ), 0 ) : mytn_sta_admin_odober( $st, $od, $nahrada );
	}
	if ( 'kupele' === $typ ) {
		return 'prevod' === $co ? array( mytn_kup_admin_prevod( $od, $komu ), 0 ) : mytn_kup_admin_odober( $od, $nahrada );
	}
	if ( 'psych' === $typ ) {
		return 'prevod' === $co ? array( mytn_psych_admin_prevod( $st, $od, $komu ), 0 ) : mytn_psych_admin_odober( $st, $od, $nahrada );
	}
	if ( 'urad' === $typ ) {
		return 'prevod' === $co ? array( mytn_ur_admin_prevod( $st, $od, $komu ), 0 ) : mytn_ur_admin_odober( $st, $od, $nahrada );
	}
	if ( 'kupalisko' === $typ ) {
		return 'prevod' === $co ? array( mytn_kpa_admin_prevod( $st, $od, $komu ), 0 ) : mytn_kpa_admin_odober( $st, $od, $nahrada );
	}
	if ( 'rdepo' === $typ ) {
		return 'prevod' === $co ? array( mytn_rdp_admin_prevod( $st, $od, $komu ), 0 ) : mytn_rdp_admin_odober( $st, $od, $nahrada );
	}
	if ( 'letisko' === $typ ) {
		return 'prevod' === $co ? array( mytn_let_admin_prevod( $st, $od, $komu ), 0 ) : mytn_let_admin_odober( $st, $od, $nahrada );
	}
	if ( 'prevod' === $co ) {
		return array( 'farma' === $typ ? mytn_far_admin_prevod( $st, $od, $komu ) : ( 'bana' === $typ ? mytn_ban_admin_prevod( $st, $od, $komu ) : mytn_syp_admin_prevod( $st, $od, $komu ) ), 0 );
	}
	return 'farma' === $typ ? mytn_far_admin_odober( $st, $od, $nahrada ) : ( 'bana' === $typ ? mytn_ban_admin_odober( $st, $od, $nahrada ) : mytn_syp_admin_odober( $st, $od, $nahrada ) );
}

/** Ceny posledných $ks percent hráča v stanici, tých, na ktoré siahne zásah. */
function mytn_vlast_pod_ceny( $st, $uid, $ks ) {
	global $wpdb;
	return array_map( 'intval', (array) $wpdb->get_col( $wpdb->prepare( 'SELECT plat FROM ' . mytn_pod_tab() . ' WHERE st = %s AND user_id = %d ORDER BY cas DESC, c DESC LIMIT %d', $st, $uid, $ks ) ) ); // phpcs:ignore WordPress.DB
}

/** Sýpka, baňa alebo farma hráča, alebo null. */
function mytn_vlast_kus( $typ, $st, $uid ) {
	foreach ( mytn_vlast_riadky( $typ, $st ) as $r ) {
		if ( $r->st === $st && (int) $r->user_id === $uid ) {
			return $r;
		}
	}
	return null;
}

/** Skontroluje zásah do podielu, sýpky, bane alebo farmy. $in: typ (podiel, sypka, bana, farma), co (prevod, odober), st, hrac, ks, komu, vrat, text. Vráti WP_Error alebo { co, eur, od, komu }. */
function mytn_vlast_pod_plan( $in ) {
	$zle = fn( $t ) => new WP_Error( 'vlast', $t );
	if ( ! in_array( $in['co'], array( 'prevod', 'odober' ), true ) ) {
		return $zle( 'Taký zásah stránka nepozná.' );
	}
	$kus = mytn_vlast_kusy()[ $in['typ'] ] ?? null;
	if ( $kus ) {
		$s = mytn_vlast_kus( $in['typ'], $in['st'], $in['hrac'] );
		$C = $s ? array( (int) $s->plat ) : array();
	} else {
		$C = $in['ks'] > 0 && 'podiel' === $in['typ'] ? mytn_vlast_pod_ceny( $in['st'], $in['hrac'], $in['ks'] ) : array();
	}
	if ( 'cbanka' === $in['typ'] ) {
		$C = mytn_vlast_cb_ceny( $in['hrac'], $in['ks'] );
		if ( ! $C ) {
			return $zle( 'Toľko percent banky hráč nemá. Banka sa delí po ' . intdiv( 100, MYTN_CB_DIELY ) . ' %.' );
		}
	} elseif ( ! $C || ( ! $kus && count( $C ) < $in['ks'] ) ) {
		return $zle( $kus ? $kus['to'][0] . ' ' . $kus['naj'] . ' už hráč nemá.' : 'Toľko percent tejto stanice hráč nemá.' );
	}
	if ( '' === $in['text'] ) {
		return $zle( 'Napíš dôvod, hráč ho uvidí v hre.' );
	}
	$p = $kus ? $kus['naj'] . ( $s->n === $s->kde ? ' v stanici ' : ' ' ) . $s->m : 'podiel ' . $in['ks'] . ( 'cbanka' === $in['typ'] ? ' % centrálnej banky' : ' % stanice ' . $in['st'] );
	if ( 'prevod' === $in['co'] && $kus && mytn_vlast_kus( $in['typ'], $in['st'], $in['komu'] ) ) {
		return $zle( 'Tento hráč už ' . ( array( 'letisko' => 'toto letisko', 'kupalisko' => 'toto kúpalisko', 'rdepo' => 'toto depo', 'urad' => 'tento areál', 'stadion' => 'tento štadión', 'priemysel' => 'taký podnik', 'farma' => 'takú farmu', 'kupele' => 'kúpele' )[ $in['typ'] ] ?? 'túto ' . $kus['naj'] ) . ' má.' ); // to isté môže mať viac hráčov, ale každý len raz
	}
	if ( 'prevod' === $in['co'] ) {
		return ! get_userdata( $in['komu'] ) || $in['komu'] === $in['hrac'] ? $zle( 'Vyber hráča, ktorý majetok dostane.' )
			: array( 'co' => 'prevod', 'eur' => 0, 'od' => 'Správca previedol ' . ( $kus['to'][1] ?? 'tvoj' ) . ' ' . $p . ' na iného hráča.', 'komu' => 'Správca ti dal ' . $p . '. Nájdeš ' . ( $kus['to'][2] ?? 'ho' ) . ( 'vozidlo' === $in['typ'] ? ' v depe.' : ' v časti Moje impérium.' ) );
	}
	$e = 'vsetko' === $in['vrat'] ? array_sum( $C ) : 0;
	return array( 'co' => 'odober', 'eur' => $e, 'od' => 'Správca ti odobral ' . $p . '.' . ( $e ? ' Na účet sa ti vrátilo ' . mytn_rv_eur( $e ) . '.' : '' ), 'komu' => '' );
}

/** Urobí potvrdený zásah do podielu, sýpky, bane alebo farmy. Kľúč $raz z potvrdenia sa zapíše do záznamu ako prvý, preto druhé kliknutie nič neurobí. */
function mytn_vlast_pod_urob( $eur, $raz, $in, $kto ) {
	global $wpdb;
	$p = strlen( $raz ) < 12 ? new WP_Error( 'vlast', 'Formulár je neúplný, vyplň ho znova.' ) : mytn_vlast_pod_plan( $in );
	if ( is_wp_error( $p ) ) {
		return $p;
	}
	if ( $p['eur'] !== $eur ) {
		return new WP_Error( 'vlast', 'Majetok sa medzitým zmenil, nič sa nestalo. Potvrď zásah znova.' );
	}
	$kus = mytn_vlast_kusy()[ $in['typ'] ] ?? null;
	$x   = $kus ? mytn_vlast_kus( $in['typ'], $in['st'], $in['hrac'] ) : null;
	$cb  = 'cbanka' === $in['typ'];
	$kde = $x ? $x->kde : ( $cb ? MYTN_CB_MIESTO['n'] : $in['st'] );
	$ks  = $in['ks'] . ( $cb ? ' % centrálnej banky' : ' % stanice' );
	$wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB
	$zle = function ( $x ) use ( $wpdb ) {
		$wpdb->query( 'ROLLBACK' ); // phpcs:ignore WordPress.DB
		return new WP_Error( 'vlast', $x );
	};
	$pred = 'odober' === $p['co'] ? wp_json_encode( mytn_vlast_odtlacok( $in ), JSON_UNESCAPED_UNICODE ) : ''; // z neho sa dá zásah vrátiť späť
	if ( ! mytn_vlast_zapis( array( 'kto' => $kto, 'typ' => $in['typ'], 'vec' => 'vozidlo' === $in['typ'] ? (int) $in['st'] : 0, 'pred' => (string) $pred, 'kde' => mb_substr( $kde, 0, 80 ), 'od' => $in['hrac'], 'komu' => 'prevod' === $p['co'] ? $in['komu'] : 0, 'co' => $p['co'], 'popis' => $x ? $kus['n'] . ( $x->n === $kde ? '' : ' ' . $x->m ) : $ks, 'eur' => $eur, 'dovod' => $in['text'], 'raz' => substr( md5( $raz ), 0, 32 ) ) ) ) {
		$e = $zle( 'Tento zásah je už hotový alebo sa nedal zapísať, druhýkrát sa nič nestalo.' );
		mytn_vlast_install();
		return $e;
	}
	if ( $kus ) {
		$n = mytn_vlast_kus_urob( $in, $p['co'], $eur > 0 );
		$n = array( $n[0] ? $in['ks'] : -1, $n[1] );
	} elseif ( $cb ) {
		$n = mytn_vlast_cb_urob( $in, $p['co'], $eur > 0 );
	} else {
		$n = 'prevod' === $p['co'] ? array( mytn_pod_admin_prevod( $in['st'], $in['hrac'], $in['komu'], $in['ks'] ), 0 ) : mytn_pod_admin_odober( $in['st'], $in['hrac'], $in['ks'], $eur > 0 );
	}
	if ( array( $in['ks'], $eur ) !== array( (int) $n[0], (int) $n[1] ) ) {
		return $zle( 'Majetok sa medzitým zmenil, nič sa nestalo. Skontroluj ho a skús to znova.' );
	}
	mytn_rv_zapis( $in['hrac'], $kto, 'majetok', $p['od'], $in['text'] );
	if ( $p['komu'] ) {
		mytn_rv_zapis( $in['komu'], $kto, 'majetok', $p['komu'], $in['text'] );
	}
	$wpdb->query( 'COMMIT' ); // phpcs:ignore WordPress.DB
	return MYTN_VLAST_CO[ $p['co'] ] . ': ' . ( $x ? mb_strtolower( $kus['n'] ) . ( $x->n === $kde ? ' v stanici ' : ' ' ) . $x->m : $ks . ( $cb ? '' : ' ' . $in['st'] ) ) . '. ' . ( $eur ? 'Na účet sa vrátilo ' . mytn_rv_eur( $eur ) . '. ' : '' ) . 'Hráč dostal v hre správu.';
}
