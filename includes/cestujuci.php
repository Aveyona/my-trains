<?php
/**
 * My Trains: hráč, ktorý hrá ako cestujúci, potrebuje lístok. Kto ho pri kontrole nemá, zaplatí pokutu, najviac raz za jazdu.
 * Kontroluje sprievodca hry (akcia cespokuta) alebo hráč, ktorý vo vozni pracuje ako sprievodca (akcia ceskontrola). Kto má preukaz rušňovodiča, príde aj o pár XP,
 * trestné body sa nikdy nedávajú, čierna jazda teda preukaz nevezme. Rušňovodič, ktorý vystúpil zo svojho vlaku, lístok nepotrebuje.
 * Hráča bez lístka môže hráč, ktorý pracuje ako sprievodca, aj vyhodiť z vlaku (akcia cesvyhod). Vystúpi v najbližšej stanici, pokuta platí tá istá a len raz.
 * Výška sa mení v administrácii My Trains, Rušňovodiči, Pravidlá (ceur, cxp). V hre je to src/cestujuci-online.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_CIERNY_MS = 21600000; // tak dlho platí doklad o pokute v tom istom vlaku

/** Má hráč lístok na čas, ktorý ešte platí, alebo lístok do stanice, ktorý ešte nepoužil? */
function mytn_ma_listok( $uid, $now ) {
	if ( function_exists( 'mytn_urad_ma' ) && mytn_urad_ma( $uid ) ) { // policajt cestuje zadarmo
		return true;
	}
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

/** Vlak, ktorý vedie hráč mimo cestovného poriadku: lístok v ňom netreba (rovnako trat() v src/cestujuci-online.js). */
function mytn_bez_listka( $k, $now ) {
	global $wpdb;
	if ( 'h' !== $k[0] ) {
		return false;
	}
	$d = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", (int) substr( $k, 1 ), $now - 40000 ) ), true ); // phpcs:ignore WordPress.DB
	return ! is_array( $d ) || empty( $d['gvd'] );
}

/** Vyhodil hráča sprievodca z vlaku $k a hráč odvtedy lístok nemá? Kto hru zavrie skôr, než vystúpi, do toho vlaku sa nevráti (includes/chodec.php). */
function mytn_vyhodeny( $uid, $k, $now ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_vyhod', true ), true );
	return is_array( $d ) && $d['k'] === $k && $now - $d['cas'] < MYTN_CIERNY_MS && ! mytn_ma_listok( $uid, $now );
}

/** Akcie cespokuta (kontrola od sprievodcu hry), ceskontrola (kontrola od hráča, ktorý pracuje ako sprievodca) a cesvyhod (ten istý hráč cestujúceho bez lístka vyhodí z vlaku). */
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
		if ( mytn_listok_cas( $uid, $now ) || ( function_exists( 'mytn_urad_ma' ) && mytn_urad_ma( $uid ) ) || ( empty( $in['mimo'] ) && mytn_ma_listok( $uid, $now ) ) ) { // mimo = lístok do stanice má, ale tento vlak na ňom nie je; lístok na čas platí všade
			return array( 'ok' => true, 'listok' => 1 );
		}
		$p = mytn_cierny( $uid, $k, $now );
		return array( 'ok' => true, 'listok' => 0, 'uz' => $p ? 0 : 1 ) + (array) $p + array( 'profil' => mytn_profil( $uid ) );
	}
	$komu = (int) ( $in['komu'] ?? 0 );
	$ja   = $V[ $uid ] ?? null;
	$on   = $V[ $komu ] ?? null;
	if ( ! $ja || ( ( ! $ja['spr'] || ! mytn_sprievodca_ma( $uid ) ) && ! ( function_exists( 'mytn_pol_smie' ) && mytn_pol_smie( $uid ) ) ) ) {
		return $zle( 'Lístky kontroluje len sprievodca.', 403 );
	}
	if ( $komu === (int) $uid || ! $on || empty( $on['cest'] ) || ! mytn_vezie_pocuje( mytn_vezie_kde( $uid, $V, $now ), mytn_vezie_kde( $komu, $V, $now ) ) || 'n' === $on['k'] ) {
		return $zle( 'Tento cestujúci už v tvojom vozni nie je.' );
	}
	if ( mytn_bez_listka( $on['k'], $now ) ) {
		return $zle( 'V tomto vlaku lístok netreba.' );
	}
	$vyh = 'cesvyhod' === $in['akcia'];
	if ( $vyh && function_exists( 'mytn_spol' ) && mytn_spol( $komu, $now ) ) {
		return $zle( 'Tento hráč je vo vlaku na spoločnej misii, vyhodiť ho nemôžeš.' );
	}
	if ( mytn_ma_listok( $komu, $now ) ) {
		mytn_spol_sprava( $uid, $komu, 'vezlistok', '', -1, $now );
		return array( 'ok' => true, 'listok' => 1 );
	}
	if ( $vyh ) {
		$d = json_decode( (string) get_user_meta( $komu, 'mytn_vyhod', true ), true );
		if ( is_array( $d ) && $d['k'] === $on['k'] && $now - $d['cas'] < 600000 ) { // už to vie, čaká na stanicu
			return array( 'ok' => true, 'listok' => 0, 'uz' => 1, 'eur' => 0, 'vyhod' => 1 );
		}
		update_user_meta( $komu, 'mytn_vyhod', wp_json_encode( array( 'k' => $on['k'], 'cas' => $now, 'kto' => (int) $uid ) ) );
		$p = mytn_cierny( $komu, $on['k'], $now ); // kto pokutu v tomto vlaku už zaplatil, druhú nedostane
		mytn_spol_sprava( $uid, $komu, 'vezvyhod', ( $p ? $p['eur'] . '|' . $p['xp'] : '0|0' ) . '|' . $on['k'] . '|' . ( $p ? 0 : 1 ), -1, $now );
		return array( 'ok' => true, 'listok' => 0, 'uz' => $p ? 0 : 1, 'eur' => $p ? $p['eur'] : 0, 'vyhod' => 1 );
	}
	$p = mytn_cierny( $komu, $on['k'], $now );
	if ( $p ) {
		mytn_spol_sprava( $uid, $komu, 'vezpokuta', $p['eur'] . '|' . $p['xp'], -1, $now );
	}
	return array( 'ok' => true, 'listok' => 0, 'uz' => $p ? 0 : 1, 'eur' => $p ? $p['eur'] : 0 );
}
