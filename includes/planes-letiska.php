<?php
/**
 * My Planes: letiská Slovenska na kúpu okrem Bratislavy, Košíc, Popradu a Liskovej, tie sú v includes/letiska.php.
 * Zoznam a ceny: data/letiska-planes.json, vyrába tools/letiska-ceny.py. Ceny 60 000 až 1 000 000 € podľa veľkosti schválil majiteľ 1. 1. 2027.
 * Kupuje sa tou istou cestou ako ostatné: POST my-trains/v1/letiska { akcia: 'planes' | 'kup' | 'predaj', letisko, cena }, tabuľka je spoločná. To isté letisko môže mať viac hráčov. Tieto letiská zatiaľ nič nezarábajú ani nestoja.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** id (rovnaké ako v assets/letiska.json) => n názov, kod ICAO, st najbližšia stanica, lo, la, cena, typ, dr dĺžka dráhy v m, po povrch (0 asfalt, 1 betón, 2 tráva), bud počet budov. */
function mypl_letiska() {
	static $L = null;
	if ( null === $L ) {
		$L = is_file( MYTN_DIR . 'data/letiska-planes.json' ) ? (array) json_decode( (string) file_get_contents( MYTN_DIR . 'data/letiska-planes.json' ), true ) : array(); // phpcs:ignore WordPress.WP.AlternativeFunctions -- vlastný súbor doplnku
		foreach ( $L as &$q ) {
			$q['n'] = 'Letisko ' . $q['n'];
		}
		unset( $q );
	}
	return $L;
}

/** Zoznam pre mapu a menu: všetky letiská vrátane štyroch hlavných, s cenou a s tým, či ho hráč má. vykup = koľko dostane pri predaji, v = koľko hráčov ho vlastní, caka = dní do začiatku predaja. */
function mypl_letiska_stav( $uid ) {
	$n = mytn_let_nast();
	$V = array();
	$J = array();
	$P = array(); // predané akcie letiska
	mypl_akcie_db();
	foreach ( mytn_let_prehlad() as $r ) {
		$V[ $r->letisko ] = 1 + ( $V[ $r->letisko ] ?? 0 );
		$P[ $r->letisko ] = (int) ( $r->ks ?? 0 ) + ( $P[ $r->letisko ] ?? 0 );
		if ( $uid && (int) $r->user_id === (int) $uid ) {
			$J[ $r->letisko ] = $r;
		}
	}
	$o = array();
	foreach ( mytn_let_vsetky() as $id => $b ) {
		$o[] = array( 'id' => $id, 'n' => $b['n'], 'kod' => $b['kod'], 'st' => $b['st'], 'lo' => $b['lo'], 'la' => $b['la'], 'cena' => mytn_let_cena( $id, $n ), 'ja' => isset( $J[ $id ] ), 'v' => $V[ $id ] ?? 0, 'caka' => (int) mytn_let_caka( $id ) )
			+ ( isset( $J[ $id ] ) ? array( 'vykup' => mytn_let_vykup( $J[ $id ], $n ) ) : array() )
			+ ( isset( MYTN_LETISKA[ $id ] ) ? array() : array( 'akcia' => mypl_akcia_cena( $id, $n ), 'ks' => (int) ( $J[ $id ]->ks ?? 0 ), 'max' => MYPL_AKC_HRAC, 'volne' => max( 0, MYPL_AKC_SPOLU - ( $P[ $id ] ?? 0 ) ), 'vykup1' => isset( $J[ $id ] ) ? mypl_akcie_vykup( $J[ $id ], 1, $n ) : 0, 'prava' => mypl_akcie_prava( (int) ( $J[ $id ]->ks ?? 0 ) ) ) )
			+ array_intersect_key( $b, array( 'typ' => 1, 'dr' => 1, 'po' => 1, 'bud' => 1 ) );
	}
	return $o;
}

// ---------------------------------------------------------------- akcie malých letísk
/*
 * Majiteľ 1. 1. 2027: malé letisko sa nekupuje celé, kupujú sa jeho akcie. Sú dotáciou letisku, nič nezarábajú a dávajú práva.
 * Letisko má MYPL_AKC_SPOLU akcií, hráč ich môže mať najviac MYPL_AKC_HRAC, jedna stojí 1 % ceny letiska. Pri predaji sa vráti to isté percento ako pri ostatných letiskách.
 * Počet akcií je v stĺpci ks tabuľky mytn_letiska, plat je spolu zaplatené. ks = 0 má len veľké letisko a Lisková, tie sa kupujú celé.
 */
const MYPL_AKC_SPOLU = 100;
const MYPL_AKC_HRAC  = 10;
/** Od koľkých akcií platí ktoré právo. Pozemok pri letisku sa zatiaľ nepredáva, právo je pripravené. */
const MYPL_AKC_PRAVA = array( 'start' => 1, 'hangar' => 5, 'pozemok' => 10 );

function mypl_akcia_cena( $id, $n ) {
	return max( 1, (int) round( mytn_let_cena( $id, $n ) / MYPL_AKC_SPOLU ) );
}

/** Práva hráča s $ks akciami: start = štart a pristátie bez poplatku a domáce letisko, hangar = státie v hangári a lacnejšie opravy, pozemok = smie kúpiť pozemok pri letisku. */
function mypl_akcie_prava( $ks ) {
	return array_map( fn( $od ) => $ks >= $od ? 1 : 0, MYPL_AKC_PRAVA );
}

/** Má hráč na malom letisku toto právo? Pre ďalší kód (poplatky, hangár, pozemky). */
function mypl_akcie_ma( $uid, $id, $pravo ) {
	$r = $uid && isset( mypl_letiska()[ $id ] ) ? mytn_let_riadok( $id, $uid ) : null;
	return $r && (int) ( $r->ks ?? 0 ) >= ( MYPL_AKC_PRAVA[ $pravo ] ?? PHP_INT_MAX );
}

/** Koľko hráč dostane za predaj $kolko akcií. */
function mypl_akcie_vykup( $r, $kolko, $n ) {
	$ks = max( 1, (int) ( $r->ks ?? 0 ) );
	return (int) floor( (int) $r->plat * min( $kolko, $ks ) / $ks * $n['vykup'] / 100 );
}

/** Kúpa a predaj akcií, volá mytn_let_rest(). $in: ks = počet (1 až 10), cena = suma na potvrdenie. Vráti true alebo chybu. */
function mypl_akcie_rest( $uid, $id, $a, $in, $n ) {
	global $wpdb;
	$t   = mytn_let_tab();
	$ks  = max( 1, min( MYPL_AKC_HRAC, (int) ( $in['ks'] ?? 1 ) ) );
	$e   = (int) ( $in['cena'] ?? -1 );
	$men = mypl_letiska()[ $id ]['n'];
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'letisko', $x, array( 'status' => $s ) );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	if ( ! mypl_akcie_db() ) {
		return $zle( 'Akcie letísk sa pripravujú. Skús to o chvíľu znova.', 503 );
	}
	$r   = mytn_let_riadok( $id, $uid );
	$mam = (int) ( $r->ks ?? 0 );
	if ( 'kup' === $a ) {
		if ( ! ( function_exists( 'mytn_planes_smie' ) && mytn_planes_smie() ) ) {
			return $zle( 'Toto letisko zatiaľ nie je v ponuke.', 403 );
		}
		if ( ! $n['zap'] ) {
			return $zle( 'Kupovanie letísk je teraz vypnuté. Akcie, ktoré máš, ti ostávajú.' );
		}
		if ( $mam + $ks > MYPL_AKC_HRAC ) {
			return $zle( 'Na jednom letisku môžeš mať najviac ' . MYPL_AKC_HRAC . ' akcií.' );
		}
		$c = $ks * mypl_akcia_cena( $id, $n );
		if ( $e !== $c ) {
			return $zle( 'Akcie stoja ' . $eur( $c ) . '. Potvrď kúpu znova.' );
		}
		if ( ! mytn_zaplat( $uid, $c, 'letisko', 'Kúpa akcií (' . $ks . '): ' . $men ) ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		// spolu najviac MYPL_AKC_SPOLU akcií a hráč najviac MYPL_AKC_HRAC: podmienka je v tom istom príkaze, dve kúpy naraz ju neobídu
		$volne = $wpdb->prepare( '(SELECT s FROM (SELECT COALESCE(SUM(ks), 0) s FROM ' . $t . ' WHERE letisko = %s) x) + %d <= %d', $id, $ks, MYPL_AKC_SPOLU );
		$ok    = $r
			? $wpdb->query( $wpdb->prepare( 'UPDATE ' . $t . ' SET ks = ks + %d, plat = plat + %d WHERE letisko = %s AND user_id = %d AND ks > 0 AND ks + %d <= %d AND ', $ks, $c, $id, $uid, $ks, MYPL_AKC_HRAC ) . $volne ) // phpcs:ignore WordPress.DB
			: $wpdb->query( $wpdb->prepare( 'INSERT IGNORE INTO ' . $t . ' (letisko, user_id, plat, cas, ks) SELECT %s, %d, %d, %d, %d FROM (SELECT 1) y WHERE ', $id, $uid, $c, time(), $ks ) . $volne ); // phpcs:ignore WordPress.DB
		if ( 1 !== (int) $ok ) {
			mytn_na_ucet( $uid, $c, 'letisko', 'Vrátené, kúpa akcií sa nepodarila: ' . $men );
			return $zle( 'Toľko voľných akcií už letisko nemá. Peniaze sme ti vrátili.' );
		}
		return true;
	}
	if ( ! $r || $mam < 1 ) {
		return $zle( 'Na tomto letisku nemáš žiadnu akciu.' );
	}
	$ks = min( $ks, $mam );
	$v  = mypl_akcie_vykup( $r, $ks, $n );
	if ( $v !== $e ) {
		return $zle( 'Za akcie dostaneš ' . $eur( $v ) . '. Potvrď predaj znova.' );
	}
	$cast = (int) floor( (int) $r->plat * $ks / $mam );
	$ok   = $ks === $mam
		? $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . $t . ' WHERE letisko = %s AND user_id = %d AND ks = %d', $id, $uid, $mam ) ) // phpcs:ignore WordPress.DB
		: $wpdb->query( $wpdb->prepare( 'UPDATE ' . $t . ' SET ks = ks - %d, plat = plat - %d WHERE letisko = %s AND user_id = %d AND ks = %d', $ks, $cast, $id, $uid, $mam ) ); // phpcs:ignore WordPress.DB
	if ( 1 === (int) $ok ) {
		mytn_na_ucet( $uid, $v, 'letisko', 'Predaj akcií (' . $ks . '): ' . $men );
	}
	return true;
}

/**
 * Stĺpec ks a jednorazový prechod zo starej kúpy celého malého letiska na akcie. true = databáza je pripravená.
 * Prechod (schválil majiteľ 1. 1. 2027): kto mal celé malé letisko, má MYPL_AKC_HRAC akcií a rozdiel medzi zaplatenou cenou a cenou akcií dostal späť. Nič sa nemaže.
 * Pôvodný stav každého riadka (letisko, hráč, zaplatené, čas kúpy, vrátené) ostáva vo voľbe mypl_akcie_prechod. Vrátenie má vlastný kľúč pohybu, dvakrát sa nepripíše.
 */
function mypl_akcie_db() {
	global $wpdb;
	if ( 2 === (int) get_option( 'mypl_akcie_db' ) ) {
		return true;
	}
	$t = mytn_let_tab();
	$je = function () use ( $wpdb, $t ) { // existuje stĺpec ks? Otázka, ktorá bez neho zlyhá, chybu do denníka nepíše
		$st = method_exists( $wpdb, 'suppress_errors' ) ? $wpdb->suppress_errors( true ) : null;
		$wpdb->last_error = '';
		$wpdb->get_var( "SELECT ks FROM $t LIMIT 1" ); // phpcs:ignore WordPress.DB
		$e = '' === (string) $wpdb->last_error;
		null !== $st && $wpdb->suppress_errors( $st );
		return $e;
	};
	if ( ! $je() ) {
		mytn_letiska_install();
		if ( ! $je() ) {
			return false;
		}
	}
	if ( ! add_option( 'mypl_akcie_zamok', time(), '', false ) && time() - (int) get_option( 'mypl_akcie_zamok' ) < 120 ) {
		return false; // prechod práve robí iná požiadavka
	}
	update_option( 'mypl_akcie_zamok', time(), false );
	$n   = mytn_let_nast();
	$log = get_option( 'mypl_akcie_prechod', array() );
	$log = is_array( $log ) ? $log : array();
	foreach ( mytn_let_prehlad() as $r ) {
		if ( ! isset( mypl_letiska()[ $r->letisko ] ) || (int) $r->ks > 0 ) {
			continue;
		}
		$nove  = MYPL_AKC_HRAC * mypl_akcia_cena( $r->letisko, $n );
		$vrat  = max( 0, (int) $r->plat - $nove );
		$log[] = array( 'letisko' => $r->letisko, 'user_id' => (int) $r->user_id, 'plat' => (int) $r->plat, 'cas' => (int) $r->cas, 'ks' => MYPL_AKC_HRAC, 'plat_nove' => min( (int) $r->plat, $nove ), 'vratene' => $vrat, 'kedy' => time() );
		update_option( 'mypl_akcie_prechod', $log, false ); // najprv záznam, až potom zmena
		if ( 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET ks = %d, plat = %d WHERE letisko = %s AND user_id = %d AND ks = 0", MYPL_AKC_HRAC, min( (int) $r->plat, $nove ), $r->letisko, $r->user_id ) ) && $vrat ) { // phpcs:ignore WordPress.DB
			mytn_na_ucet( (int) $r->user_id, $vrat, 'letisko', 'Letisko sa zmenilo na akcie, vrátený rozdiel: ' . mypl_letiska()[ $r->letisko ]['n'], 'akcie-prechod-' . $r->letisko . '-' . (int) $r->user_id );
		}
	}
	update_option( 'mypl_akcie_db', 2 );
	delete_option( 'mypl_akcie_zamok' );
	return true;
}
