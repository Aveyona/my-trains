<?php
/**
 * My Trains: misia Kufor, ktorý nie je môj. Len pre cestujúceho, začína sa v stanici Čierna nad Tisou a končí v stanici Slovenské Nové Mesto (hra je v src/kufor.js).
 * Kufor, postavy aj značka cigariet sú vymyslené. Raz za kalendárny deň, aj keď hráča chytia.
 * User meta mytn_kufor: den = deň poslednej misie, f = fáza (1 má kufor, 2 je s ním vo vlaku, 0 skončené), od, nas = čas začiatku a nástupu, vl = vlak ( g345, h12 ),
 * tip = policajti, ktorí už v tejto jazde hádali, chy = časy chytení za 30 dní, chyt = čas posledného potrestania (ms), aby policajt za to isté nedal druhú pokutu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_KUFOR = array( 'z' => 'Čierna nad Tisou', 'do' => 'Slovenské Nové Mesto', 'eur' => 4000, 'pokuta' => array( 500, 1000, 2000 ), 'obd' => 30 * 86400000, 'min' => 20 * 60000, 'max' => 3 * 3600000 ); // min = najkratšia cesta vlakom, max = dokedy sa dá dohrať

function mytn_kufor_den( $now ) {
	return ( new DateTime( '@' . intdiv( $now, 1000 ) ) )->setTimezone( new DateTimeZone( 'Europe/Bratislava' ) )->format( 'Y-m-d' );
}

function mytn_kufor_meta( $uid, $now ) {
	$d        = json_decode( (string) get_user_meta( $uid, 'mytn_kufor', true ), true );
	$d        = ( is_array( $d ) ? $d : array() ) + array( 'den' => '', 'f' => 0, 'od' => 0, 'nas' => 0, 'vl' => '', 'tip' => array(), 'chy' => array(), 'chyt' => 0 );
	$d['chy'] = array_values( array_filter( (array) $d['chy'], fn( $t ) => $t > $now - MYTN_KUFOR['obd'] ) );
	if ( $d['f'] && $d['od'] < $now - MYTN_KUFOR['max'] ) {
		$d['f'] = 0; // hru zavrel a nevrátil sa
	}
	return $d;
}

function mytn_kufor_zapis( $uid, $d ) {
	update_user_meta( $uid, 'mytn_kufor', wp_json_encode( $d ) );
}

function mytn_kufor_pokuta( $d ) {
	return MYTN_KUFOR['pokuta'][ min( count( $d['chy'] ), count( MYTN_KUFOR['pokuta'] ) - 1 ) ];
}

function mytn_kufor_stav( $d, $now ) {
	return array( 'ok' => true, 'f' => (int) $d['f'], 'moz' => ! $d['f'] && mytn_kufor_den( $now ) !== $d['den'] ? 1 : 0, 'odm' => MYTN_KUFOR['eur'], 'pok' => mytn_kufor_pokuta( $d ) );
}

/** Hráča chytili: cigarety sú preč, pokuta podľa počtu za 30 dní. Kto nemá dosť, zaplatí, čo má. Vráti, koľko naozaj zaplatil, null = už bol potrestaný. */
function mytn_kufor_chyt( $uid, $d, $now ) {
	global $wpdb;
	$raz = 'kufpok-' . $uid . '-' . $d['den']; // pokuta je len raz, aj keď ho naraz chytí hráč policajt aj postava
	$eur = mytn_kufor_pokuta( $d );
	mytn_profil_zaloz( $uid );
	if ( mytn_pohyb_je( $raz ) ) {
		return null;
	}
	if ( ! mytn_zaplat( $uid, $eur, 'pokuta', 'Kufor s cigaretami', $raz ) ) {
		if ( mytn_pohyb_je( $raz ) ) {
			return null;
		}
		$eur = min( $eur, max( 0, (int) $wpdb->get_var( $wpdb->prepare( "SELECT peniaze FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ) ) ); // phpcs:ignore WordPress.DB
		if ( $eur && ! mytn_zaplat( $uid, $eur, 'pokuta', 'Kufor s cigaretami', $raz ) ) {
			return null;
		}
	}
	$d['f']     = 0;
	$d['chy'][] = $now;
	$d['chyt']  = $now;
	mytn_kufor_zapis( $uid, $d );
	return $eur;
}

/** Hráči, ktorí práve vezú kufor: uid => meta. */
function mytn_kufor_ide( $now ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( "SELECT user_id FROM {$wpdb->usermeta} WHERE meta_key = 'mytn_kufor' AND meta_value LIKE '%\"f\":2%' LIMIT 200" ) as $r ) { // phpcs:ignore WordPress.DB
		$d = mytn_kufor_meta( (int) $r->user_id, $now );
		if ( 2 === (int) $d['f'] ) {
			$o[ (int) $r->user_id ] = $d;
		}
	}
	return $o;
}

/** Policajti v hre dostanú hlásenie s vlakom, bez mena. */
function mytn_kufor_hlas( $uid, $k, $now ) {
	if ( ! function_exists( 'mytn_pol_smie' ) || ! function_exists( 'mytn_v_hre' ) ) {
		return;
	}
	foreach ( array_keys( mytn_v_hre( $now ) ) as $p ) {
		if ( $p !== $uid && mytn_pol_smie( $p ) ) {
			mytn_spol_sprava( 0, $p, 'kufhlas', $k, -1, $now );
		}
	}
}

/**
 * Akcie: kufstav, kufzac (v Čiernej), kufvlak (nastúpil), kufhotovo (odovzdal v Slovenskom Novom Meste), kufchyt (chytila ho postava policajta), kufkoniec (vzdal to alebo kufor stratil);
 * pre policajta kufhlas (vlaky s podozrivým kufrom) a kuftip s vlakom k a hráčom komu (0 = určil postavu).
 */
function mytn_kufor_rest( $uid, $in, $now ) {
	$zle = fn( $t ) => new WP_Error( 'kufor', $t, array( 'status' => 409 ) );
	$a   = (string) ( $in['akcia'] ?? '' );
	$d   = mytn_kufor_meta( $uid, $now );
	if ( 'kufstav' === $a ) {
		return mytn_kufor_stav( $d, $now );
	}
	if ( 'kufhlas' === $a || 'kuftip' === $a ) {
		if ( ! function_exists( 'mytn_pol_smie' ) || ! mytn_pol_smie( $uid ) ) {
			return $zle( 'Toto smie len policajt v službe.' );
		}
		$L = array_filter( mytn_kufor_ide( $now ), fn( $q, $id ) => $id !== $uid && ! in_array( $uid, $q['tip'], true ), ARRAY_FILTER_USE_BOTH );
		if ( 'kufhlas' === $a ) {
			return array( 'ok' => true, 'vl' => array_values( array_unique( array_column( $L, 'vl' ) ) ) );
		}
		$V  = mytn_vezie_vsetci( $now );
		$ja = mytn_vezie_kde( $uid, $V, $now );
		$k  = (string) ( $in['k'] ?? '' );
		$L  = array_filter( $L, fn( $q ) => $q['vl'] === $k );
		if ( ! $ja || $ja[0] !== $k ) {
			return $zle( 'Majiteľa kufra môžeš určiť, len keď sa v tom vlaku vezieš.' );
		}
		if ( ! $L ) {
			return $zle( 'V tomto vlaku už podozrivý kufor nie je.' );
		}
		$komu = (int) ( $in['komu'] ?? 0 );
		foreach ( $L as $id => $q ) {
			$q['tip'][] = $uid;
			mytn_kufor_zapis( $id, $q );
		}
		$on = isset( $L[ $komu ] ) ? mytn_vezie_kde( $komu, $V, $now ) : null;
		if ( ! $on || $on[0] !== $k ) {
			return array( 'ok' => true, 'dobre' => 0 );
		}
		$q          = $L[ $komu ];
		$q['tip'][] = $uid;
		$eur        = mytn_kufor_chyt( $komu, $q, $now );
		if ( null === $eur ) {
			return $zle( 'Tohto cestujúceho už chytil kolega.' );
		}
		$pol = intdiv( $eur, 2 );
		if ( $pol && mytn_na_ucet( $uid, $pol, 'urad', 'Podiel z pokuty za kufor s cigaretami', 'kuftip-' . $komu . '-' . $q['den'] ) ) {
			mytn_urad_zarobil( $uid, $pol );
		}
		mytn_spol_sprava( $uid, $komu, 'kufchyt', (string) $eur, -1, $now );
		return array( 'ok' => true, 'dobre' => 1, 'pok' => $eur, 'eur' => $pol, 'profil' => mytn_profil( $uid ) );
	}
	if ( 'kufzac' === $a ) {
		if ( $d['f'] ) {
			return mytn_kufor_stav( $d, $now );
		}
		$den = mytn_kufor_den( $now );
		if ( $den === $d['den'] ) {
			return $zle( 'Dnes si už kufor viezol. Príď zajtra.' );
		}
		$kde = mytn_cestujuci_kde( $uid );
		if ( MYTN_KUFOR['z'] !== $kde ) {
			return $zle( null === $kde ? 'Muž v klobúku sa obzerá. Skús to o chvíľu.' : 'Kufor dostaneš len na stanici ' . MYTN_KUFOR['z'] . '.' );
		}
		$d = array( 'den' => $den, 'f' => 1, 'od' => $now, 'nas' => 0, 'vl' => '', 'tip' => array() ) + $d;
		mytn_kufor_zapis( $uid, $d );
		return mytn_kufor_stav( $d, $now );
	}
	if ( ! $d['f'] ) {
		return $zle( 'Kufor už nemáš.' );
	}
	if ( 'kufvlak' === $a ) {
		$kde = mytn_vezie_kde( $uid, mytn_vezie_vsetci( $now ), $now );
		if ( ! $kde || ! preg_match( '/^[gh]\d+$/', $kde[0] ) ) {
			return $zle( 'Vo vlaku ťa ešte nevidno.' );
		}
		if ( $kde[0] !== $d['vl'] ) {
			$d = array( 'f' => 2, 'nas' => $d['nas'] ? $d['nas'] : $now, 'vl' => $kde[0], 'tip' => array() ) + $d;
			mytn_kufor_zapis( $uid, $d );
			mytn_kufor_hlas( $uid, $kde[0], $now );
		}
		return mytn_kufor_stav( $d, $now );
	}
	if ( 'kufhotovo' === $a ) {
		$kde = mytn_cestujuci_kde( $uid );
		if ( 2 !== (int) $d['f'] || $now - $d['nas'] < MYTN_KUFOR['min'] || MYTN_KUFOR['do'] !== $kde ) {
			return $zle( null === $kde ? 'Pani v šatke sa obzerá. Skús to o chvíľu.' : 'Kufor sa odovzdáva na stanici ' . MYTN_KUFOR['do'] . ' po ceste vlakom.' );
		}
		$d['f'] = 0;
		mytn_kufor_zapis( $uid, $d );
		mytn_profil_zaloz( $uid );
		$eur = mytn_na_ucet( $uid, MYTN_KUFOR['eur'], 'uloha', 'Kufor, ktorý nie je môj', 'kufor-' . $uid . '-' . $d['den'] ) ? MYTN_KUFOR['eur'] : 0;
		return array( 'eur' => $eur, 'profil' => mytn_profil( $uid ) ) + mytn_kufor_stav( $d, $now );
	}
	if ( 'kufchyt' === $a ) {
		$eur = mytn_kufor_chyt( $uid, $d, $now );
		return array( 'eur' => (int) $eur, 'profil' => mytn_profil( $uid ), 'f' => 0, 'moz' => 0, 'ok' => true );
	}
	if ( 'kufkoniec' === $a ) {
		$d['f'] = 0;
		mytn_kufor_zapis( $uid, $d );
		return mytn_kufor_stav( $d, $now );
	}
	return $zle( 'Neznáma akcia.' );
}

/** Misia v spoločnom zozname podľa staníc a v administrácii (includes/misie-stanic.php). Nepatrí k žiadnemu areálu, dostane ju každý cestujúci. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$o   = (array) $o;
	$now = (int) round( microtime( true ) * 1000 );
	$d   = mytn_kufor_meta( get_current_user_id(), $now );
	$uz  = ! $d['f'] && mytn_kufor_den( $now ) === $d['den'];
	$o[] = array( 'st' => MYTN_KUFOR['z'], 'n' => 'Muž v klobúku', 'kto' => '', 'kde' => 'Hrať online, Cestujúci', 'm' => array( array( 'id' => 'kufor', 'n' => 'Kufor, ktorý nie je môj', 't' => 'Len pre cestujúceho. Na nástupišti ti muž v klobúku dá kufor, osobným vlakom ho odvez do stanice ' . MYTN_KUFOR['do'] . ' a nedaj sa chytiť policajtovi. Raz za deň.', 'hraci' => 1, 'eur' => MYTN_KUFOR['eur'], 'druh' => 'pribeh', 'hot' => '' !== $d['den'], 'dnes' => $uz, 'pod' => $uz ? 'Dnes si už kufor viezol, znova pôjde po polnoci.' : '' ) ) );
	return $o;
} );
