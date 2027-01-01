<?php
/**
 * My Planes: cenník, ktorý sa dá meniť v administrácii (My Planes, Ceny). Predvolené hodnoty sú konštanty hangára a letu, voľba mypl_ceny drží len to, čo správca zmenil.
 * Kto cenu potrebuje, volá mypl_cena( 'kľúč' ), z enginu cez function_exists() s doterajšou konštantou ako náhradou. Kľúče:
 * start.<štartovisko> a vlek (€), rogalo.<id>, vyl.<vylepšenie>, vzhlad.<úprava>, dym (€), vykup (% ceny pri predaji), oprava.<0 až 5> (% ceny rogala).
 * Nový stroj alebo štartovisko pridané do konštánt sa v cenníku objaví samo.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYPL_CENY_VYL    = array( 'pos' => 'Pretekársky postroj', 'hra' => 'Profilovaná hrazda', 'lan' => 'Tenšie laná', 'pla' => 'Pevnejšia plachta', 'kar' => 'Karbónové výstuhy', 'kol' => 'Kolieska na hrazde', 'mkry' => 'Kryty kolies', 'mvrt' => 'Trojlistá karbónová vrtuľa', 'ppos' => 'Kokónový postroj', 'psnu' => 'Tenšie šnúry', 'vwin' => 'Winglety', 'vtes' => 'Utesnené štrbiny a leštený povrch', 'lkry' => 'Aerodynamické kryty', 'lvrt' => 'Kompozitová vrtuľa', 'hlis' => 'Vyvážené listy rotora', 'hfil' => 'Ľahšia výbava kabíny' ); // názvy ako v src/planes/rogala.js (VYL)
const MYPL_CENY_VZHLAD = array( 'plocha' => 'Farba jednej plochy krídla', 'kresba' => 'Vzor na krídle', 'napis' => 'Nápis', 'text' => 'Vrstva s textom', 'graf' => 'Vrstva s grafikou', 'pruh' => 'Vrstva s pruhom', 'sprej' => 'Vrstva sprejom', 'znak' => 'Vrstva so znakom', 'obr' => 'Vrstva s obrázkom' );
const MYPL_CENY_CASTI  = array( 'Plachta', 'Rúrky a hrazda', 'Laná', 'Postroj a karabína', 'Čistota', 'Kontrola' );

const MYPL_CENY_DRUHY  = array( 'motor' => 'Motorové rogalá', 'padak' => 'Padákové klzáky', 'vetron' => 'Vetrone', 'lietadlo' => 'Lietadlá', 'vrtulnik' => 'Vrtuľníky' );

/** Názov kategórie stroja z MYPL_HG_ROGALA: id => array( názov, cena, druh ). Bez druhu je to závesné rogalo. */
function mypl_cena_druh( $q ) {
	return MYPL_CENY_DRUHY[ $q[2] ?? '' ] ?? 'Závesné rogalá';
}

/** Celý cenník: kľúč => array( 'n' názov, 'd' predvolená, 'od', 'do', 'j' jednotka € alebo %, 'sk' skupina ). Eurá sú celé, percentá na jedno desatinné miesto. */
function mypl_cennik() {
	static $o = null;
	if ( null !== $o && did_action( 'plugins_loaded' ) ) {
		return $o;
	}
	$o   = array();
	$eur = fn( $n, $d, $sk ) => array( 'n' => (string) $n, 'd' => (int) $d, 'od' => 0, 'do' => (int) max( 1000, 20 * $d ), 'j' => '€', 'sk' => $sk );
	foreach ( defined( 'MYTN_STARTY' ) ? MYTN_STARTY : array() as $k => $q ) {
		$o[ 'start.' . $k ] = $eur( $q['za'], $q['eur'], 'Štart' );
	}
	if ( defined( 'MYTN_VLEK_POPLATOK' ) ) {
		$o['vlek'] = $eur( 'Aerovlek z letiska', MYTN_VLEK_POPLATOK, 'Štart' );
	}
	foreach ( defined( 'MYPL_POPLATKY' ) ? MYPL_POPLATKY : array() as $k => $e ) { // malé letiská, od poplatkov oslobodia akcie
		$o[ 'letisko.' . $k ] = 'zlava' === $k ? array( 'n' => MYPL_POPL_NAZVY[ $k ], 'd' => (float) $e, 'od' => 0, 'do' => 90, 'j' => '%', 'sk' => 'Malé letiská' ) : $eur( MYPL_POPL_NAZVY[ $k ], $e, 'Malé letiská' );
	}
	foreach ( array_merge( array( '' ), array_keys( MYPL_CENY_DRUHY ) ) as $dr ) { // stroje po druhoch, závesné rogalá druh nemajú
		foreach ( defined( 'MYPL_HG_ROGALA' ) ? MYPL_HG_ROGALA : array() as $k => $q ) {
			if ( ( isset( MYPL_CENY_DRUHY[ $q[2] ?? '' ] ) ? $q[2] : '' ) === $dr ) {
				$o[ 'rogalo.' . $k ] = $eur( $q[0], $q[1], mypl_cena_druh( $q ) );
			}
		}
	}
	if ( defined( 'MYPL_HG_VYKUP' ) ) {
		$o['vykup'] = array( 'n' => 'Výkup pri predaji, z ceny stroja', 'd' => 100 * MYPL_HG_VYKUP, 'od' => 10, 'do' => 100, 'j' => '%', 'sk' => 'Predaj stroja' );
	}
	foreach ( defined( 'MYPL_HG_VYL' ) ? MYPL_HG_VYL : array() as $k => $e ) {
		$o[ 'vyl.' . $k ] = $eur( MYPL_CENY_VYL[ $k ] ?? $k, $e, 'Vylepšenia' );
	}
	foreach ( defined( 'MYPL_HG_CENY' ) ? MYPL_HG_CENY : array() as $k => $e ) {
		$o[ 'vzhlad.' . $k ] = $eur( MYPL_CENY_VZHLAD[ $k ] ?? $k, $e, 'Vzhľad' );
	}
	if ( defined( 'MYPL_HG_DYM' ) ) {
		$o['dym'] = $eur( 'Akrobatický dym, raz pre všetky stroje', MYPL_HG_DYM, 'Vzhľad' );
	}
	foreach ( defined( 'MYPL_HG_OPRAVA' ) ? MYPL_HG_OPRAVA : array() as $i => $p ) {
		$o[ 'oprava.' . $i ] = array( 'n' => ( MYPL_CENY_CASTI[ $i ] ?? 'Časť ' . ( $i + 1 ) ) . ', z ceny rogala pri úplnom opotrebení', 'd' => (float) $p, 'od' => 0, 'do' => 50, 'j' => '%', 'sk' => 'Opravy' );
	}
	return $o;
}

/** Hodnota v hraniciach ceny $q, alebo null, keď to nie je číslo. */
function mypl_cena_ocisti( $v, $q ) {
	$v = is_string( $v ) ? str_replace( array( ' ', ',' ), array( '', '.' ), $v ) : $v;
	if ( ! is_numeric( $v ) ) {
		return null;
	}
	$v = max( $q['od'], min( $q['do'], (float) $v ) );
	return '€' === $q['j'] ? (int) round( $v ) : round( $v, 1 );
}

/** Zmenené ceny: kľúč => hodnota. Čo v cenníku už nie je alebo sa rovná predvolenej, sa neráta. */
function mypl_ceny_zmenene() {
	$z = get_option( 'mypl_ceny', array() );
	$o = array();
	foreach ( is_array( $z ) ? array_intersect_key( $z, mypl_cennik() ) : array() as $k => $v ) {
		$q = mypl_cennik()[ $k ];
		$v = mypl_cena_ocisti( $v, $q );
		if ( null !== $v && abs( $v - $q['d'] ) > 0.001 ) {
			$o[ $k ] = $v;
		}
	}
	return $o;
}

/** Platná cena: eurá ako celé číslo, percentá ako desatinné. Neznámy kľúč vráti $inak. */
function mypl_cena( $k, $inak = 0 ) {
	$q = mypl_cennik()[ $k ] ?? null;
	if ( ! $q ) {
		return $inak;
	}
	$v = mypl_ceny_zmenene()[ $k ] ?? $q['d'];
	return '€' === $q['j'] ? (int) $v : (float) $v;
}

/** Všetky platné ceny naraz, napríklad pre hru: kľúč => hodnota. */
function mypl_ceny() {
	$z = mypl_ceny_zmenene();
	return array_map( fn( $k, $q ) => $z[ $k ] ?? $q['d'], array_keys( mypl_cennik() ), mypl_cennik() ) ? array_combine( array_keys( mypl_cennik() ), array_map( fn( $k ) => mypl_cena( $k ), array_keys( mypl_cennik() ) ) ) : array();
}

/** Uloží ceny z formulára (kľúč => text). Vráti počet cien, ktoré sa líšia od predvolených. */
function mypl_ceny_uloz( $in ) {
	$o = array();
	foreach ( mypl_cennik() as $k => $q ) {
		$v = mypl_cena_ocisti( $in[ $k ] ?? null, $q );
		if ( null !== $v && abs( $v - $q['d'] ) > 0.001 ) {
			$o[ $k ] = $v;
		}
	}
	update_option( 'mypl_ceny', $o, true );
	return count( $o );
}
