<?php
/**
 * My Trains: upozornenia do prehliadača (Web Push), aj keď hra nie je otvorená, a zoznam spolujazdcov.
 * Šifrovanie, kľúče a doručenie dáva doplnok My Chat (myc_push_prep, myc_push_relay); bez neho sa ponuka v hre neukáže.
 * User meta: mytn_push = zariadenia, mytn_push_volby = čo hráč chce, mytn_spolujazdci = ",5,7," (koho si pridal).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** druh => zapnuté na začiatku; ukaz = spolujazdci sa dozvedia, že hráč začal jazdiť */
const MYTN_PUSH_VOLBY = array( 'pozvanka' => 1, 'vlak' => 1, 'kamarat' => 1, 'vyzvy' => 0, 'ukaz' => 1 );
const MYTN_PUSH_SLUZBY = array( 'googleapis.com', 'mozilla.com', 'apple.com', 'windows.com' );

function mytn_push_da() {
	return function_exists( 'myc_push_prep' ) && function_exists( 'myc_vapid' ) && mytn_hosts()[0] === get_option( 'mytn_subdomain_ok' );
}

function mytn_push_cfg() {
	$v = mytn_push_da() && is_user_logged_in() ? myc_vapid() : null;
	return $v ? array( 'url' => wp_make_link_relative( rest_url( 'my-trains/v1/upozornenia' ) ), 'kluc' => $v['pub'] ) : null;
}

function mytn_push_volby( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_push_volby', true ), true );
	return array_intersect_key( ( is_array( $d ) ? $d : array() ) + MYTN_PUSH_VOLBY, MYTN_PUSH_VOLBY );
}

function mytn_push_zar( $uid ) {
	return array_values( array_filter( (array) get_user_meta( $uid, 'mytn_push', true ), 'is_array' ) );
}

/** Noc od 22:00 do 7:00: chodí len upozornenie na čakajúci vlak. */
function mytn_push_noc() {
	$h = (int) ( new DateTimeImmutable( 'now', new DateTimeZone( 'Europe/Bratislava' ) ) )->format( 'G' );
	return $h >= 22 || $h < 7;
}

function mytn_push_moze( $uid, $druh ) {
	return mytn_push_da() && ( 'vlak' === $druh || ! mytn_push_noc() ) && ! empty( mytn_push_volby( $uid )[ $druh ] ) && mytn_push_zar( $uid );
}

/** Zaradí upozornenie; odošle sa až po odpovedi hráčovi. $d = title, body, tag, prípadne pozvanka a ttl v sekundách. */
function mytn_push_posli( $uid, $d ) {
	static $q = null;
	if ( ! mytn_push_da() ) {
		return;
	}
	if ( null === $q ) {
		$q = array();
		register_shutdown_function( function () use ( &$q ) {
			if ( function_exists( 'fastcgi_finish_request' ) ) {
				fastcgi_finish_request();
			}
			mytn_push_odosli( $q );
		} );
	}
	$q[] = array( (int) $uid, $d );
}

function mytn_push_odosli( $q ) {
	$I = array();
	$M = array();
	foreach ( $q as $x ) {
		$d   = $x[1] + array( 'icon' => MYTN_URL . 'assets/icon-192.png', 'url' => mytn_url() . ( empty( $x[1]['pozvanka'] ) ? '' : '?pozvanka=' . (int) $x[1]['pozvanka'] ) );
		$ttl = (int) ( $d['ttl'] ?? 3600 );
		unset( $d['ttl'] );
		foreach ( mytn_push_zar( $x[0] ) as $z ) {
			$it = myc_push_prep( $z, $d );
			if ( $it ) {
				$I[] = array( 'ttl' => $ttl ) + $it;
				$M[] = array( $x[0], $z['endpoint'] );
			}
		}
	}
	$k = $I && function_exists( 'myc_push_relay' ) ? myc_push_relay( $I ) : null;
	foreach ( $I as $i => $it ) {
		$c = null === $k ? myc_push_direct( $it ) : (int) ( $k[ $i ] ?? 0 );
		if ( 404 === $c || 410 === $c ) { // zariadenie odber zrušilo
			update_user_meta( $M[ $i ][0], 'mytn_push', array_values( array_filter( mytn_push_zar( $M[ $i ][0] ), function ( $z ) use ( $M, $i ) {
				return $z['endpoint'] !== $M[ $i ][1];
			} ) ) );
		}
	}
}

// ---------------------------------------------------------------- spolujazdci

function mytn_spolujazdci( $uid ) {
	return array_values( array_filter( array_map( 'intval', explode( ',', (string) get_user_meta( $uid, 'mytn_spolujazdci', true ) ) ) ) );
}

/** Hráč začal jazdiť online: vedia to tí, ktorí si ho pridali, najviac raz za 3 hodiny. */
function mytn_push_zacal( $uid ) {
	global $wpdb;
	if ( get_transient( 'mytn_zacal_' . $uid ) || in_array( (int) $uid, mytn_testeri(), true ) ) {
		return;
	}
	set_transient( 'mytn_zacal_' . $uid, 1, 3 * HOUR_IN_SECONDS );
	if ( ! mytn_push_da() || mytn_push_noc() || empty( mytn_push_volby( $uid )['ukaz'] ) ) {
		return;
	}
	$hra = array_map( 'intval', (array) $wpdb->get_col( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_hraci WHERE cas > %d", (int) round( microtime( true ) * 1000 ) - 40000 ) ) ); // phpcs:ignore WordPress.DB
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT user_id FROM {$wpdb->usermeta} WHERE meta_key = 'mytn_spolujazdci' AND meta_value LIKE %s LIMIT 200", '%,' . (int) $uid . ',%' ) ) as $u ) { // phpcs:ignore WordPress.DB
		if ( ! in_array( (int) $u, $hra, true ) && mytn_push_moze( (int) $u, 'kamarat' ) ) {
			mytn_push_posli( (int) $u, array( 'title' => mytn_meno( $uid ) . ' práve jazdí online', 'body' => 'Pridaj sa, na mape ho môžeš pozvať na spoločnú jazdu.', 'tag' => 'mytn-zacal-' . $uid, 'ttl' => 1800 ) );
		}
	}
}

/** Pozvánka hráčovi, ktorý nemá hru otvorenú; vráti chybu alebo ''. */
function mytn_push_pozvi( $uid, $komu ) {
	if ( ! mytn_push_moze( $komu, 'pozvanka' ) ) {
		return 'Tento hráč teraz nie je v hre a upozornenie sa mu poslať nedá.';
	}
	$n = (int) get_transient( 'mytn_pozvy_' . $uid );
	if ( get_transient( 'mytn_pozv_' . $uid . '_' . $komu ) ) {
		return 'Tohto hráča si už pozval, ďalšiu pozvánku pošleš o 15 minút.';
	}
	if ( $n >= 6 ) {
		return 'Poslal si priveľa pozvánok, skús to o hodinu.';
	}
	set_transient( 'mytn_pozv_' . $uid . '_' . $komu, 1, 900 );
	set_transient( 'mytn_pozvy_' . $uid, $n + 1, HOUR_IN_SECONDS );
	return '';
}

function mytn_push_pozvanka( $uid, $komu, $id, $rola, $pomaham ) {
	list( $rola, , $mis ) = explode( '|', $rola ) + array( '', '', '' );
	$r = array( 'pomocnik' => 'pomocník', 'pumpar' => 'parťák na drezine', 'posunovac' => 'posunovač', 'sprievodca' => 'sprievodca', 'domino' => 'Domino', 'vozmajster' => 'vozmajster', 'veterinar' => 'veterinár', 'strazca' => 'strážca zlata', 'strelec' => 'strelec', 'usporiadatel' => 'usporiadateľ', 'tunelar' => 'pomocník z Handlovej', 'dozorca' => 'dozorca', 'banik' => 'baník', 'taxikar' => 'taxikár', 'policajt' => 'policajt', 'vapenkar' => 'vápenkár', 'agent' => 'tajný agent', 'stopar' => 'stopár' )[ $rola ] ?? 'výpravca';
	mytn_push_posli( $komu, array( 'title' => mytn_meno( $uid ) . ' ťa volá na spoločnú jazdu', 'body' => $pomaham ? "Chce ti pomáhať ako $r. Pozvánka platí 15 minút." : ( $mis ? "Misia $mis. Budeš $r." : 'Prácu dostaneš podľa misie.' ) . ' Pozvánka platí 15 minút.', 'tag' => 'mytn-pozvanka', 'pozvanka' => $id, 'ttl' => 840 ) );
}

// ---------------------------------------------------------------- čakajúci vlak a výzvy

/** Hráč odišiel uprostred jazdy: o 45 sekúnd sa overí, či je späť. */
function mytn_push_odchod( $uid, $id, $t ) {
	if ( mytn_push_moze( $uid, 'vlak' ) ) {
		wp_schedule_single_event( time() + 45, 'mytn_push_vlak', array( (int) $uid, (int) $id, (int) $t ) );
	}
}
add_action( 'mytn_push_vlak', function ( $uid, $id, $t ) {
	$s = mytn_odisiel( $uid );
	$o = $s ? $s['t'] + MYTN_NAVRAT_MS - (int) round( microtime( true ) * 1000 ) : 0;
	if ( $s && $s['id'] === (int) $id && $s['t'] === (int) $t && $o > 45000 && mytn_push_moze( $uid, 'vlak' ) ) {
		$m = (int) round( $o / 60000 );
		mytn_push_posli( $uid, array( 'title' => 'Tvoj vlak čaká v stanici', 'body' => 'Čaká ešte asi ' . max( 1, $m ) . ' min, potom ho prevezme automatika.', 'tag' => 'mytn-vlak', 'ttl' => (int) ( $o / 1000 ) ) );
	}
}, 10, 3 );

/** Najbližších 17:00 na Slovensku. */
function mytn_push_naplanuj() {
	if ( ! wp_next_scheduled( 'mytn_push_vyzvy' ) ) {
		$z = new DateTimeImmutable( 'today 17:00', new DateTimeZone( 'Europe/Bratislava' ) );
		wp_schedule_single_event( $z->getTimestamp() > time() + 60 ? $z->getTimestamp() : $z->modify( '+1 day' )->getTimestamp(), 'mytn_push_vyzvy' );
	}
}
add_action( 'mytn_push_vyzvy', function () {
	global $wpdb;
	mytn_push_naplanuj();
	foreach ( (array) $wpdb->get_col( "SELECT user_id FROM {$wpdb->usermeta} WHERE meta_key = 'mytn_push_volby' AND meta_value LIKE '%\"vyzvy\":1%' LIMIT 500" ) as $u ) { // phpcs:ignore WordPress.DB
		if ( ! mytn_push_moze( (int) $u, 'vyzvy' ) ) {
			continue;
		}
		$L = array();
		foreach ( mytn_vyzvy( (int) $u, (int) round( microtime( true ) * 1000 ) )['den'] as $q ) {
			if ( ! $q['ok'] ) {
				$L[] = $q['n'] . ( $q['mam'] ? ' (' . $q['mam'] . ' z ' . $q['treba'] . ')' : '' );
			}
		}
		if ( $L ) {
			mytn_push_posli( (int) $u, array( 'title' => 'Dnešné výzvy na teba čakajú', 'body' => implode( ', ', $L ) . '.', 'tag' => 'mytn-vyzvy', 'ttl' => 18000 ) );
		}
	}
} );

// ---------------------------------------------------------------- REST

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/upozornenia', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => 'mytn_push_rest',
	) );
} );

/** Stav pre hru: voľby, počet zariadení, spolujazdci a návrhy. */
function mytn_push_stav( $uid ) {
	$now = (int) round( microtime( true ) * 1000 );
	$je  = mytn_v_hre( $now );
	$hra = array_keys( $je );
	$M   = mytn_spolujazdci( $uid );
	$S   = array();
	foreach ( $M as $id ) {
		$S[] = array( 'id' => $id, 'meno' => mytn_meno( $id ), 'hra' => isset( $je[ $id ] ) ? 1 : 0, 'menu' => 2 === ( $je[ $id ] ?? 0 ) ? 1 : 0, 'push' => mytn_push_moze( $id, 'pozvanka' ) ? 1 : 0, 'preco' => mytn_pozvat_preco( $uid, $id, isset( $je[ $id ] ), $now ) );
	}
	mytn_rebricek( $uid );
	$N = array();
	foreach ( array_unique( array_merge( $hra, array_column( (array) ( get_transient( 'mytn_rebricek' )['celkom'] ?? array() ), 'id' ) ) ) as $id ) {
		if ( $id !== $uid && ! in_array( $id, $M, true ) && count( $N ) < 40 ) {
			$N[] = array( 'id' => $id, 'meno' => mytn_meno( $id ), 'hra' => in_array( $id, $hra, true ) ? 1 : 0 );
		}
	}
	return array( 'volby' => mytn_push_volby( $uid ), 'zar' => count( mytn_push_zar( $uid ) ), 'spolu' => $S, 'navrh' => $N );
}

function mytn_push_rest( WP_REST_Request $q ) {
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? 'stav';
	if ( 'pridaj' === $a || 'odober' === $a ) {
		$id = (int) ( $in['id'] ?? 0 );
		$M  = array_values( array_diff( mytn_spolujazdci( $uid ), array( $id ) ) );
		if ( 'pridaj' === $a ) {
			if ( $id === $uid || ! get_userdata( $id ) || count( $M ) >= 50 ) {
				return new WP_Error( 'upozornenia', 'Tohto hráča nemožno pridať.', array( 'status' => 409 ) );
			}
			$M[] = $id;
		}
		update_user_meta( $uid, 'mytn_spolujazdci', $M ? ',' . implode( ',', $M ) . ',' : '' );
	} elseif ( 'volby' === $a ) {
		$V = mytn_push_volby( $uid );
		foreach ( $V as $k => $v ) {
			$V[ $k ] = isset( $in['volby'][ $k ] ) ? ( $in['volby'][ $k ] ? 1 : 0 ) : (int) $v;
		}
		update_user_meta( $uid, 'mytn_push_volby', wp_json_encode( $V ) );
	} elseif ( in_array( $a, array( 'zapni', 'vypni', 'skuska' ), true ) ) {
		if ( ! mytn_push_da() ) {
			return new WP_Error( 'upozornenia', 'Upozornenia teraz nie sú dostupné.', array( 'status' => 409 ) );
		}
		$ep = esc_url_raw( is_string( $in['endpoint'] ?? null ) ? $in['endpoint'] : '', array( 'https' ) );
		if ( 'skuska' !== $a ) {
			$h  = strtolower( (string) wp_parse_url( $ep, PHP_URL_HOST ) );
			$ok = array_filter( MYTN_PUSH_SLUZBY, function ( $s ) use ( $h ) {
				return substr( '.' . $h, -strlen( $s ) - 1 ) === '.' . $s;
			} );
			$Z  = array_values( array_filter( mytn_push_zar( $uid ), function ( $z ) use ( $ep ) {
				return $z['endpoint'] !== $ep;
			} ) );
			if ( 'zapni' === $a ) {
				$k = array_map( function ( $x ) {
					return is_string( $x ) ? preg_replace( '/[^A-Za-z0-9_\-]/', '', substr( $x, 0, 200 ) ) : '';
				}, (array) ( $in['keys'] ?? array() ) );
				if ( ! $ok || strlen( $ep ) > 800 || empty( $k['p256dh'] ) || empty( $k['auth'] ) ) {
					return new WP_Error( 'upozornenia', 'Prehliadač poslal neplatné údaje na upozornenia.', array( 'status' => 400 ) );
				}
				$Z[] = array( 'endpoint' => $ep, 'p256dh' => $k['p256dh'], 'auth' => $k['auth'] );
			}
			update_user_meta( $uid, 'mytn_push', array_slice( $Z, -6 ) );
		}
		if ( 'vypni' !== $a && ! get_transient( 'mytn_skuska_' . $uid ) ) {
			set_transient( 'mytn_skuska_' . $uid, 1, 10 );
			mytn_push_posli( $uid, array( 'title' => 'Upozornenia sú zapnuté', 'body' => 'Takto ti My Trains oznámi pozvánku alebo čakajúci vlak.', 'tag' => 'mytn-skuska', 'ttl' => 120 ) );
		}
	}
	return array( 'ok' => true ) + mytn_push_stav( $uid );
}
