<?php
/**
 * My Trains: cvičný pult v kurze výpravcu. Vymyslená stanica s piatimi koľajami na jednokoľajnej trati, úlohy sa skladajú náhodne a posudzuje ich server.
 * Úloha: t = zadanie, vl = vlak (c číslo, d druh o/r/n, dl dĺžka v m, sm smer L doprava / S doľava, kde = koľaj alebo '' na trati, stoji = zastaví), ob = koľaj => vlak na nej,
 * vyl = vylúčené koľaje, cesta = postavená cesta iného vlaku array( odkiaľ, kam, vlak ) alebo null, trat = strana A (vľavo) a B (vpravo) => vlak na trati alebo ''.
 * Odpoveď: array( odkiaľ, kam ) alebo array( 'cakaj' ). Vchodové návestidlá sú L (vľavo) a S (vpravo), odchodové L1 až L5 a S1 až S5.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PULT_ULOH   = 8;
const MYTN_PULT_KOLAJE = array( 1 => array( 620, 1 ), 2 => array( 620, 1 ), 3 => array( 350, 1 ), 4 => array( 700, 0 ), 5 => array( 300, 0 ) ); // koľaj => užitočná dĺžka v m, nástupište; koľaj 1 vedie priamo
const MYTN_PULT_STRANY = array( 'A' => 'Horná', 'B' => 'Dolná' );

/** Strana stanice, ktorú cesta od návestidla $n používa: vchod svoju, odchod opačnú. */
function mytn_pult_zhlavie( $n ) {
	return ( 'L' === $n[0] ) === ( 1 === strlen( $n ) ) ? 'A' : 'B';
}

/** Prečo vlak na koľaj $k nemôže: array( dôvod, nebezpečné ), '' = môže. */
function mytn_pult_kolaj( $z, $k ) {
	$v = $z['vl'];
	if ( isset( $z['ob'][ $k ] ) ) {
		return array( "Koľaj $k je obsadená, stojí na nej {$z['ob'][ $k ]}.", true );
	}
	if ( in_array( $k, $z['vyl'], true ) ) {
		return array( "Koľaj $k je vylúčená, pracujú na nej ľudia.", true );
	}
	if ( $z['cesta'] && (string) $k === $z['cesta'][1] ) {
		return array( "Na koľaj $k už vedie cesta pre {$z['cesta'][2]}.", true );
	}
	if ( $v['dl'] > MYTN_PULT_KOLAJE[ $k ][0] ) {
		return array( "Vlak má {$v['dl']} m a koľaj $k len " . MYTN_PULT_KOLAJE[ $k ][0] . ' m. Jeho koniec by ostal vo výhybkách.', true );
	}
	if ( 'n' !== $v['d'] && $v['stoji'] && ! MYTN_PULT_KOLAJE[ $k ][1] ) {
		return array( "Pri koľaji $k nie je nástupište a vlak berie cestujúcich.", false );
	}
	if ( ! $v['stoji'] && 1 !== $k && '' === mytn_pult_kolaj( $z, 1 )[0] ) {
		return array( "Vlak nezastavuje a priama koľaj 1 je voľná. Na koľaj $k by musel zbytočne spomaliť do odbočky.", false );
	}
	return array( '', false );
}

/** Všetky dobré odpovede a dôvod, prečo treba čakať, keď žiadna nie je. */
function mytn_pult_dobre( $z ) {
	$v  = $z['vl'];
	$od = $v['sm'] . $v['kde'];
	$zh = mytn_pult_zhlavie( $od );
	if ( $z['cesta'] && mytn_pult_zhlavie( $z['cesta'][0] ) === $zh ) {
		return array( array(), "Cez toto zhlavie už vedie cesta pre {$z['cesta'][2]}. Počkaj, kým prejde." );
	}
	if ( $v['kde'] ) {
		return $z['trat'][ $zh ] ? array( array(), 'Trať do stanice ' . MYTN_PULT_STRANY[ $zh ] . " je obsadená, je na nej {$z['trat'][ $zh ]}. Počkaj, kým uvoľní celú trať." ) : array( array( array( $od, $zh ) ), '' );
	}
	$d = array();
	foreach ( array_keys( MYTN_PULT_KOLAJE ) as $k ) {
		if ( '' === mytn_pult_kolaj( $z, $k )[0] ) {
			$d[] = array( $od, (string) $k );
		}
	}
	return array( $d, $d ? '' : 'V stanici pre tento vlak nie je vhodná voľná koľaj. Nech počká pred vchodovým návestidlom.' );
}

/** Posúdi odpoveď: ok, ne = ohrozenie bezpečnosti, t = vysvetlenie. */
function mytn_pult_over( $z, $a ) {
	$a             = is_array( $a ) ? array_map( 'strval', array_filter( array_values( $a ), 'is_scalar' ) ) : array();
	$v             = $z['vl'];
	$od            = $v['sm'] . $v['kde'];
	list( $d, $c ) = mytn_pult_dobre( $z );
	$dobre         = $d ? 'Správne: od návestidla ' . $d[0][0] . ' ' . ( $v['kde'] ? 'na trať do stanice ' . MYTN_PULT_STRANY[ $d[0][1] ] : 'na koľaj ' . implode( ' alebo ', array_column( $d, 1 ) ) ) . '.' : 'Správne bolo počkať.';
	$r             = function ( $ok, $t, $ne = false ) {
		return array( 'ok' => $ok, 'ne' => $ne, 't' => $t );
	};
	if ( ! $a ) {
		return $r( false, "Bez odpovede. $dobre" );
	}
	if ( 'cakaj' === $a[0] ) {
		return $d ? $r( false, "Čakať netreba, vlak by zbytočne meškal. $dobre" ) : $r( true, $c );
	}
	if ( in_array( array( $a[0], $a[1] ?? '' ), $d, true ) ) {
		return $r( true, $v['kde'] ? 'Trať je voľná a cestu nič nekrižuje.' : "Koľaj {$a[1]} je voľná, vlak sa na ňu zmestí a cestu nič nekrižuje." );
	}
	if ( $a[0] !== $od ) {
		return $r( false, ( $v['kde'] ? "Vlak odchádza okolo návestidla $od" : "Vlak prichádza k návestidlu $od" ) . ", nie {$a[0]}. $dobre" );
	}
	if ( ! $d && $c && ( $v['kde'] || $z['cesta'] && mytn_pult_zhlavie( $z['cesta'][0] ) === mytn_pult_zhlavie( $od ) ) ) {
		return $r( false, $c, true );
	}
	$k = (int) ( $a[1] ?? 0 );
	if ( $v['kde'] || ! isset( MYTN_PULT_KOLAJE[ $k ] ) ) {
		return $r( false, ( $v['kde'] ? 'Odchodová cesta vedie na trať.' : 'Vchodová cesta sa končí na koľaji v stanici.' ) . " $dobre" );
	}
	list( $t, $ne ) = mytn_pult_kolaj( $z, $k );
	return $r( false, "$t $dobre", $ne );
}

/** Náhodná úloha druhu vchod, prechod, odchod; $cakaj = správne je počkať. */
function mytn_pult_uloha( $druh, $cakaj ) {
	$C = function ( $d ) {
		return 'o' === $d ? 'Os ' . random_int( 3100, 8990 ) : ( 'r' === $d ? 'R ' . random_int( 601, 899 ) : 'Pn ' . random_int( 44001, 69990 ) );
	};
	$D = array( 'o', 'r', 'n' );
	do {
		$d  = 'prechod' === $druh ? $D[ random_int( 1, 2 ) ] : $D[ random_int( 0, 2 ) ];
		$sm = random_int( 0, 1 ) ? 'L' : 'S';
		$K  = array_keys( MYTN_PULT_KOLAJE );
		shuffle( $K );
		$z  = array( 't' => '', 'vl' => array( 'c' => $C( $d ), 'd' => $d, 'dl' => 'o' === $d ? 10 * random_int( 6, 14 ) : 10 * ( 'r' === $d ? random_int( 18, 30 ) : random_int( 38, 61 ) ), 'sm' => $sm, 'kde' => '', 'stoji' => 'prechod' !== $druh ), 'ob' => array(), 'vyl' => array(), 'cesta' => null, 'trat' => array( 'A' => '', 'B' => '' ) );
		$po = random_int( 1, 3 );
		for ( $i = 0; $i < $po; $i++ ) {
			$z['ob'][ $K[ $i ] ] = $C( MYTN_PULT_KOLAJE[ $K[ $i ] ][1] ? $D[ random_int( 0, 1 ) ] : 'n' );
		}
		if ( random_int( 0, 1 ) ) {
			$z['vyl'][] = $K[ $po ];
		}
		if ( 'odchod' === $druh ) {
			$z['vl']['kde'] = (string) $K[0];
			$z['ob'][ $K[0] ] = $z['vl']['c'];
			if ( $z['vl']['dl'] > MYTN_PULT_KOLAJE[ $K[0] ][0] || ( 'n' !== $d && ! MYTN_PULT_KOLAJE[ $K[0] ][1] ) ) {
				continue;
			}
		}
		if ( random_int( 0, 2 ) ) { // iný vlak má postavenú cestu
			$s = random_int( 0, 1 ) ? 'L' : 'S';
			$z['cesta'] = $po > 1 && random_int( 0, 1 ) ? array( $s . $K[1], 'L' === $s ? 'B' : 'A', $z['ob'][ $K[1] ] ) : array( $s, (string) $K[4], $C( MYTN_PULT_KOLAJE[ $K[4] ][1] ? 'o' : 'n' ) );
			if ( ! isset( $z['ob'][ $K[4] ] ) && 1 === strlen( $z['cesta'][0] ) ) {
				$z['trat'][ 'L' === $s ? 'A' : 'B' ] = $z['cesta'][2];
			}
		}
		if ( random_int( 0, 1 ) ) { // na niektorej trati je vlak, ktorý odišiel alebo prichádza
			$x = random_int( 0, 1 ) ? 'A' : 'B';
			if ( ! $z['trat'][ $x ] ) {
				$z['trat'][ $x ] = $C( $D[ random_int( 0, 2 ) ] );
			}
		}
		if ( 'odchod' !== $druh ) { // prichádzajúci vlak je sám na svojej trati
			$x = 'L' === $sm ? 'A' : 'B';
			if ( $z['trat'][ $x ] ) {
				continue;
			}
			$z['trat'][ $x ] = $z['vl']['c'];
		}
		if ( $z['cesta'] && 2 === strlen( $z['cesta'][0] ) && $z['trat'][ $z['cesta'][1] ] ) {
			continue; // cesta na obsadenú trať by bola chyba
		}
		if ( $cakaj === ! mytn_pult_dobre( $z )[0] ) {
			break;
		}
	} while ( true );
	$v  = $z['vl'];
	$me = array( 'o' => 'osobný vlak', 'r' => 'rýchlik', 'n' => 'nákladný vlak' )[ $d ] . " {$v['c']}, dlhý {$v['dl']} m";
	$z['t'] = 'odchod' === $druh ? "Na koľaji {$v['kde']} je pripravený na odchod do stanice " . MYTN_PULT_STRANY[ 'L' === $sm ? 'B' : 'A' ] . " $me." : 'Zo stanice ' . MYTN_PULT_STRANY[ 'L' === $sm ? 'A' : 'B' ] . " prichádza $me. " . ( 'prechod' === $druh ? 'V stanici nemá zastaviť.' : ( 'n' === $d ? 'V stanici počká na predídenie.' : 'V stanici berie cestujúcich.' ) );
	return $z;
}

/** Úlohy cvičenia aj skúšky: array( pre hru, kľúč ). */
function mytn_pult_ulohy() {
	$P = array( array( 'vchod', false ), array( 'vchod', false ), array( 'prechod', false ), array( 'odchod', false ), array( 'odchod', false ), array( 'odchod', true ), array( random_int( 0, 1 ) ? 'vchod' : 'prechod', true ), array( random_int( 0, 1 ) ? 'vchod' : 'prechod', false ) );
	shuffle( $P );
	$o = array();
	$q = array();
	foreach ( $P as $p ) {
		$z   = mytn_pult_uloha( $p[0], $p[1] );
		$q[] = array( 'pult', $z, 2, null );
		$o[] = array( 'q' => $z['t'], 'nav' => '', 'zorad' => false, 'm' => array(), 'pult' => array( 'ob' => (object) $z['ob'] ) + $z + array( 'kol' => MYTN_PULT_KOLAJE, 'str' => MYTN_PULT_STRANY ) );
	}
	return array( $o, $q );
}
