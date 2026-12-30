<?php
/**
 * My Trains: reštart misie. Hráč môže misiu začať odznova kedykoľvek aj po zlyhaní a zaplatí polovicu ceny odomknutia misie.
 * Cena odomknutia jednej misie = cena toho, čo misie odomyká, delená ich počtom. Reštart nikdy nestojí viac ako polovica základnej odmeny misie, inak by sa pri drahých baniach a farmách neoplatil.
 * Misie, ktoré sa neodomykajú kúpou, majú reštart zadarmo. Peniaze sa strhnú až po všetkých kontrolách misie (akcie prijat a bmzac s poľom restart), za jednu rozohratú misiu len raz.
 * Tresty, denný limit, pozastavený preukaz ani odmeny reštart nemení. Vo dvojici musia súhlasiť obaja a platí ten, kto reštart navrhol.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_RES_SUHLAS = 120000;   // ms, koľko platí návrh aj súhlas druhého hráča
const MYTN_RES_ZNOVA  = 120000;   // ms po zaplatení, počas ktorých sa ten istý reštart nezaplatí druhýkrát (vypadnuté spojenie)
const MYTN_RES_MS     = 10800000; // staršia misia sa už nereštartuje

/** Cena odomknutia jednej misie: id => €. Misie bane majú pred id „bm-“. */
function mytn_res_odomknutie() {
	$o   = array();
	$daj = function ( $L, $cena ) use ( &$o ) {
		foreach ( $L as $id ) {
			$o[ $id ] = (int) round( $cena / max( 1, count( $L ) ) );
		}
	};
	$n   = mytn_pod_nast();
	$pct = fn( $st, $k ) => (int) ( mytn_misie_kup_podiel( $st, $k )[2] ?? 0 );
	foreach ( MYTN_MISIE_PODIEL as $st => $q ) {
		$daj( $q['id'], 'ja' === $q['kto'] ? $n['misie'] : $pct( $st, 1 ) );
	}
	if ( defined( 'MYTN_PANCIER' ) ) {
		$daj( MYTN_PANCIER, $pct( MYTN_PANCIER_ST, 1 ) );
	}
	if ( defined( 'MYTN_CIERNA' ) ) {
		$daj( MYTN_CIERNA, $pct( MYTN_CIERNA_ST, 1 ) );
	}
	if ( defined( 'MYTN_ZACHRANA' ) ) {
		$daj( MYTN_ZACHRANA, defined( 'MYTN_PRESTAVBA' ) ? (int) MYTN_PRESTAVBA : 45000 ); // cena prestavby na bežné koľaje
	}
	if ( defined( 'MYTN_VOJNA' ) ) {
		$daj( MYTN_VOJNA, mytn_poz_nast()['c']['bunker'] ?? 0 );
	}
	if ( defined( 'MYTN_KORYTNICA' ) && function_exists( 'mytn_kup_nast' ) ) {
		$daj( MYTN_KORYTNICA, mytn_kup_nast()['cena'] ?? 0 );
	}
	if ( defined( 'MYTN_FAN' ) ) { // otvorí ich aj najlacnejší štadión
		$daj( MYTN_FAN, min( array_intersect_key( mytn_sta_nast(), array_flip( array_map( fn( $k ) => 'cena_' . $k, array_keys( MYTN_STADIONY ) ) ) ) ) );
	}
	if ( defined( 'MYTN_ZLATO_DVAJA' ) ) {
		$daj( MYTN_ZLATO_DVAJA, $n['zlcena'] * $n['zlmisie'] );
	}
	if ( defined( 'MYTN_CB_SAM' ) ) {
		$daj( array_merge( MYTN_CB_SAM, MYTN_CB_DVAJA ), mytn_cb_cena( mytn_cb_nast() ) );
	}
	if ( defined( 'MYTN_FARMY' ) ) {
		$f = mytn_far_nast();
		foreach ( MYTN_FARMY as $k => $q ) {
			$daj( $q['m'], $f[ 'cena_' . $k ] ?? $q['cena'] );
		}
	}
	if ( defined( 'MYTN_BM' ) ) {
		$b = mytn_ban_nast();
		$S = array();
		foreach ( array_keys( mytn_bm_misie() ) as $id ) {
			$S[ mytn_bm_bana( $id )['bana'] ][] = 'bm-' . $id;
		}
		if ( isset( $S[ MYTN_BM_BANA ] ) && defined( 'MYTN_ZLATO_PRIBEH' ) ) {
			$S[ MYTN_BM_BANA ][] = MYTN_ZLATO_PRIBEH;
		}
		foreach ( $S as $k => $L ) {
			$daj( $L, $b[ 'cena_' . $k ] ?? 0 );
		}
	}
	return $o;
}

/** Cena reštartu misie v €. */
function mytn_res_cena( $id ) {
	$odo = mytn_res_odomknutie()[ $id ] ?? 0;
	$eur = 0 === strpos( $id, 'bm-' ) ? (int) ( mytn_bm_misie()[ substr( $id, 3 ) ]['eur'] ?? 0 ) : (int) ( mytn_misie_moje()['hlavne'][ $id ]['eur'] ?? 0 );
	return max( 0, (int) round( ( $eur > 0 ? min( $odo, $eur ) : $odo ) / 2 ) );
}

/** Posledná nedokončená misia vodiča: array( id misie, kľúč rozohratej misie, druh, názov ) alebo null. $id = '' nájde poslednú. */
function mytn_res_posledna( $uid, $id, $now ) {
	global $wpdb;
	$o = null;
	if ( 0 !== strpos( $id, 'bm-' ) ) {
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT id, druh, start, stav, data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND start > %d AND data LIKE %s ORDER BY id DESC LIMIT 1", $uid, $now - MYTN_RES_MS, '%"vl":"' . ( '' === $id ? '' : $wpdb->esc_like( $id ) . '"' ) . '%' ) ); // phpcs:ignore WordPress.DB
		$v = $r && 'hotova' !== $r->stav ? (string) ( json_decode( (string) $r->data, true )['vl'] ?? '' ) : '';
		if ( '' !== $v ) {
			$o = array( 'id' => $v, 'kluc' => 'm' . (int) $r->id, 'druh' => $r->druh, 'n' => mytn_res_nazov( $v ), 'od' => (int) $r->start );
		}
	}
	foreach ( (array) ( mytn_bm_stav( $uid )['posl'] ?? array() ) as $k => $z ) {
		if ( ( '' === $id || 'bm-' . $k === $id ) && $z > $now - MYTN_RES_MS && isset( mytn_bm_misie()[ $k ] ) && ( ! $o || $z > $o['od'] ) ) {
			$o = array( 'id' => 'bm-' . $k, 'kluc' => 'b' . $uid . '-' . $z, 'druh' => '', 'n' => mytn_bm_misie()[ $k ]['n'], 'od' => (int) $z );
		}
	}
	return $o;
}

/** Druhý hráč z dvojice, ak je teraz v hre, inak 0. Kto odišiel, súhlas nedáva. */
function mytn_res_druhy( $uid, $now ) {
	global $wpdb;
	$d = mytn_spol( $uid, $now );
	if ( ! $d ) {
		return 0;
	}
	$b = mytn_bm_ide( $d['s'], $now );
	return ( $b && ( $b['pc'] ?? 0 ) > $now - 40000 ) || $wpdb->get_var( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $d['s'], $now - 40000 ) ) ? (int) $d['s'] : 0; // phpcs:ignore WordPress.DB
}

/** Platný návrh reštartu dvojice, ktorú vedie $vodic, alebo null: od = kto navrhol a platí, komu, id, kluc, cas, ano. */
function mytn_res_navrh( $vodic, $now ) {
	$n = get_transient( 'mytn_res_' . $vodic );
	return is_array( $n ) && $n['cas'] > $now - MYTN_RES_SUHLAS ? $n : null;
}

/** Názov misie, ktorý je aj v popise platby. */
function mytn_res_nazov( $id ) {
	return (string) ( 0 === strpos( $id, 'bm-' ) ? mytn_bm_misie()[ substr( $id, 3 ) ]['n'] ?? '' : mytn_misie_hlavne()[ $id ]['nazov'] ?? '' );
}

/** Je reštart tejto rozohratej misie práve zaplatený? Potom sa stratila len odpoveď a druhýkrát sa neplatí. Kľúč: m a číslo misie, alebo b, hráč a začiatok misie bane. */
function mytn_res_uz( $uid, $id, $kluc, $now ) {
	global $wpdb;
	if ( ! is_string( $kluc ) || ! preg_match( '/^(m\d+|b' . (int) $uid . '-\d+)$/', $kluc ) || ( 'b' === $kluc[0] ) !== ( 0 === strpos( $id, 'bm-' ) ) ) {
		return false;
	}
	if ( 'm' === $kluc[0] && ! $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE id = %d AND user_id = %d", (int) substr( $kluc, 1 ), $uid ) ) ) { // phpcs:ignore WordPress.DB
		return false;
	}
	return (bool) $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_pohyby WHERE raz = %s AND popis = %s AND cas > %d", 'restart-' . $kluc, mb_substr( mytn_res_nazov( $id ), 0, 200 ), $now - MYTN_RES_ZNOVA ) ); // phpcs:ignore WordPress.DB
}

/** Strhne cenu reštartu, volá sa po všetkých kontrolách misie. $kluc = rozohratá misia, ktorú pozná hra (kvôli zopakovanej požiadavke). Vráti null alebo WP_Error. */
function mytn_res_plat( $uid, $id, $kluc, $now ) {
	$zle  = fn( $t ) => new WP_Error( 'restart', $t, array( 'status' => 409 ) );
	if ( mytn_res_uz( $uid, $id, $kluc, $now ) ) {
		return null; // zaplatené, len odpoveď sa stratila
	}
	$p = mytn_res_posledna( $uid, $id, $now );
	if ( ! $p ) {
		return null; // nie je čo reštartovať, misia sa začína ako obyčajne
	}
	$plati = $uid;
	$druhy = mytn_res_druhy( $uid, $now );
	if ( $druhy ) {
		$n = mytn_res_navrh( $uid, $now );
		if ( ! $n || empty( $n['ano'] ) || $n['id'] !== $id || ! in_array( $druhy, array( $n['od'], $n['komu'] ), true ) ) {
			return $zle( 'S reštartom musí súhlasiť aj ' . mytn_meno( $druhy ) . '.' );
		}
		$plati = (int) $n['od'];
	}
	$cena = mytn_res_cena( $id );
	if ( ! mytn_zaplat( $plati, $cena, 'misia', $p['n'], 'restart-' . $p['kluc'] ) && ! mytn_pohyb_je( 'restart-' . $p['kluc'] ) ) {
		return $zle( ( $plati === $uid ? 'Na reštart nemáš dosť peňazí' : mytn_meno( $plati ) . ' nemá na reštart dosť peňazí' ) . ', stojí ' . number_format( $cena, 0, ',', ' ' ) . ' €.' );
	}
	delete_transient( 'mytn_res_' . $uid );
	return null;
}

/** Akcie: resinfo (cena a zostatok), resziadaj (návrh druhému hráčovi), resodp (odpoveď ano 1 alebo 0). vl = id misie, prázdne = posledná misia, kluc = reštart, na ktorý neprišla odpoveď; pomocník sa vždy pýta na misiu svojho vodiča. */
function mytn_res_rest( $uid, $in, $now ) {
	$zle = fn( $t ) => new WP_Error( 'restart', $t, array( 'status' => 409 ) );
	$a   = (string) $in['akcia'];
	$d   = mytn_spol( $uid, $now );
	$vod = $d ? (int) $d['vodic'] : $uid;
	if ( 'resodp' === $a ) {
		$n = mytn_res_navrh( $vod, $now );
		if ( ! $n || $n['komu'] !== $uid ) {
			return $zle( 'Tento návrh už neplatí.' );
		}
		if ( empty( $in['ano'] ) ) {
			delete_transient( 'mytn_res_' . $vod );
		} else {
			set_transient( 'mytn_res_' . $vod, array( 'ano' => 1, 'cas' => $now ) + $n, 300 );
		}
		mytn_spol_sprava( $uid, $n['od'], empty( $in['ano'] ) ? 'spolresnie' : 'spolresano', $n['id'], -1, $now );
		return array( 'ok' => true, 'id' => $n['id'], 'vediem' => $vod === $uid ? 1 : 0 );
	}
	$p = mytn_res_posledna( $vod, $vod === $uid && is_string( $in['vl'] ?? null ) ? $in['vl'] : '', $now );
	if ( ! $p ) {
		return $zle( $vod === $uid ? 'Táto misia sa už reštartovať nedá, vyber si ju znova v ponuke Hrať online.' : 'Vodič teraz nemá misiu, ktorá sa dá reštartovať.' );
	}
	$druhy = mytn_res_druhy( $uid, $now );
	$cena  = mytn_res_cena( $p['id'] );
	$pr    = mytn_profil( $uid );
	if ( 'resinfo' === $a ) {
		if ( $vod === $uid && mytn_res_uz( $uid, $p['id'], $in['kluc'] ?? '', $now ) ) { // predošlý pokus je zaplatený, ostáva ho dokončiť
			$cena      = 0;
			$druhy     = 0;
			$p['kluc'] = $in['kluc'];
		}
		$z = '' === $p['druh'] ? null : mytn_preukaz_chyba( $vod, $p['druh'] );
		return array( 'id' => $p['id'], 'n' => $p['n'], 'kluc' => $p['kluc'], 'cena' => $cena, 'peniaze' => (int) $pr['peniaze'], 'druhy' => $druhy ? mytn_meno( $druhy ) : '', 'vediem' => $vod === $uid ? 1 : 0, 'zam' => is_wp_error( $z ) ? $z->get_error_message() : '' );
	}
	if ( 'resziadaj' === $a ) {
		if ( ! $druhy ) {
			return $vod === $uid ? array( 'ok' => true, 'netreba' => 1 ) : $zle( 'Vodič teraz nie je v hre.' );
		}
		if ( (int) $pr['peniaze'] < $cena ) {
			return $zle( 'Na reštart nemáš dosť peňazí.' );
		}
		$n = mytn_res_navrh( $vod, $now );
		if ( $n && ( $n['komu'] === $uid || $n['cas'] > $now - 15000 ) ) {
			return $zle( $n['komu'] === $uid ? 'Druhý hráč už reštart navrhol, odpovedz mu.' : 'Návrh už odišiel, počkaj na odpoveď.' );
		}
		set_transient( 'mytn_res_' . $vod, array( 'od' => $uid, 'komu' => $druhy, 'id' => $p['id'], 'cas' => $now, 'ano' => 0 ), 300 );
		mytn_spol_sprava( $uid, $druhy, 'spolres', $p['n'], -1, $now );
		return array( 'ok' => true );
	}
	return new WP_Error( 'restart', 'Neznáma akcia.', array( 'status' => 400 ) );
}
