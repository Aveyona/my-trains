<?php
/**
 * My Trains: karta rušňovodiča. Hodiny vo vlaku, kilometre, najvyššiu rýchlosť, rušne a cheaty hlási hra raz za minútu
 * (user meta mytn_stat), ostatné sa skladá z profilu, misií a pretekov. Kartu vidí len jej majiteľ.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function mytn_stat( $uid ) {
	$s = json_decode( (string) get_user_meta( (int) $uid, 'mytn_stat', true ), true );
	return wp_parse_args( is_array( $s ) ? $s : array(), array( 'od' => 0, 'cas' => 0, 'sek' => 0, 'm' => 0, 'max' => 0, 'jazdy' => 0, 'cheat' => 0, 'cheatmax' => 0, 'cheatm' => 0, 'rus' => array() ) );
}

/** Pripočíta jazdu od posledného hlásenia; čas nemôže byť dlhší, ako naozaj ubehol. */
function mytn_stat_pridaj( $uid, $in ) {
	$s   = mytn_stat( $uid );
	$now = time();
	$n   = function ( $k, $hi ) use ( $in ) {
		return isset( $in[ $k ] ) && is_numeric( $in[ $k ] ) ? max( 0, min( $hi, (float) $in[ $k ] ) ) : 0;
	};
	$ubehlo = $s['cas'] ? max( 0, $now - (int) $s['cas'] + 5 ) : 120;
	$sek    = $n( 'sek', min( 3600, $ubehlo ) );
	$cheat  = ! empty( $in['turbo'] );
	$m      = $n( 'm', $sek * ( $cheat ? 190 : 75 ) );
	if ( ! $s['od'] ) {
		$s['od'] = $now;
	}
	$s['cas']    = $now;
	$s['sek']   += (int) round( $sek );
	$s['m']     += (int) round( $m );
	$s['jazdy'] += (int) $n( 'jazdy', 5 );
	$s['cheat'] += (int) $n( 'cheat', 20 );
	$s['max']      = max( (int) $s['max'], (int) round( $n( 'max', 270 ) ) );
	$s['cheatmax'] = max( (int) $s['cheatmax'], (int) round( $n( 'cheatmax', 670 ) ) );
	if ( $cheat ) {
		$s['cheatm'] += (int) round( $m );
	}
	mytn_den_pridaj( (int) $uid, $sek, $cheat ? 0 : $m );
	$r = is_string( $in['rus'] ?? null ) && preg_match( '/^[a-z0-9]{1,12}$/', $in['rus'] ) ? $in['rus'] : '';
	if ( $r && $m && ( isset( $s['rus'][ $r ] ) || count( $s['rus'] ) < 60 ) ) {
		$s['rus'][ $r ] = (int) ( $s['rus'][ $r ] ?? 0 ) + (int) round( $m );
	}
	update_user_meta( (int) $uid, 'mytn_stat', wp_slash( wp_json_encode( $s ) ) );
	return $cheat || ! is_array( $in['op'] ?? null ) ? array() : mytn_opotrebuj( (int) $uid, $in['op'], $m );
}

/** Domáca stanica hráča, '' = predvolená (src/domov.js). */
function mytn_domov( $uid ) {
	return (string) get_user_meta( (int) $uid, 'mytn_domov', true );
}

/** Uloží domácu stanicu, názov musí byť zo siete. */
function mytn_domov_uloz( $uid, $n ) {
	if ( ! is_string( $n ) || ! in_array( $n, array_column( mytn_stanice_siet(), 0 ), true ) ) {
		return new WP_Error( 'mytn_domov', 'Taká stanica v hre nie je.', array( 'status' => 400 ) );
	}
	update_user_meta( (int) $uid, 'mytn_domov', wp_slash( $n ) );
	return array( 'domov' => $n );
}

/** Výcviky a majetok na záložku Kariéra. Stavby, podiely a sýpky sú samostatné časti, ktoré v hre nemusia byť. */
function mytn_karta_majetok( $uid ) {
	global $wpdb;
	$o = array( 'vycviky' => array(), 'vozidla' => array(), 'depo' => null, 'podiely' => array(), 'sypky' => array(), 'bane' => array(), 'priemysel' => array(), 'kupele' => array(), 'letiska' => array(), 'kupaliska' => array(), 'rdepa' => array(), 'urad' => array(), 'stadiony' => array() );
	foreach ( array( 'r' => 'Rušňovodič', 'v' => 'Výpravca', 's' => 'Sprievodca' ) as $kz => $n ) {
		$s = mytn_vycvik( $uid, $kz );
		$K = mytn_vycvik_ucivo( $kz );
		$h = 0;
		foreach ( $K as $id => $k ) {
			$h += 's' === $kz ? (int) ( ( $s['c'][ $id ] ?? 0 ) >= count( $k['c'] ) ) : (int) ( ( $s['t'][ $id ][0] ?? 0 ) >= 100 * MYTN_VY_PRAH );
		}
		$o['vycviky'][] = array( 'kz' => $kz, 'n' => $n, 'ok' => (int) $s['ok'], 'mam' => $h, 'treba' => count( $K ), 'zac' => (bool) $s['c'], 'netreba' => 'r' === $kz && ! mytn_vycvik_zamok( $uid ) );
	}
	$c = mytn_cennik();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT rusen, typ, COUNT(*) n FROM {$wpdb->prefix}mytn_garaz WHERE user_id = %d GROUP BY rusen, typ ORDER BY rusen DESC, n DESC, typ", $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$o['vozidla'][] = array( 'rusen' => (int) $r->rusen, 'nazov' => (string) ( $c[ $r->rusen ? 'r' : 'v' ][ $r->typ ]['n'] ?? $r->typ ), 'n' => (int) $r->n );
	}
	$P = function_exists( 'mytn_poz_vsetky_moje' ) ? mytn_poz_vsetky_moje( $uid ) : array();
	foreach ( $P as $d ) {
		$D = mytn_poz_druhy();
		$n = array();
		foreach ( array_count_values( array_column( mytn_poz_objekty( $d ), 't' ) ) as $t => $x ) {
			$n[] = array( (string) ( $D[ $t ]['n'] ?? $t ), $x );
		}
		$o['pozemky'][] = array( 'nazov' => (string) $d->nazov, 'kde' => (string) ( mytn_poz_miesta()[ $d->poz ]['n'] ?? $d->poz ), 'o' => $n );
	}
	$o['depo'] = $o['pozemky'][0] ?? null; // staršie okno hry ukáže prvý pozemok
	foreach ( function_exists( 'mytn_pod_vlastnici' ) ? mytn_pod_vlastnici( $uid ) : array() as $st => $q ) {
		$o['podiely'][] = array( (string) $st, (int) $q[ $uid ][0] );
	}
	foreach ( function_exists( 'mytn_syp_prehlad' ) ? mytn_syp_prehlad() : array() as $r ) {
		if ( (int) $r->user_id === (int) $uid ) {
			$o['sypky'][] = array( (string) $r->st, (int) $r->vlaky, (int) $r->zar );
		}
	}
	foreach ( function_exists( 'mytn_ban_prehlad' ) ? mytn_ban_prehlad() : array() as $r ) {
		if ( (int) $r->user_id === (int) $uid ) {
			$o['bane'][] = array( MYTN_BANE[ $r->bana ]['n'] ?? (string) $r->bana, (int) $r->vlaky, (int) $r->zar );
		}
	}
	foreach ( function_exists( 'mytn_prm_prehlad' ) ? mytn_prm_prehlad() : array() as $r ) {
		if ( (int) $r->user_id === (int) $uid ) {
			$o['priemysel'][] = array( mytn_prm_miesta()[ $r->podnik ]['n'] ?? (string) $r->podnik, (int) $r->vlaky, (int) $r->zar );
		}
	}
	$r = function_exists( 'mytn_kup_riadok' ) ? mytn_kup_riadok( $uid ) : null;
	if ( $r ) {
		$o['kupele'][] = array( MYTN_KUP_MIEST['korytnica']['n'], (int) $r->vlaky, (int) $r->zar );
	}
	foreach ( function_exists( 'mytn_let_prehlad' ) ? mytn_let_prehlad() : array() as $r ) {
		if ( (int) $r->user_id === (int) $uid ) {
			$o['letiska'][] = array( mytn_let_vsetky()[ $r->letisko ]['n'] ?? (string) $r->letisko, (int) $r->dni, (int) $r->zar );
		}
	}
	foreach ( function_exists( 'mytn_kpa_prehlad' ) ? mytn_kpa_prehlad() : array() as $r ) {
		if ( (int) $r->user_id === (int) $uid ) {
			$o['kupaliska'][] = array( MYTN_KUPALISKA[ $r->kupalisko ]['n'] ?? (string) $r->kupalisko, (int) $r->dni, (int) $r->zar );
		}
	}
	foreach ( function_exists( 'mytn_rdp_prehlad' ) ? mytn_rdp_prehlad() : array() as $r ) {
		if ( (int) $r->user_id === (int) $uid ) {
			$o['rdepa'][] = array( mytn_rdepa()[ $r->rdepo ]['n'] ?? (string) $r->rdepo, (int) ( mytn_rdepa()[ $r->rdepo ]['hal'] ?? 0 ) );
		}
	}
	foreach ( function_exists( 'mytn_ur_prehlad' ) ? mytn_ur_prehlad() : array() as $r ) {
		if ( (int) $r->user_id === (int) $uid ) {
			$o['urad'][] = array( MYTN_URAD[ $r->urad ]['n'] ?? (string) $r->urad, (int) $r->dni, (int) $r->zar );
		}
	}
	foreach ( function_exists( 'mytn_sta_prehlad' ) ? mytn_sta_prehlad() : array() as $r ) {
		if ( (int) $r->user_id === (int) $uid ) {
			$o['stadiony'][] = array( isset( MYTN_STADIONY[ $r->stadion ] ) ? MYTN_STADIONY[ $r->stadion ]['n'] . ', ' . MYTN_STADIONY[ $r->stadion ]['m'] : (string) $r->stadion, (int) $r->zapasy, (int) $r->zar );
		}
	}
	return $o;
}

/** Všetko na kartu. */
function mytn_karta( $uid ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_misie';
	$s = mytn_stat( $uid );
	arsort( $s['rus'] );
	$d = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT druhy FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ), true ); // phpcs:ignore WordPress.DB
	$z = $wpdb->get_row( $wpdb->prepare( "SELECT SUM(IF(stav = 'hotova', peniaze, 0)) zarobil, SUM(stav = 'hotova') hotove, SUM(stav = 'zrusena') zrusene, SUM(stav = 'havaria') havarie, MIN(start) od FROM $t WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$f = function ( $r ) {
		return array( 'id' => (int) $r->id, 'druh' => (string) $r->druh, 'z' => (int) $r->zac, 'c' => (int) $r->ciel, 'km' => (int) $r->km, 'eur' => (int) $r->peniaze, 'xp' => (int) $r->xp, 'stav' => (string) $r->stav, 't' => (int) $r->start, 'hod' => (int) ( $r->hod ?? 0 ), 'min' => $r->koniec ? (int) round( ( $r->koniec - $r->start ) / 60000 ) : 0 );
	};
	$p = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT trat, COUNT(*) n, MIN(spolu) naj FROM {$wpdb->prefix}mytn_preteky WHERE user_id = %d GROUP BY trat", $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$p[] = array( 'nazov' => (string) ( MYTN_PRETEKY[ $r->trat ]['nazov'] ?? $r->trat ), 'n' => (int) $r->n, 'naj' => (int) $r->naj );
	}
	return array(
		'meno'    => mytn_meno( $uid ),
		'foto'    => (string) get_avatar_url( $uid, array( 'size' => 128 ) ),
		'od'      => $s['od'] && $z && $z->od ? min( (int) $s['od'], (int) ( $z->od / 1000 ) ) : (int) ( $s['od'] ? $s['od'] : ( $z ? $z->od / 1000 : 0 ) ),
		'profil'  => mytn_profil( $uid ),
		'kariera' => mytn_kariera( $uid, mytn_profil( $uid )['uroven'] ),
		'statistika' => mytn_karta_statistika( $uid ),
		'majetok' => mytn_karta_majetok( $uid ),
		'financie' => mytn_financie( $uid ),
		'vyzvy'   => mytn_vyzvy( $uid, (int) round( microtime( true ) * 1000 ) ),
		'stat'    => array( 'rus' => (object) $s['rus'] ) + $s,
		'hod'     => (int) round( (float) $wpdb->get_var( $wpdb->prepare( "SELECT AVG(NULLIF(hod, 0)) FROM $t WHERE user_id = %d AND stav = 'hotova'", $uid ) ) ), // phpcs:ignore WordPress.DB
		'druhy'   => (object) ( is_array( $d ) ? $d : array() ),
		'nacas'   => (int) $wpdb->get_var( $wpdb->prepare( "SELECT nacas FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ), // phpcs:ignore WordPress.DB
		'misie'   => array( 'zarobil' => (int) ( $z->zarobil ?? 0 ), 'hotove' => (int) ( $z->hotove ?? 0 ), 'zrusene' => (int) ( $z->zrusene ?? 0 ), 'havarie' => (int) ( $z->havarie ?? 0 ) ),
		'trasy'   => array_map( $f, (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE user_id = %d AND stav NOT IN ('ide','caka') ORDER BY id DESC LIMIT 30", $uid ) ) ), // phpcs:ignore WordPress.DB
		'caste'   => array_map( function ( $r ) {
			return array( 'z' => (int) $r->zac, 'c' => (int) $r->ciel, 'n' => (int) $r->n, 'km' => (int) $r->km );
		}, (array) $wpdb->get_results( $wpdb->prepare( "SELECT zac, ciel, COUNT(*) n, SUM(km) km FROM $t WHERE user_id = %d AND stav = 'hotova' GROUP BY zac, ciel ORDER BY n DESC, km DESC LIMIT 5", $uid ) ) ), // phpcs:ignore WordPress.DB
		'preteky' => $p,
	);
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/karta', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => function ( WP_REST_Request $q ) {
			$in = json_decode( $q->get_body(), true );
			$in = is_array( $in ) ? $in : array();
			if ( ! empty( $in['stat'] ) && is_array( $in['stat'] ) ) {
				$op = mytn_stat_pridaj( get_current_user_id(), $in['stat'] );
			}
			if ( isset( $in['domov'] ) ) {
				return mytn_domov_uloz( get_current_user_id(), $in['domov'] );
			}
			if ( isset( $in['kod'] ) ) {
				$r = mytn_kod_pouzi( get_current_user_id(), $in['kod'] );
				return is_wp_error( $r ) ? $r : array( 'text' => $r, 'karta' => mytn_karta( get_current_user_id() ) );
			}
			if ( ! empty( $in['rebricek'] ) ) {
				return mytn_rebricek( get_current_user_id() );
			}
			return empty( $in['karta'] ) ? array( 'ok' => true, 'op' => (object) ( $op ?? array() ) ) : mytn_karta( get_current_user_id() );
		},
	) );
} );
