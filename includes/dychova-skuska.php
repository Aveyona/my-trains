<?php
/**
 * My Trains: dychová skúška po zavinenej nehode a preskúšanie po nej (želanie majiteľa 30. 12. 2026).
 * Hra pošle hneď pri zrážke počty za posledné 3 minúty jazdy (src/dychova-skuska.js), skúšku vyhodnotí server. Čaká v user meta mytn_dych = { t, d }, kým sa nerozhodne o vine.
 * Pozitívna: dvojnásobná pokuta za nehodu, preukaz pozastavený na 48 hodín a späť až po preskúšaní vo výcviku (kurz 'x', user meta mytn_preskusanie:
 * od = kedy bola skúška pozitívna, ok = kedy preskúšanie urobil alebo zaplatil, up = koľkokrát už dal úplatok). Trest zapisuje mytn_potrestaj() v includes/tresty.php.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Hranice, rovnaké ako DYCH v src/dychova-skuska.js: s = najmenej sekúnd jazdy, sam = zmien páky, ktoré stačia samy, spolu = zmien, keď je k nim ešte jeden z príznakov stoj, nad, ryc alebo tru. */
const MYTN_DYCH       = array( 's' => 60, 'sam' => 14, 'spolu' => 8, 'stoj' => 1, 'nad' => 20, 'ryc' => 2, 'tru' => 12 );
const MYTN_DYCH_STOP  = 172800000; // ms, na ako dlho sa preukaz pozastaví
const MYTN_DYCH_PLATI = 900000; // ms, ako dlho čaká výsledok na rozhodnutie o vine
const MYTN_UPLATOK    = 100000; // € za preskočenie preskúšania, pri každom ďalšom použití dvojnásobok

/** Vyhodnotí počty z jazdy: array( pozitívna, dôvody pre hráča ). */
function mytn_dych_vyhodnot( $d ) {
	$h = MYTN_DYCH;
	$n = function ( $k ) use ( $d ) {
		return is_array( $d ) && is_numeric( $d[ $k ] ?? null ) ? max( 0, min( 999, (int) $d[ $k ] ) ) : 0;
	};
	$zm = $n( 'str' ) + $n( 'skok' );
	$t  = array();
	foreach ( array( 'str' => array( 1, '%d× si prešiel z ťahu do brzdy alebo z brzdy do ťahu' ), 'skok' => array( 1, '%d× si prudko pridal alebo ubral ťah' ), 'stoj' => array( $h['stoj'], 'prešiel si návestidlo Stoj' ), 'nad' => array( $h['nad'], '%d s si išiel o viac než 20 km/h nad povolenú rýchlosť' ), 'ryc' => array( $h['ryc'], '%d× si bez príčiny použil rýchlobrzdu' ), 'tru' => array( $h['tru'], '%d× si zahúkal bez dôvodu' ) ) as $k => $q ) {
		if ( $n( $k ) >= $q[0] ) {
			$t[ $k ] = sprintf( $q[1], $n( $k ) );
		}
	}
	$ine = count( array_diff_key( $t, array( 'str' => 1, 'skok' => 1 ) ) );
	$poz = $n( 's' ) >= $h['s'] && ( $zm >= $h['sam'] || ( $zm >= $h['spolu'] && $ine > 0 ) );
	return array( $poz, $poz ? array_values( $t ) : array() );
}

/** Dá sa hráč skúšať? Nie v ľahkej obtiažnosti, na skúšobnej jazde ani počas výcviku bez preukazu. */
function mytn_dych_smie( $uid, $now ) {
	global $wpdb;
	if ( mytn_vycvik_zamok( $uid ) || mytn_vycvik( $uid )['j'] > 0 ) {
		return false;
	}
	$d = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND ( stav = 'ide' OR koniec > %d ) ORDER BY id DESC LIMIT 1", $uid, $now - 60000 ) ), true ); // phpcs:ignore WordPress.DB -- misiu mohla tá istá havária už ukončiť
	return 'lahka' !== ( is_array( $d ) ? $d['ob'] ?? '' : '' );
}

/** Hneď po zrážke: odloží výsledok skúšky. Vráti dôvody, keď je pozitívna, inak prázdne pole. */
function mytn_dych_zapis( $uid, $d, $now ) {
	$v = mytn_dych_vyhodnot( $d );
	if ( ! $v[0] || ! mytn_dych_smie( $uid, $now ) ) {
		delete_user_meta( $uid, 'mytn_dych' );
		return array();
	}
	update_user_meta( $uid, 'mytn_dych', wp_slash( wp_json_encode( array( 't' => $now, 'd' => $v[1] ), JSON_UNESCAPED_UNICODE ) ) );
	return $v[1];
}

/** O vine je rozhodnuté: vyberie odložený výsledok. Dôvody pozitívnej skúšky alebo null. */
function mytn_dych_vyber( $uid, $now ) {
	$s = json_decode( (string) get_user_meta( $uid, 'mytn_dych', true ), true );
	delete_user_meta( $uid, 'mytn_dych' );
	return is_array( $s ) && ! empty( $s['d'] ) && $now - (int) $s['t'] < MYTN_DYCH_PLATI ? $s['d'] : null;
}

// ---------------------------------------------------------------- preskúšanie

/** Musí ísť hráč na preskúšanie, aby dostal preukaz späť? */
function mytn_presk_treba( $uid ) {
	$s = mytn_vycvik( $uid, 'x' );
	return ! empty( $s['od'] ) && ! $s['ok'];
}

/** Po pozitívnej skúške: preskúšanie sa začína odznova, počet úplatkov ostáva. */
function mytn_presk_zacni( $uid, $now ) {
	mytn_vycvik_uloz( $uid, array( 'kz' => 'x', 'od' => $now, 'up' => (int) ( mytn_vycvik( $uid, 'x' )['up'] ?? 0 ) ) );
}

/** Preskúšanie netreba: preukaz vrátil správca. */
function mytn_presk_zrus( $uid ) {
	if ( mytn_presk_treba( $uid ) ) {
		mytn_vycvik_uloz( $uid, array( 'kz' => 'x', 'od' => 0, 'up' => (int) ( mytn_vycvik( $uid, 'x' )['up'] ?? 0 ) ) );
	}
}

/** Preskúšanie je vybavené (test a komisia, alebo úplatok). */
function mytn_presk_hotovo( $uid, $s, $now, $eur = 0 ) {
	$s['ok'] = $now;
	$s['q']  = null;
	$s['up'] = (int) ( $s['up'] ?? 0 ) + ( $eur ? 1 : 0 );
	mytn_vycvik_uloz( $uid, $s );
	$do = (int) mytn_tresty_stav( $uid )['s'];
	mytn_rv_zapis( $uid, 0, $eur ? 'uplatok' : 'preskusanie', ( $eur ? 'Úplatok inštruktorovi ' . mytn_rv_eur( $eur ) . ', preskúšanie si preskočil.' : 'Preskúšanie vo výcviku si zvládol.' ) . ( $do > $now ? ' Preukaz dostaneš späť ' . mytn_rv_cas( $do ) . '.' : ' Preukaz máš späť.' ), '', 0 );
}

/** Koľko teraz stojí úplatok. */
function mytn_uplatok( $s ) {
	return MYTN_UPLATOK * ( 2 ** min( 12, (int) ( $s['up'] ?? 0 ) ) );
}

/** Zaplatí úplatok. Smie len ten, kto celý výcvik už raz absolvoval. Vráti true alebo vetu, prečo sa to nedá. */
function mytn_uplatok_zaplat( $uid, $suma, $now ) {
	global $wpdb;
	$s = mytn_vycvik( $uid, 'x' );
	if ( ! mytn_presk_treba( $uid ) ) {
		return 'Preskúšanie nepotrebuješ.';
	}
	if ( ! mytn_vycvik_ma( $uid ) ) {
		return 'Preskočiť preskúšanie môže len ten, kto už celý výcvik raz absolvoval.';
	}
	$eur = mytn_uplatok( $s );
	if ( (int) $suma !== $eur ) {
		return 'Suma sa zmenila na ' . mytn_rv_eur( $eur ) . '. Otvor výcvik znova.';
	}
	$raz = 'uplatok-' . (int) $uid . '-' . (int) $s['od']; // za jedno preskúšanie sa zaplatí raz
	if ( ! mytn_zaplat( $uid, $eur, 'uplatok', 'Úplatok inštruktorovi', $raz ) && ! $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_pohyby WHERE raz = %s", $raz ) ) ) { // phpcs:ignore WordPress.DB -- zaplatené, ale nezapísané preskúšanie sa len dopíše
		return 'Na účte nemáš ' . mytn_rv_eur( $eur ) . '.';
	}
	mytn_presk_hotovo( $uid, $s, $now, $eur );
	return true;
}

/** Údaje preskúšania pre okno výcviku. */
function mytn_presk_prehlad( $uid, $s ) {
	return array( 'treba' => mytn_presk_treba( $uid ), 'od' => (int) ( $s['od'] ?? 0 ), 'do' => (int) mytn_tresty_stav( $uid )['s'], 'ma' => mytn_vycvik_ma( $uid ), 'eur' => mytn_uplatok( $s ) );
}
