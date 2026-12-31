<?php
/**
 * My Trains: vozidlá a centrálna banka na stránke Vlastníctvo, odtlačok majetku pred odobratím a jeho vrátenie späť.
 * Pri odobratí sa do záznamu mytn_vlast_log, stĺpec pred, uložia celé riadky z tabuľky majetku: { r: riadky, s: vlastné súpravy hráča pri vozidle }. Pri depe je v ňom priamo riadok depa.
 * Vrátenie je nový záznam co = vratit s kľúčom raz = spat-číslo pôvodného, preto sa jeden zásah dá vrátiť len raz.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Vozidlá všetkých hráčov, pri $id len jedno: id, user_id, plat, cas, n názov, kde = kód. Kresby sa nenačítavajú, sú veľké. Cvičný rušeň je zadarmo. */
function mytn_vlast_voz_prehlad( $id = 0 ) {
	global $wpdb;
	$C = mytn_cennik();
	$o = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, user_id, rusen, typ, cena plat, cas FROM {$wpdb->prefix}mytn_garaz WHERE id = %d OR %d = 0 ORDER BY id DESC", $id, $id ) ) as $r ) { // phpcs:ignore WordPress.DB
		$r->n    = $C[ $r->rusen ? 'r' : 'v' ][ $r->typ ]['n'] ?? $r->typ;
		$r->kde  = strtoupper( mytn_garaz_kod( $r ) );
		$r->plat = mytn_cvicny_rusen( (int) $r->user_id ) === (int) $r->id ? 0 : (int) $r->plat;
		$r->zar  = 0;
		$o[]     = $r;
	}
	return $o;
}

/** Podiely v centrálnej banke v tvare prehľadu staníc. */
function mytn_vlast_cb_prehlad() {
	return array_map( function ( $r ) {
		$r->st = 'cbanka';
		return $r;
	}, mytn_cb_prehlad() );
}

/** Ceny posledných dielov banky, ktoré spolu dajú $ks percent. Prázdne pole, keď ich toľko hráč nemá alebo percentá nesedia na celé diely. */
function mytn_vlast_cb_ceny( $uid, $ks ) {
	$d = intdiv( 100, MYTN_CB_DIELY );
	$C = $ks > 0 && 0 === $ks % $d ? array_slice( mytn_cb_diely( $uid ), 0, intdiv( $ks, $d ) ) : array();
	return count( $C ) * $d === $ks ? array_map( 'intval', array_column( $C, 'plat', 'c' ) ) : array();
}

/** Prevedie alebo odoberie podiel v banke. Beží v transakcii; skončené dni ešte dostane pôvodný majiteľ. Vráti array( percentá, vrátené € ). */
function mytn_vlast_cb_urob( $in, $co, $nahrada ) {
	$C = mytn_vlast_cb_ceny( $in['hrac'], $in['ks'] );
	delete_transient( 'mytn_bohati' );
	if ( 'prevod' === $co ) {
		mytn_profil_zaloz( $in['komu'] );
		return array( $C && mytn_cb_obchod_presun( 'cbanka', count( $C ), $in['hrac'], $in['komu'], time() ) ? $in['ks'] : 0, 0 );
	}
	if ( ! $C || false === mytn_cb_vyplat( $in['hrac'], 0 ) || count( mytn_cb_zmaz( $in['hrac'], $C ) ) !== count( $C ) ) {
		return array( 0, 0 );
	}
	$e = $nahrada ? array_sum( $C ) : 0;
	mytn_na_ucet( $in['hrac'], $e, 'cbanka', 'Náhrada za podiel v centrálnej banke od správcu' );
	return array( $in['ks'], $e );
}

/** Prevedie alebo odoberie vozidlo. Odobraté zmizne aj z vlastných súprav hráča. */
function mytn_vlast_voz_urob( $in, $co, $nahrada ) {
	global $wpdb;
	$id = (int) $in['st'];
	$r  = mytn_vlast_voz_prehlad( $id )[0] ?? null;
	if ( ! $r || $id < 1 || (int) $r->user_id !== $in['hrac'] ) {
		return array( false, 0 );
	}
	$e = 0;
	if ( 'prevod' === $co ) {
		mytn_profil_zaloz( $in['komu'] );
		$ok = mytn_obch_presun( 'vozidlo', $id, 1, $in['hrac'], $in['komu'], array( 'drzat' => 0 ) );
	} else {
		$ok = 1 === (int) $wpdb->delete( $wpdb->prefix . 'mytn_garaz', array( 'id' => $id, 'user_id' => $in['hrac'] ), array( '%d', '%d' ) ); // phpcs:ignore WordPress.DB
		$e  = $nahrada ? (int) $r->plat : 0;
		$ok && mytn_na_ucet( $in['hrac'], $e, 'spravca', 'Náhrada za vozidlo od správcu: ' . $r->n );
	}
	if ( $ok ) {
		update_user_meta( $in['hrac'], 'mytn_supravy_moje', wp_slash( wp_json_encode( mytn_vlast_bez_vozidla( mytn_garaz_supravy( $in['hrac'] ), mytn_garaz_kod( $r ) ) ) ) );
		mytn_garaz_zmena( $in['hrac'] );
		'prevod' === $co && mytn_garaz_zmena( $in['komu'] );
	}
	return array( $ok, $e );
}

/** Vlastné súpravy bez vozidla s týmto kódom. */
function mytn_vlast_bez_vozidla( $S, $kod ) {
	foreach ( $S as $i => $x ) {
		$S[ $i ]['voz'] = array_values( array_diff( $x['voz'] ?? array(), array( $kod ) ) );
		$S[ $i ]['rus'] = ( $x['rus'] ?? '' ) === $kod ? '' : ( $x['rus'] ?? '' );
	}
	return $S;
}

// ---------------------------------------------------------------- odtlačok a vrátenie späť

/** Kde je majetok uložený: typ => array( tabuľka, stĺpec s kľúčom alebo '' ). */
function mytn_vlast_tabulky() {
	global $wpdb;
	return array(
		'podiel'    => array( 'mytn_pod_tab', 'st' ),
		'cbanka'    => array( 'mytn_cb_tab', '' ),
		'sypka'     => array( 'mytn_syp_tab', 'st' ),
		'bana'      => array( 'mytn_ban_tab', 'bana' ),
		'priemysel' => array( 'mytn_prm_tab', 'podnik' ),
		'kupele'    => array( 'mytn_kup_tab', '' ),
		'letisko'   => array( 'mytn_let_tab', 'letisko' ),
		'kupalisko' => array( 'mytn_kpa_tab', 'kupalisko' ),
		'rdepo'     => array( 'mytn_rdp_tab', 'rdepo' ),
		'urad'      => array( 'mytn_ur_tab', 'urad' ),
		'psych'     => array( 'mytn_psych_tab', 'budova' ),
		'stadion'   => array( 'mytn_sta_tab', 'stadion' ),
		'farma'     => array( 'mytn_far_tab', 'farma' ),
		'vozidlo'   => array( fn() => $wpdb->prefix . 'mytn_garaz', 'id' ),
		'depo'      => array( 'mytn_poz_tab', 'id' ),
	);
}

/** Riadky, ktoré odobratie zmaže, zamknuté do konca transakcie. Volá sa tesne pred odobratím. */
function mytn_vlast_odtlacok( $in ) {
	global $wpdb;
	list( $t, $k ) = mytn_vlast_tabulky()[ $in['typ'] ];
	$q = $wpdb->prepare( 'SELECT * FROM ' . $t() . ' WHERE user_id = %d', $in['hrac'] ) . ( $k ? $wpdb->prepare( " AND $k = %s", $in['st'] ) : '' ) . ( 'stadion' === $in['typ'] ? ' AND kon = 0' : '' ); // phpcs:ignore WordPress.DB
	if ( in_array( $in['typ'], array( 'podiel', 'cbanka' ), true ) ) { // v rovnakom poradí ich berie aj odobratie
		$q .= $wpdb->prepare( ' ORDER BY cas DESC, c DESC LIMIT %d', 'podiel' === $in['typ'] ? $in['ks'] : intdiv( $in['ks'] * MYTN_CB_DIELY, 100 ) );
	}
	return array( 'r' => (array) $wpdb->get_results( $q . ' FOR UPDATE', ARRAY_A ) ) + ( 'vozidlo' === $in['typ'] ? array( 's' => mytn_garaz_supravy( $in['hrac'] ) ) : array() ); // phpcs:ignore WordPress.DB
}

function mytn_vlast_log( $id ) {
	global $wpdb;
	return $id > 0 ? $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_vlast_tab() . ' WHERE id = %d', $id ) ) : null; // phpcs:ignore WordPress.DB
}

/** Ktoré z týchto záznamov už správca vrátil späť. */
function mytn_vlast_vratene( $ids ) {
	global $wpdb;
	return $ids ? array_map( fn( $x ) => (int) substr( $x, 5 ), (array) $wpdb->get_col( $wpdb->prepare( 'SELECT raz FROM ' . mytn_vlast_tab() . ' WHERE raz IN (' . implode( ',', array_fill( 0, count( $ids ), '%s' ) ) . ')', array_map( fn( $i ) => 'spat-' . (int) $i, array_values( $ids ) ) ) ) ) : array(); // phpcs:ignore WordPress.DB
}

/** Odtlačok zo záznamu: { r, s } alebo null, keď sa tento zásah vrátiť nedá. */
function mytn_vlast_pred( $z ) {
	$d = $z && 'odober' === $z->co && isset( mytn_vlast_tabulky()[ $z->typ ] ) ? json_decode( (string) $z->pred, true ) : null;
	if ( is_array( $d ) && 'depo' === $z->typ ) {
		$d = array( 'r' => array( $d ) );
	}
	return is_array( $d ) && ! empty( $d['r'] ) ? $d : null;
}

/** Zapíše riadky späť. Vráti '' alebo dôvod, prečo to nejde. Beží v transakcii, pri chybe ju volajúci zruší. */
function mytn_vlast_obnov( $z, $d ) {
	global $wpdb;
	$typ = $z->typ;
	$t   = mytn_vlast_tabulky()[ $typ ][0]();
	$obs = array( 'podiel' => 'V tejto stanici už nie je dosť voľných percent, medzitým ich kúpili iní hráči.', 'cbanka' => 'V banke už nie je dosť voľných percent, medzitým ich kúpili iní hráči.', 'psych' => 'Vyšetrovňu medzitým kúpil iný hráč.', 'depo' => 'Pozemok už má iný hráč alebo si tento hráč medzitým kúpil iné depo.' )[ $typ ] ?? 'Hráč taký majetok medzitým znova má.';
	foreach ( $d['r'] as $r ) {
		if ( ! is_array( $r ) || (int) ( $r['user_id'] ?? 0 ) !== (int) $z->od ) {
			return 'Záznam tohto zásahu je poškodený.';
		}
		if ( 'stadion' === $typ ) { // odobratie riadok nemaže, len ho uzavrie
			if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE IGNORE $t SET kon = 0 WHERE id = %d AND user_id = %d AND kon > 0", $r['id'], $z->od ) ) ) { // phpcs:ignore WordPress.DB
				return $obs;
			}
			continue;
		}
		if ( 'cbanka' === $typ ) { // dni, keď podiel nemal, mohol dostať niekto iný
			$r['den'] = mytn_ms_datum( mytn_polnoc() );
		}
		if ( 'psych' === $typ ) { // kým mu nepatrila, nerátalo sa, či hrá
			$r['bol'] = time();
		}
		$max = 'podiel' === $typ ? MYTN_POD_HRACI : ( 'cbanka' === $typ ? MYTN_CB_DIELY : 0 );
		$K   = array_filter( array_keys( $r ), fn( $k ) => 1 === preg_match( '/^[a-z_0-9]+$/', $k ) );
		$ok  = false;
		foreach ( $max ? array_unique( array_merge( array( (int) $r['c'] ), range( 1, $max ) ) ) : array( 0 ) as $c ) { // pôvodné číslo dielu mohol dostať iný hráč
			if ( $max ) {
				$r['c'] = $c;
			}
			$n = $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (" . implode( ',', $K ) . ') VALUES (' . implode( ',', array_fill( 0, count( $K ), '%s' ) ) . ')', array_map( fn( $k ) => (string) $r[ $k ], $K ) ) ); // phpcs:ignore WordPress.DB
			if ( false === $n ) {
				return 'Majetok sa nepodarilo uložiť do databázy.';
			}
			$ok = 1 === (int) $n;
			if ( $ok ) {
				break;
			}
		}
		if ( ! $ok ) {
			return $obs;
		}
	}
	return '';
}

/** Vráti odobratý majetok hráčovi. $stiahni = náhrada, ktorú vtedy dostal, sa mu strhne z účtu. Vráti text alebo WP_Error. */
function mytn_vlast_spat( $id, $stiahni, $text, $kto ) {
	global $wpdb;
	$zle = fn( $x ) => new WP_Error( 'vlast', $x );
	$z   = mytn_vlast_log( $id );
	$d   = mytn_vlast_pred( $z );
	if ( ! $d ) {
		return $zle( 'Tento zásah sa späť vrátiť nedá.' );
	}
	if ( '' === $text ) {
		return $zle( 'Napíš dôvod, hráč ho uvidí v hre.' );
	}
	$uid = (int) $z->od;
	if ( ! get_userdata( $uid ) ) {
		return $zle( 'Účet tohto hráča už neexistuje.' );
	}
	$eur = $stiahni ? (int) $z->eur : 0;
	$co  = 'depo' === $z->typ ? 'Depo' : $z->popis;
	$co .= '' !== $z->kde && 'vozidlo' !== $z->typ && 'cbanka' !== $z->typ ? ', ' . $z->kde : '';
	$wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB
	$e = '';
	if ( ! mytn_vlast_zapis( array( 'kto' => $kto, 'typ' => $z->typ, 'vec' => $z->vec, 'kde' => $z->kde, 'od' => $uid, 'co' => 'vratit', 'popis' => $z->popis, 'eur' => $eur, 'dovod' => $text, 'raz' => 'spat-' . (int) $z->id ) ) ) {
		$e = 'Tento zásah je už vrátený späť.';
	} elseif ( $eur && 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_profil SET peniaze = peniaze - %d WHERE user_id = %d AND peniaze >= %d", $eur, $uid, $eur ) ) ) { // phpcs:ignore WordPress.DB -- mytn_zaplat() si môže otvoriť vlastnú transakciu
		$e = 'Hráč nemá na účte ' . mytn_rv_eur( $eur ) . ', ktoré vtedy dostal. Vráť majetok bez stiahnutia peňazí.';
	} elseif ( $eur && ! mytn_pohyb( $uid, -$eur, 'spravca', 'Stiahnutá náhrada, správca vrátil majetok: ' . $co ) ) {
		$e = 'Peniaze sa nepodarilo stiahnuť.';
	} else {
		$e = mytn_vlast_obnov( $z, $d );
	}
	if ( '' !== $e ) {
		$wpdb->query( 'ROLLBACK' ); // phpcs:ignore WordPress.DB
		return $zle( $e . ' Nič sa nezmenilo.' );
	}
	mytn_rv_zapis( $uid, $kto, 'majetok', 'Správca ti vrátil majetok: ' . $co . '.' . ( $eur ? ' Z účtu sa stiahlo ' . mytn_rv_eur( $eur ) . ', ktoré si dostal ako náhradu.' : '' ), $text );
	$wpdb->query( 'COMMIT' ); // phpcs:ignore WordPress.DB
	delete_transient( 'mytn_bohati' );
	if ( 'vozidlo' === $z->typ ) {
		$kod = mytn_garaz_kod( (object) $d['r'][0] );
		$S   = is_array( $d['s'] ?? null ) ? $d['s'] : array();
		if ( mytn_garaz_supravy( $uid ) === mytn_vlast_bez_vozidla( $S, $kod ) ) { // súpravy sa odvtedy nezmenili, vozidlo sa do nich vráti
			update_user_meta( $uid, 'mytn_supravy_moje', wp_slash( wp_json_encode( $S ) ) );
		}
		mytn_garaz_zmena( $uid );
	}
	return 'Vrátené späť: ' . $co . '. ' . ( $eur ? 'Z účtu hráča sa stiahlo ' . mytn_rv_eur( $eur ) . '. ' : '' ) . 'Hráč dostal v hre správu.';
}

// ---------------------------------------------------------------- kto čo vlastní

/** Všetok majetok hráčov: hráč => riadky array( typ, st kľúč, n názov, kde, ks percentá alebo 0, plat, cas, id depa ). */
function mytn_vlast_vsetko() {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_poz_tab() . ' ORDER BY cas' ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ (int) $r->user_id ][] = array( 'typ' => 'depo', 'st' => (string) $r->id, 'n' => $r->nazov, 'kde' => mytn_vlast_kde( $r ), 'ks' => 0, 'plat' => mytn_vlast_plat( $r ), 'cas' => (int) $r->cas );
	}
	foreach ( mytn_pod_prehlad() as $r ) {
		$o[ (int) $r->user_id ][] = array( 'typ' => 'podiel', 'st' => $r->st, 'n' => $r->st, 'kde' => '', 'ks' => (int) $r->ks, 'plat' => (int) $r->plat, 'cas' => (int) $r->cas );
	}
	foreach ( mytn_vlast_cb_prehlad() as $r ) {
		$o[ (int) $r->user_id ][] = array( 'typ' => 'cbanka', 'st' => 'cbanka', 'n' => MYTN_CB_MIESTO['n'], 'kde' => '', 'ks' => (int) $r->ks, 'plat' => (int) $r->plat, 'cas' => (int) $r->cas );
	}
	foreach ( array_keys( mytn_vlast_kusy() ) as $typ ) {
		foreach ( mytn_vlast_riadky( $typ ) as $r ) {
			$o[ (int) $r->user_id ][] = array( 'typ' => $typ, 'st' => $r->st, 'n' => $r->n, 'kde' => $r->kde === $r->n ? '' : $r->kde, 'ks' => 0, 'plat' => (int) $r->plat, 'cas' => (int) $r->cas );
		}
	}
	return $o;
}
