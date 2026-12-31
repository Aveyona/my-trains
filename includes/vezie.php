<?php
/**
 * My Trains: hráči, ktorí sa vezú vo vlaku a nevedú ho (nastúpili z mapy). Kde sedia, vidia aj ostatní, môžu si k sebe pozvať kamaráta a vo vozni sa rozprávať.
 * Kto sa kde vezie, je v user meta mytn_vezie (vlak, práca, miesto vo vozni, čas), platí MYTN_VEZIE_MS od posledného spojenia. V hre je to src/kamarat.js.
 * Vlak je označený ako v miestach hráčov: g345 = automatika podľa grafikonu, h12 = vedie ho hráč 12, n = hrá ako cestujúci a stojí vonku na stanici (src/cestujuci-online.js).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VEZIE_MS = 25000;
const MYTN_VEZIE_SPR = array( 'sprievodca', 'tunelar', 'usporiadatel', 'agent' ); // práce, v ktorých hráč kontroluje lístky, rovnaký zoznam je v src/jeden-sprievodca.js
const MYTN_VEZIE_BLIZKO = 60; // na koľko metrov sa vonku počujú

/** Kde chodí pomocník v spoločnej misii (src/domino-poloha.js): array( 0 sedí | 1 vo vlaku | 2 vonku, x, z v súradniciach vlaku, natočenie, práca, náklad alebo číslo vozňa ), alebo null. */
function mytn_vezie_hr( $a ) {
	if ( ! is_array( $a ) || 6 !== count( $a ) || array_keys( $a ) !== range( 0, 5 ) ) {
		return null;
	}
	foreach ( $a as $x ) {
		if ( ! is_int( $x ) && ! is_float( $x ) ) {
			return null;
		}
	}
	return array( max( 0, min( 2, (int) $a[0] ) ), round( max( -500, min( 500, $a[1] ) ), 2 ), round( max( -500, min( 500, $a[2] ) ), 2 ), round( max( -7, min( 7, $a[3] ) ), 2 ), max( 0, min( 20, (int) $a[4] ) ), max( 0, min( 60, (int) $a[5] ) ) );
}

/** Je hráč policajt v službe? Podľa toho ho ostatní vidia v uniforme, rozhoduje server, nie hra. */
function mytn_vezie_pol( $uid ) {
	return function_exists( 'mytn_pol_smie' ) && mytn_pol_smie( $uid ) ? 1 : 0;
}

/** Zapíše miesto hráča zo spojenia, alebo ho zmaže, keď sa už nevezie. */
function mytn_vezie_zapis( $uid, $v, $now ) {
	$k = is_array( $v ) && is_string( $v['k'] ?? null ) && preg_match( '/^[gh][0-9]{1,10}$/D', $v['k'] ) ? $v['k'] : '';
	$m = $k && is_array( $v['m'] ?? null ) ? array_values( $v['m'] ) : array();
	if ( is_array( $v ) && 'n' === ( $v['k'] ?? '' ) && is_array( $v['p'] ?? null ) ) {
		$p = array_values( $v['p'] );
		$p = 3 === count( $p ) ? mytn_pesi_clean( array( $p[0], $p[1], $p[2], 0 ) ) : null;
		if ( $p ) {
			update_user_meta( $uid, 'mytn_vezie', wp_json_encode( array( 'k' => 'n', 'spr' => 0, 'cest' => 1, 'pol' => mytn_vezie_pol( $uid ), 'taj' => empty( $v['taj'] ) ? 0 : 1, 'pes' => $p, 'cas' => $now ) ) );
			return;
		}
	}
	if ( ! $k || $k === 'h' . $uid ) {
		if ( '' !== (string) get_user_meta( $uid, 'mytn_vezie', true ) ) {
			delete_user_meta( $uid, 'mytn_vezie' );
		}
		return;
	}
	if ( 'h' === $k[0] && function_exists( 'mytn_misia_plna' ) && mytn_misia_plna( (int) substr( $k, 1 ), $uid, $now ) ) { // misiu už hrajú dvaja; kto v tom vlaku sedel skôr, ostane
		$j = json_decode( (string) get_user_meta( $uid, 'mytn_vezie', true ), true );
		if ( ! is_array( $j ) || ( $j['k'] ?? '' ) !== $k || ( $j['cas'] ?? 0 ) < $now - MYTN_VEZIE_MS ) {
			delete_user_meta( $uid, 'mytn_vezie' );
			return;
		}
	}
	$h = mytn_vezie_hr( $v['hr'] ?? null );
	$p = 6 === count( $m ) ? mytn_pesi_clean( array( 20, 48, $m[5], 1, $k, $m[0], $m[1], $m[2], $m[3], $m[4] ) ) : null;
	update_user_meta( $uid, 'mytn_vezie', wp_json_encode( array( 'k' => $k, 'spr' => 'sprievodca' === ( $v['rola'] ?? '' ) ? 1 : 0, 'kon' => in_array( $v['rola'] ?? '', MYTN_VEZIE_SPR, true ) ? 1 : 0, 'cest' => empty( $v['cest'] ) ? 0 : 1, 'pol' => empty( $v['cest'] ) ? 0 : mytn_vezie_pol( $uid ), 'taj' => empty( $v['taj'] ) ? 0 : 1, 'pes' => $p && isset( $p[4] ) ? $p : null, 'cas' => $now ) + ( null === $h ? array() : array( 'hr' => $h ) ) ) );
}

/** Všetci, čo sa práve vezú: uid => array( k, spr, pes, cas ). */
function mytn_vezie_vsetci( $now ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( "SELECT user_id, meta_value FROM {$wpdb->usermeta} WHERE meta_key = 'mytn_vezie' LIMIT 500" ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( $r->meta_value, true );
		if ( is_array( $d ) && $d['cas'] > $now - MYTN_VEZIE_MS ) {
			$o[ (int) $r->user_id ] = $d;
		} elseif ( ! is_array( $d ) || $d['cas'] < $now - 3600000 ) {
			delete_user_meta( (int) $r->user_id, 'mytn_vezie' ); // zatvoril hru bez rozlúčky
		}
	}
	return $o;
}

/** Zoznam pre hru, bez samotného hráča. */
function mytn_vezie_zoznam( $uid, $now ) {
	$o = array();
	foreach ( mytn_vezie_vsetci( $now ) as $id => $d ) {
		if ( $id !== (int) $uid && empty( $d['taj'] ) ) { // taj = nechce, aby ho ostatní videli
			$o[] = array( 'id' => $id, 'meno' => mytn_meno( $id ), 'k' => $d['k'], 'spr' => $d['spr'], 'cest' => $d['cest'] ?? 0, 'pol' => $d['pol'] ?? 0, 'pes' => $d['pes'], 'vek' => round( ( $now - $d['cas'] ) / 1000, 2 ) );
		}
	}
	return $o;
}

/** Vlaky, v ktorých sprievodcu robí hráč (aj ten, čo sa ostatným neukazuje); sprievodca hry v nich nie je. */
function mytn_vezie_sprievodcovia( $now ) {
	$o = array();
	foreach ( mytn_vezie_vsetci( $now ) as $d ) {
		if ( ! empty( $d['kon'] ) || ! empty( $d['spr'] ) ) {
			$o[ $d['k'] ] = 1;
		}
	}
	return array_keys( $o );
}

/** Kde hráč je: array( vlak, diel ), diel -1 = vedie vlak; array( 'n', -1, dĺžka, šírka ) = pešo vonku; null = nevie sa. $V = mytn_vezie_vsetci(). */
function mytn_vezie_kde( $uid, $V, $now ) {
	global $wpdb;
	if ( isset( $V[ $uid ] ) ) {
		if ( 'n' === $V[ $uid ]['k'] ) {
			return array( 'n', -1, $V[ $uid ]['pes'][0], $V[ $uid ]['pes'][1] );
		}
		return array( $V[ $uid ]['k'], $V[ $uid ]['pes'] ? (int) $V[ $uid ]['pes'][5] : -1 );
	}
	$r = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $uid, $now - 40000 ) ), true ); // phpcs:ignore WordPress.DB
	if ( ! is_array( $r ) ) {
		return null;
	}
	$p = $r['pes'] ?? null;
	if ( $p && empty( $p[3] ) ) {
		return array( 'n', -1, $p[0], $p[1] );
	}
	return ! $p ? array( 'h' . $uid, -1 ) : ( isset( $p[4] ) && preg_match( '/^[gh]/', $p[4] ) ? array( $p[4], (int) $p[5] ) : null );
}

/**
 * Pre herňu a iné miesta v staniciach: presný názov stanice (ako v assets/siet/index.json), pri ktorej je hráč práve pešo.
 * Úzkorozchodná stanica pri veľkej (Ružomberok a Korytnička sú 180 m od seba) sa vráti, len keď v okolí nie je stanica s normálnym rozchodom, inak by z nástupišťa Ružomberka nepustilo do herne.
 * '' = je inde alebo vo vlaku, null = server to nevie (hra nie je v ponuke Hrať online, alebo sa ešte neozvala). Poloha je z posledného spojenia, najviac 40 s stará.
 */
function mytn_cestujuci_kde( $uid ) {
	$now = (int) round( microtime( true ) * 1000 );
	$k   = mytn_vezie_kde( (int) $uid, mytn_vezie_vsetci( $now ), $now );
	if ( ! $k ) {
		return null;
	}
	$n = '';
	$u = true; // zatiaľ len úzkorozchodná
	$m = 0.9; // km, rovnako ako BLIZKO v src/cestujuci-online.js
	foreach ( 'n' === $k[0] ? mytn_stanice_siet() : array() as $s ) {
		$d = mytn_vzd( $k[2], $k[3], $s[1] / 1e7, $s[2] / 1e7 );
		$z = ! empty( $s[4] ); // rozchod v mm má len úzkorozchodná
		if ( $d < 0.9 && ( $u && ! $z || $u === $z && $d < $m ) ) {
			$m = $d;
			$u = $z;
			$n = (string) $s[0];
		}
	}
	return $n;
}

/** Počujú sa dvaja hráči? Vo vlaku v tom istom diele, vonku do MYTN_VEZIE_BLIZKO metrov. */
function mytn_vezie_pocuje( $a, $b ) {
	if ( ! $a || ! $b || $a[0] !== $b[0] ) {
		return false;
	}
	if ( 'n' === $a[0] ) {
		return hypot( ( $a[2] - $b[2] ) * 73400, ( $a[3] - $b[3] ) * 111200 ) <= MYTN_VEZIE_BLIZKO;
	}
	return $a[1] >= 0 && $a[1] === $b[1];
}

/** Akcie vezpozvi (pozve hráča k sebe do vlaku), vezodp (odpoveď na pozvánku) a vezrec (povie niečo tým, čo sú v tom istom vozni). */
function mytn_vezie_rest( $uid, $in, $now ) {
	global $wpdb;
	$ts  = $wpdb->prefix . 'mytn_spravy';
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'vezie', $t, array( 'status' => $s ) );
	};
	$V = mytn_vezie_vsetci( $now );
	if ( 'vezodp' === $in['akcia'] ) {
		$p = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $ts WHERE id = %d AND komu = %d AND typ = 'vezpozvi' AND cas > %d", (int) ( $in['pozvanka'] ?? 0 ), $uid, $now - 900000 ) ); // phpcs:ignore WordPress.DB
		if ( ! $p || 1 !== (int) $wpdb->delete( $ts, array( 'id' => (int) $p->id ), array( '%d' ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Pozvánka už neplatí.' );
		}
		$od = (int) $p->od;
		if ( empty( $in['ano'] ) ) {
			mytn_spol_sprava( $uid, $od, 'veznie', '', -1, $now );
			return array( 'ok' => true );
		}
		$k = mytn_vezie_kde( $od, $V, $now ); // medzitým mohol prestúpiť
		if ( ! $k || 'n' === $k[0] ) {
			return $zle( mytn_meno( $od ) . ' sa už vo vlaku nevezie.' );
		}
		if ( 'h' === $k[0][0] && mytn_misia_plna( (int) substr( $k[0], 1 ), $uid, $now ) ) {
			return $zle( 'Túto misiu už hrajú dvaja, ďalší hráč sa pridať nemôže.' );
		}
		mytn_spol_sprava( $uid, $od, 'vezano', '', -1, $now );
		return array( 'ok' => true, 'k' => $k[0], 'od' => $od, 'meno' => mytn_meno( $od ) );
	}
	$ja = mytn_vezie_kde( $uid, $V, $now );
	if ( ! $ja || ( 'n' === $ja[0] && 'vezrec' !== $in['akcia'] ) ) {
		return $zle( 'Najprv nastúp do vlaku.' );
	}
	if ( 'vezpozvi' === $in['akcia'] ) {
		$komu = (int) ( $in['komu'] ?? 0 );
		if ( $komu === (int) $uid || ! get_userdata( $komu ) || in_array( (int) $uid, mytn_vys_stlmeni( $komu ), true ) ) {
			return $zle( 'Tohto hráča nemožno pozvať.' );
		}
		if ( 'h' === $ja[0][0] && mytn_misia_plna( (int) substr( $ja[0], 1 ), $komu, $now ) ) {
			return $zle( 'Túto misiu už hrajú dvaja, ďalší hráč sa pridať nemôže.' );
		}
		$on = mytn_vezie_kde( $komu, $V, $now );
		if ( $on && $on[0] === $ja[0] ) {
			return $zle( 'Tento hráč už je v tvojom vlaku.' );
		}
		if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $ts WHERE od = %d AND komu = %d AND typ = 'vezpozvi' AND cas > %d", $uid, $komu, $now - 30000 ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Pozvánka už odišla, počkaj na odpoveď.' );
		}
		$mimo = ! $on && ! isset( mytn_v_hre( $now )[ $komu ] );
		$ch   = $mimo ? mytn_push_pozvi( $uid, $komu ) : '';
		if ( $ch ) {
			return $zle( $ch );
		}
		mytn_spol_sprava( $uid, $komu, 'vezpozvi', $ja[0], -1, $now );
		if ( $mimo ) {
			mytn_push_posli( $komu, array( 'title' => mytn_meno( $uid ) . ' ťa volá k sebe do vlaku', 'body' => 'Prisadni si a cestujte spolu. Pozvánka platí 15 minút.', 'tag' => 'mytn-pozvanka', 'pozvanka' => (int) $wpdb->insert_id, 'ttl' => 840 ) );
		}
		return array( 'ok' => true );
	}
	// vezrec: počujú ho len hráči v tom istom diele vlaku, vonku tí, čo stoja blízko
	$z = mytn_vys_zakaz( $uid, $now );
	$t = mytn_vys_text( $in['text'] ?? '' );
	if ( $z || '' === $t || mytn_vys_odkaz( $t ) ) {
		return $zle( $z ? $z : ( '' === $t ? 'Napíš, čo chceš povedať.' : 'Odkazy, e-maily a telefónne čísla sa posielať nedajú.' ) );
	}
	if ( (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(DISTINCT cas) FROM $ts WHERE od = %d AND typ = 'vezrec' AND cas > %d", $uid, $now - 60000 ) ) >= 15 ) { // phpcs:ignore WordPress.DB
		return $zle( 'Chvíľu počkaj, hovoríš príliš rýchlo.' );
	}
	$K = array_keys( $V );
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_hraci WHERE cas > %d AND data LIKE %s LIMIT 50", $now - 40000, '%' . $wpdb->esc_like( 'n' === $ja[0] ? '"pes":[' : '"' . $ja[0] . '"' ) . '%' ) ) as $u ) { // phpcs:ignore WordPress.DB
		$K[] = (int) $u;
	}
	$n = 0;
	foreach ( array_unique( $K ) as $u ) {
		if ( $u !== (int) $uid && mytn_vezie_pocuje( $ja, mytn_vezie_kde( $u, $V, $now ) ) && ! in_array( (int) $uid, mytn_vys_stlmeni( $u ), true ) ) {
			mytn_spol_sprava( $uid, $u, 'vezrec', $t, -1, $now );
			$n++;
		}
	}
	return $n ? array( 'ok' => true, 'text' => $t ) : $zle( 'n' === $ja[0] ? 'Nikto nie je dosť blízko.' : 'Vo vozni s tebou teraz nie je iný hráč.' );
}
