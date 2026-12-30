<?php
/**
 * My Trains: výcvik rušňovodiča. Poradie je podľa vyhlášky 245/2010 Z. z.: učivo po okruhoch s testom po každom, prax, písomná, ústna a praktická skúška.
 * Učivo a otázky sú v data/vycvik/*.txt (popis zápisu je v odovzdanie/vycvik.md), stav hráča v user meta mytn_vycvik:
 * c = kapitola => koľko častí prečítal, r = kedy začal čítať poslednú časť, t = kapitola => array( najlepší výsledok v %, pokusy ), q = rozbehnutý test,
 * n = neúspechy na záverečnej skúške, pis a ust = čas úspešnej časti, j = od kedy beží skúšobná jazda, jp = zápis o poslednej jazde, ok = kedy získal preukaz.
 * Zámok misií pre hráčov bez výcviku je v nastavení mytn_vycvik_nast a predvolene je VYPNUTÝ. Kto výcvik dokončí, má všetky oprávnenia vždy.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VY_PRAH    = 0.8; // podiel správnych odpovedí; vyhláška percentá neuvádza, je to náš odhad
const MYTN_VY_TEST    = 7; // otázok v teste po kapitole
const MYTN_VY_PISOM   = 30; // otázok v záverečnom teste
const MYTN_VY_CAS     = 1800000; // ms na záverečný test
const MYTN_VY_USTNA   = array( 3, 2 ); // situácií na ústnej skúške a koľko musí byť bez chyby
const MYTN_VY_POKUSY  = 3; // prvý pokus a dva opravné, potom sa opakujú testy po kapitolách
const MYTN_VY_PRAX    = array( 3, 60, 60 ); // splnených misií, bodov v každej a km spolu, kým smie na skúšobnú jazdu
const MYTN_VY_JAZDA   = array( 10, 75 ); // skúšobná jazda: najmenej km a bodov
const MYTN_VY_SLOVO   = 130; // ms na slovo, rýchlejšie sa časť nedá označiť za prečítanú

function mytn_vycvik_teraz() {
	return (int) round( microtime( true ) * 1000 );
}

/** Učivo: kapitola => array( n, h, b, z, c => array( array( nadpis, riadky ) ), o => array( array( otázka, obrázok, správna, ostatné ) ), u => array( array( zadanie, kroky ) ) ). */
function mytn_vycvik_ucivo() {
	static $K = null;
	if ( null !== $K ) {
		return $K;
	}
	$K = array();
	$k = '';
	$r = ''; // čo sa práve číta: '' text, 'o' otázka, 'u' zoradenie
	foreach ( glob( MYTN_DIR . 'data/vycvik/*.txt' ) as $f ) {
		foreach ( file( $f, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES ) as $x ) {
			$p = substr( $x, 0, 2 );
			if ( '# ' === $p ) {
				list( $k, $n, $h, $b ) = explode( '|', substr( $x, 2 ) );
				$K[ $k ] = array( 'n' => $n, 'h' => (int) $h, 'b' => $b, 'z' => '', 'c' => array(), 'o' => array(), 'u' => array() );
				$r = '';
			} elseif ( 0 === strpos( $x, 'zdroj: ' ) ) {
				$K[ $k ]['z'] = substr( $x, 7 );
			} elseif ( '##' === $p ) {
				$K[ $k ]['c'][] = array( substr( $x, 3 ), array() );
				$r = '';
			} elseif ( '? ' === $p ) {
				preg_match( '/^\? (?:\[(\w+)\] )?(.+)$/u', $x, $m );
				$K[ $k ]['o'][] = array( $m[2], $m[1], '', array() );
				$r = 'o';
			} elseif ( '> ' === $p ) {
				$K[ $k ]['u'][] = array( substr( $x, 2 ), array() );
				$r = 'u';
			} elseif ( 'o' === $r ) {
				$i = count( $K[ $k ]['o'] ) - 1;
				if ( '+ ' === $p ) {
					$K[ $k ]['o'][ $i ][2] = substr( $x, 2 );
				} else {
					$K[ $k ]['o'][ $i ][3][] = substr( $x, 2 );
				}
			} elseif ( 'u' === $r ) {
				$K[ $k ]['u'][ count( $K[ $k ]['u'] ) - 1 ][1][] = preg_replace( '/^\d+\. /', '', $x );
			} else {
				$K[ $k ]['c'][ count( $K[ $k ]['c'] ) - 1 ][1][] = $x;
			}
		}
	}
	return $K;
}

function mytn_vycvik( $uid ) {
	$s = json_decode( (string) get_user_meta( $uid, 'mytn_vycvik', true ), true );
	return ( is_array( $s ) ? $s : array() ) + array( 'c' => array(), 'r' => 0, 't' => array(), 'q' => null, 'n' => 0, 'pis' => 0, 'ust' => 0, 'j' => 0, 'jp' => null, 'ok' => 0 );
}

function mytn_vycvik_uloz( $uid, $s ) {
	update_user_meta( $uid, 'mytn_vycvik', wp_slash( wp_json_encode( $s ) ) );
}

/** Dokončil hráč výcvik? Potom má všetky oprávnenia. */
function mytn_vycvik_ma( $uid ) {
	return mytn_vycvik( $uid )['ok'] > 0;
}

// ---------------------------------------------------------------- zámok misií

/** zap = zámok platí, stari = hráči s misiou dokončenou pred zapnutím výcvik nepotrebujú, od = kedy bol zapnutý. */
function mytn_vycvik_nast() {
	$n = get_option( 'mytn_vycvik_nast' );
	return ( is_array( $n ) ? $n : array() ) + array( 'zap' => 0, 'stari' => 1, 'od' => 0 );
}

/** Má hráč misie zamknuté, kým nedokončí výcvik? */
function mytn_vycvik_zamok( $uid ) {
	global $wpdb;
	$n = mytn_vycvik_nast();
	if ( ! $n['zap'] || mytn_vycvik_ma( $uid ) || ( function_exists( 'mytn_testeri' ) && in_array( (int) $uid, array_map( 'intval', (array) mytn_testeri() ), true ) ) ) {
		return false;
	}
	return ! $n['stari'] || ! $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'hotova' AND koniec < %d LIMIT 1", $uid, $n['od'] ) ); // phpcs:ignore WordPress.DB
}

/** null, keď výcvik jazde nebráni. Bez preukazu ostávajú cvičné jazdy: osobné vlaky a servis trate. */
function mytn_vycvik_chyba( $uid, $druh ) {
	if ( in_array( $druh, MYTN_TB_SMIE, true ) || ! mytn_vycvik_zamok( $uid ) ) {
		return null;
	}
	return new WP_Error( 'vycvik', 'Na tento vlak potrebuješ preukaz rušňovodiča. Získaš ho v časti Výcvik. Dovtedy môžeš viesť osobné vlaky, opravovať trať a jazdiť voľne.', array( 'status' => 403 ) );
}

/** Do profilu hráča: ok = kedy získal preukaz, zam = misie sú zamknuté, j = beží skúšobná jazda. */
function mytn_vycvik_profil( $uid ) {
	$s = mytn_vycvik( $uid );
	return array( 'ok' => (int) $s['ok'], 'zam' => mytn_vycvik_zamok( $uid ), 'j' => $s['j'] > 0 );
}

// ---------------------------------------------------------------- prax a skúšobná jazda

/** Cvičné jazdy: array( dobrých misií, km ). */
function mytn_vycvik_prax( $uid ) {
	global $wpdb;
	$r = $wpdb->get_row( $wpdb->prepare( "SELECT COUNT(*) n, SUM(km) km FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'hotova' AND hod >= %d AND druh NOT IN ('posun','preteky')", $uid, MYTN_VY_PRAX[1] ) ); // phpcs:ignore WordPress.DB
	return array( $r ? (int) $r->n : 0, $r ? (int) $r->km : 0 );
}

/** Dá sa misia $m uznať ako skúšobná jazda? Vráti dôvod, prečo nie, alebo ''. */
function mytn_vycvik_nevhodna( $s, $m, $ob ) {
	if ( 'osobak' !== $m->druh ) {
		return 'skúša sa na osobnom vlaku';
	}
	if ( (int) $m->km < MYTN_VY_JAZDA[0] ) {
		return 'jazda musí mať aspoň ' . MYTN_VY_JAZDA[0] . ' km';
	}
	return mytn_obtiaznosti() && 'narocna' !== $ob ? 'jazda musí byť v náročnej obtiažnosti' : '';
}

/** Po dokončenej misii (volá includes/misie.php): keď beží skúšobná jazda, komisia ju vyhodnotí. Vráti zápis alebo null. */
function mytn_vycvik_po( $uid, $m, $hod, $mes, $dat ) {
	$s = mytn_vycvik( $uid );
	if ( ! $s['j'] || (int) $m->start < $s['j'] ) {
		return null;
	}
	$nie = mytn_vycvik_nevhodna( $s, $m, is_array( $dat ) ? (string) ( $dat['ob'] ?? '' ) : '' );
	if ( $nie ) {
		return array( 'nie' => $nie );
	}
	$zle = array();
	if ( ! empty( $hod['c']['navestidla'] ) ) {
		$zle[] = 'prejdené návestidlo Stoj';
	}
	if ( $hod['b'] < MYTN_VY_JAZDA[1] ) {
		$zle[] = 'málo bodov za jazdu, treba ' . MYTN_VY_JAZDA[1];
	}
	return mytn_vycvik_zapis( $uid, $s, array( 'ok' => ! $zle, 't' => mytn_vycvik_teraz(), 'b' => $hod['b'], 'c' => (object) $hod['c'], 'mes' => $mes, 'km' => (int) $m->km, 'zle' => $zle ) );
}

/** Uloží zápis komisie; úspešná jazda dáva preukaz, neúspešná sa ráta ako pokus. */
function mytn_vycvik_zapis( $uid, $s, $z ) {
	$s['j']  = 0;
	$s['jp'] = $z;
	if ( $z['ok'] ) {
		$s['ok'] = $z['t'];
		$s['n']  = 0;
	} else {
		$s = mytn_vycvik_neuspech( $s );
	}
	mytn_vycvik_uloz( $uid, $s );
	return $z;
}

/** Neúspech na záverečnej skúške. Po dvoch opravných pokusoch treba zopakovať testy po kapitolách, učivo ostáva prečítané. */
function mytn_vycvik_neuspech( $s ) {
	if ( ++$s['n'] >= MYTN_VY_POKUSY ) {
		$s = array( 't' => array(), 'n' => 0, 'pis' => 0, 'ust' => 0 ) + $s;
	}
	return $s;
}

/** Zavinená nehoda na skúšobnej jazde: misia skončila stavom havaria, komisia zapíše neúspech. */
function mytn_vycvik_nehoda( $uid ) {
	global $wpdb;
	$s = mytn_vycvik( $uid );
	if ( ! $s['j'] ) {
		return;
	}
	$m = $wpdb->get_row( $wpdb->prepare( "SELECT km FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'havaria' AND druh = 'osobak' AND start >= %d ORDER BY id LIMIT 1", $uid, $s['j'] ) ); // phpcs:ignore WordPress.DB
	if ( $m ) {
		mytn_vycvik_zapis( $uid, $s, array( 'ok' => false, 't' => mytn_vycvik_teraz(), 'b' => 0, 'c' => (object) array(), 'mes' => 0, 'km' => (int) $m->km, 'zle' => array( 'zavinená nehoda' ) ) );
	}
}

// ---------------------------------------------------------------- testy

/** Zamieša možnosti a vráti otázku pre hru; kľúč s poradím ostáva na serveri. */
function mytn_vycvik_priprav( $kody ) {
	$K = mytn_vycvik_ucivo();
	$o = array();
	$q = array();
	foreach ( $kody as $c ) {
		list( $k, $i, $u ) = $c;
		$z = $K[ $k ][ $u ? 'u' : 'o' ][ $i ];
		$m = $u ? $z[1] : array_merge( array( $z[2] ), $z[3] );
		$p = range( 0, count( $m ) - 1 );
		do {
			shuffle( $p );
		} while ( $u && $p === range( 0, count( $m ) - 1 ) ); // zoradenie nesmie prísť už hotové
		$q[] = array( $k, $i, $u, $p );
		$o[] = array( 'q' => $z[0], 'nav' => $u ? '' : $z[1], 'zorad' => $u, 'm' => array_map( function ( $j ) use ( $m ) {
			return $m[ $j ];
		}, $p ) );
	}
	return array( $o, $q );
}

/** Otázky testu $co: kapitola, 'pis' alebo 'ust'. */
function mytn_vycvik_vyber( $co ) {
	$v = array();
	foreach ( mytn_vycvik_ucivo() as $k => $c ) {
		if ( $co === $k || 'pis' === $co || 'ust' === $co ) {
			foreach ( array_keys( $c[ 'ust' === $co ? 'u' : 'o' ] ) as $i ) {
				$v[] = array( $k, $i, 'ust' === $co );
			}
		}
	}
	shuffle( $v );
	if ( 'pis' === $co ) { // z každej kapitoly aspoň jedna otázka
		$a = array();
		$b = array();
		foreach ( $v as $q ) {
			if ( isset( $a[ $q[0] ] ) ) {
				$b[] = $q;
			} else {
				$a[ $q[0] ] = $q;
			}
		}
		$v = array_merge( array_values( $a ), $b );
		$v = array_slice( $v, 0, MYTN_VY_PISOM );
		shuffle( $v );
	}
	return array_slice( $v, 0, 'pis' === $co ? MYTN_VY_PISOM : ( 'ust' === $co ? MYTN_VY_USTNA[0] : MYTN_VY_TEST ) );
}

/** Čo hráčovi chýba pred testom alebo jazdou, '' = môže začať. */
function mytn_vycvik_chyba_pred( $uid, $s, $co ) {
	$K = mytn_vycvik_ucivo();
	if ( isset( $K[ $co ] ) ) {
		return ( $s['c'][ $co ] ?? 0 ) < count( $K[ $co ]['c'] ) ? 'Najprv prečítaj celú kapitolu.' : '';
	}
	foreach ( $K as $k => $c ) {
		if ( ( $s['t'][ $k ][0] ?? 0 ) < 100 * MYTN_VY_PRAH ) {
			return 'Najprv urob testy zo všetkých kapitol.';
		}
	}
	if ( 'pis' === $co ) {
		return '';
	}
	if ( ! $s['pis'] ) {
		return 'Najprv urob písomný test.';
	}
	if ( 'ust' === $co ) {
		return '';
	}
	$p = mytn_vycvik_prax( $uid );
	return ! $s['ust'] ? 'Najprv urob ústnu skúšku.' : ( $p[0] < MYTN_VY_PRAX[0] || $p[1] < MYTN_VY_PRAX[2] ? 'Najprv dokonči cvičné jazdy.' : '' );
}

/** Vyhodnotí rozbehnutý test. $odp = číslo možnosti, pri zoradení pole čísel. */
function mytn_vycvik_vyhodnot( $uid, $s, $odp, $now ) {
	$K  = mytn_vycvik_ucivo();
	$q  = $s['q'];
	$co = $q['k'];
	$zl = array();
	$ok = 0;
	foreach ( $q['q'] as $n => $c ) {
		list( $k, $i, $u, $p ) = $c;
		if ( empty( $K[ $k ][ $u ? 'u' : 'o' ][ $i ] ) ) {
			continue;
		}
		$z = $K[ $k ][ $u ? 'u' : 'o' ][ $i ];
		$a = $odp[ $n ] ?? null;
		if ( $u ) {
			$dal = is_array( $a ) ? array_map( function ( $j ) use ( $p ) {
				return is_numeric( $j ) ? $p[ (int) $j ] ?? -1 : -1;
			}, array_slice( array_values( $a ), 0, 20 ) ) : array();
			$je = $dal === range( 0, count( $p ) - 1 );
		} else {
			$je = is_numeric( $a ) && 0 === ( $p[ (int) $a ] ?? -1 );
		}
		if ( $je ) {
			++$ok;
		} else { // pri záverečnej skúške komisia povie len kapitolu, ktorú treba zopakovať
			$zl[] = isset( $K[ $co ] ) ? array( 'q' => $z[0], 'ok' => $z[2], 'kap' => $co ) : array( 'q' => $z[0], 'ok' => '', 'kap' => $k );
		}
	}
	$n    = count( $q['q'] );
	$pr   = $n ? (int) floor( 100 * $ok / $n ) : 0;
	$treb = 'ust' === $co ? MYTN_VY_USTNA[1] : (int) ceil( $n * MYTN_VY_PRAH );
	$pozde = 'pis' === $co && $now > $q['z'] + MYTN_VY_CAS + 30000;
	$ako  = $n && $ok >= $treb && ! $pozde;
	$s['q'] = null;
	if ( isset( $K[ $co ] ) ) {
		$t = $s['t'][ $co ] ?? array( 0, 0 );
		$s['t'][ $co ] = array( max( $t[0], $ako ? $pr : min( $pr, 79 ) ), $t[1] + 1 );
	} elseif ( $ako ) {
		$s[ $co ] = $now;
	} else {
		$s = mytn_vycvik_neuspech( $s );
	}
	mytn_vycvik_uloz( $uid, $s );
	return array( 'co' => $co, 'ok' => $ako, 'spravne' => $ok, 'z' => $n, 'treba' => $treb, 'pozde' => $pozde, 'zle' => $zl );
}

// ---------------------------------------------------------------- REST

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/vycvik', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => 'mytn_vycvik_rest',
	) );
} );

/** Prehľad pre hru. */
function mytn_vycvik_prehlad( $uid, $s ) {
	$L = array();
	foreach ( mytn_vycvik_ucivo() as $k => $c ) {
		$L[] = array( 'id' => $k, 'n' => $c['n'], 'h' => $c['h'], 'b' => $c['b'], 'casti' => count( $c['c'] ), 'cit' => min( count( $c['c'] ), (int) ( $s['c'][ $k ] ?? 0 ) ), 'min' => (int) ceil( mytn_vycvik_slov( $c['c'] ) / 180 ), 'test' => (int) ( $s['t'][ $k ][0] ?? 0 ), 'pokusy' => (int) ( $s['t'][ $k ][1] ?? 0 ) );
	}
	$p = mytn_vycvik_prax( $uid );
	$c = array();
	foreach ( array( 'pis', 'ust', 'jazda' ) as $x ) {
		$c[ $x ] = mytn_vycvik_chyba_pred( $uid, $s, $x );
	}
	return array(
		'kap'   => $L,
		'prah'  => (int) ( 100 * MYTN_VY_PRAH ),
		'pis'   => (int) $s['pis'],
		'ust'   => (int) $s['ust'],
		'n'     => (int) $s['n'],
		'max'   => MYTN_VY_POKUSY,
		'prax'  => array( 'n' => $p[0], 'zn' => MYTN_VY_PRAX[0], 'km' => $p[1], 'zkm' => MYTN_VY_PRAX[2], 'b' => MYTN_VY_PRAX[1] ),
		'jazda' => array( 'od' => (int) $s['j'], 'km' => MYTN_VY_JAZDA[0], 'b' => MYTN_VY_JAZDA[1], 'nar' => (bool) mytn_obtiaznosti(), 'zapis' => $s['jp'] ),
		'chyba' => $c,
		'ok'    => (int) $s['ok'],
		'cislo' => $s['ok'] ? sprintf( 'SK %s %05d', wp_date( 'Y', intdiv( (int) $s['ok'], 1000 ) ), $uid ) : '',
		'zam'   => mytn_vycvik_zamok( $uid ),
	);
}

function mytn_vycvik_slov( $casti ) {
	$n = 0;
	foreach ( $casti as $c ) {
		$n += count( preg_split( '/\s+/u', implode( ' ', $c[1] ) ) );
	}
	return $n;
}

/** Akcie: stav, kapitola { k }, precital { k, i }, test { k }, odpovede { o }, jazda, jazdazrus. */
function mytn_vycvik_rest( WP_REST_Request $q ) {
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$uid = get_current_user_id();
	$now = mytn_vycvik_teraz();
	$a   = (string) ( $in['akcia'] ?? '' );
	$k   = is_string( $in['k'] ?? null ) ? $in['k'] : '';
	$K   = mytn_vycvik_ucivo();
	$zle = function ( $t, $st = 409 ) {
		return new WP_Error( 'vycvik', $t, array( 'status' => $st ) );
	};
	mytn_vycvik_nehoda( $uid );
	$s = mytn_vycvik( $uid );
	$v = array();
	if ( in_array( $a, array( 'kapitola', 'precital' ), true ) ) {
		if ( ! isset( $K[ $k ] ) ) {
			return $zle( 'Taká kapitola nie je.', 404 );
		}
		$ma = (int) ( $s['c'][ $k ] ?? 0 );
		if ( 'kapitola' === $a ) {
			$s['r'] = $now;
			mytn_vycvik_uloz( $uid, $s );
			return array( 'id' => $k, 'n' => $K[ $k ]['n'], 'h' => $K[ $k ]['h'], 'b' => $K[ $k ]['b'], 'z' => $K[ $k ]['z'], 'casti' => $K[ $k ]['c'], 'cit' => $ma, 'slovo' => MYTN_VY_SLOVO );
		}
		$i = (int) ( $in['i'] ?? -1 );
		if ( $i === $ma && isset( $K[ $k ]['c'][ $i ] ) ) {
			if ( $now - (int) $s['r'] < MYTN_VY_SLOVO * mytn_vycvik_slov( array( $K[ $k ]['c'][ $i ] ) ) - 1500 ) {
				return $zle( 'Tak rýchlo sa to prečítať nedá. Prejdi si text ešte raz.' );
			}
			$s['c'][ $k ] = $ma + 1;
			$s['r']       = $now;
			mytn_vycvik_uloz( $uid, $s );
		} elseif ( $i > $ma ) {
			return $zle( 'Časti sa čítajú po poradí.' );
		}
		return array( 'cit' => (int) ( $s['c'][ $k ] ?? 0 ) );
	}
	if ( 'test' === $a ) {
		if ( ! isset( $K[ $k ] ) && ! in_array( $k, array( 'pis', 'ust' ), true ) ) {
			return $zle( 'Taký test nie je.', 404 );
		}
		$c = $s['ok'] && ! isset( $K[ $k ] ) ? 'Skúšku už máš za sebou.' : mytn_vycvik_chyba_pred( $uid, $s, $k );
		if ( $c || ( ! isset( $K[ $k ] ) && $s[ $k ] ) ) {
			return $zle( $c ? $c : 'Túto časť skúšky už máš.' );
		}
		if ( 'pis' === ( $s['q']['k'] ?? '' ) || 'ust' === ( $s['q']['k'] ?? '' ) ) { // opustená záverečná skúška je neúspešný pokus
			$s['q'] = null;
			$s      = mytn_vycvik_neuspech( $s );
			mytn_vycvik_uloz( $uid, $s );
			$c = mytn_vycvik_chyba_pred( $uid, $s, $k );
			if ( $c ) {
				return $zle( 'Predošlú skúšku si nedokončil a ráta sa ako neúspešná. ' . $c );
			}
		}
		list( $o, $kl ) = mytn_vycvik_priprav( mytn_vycvik_vyber( $k ) );
		$s['q'] = array( 'k' => $k, 'z' => $now, 'q' => $kl );
		mytn_vycvik_uloz( $uid, $s );
		return array( 'k' => $k, 'n' => $K[ $k ]['n'] ?? '', 'otazky' => $o, 'ms' => 'pis' === $k ? MYTN_VY_CAS : 0 );
	}
	if ( 'odpovede' === $a ) {
		if ( empty( $s['q'] ) ) {
			return $zle( 'Žiadny test nemáš rozbehnutý.' );
		}
		$v['vysledok'] = mytn_vycvik_vyhodnot( $uid, $s, is_array( $in['o'] ?? null ) ? $in['o'] : array(), $now );
	} elseif ( 'jazda' === $a ) {
		$c = $s['ok'] ? 'Preukaz už máš.' : mytn_vycvik_chyba_pred( $uid, $s, 'jazda' );
		if ( $c ) {
			return $zle( $c );
		}
		$s['j'] = $s['j'] ? $s['j'] : $now;
		mytn_vycvik_uloz( $uid, $s );
	} elseif ( 'jazdazrus' === $a ) {
		global $wpdb;
		if ( $s['j'] && $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' AND druh = 'osobak' AND start >= %d LIMIT 1", $uid, $s['j'] ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Vlak už vedieš, skúšobnú jazdu teraz nemožno odložiť.' );
		}
		$s['j'] = 0;
		mytn_vycvik_uloz( $uid, $s );
	} elseif ( 'stav' !== $a ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	return $v + mytn_vycvik_prehlad( $uid, mytn_vycvik( $uid ) ) + array( 'profil' => mytn_profil( $uid ) );
}

// ---------------------------------------------------------------- administrácia

add_action( 'admin_post_mytn_vycvik', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_vycvik' );
	$n = mytn_vycvik_nast();
	$z = empty( $_POST['zap'] ) ? 0 : 1;
	update_option( 'mytn_vycvik_nast', array( 'zap' => $z, 'stari' => empty( $_POST['stari'] ) ? 0 : 1, 'od' => $z ? ( $n['zap'] ? $n['od'] : mytn_vycvik_teraz() ) : 0 ), true );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains&ulozene=1' ) );
	exit;
} );

function mytn_vycvik_form() {
	$n = mytn_vycvik_nast();
	?>
	<div class="card" style="max-width:900px">
		<h2>Výcvik rušňovodiča</h2>
		<p>Výcvik je v hre pre každého. Kto ho dokončí, dostane preukaz a má odomknuté všetky misie. Zámok nižšie určuje, či ho noví hráči musia dokončiť, kým dostanú iné vlaky než osobné a servisné.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_vycvik">
			<?php wp_nonce_field( 'mytn_vycvik' ); ?>
			<p><label><input type="checkbox" name="zap" value="1"<?php checked( $n['zap'], 1 ); ?>> Bez výcviku len osobné vlaky a servis trate</label></p>
			<p><label><input type="checkbox" name="stari" value="1"<?php checked( $n['stari'], 1 ); ?>> Kto už pred zapnutím zámku dokončil aspoň jednu misiu, výcvik nepotrebuje</label></p>
			<p><button class="button button-primary">Uložiť</button></p>
		</form>
	</div>
	<?php
}
