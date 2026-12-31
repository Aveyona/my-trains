<?php
/**
 * My Trains: misia „Odtiahnutie vozňov“. Odpojené vozne iného hráča, ktoré blokujú trať, smie za odmenu odtiahnuť ktokoľvek okrem ich majiteľa.
 * Ponuku počíta mytn_posunovac (includes/vozne.php). Prijatá misia má v zázname vozňov 'odt' = array( hráč, dokedy, misia ), takže ich nevezme nikto iný.
 * Po pripojení záznam ostáva v tabuľke s 'veza', len ho hráči nevidia: vozne tak nikdy neprídu o majiteľa, ani keď sa misia nedokončí.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ODT_EUR    = 1000; // základ odmeny, k nemu za každý vozeň
const MYTN_ODT_VOZEN  = 150;
const MYTN_ODT_XP     = 120;
const MYTN_ODT_VXP    = 15;
const MYTN_ODT_MAXV   = 15; // dlhšiu súpravu rušeň neutiahne
const MYTN_ODT_TRVA   = 1500000; // ms na celú misiu, potom vozne vezme posunovač
const MYTN_ODT_NAJMEN = 60000; // ms, rýchlejšie sa to stihnúť nedá
const MYTN_ODT_OD     = 180; // sekúnd, ktoré vozne musia zavadzať, kým sa ponúknu
const MYTN_ODT_KM     = 4;

/** Odmena za n vozňov: array( €, XP ). */
function mytn_odt_odmena( $n ) {
	$n = max( 1, min( 10, (int) $n ) );
	return array( MYTN_ODT_EUR + MYTN_ODT_VOZEN * $n, MYTN_ODT_XP + MYTN_ODT_VXP * $n );
}

/** Voľné bočné koľaje pre súpravu od najbližšej: array( array( hrana, stanica ), … ). */
function mytn_odt_kolaje( $d, $plne ) {
	if ( ! function_exists( 'mytn_vozne_dlzka' ) ) {
		return array(); // vozne.php sa pri aktualizácii nahráva o chvíľu neskôr
	}
	$l = mytn_vozne_dlzka( $d['voz'] );
	$o = array();
	foreach ( mytn_bocne()['k'] as $k ) {
		if ( $k[3] < $l + 20 || isset( $plne[ $k[0] ] ) || abs( $k[5] - $d['y'] ) > 0.05 ) {
			continue;
		}
		$m = mytn_vzd( $k[4], $k[5], $d['x'], $d['y'] );
		if ( $m <= MYTN_ODT_KM ) {
			$o[] = array( $m, (int) $k[0], (int) $k[1] );
		}
	}
	sort( $o );
	return array_map( function ( $q ) {
		return array( $q[1], $q[2] );
	}, array_slice( $o, 0, 16 ) );
}

/** Stoja vozne na koľaji, po ktorej jazdia vlaky? */
function mytn_odt_blokuje( $P ) {
	$trat = mytn_bocne()['trat'];
	foreach ( $P as $p ) {
		if ( isset( $trat[ $p[0] ] ) ) {
			return true;
		}
	}
	return false;
}

/** Hrany, na ktorých stoja odstavené vozne, okrem záznamu $bez. */
function mytn_odt_plne( $bez ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( "SELECT id, data FROM {$wpdb->prefix}mytn_vozne LIMIT 3000" ) as $r ) { // phpcs:ignore WordPress.DB
		$d = (int) $r->id === $bez ? null : json_decode( $r->data, true );
		foreach ( $d && empty( $d['veza'] ) ? $d['P'] ?? array() : array() as $p ) {
			$o[ $p[0] ] = 1;
		}
	}
	return $o;
}

/** Beží ešte misia, ktorá má vozne $d rezervované? */
function mytn_odt_ide( $d, $now ) {
	global $wpdb;
	return ! empty( $d['odt'] ) && $now < $d['odt'][1] && 'ide' === $wpdb->get_var( $wpdb->prepare( "SELECT stav FROM {$wpdb->prefix}mytn_misie WHERE id = %d", $d['odt'][2] ) ); // phpcs:ignore WordPress.DB
}

/** Veze ich ešte ten, kto ich pripojil? Vlak s vozňami musí byť online, najviac dve hodiny. */
function mytn_odt_veza( $d, $now ) {
	global $wpdb;
	if ( $now > $d['veza'] + 7200000 ) {
		return false;
	}
	$h = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $d['odt'][0] ) ); // phpcs:ignore WordPress.DB
	$p = $h ? json_decode( $h->data, true ) : null;
	return $now - $d['veza'] < 60000 || ( $p && $now - (int) $h->cas < 60000 && ! empty( $p['voz'] ) );
}

/** Ponuky misií z poslednej obchôdzky posunovača: id vozňov => array( €, XP, stanica ). */
function mytn_odt_ponuky() {
	$o = get_transient( 'mytn_odt_ponuky' );
	return is_array( $o ) ? $o : array();
}

/** Prečo hráč misiu dostať nemôže, prázdne = môže. */
function mytn_odt_preco( $uid, $maj, $now ) {
	if ( $uid === $maj ) {
		return 'Toto sú tvoje vozne. Odtiahni ich sám, odmena za ne nie je.';
	}
	if ( get_transient( 'mytn_odtp_' . $uid . '_' . $maj ) ) {
		return 'Vozne tohto hráča si už dnes za odmenu odťahoval, znova to pôjde o 24 hodín.';
	}
	return '';
}

/** Prijatie misie: { vozne }. */
function mytn_odt_zac( $uid, $in, $now ) {
	global $wpdb;
	$t   = $wpdb->prefix . 'mytn_vozne';
	$tm  = $wpdb->prefix . 'mytn_misie';
	$id  = (int) ( $in['vozne'] ?? 0 );
	$zle = function ( $x, $s = 409 ) {
		return new WP_Error( 'odtah', $x, array( 'status' => $s ) );
	};
	$r = $wpdb->get_row( $wpdb->prepare( "SELECT user_id, data FROM $t WHERE id = %d", $id ) ); // phpcs:ignore WordPress.DB
	$d = $r ? json_decode( $r->data, true ) : null;
	$p = mytn_odt_ponuky()[ $id ] ?? null;
	if ( ! $d || ! $p || ! empty( $d['zam'] ) || ! empty( $d['pos'] ) || ! empty( $d['veza'] ) ) {
		return $zle( 'Tieto vozne už odťahovať netreba.' );
	}
	if ( mytn_odt_ide( $d, $now ) ) {
		return $zle( 'Tieto vozne už ide odtiahnuť hráč ' . mytn_meno( (int) $d['odt'][0] ) . '.' );
	}
	$x = mytn_odt_preco( $uid, (int) $r->user_id, $now );
	if ( $x ) {
		return $zle( $x );
	}
	$x = mytn_preukaz_chyba( $uid, 'posun' );
	if ( $x ) {
		return $x;
	}
	$k = mytn_odt_kolaje( $d, mytn_odt_plne( $id ) );
	if ( ! $k ) {
		return $zle( 'V okolí nie je voľná koľaj, na ktorú by sa vozne zmestili.' );
	}
	if ( mytn_hav_casto( 'odtz', $uid, 6 ) ) {
		return $zle( 'Začal si priveľa odťahov, skús to neskôr.', 429 );
	}
	$n = count( $d['voz'] );
	$o = mytn_odt_odmena( $n );
	$wpdb->update( $tm, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $uid, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	$wpdb->insert( $tm, array( 'user_id' => $uid, 'druh' => 'posun', 'zac' => $p[2], 'ciel' => $p[2], 'start' => $now, 'peniaze' => $o[0], 'xp' => $o[1], 'data' => wp_json_encode( array( 'odt' => $id ) ) ), array( '%d', '%s', '%d', '%d', '%d', '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	$m        = (int) $wpdb->insert_id;
	$do       = $now + MYTN_ODT_TRVA;
	$d['odt'] = array( $uid, $do, $m );
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET data = %s WHERE id = %d AND data = %s", wp_json_encode( $d ), $id, $r->data ) ) ) { // phpcs:ignore WordPress.DB
		$wpdb->update( $tm, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'id' => $m ), array( '%s', '%d' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		return $zle( 'Vozne práve vzal niekto iný.' );
	}
	return array( 'id' => $m, 'vozne' => $id, 'n' => $n, 'stanica' => $p[2], 'kolaje' => array_column( $k, 0 ), 'do' => $do, 'peniaze' => $o[0], 'xp' => $o[1], 'meno' => mytn_meno( (int) $r->user_id ) );
}

/** Hráč misiu $m ukončil: nepripojené vozne sú hneď voľné. Pripojené ostávajú vo vlaku, kým ich neodstaví alebo neodíde. */
function mytn_odt_zrus( $m ) {
	global $wpdb;
	$t  = $wpdb->prefix . 'mytn_vozne';
	$id = (int) ( json_decode( (string) $m->data, true )['odt'] ?? 0 );
	$j  = $id ? $wpdb->get_var( $wpdb->prepare( "SELECT data FROM $t WHERE id = %d", $id ) ) : null; // phpcs:ignore WordPress.DB
	$d  = $j ? json_decode( $j, true ) : null;
	if ( $d && empty( $d['veza'] ) && (int) ( $d['odt'][2] ?? 0 ) === (int) $m->id ) {
		unset( $d['odt'] );
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET data = %s WHERE id = %d AND data = %s", wp_json_encode( $d ), $id, $j ) ); // phpcs:ignore WordPress.DB
	}
}

/** Rezervované vozne pripojil hráč s misiou: záznam ostáva, len je skrytý. null = vozne misiu nemajú, rieši ich bežné pravidlo. */
function mytn_odt_vezmi( $uid, $id, $r, $d, $now ) {
	global $wpdb;
	if ( ! empty( $d['veza'] ) ) {
		return new WP_Error( 'vozne', 'Tieto vozne už vzal iný rušeň.', array( 'status' => 409 ) );
	}
	if ( ! mytn_odt_ide( $d, $now ) ) {
		return null;
	}
	if ( (int) $d['odt'][0] !== $uid ) {
		return new WP_Error( 'vozne', 'Tieto vozne ide odtiahnuť hráč ' . mytn_meno( (int) $d['odt'][0] ) . '.', array( 'status' => 423 ) );
	}
	$d['veza'] = $now;
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_vozne SET data = %s WHERE id = %d AND data = %s", wp_json_encode( $d ), $id, $r->data ) ) ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'vozne', 'Skús to znova.', array( 'status' => 400 ) );
	}
	return array( 'ok' => true );
}

/** Hráč odstavil súpravu $p. Keď sú to vozne z odťahu, ostanú pôvodnému majiteľovi, a na bočnej koľaji sa vyplatí odmena. null = iné vozne. */
function mytn_odt_nechaj( $uid, $p, $in, $now ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_vozne';
	$r = null;
	foreach ( (array) $wpdb->get_results( "SELECT id, user_id, data FROM $t WHERE data LIKE '%\"veza\":%' LIMIT 50" ) as $q ) { // phpcs:ignore WordPress.DB
		$d = json_decode( $q->data, true );
		$a = $d['voz'];
		$b = $p['voz'];
		sort( $a );
		sort( $b );
		if ( (int) $d['odt'][0] === $uid && $a === $b ) {
			$r = $q;
			break;
		}
	}
	if ( ! $r ) {
		return null;
	}
	$id   = (int) $r->id;
	$plne = mytn_odt_plne( $id );
	$ide  = mytn_odt_ide( $d, $now );
	$voln = ! mytn_odt_blokuje( $p['P'] );
	foreach ( $p['P'] as $q ) {
		$voln = $voln && ! isset( $plne[ $q[0] ] );
	}
	$blizko = mytn_vzd( $p['x'], $p['y'], $d['x'], $d['y'] ) <= MYTN_ODT_KM + 3;
	$mis    = (int) $d['odt'][2];
	$hot    = $ide && $voln && $blizko;
	$n      = array_intersect_key( $p, array_flip( array( 'e', 's', 'd', 'x', 'y', 'P', 'voz' ) ) ) + $d;
	unset( $n['veza'], $n['st'] );
	if ( $hot || ! $ide ) {
		unset( $n['odt'] );
	}
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET cas = %d, data = %s WHERE id = %d AND data = %s", $now, wp_json_encode( $n ), $id, $r->data ) ) ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'vozne', 'Skús to znova.', array( 'status' => 409 ) );
	}
	$o = array( 'id' => $id );
	if ( ! $hot ) {
		return $o + array( 'odt' => array( 'nie' => ! $ide ? 'Čas na misiu vypršal, preto je bez odmeny. Ďakujeme aj tak.' : ( ! $voln ? 'Tu vozne stále zavadzajú. Pripoj ich a odstav na vyznačenú koľaj.' : 'Sem vozne nepatria. Odstav ich na vyznačenú koľaj.' ), 'koniec' => ! $ide ) );
	}
	return $o + array( 'odt' => mytn_odt_vyplat( $uid, (int) $r->user_id, $mis, $p, $in, $now ) );
}

/** Splnená misia: odmena raz, správa majiteľovi. */
function mytn_odt_vyplat( $uid, $maj, $mis, $p, $in, $now ) {
	global $wpdb;
	$tm = $wpdb->prefix . 'mytn_misie';
	$m  = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $tm WHERE id = %d", $mis ) ); // phpcs:ignore WordPress.DB
	$k  = max( 0.4, 1 - 0.15 * max( 0, min( 50, (int) ( $in['narazy'] ?? 0 ) ) ) );
	$bez  = ! mytn_smie_odmenu( $uid ) ? 'Odmena je len v jazde online bez cheatu.' : ( $now - (int) $m->start < MYTN_ODT_NAJMEN ? 'Odťah skončil príliš rýchlo, odmenu nemožno pripísať.' : mytn_odt_preco( $uid, $maj, $now ) );
	$smie = ! $bez;
	$eur  = $smie ? (int) round( $m->peniaze * $k ) : 0;
	$xp   = $smie ? (int) round( $m->xp * $k ) : 0;
	if ( 1 !== (int) $wpdb->update( $tm, array( 'stav' => 'hotova', 'koniec' => $now, 'peniaze' => $eur, 'xp' => $xp ), array( 'id' => $mis, 'stav' => 'ide' ), array( '%s', '%d', '%d', '%d' ), array( '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
		return array( 'nie' => 'Misia už bola uzavretá.', 'koniec' => true );
	}
	$pred = mytn_profil( $uid );
	$sp   = null;
	if ( $smie ) {
		set_transient( 'mytn_odtp_' . $uid . '_' . $maj, 1, DAY_IN_SECONDS );
		mytn_pripis( $uid, $xp, $eur, 0, false, 'odtah', true, 15 );
		$d  = mytn_spol( $uid, $now );
		$sp = $d && (int) $d['s'] !== $maj ? mytn_spol_odmena( $uid, $eur, $xp, 1, $now ) : null;
	}
	$st = -1;
	$nm = 1e9;
	foreach ( mytn_stanice_siet() as $i => $s ) {
		$v = mytn_vzd( $s[1] / 1e7, $s[2] / 1e7, $p['x'], $p['y'] );
		if ( $v < $nm ) {
			$nm = $v;
			$st = $i;
		}
	}
	$L   = get_user_meta( $maj, 'mytn_odtah', true );
	$L   = is_array( $L ) ? $L : array();
	$L[] = array( $uid, $st, count( $p['voz'] ), $now );
	update_user_meta( $maj, 'mytn_odtah', array_slice( $L, -5 ) );
	$po = mytn_profil( $uid );
	return array( 'peniaze' => $eur, 'xp' => $xp, 'spol' => $sp, 'profil' => $po, 'nova' => $po['uroven'] > $pred['uroven'], 'noveOdznaky' => array_values( array_diff( $po['odznaky'], $pred['odznaky'] ) ) ) + ( $smie ? array() : array( 'bez' => $bez ) );
}

/** Oznamy majiteľovi, že mu niekto vozne odtiahol. Čakajú naňho, aj keď práve nehrá; po prečítaní zmiznú. */
function mytn_odt_oznamy( $uid ) {
	$L = get_user_meta( $uid, 'mytn_odtah', true );
	if ( ! is_array( $L ) || ! $L ) {
		return array();
	}
	delete_user_meta( $uid, 'mytn_odtah' );
	return array_map( function ( $q ) {
		return array( 'id' => 0, 'od' => (int) $q[0], 'meno' => mytn_meno( (int) $q[0] ), 'typ' => 'odtah', 'text' => (string) $q[2], 'ciel' => (int) $q[1] );
	}, $L );
}
