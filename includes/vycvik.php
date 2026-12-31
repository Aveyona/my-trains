<?php
/**
 * My Trains: výcvik rušňovodiča. Poradie je podľa vyhlášky 245/2010 Z. z.: učivo po okruhoch s testom po každom, prax, písomná, ústna a praktická skúška.
 * Učivo a otázky sú v data/vycvik/*.txt (popis zápisu je v odovzdanie/vycvik.md), stav hráča v user meta mytn_vycvik:
 * c = kapitola => koľko častí prečítal, r = kedy začal čítať poslednú časť, t = kapitola => array( najlepší výsledok v %, pokusy ), q = rozbehnutý test,
 * n = neúspechy na záverečnej skúške, pis a ust = čas úspešnej časti, j = od kedy beží skúšobná jazda, jm = 1, keď musí začať vo Vrútkach, jp = zápis o poslednej jazde, ok = kedy získal preukaz.
 * Kurz výpravcu (kz = 'v') má učivo v data/vycvik/vypravca/*.txt, stav v mytn_vypravca a namiesto jazdy skúšku na cvičnom pulte (includes/vycvik-pult.php); cv = kedy zvládol cvičenie na pulte.
 * Kurz sprievodcu (kz = 's') má učivo v data/vycvik/sprievodca/*.txt a stav v mytn_sprievodca: krátke lekcie, kolok a jeden test, po ňom hneď preukaz. Oprávnenie zisťuje mytn_sprievodca_ma().
 * Kurz parného rušňa (kz = 'p') má učivo v data/vycvik/para/*.txt a stav v mytn_parny: dobrovoľný, zadarmo, nič neodomyká ani nezamyká. Je krátky ako kurz sprievodcu, navyše má cvičenia v kabíne (MYTN_VY_CVICP).
 * Preskúšanie (kz = 'x') po pozitívnej dychovej skúške má to isté učivo ako kurz rušňovodiča a stav v mytn_preskusanie: písomný test a ústna skúška, zadarmo a koľkokrát treba (includes/dychova-skuska.php).
 * kolok = kedy zaplatil poplatok za záverečnú skúšku; po treťom neúspechu sa vynuluje a platí sa znova.
 * Zámok misií pre hráčov bez výcviku je v nastavení mytn_vycvik_nast a pri prvom spustení sa zapne pre nových hráčov. Kto výcvik dokončí, má všetky oprávnenia vždy.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VY_PRAH    = 0.8; // podiel správnych odpovedí; vyhláška percentá neuvádza, je to náš odhad
const MYTN_VY_TEST    = 7; // otázok v teste po kapitole
const MYTN_VY_PISOM   = 30; // otázok v záverečnom teste
const MYTN_VY_CAS     = 1800000; // ms na záverečný test
const MYTN_VY_PISOMV  = array( 20, 1200000 ); // kurz výpravcu: otázok a ms v záverečnom teste
const MYTN_VY_USTNA   = array( 3, 2 ); // situácií na ústnej skúške a koľko musí byť bez chyby
const MYTN_VY_POKUSY  = 3; // prvý pokus a dva opravné, potom sa opakujú testy po kapitolách
const MYTN_VY_PRAX    = array( 3, 60, 60 ); // splnených misií, bodov v každej a km spolu, kým smie na skúšobnú jazdu
const MYTN_VY_KOLOKV  = 77; // € za skúšku výpravcu (určil majiteľ)
const MYTN_VY_KOLOK   = 66; // € za záverečnú skúšku (určil majiteľ), mení sa v administrácii; platí na prvý pokus a dva opravné
const MYTN_VY_SPR     = array( 12, 600000, 20 ); // kurz sprievodcu: otázok a ms v teste, kolok v €; platí na prvý pokus a dva opravné
const MYTN_VY_MIESTO  = 'Vrútky'; // stanica skúšobnej komisie, odtiaľ začína skúšobná jazda
const MYTN_VY_JAZDA   = array( 10, 75 ); // skúšobná jazda: najmenej km a bodov
const MYTN_VY_STARI   = 1798602000; // 30. 12. 2026 4:40 slovenského času (UTC sekundy), spustenie povinného výcviku; kto mal účet skôr, výcvik nepotrebuje
const MYTN_VY_CVIC    = array( 'o' => 8, 'r' => 25, 'z' => 30, 'b' => 40, 's' => 8 ); // cvičné jazdenie (CVICENIA v src/vycvik.js) => najmenej sekúnd, skôr sa splniť nedá
const MYTN_VY_CVICP   = array( 'k' => 10, 'p' => 40, 'j' => 100 ); // cvičenia na parnom rušni (CVICENIA_P v src/vycvik.js), k cvičnému rušňu sa nerátajú
const MYTN_VY_RUSEN   = '742'; // cvičný rušeň zadarmo za celý výcvik (želanie majiteľa, rad vybral koordinátor)
const MYTN_VY_KURZY   = array( 'r' => array( '', 'mytn_vycvik' ), 'v' => array( 'vypravca/', 'mytn_vypravca' ), 's' => array( 'sprievodca/', 'mytn_sprievodca' ), 'p' => array( 'para/', 'mytn_parny' ), 'x' => array( '', 'mytn_preskusanie' ) ); // kurz => priečinok s učivom, user meta
const MYTN_VY_SLOVO   = 130; // ms na slovo, rýchlejšie sa časť nedá označiť za prečítanú

require_once __DIR__ . '/vycvik-pult.php';

function mytn_vycvik_teraz() {
	return (int) round( microtime( true ) * 1000 );
}

/** Učivo: kapitola => array( n, h, b, z, c => array( array( nadpis, riadky ) ), o => array( array( otázka, obrázok, správna, ostatné ) ), u => array( array( zadanie, kroky ) ) ). */
function mytn_vycvik_ucivo( $kz = 'r' ) {
	static $V = array();
	if ( isset( $V[ $kz ] ) ) {
		return $V[ $kz ];
	}
	$K = array();
	$k = '';
	$r = ''; // čo sa práve číta: '' text, 'o' otázka, 'u' zoradenie
	foreach ( glob( MYTN_DIR . 'data/vycvik/' . MYTN_VY_KURZY[ $kz ][0] . '*.txt' ) as $f ) {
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
				preg_match( '/^\? (?:\[([\w-]+)\] )?(.+)$/u', $x, $m );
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
	$V[ $kz ] = $K;
	return $K;
}

/** Stav hráča v kurze: 'r' = rušňovodič, 'v' = výpravca, 's' = sprievodca, 'p' = parný rušeň. */
function mytn_vycvik( $uid, $kz = 'r' ) {
	$s = json_decode( (string) get_user_meta( $uid, MYTN_VY_KURZY[ $kz ][1], true ), true );
	return array( 'kz' => $kz ) + ( is_array( $s ) ? $s : array() ) + array( 'c' => array(), 'r' => 0, 't' => array(), 'q' => null, 'n' => 0, 'pis' => 0, 'ust' => 0, 'j' => 0, 'jp' => null, 'cv' => 0, 'kolok' => 0, 'ok' => 0, 'tr' => array(), 'tz' => null );
}

/** Krátky kurz: lekcie bez testov po kapitolách a jeden test na konci. */
function mytn_vycvik_kratky( $kz ) {
	return 's' === $kz || 'p' === $kz;
}

function mytn_vycvik_uloz( $uid, $s ) {
	update_user_meta( $uid, MYTN_VY_KURZY[ $s['kz'] ?? 'r' ][1], wp_slash( wp_json_encode( $s ) ) );
}

/** Dokončil hráč výcvik? Potom má všetky oprávnenia. */
function mytn_vycvik_ma( $uid ) {
	return mytn_vycvik( $uid )['ok'] > 0;
}

/** Smie hráč pracovať vo vlaku ako sprievodca? */
function mytn_sprievodca_ma( $uid ) {
	return $uid && mytn_vycvik( $uid, 's' )['ok'] > 0;
}

// ---------------------------------------------------------------- cvičný rušeň

/** Číslo vozidla v garáži, ktoré hráč dostal za výcvik, alebo 0. Nedá sa predať. */
function mytn_cvicny_rusen( $uid ) {
	return (int) get_user_meta( $uid, 'mytn_cvicny_rusen', true );
}

/** Ako ďaleko je hráč k cvičnému rušňu: array( prečítané strany, všetky strany, splnené cvičenia, všetky cvičenia ). */
function mytn_cvicny_postup( $s ) {
	$a = 0;
	$b = 0;
	foreach ( mytn_vycvik_ucivo() as $k => $c ) {
		$b += count( $c['c'] );
		$a += min( count( $c['c'] ), (int) ( $s['c'][ $k ] ?? 0 ) );
	}
	return array( $a, $b, count( array_filter( array_intersect_key( $s['tr'], MYTN_VY_CVIC ) ) ), count( MYTN_VY_CVIC ) );
}

/** Kto prečítal celé učivo, zvládol cvičné jazdenie a má preukaz, dostane raz cvičný rušeň. Na poradí nezáleží. Vráti true, keď ho dostal práve teraz. */
function mytn_cvicny_daj( $uid ) {
	global $wpdb;
	$s = mytn_vycvik( $uid );
	$p = mytn_cvicny_postup( $s );
	$c = mytn_cennik()['r'][ MYTN_VY_RUSEN ] ?? null;
	if ( ! $s['ok'] || $p[0] < $p[1] || $p[2] < $p[3] || ! $c || mytn_cvicny_rusen( $uid ) ) {
		return false;
	}
	$raz = 'cvicny-rusen-' . (int) $uid; // jedinečný kľúč: aj z viacerých požiadaviek naraz uspeje jedna
	if ( ! mytn_pohyb( $uid, 0, 'vozidlo', 'Cvičný rušeň ' . MYTN_VY_RUSEN . ' za výcvik', $raz ) ) {
		return false;
	}
	if ( ! $wpdb->insert( $wpdb->prefix . 'mytn_garaz', array( 'user_id' => $uid, 'rusen' => 1, 'typ' => MYTN_VY_RUSEN, 'cena' => $c['c'], 'cas' => time(), 'data' => '{}' ), array( '%d', '%d', '%s', '%d', '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->prefix}mytn_pohyby WHERE raz = %s", $raz ) ); // phpcs:ignore WordPress.DB -- skúsi sa to znova nabudúce
		return false;
	}
	update_user_meta( $uid, 'mytn_cvicny_rusen', (int) $wpdb->insert_id );
	mytn_rv_zapis( $uid, 0, 'cvicnyrusen', 'Za celý výcvik si dostal cvičný rušeň ' . MYTN_VY_RUSEN . ' „Kocúr“. Nájdeš ho v Depe medzi svojimi vozidlami. Predať sa nedá.' );
	return true;
}

// ---------------------------------------------------------------- zámok misií

/** zap = zámok platí, stari = účty založené pred spustením povinného výcviku ho nepotrebujú, od = kedy bol zámok zapnutý. */
function mytn_vycvik_nast() {
	$n = get_option( 'mytn_vycvik_nast' );
	if ( ! is_array( $n ) ) { // prvé spustenie: zámok platí pre nových hráčov (rozhodol majiteľ 30. 12. 2026), kto mal účet skôr, výcvik nepotrebuje
		$n = array( 'zap' => 1, 'stari' => 1, 'od' => mytn_vycvik_teraz(), 'vypr' => 1 );
		update_option( 'mytn_vycvik_nast', $n, true );
	}
	return ( is_array( $n ) ? $n : array() ) + array( 'zap' => 0, 'stari' => 1, 'od' => 0, 'vypr' => 0, 'kolok' => MYTN_VY_KOLOK, 'kolokv' => MYTN_VY_KOLOKV );
}

/** Kolok za záverečnú skúšku kurzu v €. */
function mytn_vycvik_kolok( $kz ) {
	if ( 'p' === $kz || 'x' === $kz ) {
		return 0;
	}
	return 's' === $kz ? (int) get_option( 'mytn_sprievodca_kolok', MYTN_VY_SPR[2] ) : (int) mytn_vycvik_nast()[ 'v' === $kz ? 'kolokv' : 'kolok' ];
}

/** Čo znamená osvedčenie výpravcu pre Riadenie premávky (nastavenie vypr: 0 = nič, 1 = stačí namiesto XP, 2 = treba ho aj XP): 1 = môže hneď, -1 = nemôže, 0 = rozhodnú XP. */
function mytn_vycvik_riadenie( $uid ) {
	$n = (int) mytn_vycvik_nast()['vypr'];
	if ( ! $n || ! $uid ) {
		return 0;
	}
	$ma = mytn_vycvik( $uid, 'v' )['ok'] > 0;
	return 1 === $n ? (int) $ma : ( $ma ? 0 : -1 );
}

/** Mal hráč účet už pred spustením povinného výcviku? Rozhoduje len dátum registrácie zo servera (user_registered, UTC), nie jazdy, XP ani peniaze, preto sa oslobodenie nedá získať dodatočne. */
function mytn_vycvik_stary( $uid ) {
	$u = $uid ? get_userdata( $uid ) : null;
	return $u && (int) strtotime( ( $u->user_registered ?? '' ) . ' UTC' ) < MYTN_VY_STARI;
}

/** Má hráč misie zamknuté, kým nedokončí výcvik? */
function mytn_vycvik_zamok( $uid ) {
	$n = mytn_vycvik_nast();
	if ( ! $n['zap'] || mytn_vycvik_ma( $uid ) || ( function_exists( 'mytn_testeri' ) && in_array( (int) $uid, array_map( 'intval', (array) mytn_testeri() ), true ) ) ) {
		return false;
	}
	return ! $n['stari'] || ! mytn_vycvik_stary( $uid );
}

/** null, keď výcvik jazde nebráni. Bez preukazu ostávajú cvičné jazdy: osobné vlaky a servis trate. */
function mytn_vycvik_chyba( $uid, $druh ) {
	if ( in_array( $druh, MYTN_TB_SMIE, true ) || ! mytn_vycvik_zamok( $uid ) ) {
		return null;
	}
	return new WP_Error( 'vycvik', 'Na tento vlak potrebuješ preukaz rušňovodiča. Získaš ho v časti Výcvik. Dovtedy môžeš viesť osobné vlaky, opravovať trať a jazdiť voľne.', array( 'status' => 403 ) );
}

/** Do profilu hráča: ok = kedy získal preukaz, zam = misie sú zamknuté, j = beží skúšobná jazda, jst = z ktorej stanice musí začať ('' = z hociktorej), spr = smie robiť sprievodcu. */
function mytn_vycvik_profil( $uid ) {
	$s = mytn_vycvik( $uid );
	return array( 'ok' => (int) $s['ok'], 'zam' => mytn_vycvik_zamok( $uid ), 'j' => $s['j'] > 0, 'jst' => $s['j'] > 0 && ! empty( $s['jm'] ) ? MYTN_VY_MIESTO : '', 'spr' => mytn_sprievodca_ma( $uid ) );
}

// ---------------------------------------------------------------- prax a skúšobná jazda

/** Cvičné jazdy: array( dobrých misií, km ). */
function mytn_vycvik_prax( $uid ) {
	global $wpdb;
	$r = $wpdb->get_row( $wpdb->prepare( "SELECT COUNT(*) n, SUM(km) km FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'hotova' AND hod >= %d AND druh NOT IN ('posun','preteky')", $uid, MYTN_VY_PRAX[1] ) ); // phpcs:ignore WordPress.DB
	return array( $r ? (int) $r->n : 0, $r ? (int) $r->km : 0 );
}

/** Začala sa misia v stanici komisie? Kto sa prihlásil ešte pred presunom skúšok (bez jm), smie začať kdekoľvek. */
function mytn_vycvik_miesto( $s, $m ) {
	return empty( $s['jm'] ) || MYTN_VY_MIESTO === ( mytn_stanice_siet()[ (int) $m->zac ][0] ?? '' );
}

/** Dá sa misia $m uznať ako skúšobná jazda? Vráti dôvod, prečo nie, alebo ''. */
function mytn_vycvik_nevhodna( $s, $m, $ob ) {
	if ( 'osobak' !== $m->druh ) {
		return 'skúša sa na osobnom vlaku';
	}
	if ( ! mytn_vycvik_miesto( $s, $m ) ) {
		return 'skúšobná jazda začína v stanici ' . MYTN_VY_MIESTO;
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
	$z = (int) ( $hod['c']['zastavky'] ?? 0 ) / 8; // zrážka je 8 bodov za zastávku, najviac 24
	if ( $z > 0 ) {
		$zle[] = $z < 2 ? 'vlak nezastavil v jednej predpísanej stanici' : 'vlak nezastavil v ' . ( $z < 3 ? 'dvoch' : 'troch alebo viacerých' ) . ' predpísaných staniciach';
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
	if ( $z['ok'] ) {
		mytn_cvicny_daj( $uid );
	}
	return $z;
}

/** Neúspech na záverečnej skúške. Po dvoch opravných pokusoch treba zopakovať testy po kapitolách, učivo ostáva prečítané. */
function mytn_vycvik_neuspech( $s ) {
	if ( 'x' === $s['kz'] ) { // preskúšanie sa dá opakovať bez obmedzenia
		return $s;
	}
	if ( ++$s['n'] >= MYTN_VY_POKUSY ) {
		$s = array( 't' => array(), 'n' => 0, 'pis' => 0, 'ust' => 0, 'kolok' => 0 ) + $s;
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
	$m = $wpdb->get_row( $wpdb->prepare( "SELECT km, zac FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'havaria' AND druh = 'osobak' AND start >= %d ORDER BY id DESC LIMIT 1", $uid, $s['j'] ) ); // phpcs:ignore WordPress.DB
	if ( $m && mytn_vycvik_miesto( $s, $m ) ) { // nehoda na inom vlaku skúšku neruší
		mytn_vycvik_zapis( $uid, $s, array( 'ok' => false, 't' => mytn_vycvik_teraz(), 'b' => 0, 'c' => (object) array(), 'mes' => 0, 'km' => (int) $m->km, 'zle' => array( 'zavinená nehoda' ) ) );
	}
}

// ---------------------------------------------------------------- testy

/** Zamieša možnosti a vráti otázku pre hru; kľúč s poradím ostáva na serveri. */
function mytn_vycvik_priprav( $kody, $kz = 'r' ) {
	$K = mytn_vycvik_ucivo( $kz );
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

/** Obrázky, ktoré majú otázky kurzu. */
function mytn_vycvik_obrazky( $kz ) {
	$o = array();
	foreach ( mytn_vycvik_ucivo( $kz ) as $c ) {
		$o = array_merge( $o, array_column( $c['o'], 1 ) );
	}
	return array_values( array_unique( array_filter( $o ) ) );
}

/** Otázky testu $co: kapitola, 'pis' alebo 'ust'. $bez = obrázky, ktoré hra nevie nakresliť, otázky s nimi sa nedajú. */
function mytn_vycvik_vyber( $co, $kz = 'r', $bez = array() ) {
	$v = array();
	$pi = mytn_vycvik_pisom( $kz );
	foreach ( mytn_vycvik_ucivo( $kz ) as $k => $c ) {
		if ( $co === $k || 'pis' === $co || 'ust' === $co ) {
			foreach ( array_keys( $c[ 'ust' === $co ? 'u' : 'o' ] ) as $i ) {
				if ( 'ust' !== $co && '' !== $c['o'][ $i ][1] && in_array( $c['o'][ $i ][1], $bez, true ) ) {
					continue;
				}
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
		$v = array_slice( $v, 0, $pi );
		shuffle( $v );
	}
	return array_slice( $v, 0, 'pis' === $co ? $pi : ( 'ust' === $co ? MYTN_VY_USTNA[0] : MYTN_VY_TEST ) );
}

/** Čo hráčovi chýba pred testom alebo jazdou, '' = môže začať. */
function mytn_vycvik_chyba_pred( $uid, $s, $co ) {
	$K = mytn_vycvik_ucivo( $s['kz'] );
	if ( 'cvic' === $co ) {
		return '';
	}
	if ( mytn_vycvik_kratky( $s['kz'] ) || isset( $K[ $co ] ) ) { // testy sa dajú robiť aj bez čítania (želanie majiteľa 30. 12. 2026), hra čítanie len odporúča
		return '';
	}
	if ( 'x' === $s['kz'] ) {
		return ! mytn_presk_treba( $uid ) ? 'Preskúšanie nepotrebuješ.' : ( 'ust' === $co && ! $s['pis'] ? 'Najprv urob písomný test.' : '' );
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
	if ( 'v' === $s['kz'] ) {
		return ! $s['ust'] ? 'Najprv urob ústnu skúšku.' : ( $s['cv'] ? '' : 'Najprv zvládni cvičenie na pulte.' );
	}
	$p = mytn_vycvik_prax( $uid );
	return ! $s['ust'] ? 'Najprv urob ústnu skúšku.' : ( $p[0] < MYTN_VY_PRAX[0] || $p[1] < MYTN_VY_PRAX[2] ? 'Najprv dokonči cvičné jazdy.' : '' );
}

/** Vyhodnotí rozbehnutý test. $odp = číslo možnosti, pri zoradení pole čísel. */
function mytn_vycvik_vyhodnot( $uid, $s, $odp, $now ) {
	$K  = mytn_vycvik_ucivo( $s['kz'] );
	$q  = $s['q'];
	$co = $q['k'];
	$zl = array();
	$ok = 0;
	$ne = false; // nebezpečná chyba na pulte
	foreach ( $q['q'] as $n => $c ) {
		list( $k, $i, $u, $p ) = $c;
		if ( 2 === $u ) {
			$r = mytn_pult_over( $i, $odp[ $n ] ?? null );
			if ( $r['ok'] ) {
				++$ok;
			} else {
				$ne   = $ne || $r['ne'];
				$zl[] = array( 'q' => $i['t'], 'ok' => $r['t'], 'kap' => '' );
			}
			continue;
		}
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
	$pozde = 'pis' === $co && $now > $q['z'] + mytn_vycvik_cas( $s['kz'] ) + 30000;
	$ako  = $n && $ok >= $treb && ! $pozde && ! $ne;
	$vys  = array( 'co' => $co, 'ok' => $ako, 'spravne' => $ok, 'z' => $n, 'treba' => $treb, 'pozde' => $pozde, 'ne' => $ne, 'zle' => $zl );
	$s['q']  = null;
	$s['vy'] = array( 'id' => $q['id'] ?? '', 'v' => $vys ); // posledný výsledok, keby ho hráč odovzdal znova
	if ( isset( $K[ $co ] ) ) {
		$t = $s['t'][ $co ] ?? array( 0, 0 );
		$s['t'][ $co ] = array( max( $t[0], $ako ? $pr : min( $pr, 79 ) ), $t[1] + 1 );
	} elseif ( 'cvic' === $co ) {
		$s['cv'] = $ako ? $now : $s['cv'];
	} elseif ( 'pult' === $co && $ako ) {
		$s['ok'] = $now;
		$s['n']  = 0;
	} elseif ( $ako ) {
		$s[ $co ] = $now;
		if ( mytn_vycvik_kratky( $s['kz'] ) ) { // krátky kurz má len jeden test
			$s['ok'] = $now;
			$s['n']  = 0;
		}
	} else {
		$s = mytn_vycvik_neuspech( $s );
	}
	if ( 'x' === $s['kz'] && 'ust' === $co && $ako ) {
		mytn_presk_hotovo( $uid, $s, $now );
	} else {
		mytn_vycvik_uloz( $uid, $s );
	}
	return $vys;
}

function mytn_vycvik_cas( $kz ) {
	return 'v' === $kz ? MYTN_VY_PISOMV[1] : ( mytn_vycvik_kratky( $kz ) ? MYTN_VY_SPR[1] : MYTN_VY_CAS );
}

/** Počet otázok v záverečnom teste. */
function mytn_vycvik_pisom( $kz ) {
	return 'v' === $kz ? MYTN_VY_PISOMV[0] : ( mytn_vycvik_kratky( $kz ) ? MYTN_VY_SPR[0] : MYTN_VY_PISOM );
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
	foreach ( mytn_vycvik_ucivo( $s['kz'] ) as $k => $c ) {
		$L[] = array( 'id' => $k, 'n' => $c['n'], 'h' => $c['h'], 'b' => $c['b'], 'casti' => count( $c['c'] ), 'cit' => min( count( $c['c'] ), (int) ( $s['c'][ $k ] ?? 0 ) ), 'min' => (int) ceil( mytn_vycvik_slov( $c['c'] ) / 180 ), 'test' => (int) ( $s['t'][ $k ][0] ?? 0 ), 'pokusy' => (int) ( $s['t'][ $k ][1] ?? 0 ) );
	}
	$p = mytn_vycvik_prax( $uid );
	$c = array();
	foreach ( ( mytn_vycvik_kratky( $s['kz'] ) ? array( 'pis' ) : ( 'x' === $s['kz'] ? array( 'pis', 'ust' ) : array( 'pis', 'ust', 'v' === $s['kz'] ? 'pult' : 'jazda' ) ) ) as $x ) {
		$c[ $x ] = mytn_vycvik_chyba_pred( $uid, $s, $x );
	}
	$pi = mytn_vycvik_pisom( $s['kz'] );
	return array(
		'kurz'  => $s['kz'],
		'cv'    => (int) $s['cv'],
		'kolok' => array( 'eur' => mytn_vycvik_kolok( $s['kz'] ), 'ma' => $s['kolok'] > 0 || $s['pis'] > 0 ),
		'pult'  => array( MYTN_PULT_ULOH, (int) ceil( MYTN_PULT_ULOH * MYTN_VY_PRAH ) ),
		'pisom' => array( $pi, mytn_vycvik_cas( $s['kz'] ) / 60000, (int) ceil( $pi * MYTN_VY_PRAH ) ),
		'kap'   => $L,
		'test'  => (string) ( $s['q']['id'] ?? '' ), // rozrobený test, hra ho vie dokončiť aj po obnovení stránky
		'obr'   => mytn_vycvik_obrazky( $s['kz'] ),
		'prah'  => (int) ( 100 * MYTN_VY_PRAH ),
		'pis'   => (int) $s['pis'],
		'ust'   => (int) $s['ust'],
		'n'     => (int) $s['n'],
		'max'   => MYTN_VY_POKUSY,
		'prax'  => array( 'n' => $p[0], 'zn' => MYTN_VY_PRAX[0], 'km' => $p[1], 'zkm' => MYTN_VY_PRAX[2], 'b' => MYTN_VY_PRAX[1] ),
		'jazda' => array( 'od' => (int) $s['j'], 'st' => $s['j'] && empty( $s['jm'] ) ? '' : MYTN_VY_MIESTO, 'km' => MYTN_VY_JAZDA[0], 'b' => MYTN_VY_JAZDA[1], 'nar' => (bool) mytn_obtiaznosti(), 'zapis' => $s['jp'] ),
		'chyba' => $c,
		'ok'    => (int) $s['ok'],
		'cislo' => $s['ok'] && 'x' !== $s['kz'] ? sprintf( array( 'r' => 'SK', 'v' => 'V', 's' => 'S', 'p' => 'P' )[ $s['kz'] ] . ' %s %05d', wp_date( 'Y', intdiv( (int) $s['ok'], 1000 ) ), $uid ) : '',
		'zam'   => mytn_vycvik_zamok( $uid ),
		'tr'    => (object) $s['tr'],
		'rusen' => 'r' === $s['kz'] ? array( 'ma' => mytn_cvicny_rusen( $uid ) > 0, 'p' => mytn_cvicny_postup( $s ) ) : null,
		'psy'   => function_exists( 'mytn_psy_vysledok' ) ? mytn_psy_vysledok( $uid ) : null,
		'presk' => 'x' === $s['kz'] ? mytn_presk_prehlad( $uid, $s ) : null,
	);
}

/** Zoznam návestí a značiek do učebnice: riadky '@ obrázok | názov. význam' z kapitol, ktoré ich vysvetľujú: array( array( nadpis, array( array( obrázok, text ), … ), poznámky ), … ). */
function mytn_vycvik_znacky() {
	$K = mytn_vycvik_ucivo( 'r' );
	$o = array();
	foreach ( array( 'znacky', 'navesti' ) as $k ) {
		foreach ( $K[ $k ]['c'] as $c ) {
			$L = array();
			$p = '';
			foreach ( $c[1] as $x ) {
				if ( '@ ' === substr( $x, 0, 2 ) ) {
					$L[] = array_map( 'trim', explode( '|', substr( $x, 2 ), 2 ) );
				} elseif ( '! ' === substr( $x, 0, 2 ) ) {
					$p = substr( $x, 2 );
				}
			}
			if ( $L ) {
				$o[] = array( $c[0], $L, $p );
			}
		}
	}
	return $o;
}

/** Slová na prečítanie. Riadok '& kresba | čo si zapamätať' je zhrnutie vedľa textu a do času čítania sa neráta (rovnako slova() v src/vycvik.js). */
function mytn_vycvik_slov( $casti ) {
	$n = 0;
	foreach ( $casti as $c ) {
		$n += count( preg_split( '/\s+/u', implode( ' ', preg_grep( '/^& /', $c[1], PREG_GREP_INVERT ) ) ) );
	}
	return $n;
}

/** Akcie: stav, kapitola { k }, precital { k, i }, test { k }, over { i, o } (jedna úloha cvičenia na pulte), odpovede { o }, kolok { suma }, jazda, jazdazrus, znacky (zoznam návestí a značiek), uplatok { suma } (len kurz 'x'), cvicenie { k, n } (n = 0 začiatok, 1 až 3 hviezdičky). Kurz výpravcu má navyše kurz: 'v', kurz sprievodcu kurz: 's', parný rušeň kurz: 'p' (aj akcia cvicenie). */
function mytn_vycvik_rest( WP_REST_Request $q ) {
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$uid = get_current_user_id();
	$now = mytn_vycvik_teraz();
	$a   = (string) ( $in['akcia'] ?? '' );
	$k   = is_string( $in['k'] ?? null ) ? $in['k'] : '';
	$kz  = in_array( $in['kurz'] ?? '', array( 'v', 's', 'p', 'x' ), true ) ? $in['kurz'] : 'r';
	$K   = mytn_vycvik_ucivo( $kz );
	$zle = function ( $t, $st = 409 ) {
		return new WP_Error( 'vycvik', $t, array( 'status' => $st ) );
	};
	mytn_vycvik_nehoda( $uid );
	$s = mytn_vycvik( $uid, $kz );
	$v = array();
	if ( 'x' === $kz ) {
		if ( ! in_array( $a, array( 'stav', 'test', 'odpovede', 'uplatok' ), true ) || ( 'test' === $a && ! in_array( $k, array( 'pis', 'ust' ), true ) ) ) {
			return $zle( 'Pri preskúšaní sa toto nedá.', 400 );
		}
		if ( 'uplatok' === $a ) {
			$u = mytn_po_jednom( $uid, fn() => mytn_uplatok_zaplat( $uid, (int) ( $in['suma'] ?? 0 ), $now ) );
			if ( true !== $u ) {
				return is_wp_error( $u ) ? $u : $zle( $u );
			}
			$a = 'stav';
		}
	}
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
		if ( mytn_vycvik_kratky( $kz ) ? 'pis' !== $k : ! isset( $K[ $k ] ) && ! in_array( $k, 'v' === $kz ? array( 'pis', 'ust', 'cvic', 'pult' ) : array( 'pis', 'ust' ), true ) ) {
			return $zle( 'Taký test nie je.', 404 );
		}
		$zav = ! isset( $K[ $k ] ) && 'cvic' !== $k; // časť záverečnej skúšky
		$c   = $s['ok'] && $zav ? 'Skúšku už máš za sebou.' : mytn_vycvik_chyba_pred( $uid, $s, $k );
		if ( $c || ( $zav && ! empty( $s[ $k ] ) ) ) {
			return $zle( $c ? $c : 'Túto časť skúšky už máš.' );
		}
		if ( 'pis' === $k && ! $s['kolok'] && mytn_vycvik_kolok( $kz ) > 0 ) {
			return $zle( 'Najprv zaplať kolok za skúšku.' );
		}
		if ( in_array( $s['q']['k'] ?? '', array( 'pis', 'ust', 'pult' ), true ) ) { // opustená záverečná skúška je neúspešný pokus
			$s['q'] = null;
			$s      = mytn_vycvik_neuspech( $s );
			mytn_vycvik_uloz( $uid, $s );
			$c = mytn_vycvik_chyba_pred( $uid, $s, $k );
			if ( $c ) {
				return $zle( 'Predošlú skúšku si nedokončil a ráta sa ako neúspešná. ' . $c );
			}
		}
		list( $o, $kl ) = in_array( $k, array( 'cvic', 'pult' ), true ) ? mytn_pult_ulohy() : mytn_vycvik_priprav( mytn_vycvik_vyber( $k, $kz, array_slice( array_filter( (array) ( $in['bez'] ?? array() ), 'is_string' ), 0, 5 ) ), $kz );
		$s['q'] = array( 'k' => $k, 'z' => $now, 'id' => bin2hex( random_bytes( 6 ) ), 'q' => $kl );
		mytn_vycvik_uloz( $uid, $s );
		return array( 'id' => $s['q']['id'], 'k' => $k, 'n' => $K[ $k ]['n'] ?? '', 'otazky' => $o, 'ms' => 'pis' === $k ? mytn_vycvik_cas( $kz ) : 0 );
	}
	if ( 'kolok' === $a ) {
		$eur = mytn_vycvik_kolok( $kz );
		$c   = $s['ok'] ? 'Skúšku už máš za sebou.' : ( $s['kolok'] || $s['pis'] ? 'Kolok už máš zaplatený.' : mytn_vycvik_chyba_pred( $uid, $s, 'pis' ) );
		if ( $c ) {
			return $zle( $c );
		}
		if ( (int) ( $in['suma'] ?? -1 ) !== $eur ) {
			return $zle( "Cena kolku sa zmenila na $eur €. Otvor výcvik znova." );
		}
		if ( ! mytn_zaplat( $uid, $eur, 'kolok', array( 'r' => 'Kolok za skúšky rušňovodiča', 'v' => 'Kolok za skúšky výpravcu', 's' => 'Kolok za skúšku sprievodcu' )[ $kz ] ) ) {
			return $zle( "Na kolok potrebuješ $eur €. Odjazdi v ponuke Hrať online osobný vlak a zarobíš si naň." );
		}
		$s['kolok'] = $now;
		mytn_vycvik_uloz( $uid, $s );
		$a = 'stav';
	}
	if ( 'over' === $a ) { // cvičenie na pulte hneď povie, či je odpoveď dobrá a prečo
		$u = 'cvic' === ( $s['q']['k'] ?? '' ) ? ( $s['q']['q'][ (int) ( $in['i'] ?? -1 ) ] ?? null ) : null;
		return $u ? mytn_pult_over( $u[1], $in['o'] ?? null ) : $zle( 'Cvičenie nemáš rozbehnuté.' );
	}
	if ( 'odpovede' === $a ) {
		// Celé v zámku hráča: druhé odovzdanie toho istého testu (dvojklik, stratená odpoveď servera) dostane uložený výsledok, nie chybu.
		$id  = is_string( $in['id'] ?? null ) ? $in['id'] : '';
		$vys = mytn_po_jednom( $uid, function () use ( $uid, $kz, $in, $id, $now, $zle ) {
			wp_cache_delete( $uid, 'user_meta' ); // čo zapísala súbežná požiadavka
			$s = mytn_vycvik( $uid, $kz );
			if ( '' !== $id && $id === ( $s['vy']['id'] ?? '' ) ) {
				return $s['vy']['v'];
			}
			if ( empty( $s['q'] ) || ( '' !== $id && $id !== ( $s['q']['id'] ?? $id ) ) ) {
				if ( 'x' === $kz && ! mytn_presk_treba( $uid ) ) { // kým hráč písal test, správca mu vrátil preukaz
					return $zle( 'Preskúšanie už nepotrebuješ, tento test netreba odovzdať.', 410 );
				}
				return $zle( 'Tento test už na serveri nie je otvorený. Vráť sa na výcvik, uvidíš, čo máš splnené, a test môžeš začať znova.', 410 );
			}
			return mytn_vycvik_vyhodnot( $uid, $s, is_array( $in['o'] ?? null ) ? $in['o'] : array(), $now );
		} );
		if ( is_wp_error( $vys ) ) {
			return $vys;
		}
		$v['vysledok'] = $vys;
	} elseif ( 'r' !== $kz && 'stav' !== $a && ! ( 'p' === $kz && 'cvicenie' === $a ) ) {
		return $zle( 'Neznáma akcia.', 400 );
	} elseif ( 'jazda' === $a ) {
		$c = $s['ok'] ? 'Preukaz už máš.' : mytn_vycvik_chyba_pred( $uid, $s, 'jazda' );
		if ( $c ) {
			return $zle( $c );
		}
		if ( ! $s['j'] ) {
			$s['j']  = $now;
			$s['jm'] = 1;
		}
		mytn_vycvik_uloz( $uid, $s );
	} elseif ( 'jazdazrus' === $a ) {
		global $wpdb;
		if ( $s['j'] && $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' AND druh = 'osobak' AND start >= %d LIMIT 1", $uid, $s['j'] ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Vlak už vedieš, skúšobnú jazdu teraz nemožno odložiť.' );
		}
		$s['j'] = 0;
		mytn_vycvik_uloz( $uid, $s );
	} elseif ( 'cvicenie' === $a ) { // výsledok počíta hra, server stráži len poradie a najkratší čas; odmena je jeden nepredajný rušeň
		$n = max( 0, min( 3, (int) ( $in['n'] ?? 0 ) ) );
		$c = 'p' === $kz ? MYTN_VY_CVICP : MYTN_VY_CVIC;
		if ( ! isset( $c[ $k ] ) ) {
			return $zle( 'Také cvičenie nie je.', 404 );
		}
		if ( ! $n ) {
			$s['tz'] = array( $k, $now );
		} elseif ( ( $s['tz'][0] ?? '' ) !== $k || $now - $s['tz'][1] < 1000 * $c[ $k ] ) {
			return $zle( 'Cvičenie sa nerátalo, skús ho ešte raz.' );
		} else {
			$s['tr'][ $k ] = max( $n, (int) ( $s['tr'][ $k ] ?? 0 ) );
			$s['tz']       = null;
		}
		mytn_vycvik_uloz( $uid, $s );
	} elseif ( 'znacky' === $a ) {
		return array( 'znacky' => mytn_vycvik_znacky() );
	} elseif ( 'stav' !== $a ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	if ( 'r' === $kz && mytn_cvicny_daj( $uid ) ) {
		$v['novyrusen'] = 1;
	}
	return $v + mytn_vycvik_prehlad( $uid, mytn_vycvik( $uid, $kz ) ) + array( 'profil' => mytn_profil( $uid ) );
}

// ---------------------------------------------------------------- administrácia

add_action( 'admin_post_mytn_vycvik', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_vycvik' );
	$n = mytn_vycvik_nast();
	$z = empty( $_POST['zap'] ) ? 0 : 1;
	update_option( 'mytn_vycvik_nast', array( 'zap' => $z, 'stari' => empty( $_POST['stari'] ) ? 0 : 1, 'od' => $z ? ( $n['zap'] ? $n['od'] : mytn_vycvik_teraz() ) : 0, 'vypr' => max( 0, min( 2, (int) ( $_POST['vypr'] ?? 0 ) ) ), 'kolok' => max( 0, min( 100000, (int) ( $_POST['kolok'] ?? MYTN_VY_KOLOK ) ) ), 'kolokv' => max( 0, min( 100000, (int) ( $_POST['kolokv'] ?? MYTN_VY_KOLOKV ) ) ) ), true );
	update_option( 'mytn_sprievodca_kolok', max( 0, min( 100000, (int) ( $_POST['koloks'] ?? MYTN_VY_SPR[2] ) ) ), true );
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
			<p><label><input type="checkbox" name="stari" value="1"<?php checked( $n['stari'], 1 ); ?>> Kto mal účet už pred spustením povinného výcviku (30. 12. 2026 4:40), výcvik nepotrebuje</label></p>
			<p><label>Riadenie premávky sa otvorí <select name="vypr">
				<?php foreach ( array( 'podľa XP, kurz výpravcu je dobrovoľný', 'podľa XP alebo hneď po kurze výpravcu', 'až s potrebnými XP aj kurzom výpravcu' ) as $i => $t ) : ?>
					<option value="<?php echo (int) $i; ?>"<?php selected( (int) $n['vypr'], $i ); ?>><?php echo esc_html( $t ); ?></option>
				<?php endforeach; ?>
			</select></label></p>
			<p><label>Kolok za skúšku rušňovodiča <input type="number" name="kolok" min="0" max="100000" value="<?php echo (int) $n['kolok']; ?>" style="width:110px"> €</label> <label>výpravcu <input type="number" name="kolokv" min="0" max="100000" value="<?php echo (int) $n['kolokv']; ?>" style="width:110px"> €</label><br><span class="description">Platí sa v herných peniazoch, za každý kurz zvlášť. V cene sú dva opravné pokusy. Nula znamená zadarmo.</span></p>
			<p><label>Kolok za skúšku sprievodcu <input type="number" name="koloks" min="0" max="100000" value="<?php echo (int) mytn_vycvik_kolok( 's' ); ?>" style="width:110px"> €</label><br><span class="description">Platí sa v herných peniazoch, v cene sú dva opravné pokusy. Nula znamená zadarmo.</span></p>
			<p><button class="button button-primary">Uložiť</button></p>
		</form>
	</div>
	<?php
}
