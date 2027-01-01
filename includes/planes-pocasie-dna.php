<?php
/**
 * My Planes: počasie na hlásenie v chate (Hermes).
 *
 * mytn_planes_pocasie_dna()  zvolené počasie pre online lietanie, kde stojí čas: smer vetra vyberá server na celý deň,
 *                            je rovnaký pre všetkých a premenlivé počasie ho počas dňa nemení (mení len silu).
 * mytn_planes_pocasie_zive() skutočné počasie na hlavných letiskách a štartoviskách z údajov, ktoré hra už sťahuje.
 *
 * Tabuľka vetra musí sedieť s PREDVOLBY v src/planes/predvolby.js, stráži to tools/skusky/planes-predvolby.mjs.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** id => [ názov, vietor pri zemi m/s, vietor v 1 000 m m/s, termika, čo čakať ] */
function mytn_planes_predvolby_vietor() {
	return array(
		'termika'  => array( 'Leto s termikou', 2, 3, 'silná', 'slnečné popoludnie, silné stúpavé prúdy' ),
		'svah'     => array( 'Veterno', 6, 8.5, 'slabá', 'silný vietor, lietanie nad náveterným svahom' ),
		'rano'     => array( 'Pokojné ráno', 0.5, 1, 'žiadna', 'bezvetrie na motorové lietanie a balóny' ),
		'vecer'    => array( 'Zlatý podvečer', 1.5, 2.5, 'slabá', 'nízke slnko, pokojný vzduch' ),
		'zima'     => array( 'Zimný deň', 2, 4, 'žiadna', 'zasnežená krajina, studený vzduch' ),
		'inverzia' => array( 'Inverzia', 0.5, 1.5, 'žiadna', 'v dolinách hmla, nad ňou slnko' ),
		'burka'    => array( 'Pred búrkou', 3.5, 5.5, 'silná', 'nárazy vetra, tmavé mraky, môže prísť búrka' ),
	);
}

/** štartoviská rogál: [ názov, kam sa štartuje v stupňoch (0 = sever), null = na všetky strany ] podľa src/startoviska.js */
function mytn_planes_startoviska() {
	return array(
		'choc'  => array( 'Predný Choč', 180 ),
		'kopec' => array( 'Jakubcová', 0 ),
		'velky' => array( 'Veľký Choč', null ),
	);
}

/** svetová strana slovom: odkiaľ fúka vietor s daným smerom v stupňoch */
function mytn_planes_strana( $st ) {
	$s = array( 'severný', 'severovýchodný', 'východný', 'juhovýchodný', 'južný', 'juhozápadný', 'západný', 'severozápadný' );
	return $s[ ( (int) round( $st / 45 ) % 8 + 8 ) % 8 ];
}

/**
 * Ktoré štartoviská idú pri vetre zo smeru $smer (stupne, odkiaľ fúka) a sile $sila m/s.
 * Odhad podľa smeru svahu: proti vetru alebo v slabom vetre to ide, do chrbta nie. Hra rozhoduje presnejšie, podľa prúdenia okolo kopca.
 */
function mytn_planes_startoviska_pri( $smer, $sila ) {
	$o = array();
	foreach ( mytn_planes_startoviska() as $id => $m ) {
		$ide      = null === $m[1] || $sila < 1.5 || cos( deg2rad( $smer - $m[1] ) ) * $sila > -0.5;
		$o[ $id ] = array( 'n' => $m[0], 'ide' => $ide );
	}
	return $o;
}

/**
 * Denné počasie každej predvoľby. $den = 'RRRR-MM-DD' podľa Slovenska, bez neho dnes.
 * Vráti [ 'den', 'smer' (stupne, odkiaľ fúka), 'strana' (slovom), 'predvolby' => [ id => [ 'n', 'zem', 'hore' (m/s), 'termika', 'opis', 'startoviska' => [ id => [ 'n', 'ide' ] ] ] ] ].
 */
function mytn_planes_pocasie_dna( $den = null ) {
	$v = function_exists( 'mytn_planes_vetry' ) ? mytn_planes_vetry() : array();
	if ( ! $den ) {
		$den = ( new DateTimeImmutable( 'now', new DateTimeZone( 'Europe/Bratislava' ) ) )->format( 'Y-m-d' );
	}
	$smer = isset( $v[ $den ] ) ? (int) $v[ $den ] : hexdec( substr( wp_hash( 'mypl-vietor-' . $den ), 0, 7 ) ) % 72 * 5;
	$o    = array( 'den' => $den, 'smer' => $smer, 'strana' => mytn_planes_strana( $smer ), 'predvolby' => array() );
	foreach ( mytn_planes_predvolby_vietor() as $id => $p ) {
		$o['predvolby'][ $id ] = array( 'n' => $p[0], 'zem' => $p[1], 'hore' => $p[2], 'termika' => $p[3], 'opis' => $p[4], 'startoviska' => mytn_planes_startoviska_pri( $smer, $p[1] ) );
	}
	return $o;
}

/** hlavné letiská a štartoviská: [ názov, dĺžka, šírka, výška m ] */
function mytn_planes_miesta_pocasia() {
	return array(
		'liskova' => array( 'Letisko Lisková', 19.35, 49.09, 500 ),
		'choc'    => array( 'Predný Choč', 19.33, 49.13, 1200 ),
		'poprad'  => array( 'Letisko Poprad', 20.24, 49.07, 700 ),
		'kosice'  => array( 'Letisko Košice', 21.24, 48.66, 200 ),
	);
}

/**
 * Súhrn skutočného počasia z jedného záznamu mytn_pocasie_bod(). Rovnaké pravidlá ako src/oblaky-zive.js, len slovom.
 * Vráti [ 'smer', 'strana', 'vietor' m/s, 'narazy' m/s, 'teplota', 'oblacnost' %, 'obloha', 'zrazky', 'burka' (bool), 'spodok' m n. m., 'termika' ].
 */
function mytn_planes_pocasie_suhrn( array $d ) {
	$kod  = (int) ( $d['kod'] ?? 0 );
	$obl  = (float) ( $d['obl'] ?? 40 );
	$ol   = isset( $d['ol'] ) && $d['ol'] >= 0 ? (float) $d['ol'] : $obl * 0.6;
	$om   = isset( $d['om'] ) && $d['om'] >= 0 ? (float) $d['om'] : $obl * 0.4;
	$cape = (float) ( $d['cape'] ?? 0 );
	$zr   = (float) ( $d['zr'] ?? 0 );
	$t    = (float) ( $d['t'] ?? 10 );
	$rb   = isset( $d['rb'] ) && $d['rb'] > -50 ? (float) $d['rb'] : $t - 6;
	$h    = (float) ( $d['h'] ?? 500 );
	$sneh = ( $kod >= 71 && $kod <= 77 ) || 85 === $kod || 86 === $kod;
	$prsi = ! $sneh && ( $zr > 0.05 || ( $kod >= 51 && $kod <= 67 ) || ( $kod >= 80 && $kod <= 82 ) || $kod >= 95 );
	$hmla = 45 === $kod || 48 === $kod;
	$bur  = $kod >= 95 || $cape > 1000;
	$mes  = (int) gmdate( 'n' );
	$hod  = (int) ( new DateTimeImmutable( 'now', new DateTimeZone( 'Europe/Bratislava' ) ) )->format( 'G' );
	$leto = $mes >= 4 && $mes <= 9;
	$den  = $hod >= ( $leto ? 10 : 11 ) && $hod <= ( $leto ? 18 : 14 );
	$sila = $prsi || $sneh || $hmla || ! $den ? 0 : max( 0.08, ( 1 - $ol / 140 - $om / 260 ) * ( 1 + min( 0.4, $cape / 1500 ) ) ) * ( $leto ? 1 : 0.3 );
	return array(
		'smer'      => (int) round( (float) ( $d['smer'] ?? 0 ) ),
		'strana'    => mytn_planes_strana( (float) ( $d['smer'] ?? 0 ) ),
		'vietor'    => round( (float) ( $d['vie'] ?? 0 ) / 3.6, 1 ),
		'narazy'    => round( (float) ( $d['nar'] ?? 0 ) / 3.6, 1 ),
		'teplota'   => round( $t ),
		'oblacnost' => (int) round( $obl ),
		'obloha'    => $hmla ? 'hmla' : ( $obl < 15 ? 'jasno' : ( $obl < 45 ? 'polojasno' : ( $obl < 80 ? 'oblačno' : 'zamračené' ) ) ),
		'zrazky'    => $sneh ? 'sneží' : ( $prsi ? 'prší' : 'bez zrážok' ),
		'burka'     => $bur,
		'spodok'    => (int) ( round( max( $h + 300, min( 3800, $h + 125 * max( 0.5, $t - $rb ) ) ) / 50 ) * 50 ),
		'termika'   => $sila <= 0 ? 'žiadna' : ( $sila < 0.35 ? 'slabá' : ( $sila < 0.8 ? 'dobrá' : 'silná' ) ),
	);
}

/**
 * Skutočné počasie na hlavných letiskách a štartoviskách: [ id => [ 'n' => názov, … súhrn ] ]. Miesto bez údajov v zozname chýba.
 * Každé miesto sa pýta najviac raz za 30 minút (spoločná pamäť s hrou), hlásenie preto nevolať častejšie.
 */
function mytn_planes_pocasie_zive() {
	$o = array();
	if ( ! function_exists( 'mytn_pocasie_bod' ) ) {
		return $o;
	}
	foreach ( mytn_planes_miesta_pocasia() as $id => $m ) {
		$d = mytn_pocasie_bod( $m[1], $m[2], $m[3] );
		if ( is_array( $d ) ) {
			$o[ $id ] = array( 'n' => $m[0] ) + mytn_planes_pocasie_suhrn( $d );
		}
	}
	return $o;
}
