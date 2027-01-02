<?php
/**
 * My Trains: misie upravené v administrácii (option mytn_misie_moje). Hlavné misie = úlohy, ktoré si hráč vyberie pred jazdou,
 * bočné misie = úlohy počas jazdy, sadzby = odmena za km podľa druhu vlaku. Predvolené misie sú v src/misie.js a src/udalosti.js,
 * tu sa ukladajú len zmeny a nové misie. Odmenu vždy určuje server.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_DRUHY_MISII = array( 'osobak', 'rychlik', 'ic', 'nocny', 'naklad', 'servis', 'rusen' );

function mytn_misie_moje() {
	if ( isset( $GLOBALS['mytn_misie_raz'] ) ) {
		return $GLOBALS['mytn_misie_raz']; // práve sa skladá zoznam misií staníc, ktorý nastavenie číta za každý areál zvlášť
	}
	$o = get_option( 'mytn_misie_moje' );
	$o = is_array( $o ) ? $o : array();
	return array( 'hlavne' => (array) ( $o['hlavne'] ?? array() ), 'bocne' => (array) ( $o['bocne'] ?? array() ), 'druhy' => (array) ( $o['druhy'] ?? array() ), 'obt' => (array) ( $o['obt'] ?? array() ) + array( 'zap' => 1 ) + MYTN_OBTIAZNOST );
}

/** Obtiažnosť misie: násobok eur za jazdu. XP, udalosti, výzvy a príplatky sa nenásobia. Jediné miesto s hodnotami, správca ich mení v Misiách. */
const MYTN_OBTIAZNOST = array( 'lahka' => 1, 'normalna' => 2, 'narocna' => 5 );

const MYTN_START_MS = 600000; // o koľko najviac sa v náročnej misii posunie odchod kvôli spúšťaniu rušňa

/** Násobky pre hru, null = správca výber vypol, hráči ho nevidia a server obtiažnosť neberie. */
function mytn_obtiaznosti() {
	$o = mytn_misie_moje()['obt'];
	return empty( $o['zap'] ) ? null : array_intersect_key( $o, MYTN_OBTIAZNOST ) + MYTN_OBTIAZNOST;
}

/** Pripravené misie z data/misie-zaklad*.json: každá sada sa pridá raz; čo správca neskôr zmaže alebo zmení, ostane podľa neho. */
const MYTN_MISIE_SADY = array( 1 => 'misie-zaklad.json', 2 => 'misie-zaklad-2.json', 3 => 'misie-kroky.json', 4 => 'misie-pripoj.json', 5 => 'misie-trat.json', 6 => 'misie-variacie.json', 7 => 'misie-skutocne.json', 8 => 'misie-karci.json', 9 => 'misie-tatry.json', 10 => 'misie-mikulas.json', 11 => 'misie-zvolen.json', 12 => 'misie-bunker.json', 13 => 'misie-zvolen-2.json', 14 => 'misie-futbal.json', 15 => 'misie-handlova.json', 16 => 'misie-cierna.json', 17 => 'misie-cadca.json', 20 => 'misie-drezina.json', 21 => 'misie-letiska.json', 29 => 'misie-letiska-2.json', 40 => 'misie-laznicky.json', 41 => 'misie-elektrina.json', 31 => 'misie-zachrana.json', 45 => 'misie-ocel.json', 52 => 'misie-menaren.json', 53 => 'misie-menaren-2.json', 46 => 'misie-mondi.json', 48 => 'misie-krmiva.json', 50 => 'misie-silo.json', 47 => 'misie-svit.json', 72 => 'misie-ladce.json', 49 => 'misie-pila.json', 73 => 'misie-cukrovar.json', 59 => 'misie-teplaren.json', 67 => 'misie-hricov.json', 55 => 'misie-kysak.json', 56 => 'misie-kostolany.json', 54 => 'misie-krompachy.json', 58 => 'misie-magnezitka.json', 57 => 'misie-rampova.json', 60 => 'misie-kosice-nakladna.json', 98 => 'misie-kosice-nakladna-2.json', 66 => 'misie-zilina.json', 78 => 'misie-vyhybkaren.json', 79 => 'misie-nove-mesto-silo.json', 68 => 'misie-srot.json', 70 => 'misie-strojarne.json', 85 => 'misie-vkostolany.json', 83 => 'misie-piestany.json', 65 => 'misie-prekladisko.json', 88 => 'misie-automobilka.json', 69 => 'misie-sklad-pb.json', 89 => 'misie-sladovna.json', 74 => 'misie-depa-trencin.json', 77 => 'misie-zlatovce-silo.json', 75 => 'misie-lieh.json', 76 => 'misie-hnojiva.json', 71 => 'misie-puchov.json', 87 => 'misie-tsk.json', 96 => 'misie-devinska.json', 62 => 'misie-turany.json', 64 => 'misie-sucany.json', 92 => 'misie-trafo.json', 63 => 'misie-varin.json', 61 => 'misie-opravovne.json', 93 => 'misie-pezinok.json', 80 => 'misie-trnava.json', 84 => 'misie-trnava-stroje.json', 86 => 'misie-trnava-sklo.json', 90 => 'misie-raca.json', 94 => 'misie-dynamitka.json', 95 => 'misie-teplaren-nm.json', 81 => 'misie-leopoldov.json', 82 => 'misie-vaznica.json' );

const MYTN_KROKY_BONUS = 1.25; // odmena za jazdu, keď hráč splní všetky kroky misie; to isté číslo ukazuje src/kroky.js
const MYTN_PREKAZKY    = array( 'xsrnka', 'xsneh01', 'strom', 'priecestie', 'vyluka', 'zachranna', 'clovek', 'lavina', 'kamene' ); // chyby a prekážky, ktoré v ľahkej misii nenastanú; rovnako src/obtiaznost.js


add_action( 'init', function () {
	$mam = get_option( 'mytn_misie_sady' ); // názvy načítaných súborov, aby na poradí vydania nezáležalo; staršia hra si pamätala len počet
	$mam = is_array( $mam ) ? $mam : array_slice( MYTN_MISIE_SADY, 0, (int) get_option( 'mytn_misie_zaklad', 0 ) );
	$nov = array_filter( array_diff( MYTN_MISIE_SADY, $mam ), fn( $f ) => is_file( MYTN_DIR . 'data/' . $f ) );
	if ( ! $nov ) {
		return;
	}
	update_option( 'mytn_misie_sady', array_values( array_merge( $mam, $nov ) ) );
	$o = mytn_misie_moje();
	foreach ( $nov as $f ) {
		$z = json_decode( (string) file_get_contents( MYTN_DIR . 'data/' . $f ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		if ( is_array( $z ) ) {
			$var          = (array) ( $z['var'] ?? array() );
			$pri          = (array) ( $z['pridaj'] ?? array() );
			$z            = mytn_misie_clean( $z );
			$o['hlavne'] += $z['hlavne'];
			$o['bocne']  += $z['bocne'];
			foreach ( $var as $id => $l ) { // variácie k misii, ktorá už je uložená; ostatné jej nastavenie sa nemení
				if ( isset( $o['hlavne'][ $id ] ) && empty( $o['hlavne'][ $id ]['var'] ) ) {
					$o['hlavne'][ $id ]['var'] = mytn_var_clean( $l, $o['hlavne'][ $id ]['druh'] );
				}
			}
			foreach ( $pri as $id => $l ) { // ďalšie variácie k tým, ktoré misia už má
				if ( isset( $o['hlavne'][ $id ] ) ) {
					$ma                        = (array) ( $o['hlavne'][ $id ]['var'] ?? array() );
					$l                         = mytn_var_clean( $l, $o['hlavne'][ $id ]['druh'] );
					$o['hlavne'][ $id ]['var'] = array_merge( $ma, array_values( array_filter( $l, fn( $v ) => ! in_array( $v['n'], array_column( $ma, 'n' ), true ) ) ) );
				}
			}
		}
	}
	update_option( 'mytn_misie_moje', $o, false );
} );

/** Misie sú už uložené v nastavení, zmena v data/ sa do nich sama nedostane. Raz opraví rýchlosti na úzkych koľajach; text, ktorý správca prepísal, ostane. */
add_action( 'init', function () {
	if ( get_option( 'mytn_misie_rychlost' ) ) {
		return;
	}
	update_option( 'mytn_misie_rychlost', 1 );
	$o = mytn_misie_moje();
	if ( isset( $o['hlavne']['hkor1']['t'] ) ) {
		$o['hlavne']['hkor1']['t'] = str_replace( 'Najviac 30 km/h.', 'Najviac 50 km/h, v oblúkoch menej.', $o['hlavne']['hkor1']['t'] );
	}
	if ( isset( $o['bocne']['xkar22'] ) && in_array( (int) ( $o['bocne']['xkar22']['lim'] ?? 0 ), array( 10, 20 ), true ) ) { // server uložil 10 z údajov ako 20, text ostal starý
		$o['bocne']['xkar22'] = array_replace( $o['bocne']['xkar22'], array( 'lim' => 20 ), array_map( fn( $t ) => str_replace( 'najviac 10 km/h', 'najviac 20 km/h', $t ), array_filter( array_intersect_key( $o['bocne']['xkar22'], array( 't' => 1, 'u' => 1 ) ), 'is_string' ) ) );
	}
	update_option( 'mytn_misie_moje', $o, false );
}, 12 ); // až po načítaní sád

/** Kratšie trasy misií (majiteľ 31. 12. 2026): $n = data/kratke-misie.json, id => pole => [ staré, nové ]. Mení len to, čo správca neupravil. */
function mytn_misie_skrat( $o, $n ) {
	$zmen = function ( $m, $p ) {
		foreach ( $p as $k => list( $stare, $nove ) ) {
			if ( ( $m[ $k ] ?? '' ) === $stare ) {
				$m[ $k ] = $nove;
			}
		}
		return $m;
	};
	foreach ( array( 'hlavne', 'bocne' ) as $g ) {
		foreach ( array_intersect_key( $n['polia'], (array) ( $o[ $g ] ?? array() ) ) as $id => $p ) {
			$o[ $g ][ $id ] = $zmen( $o[ $g ][ $id ], $p );
		}
	}
	foreach ( array_intersect_key( $n['var'], (array) ( $o['hlavne'] ?? array() ) ) as $id => $v ) {
		foreach ( (array) ( $o['hlavne'][ $id ]['var'] ?? array() ) as $i => $m ) {
			$o['hlavne'][ $id ]['var'][ $i ] = $zmen( $m, $v[ $m['n'] ?? '' ] ?? array() );
		}
	}
	return $o;
}

add_action( 'init', function () {
	$hotove = (array) get_option( 'mytn_misie_kratke', array() );
	$sady   = array_diff( array( 'hkarci1', 'hkarci5', 'hkor1', 'hbardotka' ), $hotove ); // každá sada zvlášť, Korytnička sa načíta až po zapnutí; hbardotka = všetky ostatné misie
	if ( ! $sady || ! get_option( 'mytn_karci_benzin' ) ) {
		return;
	}
	$o    = mytn_misie_moje();
	$sady = array_values( array_filter( $sady, fn( $id ) => isset( $o['hlavne'][ $id ] ) ) );
	$n    = $sady ? json_decode( (string) file_get_contents( MYTN_DIR . 'data/kratke-misie.json' ), true ) : null; // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( ! is_array( $n ) ) {
		return;
	}
	update_option( 'mytn_misie_kratke', array_merge( array_values( $hotove ), $sady ) );
	$moje = fn( $id ) => in_array( preg_match( '/^[hx]kor/', $id ) ? 'hkor1' : ( preg_match( '/^(hkarci[1-4]|xkar)/', $id ) ? 'hkarci1' : ( preg_match( '/^(hkarci|xlaz)/', $id ) ? 'hkarci5' : 'hbardotka' ) ), $sady, true );
	update_option( 'mytn_misie_moje', mytn_misie_skrat( $o, array( 'polia' => array_filter( $n['polia'], $moje, ARRAY_FILTER_USE_KEY ), 'var' => array_filter( $n['var'], $moje, ARRAY_FILTER_USE_KEY ) ) ), false );
}, 23 ); // až po prechode na benzín

/** Príbehy staníc do 15 minút (majiteľ 2. 1. 2027): data/kratke-pribehy.json z tools/skusky/misie-skrat.py, raz prepíše uložené misie. Čo správca upravil, ostáva. */
add_action( 'init', function () {
	if ( get_option( 'mytn_misie_kratke2' ) ) {
		return;
	}
	$o = mytn_misie_moje();
	$n = empty( $o['hlavne'] ) ? null : json_decode( (string) file_get_contents( MYTN_DIR . 'data/kratke-pribehy.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( ! is_array( $n ) || empty( $n['polia'] ) ) {
		return;
	}
	update_option( 'mytn_misie_kratke2', 1 );
	update_option( 'mytn_misie_moje', mytn_misie_skrat( $o, array( 'polia' => $n['polia'], 'var' => (array) ( $n['var'] ?? array() ) ) ), false );
}, 24 ); // po starších skráteniach

/** Udalosť s toaletou sa volala rovnako ako iná udalosť, „Čierny pasažier“; raz sa premenuje aj v uloženom nastavení. */
add_action( 'init', function () {
	if ( get_option( 'mytn_misie_mena' ) ) {
		return;
	}
	update_option( 'mytn_misie_mena', 1 );
	$o = mytn_misie_moje();
	if ( 'Čierny pasažier' === ( $o['bocne']['xrevizor']['n'] ?? '' ) ) {
		$o['bocne']['xrevizor']['n'] = 'Zamknutá toaleta';
		update_option( 'mytn_misie_moje', $o, false );
	}
}, 11 );

/** Výber obtiažnosti sa hráčom raz zapne aj tam, kde je v nastavení uložený ešte ako vypnutý; keď ho správca neskôr vypne, ostane vypnutý. */
add_action( 'init', function () {
	if ( get_option( 'mytn_misie_obt' ) ) {
		return;
	}
	update_option( 'mytn_misie_obt', 1 );
	$o = mytn_misie_moje();
	if ( empty( $o['obt']['zap'] ) ) {
		$o['obt']['zap'] = 1;
		update_option( 'mytn_misie_moje', $o, false );
	}
}, 12 );

/** Porucha vlaku nie je doplnková misia: „Horúce ložisko“ sa raz odstráni aj z uloženého nastavenia, v náročnej misii ho rieši src/poruchy.js. */
add_action( 'init', function () {
	if ( get_option( 'mytn_misie_por' ) ) {
		return;
	}
	update_option( 'mytn_misie_por', 1 );
	$o = mytn_misie_moje();
	unset( $o['bocne']['xkolesa'] );
	foreach ( $o['hlavne'] as $id => $h ) {
		$bez = fn( $l ) => array_values( array_diff( (array) $l, array( 'xkolesa' ) ) );
		if ( isset( $h['bocne'] ) ) {
			$o['hlavne'][ $id ]['bocne'] = $bez( $h['bocne'] );
		}
		foreach ( (array) ( $h['var'] ?? array() ) as $i => $v ) {
			if ( isset( $v['bocne'] ) ) {
				$o['hlavne'][ $id ]['var'][ $i ]['bocne'] = $bez( $v['bocne'] );
			}
		}
	}
	update_option( 'mytn_misie_moje', $o, false );
}, 13 );

/** Misie fariem, zlata a centrálnej banky idú raz za deň (majiteľ 31. 12.): raz sa to prepíše aj v uloženom nastavení, správca to potom môže v Misiách zmeniť. */
add_action( 'init', function () {
	if ( get_option( 'mytn_misie_den' ) ) {
		return;
	}
	update_option( 'mytn_misie_den', 1 );
	$o = mytn_misie_moje();
	foreach ( $o['hlavne'] as $id => $h ) {
		if ( preg_match( '/^h(farma|zlato|cban)\d+$/', (string) $id ) && 'vzdy' === ( $h['opak'] ?? 'vzdy' ) ) {
			$o['hlavne'][ $id ]['opak'] = 'den';
		}
	}
	update_option( 'mytn_misie_moje', $o, false );
}, 14 );

/** Číslo v rozsahu. */
function mytn_cislo( $v, $lo, $hi, $d = 0 ) {
	return is_numeric( $v ) ? max( $lo, min( $hi, (int) round( (float) $v ) ) ) : $d;
}

function mytn_text( $v, $n ) {
	return mb_substr( trim( sanitize_text_field( is_scalar( $v ) ? (string) $v : '' ) ), 0, $n );
}

/** Zoznam krátkych textov. */
function mytn_texty( $v, $max = 8 ) {
	$o = array();
	foreach ( is_array( $v ) ? array_slice( $v, 0, $max ) : array() as $t ) {
		$t = mytn_text( $t, 240 );
		if ( '' !== $t ) {
			$o[] = $t;
		}
	}
	return $o;
}

/** Index stanice podľa názvu, -1 = neznáma. */
function mytn_stanica_index( $n ) {
	static $o = array();
	$S = mytn_stanice_siet();
	$k = count( $S ); // zapnutím Korytničky staníc pribudne
	if ( ! isset( $o[ $k ] ) ) {
		$o[ $k ] = array();
		foreach ( $S as $i => $s ) {
			$o[ $k ][ $s[0] ] = $i;
		}
	}
	return $o[ $k ][ $n ] ?? -1;
}

/** Zoznam bočných misií k hlavnej, najviac päť. */
function mytn_bocne_zoznam( $l ) {
	return array_slice( array_values( array_unique( array_filter( array_map( 'strval', array_filter( (array) $l, 'is_scalar' ) ), fn( $k ) => (bool) preg_match( '/^[a-z0-9_]{2,16}$/', $k ) ) ) ), 0, 5 );
}

const MYTN_VAR_POCASIE = array( 'jasno', 'oblacno', 'zamracene', 'dazd', 'sneh', 'hmla', 'burka' );
const MYTN_VAR_MAX     = 7;

/** Typ jazdy podľa druhu vlaku; variácia smie druh zmeniť len v rámci neho. */
function mytn_druh_typ( $d ) {
	return in_array( $d, array( 'osobak', 'rychlik', 'ic', 'nocny' ), true ) ? 'osobny' : ( 'servis' === $d ? 'servis' : 'nakladny' );
}

/** Očistí variácie hlavnej misie: prázdna hodnota = rovnako ako v základnej misii. */
function mytn_var_clean( $l, $druh ) {
	$o = array();
	foreach ( is_array( $l ) ? array_slice( array_values( $l ), 0, MYTN_VAR_MAX ) : array() as $i => $s ) {
		if ( ! is_array( $s ) ) {
			continue;
		}
		$d    = (string) ( is_scalar( $s['druh'] ?? '' ) ? $s['druh'] ?? '' : '' );
		$zac  = mytn_text( $s['zac'] ?? '', 80 );
		$ciel = mytn_text( $s['ciel'] ?? '', 80 );
		$od   = empty( $s['kmod'] ) ? 0 : mytn_cislo( $s['kmod'], 3, 700 );
		$o[]  = array(
			'n'     => mytn_text( $s['n'] ?? '', 60 ) ?: 'Variácia ' . ( $i + 1 ),
			'druh'  => $d !== $druh && in_array( $d, MYTN_DRUHY_MISII, true ) && mytn_druh_typ( $d ) === mytn_druh_typ( $druh ) ? $d : '',
			'zac'   => mytn_stanica_index( $zac ) >= 0 ? $zac : '',
			'ciel'  => mytn_stanica_index( $ciel ) >= 0 ? $ciel : '',
			'kmod'  => $od,
			'kmdo'  => empty( $s['kmdo'] ) ? 0 : max( $od + 5, mytn_cislo( $s['kmdo'], 5, 800 ) ),
			'kedy'  => in_array( $s['kedy'] ?? '', array( 'den', 'noc' ), true ) ? $s['kedy'] : '',
			'poc'   => in_array( $s['poc'] ?? '', MYTN_VAR_POCASIE, true ) ? $s['poc'] : '',
			't'     => mytn_text( $s['t'] ?? '', 400 ),
			'z'     => mytn_text( $s['z'] ?? '', 300 ),
			'zz'    => mytn_text( $s['zz'] ?? '', 300 ),
			'bocne' => mytn_bocne_zoznam( $s['bocne'] ?? array() ),
		);
	}
	return $o;
}

/** Misia vo variácii $i (0 = základná). Peniaze a XP sa rátajú podľa druhu základnej misie, aby boli všetky variácie rovnocenné. To isté robí src/variacie.js. */
function mytn_hlavna_var( $m, $i ) {
	$v = $i > 0 ? ( $m['var'][ $i - 1 ] ?? null ) : null;
	if ( ! $v ) {
		return $m;
	}
	$z = $m['druh'];
	if ( $v['druh'] ) { // iný druh vlaku si rušeň a súpravu vyberie sám
		$m = array( 'rus' => '', 'supr' => '' ) + $m;
	}
	unset( $v['n'] );
	$m = array_filter( $v ) + $m;
	if ( $m['kmdo'] < $m['kmod'] + 5 ) {
		$m['kmdo'] = $m['kmod'] + 5;
	}
	return array( 'sadz' => $z ) + $m;
}

/** Očistí jednu hlavnú misiu, null = neplatná. */
function mytn_hlavna_clean( $s, $id = '' ) {
	$n = mytn_text( $s['nazov'] ?? '', 70 );
	$d = (string) ( $s['druh'] ?? '' );
	if ( '' === $n || ! in_array( $d, MYTN_DRUHY_MISII, true ) ) {
		return null;
	}
	$zac  = mytn_text( $s['zac'] ?? '', 80 );
	$ciel = mytn_text( $s['ciel'] ?? '', 80 );
	$zac  = mytn_stanica_index( $zac ) >= 0 ? $zac : '';
	$ciel = mytn_stanica_index( $ciel ) >= 0 ? $ciel : '';
	if ( '' !== $zac && $zac === $ciel && ! in_array( $id, array( 'hmon1', 'hspv3', 'hmag3', 'hsiz3', 'hvru4', 'htrn3', 'hnmt3' ), true ) ) { // tieto idú zo stanice do areálu závodu a späť; id je tu priamo, sada sa môže načítať skôr než includes/mondi.php
		return null;
	}
	$od = mytn_cislo( $s['kmod'] ?? 10, 3, 700, 10 );
	return array(
		'nazov'  => $n,
		'druh'   => $d,
		'zap'    => empty( $s['zap'] ) ? 0 : 1,
		'zac'    => $zac,
		'ciel'   => $ciel,
		'cez'    => '' !== $ciel ? array_values( array_filter( array_map( fn( $n ) => is_string( $n ) ? mytn_text( $n, 80 ) : '', array_slice( (array) ( $s['cez'] ?? array() ), 0, 4 ) ), fn( $n ) => '' !== $n && mytn_stanica_index( $n ) >= 0 ) ) : array(), // stanice, cez ktoré musí trasa ísť
		'kmod'   => $od,
		'kmdo'   => max( $od + 5, mytn_cislo( $s['kmdo'] ?? 60, 5, 800, 60 ) ),
		'co'     => mytn_text( $s['co'] ?? '', 40 ),
		'rus'    => substr( sanitize_key( (string) ( $s['rus'] ?? '' ) ), 0, 20 ),
		'supr'   => substr( sanitize_key( (string) ( $s['supr'] ?? '' ) ), 0, 40 ),
		'poc'    => in_array( $s['poc'] ?? '', MYTN_VAR_POCASIE, true ) ? $s['poc'] : '',
		't'      => mytn_text( $s['t'] ?? '', 450 ), // skrátené Príbehy staníc majú na konci vetu o mieste prevzatia
		'z'      => mytn_text( $s['z'] ?? '', 300 ),
		'eur'    => mytn_cislo( $s['eur'] ?? 0, 0, 100000 ),
		'xp'     => mytn_cislo( $s['xp'] ?? 0, 0, 20000 ),
		'uroven' => mytn_cislo( $s['uroven'] ?? 1, 1, 100, 1 ),
		'zz'     => mytn_text( $s['zz'] ?? '', 300 ),
		'nalada' => in_array( $s['nalada'] ?? '', array( 'pokojna', 'napinava' ), true ) ? $s['nalada'] : '',
		'kroky'  => empty( $s['kroky'] ) ? 0 : 1, // bočné misie idú po poradí ako kroky príbehu
		'opak'   => in_array( $s['opak'] ?? '', array( 'den', 'raz' ), true ) ? $s['opak'] : 'vzdy',
		'bocne'  => mytn_bocne_zoznam( $s['bocne'] ?? array() ),
		'var'    => mytn_var_clean( $s['var'] ?? array(), $d ),
	);
}

/** Očistí jednu bočnú misiu, null = neplatná. */
function mytn_bocna_clean( $k, $s ) {
	$n = mytn_text( $s['n'] ?? '', 60 );
	$t = mytn_text( $s['t'] ?? '', 300 );
	$c = mytn_texty( $s['konce'] ?? array() );
	if ( '' === $n || '' === $t || ! $c ) {
		return null;
	}
	$kde = in_array( $s['kde'] ?? '', array( 'trat', 'hned', 'brzda', 'areal' ), true ) ? $s['kde'] : 'stanica';
	$st  = 'stanica' === $kde ? mytn_text( $s['stan'] ?? '', 80 ) : '';
	$o   = array(
		'n'      => $n,
		'zap'    => empty( $s['zap'] ) ? 0 : 1,
		'v'      => in_array( $s['v'] ?? '', array( 'os', 'nak' ), true ) ? $s['v'] : 'vs',
		'kto'    => mytn_text( $s['kto'] ?? '', 40 ) ?: 'Výpravca',
		'tim'    => in_array( $s['tim'] ?? '', array( 'policia', 'zachranka', 'hasici', 'colnici' ), true ) ? $s['tim'] : '',
		'kde'    => $kde,
		'stan'   => mytn_stanica_index( $st ) >= 0 ? $st : '',
		'stoj'   => mytn_cislo( $s['stoj'] ?? 20, 5, 300, 20 ),
		'do'     => isset( $s['do'] ) && is_numeric( $s['do'] ) ? mytn_cislo( $s['do'], 0, 1800 ) : null,
		'lim'    => empty( $s['lim'] ) ? 0 : mytn_cislo( $s['lim'], 20, 200 ),
		'plyn'   => empty( $s['plyn'] ) ? 0 : 1,
		'rych'   => empty( $s['rych'] ) ? 0 : 1,
		't'      => $t,
		'u'      => mytn_text( $s['u'] ?? '', 200 ),
		'stoji'  => mytn_text( $s['stoji'] ?? '', 160 ) ?: 'Čakaj, kým nebude hotovo.',
		'konce'  => $c,
		'konceB' => array(),
		'volba'  => null,
		'dalej'  => null,
		'eur'    => mytn_cislo( $s['eur'] ?? 0, 0, 20000 ),
		'xp'     => mytn_cislo( $s['xp'] ?? 0, 0, 5000 ),
		'body'   => mytn_cislo( $s['body'] ?? 0, 0, 500 ),
		'vaha'   => mytn_cislo( $s['vaha'] ?? 2, 0, 5, 2 ),
		'uroven' => mytn_cislo( $s['uroven'] ?? 1, 1, 100, 1 ),
	);
	if ( isset( $s['chyba'] ) ) { // 1 = chyba alebo prekážka, ktorá sa nedá odmietnuť (src/chyby.js), 0 = dobrovoľná bočná misia
		$o['chyba'] = empty( $s['chyba'] ) ? 0 : 1;
	}
	$v = $s['volba'] ?? null; // otázka, [tlačidlo, sekundy navyše, vyššia odmena], [tlačidlo]
	if ( is_array( $v ) && isset( $v[1][0], $v[2][0] ) && '' !== mytn_text( $v[0] ?? '', 200 ) && '' !== mytn_text( $v[1][0], 40 ) && '' !== mytn_text( $v[2][0], 40 ) ) {
		$o['volba']  = array( mytn_text( $v[0], 200 ), array( mytn_text( $v[1][0], 40 ), mytn_cislo( $v[1][1] ?? 20, 5, 120, 20 ), 1 ), array( mytn_text( $v[2][0], 40 ) ) );
		$o['konceB'] = mytn_texty( $s['konceB'] ?? array() );
	}
	$d = $s['dalej'] ?? null; // druhá časť v ďalšej stanici
	if ( is_array( $d ) && ( 'stanica' === $kde || ! empty( $d['spat'] ) ) ) { // spat = návrat do stanice za vlakom
		$o['dalej'] = array( 'u' => mytn_text( $d['u'] ?? '', 200 ) ?: 'Odovzdaj zásielku.', 'stoj' => mytn_cislo( $d['stoj'] ?? 15, 5, 300, 15 ), 'stoji' => mytn_text( $d['stoji'] ?? '', 160 ) ?: 'Čakaj, kým nebude hotovo.', 't' => mytn_text( $d['t'] ?? '', 300 ) ?: 'Naložené. Odovzdajte v ďalšej stanici na trati.' ) + ( empty( $d['spat'] ) ? array() : array( 'spat' => 1 ) );
	}
	return $o;
}

/** Očistí celé nastavenie z formulára. */
function mytn_misie_clean( $in ) {
	$o = array( 'hlavne' => array(), 'bocne' => array(), 'druhy' => array() );
	foreach ( is_array( $in['hlavne'] ?? null ) ? array_slice( $in['hlavne'], 0, 400, true ) : array() as $k => $s ) {
		$m = is_array( $s ) && preg_match( '/^h[a-z0-9]{4,11}$/', (string) $k ) ? mytn_hlavna_clean( $s, (string) $k ) : null;
		if ( $m ) {
			$o['hlavne'][ $k ] = $m;
		}
	}
	foreach ( is_array( $in['bocne'] ?? null ) ? array_slice( $in['bocne'], 0, 1000, true ) : array() as $k => $s ) {
		$m = is_array( $s ) && ( isset( MYTN_UDALOSTI[ $k ] ) || preg_match( '/^x[a-z0-9]{4,11}$/', (string) $k ) ) ? mytn_bocna_clean( $k, $s ) : null;
		if ( $m ) {
			$o['bocne'][ $k ] = $m;
		}
	}
	foreach ( MYTN_DRUHY_MISII as $d ) {
		if ( is_array( $in['druhy'][ $d ] ?? null ) ) {
			$z = MYTN_MISIE[ $d ];
			$r = $in['druhy'][ $d ];
			$n = array( 'eur' => mytn_cislo( $r['eur'] ?? $z[0], 0, 500, $z[0] ), 'xp' => mytn_cislo( $r['xp'] ?? $z[1], 0, 500, $z[1] ), 'zap' => empty( $r['zap'] ) ? 0 : 1 );
			if ( $n !== array( 'eur' => $z[0], 'xp' => $z[1], 'zap' => 1 ) ) {
				$o['druhy'][ $d ] = $n;
			}
		}
	}
	$r = is_array( $in['obt'] ?? null ) ? $in['obt'] : array();
	$o['obt'] = array( 'zap' => empty( $r['zap'] ) ? 0 : 1 );
	foreach ( MYTN_OBTIAZNOST as $k => $n ) {
		$o['obt'][ $k ] = is_numeric( $r[ $k ] ?? null ) ? round( max( 0.5, min( 10, (float) $r[ $k ] ) ), 1 ) : $n;
	}
	return $o;
}

/** Sadzby druhu: € za km, XP za km, priemerná rýchlosť. */
function mytn_misia_druh( $d ) {
	$z = MYTN_MISIE[ $d ];
	$m = mytn_misie_moje()['druhy'][ $d ] ?? null;
	return $m ? array( (int) $m['eur'], (int) $m['xp'], $z[2] ) : $z;
}

/** Bočná misia pre server: XP, €, body, najmenej sekúnd, je vlastná, úroveň; null = neexistuje alebo je vypnutá. */
function mytn_udalost_def( $k ) {
	$z = MYTN_UDALOSTI[ $k ] ?? null;
	$m = mytn_misie_moje()['bocne'][ $k ] ?? null;
	if ( ! $m ) {
		return $z ? array( $z[0], $z[1], $z[2], $z[3], false, 1 ) : null;
	}
	return empty( $m['zap'] ) ? null : array( (int) $m['xp'], (int) $m['eur'], (int) $m['body'], max( 5, ( $m['dalej'] ? (int) $m['dalej']['stoj'] : (int) $m['stoj'] ) - 2 ), ! $z, (int) $m['uroven'] );
}

/** Hlavné misie, ktoré sa dajú hrať: uložené v administrácii a misie dňa (includes/misie-dna.php). Na ukladanie nastavenia slúži mytn_misie_moje(). */
function mytn_misie_hlavne() {
	return mytn_misie_moje()['hlavne'] + ( function_exists( 'mytn_dna_platne' ) ? mytn_dna_platne() : array() );
}

/** Úlohy, ktoré má hráč v misii s krokmi splniť: poradie v misii => kľúč úlohy. Prázdne = misia kroky nemá. */
function mytn_misia_kroky( $d ) {
	$m = empty( $d['vl'] ) ? null : ( mytn_misie_hlavne()[ $d['vl'] ] ?? null );
	return empty( $m['kroky'] ) ? array() : array_filter( mytn_hlavna_var( $m, (int) ( $d['va'] ?? 0 ) )['bocne'], fn( $k ) => mytn_udalost_def( $k ) && ! ( 'lahka' === ( $d['ob'] ?? '' ) && in_array( $k, MYTN_PREKAZKY, true ) ) );
}

/** Je úloha nesplneným krokom rozbehnutej misie? Vráti array( riadok misie, jej údaje, poradie ) alebo null. */
function mytn_misia_krok( $uid, $typ ) {
	global $wpdb;
	$m = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' ORDER BY id DESC LIMIT 1", $uid ) ); // phpcs:ignore WordPress.DB
	$d = $m ? json_decode( (string) $m->data, true ) : null;
	foreach ( is_array( $d ) ? mytn_misia_kroky( $d ) : array() as $i => $k ) {
		if ( $k === $typ && ! ( (int) ( $d['kr'] ?? 0 ) >> $i & 1 ) ) {
			return array( $m, $d, $i );
		}
	}
	return null;
}

/** Kedy hráč naposledy splnil vlastné hlavné misie: id => čas v sekundách. */
function mytn_hlavne_hotove( $uid ) {
	global $wpdb;
	$o = array();
	if ( $uid && array_filter( mytn_misie_hlavne(), fn( $m ) => 'vzdy' !== $m['opak'] ) ) {
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT data, koniec FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'hotova' AND data LIKE %s ORDER BY id", $uid, '%"vl":"%' ) ) as $r ) { // phpcs:ignore WordPress.DB
			$d = json_decode( $r->data, true );
			if ( ! empty( $d['vl'] ) && empty( $d['nz'] ) ) { // nz = misia pre dvoch sa nezapísala, dá sa ísť hneď znova
				$o[ $d['vl'] ] = (int) ( $r->koniec / 1000 );
			}
		}
	}
	return $o;
}

/** Dá sa misia hrať znova? */
function mytn_hlavna_volna( $m, $kedy ) {
	return 'vzdy' === $m['opak'] || ! $kedy || ( 'den' === $m['opak'] && wp_date( 'Ymd', $kedy ) !== wp_date( 'Ymd' ) );
}

/** Overí prijatie vlastnej hlavnej misie; vráti misiu alebo WP_Error. */
function mytn_hlavna_over( $uid, $id, $druh, $z, $c, $km, $va = 0 ) {
	$m  = mytn_misie_hlavne()[ $id ] ?? null;
	$zl = fn( $t ) => new WP_Error( 'misia', $t, array( 'status' => 409 ) );
	$m  = $m && $va && ! isset( $m['var'][ $va - 1 ] ) ? null : ( $m ? mytn_hlavna_var( $m, $va ) : null );
	if ( ! $m || empty( $m['zap'] ) || $m['druh'] !== $druh || ( $m['zac'] && mytn_stanica_index( $m['zac'] ) !== $z ) || ( $m['ciel'] && mytn_stanica_index( $m['ciel'] ) !== $c ) || ( ! $m['ciel'] && ( $km < $m['kmod'] * 0.45 || $km > $m['kmdo'] * 1.4 ) ) ) {
		return $zl( 'Táto misia sa medzitým zmenila. Obnov stránku a vyber ju znova.' );
	}
	if ( mytn_profil( $uid )['uroven'] < $m['uroven'] ) {
		return $zl( 'Táto misia je od úrovne ' . $m['uroven'] . '.' );
	}
	$pre = ( function_exists( 'mytn_karci_preco' ) ? mytn_karci_preco( $uid, $id ) : '' ) ?: mytn_drez_preco( $uid, $id );
	$pre = '' === $pre && function_exists( 'mytn_opravar_sam' ) ? mytn_opravar_sam( $uid, $id, (int) round( microtime( true ) * 1000 ) ) : $pre;
	$pre = (string) apply_filters( 'mytn_misia_preco', (string) $pre, $uid, (string) $id );
	if ( $pre ) {
		return $zl( $pre );
	}
	if ( mytn_mj_viazana( $id ) ) { // misia areálu: vlastníctvo a denný limit stráži includes/misie-majetok.php
		$pre = mytn_mj_preco( $uid, $id );
		return $pre ? $zl( $pre ) : ( mytn_mj_vlastnik( $uid, $id ) !== (int) $uid ? array( 'op' => 1 ) : array() ) + $m; // pozvanému sa platí celá odmena vždy
	}
	if ( ! mytn_hlavna_volna( $m, mytn_hlavne_hotove( $uid )[ $id ] ?? 0 ) ) {
		if ( mytn_spol_znova( $uid, (int) round( microtime( true ) * 1000 ) ) ) { // pozvali ho: ide znova za celú odmenu
			return array( 'op' => 1 ) + $m;
		}
		return $zl( 'raz' === $m['opak'] ? 'Túto misiu si už splnil.' : 'Túto misiu si dnes už splnil, skús ju zajtra.' );
	}
	return $m;
}

/** Ktorú variáciu mal hráč pri ktorej misii naposledy: id => poradie, aby sa hneď nezopakovala. */
function mytn_var_posledne( $uid ) {
	global $wpdb;
	$o = array();
	if ( $uid && array_filter( mytn_misie_moje()['hlavne'], fn( $m ) => ! empty( $m['var'] ) ) ) {
		foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND data LIKE %s ORDER BY id DESC LIMIT 200", $uid, '%"vl":"%' ) ) as $r ) { // phpcs:ignore WordPress.DB
			$d = json_decode( (string) $r, true );
			if ( ! empty( $d['vl'] ) ) {
				$o += array( $d['vl'] => (int) ( $d['va'] ?? 0 ) );
			}
		}
	}
	return $o;
}

/** Nastavenie pre hru: bez vypnutých hlavných misií, so splnenými misiami hráča. */
function mytn_misie_cfg() {
	$o = mytn_misie_moje();
	$l = array();
	$D = function_exists( 'mytn_dna_dnes' ) ? mytn_dna_dnes() : array(); // misie dňa
	$h = mytn_spol_znova( get_current_user_id(), (int) round( microtime( true ) * 1000 ) ) ? array() : mytn_hlavne_hotove( get_current_user_id() ); // pozvaný vodič smie aj misie, ktoré dnes už mal
	$S = mytn_mj_hrac( get_current_user_id() );
	foreach ( $o['hlavne'] + $D as $k => $m ) {
		if ( ! empty( $m['zap'] ) && '' === (string) apply_filters( 'mytn_misia_preco', function_exists( 'mytn_karci_preco' ) ? mytn_karci_preco( get_current_user_id(), (string) $k ) : '', get_current_user_id(), (string) $k ) && '' === mytn_drez_preco( get_current_user_id(), (string) $k, true ) && ( mytn_mj_viazana( $k ) ? '' === mytn_mj_preco( get_current_user_id(), $k, $S ) : mytn_hlavna_volna( $m, $h[ $k ] ?? 0 ) ) ) {
			$l[] = array( 'id' => (string) $k, 'eur' => (int) apply_filters( 'mytn_misia_eur', (int) $m['eur'], get_current_user_id(), (string) $k ) ) + ( in_array( (string) $k, MYTN_ELEKTRAREN, true ) ? array( 'mim' => 1 ) : array() ) + $m; // mim = mimoriadny vlak, neberie cestujúcich (src/elektrikari.js)
		}
	}
	return array( 'hlavne' => $l, 'bocne' => (object) $o['bocne'], 'druhy' => (object) $o['druhy'], 'obt' => mytn_obtiaznosti(), 'dlha' => mytn_dlha_pasma(), 'posl' => (object) mytn_var_posledne( get_current_user_id() ), 'drez' => mytn_drez_cfg( get_current_user_id() ), 'vyk' => function_exists( 'mytn_vykres_cfg' ) ? mytn_vykres_cfg( get_current_user_id() ) : null, 'para' => function_exists( 'mytn_para_cfg' ) ? mytn_para_cfg( get_current_user_id() ) : null, 'kocka' => function_exists( 'mytn_kocka_cfg' ) ? mytn_kocka_cfg( get_current_user_id() ) : null, 'bm' => mytn_bm_cfg( get_current_user_id() ) );
}
