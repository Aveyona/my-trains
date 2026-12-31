<?php
/**
 * My Trains: jazdy taxíkom medzi stanicou a letiskom, bežné aj v štyroch misiách letísk (data/misie-letiska.json). Hráč sám šoféruje, hra je v src/letiska-jazda.js.
 * Bežnú jazdu môže ísť každý. Misie odomkne kúpa letiska a majú dve časti: vlak (includes/misie.php) a po ňom taxík. Misiu hlet4 hrajú dvaja: vodič vlaku a taxikár, taxíkom sa ide pred vlakom.
 * User meta: mytn_let_jazda = rozbehnutá jazda, mytn_let_caka = misia, ktorej vlak už dorazil a chýba taxík, mytn_let_jazdy = počty zaplatených jázd za deň, mytn_let_hotove = splnené misie.
 * Každá jazda s cestujúcimi zarobí majiteľom letiska, za iného hráča viac (mytn_zivy).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Bežné jazdy: s = miesto pri stanici, l = miesto pred letiskom ( dĺžka, šírka ), eur a xp odmena, min = časový limit v minútach. */
const MYTN_LEJ = array(
	'bratislava' => array( 's' => array( 17.106335, 48.157859 ), 'l' => array( 17.1997, 48.1704 ), 'eur' => 1500, 'xp' => 80, 'min' => 14 ),
	'kosice'     => array( 's' => array( 21.267745, 48.721879 ), 'l' => array( 21.2371, 48.6732 ), 'eur' => 1300, 'xp' => 70, 'min' => 22 ),
	'poprad'     => array( 's' => array( 20.295444, 49.059466 ), 'l' => array( 20.2468, 49.0670 ), 'eur' => 1000, 'xp' => 60, 'min' => 13 ),
);

/**
 * Taxíková časť misií: let letisko, eur a xp jej odmena, min limit, hladko = ráta sa prudké brzdenie, od = kde sa začína, keď to nie je stanica ( dĺžka, šírka, smer v stupňoch ).
 * body = zastávky po poradí: p = miesto ( s, l alebo súradnice ), n názov, t = text počas jazdy, q = otázka po zastavení ( text, možnosti, poradie správnej, odpoveď na nesprávnu ).
 */
const MYTN_LEJ_MISIE = array(
	'hlet1' => array( 'let' => 'poprad', 'eur' => 2500, 'xp' => 150, 'min' => 20, 'body' => array(
		array( 'p' => array( 20.30711, 49.0579 ), 'n' => 'Odstavené vozne', 't' => 'Choď k odstaveným vozňom po svadobné šaty.', 'q' => array( 'Nevesta: „Sedeli sme v poslednom vozni, hneď pri dverách.“ Kde budeš hľadať?', array( 'Prvý vozeň', 'Prostredný vozeň', 'Posledný vozeň' ), 2, 'Tu sú len prázdne sedadlá. Hľadaj ďalej.' ) ),
		array( 'p' => 'l', 'n' => 'Letisko Poprad', 't' => 'Šaty sú v kufri, svadba na zadných sedadlách. Teraz na letisko.' ),
	), 'z' => 'Šaty aj svadba sú na letisku. Nevesta ti hodila kyticu rovno do taxíka.' ),
	'hlet2' => array( 'let' => 'kosice', 'eur' => 3500, 'xp' => 200, 'min' => 22, 'hladko' => 1, 'body' => array(
		array( 'p' => 'l', 'n' => 'Letisko Košice', 't' => 'Fotografiu drží v náručí. Nebrzdi prudko, sklo je tenké.' ),
	), 'z' => 'Fotografia visí na výstave na čestnom mieste. Vedľa nej je lístok: Doviezol ju vlak a jeden opatrný taxík.' ),
	'hlet3' => array( 'let' => 'bratislava', 'eur' => 6000, 'xp' => 300, 'min' => 36, 'body' => array(
		array( 'p' => 'l', 'n' => 'Letisko Bratislava', 't' => 'Huslistka sa ponáhľa na lietadlo do Londýna.', 'q' => array( 'Huslistka otvára kufor taxíka a zbledne: husle ostali na stanici!', array( 'Vrátiť sa po husle' ), 0, '' ) ),
		array( 'p' => 's', 'n' => 'Bratislava hlavná stanica', 't' => 'Husle čakajú u výpravcu. Rýchlo späť na stanicu.', 'q' => array( 'Výpravca už stojí pri ceste a drží puzdro s husľami.', array( 'Vziať husle' ), 0, '' ) ),
		array( 'p' => 'l', 'n' => 'Letisko Bratislava', 't' => 'Husle sú vedľa teba na sedadle. Huslistka čaká pri dverách letiska.' ),
	), 'z' => 'Husle si podal priamo pri dverách. Večer v Londýne zahrala pridavok a venovala ho železničiarom a taxikárom.' ),
	'hlet4' => array( 'let' => 'kosice', 'eur' => 0, 'xp' => 0, 'min' => 20, 'od' => array( 21.23657, 48.67334, -58 ), 'body' => array(
		array( 'p' => 's', 'n' => 'Košice, stanica', 't' => 'Vezieš cestujúcich z lietadla k mimoriadnemu vlaku.' ),
	), 'z' => 'Cestujúci prestupujú do vlaku. Nastúp k rušňovodičovi, do Margecian idete spolu.' ),
);
const MYTN_LEJ_DVAJA = 'hlet4';
const MYTN_LEJ_KM    = 0.3;      // km od miesta, kde už server uzná príchod; hra ho ohlási do 60 m
const MYTN_LEJ_CAKA  = 10800000; // ms, dokedy sa dá po príchode vlaku dokončiť taxíková časť misie
const MYTN_LEJ_JAZDA = 5400000;  // ms, po ktorých rozbehnutá jazda prepadne

/** nastavenia jázd pre správcu: kľúč => názov, najmenej, najviac, základ */
function mytn_lej_polia() {
	$p = array(
		'jazd' => array( 'Taxík: zaplatených jázd hráča na jedno letisko za deň', 0, 100, 3 ),
		'maj'  => array( 'Taxík: majiteľovi za jazdu s cestujúcimi (€), za iného hráča sa násobí', 0, 100000, 250 ),
		'majx' => array( 'Taxík: majiteľovi najviac za deň (€)', 0, 1000000, 5000 ),
	);
	foreach ( MYTN_LEJ as $id => $q ) {
		$p[ 'taxi_' . $id ] = array( MYTN_LETISKA[ $id ]['n'] . ': odmena za jazdu taxíkom (€)', 0, 1000000, $q['eur'] );
	}
	return $p;
}

function mytn_lej_meta( $uid, $k ) {
	$d = json_decode( (string) get_user_meta( $uid, $k, true ), true );
	return is_array( $d ) ? $d : array();
}

function mytn_lej_uloz( $uid, $k, $d ) {
	update_user_meta( $uid, $k, wp_slash( wp_json_encode( $d ) ) );
}

/** Súradnice miesta p jazdy k letisku $id. */
function mytn_lej_bod( $id, $p ) {
	return is_array( $p ) ? $p : MYTN_LEJ[ $id ][ $p ];
}

/** Zastávky jazdy, pri bežnej je to len letisko. */
function mytn_lej_body( $id, $misia ) {
	return $misia ? MYTN_LEJ_MISIE[ $misia ]['body'] : array( array( 'p' => 'l', 'n' => MYTN_LETISKA[ $id ]['n'], 't' => '' ) );
}

/** Koľko zaplatených jázd má hráč dnes podľa letiska. */
function mytn_lej_dnes( $uid ) {
	$d = mytn_lej_meta( $uid, 'mytn_let_jazdy' );
	return ( $d['den'] ?? '' ) === wp_date( 'Y-m-d' ) ? $d['n'] : array();
}

/** Misia, ktorej chýba už len taxík: jej id alebo prázdne. */
function mytn_lej_caka( $uid, $now ) {
	$d = mytn_lej_meta( $uid, 'mytn_let_caka' );
	return $d && isset( MYTN_LEJ_MISIE[ $d['m'] ] ) && $d['cas'] > $now - MYTN_LEJ_CAKA ? $d['m'] : '';
}

/** Rozbehnutá misia vodiča je misia pre dvoch a taxík ešte nešiel. */
function mytn_lej_treba( $d, $now ) {
	return $d && 'taxikar' === $d['rola'] && empty( $d['let'] ) && ! empty( $d['lid'] );
}

/** Pre hru: jazdy do každého letiska, koľko ich dnes ostáva a čo čaká. */
function mytn_lej_stav( $uid, $now ) {
	$n = mytn_let_nast();
	$h = mytn_lej_dnes( $uid );
	$o = array();
	foreach ( MYTN_LEJ as $id => $q ) {
		$o[] = array( 'id' => $id, 'n' => MYTN_LETISKA[ $id ]['n'], 'st' => MYTN_LETISKA[ $id ]['st'], 'eur' => $n[ 'taxi_' . $id ], 'xp' => $q['xp'], 'min' => $q['min'], 'ost' => max( 0, $n['jazd'] - (int) ( $h[ $id ] ?? 0 ) ) );
	}
	$m = mytn_lej_caka( $uid, $now );
	return array( 'j' => $o, 'jazd' => $n['jazd'], 'caka' => $m ? array( 'm' => $m, 'let' => MYTN_LEJ_MISIE[ $m ]['let'], 'n' => mytn_misie_hlavne()[ $m ]['nazov'] ?? 'Misia letiska' ) : null );
}

/** Majitelia letiska dostanú svoje za jazdu hráča $uid. */
function mytn_lej_majitelom( $id, $uid, $start, $now ) {
	global $wpdb;
	$n   = mytn_let_nast();
	$den = wp_date( 'Ymd', intdiv( $now, 1000 ) );
	foreach ( mytn_let_prehlad() as $r ) {
		if ( $r->letisko !== $id ) {
			continue;
		}
		$pre = 'letisko-taxi-' . $id . '-' . $den . '-';
		$uz  = (int) $wpdb->get_var( $wpdb->prepare( "SELECT SUM(suma) FROM {$wpdb->prefix}mytn_pohyby WHERE user_id = %d AND raz LIKE %s", $r->user_id, $pre . '%' ) ); // phpcs:ignore WordPress.DB
		$e   = min( mytn_zivy( $n['maj'], $uid, $r->user_id ), $n['majx'] - $uz );
		if ( $e > 0 && mytn_na_ucet( (int) $r->user_id, $e, 'letisko', MYTN_LETISKA[ $id ]['n'] . ', taxík s cestujúcimi', $pre . $uid . '-' . base_convert( (string) $start, 10, 36 ) . '-' . $r->user_id ) ) {
			$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_let_tab() . ' SET zar = zar + %d WHERE letisko = %s AND user_id = %d', $e, $id, $r->user_id ) ); // phpcs:ignore WordPress.DB
		}
	}
}

/** Jazda $j pre hru: stanica, limit a miesta s otázkami; z = začiatok jazdy. */
function mytn_lej_popis( $j ) {
	$id = $j['let'];
	$m  = $j['m'];
	$q  = $m ? MYTN_LEJ_MISIE[ $m ] : MYTN_LEJ[ $id ];
	return array( 'let' => $id, 'm' => $m, 'z' => $j['od'], 'st' => MYTN_LETISKA[ $id ]['st'], 'od' => $q['od'] ?? null, 'min' => $q['min'], 'hladko' => (int) ( $q['hladko'] ?? 0 ), 'ludi' => (int) ( $j['ludi'] ?? 1 ),
		'body' => array_map( fn( $b ) => array( 'p' => mytn_lej_bod( $id, $b['p'] ), 'n' => $b['n'], 't' => $b['t'], 'q' => $b['q'] ?? null ), mytn_lej_body( $id, $m ) ) );
}

/** Akcie jazdy (stav), jazda (začiatok), krok (zastávka misie), ciel (príchod) a jzrus. */
function mytn_lej_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'letisko', $x, array( 'status' => $s ) );
	$a   = $in['akcia'];
	if ( 'jazdy' === $a ) {
		return mytn_lej_stav( $uid, $now );
	}
	if ( 'jzrus' === $a ) {
		delete_user_meta( $uid, 'mytn_let_jazda' );
		return mytn_lej_stav( $uid, $now );
	}
	if ( 'jazda' === $a ) {
		$m  = is_string( $in['misia'] ?? null ) ? $in['misia'] : '';
		$id = is_string( $in['letisko'] ?? null ) ? $in['letisko'] : '';
		if ( mytn_cheat( $uid ) ) {
			return $zle( 'Za jazdy taxíkom teraz odmenu nedostaneš.' );
		}
		if ( $m ) {
			$ok = MYTN_LEJ_DVAJA === $m ? mytn_lej_treba( mytn_lej_vodic( $uid, $now ), $now ) : mytn_lej_caka( $uid, $now ) === $m;
			if ( ! $ok || ! isset( MYTN_LEJ_MISIE[ $m ] ) ) {
				return $zle( 'Táto jazda taxíkom ťa teraz nečaká.' );
			}
			$id = MYTN_LEJ_MISIE[ $m ]['let'];
		} elseif ( ! isset( MYTN_LEJ[ $id ] ) ) {
			return $zle( 'Toto letisko nie je v ponuke.', 400 );
		}
		$n   = mytn_let_nast();
		$dna = (int) ( mytn_lej_dnes( $uid )[ $id ] ?? 0 );
		if ( ! $m && $dna >= $n['jazd'] ) {
			return $zle( 'Dnes už na tomto letisku všetkých cestujúcich odviezli. Skús iné mesto alebo príď zajtra.' );
		}
		$j = array( 'let' => $id, 'm' => $m, 'od' => $now, 'i' => 0, 'ludi' => $m ? 0 : wp_rand( 1, 4 ) );
		mytn_lej_uloz( $uid, 'mytn_let_jazda', $j );
		return mytn_lej_popis( $j );
	}
	if ( 'krok' !== $a && 'ciel' !== $a ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	$j = mytn_lej_meta( $uid, 'mytn_let_jazda' );
	if ( ! $j || $j['od'] < $now - MYTN_LEJ_JAZDA ) {
		return $zle( 'Jazda taxíkom už neplatí. Začni ju znova.' );
	}
	$id = $j['let'];
	$B  = mytn_lej_body( $id, $j['m'] );
	$p  = mytn_auto_poloha( $uid, $now );
	$c  = mytn_lej_bod( $id, $B[ $j['i'] ]['p'] );
	if ( ! $p || $p['taxi'] || mytn_vzd( $p['x'], $p['y'], $c[0], $c[1] ) > MYTN_LEJ_KM ) {
		return $zle( 'Taxík ešte nie je v cieli.' );
	}
	$posl = count( $B ) - 1 === $j['i'];
	if ( $posl !== ( 'ciel' === $a ) ) {
		return $zle( 'Taxík ešte nie je v cieli.' );
	}
	$km = 0; // vzdušnou čiarou, rýchlejšie ako 130 km/h sa to nedá
	$z  = MYTN_LEJ_MISIE[ $j['m'] ]['od'] ?? MYTN_LEJ[ $id ]['s'];
	for ( $i = 0; $i <= $j['i']; $i++ ) {
		$c   = mytn_lej_bod( $id, $B[ $i ]['p'] );
		$km += max( 0, mytn_vzd( $z[0], $z[1], $c[0], $c[1] ) - MYTN_LEJ_KM );
		$z   = $c;
	}
	if ( $now - $j['od'] < $km / 130 * 3600000 ) {
		return $zle( 'Taxík prišiel príliš rýchlo, jazda sa neráta.' );
	}
	if ( ! $posl ) {
		++$j['i'];
		mytn_lej_uloz( $uid, 'mytn_let_jazda', $j );
		return array( 'i' => $j['i'] );
	}
	if ( ! delete_user_meta( $uid, 'mytn_let_jazda' ) ) { // dva príchody naraz
		return $zle( 'Jazda už bola započítaná.' );
	}
	return mytn_lej_odmena( $uid, $j, mytn_cele( $in['narazy'] ?? 0, 0, 99 ), mytn_cele( $in['brzdy'] ?? 0, 0, 99 ), $now );
}

/** Podiel odmeny: náraz −20 %, prudké brzdenie s krehkým nákladom −10 %, spolu najviac −60 %, meškanie −30 % zo zvyšku. */
function mytn_lej_podiel( $narazy, $brzdy, $mes ) {
	return round( ( 1 - min( 0.6, 0.2 * $narazy + 0.1 * $brzdy ) ) * ( $mes ? 0.7 : 1 ), 3 );
}

/** Príchod do posledného cieľa. */
function mytn_lej_odmena( $uid, $j, $narazy, $brzdy, $now ) {
	global $wpdb;
	$id  = $j['let'];
	$m   = $j['m'];
	$q   = $m ? MYTN_LEJ_MISIE[ $m ] : MYTN_LEJ[ $id ];
	$n   = mytn_let_nast();
	$mes = $now - $j['od'] > $q['min'] * 60000 ? 1 : 0;
	$k   = mytn_lej_podiel( $narazy, empty( $q['hladko'] ) ? 0 : $brzdy, $mes );
	$o   = array( 'k' => (int) round( $k * 100 ), 'mes' => $mes, 'narazy' => $narazy, 'brzdy' => empty( $q['hladko'] ) ? 0 : $brzdy, 'min' => (int) ceil( ( $now - $j['od'] ) / 60000 ), 'eur' => 0, 'xp' => 0, 'm' => $m, 'z' => $q['z'] ?? '' );
	if ( MYTN_LEJ_DVAJA === $m ) { // odmenu dostanú obaja, až keď vlak dôjde do Popradu
		$d = mytn_lej_vodic( $uid, $now );
		if ( ! mytn_lej_treba( $d, $now ) ) {
			return new WP_Error( 'letisko', 'Vlak už odišiel alebo rušňovodič misiu ukončil.', array( 'status' => 409 ) );
		}
		$v = mytn_spol( $uid, $now )['s'];
		mytn_spol_uloz( $v, array( 'let' => $o['k'], 'kar' => 1, 'karn' => 1 ) + $d );
		$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_misie SET plan = plan + %d WHERE user_id = %d AND stav = 'ide'", min( 2400000, $now - (int) $d['lid'] ), $v ) ); // phpcs:ignore WordPress.DB -- čakanie na taxík nie je meškanie vlaku
		mytn_lej_majitelom( $id, $uid, $j['od'], $now );
		return $o + array( 'dvaja' => 1, 'spol' => mytn_spol_stav( $uid, $now ) );
	}
	$nas = 1;
	if ( $m ) {
		$c = mytn_lej_meta( $uid, 'mytn_let_caka' );
		if ( ( $c['m'] ?? '' ) !== $m || ! delete_user_meta( $uid, 'mytn_let_caka' ) ) {
			return new WP_Error( 'letisko', 'Misia už bola započítaná.', array( 'status' => 409 ) );
		}
		$nas = (float) $c['na'];
		mytn_lej_zapis( $uid, $m );
	} else {
		$h = mytn_lej_dnes( $uid );
		if ( (int) ( $h[ $id ] ?? 0 ) >= $n['jazd'] ) {
			return new WP_Error( 'letisko', 'Dnes už na tomto letisku ďalšiu jazdu nezaplatia.', array( 'status' => 409 ) );
		}
		$h[ $id ] = (int) ( $h[ $id ] ?? 0 ) + 1;
		mytn_lej_uloz( $uid, 'mytn_let_jazdy', array( 'den' => wp_date( 'Y-m-d' ), 'n' => $h ) );
	}
	$o['eur'] = (int) round( ( $m ? $q['eur'] * $nas : $n[ 'taxi_' . $id ] ) * $k );
	$o['xp']  = (int) round( $q['xp'] * $k );
	mytn_pripis( $uid, $o['xp'], $o['eur'], 0, false, 'letisko', false );
	mytn_lej_majitelom( $id, $uid, $j['od'], $now );
	return $o + array( 'profil' => mytn_profil( $uid ), 'stav' => mytn_lej_stav( $uid, $now ) ) + ( $m ? array( 'hot' => array( count( mytn_lej_hotove( $uid ) ), count( MYTN_LEJ_MISIE ) ) ) : array() );
}

// ---------------------------------------------------------------- misie

function mytn_lej_hotove( $uid ) {
	return $uid ? array_values( array_intersect( array_keys( MYTN_LEJ_MISIE ), mytn_lej_meta( $uid, 'mytn_let_hotove' ) ) ) : array();
}

function mytn_lej_zapis( $uid, $m ) {
	mytn_lej_uloz( $uid, 'mytn_let_hotove', array_values( array_unique( array_merge( mytn_lej_hotove( $uid ), array( $m ) ) ) ) );
}

/** Údaje dvojice u vodiča, keď je $uid jeho taxikár, inak null. */
function mytn_lej_vodic( $uid, $now ) {
	$d = mytn_spol( $uid, $now );
	return $d && 'taxikar' === $d['rola'] && $d['vodic'] !== $uid ? mytn_spol_meta( $d['s'] ) : null;
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. Pri misii pre dvoch stačí letisko jedného z dvojice. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || ! isset( MYTN_LEJ_MISIE[ $id ] ) ) {
		return $pre;
	}
	$ma = fn( $u ) => array_column( array_filter( mytn_let_prehlad(), fn( $r ) => (int) $r->user_id === (int) $u ), 'letisko' );
	if ( MYTN_LEJ_DVAJA !== $id ) {
		$l = MYTN_LEJ_MISIE[ $id ]['let'];
		return in_array( $l, $ma( $uid ), true ) ? '' : 'Odomkne sa kúpou letiska v časti Moje impérium: ' . MYTN_LETISKA[ $l ]['n'] . '.';
	}
	$d = $uid ? mytn_spol( $uid, (int) round( microtime( true ) * 1000 ) ) : null;
	$L = array_merge( $ma( $uid ), mytn_spol_volna( $d ) ? $ma( $d['s'] ) : array() );
	return array_intersect( array( 'kosice', 'poprad' ), $L ) ? '' : 'Odomkne sa kúpou letiska v Košiciach alebo v Poprade. Stačí, že ho má jeden z vás dvoch.';
}, 10, 3 );

/** Prečo sa misia teraz nedá začať: treba taxikára. V ponuke sa ukáže aj bez neho. */
function mytn_lej_prijat( $uid, $id, $now ) {
	if ( MYTN_LEJ_DVAJA !== $id ) {
		return '';
	}
	$d = mytn_spol( $uid, $now );
	return $d && 'taxikar' === $d['rola'] && $d['vodic'] === $uid ? '' : 'Túto misiu nemôžeš hrať sám. Pozvi druhého hráča do misie: Karta rušňovodiča, Spolujazdci, alebo klikni na hráča na mape. Keď pozvánku prijme, spusti misiu znova.';
}

/** Misie v spoločnom zozname. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$H   = mytn_misie_moje()['hlavne'];
	$uid = get_current_user_id();
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$s   = mytn_lej_hotove( $uid );
	foreach ( MYTN_LEJ_MISIE as $id => $q ) {
		if ( ! empty( $H[ $id ]['zap'] ) && mytn_misie_st( $H[ $id ]['zac'] ?? '' ) ) {
			$e   = (int) $H[ $id ]['eur'] + $q['eur'];
			$o[] = array( 'st' => $H[ $id ]['zac'], 'n' => 'Misie letísk', 'kde' => 'Hrať online', 'typ' => 'specialna', 'kup' => null, 'nema' => 1, 'm' => array( array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'], 'hraci' => MYTN_LEJ_DVAJA === $id ? 2 : 1, 'eur' => array( $e * min( $ob ), $e * max( $ob ) ), 'druh' => 'pribeh', 'hot' => in_array( $id, $s, true ), 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) ) );
		}
	}
	return $o;
} );

/** Vlak misie dorazil. Pri misii pre jedného začne čakať taxík, misia pre dvoch sa zapíše obom. Volá sa pred odmenou, tá prácu dvojice vynuluje. Vráti údaje na kartu alebo null. */
function mytn_lej_vlak( $uid, $dat, $now ) {
	$m = is_array( $dat ) ? (string) ( $dat['vl'] ?? '' ) : '';
	if ( ! isset( MYTN_LEJ_MISIE[ $m ] ) ) {
		return null;
	}
	if ( MYTN_LEJ_DVAJA === $m ) {
		$d = mytn_spol( $uid, $now );
		if ( $d && 'taxikar' === $d['rola'] && $d['vodic'] === $uid && ! empty( $d['let'] ) ) {
			mytn_lej_zapis( $uid, $m );
			mytn_lej_zapis( (int) $d['s'], $m );
		}
		return null;
	}
	$q = MYTN_LEJ_MISIE[ $m ];
	$k = (float) ( $dat['na'] ?? 1 );
	mytn_lej_uloz( $uid, 'mytn_let_caka', array( 'm' => $m, 'cas' => $now, 'na' => $k ) );
	return array( 'm' => $m, 'let' => $q['let'], 'n' => MYTN_LETISKA[ $q['let'] ]['n'], 'st' => MYTN_LETISKA[ $q['let'] ]['st'], 'eur' => (int) round( $q['eur'] * $k ), 'xp' => $q['xp'] );
}
