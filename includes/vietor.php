<?php
/**
 * My Trains: skutočný vietor po výškach pre lietanie. Zdroj: SHMÚ, model ALADIN 4,5 km (CC BY 4.0), https://opendata.shmu.sk, bez registrácie.
 * Raz za hodinu sa stiahnu dva malé súbory (predpoveď na túto a ďalšiu hodinu, spolu asi 320 kB) pre celé Slovensko a všetci hráči dostanú tú istú odpoveď.
 * Odpoveď: pravidelná mriežka v stupňoch, riadky od juhu. V horách sú dolné hladiny modelu pod zemou a nesú prízemný vietor, preto sa doplnia z okolia.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VIETOR_MR = array( 16.8, 47.6, 0.15, 0.1, 41, 22 ); // začiatok lon, lat, krok lon, lat, počet stĺpcov, riadkov; rovnako v tools/vietor/teren.py

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/vietor', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => 'mytn_vietor',
	) );
} );

function mytn_vietor() {
	$h = (int) floor( time() / HOUR_IN_SECONDS ) * HOUR_IN_SECONDS;
	$c = array();
	foreach ( array( $h, $h + HOUR_IN_SECONDS ) as $t ) {
		$d = mytn_vietor_hodina( $t );
		if ( $d ) {
			$c[] = $d;
		}
	}
	if ( ! $c ) {
		return new WP_Error( 'vietor', 'Vietor teraz nie je dostupný.', array( 'status' => 503 ) );
	}
	$zem = json_decode( (string) file_get_contents( dirname( __DIR__ ) . '/data/vietor-zem.json' ), true );
	$o   = new WP_REST_Response( array( 'mriezka' => MYTN_VIETOR_MR, 'zem' => array_merge( ...$zem ), 'zdroj' => 'SHMÚ, ALADIN, CC BY 4.0', 'hodiny' => $c ) );
	$o->header( 'Cache-Control', 'public, max-age=900' );
	return $o;
}

/** spracovaná predpoveď na celú hodinu $t (unixový čas), z najnovšieho behu modelu, ktorý ju má */
function mytn_vietor_hodina( $t ) {
	$k = 'mytn_vie_' . $t;
	$d = get_transient( $k );
	if ( false !== $d ) {
		return is_array( $d ) ? $d : null;
	}
	if ( get_transient( $k . '_z' ) ) {
		return null; // už to sťahuje iná požiadavka
	}
	set_transient( $k . '_z', 1, 60 );
	$d  = null;
	$b0 = (int) floor( ( time() - 3 * HOUR_IN_SECONDS ) / ( 6 * HOUR_IN_SECONDS ) ) * 6 * HOUR_IN_SECONDS; // beh býva zverejnený po 3 až 4,5 hodinách
	for ( $i = 0; $i < 3 && ! $d; $i++ ) {
		$b   = $b0 - $i * 6 * HOUR_IN_SECONDS;
		$den = gmdate( 'Ymd', $b );
		$hod = gmdate( 'Hi', $b );
		$r   = wp_remote_get( sprintf( 'https://opendata.shmu.sk/meteorology/weather/nwp/aladin/sk/4.5km/%s/%s/al-grib_sk_%03d-%s-%s-nwp-.grb', $den, $hod, ( $t - $b ) / HOUR_IN_SECONDS, $den, $hod ), array( 'timeout' => 8 ) );
		if ( ! is_wp_error( $r ) && 200 === (int) wp_remote_retrieve_response_code( $r ) ) {
			$d = mytn_vietor_mriezka( mytn_grib( wp_remote_retrieve_body( $r ) ) );
		}
	}
	if ( $d ) {
		$d['cas'] = $t;
	}
	set_transient( $k, $d ? $d : 'chyba', $d ? 3 * HOUR_IN_SECONDS : 5 * MINUTE_IN_SECONDS );
	delete_transient( $k . '_z' );
	return $d;
}

/** GRIB2 s jednoduchým balením: 'kategória.číslo.druh hladiny.hladina' => hodnoty (null = chýba) a 's' = sieť */
function mytn_grib( $b ) {
	$o   = array();
	$n   = strlen( $b );
	$p   = 0;
	$u4  = function ( $x ) use ( $b ) { return unpack( 'N', $b, $x )[1]; };
	$zn2 = function ( $x ) use ( $b ) { $v = unpack( 'n', $b, $x )[1]; return $v & 0x8000 ? -( $v & 0x7fff ) : $v; };
	while ( false !== ( $p = strpos( $b, 'GRIB', $p ) ) && $p + 16 < $n ) {
		$dis = ord( $b[ $p + 6 ] );
		$kon = $p + unpack( 'J', $b, $p + 8 )[1];
		if ( 2 !== ord( $b[ $p + 7 ] ) || $kon > $n || $kon < $p + 20 ) { // aj poškodená dĺžka, napríklad 0
			return array();
		}
		$q = $p + 16;
		$k = '';
		$m = null;
		while ( $q + 5 < $kon && '7777' !== substr( $b, $q, 4 ) ) {
			$l = $u4( $q );
			if ( $l < 5 || $l > $kon - $q || ( 7 === ord( $b[ $q + 4 ] ) && ( ! isset( $o['s'], $B ) || $B < 1 || $B > 24 ) ) ) {
				return array();
			}
			switch ( ord( $b[ $q + 4 ] ) ) {
				case 3:
					if ( 33 !== unpack( 'n', $b, $q + 12 )[1] && 30 !== unpack( 'n', $b, $q + 12 )[1] ) {
						return array();
					}
					$o['s'] = array( 'nx' => $u4( $q + 30 ), 'ny' => $u4( $q + 34 ), 'la' => $u4( $q + 38 ) / 1e6, 'lo' => $u4( $q + 42 ) / 1e6, 'la0' => $u4( $q + 47 ) / 1e6, 'lo0' => $u4( $q + 51 ) / 1e6, 'd' => $u4( $q + 55 ) / 1e3 );
					break;
				case 4:
					$f = ord( $b[ $q + 23 ] );
					$k = $dis . '.' . ord( $b[ $q + 9 ] ) . '.' . ord( $b[ $q + 10 ] ) . '.' . ord( $b[ $q + 22 ] ) . '.' . (int) round( $u4( $q + 24 ) / pow( 10, $f & 128 ? -( $f & 127 ) : $f ) );
					break;
				case 5:
					if ( 0 !== unpack( 'n', $b, $q + 9 )[1] ) {
						return array();
					}
					$R = unpack( 'G', $b, $q + 11 )[1];
					$E = pow( 2, $zn2( $q + 15 ) );
					$D = pow( 10, -$zn2( $q + 17 ) );
					$B = ord( $b[ $q + 19 ] );
					break;
				case 6:
					$i = ord( $b[ $q + 5 ] );
					$m = 0 === $i ? substr( $b, $q + 6, $l - 6 ) : ( 254 === $i ? $m : null );
					break;
				case 7:
					$N = $o['s']['nx'] * $o['s']['ny'];
					if ( $N < 1 || $N > 100000 || ( null !== $m && strlen( $m ) * 8 < $N ) ) {
						return array();
					}
					$V = array();
					$c = $q + 5;
					$z = 0;
					$zb = 0;
					$mask = ( 1 << $B ) - 1;
					for ( $i = 0; $i < $N; $i++ ) {
						if ( null !== $m && ! ( ord( $m[ $i >> 3 ] ) & ( 128 >> ( $i & 7 ) ) ) ) {
							$V[] = null;
							continue;
						}
						while ( $zb < $B ) {
							if ( $c >= $q + $l ) {
								return array();
							}
							$z   = ( ( $z & 0xffff ) << 8 ) | ord( $b[ $c++ ] );
							$zb += 8;
						}
						$zb -= $B;
						$V[] = ( $R + ( ( $z >> $zb ) & $mask ) * $E ) * $D;
					}
					$o[ $k ] = $V;
			}
			$q += $l;
		}
		$p = $kon;
	}
	return $o;
}

/** z Lambertovej siete modelu na mriežku v stupňoch, vietor otočí na skutočný sever, hodnoty × 10 ako celé čísla */
function mytn_vietor_mriezka( $g ) {
	$cesta = array( 'z' => '0.3.4.100.', 'u' => '0.2.2.100.', 'v' => '0.2.3.100.' );
	$K     = array( 'u0' => '0.2.2.103.10', 'v0' => '0.2.3.103.10', 'cape' => '0.7.6.' );
	foreach ( array_keys( $g ) as $k ) {
		if ( 0 === strpos( $k, '0.7.6.' ) ) {
			$K['cape'] = $k;
		}
	}
	foreach ( array( 1 => 92500, 2 => 85000, 3 => 70000 ) as $i => $tl ) {
		foreach ( $cesta as $v => $c ) {
			$K[ $v . $i ] = $c . $tl;
		}
	}
	foreach ( $K as $k ) {
		if ( empty( $g[ $k ] ) || count( $g[ $k ] ) !== $g['s']['nx'] * $g['s']['ny'] ) { // v poškodenom súbore môže mať časť polí inú sieť
			return null;
		}
	}
	if ( $g['s']['d'] < 100 || $g['s']['la0'] <= 0 || $g['s']['la0'] >= 90 || abs( $g['s']['la'] ) >= 90 ) {
		return null;
	}
	list( $x0, $y0, $dx, $dy, $W, $H ) = MYTN_VIETOR_MR;
	$zem = json_decode( (string) file_get_contents( dirname( __DIR__ ) . '/data/vietor-zem.json' ), true );
	$s   = $g['s'];
	$n   = sin( deg2rad( $s['la0'] ) );
	$ro0 = 6371229 * cos( deg2rad( $s['la0'] ) ) / $n;
	$bod = function ( $lo, $la ) use ( $s, $n, $ro0 ) {
		$ro = $ro0 * pow( tan( M_PI / 4 + deg2rad( $s['la0'] ) / 2 ) / tan( M_PI / 4 + deg2rad( $la ) / 2 ), $n );
		$t  = $n * deg2rad( $lo - $s['lo0'] );
		return array( $ro * sin( $t ), -$ro * cos( $t ), $t );
	};
	$a = $bod( $s['lo'], $s['la'] );
	$o = array_fill_keys( array_keys( $K ), array() );
	for ( $j = 0; $j < $H; $j++ ) {
		for ( $i = 0; $i < $W; $i++ ) {
			$q  = $bod( $x0 + $i * $dx, $y0 + $j * $dy );
			$X  = ( $q[0] - $a[0] ) / $s['d'];
			$Y  = ( $q[1] - $a[1] ) / $s['d'];
			$xi = (int) floor( $X );
			$yi = (int) floor( $Y );
			$h  = array();
			foreach ( $K as $m => $k ) {
				$S = 0;
				$P = 0;
				foreach ( array( array( 0, 0 ), array( 1, 0 ), array( 0, 1 ), array( 1, 1 ) ) as $r ) {
					$xx = $xi + $r[0];
					$yy = $yi + $r[1];
					if ( $xx < 0 || $yy < 0 || $xx >= $s['nx'] || $yy >= $s['ny'] ) {
						continue;
					}
					$v = $g[ $k ][ $yy * $s['nx'] + $xx ];
					if ( null !== $v ) {
						$w  = abs( 1 - $r[0] - ( $X - $xi ) ) * abs( 1 - $r[1] - ( $Y - $yi ) ) + 1e-6;
						$S += $v * $w;
						$P += $w;
					}
				}
				$h[ $m ] = $P > 0.2 ? $S / $P : null;
			}
			for ( $l = 0; $l < 4; $l++ ) {
				if ( null === $h[ 'u' . $l ] ) {
					continue;
				}
				$u              = $h[ 'u' . $l ];
				$v              = $h[ 'v' . $l ];
				$h[ 'u' . $l ]  = $u * cos( $q[2] ) + $v * sin( $q[2] );
				$h[ 'v' . $l ]  = $v * cos( $q[2] ) - $u * sin( $q[2] );
				if ( $l ) {
					$h[ 'z' . $l ] /= 9.80665;
					if ( $h[ 'z' . $l ] < ( $zem[ $j ][ $i ] ?? 0 ) + 150 ) {
						$h[ 'u' . $l ] = $h[ 'v' . $l ] = null; // hladina je pod zemou
					}
				}
			}
			foreach ( $h as $m => $v ) {
				$o[ $m ][] = $v;
			}
		}
	}
	foreach ( $o as $m => $V ) {
		$V = mytn_vietor_dopln( $V, $W, $H );
		if ( ! $V ) {
			return null;
		}
		$r       = in_array( $m[0], array( 'u', 'v' ), true ) ? 10 : 1;
		$o[ $m ] = array_map( function ( $v ) use ( $r ) { return (int) round( $v * $r ); }, $V );
	}
	return $o;
}

/** prázdne miesta doplní priemerom susedov, postupne od okraja známych hodnôt */
function mytn_vietor_dopln( $V, $W, $H ) {
	for ( $kolo = 0; $kolo < $W + $H && in_array( null, $V, true ); $kolo++ ) {
		$N = $V;
		foreach ( $V as $i => $v ) {
			if ( null !== $v ) {
				continue;
			}
			$S = array();
			for ( $b = -1; $b <= 1; $b++ ) {
				for ( $a = -1; $a <= 1; $a++ ) {
					$x = $i % $W + $a;
					$y = intdiv( $i, $W ) + $b;
					if ( $x >= 0 && $y >= 0 && $x < $W && $y < $H && null !== $V[ $y * $W + $x ] ) {
						$S[] = $V[ $y * $W + $x ];
					}
				}
			}
			if ( $S ) {
				$N[ $i ] = array_sum( $S ) / count( $S );
			}
		}
		$V = $N;
	}
	return in_array( null, $V, true ) ? null : $V;
}
