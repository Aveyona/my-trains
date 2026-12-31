<?php
/**
 * My Trains: hráč, ktorý hrá ako cestujúci, potrebuje lístok. Kto ho pri kontrole nemá, zaplatí pokutu, najviac raz za jazdu.
 * Kontroluje sprievodca hry (akcia cespokuta) alebo hráč, ktorý vo vozni pracuje ako sprievodca (akcia ceskontrola). Kto má preukaz rušňovodiča, príde aj o pár XP,
 * trestné body sa nikdy nedávajú, čierna jazda teda preukaz nevezme. Rušňovodič, ktorý vystúpil zo svojho vlaku, lístok nepotrebuje.
 * Výška sa mení v administrácii My Trains, Rušňovodiči, Pravidlá (ceur, cxp). V hre je to src/cestujuci-online.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_CIERNY_MS = 21600000; // tak dlho platí doklad o pokute v tom istom vlaku

/** Má hráč lístok na čas, ktorý ešte platí, alebo lístok do stanice, ktorý ešte nepoužil? */
function mytn_ma_listok( $uid, $now ) {
	if ( mytn_listok_cas( $uid, $now ) ) {
		return true;
	}
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_cesta', true ), true );
	return is_array( $d ) && $now - (int) $d['od'] < 12 * 3600000;
}

/** Pokuta za jazdu bez lístka vo vlaku $k (g345 alebo h12): array( eur = koľko naozaj zaplatil, xp ), alebo null, keď ju v tomto vlaku už má. */
function mytn_cierny( $uid, $k, $now ) {
	global $wpdb;
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_cierny', true ), true );
	if ( is_array( $d ) && $d['k'] === $k && $now - $d['cas'] < MYTN_CIERNY_MS ) {
		return null;
	}
	$n   = mytn_rv_nast();
	$raz = 'cierny-' . $uid . '-' . $k . '-' . intdiv( $now, MYTN_CIERNY_MS ); // dve kontroly naraz strhnú len raz
	mytn_profil_zaloz( $uid );
	if ( mytn_pohyb_je( $raz ) ) {
		return null;
	}
	$eur = (int) $n['ceur'];
	if ( $eur && ! mytn_zaplat( $uid, $eur, 'pokuta', 'Jazda bez lístka', $raz ) ) {
		if ( mytn_pohyb_je( $raz ) ) {
			return null;
		}
		$eur = min( $eur, max( 0, (int) $wpdb->get_var( $wpdb->prepare( "SELECT peniaze FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ) ) ); // phpcs:ignore WordPress.DB -- nemá dosť, zaplatí, čo má
		if ( $eur && ! mytn_zaplat( $uid, $eur, 'pokuta', 'Jazda bez lístka', $raz ) ) {
			return null;
		}
	}
	update_user_meta( $uid, 'mytn_cierny', wp_json_encode( array( 'k' => $k, 'cas' => $now ) ) );
	$xp = mytn_vycvik_ma( $uid ) ? (int) $n['cxp'] : 0;
	if ( $xp ) {
		mytn_strhni( $uid, 0, $xp );
	}
	return array( 'eur' => $eur, 'xp' => $xp );
}

/** Akcie cespokuta (kontrola od sprievodcu hry) a ceskontrola (kontrola od hráča, ktorý pracuje ako sprievodca). */
function mytn_cestujuci_rest( $uid, $in, $now ) {
	$V   = mytn_vezie_vsetci( $now );
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'cestujuci', $t, array( 'status' => $s ) );
	};
	if ( 'cespokuta' === $in['akcia'] ) {
		$k = isset( $V[ $uid ] ) && 'n' !== $V[ $uid ]['k'] ? $V[ $uid ]['k'] : (string) ( is_string( $in['k'] ?? null ) ? $in['k'] : '' );
		if ( ! preg_match( '/^[gh][0-9]{1,10}$/D', $k ) ) {
			return $zle( 'Tento vlak sa nenašiel.', 400 );
		}
		if ( mytn_listok_cas( $uid, $now ) || ( empty( $in['mimo'] ) && mytn_ma_listok( $uid, $now ) ) ) { // mimo = lístok do stanice má, ale tento vlak na ňom nie je; lístok na čas platí všade
			return array( 'ok' => true, 'listok' => 1 );
		}
		$p = mytn_cierny( $uid, $k, $now );
		return array( 'ok' => true, 'listok' => 0, 'uz' => $p ? 0 : 1 ) + (array) $p + array( 'profil' => mytn_profil( $uid ) );
	}
	$komu = (int) ( $in['komu'] ?? 0 );
	$ja   = $V[ $uid ] ?? null;
	$on   = $V[ $komu ] ?? null;
	if ( ! $ja || ! $ja['spr'] || ! mytn_sprievodca_ma( $uid ) ) {
		return $zle( 'Lístky kontroluje len sprievodca.', 403 );
	}
	if ( $komu === (int) $uid || ! $on || empty( $on['cest'] ) || ! mytn_vezie_pocuje( mytn_vezie_kde( $uid, $V, $now ), mytn_vezie_kde( $komu, $V, $now ) ) || 'n' === $on['k'] ) {
		return $zle( 'Tento cestujúci už v tvojom vozni nie je.' );
	}
	if ( mytn_ma_listok( $komu, $now ) ) {
		mytn_spol_sprava( $uid, $komu, 'vezlistok', '', -1, $now );
		return array( 'ok' => true, 'listok' => 1 );
	}
	$p = mytn_cierny( $komu, $on['k'], $now );
	if ( $p ) {
		mytn_spol_sprava( $uid, $komu, 'vezpokuta', $p['eur'] . '|' . $p['xp'], -1, $now );
	}
	return array( 'ok' => true, 'listok' => 0, 'uz' => $p ? 0 : 1, 'eur' => $p ? $p['eur'] : 0 );
}
