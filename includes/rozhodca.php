<?php
/**
 * My Trains: rozhodca na serveri. Čierna skrinka si pamätá posledné hlásenia polohy každého vlaku a počíta porušenia za jazdu.
 * Pri zrážke, na konci misie a pri vyšetrovaní nehody na priecestí sa použije to, čo videl server, nie iba to, čo tvrdí hra hráča.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_SKRINKA = 24; // hlásení, jedno asi za 3 sekundy

/** Rýchlosť v km/h, od ktorej je jazda nad povolenou; $lim = 0 pri neznámej rýchlosti trate. */
function mytn_nad_limit( $v, $lim ) {
	return max( 0, abs( $v ) * 3.6 - ( $lim ? $lim : 160 ) );
}

/**
 * Čo sa dá o rýchlosti vlaku dokázať, aj keď hlásenia prišli oneskorene alebo v zhluku: array( rýchlosť v m/s, prekročenie v km/h ).
 * Hra pošle ďalšie hlásenie až po odpovedi na predošlé. Hlásenie č. $i teda nemohlo vzniknúť skôr, než server prijal hlásenie č. $i - 1,
 * a vlak mal na cestu z miesta $i až sem najviac čas od prijatia $i - 1. Pri dlhšom úseku je táto rezerva zanedbateľná, preto sa skúšajú všetky.
 */
function mytn_skrinka_iste( $cb, $d, $now ) {
	$v   = 0;
	$nad = 0;
	$lim = $d['lim'] ? $d['lim'] : 160;
	$po  = array( $now, $d['x'], $d['y'] );
	for ( $i = count( $cb ) - 1; $i > 0; $i-- ) {
		$q   = $cb[ $i ];
		$s0  = ( $po[0] - $cb[ $i - 1 ][0] ) / 1000;
		$lim = max( $lim, $q[5] ? $q[5] : 160 );
		if ( $s0 <= 0 || 1000 * mytn_vzd( $q[1], $q[2], $po[1], $po[2] ) / $s0 > 90 ) { // vlak sa premiestnil, staršie hlásenia sú z iného miesta
			break;
		}
		$w   = 0.96 * 1000 * mytn_vzd( $q[1], $q[2], $d['x'], $d['y'] ) / ( ( $now - $cb[ $i - 1 ][0] ) / 1000 ) - 1;
		$v   = max( $v, $w );
		$nad = max( $nad, mytn_nad_limit( $w, $lim ) );
		$po  = $q;
	}
	return array( $v, $nad );
}

/** Doplní do ohlásenej polohy $d čiernu skrinku 'cb' a počítadlo porušení 'sk' = array( sekúnd nad rýchlosť, koľkokrát, prejdených Stoj ). */
function mytn_skrinka_pridaj( $pr, $d, $now ) {
	$cb = is_array( $pr['cb'] ?? null ) ? $pr['cb'] : array();
	$sk = is_array( $pr['sk'] ?? null ) ? $pr['sk'] : array( 0, 0, 0 );
	$p  = $cb ? end( $cb ) : null;
	$v  = abs( $d['v'] );
	$lim = max( $d['lim'], $p ? $p[5] : 0 );
	$nad = mytn_nad_limit( $v, $lim );
	if ( $p && $now - $p[0] > 1200 && $now - $p[0] < 15000 ) { // skutočná rýchlosť podľa prejdenej vzdialenosti, vzdušná čiara je vždy kratšia než koľaj
		$sv = 1000 * mytn_vzd( $p[1], $p[2], $d['x'], $d['y'] ) / ( ( $now - $p[0] ) / 1000 );
		$sv = $sv < 90 ? 0.96 * $sv - 1 : 0;
		if ( $sv > $v ) { // hlásenie sa mohlo oneskoriť: platí len toľko, koľko sa dá dokázať
			$ist = mytn_skrinka_iste( $cb, $d, $now );
			$nad = max( $nad, min( mytn_nad_limit( $sv, $lim ), $ist[1] ) );
			$v   = max( $v, min( $sv, $ist[0] ) );
		}
	}
	$bolo = $p ? $p[7] : 0;
	if ( $nad > 6 && $p && $now - $p[0] < 15000 ) {
		$sk[0] += (int) round( ( $now - $p[0] ) / 1000 );
		$sk[1] += $bolo > 6 ? 0 : 1;
	}
	if ( ( $d['por'] & 2 ) && ! ( $p && ( $p[4] & 2 ) ) ) {
		++$sk[2];
	}
	$cb[]    = array( $now, $d['x'], $d['y'], round( $v, 1 ), $d['por'], $d['lim'], $d['brz'], (int) round( $nad ), $d['e'], $d['s'], $d['d'] * ( $d['v'] < 0 ? -1 : 1 ) );
	$d['cb'] = array_slice( $cb, -MYTN_SKRINKA );
	$d['sk'] = $sk;
	return $d;
}

/** Poloha hráča aj s čiernou skrinkou, najviac $vek ms stará, alebo null. */
function mytn_skrinka( $uid, $now, $vek = 60000 ) {
	global $wpdb;
	$d = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $uid, $now - $vek ) ), true ); // phpcs:ignore WordPress.DB
	return is_array( $d ) && ! empty( $d['cb'] ) ? $d : null;
}

/** Čo server videl za posledných $s sekúnd: array( najvyššie prekročenie, prešiel Stoj, brzdil, rýchlosť, stál ) alebo null. */
function mytn_skrinka_sucet( $uid, $now, $s = 40 ) {
	$d = mytn_skrinka( $uid, $now );
	$c = $d ? array_values( array_filter( $d['cb'], function ( $q ) use ( $now, $s ) {
		return $q[0] > $now - $s * 1000;
	} ) ) : array();
	if ( ! $c ) {
		return null;
	}
	$o = array( 'nad' => 0, 'stoj' => false, 'brzdil' => false, 'v' => 0, 'stal' => true, 'n' => count( $c ) );
	foreach ( $c as $i => $q ) {
		$o['nad']    = max( $o['nad'], $q[7] );
		$o['stoj']   = $o['stoj'] || ( $q[4] & 2 );
		$o['brzdil'] = $o['brzdil'] || $q[6] || ( $i && $c[ $i - 1 ][3] - $q[3] > 1.5 );
		$o['v']      = $q[3] > 0.5 ? $q[3] : $o['v'];
		$o['stal']   = $o['stal'] && $q[3] < 0.5;
	}
	return $o;
}

/** Hlásenie účastníka zrážky opravené podľa čiernej skrinky. */
function mytn_rozhodca_ucast( $uid, $u, $now ) {
	$s = mytn_skrinka_sucet( $uid, $now );
	if ( ! $s ) {
		return $u;
	}
	$u['server']  = true;
	$u['cervena'] = $u['cervena'] || $s['stoj'];
	$u['nadrych'] = max( $u['nadrych'], $s['nad'] );
	if ( $s['n'] >= 3 ) { // brzdenie musí byť vidno aj na serveri
		$u['brzdil'] = $u['brzdil'] && ( $s['brzdil'] || $s['stal'] );
	}
	if ( $u['v'] < $s['v'] * 0.5 && $s['v'] > 4 && ! $u['brzdil'] ) {
		$u['v'] = $s['v'];
	}
	return $u;
}

/** Porušenia od prijatia misie podľa servera: array( sekúnd nad rýchlosť, koľkokrát, prejdených Stoj ). $od = stav počítadla pri prijatí. */
function mytn_rozhodca_misia( $uid, $od, $now ) {
	$d = mytn_skrinka( $uid, $now );
	$o = array( 0, 0, 0 );
	foreach ( $o as $k => $x ) {
		$o[ $k ] = $d ? max( 0, (int) ( $d['sk'][ $k ] ?? 0 ) - (int) ( $od[ $k ] ?? 0 ) ) : 0;
	}
	return $o;
}

/** Stav počítadla teraz, ukladá sa k prijatej misii. */
function mytn_rozhodca_teraz( $uid, $now ) {
	$d = mytn_skrinka( $uid, $now );
	return $d ? array_map( 'intval', $d['sk'] ) : array( 0, 0, 0 );
}

/** Prešli dva vlaky hráčov cez seba po tej istej koľaji a nikto to nenahlásil? Server zapíše zrážku sám. */
function mytn_rozhodca_zrazky( $uid, $d, $rez, $now ) {
	global $wpdb;
	$n = count( $d['cb'] );
	if ( 'online' !== $rez || ! empty( $d['zav'] ) || $n < 2 || $now - $d['cb'][ $n - 2 ][0] > 6000 || $d['cb'][ $n - 2 ][8] !== $d['e'] ) {
		return 0;
	}
	$kde = function ( $c, $t ) { // miesto na koľaji v čase t
		return $c[9] + $c[10] * $c[3] * ( $t - $c[0] ) / 1000;
	};
	list( $a, $b ) = array_slice( $d['cb'], -2 );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, data FROM {$wpdb->prefix}mytn_hraci WHERE user_id <> %d AND rezim = 'online' AND cas > %d", $uid, $now - 3500 ) ) as $r ) { // phpcs:ignore WordPress.DB
		$q = json_decode( $r->data, true );
		$m = $q && ! empty( $q['cb'] ) ? count( $q['cb'] ) : 0;
		if ( $m < 2 || ! empty( $q['zav'] ) || $q['e'] !== $d['e'] || $q['cb'][ $m - 2 ][8] !== $d['e'] ) {
			continue;
		}
		$z  = end( $q['cb'] );
		$r1 = $a[9] - $kde( $z, $a[0] );
		$r2 = $b[9] - $kde( $z, $b[0] );
		$vr = abs( $b[10] * $b[3] - $z[10] * $z[3] );
		if ( $r1 * $r2 >= 0 || min( abs( $r1 ), abs( $r2 ) ) < 4 || $vr < 4.2 ) {
			continue;
		}
		$h = (int) $r->user_id;
		if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_havarie WHERE ( a IN (%d,%d) OR b IN (%d,%d) ) AND cas > %d LIMIT 1", $uid, $h, $uid, $h, $now - 60000 ) ) ) { // phpcs:ignore WordPress.DB
			continue;
		}
		$op = $b[10] * $z[10] < 0 && $b[3] > 1 && $z[3] > 1;
		$ja = $b[3] >= $z[3];
		$o  = mytn_hav_nahlas( $uid, array( 'gvd' => $d['gvd'], 'z' => array( 'typ' => $op ? 'oproti' : 'zozadu', 'sila' => min( 1, 0.2 + $vr / 22 ), 'x' => $d['x'], 'y' => $d['y'], 'zad' => ! $ja, 'poz' => $d, 'ja' => array( 'cislo' => $d['vlak'], 'v' => $b[3], 'naraza' => $ja, 'stalPred' => $z[3] < 0.5, 'brzdil' => true ), 'iny' => array( 'typ' => 'hrac', 'id' => $h, 'cislo' => $q['vlak'], 'v' => $z[3], 'naraza' => ! $ja, 'brzdil' => true ) ) ), $now, true );
		return is_wp_error( $o ) ? 0 : $o['id'];
	}
	return 0;
}

// ---------------------------------------------------------------- zrážka s autom alebo človekom

/** Previnenia pri zrážke s autom alebo človekom: array( body, vety ), rovnaké pravidlá ako v src/nasledky.js. Vinný je od 2 bodov. */
function mytn_zrazka_body( $u ) {
	$b = 0;
	$t = array();
	foreach ( array( array( ! empty( $u['utek'] ), 4, 'odišiel z miesta nehody' ), array( ! empty( $u['cer'] ), 3, 'prešiel návestidlo Stoj' ), array( $u['nad'] > 5, $u['nad'] > 20 ? 3 : 2, 'išiel o ' . (int) $u['nad'] . ' km/h rýchlejšie, než bolo povolené' ), array( empty( $u['huk'] ), 1, 'nehúkal' ), array( empty( $u['brz'] ), 1, 'nebrzdil' ) ) as $q ) {
		if ( $q[0] ) {
			$b  += $q[1];
			$t[] = $q[2];
		}
	}
	return array( $b, $t );
}


/** Nezavinená zrážka sa zapíše k bežiacej misii, aby bola v jej zhrnutí: data['zr'] = [[druh, meno hráča v aute]], najviac 5. */
function mytn_zrazka_do_misie( $uid, $s, $co ) {
	global $wpdb;
	$m = $wpdb->get_row( $wpdb->prepare( "SELECT id, data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' AND start <= %d ORDER BY id DESC LIMIT 1", $uid, $s['t'] ) ); // phpcs:ignore WordPress.DB
	if ( ! $m ) {
		return;
	}
	$d       = json_decode( (string) $m->data, true );
	$d       = is_array( $d ) ? $d : array();
	$d['zr'] = array_slice( array_merge( (array) ( $d['zr'] ?? array() ), array( array( $co, (string) ( $s['meno'] ?? '' ) ) ) ), -5 );
	$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'data' => wp_json_encode( $d ) ), array( 'id' => $m->id, 'stav' => 'ide' ), array( '%s' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
}

/** Beží ešte vyšetrovanie zrážky? Misia sa dovtedy neuzná. Po štyroch minútach sa už nečaká, hra záver zrejme nedokázala poslať. */
function mytn_zrazka_otvorena( $uid, $now ) {
	$s = json_decode( (string) get_user_meta( $uid, 'mytn_zrazka', true ), true );
	return is_array( $s ) && ! empty( $s['tb'] ) && $now - (float) ( $s['t'] ?? 0 ) < 240000;
}

/** Akcie zrazkazac (hneď po zrážke, server si odloží čiernu skrinku), zrazka (záver vyšetrovania) a zrazkautek (hráč počas vyšetrovania zavrel hru, volá sa pri jej ďalšom spustení). */
function mytn_zrazka_rest( $uid, $in, $now ) {
	global $wpdb;
	$ut = 'zrazkautek' === $in['akcia'];
	$s  = json_decode( (string) get_user_meta( $uid, 'mytn_zrazka', true ), true );
	if ( $ut && ( ! is_array( $s ) || empty( $s['tb'] ) ) ) {
		delete_user_meta( $uid, 'mytn_zrazka' ); // nehody spred vyšších trestov sa spätne netrestajú
		return array( 'nic' => true );
	}
	$co = $ut ? (string) $s['co'] : (string) ( $in['co'] ?? '' );
	if ( ! isset( MYTN_TRESTY[ $co ] ) || in_array( $co, array( 'vlak', 'utek', 'stoj', 'zarazadlo', 'vykol' ), true ) ) {
		return new WP_Error( 'zrazka', 'Takúto zrážku server nepozná.', array( 'status' => 400 ) );
	}
	if ( 'zrazkazac' === $in['akcia'] ) {
		if ( ! mytn_smie_odmenu( $uid ) ) {
			return array( 'ok' => true, 'bez' => 1 );
		}
		$dy = mytn_dych_zapis( $uid, $in['dy'] ?? null, $now ); // dychová skúška, platí len pri zavinenej nehode
		$dy = $dy ? array( 'dych' => $dy ) : array();
		$x = mytn_skrinka_sucet( $uid, $now, 25 );
		if ( function_exists( 'mytn_av_vlaku' ) && mytn_av_vlaku( $uid, $now ) ) { // do cesty vošlo auto iného hráča: platí len to, čo zaznamenala čierna skrinka
			update_user_meta( $uid, 'mytn_zrazka', wp_json_encode( array( 'tb' => 1, 't' => $now, 'co' => $co, 'hrac' => 1, 'meno' => mytn_meno( mytn_av_vodic( $uid, $now ) ), 'huk' => 1, 'nad' => $x ? $x['nad'] : 0, 'cer' => $x && $x['stoj'] ? 1 : 0 ) ) );
			return array( 'ok' => true ) + $dy;
		}
		update_user_meta( $uid, 'mytn_zrazka', wp_json_encode( array( 'tb' => 1, 't' => $now, 'co' => $co, 'huk' => empty( $in['huk'] ) ? 0 : 1, 'nad' => max( min( 200, max( 0, (int) ( $in['nad'] ?? 0 ) ) ), $x ? $x['nad'] : 0 ), 'cer' => ! empty( $in['cer'] ) || ( $x && $x['stoj'] ) ? 1 : 0 ) ) );
		return array( 'ok' => true ) + $dy;
	}
	if ( ! is_array( $s ) || ! delete_user_meta( $uid, 'mytn_zrazka' ) ) {
		return new WP_Error( 'zrazka', 'Túto zrážku server nemá zapísanú.', array( 'status' => 409 ) );
	}
	$s['brz']  = ! empty( $in['brz'] ) || ! empty( $s['hrac'] );
	$s['utek'] = $ut || ! empty( $in['utek'] );
	if ( 'clovek' !== $co ) { // počas jednej nehody mohol vlak zraziť aj chodca, inak platí prvé hlásenie
		$co = $s['co'];
	}
	$b         = mytn_zrazka_body( $s );
	$vin       = $b[0] >= 2;
	$kon       = 0;
	$dych      = mytn_dych_vyber( $uid, $now );
	$tr        = array( 'peniaze' => 0, 'utek' => 0, 'xp' => 0 );
	mytn_pripis( $uid, 0, 0, 0, false, $vin ? 'zrazkavina' : 'zrazka', false );
	if ( $vin ) {
		mytn_navrat_prevezmi( $uid, $now );
		$tr  = mytn_potrestaj( $uid, $co, $s['utek'], ! empty( $s['cer'] ), $now, 0, $ut ? null : $dych ); // kto zmizol zo servera, mohol prísť len o spojenie, skúška sa mu neráta
		$odv = mytn_vozne_po_nehode( $uid, $in, $now );
		$tr += null === $odv ? array() : array( 'odvoz' => $odv );
		$kon = (int) $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_misie SET stav = 'havaria', koniec = %d WHERE user_id = %d AND stav = 'ide' AND start <= %d", $now, $uid, $s['t'] ) ); // phpcs:ignore WordPress.DB -- vinníkovi sa misia končí, misia prijatá až po nehode ostáva
	} else { // zdržanie pri vyšetrovaní nie je meškanie rušňovodiča
		$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_misie SET plan = plan + 180000 WHERE user_id = %d AND stav = 'ide' AND druh <> 'preteky'", $uid ) ); // phpcs:ignore WordPress.DB
		mytn_zrazka_do_misie( $uid, $s, $co );
	}
	return array( 'vinny' => $vin, 'dovody' => $b[1], 'co' => $co, 'misia' => $kon > 0, 'profil' => mytn_profil( $uid ) ) + $tr;
}

const MYTN_ZVER_MS = 90000; // o koľko sa posunie plán po kontrole rušňa pri strete so zverou

/** Stret so zverou: zdržanie pri kontrole rušňa nie je meškanie. Server overí, že vlak naozaj išiel a potom stál, najviac raz za 10 minút. */
function mytn_zver_trat( $uid, $now ) {
	global $wpdb;
	$stal  = mytn_skrinka_sucet( $uid, $now, 11 );
	$isiel = mytn_skrinka_sucet( $uid, $now, 70 );
	if ( ! $stal || ! $stal['stal'] || ! $isiel || $isiel['stal'] || $now - (float) get_user_meta( $uid, 'mytn_zver_trat', true ) < 600000 ) {
		return array( 'ok' => true, 'ms' => 0 );
	}
	update_user_meta( $uid, 'mytn_zver_trat', $now );
	$n = (int) $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_misie SET plan = plan + %d WHERE user_id = %d AND stav = 'ide' AND druh <> 'preteky'", MYTN_ZVER_MS, $uid ) ); // phpcs:ignore WordPress.DB
	return array( 'ok' => true, 'ms' => $n ? MYTN_ZVER_MS : 0 );
}

const MYTN_PODVLAK = array( 4000, 100 ); // pokuta v € a strata XP, keď hráč pešo vojde pod idúci vlak

/** Hráč vošiel pešo pod idúci vlak: je na vine, dostane pokutu a misia sa mu končí. */
function mytn_podvlakom( $uid, $now ) {
	global $wpdb;
	if ( ! mytn_je_online( $uid, $now ) || $now - (float) get_user_meta( $uid, 'mytn_podvlakom', true ) < 20000 ) {
		return array( 'peniaze' => 0, 'xp' => 0, 'profil' => mytn_profil( $uid ) );
	}
	update_user_meta( $uid, 'mytn_podvlakom', $now );
	mytn_profil_zaloz( $uid );
	mytn_pripis( $uid, 0, 0, 0, false, 'podvlakom', false );
	mytn_strhni( $uid, MYTN_PODVLAK[0], MYTN_PODVLAK[1], 'Pád pod vlak' );
	$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_misie SET stav = 'havaria', koniec = %d WHERE user_id = %d AND stav = 'ide'", $now, $uid ) ); // phpcs:ignore WordPress.DB
	return array( 'peniaze' => MYTN_PODVLAK[0], 'xp' => MYTN_PODVLAK[1], 'profil' => mytn_profil( $uid ) );
}
