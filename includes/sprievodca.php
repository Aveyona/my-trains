<?php
/**
 * My Trains: hráč ako sprievodca vo vlaku automatiky alebo iného hráča. Služba je v user meta mytn_spr, odmenu ráta server.
 * Lístky a cestujúci sú len v hre, preto server stráži oprávnenie, čas služby a strop odmeny za hodinu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
require_once __DIR__ . '/listky.php'; // odmena za odhalené neplatné lístky

const MYTN_SPR = array( 'listok_eur' => 25, 'listok_xp' => 3, 'chyba_eur' => 20, 'stan_eur' => 150, 'stan_xp' => 15, 'strop' => 6000, 'na_listok' => 5000, 'na_stan' => 45000, 'uloha_eur' => 100, 'uloha_xp' => 12, 'na_ulohu' => 80000 );
/** Hodnosti sprievodcu: od koľkých bodov a príplatok k odmene v %. Názvy a úlohy sú v src/sprievodca-ulohy.js. */
const MYTN_SPR_HOD = array( array( 0, 0 ), array( 80, 10 ), array( 300, 20 ), array( 900, 30 ) );

/** Smie hráč pracovať ako sprievodca? Kurz je v includes/vycvik.php. */
function mytn_spr_smie( $uid ) {
	return function_exists( 'mytn_sprievodca_ma' ) && mytn_sprievodca_ma( $uid );
}

/** Vezie vlak $k (v345 = z grafikonu, h12 = vedie ho hráč 12) cestujúcich? Sprievodca inam nesmie; null = taký vlak nejde. */
function mytn_spr_osobny( $k, $now ) {
	global $wpdb;
	if ( 'v' === $k[0] ) {
		$v = mytn_gvd( (int) substr( $k, 1 ) );
		return $v ? ! in_array( mytn_gvd_druh( $v['typ'] ), array( 'naklad', 'servis' ), true ) && 'Lv' !== $v['typ'] && 0 !== strpos( $v['cislo'], 'Lv' ) : null;
	}
	$d = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", (int) substr( $k, 1 ), $now - 40000 ) ), true ); // phpcs:ignore WordPress.DB
	if ( ! is_array( $d ) ) {
		return null;
	}
	$c = mytn_cennik();
	$o = function ( $id, $kde ) use ( $c ) { // kúpený kus má za typom q a číslo
		$q = $c[ $kde ][ $id ] ?? $c[ $kde ][ preg_replace( '/q[0-9a-z]{1,8}$/i', '', $id ) ] ?? null;
		return ! empty( $q['o'] );
	};
	return $o( (string) ( $d['rus'] ?? '' ), 'r' ) || ( ! empty( $d['voz'][0] ) && $o( (string) $d['voz'][0], 'v' ) );
}

/** Hodnosť 0 až 3 podľa bodov. */
function mytn_spr_hodnost( $body ) {
	$h = 0;
	foreach ( MYTN_SPR_HOD as $i => $q ) {
		if ( $body >= $q[0] ) {
			$h = $i;
		}
	}
	return $h;
}

/** Hodnosť, body a koľko bodov treba na ďalšiu (0 = najvyššia). */
function mytn_spr_stav( $body ) {
	$h = mytn_spr_hodnost( $body );
	return array( 'hodn' => $h, 'body' => $body, 'dalsia' => MYTN_SPR_HOD[ $h + 1 ][0] ?? 0 );
}

/** Odmena za službu: ( správne lístky, chyby, stanice, dĺžka v ms, vybavené úlohy, hodnosť ) → array( eur, xp, body ). Dosiahnutá hodnosť sa nestráca. */
function mytn_spr_odmena( $ok, $zle, $stan, $ms, $ul = 0, $hodn = 0 ) {
	$c    = MYTN_SPR;
	$ok   = max( 0, min( (int) $ok, intdiv( (int) $ms, $c['na_listok'] ) ) );
	$stan = max( 0, min( (int) $stan, intdiv( (int) $ms, $c['na_stan'] ) ) );
	$ul   = $hodn ? max( 0, min( (int) $ul, intdiv( (int) $ms, $c['na_ulohu'] ) ) ) : 0;
	$zle  = max( 0, (int) $zle );
	$eur  = max( 0, $ok * $c['listok_eur'] + $stan * $c['stan_eur'] + $ul * $c['uloha_eur'] - $zle * $c['chyba_eur'] );
	return array( (int) round( $eur * ( 100 + MYTN_SPR_HOD[ $hodn ][1] ) / 100 ), $ok * $c['listok_xp'] + $stan * $c['stan_xp'] + $ul * $c['uloha_xp'], $ok + 3 * $stan + 5 * $ul - 2 * $zle );
}

/** Akcie sprstart, sprkoniec, sprhlas (správa rušňovodičovi) a sprodp (jeho odpoveď). */
function mytn_sprievodca_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'spr', $t, array( 'status' => $s ) );
	};
	$a = $in['akcia'];
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_spr', true ), true );
	$d = is_array( $d ) ? $d : array();
	$body = (int) ( $d['body'] ?? 0 );
	if ( 'sprodp' === $a ) { // rušňovodič odpovedá sprievodcovi, ktorý mu pred chvíľou písal
		$komu = (int) ( $in['komu'] ?? 0 );
		$s    = json_decode( (string) get_user_meta( $komu, 'mytn_spr', true ), true );
		if ( ! is_array( $s ) || ( $s['komu'] ?? 0 ) !== $uid || $now - ( $s['hlas'] ?? 0 ) > 300000 ) {
			return $zle( 'Sprievodca už vo vlaku nie je.' );
		}
		mytn_spol_sprava( $uid, $komu, 'sprodp', mb_substr( sanitize_text_field( (string) ( $in['text'] ?? '' ) ), 0, 200 ), empty( $in['ano'] ) ? 0 : 1, $now );
		return array( 'ok' => true );
	}
	$par = function_exists( 'mytn_spol' ) ? mytn_spol( $uid, $now ) : null;
	if ( ! mytn_spr_smie( $uid ) && ! ( $par && 'sprievodca' === $par['rola'] && $par['vodic'] !== $uid ) ) { // v misii pre dvoch určila prácu misia, výcvik netreba
		return $zle( 'Ako sprievodca môžeš pracovať po krátkom výcviku.', 403 );
	}
	if ( 'sprstart' === $a ) {
		$d = array( 'od' => $now, 'vlak' => preg_match( '/^[vh]\d{1,12}$/', (string) ( $in['vlak'] ?? '' ) ) ? $in['vlak'] : '', 'hod' => $d['hod'] ?? 0, 'dal' => $d['dal'] ?? 0, 'body' => $body );
		if ( ! $d['vlak'] ) {
			return $zle( 'Tento vlak sa nenašiel.' );
		}
		$s = function_exists( 'mytn_spol' ) ? mytn_spol( $uid, $now ) : null;
		if ( ! $s || 'sprievodca' !== $s['rola'] || 'h' . $s['vodic'] !== $d['vlak'] ) { // v misii pre dvoch vybral vlak vodič
			$o = mytn_spr_osobny( $d['vlak'], $now );
			if ( ! $o ) {
				return $zle( null === $o ? 'Tento vlak už nejde, vyber si iný.' : 'Tento vlak nevozí cestujúcich, sprievodca doň nastúpiť nemôže.' );
			}
		}
		update_user_meta( $uid, 'mytn_spr', wp_json_encode( $d ) );
		return array( 'ok' => true, 'id' => $now ) + mytn_spr_stav( $body );
	}
	if ( empty( $d['od'] ) || $now - $d['od'] > 6 * 3600000 ) {
		return $zle( 'Služba sprievodcu už skončila.' );
	}
	if ( 'sprhlas' === $a ) {
		$komu = 'h' === $d['vlak'][0] ? (int) substr( $d['vlak'], 1 ) : 0;
		if ( ! $komu || $komu === $uid || $now - ( $d['hlas'] ?? 0 ) < 8000 ) {
			return $zle( 'Rušňovodičovi sa teraz nedá volať, skús to o chvíľu.' );
		}
		$d['hlas'] = $now;
		$d['komu'] = $komu;
		update_user_meta( $uid, 'mytn_spr', wp_json_encode( $d ) );
		mytn_spol_sprava( $uid, $komu, 'sprhlas', mb_substr( sanitize_text_field( (string) ( $in['text'] ?? '' ) ), 0, 200 ), -1, $now );
		return array( 'ok' => true );
	}
	// sprkoniec
	$hodn = mytn_spr_hodnost( $body );
	list( $eur, $xp, $bod ) = mytn_spr_odmena( $in['ok'] ?? 0, (int) ( $in['zle'] ?? 0 ) - (int) ( $d['lisp']['z'] ?? 0 ), $in['stan'] ?? 0, $now - $d['od'], $in['ul'] ?? 0, $hodn );
	$lis = mytn_listky_suma( $d ); // odhalené neplatné lístky (includes/listky.php), v spoločnej misii sa platia s ňou
	$eur = max( 0, $eur + $lis['eur'] );
	$body = mytn_cheat( $uid ) ? $body : max( MYTN_SPR_HOD[ $hodn ][0], $body + $bod );
	$hod = intdiv( $now, 3600000 );
	$dal = (int) ( ( $d['hod'] ?? 0 ) === $hod ? $d['dal'] : 0 );
	$eur = min( $eur, max( 0, MYTN_SPR['strop'] - $dal ) );
	update_user_meta( $uid, 'mytn_spr', wp_json_encode( array( 'hod' => $hod, 'dal' => $dal + $eur, 'body' => $body ) ) );
	if ( mytn_cheat( $uid ) ) {
		$eur = $xp = 0;
	} elseif ( $eur || $xp ) {
		mytn_pripis( $uid, $xp, $eur, 0, false, 'sprievodca', false );
	}
	return array( 'ok' => true, 'eur' => $eur, 'xp' => $xp, 'pod' => $lis['n'], 'nova' => mytn_spr_hodnost( $body ) > $hodn ) + mytn_spr_stav( $body );
}
