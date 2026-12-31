<?php
/**
 * My Trains: psychotest pre rušňovodičov a výpravcov. Dobrovoľný, zadarmo a koľkokrát hráč chce. Povinný ho robí len vyšetrovňa v Pezinku (vlastný súbor), volá odtiaľto mytn_psy_vysledok() a akciu mytn_psy_hotovo.
 * Čo sa skúša, je podľa prílohy č. 9 vyhlášky 245/2010 Z. z. (pozornosť, krátkodobá vizuálna pamäť, rýchlosť a presnosť reakcie, úsudok, koordinácia, záťaž). Podoba úloh, časy a hranice sú náš návrh.
 * Úlohy vyberá a vyhodnocuje server, hra posiela len odpovede. Na zdravie sa nič nepýta a výsledok platí iba v hre.
 * Stav v user meta mytn_psychotest: v = posledný dokončený test array( ok, b, t ), q = rozbehnutý test (po dokončení sa zmaže).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PSY_PRAH  = array( 70, 40 ); // priemer všetkých častí a najmenej v každej časti
const MYTN_PSY_PLATI = 1800000; // ms, za koľko treba rozbehnutý test odovzdať
const MYTN_PSY_NAJM  = 45000; // ms, rýchlejšie sa celý test urobiť nedá
const MYTN_PSY_POZ   = array( 24, 7, 25 ); // polí v mriežke, hľadaných návestí, sekúnd
const MYTN_PSY_PAM   = array( 4, 5 ); // dĺžky radov návestí na zapamätanie
const MYTN_PSY_REA   = array( 7, 5, 1500 ); // koľkokrát Stoj, koľkokrát iná návesť, ms na reakciu
const MYTN_PSY_ROZ   = array( 6, 15 ); // situácií a sekúnd na každú
const MYTN_PSY_JAZ   = array( 30, 80, 8, 4, 2500 ); // sekúnd, žiadaná rýchlosť, dovolená odchýlka, koľkokrát sa rozsvieti bdelosť, ms na potvrdenie
const MYTN_PSY_NAV   = array( 'stoj', 'vystraha', 'volno', 'r40v', 'r60v', 'r80v', 'r100v', 'r40s', 'posun', 'zakaz' ); // bez prerušovaných svetiel, tie sa pri vypnutých animáciách nedajú rozoznať

/** Situácie: zadanie, správne rozhodnutie, dve zlé. Pravidlá sedia s učivom v data/vycvik. */
const MYTN_PSY_SITUACIE = array(
	array( 'Ideš 80 km/h a pred vlakom vbehne na koľaj človek.', 'Rýchlobrzda a húkačka', 'Len zahúkaš, určite odskočí', 'Ubrať ťah a sledovať, čo urobí' ),
	array( 'Hlavné návestidlo pred tebou nesvieti.', 'Zastaviť pred ním a spýtať sa výpravcu', 'Prejsť pomaly, asi vypálená žiarovka', 'Riadiť sa návestidlom na vedľajšej koľaji' ),
	array( 'Návestidlo ukazuje Výstrahu a ideš 100 km/h.', 'Začať brzdiť, ďalšie návestidlo môže byť na Stoj', 'Držať 100 km/h, kým neuvidíš Stoj', 'Zrýchliť, aby si stihol prejsť' ),
	array( 'Príkazu vo vysielačke si nerozumel.', 'Požiadať o zopakovanie', 'Urobiť, čo si asi počul', 'Mlčať a ísť ďalej' ),
	array( 'Výpravca stojí na nástupišti, máš meškanie 6 minút a návestidlo je na Stoj.', 'Čakať na dovoľujúcu návesť', 'Odísť, meškanie je už veľké', 'Pomaly sa rozbehnúť a dúfať, že sa zmení' ),
	array( 'Pri posune sa odmlčal posunovač, ktorý ti dával pokyny.', 'Hneď zastaviť', 'Dokončiť posun pomaly', 'Ísť ďalej a volať ho vysielačkou' ),
	array( 'Pod vozňom vidno dym a iskry pri kolese.', 'Zastaviť a ohlásiť to výpravcovi', 'Dôjsť do cieľa, je to už len 20 km', 'Zrýchliť, vietor koleso ochladí' ),
	array( 'Pri trati leží spadnutý trolejový drôt.', 'Nikoho k nemu nepustiť a volať pomoc', 'Odtiahnuť ho palicou', 'Prekročiť ho, vlak už stojí' ),
	array( 'Pred tebou je obmedzenie na 40 km/h a ideš 70.', 'Brzdiť tak, aby si mal 40 už na jeho začiatku', 'Začať brzdiť až pri značke', 'Prejsť ho rýchlo, je krátke' ),
	array( 'Kolega ťa po telefóne náhli, aby si vyšiel bez skúšky brzdy.', 'Neodísť, kým skúška brzdy nie je hotová', 'Odísť a brzdu vyskúšať cestou', 'Odísť, ak ráno brzdila dobre' ),
	array( 'Si výpravca. Dva vlaky chcú naraz na tú istú koľaj.', 'Pustiť jeden, druhý nechať stáť', 'Pustiť oba, nejako sa dohodnú', 'Postaviť cestu obom a sledovať ich' ),
	array( 'Si výpravca. Výhybka na pulte nehlási koncovú polohu.', 'Vlak cez ňu nepustiť a zistiť príčinu', 'Pustiť vlak, asi je chyba v kontrolke', 'Pustiť len ľahký vlak' ),
	array( 'Si výpravca. Rušňovodič zopakoval rozkaz s iným číslom koľaje.', 'Opraviť ho a nechať zopakovať znova', 'Nechať tak, koľaj uvidí sám', 'Povedať len „áno“ a zavesiť' ),
	array( 'Si výpravca. Na koľaji v stanici sú deti a blíži sa vlak.', 'Hneď prikázať vlaku zastaviť', 'Počkať, či samy odídu', 'Najprv zapísať čas do zošita' ),
	array( 'Vlak ťahá do kopca a kolesá sa začali pretáčať.', 'Ubrať ťah a použiť piesok', 'Pridať ťah naplno', 'Zatiahnuť rýchlobrzdu' ),
	array( 'V stanici ešte nastupuje pani s kočíkom a je čas odchodu.', 'Počkať, kým nastúpi a dvere sú zavreté', 'Odísť presne na sekundu', 'Rozbehnúť sa veľmi pomaly' ),
);

function mytn_psy( $uid ) {
	$s = $uid ? json_decode( (string) get_user_meta( $uid, 'mytn_psychotest', true ), true ) : null;
	return ( is_array( $s ) ? $s : array() ) + array( 'v' => null, 'q' => null );
}

function mytn_psy_uloz( $uid, $s ) {
	update_user_meta( $uid, 'mytn_psychotest', wp_slash( wp_json_encode( $s ) ) );
}

/** Posledný dokončený psychotest hráča: null alebo array( 'ok' => bool, 'b' => 0 až 100, 't' => ms ). */
function mytn_psy_vysledok( $uid ) {
	$v = mytn_psy( $uid )['v'];
	return is_array( $v ) ? array( 'ok' => ! empty( $v['ok'] ), 'b' => (int) $v['b'], 't' => (int) $v['t'] ) : null;
}

/** Nový test: array( úlohy pre hru, kľúč pre server ). */
function mytn_psy_priprav() {
	$nah = function ( $z ) {
		return $z[ random_int( 0, count( $z ) - 1 ) ];
	};
	// pozornosť: hľadaná návesť medzi podobnými
	$ciel = $nah( array( 'r40v', 'r60v', 'r80v', 'r100v', 'r40s' ) );
	$ine  = array_values( array_diff( array( 'r40v', 'r60v', 'r80v', 'r100v', 'r40s', 'vystraha', 'volno' ), array( $ciel ) ) );
	$poz  = array_fill( 0, MYTN_PSY_POZ[1], $ciel );
	while ( count( $poz ) < MYTN_PSY_POZ[0] ) {
		$poz[] = $nah( $ine );
	}
	shuffle( $poz );
	// pamäť: v rade nie sú dve rovnaké hneď za sebou
	$pam = array();
	foreach ( MYTN_PSY_PAM as $n ) {
		$r = array();
		while ( count( $r ) < $n ) {
			$r[] = $nah( array_values( array_diff( array( 'stoj', 'vystraha', 'volno', 'r40v', 'posun', 'zakaz' ), array( end( $r ) ) ) ) );
		}
		$pam[] = $r;
	}
	// reakcie: návesť a prestávka pred ňou v ms
	$rea = array_fill( 0, MYTN_PSY_REA[0], 'stoj' );
	while ( count( $rea ) < MYTN_PSY_REA[0] + MYTN_PSY_REA[1] ) {
		$rea[] = $nah( array( 'vystraha', 'volno', 'r40v', 'r100v' ) );
	}
	shuffle( $rea );
	$rea = array_map( function ( $k ) {
		return array( $k, random_int( 900, 2600 ) );
	}, $rea );
	// rozhodovanie
	$i = array_keys( MYTN_PSY_SITUACIE );
	shuffle( $i );
	$roz = array();
	$kl  = array();
	foreach ( array_slice( $i, 0, MYTN_PSY_ROZ[0] ) as $k ) {
		$p = array( 1, 2, 3 );
		shuffle( $p );
		$roz[] = array( 'q' => MYTN_PSY_SITUACIE[ $k ][0], 'm' => array_map( function ( $j ) use ( $k ) {
			return MYTN_PSY_SITUACIE[ $k ][ $j ];
		}, $p ) );
		$kl[] = array( $k, array_search( 1, $p, true ) );
	}
	return array(
		array(
			'poz' => array( 'ciel' => $ciel, 'n' => MYTN_PSY_POZ[1], 'p' => $poz, 's' => MYTN_PSY_POZ[2] ),
			'pam' => array( 'r' => $pam, 'm' => array( 'stoj', 'vystraha', 'volno', 'r40v', 'posun', 'zakaz' ) ),
			'rea' => array( 'r' => $rea, 'ms' => MYTN_PSY_REA[2] ),
			'roz' => array( 'q' => $roz, 's' => MYTN_PSY_ROZ[1] ),
			'jaz' => array_combine( array( 's', 'v', 'od', 'n', 'ms' ), MYTN_PSY_JAZ ),
		),
		array( 'poz' => array_keys( $poz, $ciel, true ), 'pam' => $pam, 'rea' => array_column( $rea, 0 ), 'roz' => $kl ),
	);
}

/** Body 0 až 100 za každú časť; $o sú odpovede z hry, chýbajúca časť = 0. Druhá hodnota sú zle vyriešené situácie. */
function mytn_psy_body( $k, $o ) {
	$pole = function ( $x ) use ( $o ) {
		return is_array( $o[ $x ] ?? null ) ? array_slice( array_values( $o[ $x ] ), 0, 60 ) : array();
	};
	$cis = function ( $x ) {
		return is_numeric( $x ) ? (float) $x : -1.0;
	};
	$h = function ( $x ) {
		return (int) round( max( 0, min( 100, $x ) ) );
	};
	$v = array_unique( array_map( function ( $x ) {
		return is_numeric( $x ) ? (int) $x : -1;
	}, $pole( 'poz' ) ) );
	$c   = array();
	$zle = array();
	$dob = count( array_intersect( $v, $k['poz'] ) );
	$c['poz'] = $h( 100 * ( $dob - ( count( $v ) - $dob ) ) / count( $k['poz'] ) ); // zlý výber uberá toľko, čo dobrý pridá
	$a = $pole( 'pam' );
	$n = 0;
	$d = 0;
	foreach ( $k['pam'] as $i => $r ) {
		foreach ( $r as $j => $z ) {
			++$n;
			$d += is_array( $a[ $i ] ?? null ) && ( $a[ $i ][ $j ] ?? '' ) === $z ? 1 : 0;
		}
	}
	$c['pam'] = $h( 100 * $d / $n );
	$a = $pole( 'rea' ); // ms od rozsvietenia, null = nestlačil
	$d = 0;
	foreach ( $k['rea'] as $i => $z ) {
		$t   = $cis( $a[ $i ] ?? null );
		$sti = $t >= 0 && $t <= MYTN_PSY_REA[2];
		if ( 'stoj' !== $z ) {
			$d -= $sti ? 1 : 0;
		} elseif ( $sti && $t >= 80 ) { // skôr než za 80 ms to nie je reakcia, ale náhoda
			$d += $t <= 600 ? 1 : 1 - 0.6 * ( $t - 600 ) / ( MYTN_PSY_REA[2] - 600 );
		}
	}
	$c['rea'] = $h( 100 * $d / MYTN_PSY_REA[0] );
	$a = $pole( 'roz' );
	$d = 0;
	foreach ( $k['roz'] as $i => $z ) {
		if ( is_numeric( $a[ $i ] ?? null ) && (int) $a[ $i ] === $z[1] ) {
			++$d;
		} else {
			$zle[] = array( MYTN_PSY_SITUACIE[ $z[0] ][0] ?? '', MYTN_PSY_SITUACIE[ $z[0] ][1] ?? '' );
		}
	}
	$c['roz'] = $h( 100 * $d / count( $k['roz'] ) );
	$j = is_array( $o['jaz'] ?? null ) ? $o['jaz'] : array(); // p = % času v povolenej rýchlosti, l = potvrdené bdelosti, f = stlačené zbytočne
	$l = max( 0, min( MYTN_PSY_JAZ[3], $cis( $j['l'] ?? 0 ) ) - max( 0, $cis( $j['f'] ?? 0 ) ) );
	$c['jaz'] = $h( 0.7 * max( 0, min( 100, $cis( $j['p'] ?? 0 ) ) ) + 30 * $l / MYTN_PSY_JAZ[3] );
	return array( $c, $zle );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/psychotest', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => 'mytn_psy_rest',
	) );
} );

/** akcia: stav | zacni (kde) | hotovo (o = odpovede po častiach). */
function mytn_psy_rest( WP_REST_Request $q ) {
	$in  = json_decode( (string) $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$uid = get_current_user_id();
	$a   = (string) ( $in['akcia'] ?? '' );
	$now = (int) round( microtime( true ) * 1000 );
	$zle = function ( $t, $st = 409 ) {
		return new WP_Error( 'psychotest', $t, array( 'status' => $st ) );
	};
	$s = mytn_psy( $uid );
	if ( 'stav' === $a ) {
		return array( 'v' => mytn_psy_vysledok( $uid ), 'prah' => MYTN_PSY_PRAH );
	}
	if ( 'zacni' === $a ) {
		list( $u, $k ) = mytn_psy_priprav();
		$s['q'] = array( 'z' => $now, 'kde' => 'nemocnica' === ( $in['kde'] ?? '' ) ? 'nemocnica' : 'vycvik', 'k' => $k );
		mytn_psy_uloz( $uid, $s );
		return array( 'u' => $u );
	}
	if ( 'hotovo' !== $a ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	$t = is_array( $s['q'] ) ? $s['q'] : null;
	if ( ! $t ) {
		return $zle( 'Žiadny psychotest nemáš rozbehnutý. Začni ho znova.' );
	}
	$ako = $now - (int) $t['z'];
	if ( $ako < MYTN_PSY_NAJM ) {
		return $zle( 'Tak rýchlo sa psychotest urobiť nedá. Skús ho znova.' );
	}
	$s['q'] = null;
	if ( $ako > MYTN_PSY_PLATI ) {
		mytn_psy_uloz( $uid, $s );
		return $zle( 'Psychotest bol otvorený pridlho a nepočíta sa. Začni ho znova.' );
	}
	list( $c, $chyby ) = mytn_psy_body( $t['k'], is_array( $in['o'] ?? null ) ? $in['o'] : array() );
	$b      = (int) round( array_sum( $c ) / count( $c ) );
	$s['v'] = array( 'ok' => $b >= MYTN_PSY_PRAH[0] && min( $c ) >= MYTN_PSY_PRAH[1], 'b' => $b, 't' => $now ); // jednotlivé časti sa neukladajú
	mytn_psy_uloz( $uid, $s );
	do_action( 'mytn_psy_hotovo', $uid, $s['v'] + array( 'kde' => $t['kde'] ) );
	return array( 'v' => $s['v'], 'c' => $c, 'zle' => $chyby, 'prah' => MYTN_PSY_PRAH );
}
