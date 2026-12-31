<?php
/**
 * My Trains: kontrola celej cesty misie. Server si počas jazdy asi každých 10 sekúnd odloží polohu vlaku k prijatej misii:
 * koľko vlak naozaj prešiel po kúskoch, koľkokrát preskočil a či bol na koľaji. Odmena sa pripíše, len keď vlak do cieľa skutočne došiel.
 * Hranice sú voľné, aby výpadok internetu, obnovenie stránky ani zamknutý vlak poctivého hráča o odmenu nepripravili.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_TRASA_KROK   = 9000; // ms medzi zápismi
const MYTN_TRASA_VYPADOK = 180; // sekúnd bez hlásenia, za ktoré sa cesta ešte uzná pri každej rýchlosti
const MYTN_TRASA_DLHY    = 1800; // dlhší výpadok internetu: cesta sa uzná, len keď ju vlak stihol najviac 120 km/h
const MYTN_TRASA_PODIEL = 0.6; // z priamej vzdialenosti štart – cieľ
const MYTN_TRASA_OD     = 1798375200000; // misie prijaté skôr sa nekontrolujú

/**
 * Text do stĺpca trasa. Nikdy nie wp_json_encode(): hosting má serialize_precision 100, číslo 0,051 zapíše na 55 znakov, záznam sa do stĺpca nezmestil,
 * databáza ho odmietla a poctivý hráč prišiel o odmenu („Server videl len 0 km“).
 */
function mytn_trasa_text( $T ) {
	$o = array();
	foreach ( $T as $v ) {
		$o[] = is_float( $v ) ? rtrim( rtrim( number_format( $v, 5, '.', '' ), '0' ), '.' ) : (string) (int) $v;
	}
	return '[' . implode( ',', $o ) . ']';
}

/** Stĺpec trasa: [ dĺžka, šírka, čas, uznané km, preskočené km, kontrol na koľaji, z toho mimo, čas poslednej kontroly, počet zápisov ]. */
function mytn_trasa_pridaj( $uid, $d, $now ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_misie';
	$m = $wpdb->get_row( $wpdb->prepare( "SELECT id, trasa FROM $t WHERE user_id = %d AND stav = 'ide' ORDER BY id DESC LIMIT 1", $uid ) ); // phpcs:ignore WordPress.DB
	if ( ! $m ) {
		return;
	}
	$T = json_decode( (string) $m->trasa, true );
	if ( ! is_array( $T ) || 9 !== count( $T ) ) {
		$T = array( $d['x'], $d['y'], $now, 0, 0, 0, 0, 0, 0 );
	} elseif ( $now - $T[2] < MYTN_TRASA_KROK ) {
		return;
	}
	$km  = mytn_vzd( $T[0], $T[1], $d['x'], $d['y'] );
	$s   = ( $now - $T[2] ) / 1000;
	$ply = $s <= MYTN_TRASA_VYPADOK && $km <= 0.5 + 0.0625 * $s; // najviac 225 km/h, pol kilometra na nepresnosť
	$ide = $ply || ( $s <= MYTN_TRASA_DLHY && $km <= $s / 30 );
	mytn_plan_sleduj( $uid, (int) $m->id, $T, $d, $ply, $T[3] + ( $ide ? $km : 0 ) );
	if ( $ide ) {
		$T[3] = round( $T[3] + $km, 3 );
	} else {
		$T[4] = round( min( 9999, $T[4] + $km ), 1 );
	}
	if ( $now - $T[7] > 55000 ) {
		$k = mytn_na_kolaji( $d['e'], $d['x'], $d['y'] );
		if ( null !== $k ) {
			++$T[5];
			$T[6] += $k ? 0 : 1;
		}
		$T[7] = $now;
	}
	$T[0] = $d['x'];
	$T[1] = $d['y'];
	$T[2] = $now;
	++$T[8];
	$wpdb->update( $t, array( 'trasa' => mytn_trasa_text( $T ) ), array( 'id' => (int) $m->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
}

/** Je bod do 250 m od koľaje, na ktorej podľa hlásenia stojí? null = most točne, ten sa neráta. */
function mytn_na_kolaji( $e, $x, $y ) {
	if ( $e >= 1000000 ) {
		return null;
	}
	static $ix = null;
	if ( null === $ix ) {
		$ix = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/siet/index.json' ), true )['c'] ?? array(); // phpcs:ignore WordPress.WP.AlternativeFunctions
	}
	foreach ( $ix as $c ) {
		if ( abs( $c[1] / 1e7 - $x ) * 73.2 > 9.5 || abs( $c[2] / 1e7 - $y ) * 111.2 > 9.5 || ! preg_match( '/^[a-z0-9_-]+$/', $c[0] ) ) {
			continue;
		}
		$q = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/siet/' . $c[0] . '.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$p = $q['e'][ $e - (int) ( $q['g'] ?? 0 ) ]['p'] ?? null;
		if ( ! $p ) {
			continue;
		}
		$a = 0;
		$b = 0;
		$r = null;
		for ( $i = 0, $n = count( $p ); $i + 1 < $n; $i += 2 ) {
			$a += $p[ $i ];
			$b += $p[ $i + 1 ];
			$z  = array( ( $a / 1e7 - $x ) * 73.2, ( $b / 1e7 - $y ) * 111.2 );
			if ( $r ) {
				$u = $z[0] - $r[0];
				$v = $z[1] - $r[1];
				$l = $u * $u + $v * $v;
				$k = $l > 0 ? max( 0, min( 1, -( $r[0] * $u + $r[1] * $v ) / $l ) ) : 0;
				if ( hypot( $r[0] + $k * $u, $r[1] + $k * $v ) <= 0.25 ) {
					return true;
				}
			}
			$r = $z;
		}
		return false;
	}
	return false; // taká koľaj v okolí nie je
}

/** Došiel vlak do cieľa misie po koľajach? null = v poriadku, inak chyba pre hráča. */
function mytn_trasa_over( $uid, $m, $now ) {
	if ( (int) $m->start < MYTN_TRASA_OD || ! property_exists( $m, 'trasa' ) ) { // bez stĺpca v databáze sa nekontroluje
		return null;
	}
	$st = mytn_stanice_siet();
	$z  = $st[ (int) $m->zac ] ?? null;
	$c  = $st[ (int) $m->ciel ] ?? null;
	$km = $z && $c ? mytn_vzd( $z[1] / 1e7, $z[2] / 1e7, $c[1] / 1e7, $c[2] / 1e7 ) : 0;
	if ( (int) $m->zac === (int) $m->ciel && defined( 'MYTN_OKRUHY' ) ) { // do areálu závodu a späť: priama vzdialenosť je nula, cesta sa aj tak musí prejsť
		$km = (float) $m->km;
	}
	if ( ! empty( $m->vypravca ) ) { // ponuku výpravcu mohol hráč prijať už na ceste
		$km -= 6;
	}
	if ( $km < ( $m->zac && (int) $m->zac === (int) $m->ciel ? 1 : 3 ) ) { // aj krátky okruh do areálu sa musí prejsť
		return null;
	}
	$T    = json_decode( (string) ( $m->trasa ?? '' ), true );
	$T    = is_array( $T ) && 9 === count( $T ) ? $T : array( 0, 0, 0, 0, 0, 0, 0, 0, 0 );
	$malo = $T[3] < $km * MYTN_TRASA_PODIEL;
	$mimo = $T[5] >= 4 && $T[6] > $T[5] / 2;
	if ( ! $malo && ! $mimo ) {
		return null;
	}
	$o = get_option( 'mytn_trasa_odm' );
	$o = is_array( $o ) ? $o : array();
	if ( ! in_array( (int) $m->id, array_column( $o, 'm' ), true ) ) {
		$o[] = array( 't' => (int) ( $now / 1000 ), 'u' => (int) $uid, 'm' => (int) $m->id, 'z' => (string) $z[0], 'c' => (string) $c[0], 'km' => round( $km, 1 ), 's' => $T[3], 'j' => $T[4], 'k' => $T[5], 'x' => $T[6] );
		update_option( 'mytn_trasa_odm', array_slice( $o, -50 ), false );
	}
	return new WP_Error( 'misia', $mimo ? 'Vlak podľa servera nešiel po koľajach, odmenu nemožno pripísať.' : 'Server videl len ' . number_format( $T[3], 1, ',', ' ' ) . ' km z tvojej cesty, odmenu nemožno pripísať.', array( 'status' => 409 ) );
}

/** Prehľad pre správcu na stránke História trate. */
function mytn_trasa_admin() {
	$o = get_option( 'mytn_trasa_odm' );
	if ( ! is_array( $o ) || ! $o ) {
		return;
	}
	echo '<h2 style="margin-top:28px">Odmietnuté odmeny</h2><p>Misie, pri ktorých server nevidel vlak prejsť celú cestu. Poctivému hráčovi sa to môže stať len pri dlhom výpadku internetu.</p><table class="widefat striped" style="max-width:1100px"><thead><tr><th>Kedy</th><th>Hráč</th><th>Misia</th><th>Priama vzdialenosť</th><th>Server videl</th><th>Preskočené</th><th>Mimo koľají</th></tr></thead><tbody>';
	foreach ( array_reverse( $o ) as $q ) {
		echo '<tr><td>' . esc_html( wp_date( 'j. n. H:i', $q['t'] ) ) . '</td><td>' . esc_html( mytn_meno( $q['u'] ) ) . '</td><td>' . esc_html( $q['z'] . ' › ' . $q['c'] ) . '</td><td>' . esc_html( number_format( $q['km'], 1, ',', ' ' ) ) . ' km</td><td>' . esc_html( number_format( $q['s'], 1, ',', ' ' ) ) . ' km</td><td>' . esc_html( number_format( $q['j'], 1, ',', ' ' ) ) . ' km</td><td>' . (int) $q['x'] . ' z ' . (int) $q['k'] . '</td></tr>';
	}
	echo '</tbody></table>';
}

// ---------------------------------------------------------------- plán trasy vlastného vlaku
// Hráč si naplánuje cestu cez zastávky a zvoleným smerom. Dĺžku ráta server z mapy tratí, číslo od hry sa nepoužije. Cestu si drží v údaji hráča mytn_plan a počas jazdy
// odškrtáva stanice, okolo ktorých vlak naozaj prešiel. Okľuka sa zaplatí, len keď prešiel všetky zastávky a dosť ostatných staníc plánu, inak platí najkratšia cesta.

const MYTN_PLAN_ZASTAVOK = 8;
const MYTN_PLAN_PODIEL   = 0.6; // koľko staníc plánu musí server vidieť, zvyšok znesie výpadok internetu

/** Najkratšia cesta z uzla $od (stanica * 2 + smer) do stanice $c bez zmeny smeru: array( array( uzol, metre ), … ) alebo null. Rovnako ako cestaStanic() v src/cestovny.js. */
function mytn_plan_usek( $od, $c ) {
	static $g = null;
	if ( null === $g ) {
		$j = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/mapa-sr.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$g = is_array( $j ) && isset( $j['g'] ) ? $j['g'] : array();
	}
	$d = array( $od => 0 );
	$p = array();
	$h = new SplPriorityQueue();
	$h->setExtractFlags( SplPriorityQueue::EXTR_BOTH );
	$h->insert( $od, 0 );
	while ( ! $h->isEmpty() ) {
		$q = $h->extract();
		$k = $q['data'];
		if ( -$q['priority'] > $d[ $k ] ) {
			continue;
		}
		if ( $k >> 1 === $c && $k !== $od ) {
			$o = array();
			for ( ; null !== $k; $k = $p[ $k ] ?? null ) {
				$o[] = array( $k, $d[ $k ] );
			}
			return array_reverse( $o );
		}
		foreach ( $g[ $k >> 1 ][ $k & 1 ] ?? array() as $s ) {
			$v = $d[ $k ] + $s[1];
			if ( ! isset( $d[ $s[0] ] ) || $v < $d[ $s[0] ] ) {
				$d[ $s[0] ] = $v;
				$p[ $s[0] ] = $k;
				$h->insert( $s[0], -$v );
			}
		}
	}
	return null;
}

/** Zastávky z požiadavky hry ako čísla staníc, alebo null, keď nedávajú zmysel. */
function mytn_plan_cez( $cez, $z, $c ) {
	$st = mytn_stanice_siet();
	if ( ! is_array( $cez ) || count( $cez ) > MYTN_PLAN_ZASTAVOK ) {
		return null;
	}
	$o = array();
	foreach ( $cez as $k ) {
		if ( ! is_int( $k ) || ! isset( $st[ $k ] ) || $k === $z || $k === $c || in_array( $k, $o, true ) ) {
			return null;
		}
		$o[] = $k;
	}
	return $o;
}

/**
 * Cesta zo stanice $z cez $cez do $c smerom $smer (1, 0 alebo null = kratší): array( 'm' => metre, 'plat' => platené metre, 'b' => kontrolné stanice array( stanica, metre, 1 = zastávka ) ) alebo null.
 * Ten istý úsek medzi dvomi stanicami sa platí raz, aj keď po ňom vlak ide viackrát alebo opačným smerom.
 */
function mytn_plan_trasa( $z, $cez, $c, $smer ) {
	$naj = null;
	foreach ( null === $smer ? array( 1, 0 ) : array( $smer ) as $s ) {
		$u = array( array( 2 * $z + $s, 0, 0 ) );
		foreach ( array_merge( $cez, array( $c ) ) as $k ) {
			$e = end( $u );
			$p = mytn_plan_usek( $e[0], $k );
			if ( ! $p ) {
				$u = null;
				break;
			}
			foreach ( array_slice( $p, 1 ) as $q ) {
				$u[] = array( $q[0], $e[1] + $q[1], $q[0] >> 1 === $k ? 1 : 0 );
			}
		}
		if ( $u && ( ! $naj || end( $u )[1] < end( $naj )[1] ) ) {
			$naj = $u;
		}
	}
	if ( ! $naj ) {
		return null;
	}
	$plat = 0;
	$uz   = array();
	$b    = array();
	$n    = count( $naj );
	$pos  = 0; // kde bola posledná kontrolná stanica
	for ( $i = 1; $i < $n; $i++ ) {
		$x = array( $naj[ $i - 1 ][0] >> 1, $naj[ $i ][0] >> 1 );
		sort( $x );
		$x = implode( '-', $x );
		if ( ! isset( $uz[ $x ] ) ) {
			$uz[ $x ] = 1;
			$plat    += $naj[ $i ][1] - $naj[ $i - 1 ][1];
		}
		if ( $i < $n - 1 && ( $naj[ $i ][2] || $naj[ $i ][1] - $pos >= 4000 ) ) {
			$b[] = array( $naj[ $i ][0] >> 1, $naj[ $i ][1], $naj[ $i ][2] );
			$pos = $naj[ $i ][1];
		}
	}
	return array( 'm' => $naj[ $n - 1 ][1], 'plat' => $plat, 'b' => $b );
}

/** Vzdušná vzdialenosť bodu ( $x, $y ) od úsečky v km. */
function mytn_plan_vzd( $x, $y, $x1, $y1, $x2, $y2 ) {
	$a = array( ( $x1 - $x ) * 73.2, ( $y1 - $y ) * 111.2 );
	$b = array( ( $x2 - $x1 ) * 73.2, ( $y2 - $y1 ) * 111.2 );
	$l = $b[0] * $b[0] + $b[1] * $b[1];
	$k = $l > 0 ? max( 0, min( 1, -( $a[0] * $b[0] + $a[1] * $b[1] ) / $l ) ) : 0;
	return hypot( $a[0] + $k * $b[0], $a[1] + $k * $b[1] );
}

/** Odškrtne stanice plánu, okolo ktorých vlak od posledného zápisu prešiel; $T = stĺpec trasa pred zápisom novej polohy, $ide = cesta sa uznala. */
function mytn_plan_sleduj( $uid, $id, $T, $d, $ide, $km ) {
	$P = get_user_meta( $uid, 'mytn_plan', true );
	if ( ! is_array( $P ) || (int) ( $P['id'] ?? 0 ) !== $id ) {
		return;
	}
	$st = mytn_stanice_siet();
	$a  = $ide ? array( $T[0], $T[1] ) : array( $d['x'], $d['y'] ); // po preskočení sa ráta len to, kde vlak je
	$r  = 1.2 + min( 1.8, 0.2 * mytn_vzd( $a[0], $a[1], $d['x'], $d['y'] ) );
	$zm = false;
	for ( $i = $P['i']; $i < count( $P['b'] ); $i++ ) {
		$q = $P['b'][ $i ];
		if ( $km < $q[1] / 1000 * 0.45 ) { // taký kus vlak ešte neprešiel, ďalšie stanice sú v pláne neskôr
			break;
		}
		$s = $st[ $q[0] ] ?? null;
		if ( $s && mytn_plan_vzd( $s[1] / 1e7, $s[2] / 1e7, $a[0], $a[1], $d['x'], $d['y'] ) <= $r ) {
			$P['b'][ $i ][3] = 1;
			$P['i']          = $i + 1;
			$zm              = true;
		}
	}
	foreach ( abs( $d['v'] ) < 3 ? $P['b'] : array() as $i => $q ) { // zastávka platí, keď v nej vlak spomalil alebo stál
		if ( $q[2] && ! empty( $q[3] ) && empty( $q[4] ) && isset( $st[ $q[0] ] ) && mytn_vzd( $st[ $q[0] ][1] / 1e7, $st[ $q[0] ][2] / 1e7, $d['x'], $d['y'] ) <= 1.5 ) {
			$P['b'][ $i ][4] = 1;
			$zm              = true;
		}
	}
	if ( $zm ) {
		update_user_meta( $uid, 'mytn_plan', $P );
	}
}

/** Koniec misie s plánom: null = misia plán nemá, inak array( 'ok' => prešiel celú cestu, 'chyba' => stanica, cez ktorú nešiel, alebo '', 'nestal' => v koľkých zastávkach nezastavil, 'P' => plán ). */
function mytn_plan_over( $uid, $id ) {
	$P = get_user_meta( $uid, 'mytn_plan', true );
	if ( ! is_array( $P ) || (int) ( $P['id'] ?? 0 ) !== (int) $id ) {
		return null;
	}
	$st = mytn_stanice_siet();
	$o  = array( 'ok' => true, 'chyba' => '', 'nestal' => 0, 'P' => $P );
	$n  = 0;
	foreach ( $P['b'] as $q ) {
		$n += empty( $q[3] ) ? 0 : 1;
		if ( $q[2] && empty( $q[3] ) && '' === $o['chyba'] ) {
			$o['chyba'] = (string) ( $st[ $q[0] ][0] ?? '' );
		}
		$o['nestal'] += $q[2] && ! empty( $q[3] ) && empty( $q[4] ) ? 1 : 0;
	}
	$o['ok'] = '' === $o['chyba'] && $n >= count( $P['b'] ) * MYTN_PLAN_PODIEL;
	return $o;
}
