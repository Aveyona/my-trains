<?php
/**
 * My Trains: päť policajných misií. Odomkne ich areál Dopravného úradu (includes/urad.php), sú len pre neho a nedajú sa hrať nikde inde.
 * Prvé štyri majú vlastný priebeh (src/policia-misie.js): hra ohlási každý krok akciou mkrok a server overí miesto, čas aj odpoveď. Kroky:
 * auto = príď policajným autom, pesi = príď pešo, vlak = vypočúvaj vo vlaku, zakaždým v inom vozni, stihaj = dolapenie dodávky, straz = stráž priecestia, zaver = len otázka.
 * Piata (hpol5, data/misie-policia.json) je bežná hlavná misia pre dvoch: rušňovodič vedie vlak, policajt pred ním zabezpečuje priecestia (akcia mzaisti).
 * Odmeny schválil majiteľ 31. 12. 2026. Každá misia sa zaplatí raz za deň, chyby a nárazy ju znížia najviac o 60 %, meškanie na 70 %.
 * User meta: mytn_pm_jazda = rozbehnutá misia, mytn_pm_hotove = splnené aspoň raz, mytn_pm_dnes = { den, m }.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PM_DVAJA = 'hpol5';
const MYTN_PM_VER   = 1;
const MYTN_PM_KM    = 0.3;     // km, z akej diaľky server uzná príchod autom; hra ho ohlási do 60 m
const MYTN_PM_CAS   = 7200000; // ms, po ktorých rozbehnutá misia prepadne
/** Krok: typ, p = miesto [lon, lat], u = kde na nástupišti (0 až 1), n = názov miesta, t = riadok Teraz, min = najmenej s od predošlého kroku, q = [ otázka, možnosti (prvá je správna, poradie mieša server), prečo je zlá odpoveď zlá ]. */
const MYTN_PM = array(
	'hpol1' => array(
		'n' => 'Biela dodávka', 'st' => 'Senec', 'eur' => 6000, 'xp' => 400, 'min' => 0, 'zac' => 'auto',
		't' => 'Pri Senci niekto autom prerazil závory a ušiel. Dolapíš ho policajným autom na diaľnici a potom postrážiš priecestie, kým prejde vlak.',
		'z' => 'Vlak prešiel bezpečne a závory už opravujú. Vodič dodávky ich zaplatí a do smrti vraj bude pri priecestí stáť ako soška.',
		'k' => array(
			array( 'typ' => 'auto', 'p' => array( 17.4084, 48.212747 ), 'n' => 'priecestie v Senci', 't' => 'Príď k rozbitým závoram a zastav.', 'min' => 5, 'q' => array( 'Závorárka máva bielou zástavkou a ukazuje na zlomenú závoru. Na čo sa opýtaš najprv?', array( 'Aké to bolo auto a kam odišlo?', 'Koľko taká závora stojí?', 'Kedy vám končí služba?' ), 'Kým sa budeš pýtať na toto, páchateľ bude v Trnave.' ) ),
			array( 'typ' => 'stihaj', 'p' => array( 17.5872, 48.3705 ), 'n' => 'Trnava', 't' => 'Biela dodávka uteká k Trnave. Zapni majáky, dobehni ju a drž sa tesne za ňou.', 'min' => 40, 'q' => array( 'Dodávka zastala. Vodič tvrdí, že závory boli hore. Čo mu ukážeš?', array( 'Záznam z priecestia: červená svietila a závory boli dole', 'Fotku svojho auta', 'Mapu diaľnic' ), 'Tým ho nepresvedčíš. Čo zaznamenáva samotné priecestie?' ) ),
			array( 'typ' => 'auto', 'p' => array( 17.4084, 48.212747 ), 'n' => 'priecestie v Senci', 't' => 'Priecestie ostalo bez závor. Vráť sa k nemu a zastav autá.', 'min' => 40 ),
			array( 'typ' => 'straz', 'p' => array( 17.4084, 48.212747 ), 'n' => 'priecestie v Senci', 't' => 'Stoj pri priecestí s majákmi, kým prejde vlak.', 'min' => 45 ),
		),
	),
	'hpol2' => array(
		'n' => 'Srdce na ceste', 'st' => 'Leopoldov', 'eur' => 9000, 'xp' => 500, 'min' => 40, 'zac' => 'pesi',
		't' => 'Expres s darovaným srdcom uviazol v Leopoldove, rušeň sa pokazil. Prevezmeš chladiaci box a s majákmi ho včas dovezieš do nemocnice v Bratislave.',
		'z' => 'Lekári box prevzali včas. O pár hodín volajú, že srdce bije na novom mieste ako hodinky. Rušňovodič expresu ti posiela pozdrav.',
		'k' => array(
			array( 'typ' => 'pesi', 'u' => 0.5, 'n' => 'nástupište v Leopoldove', 't' => 'Choď po nástupišti k sprievodcovi expresu.', 'min' => 3, 'q' => array( 'Sprievodca ti podáva chladiaci box. Čo skontroluješ, kým s ním odídeš?', array( 'Teplotu na displeji a neporušenú pečať', 'Či je box pekne červený', 'Či sa doň zmestí aj obed' ), 'Na tomto záleží najmenej. Od čoho závisí, či srdce cestu vydrží?' ) ),
			array( 'typ' => 'auto', 'p' => array( 17.0858, 48.1667 ), 'n' => 'nemocnica na Kramároch', 't' => 'Dovez box do nemocnice. Zapni majáky a vyhni sa nárazom.', 'min' => 60, 'q' => array( 'Pri vchode čaká lekárka. Čo jej povieš?', array( 'Čas prevzatia a teplotu počas cesty', 'Akou rýchlosťou si išiel', 'Že parkovisko je plné' ), 'Lekárka krúti hlavou. Potrebuje vedieť, či je srdce v poriadku.' ) ),
		),
	),
	'hpol3' => array(
		'n' => 'Falošný revízor', 'st' => 'Bratislava hlavná stanica', 'eur' => 7000, 'xp' => 450, 'min' => 0, 'zac' => 'vlak', 'cez' => array( 'Bratislava hlavná stanica', 'Žilina osobná stanica' ),
		't' => 'Vo vlaku medzi Bratislavou a Žilinou niekto v uniforme vyberá pokuty do vlastného vrecka. Cestuješ v civile, vypočuješ cestujúcich a zistíš, kto to je.',
		'z' => 'Muž s červenou termoskou vyložil z vreciek vyše 600 € aj uniformu z karnevalu. Cestujúci dostali peniaze späť a skutočná sprievodkyňa potlesk.',
		'k' => array(
			array( 'typ' => 'vlak', 'n' => 'pani s košíkom', 't' => 'Prejdi sa po vlaku a porozprávaj sa s prvým svedkom.', 'min' => 5, 'q' => array( '„Revízor odo mňa chcel 40 €. V hotovosti!“ Na čo sa pani opýtaš?', array( 'Či dostala doklad o zaplatení', 'Čo má v košíku', 'Prečo nejde autom' ), 'Pani sa zamračila. Čo dáva každý skutočný sprievodca, keď vyberie peniaze?' ) ),
			array( 'typ' => 'vlak', 'n' => 'študent so slúchadlami', 't' => 'Pani doklad nedostala. Prejdi do iného vozňa a nájdi ďalšieho svedka.', 'min' => 12, 'q' => array( '„Mňa kontroloval tiež. Čapicu mal, ale niečo mi na ňom nesedelo.“ Čo chceš vedieť?', array( 'Či mal odznak s číslom', 'Akú hudbu študent počúva', 'Či bol vysoký' ), 'To by sedelo na polovicu vlaku. Podľa čoho sa spozná skutočný sprievodca?' ) ),
			array( 'typ' => 'vlak', 'n' => 'dievča s kresbou', 't' => 'Odznak nemal. Prejdi do ďalšieho vozňa, ešte jeden svedok.', 'min' => 12, 'q' => array( 'Dievča ho nakreslilo, keď si po kontrole sadol. Čo si na kresbe všimneš?', array( 'Že pije čaj z červenej termosky', 'Že slnko má na kresbe okuliare', 'Že vlak má päť kolies' ), 'Pekné, ale páchateľa podľa toho nenájdeš.' ) ),
			array( 'typ' => 'vlak', 'n' => 'jedálenský stolík', 't' => 'Už vieš dosť. Prejdi do iného vozňa a označ falošného revízora.', 'min' => 12, 'q' => array( 'Kto je falošný revízor?', array( 'Muž v saku, uniforma mu trčí z tašky a na stolíku má červenú termosku', 'Sprievodkyňa s odznakom, ktorá práve píše doklad', 'Pán s modrou termoskou, ktorý spí od Trnavy' ), 'To nesedí s tým, čo hovorili svedkovia. Nemal odznak, nedával doklady a pil z červenej termosky.' ) ),
		),
	),
	'hpol4' => array(
		'n' => 'Kto pustil vozne', 'st' => 'Púchov', 'eur' => 8000, 'xp' => 450, 'min' => 0, 'zac' => 'pesi',
		't' => 'V Púchove sa v noci pohli odstavené vozne a všetci vinia posunovača. Prezrieš brzdy, výhybku aj zápisy a zistíš, čo sa naozaj stalo.',
		'z' => 'Posunovač je bez viny a kolegovia sa mu ospravedlnili. Zarážky odteraz visia na dennej zmene na háčiku s veľkým nápisom VRÁTIŤ.',
		'k' => array(
			array( 'typ' => 'pesi', 'u' => 0.15, 'n' => 'odstavené vozne', 't' => 'Prejdi na začiatok nástupišťa a prezri brzdy vozňov.', 'min' => 5, 'q' => array( 'Kolesá sú studené, klátiky sa ich nedotýkajú a na koľajnici je čerstvý odtlačok zarážky. Čo z toho vyplýva?', array( 'Vozne stáli len na vzduchovej brzde a zarážky niekto odobral', 'Niekto vozne odtlačil rukami', 'Vozne sa pohli od vetra' ), 'Štyridsaťtonový vozeň? Pozri sa ešte raz na odtlačok na koľajnici.' ) ),
			array( 'typ' => 'pesi', 'u' => 0.85, 'n' => 'výhybka', 't' => 'Prejdi na druhý koniec nástupišťa a pozri si výhybku.', 'min' => 10, 'q' => array( 'Výhybka je zamknutá a pečať je celá. Čo to znamená?', array( 'Nikto ju v noci neprestavil', 'Posunovač ju prestavil a stratil kľúč', 'Výhybka je pokazená' ), 'Pečať by sa pri prestavení roztrhla. Čo z toho vyplýva?' ) ),
			array( 'typ' => 'pesi', 'u' => 0.5, 'n' => 'kancelária výpravcu', 't' => 'Vráť sa do stredu nástupišťa a pýtaj si zápisy.', 'min' => 10, 'q' => array( 'V denníku stojí: 17:40 denná zmena odniesla dve zarážky na koľaj 5. Posunovač nastúpil až o 19:00. Kde bol, keď sa vozne pohli?', array( 'Pri rušni na opačnom konci stanice, potvrdil to rušňovodič', 'Doma v posteli', 'To sa zistiť nedá' ), 'Prečítaj si denník ešte raz, je v ňom aj podpis rušňovodiča.' ) ),
			array( 'typ' => 'zaver', 'n' => 'záver vyšetrovania', 't' => 'Napíš záver, ako sa to stalo.', 'min' => 3, 'q' => array( 'Čo sa v noci naozaj stalo?', array( 'Denná zmena odniesla zarážky, vzduchová brzda cez noc povolila a vozne sa pohli samy', 'Posunovač vozne odbrzdil a odišiel', 'Neznámy človek prestavil výhybku a vozne odtlačil' ), 'Záver nesedí s dôkazmi. Zarážky chýbali, výhybka bola zapečatená a posunovač bol inde.' ) ),
		),
	),
);
/** Priecestia, ktoré policajt zabezpečí pred korunným vlakom, od Serede po Piešťany. */
const MYTN_PM_PRIEC = array( array( 17.72188, 48.327395, 'priecestie v Šúrovciach' ), array( 17.739075, 48.374817, 'priecestie v Siladiciach' ), array( 17.761756, 48.449542, 'priecestie za Leopoldovom' ) );

/** Pridá misiu pre dvoch do nastavenia raz; čo správca neskôr zmení alebo zmaže, ostane podľa neho. */
add_action( 'init', function () {
	if ( (int) get_option( 'mytn_pm_misie', 0 ) >= MYTN_PM_VER ) {
		return;
	}
	update_option( 'mytn_pm_misie', MYTN_PM_VER );
	$z = json_decode( (string) file_get_contents( MYTN_DIR . 'data/misie-policia.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( is_array( $z ) ) {
		$z            = mytn_misie_clean( $z );
		$o            = mytn_misie_moje();
		$o['hlavne'] += $z['hlavne'];
		$o['bocne']  += $z['bocne'];
		update_option( 'mytn_misie_moje', $o, false );
	}
}, 20 );

function mytn_pm_meta( $uid, $k ) {
	$d = json_decode( (string) get_user_meta( $uid, $k, true ), true );
	return is_array( $d ) ? $d : array();
}

function mytn_pm_uloz( $uid, $k, $d ) {
	update_user_meta( $uid, $k, wp_slash( wp_json_encode( $d, JSON_UNESCAPED_UNICODE ) ) );
}

function mytn_pm_dnes( $uid ) {
	$d = mytn_pm_meta( $uid, 'mytn_pm_dnes' );
	return ( $d['den'] ?? '' ) === wp_date( 'Y-m-d' ) ? $d['m'] : array();
}

function mytn_pm_zapis( $uid, $id ) {
	mytn_pm_uloz( $uid, 'mytn_pm_hotove', array_values( array_unique( array_merge( mytn_pm_meta( $uid, 'mytn_pm_hotove' ), array( $id ) ) ) ) );
}

function mytn_pm_stav( $uid, $now ) {
	return array( 'dnes' => mytn_pm_dnes( $uid ), 'hot' => mytn_pm_meta( $uid, 'mytn_pm_hotove' ), 'priec' => MYTN_PM_PRIEC );
}

/** Možnosti v poradí, ktoré vidí hráč. */
function mytn_pm_kroky( $id, $P ) {
	return array_map( function ( $k, $p ) {
		if ( isset( $k['q'] ) ) {
			$k['q'] = array( $k['q'][0], array_map( fn( $i ) => $k['q'][1][ $i ], $p ) );
		}
		unset( $k['min'] );
		return $k;
	}, MYTN_PM[ $id ]['k'], $P );
}

/** Je hráč tam, kde krok vyžaduje? Vráti '' alebo vysvetlenie. $j = rozbehnutá misia, zapíše si do nej vozeň. */
function mytn_pm_miesto( $uid, &$j, $k, $now ) {
	$m = MYTN_PM[ $j['m'] ];
	$A = mytn_auto_poloha( $uid, $now );
	if ( 'zaver' === $k['typ'] ) {
		return '';
	}
	if ( 'pesi' === $k['typ'] || 'vlak' === $k['typ'] ) {
		$w = mytn_vezie_kde( $uid, mytn_vezie_vsetci( $now ), $now );
		if ( 'pesi' === $k['typ'] ) {
			$s = array_values( array_filter( mytn_stanice_siet(), fn( $x ) => $x[0] === $m['st'] ) )[0] ?? null;
			return $s && $w && ! $A && 'n' === $w[0] && mytn_vzd( $w[2], $w[3], $s[1] / 1e7, $s[2] / 1e7 ) < 0.9 ? '' : 'Na miesto musíš prísť pešo. Je v stanici ' . $m['st'] . '.';
		}
		$v = $w && 'g' === $w[0][0] ? mytn_gvd( (int) substr( $w[0], 1 ) ) : null;
		$S = mytn_stanice_siet();
		$N = $v ? array_map( fn( $z ) => (string) ( $S[ $z['st'] ][0] ?? '' ), $v['z'] ) : array();
		if ( array_diff( $m['cez'], $N ) ) {
			return 'Svedkovia sú len vo vlaku, ktorý ide medzi Bratislavou a Žilinou.';
		}
		$V = (array) ( $j['voz'] ?? array() );
		if ( $V && end( $V ) === $w[0] . '/' . $w[1] ) {
			return 'V tomto vozni si už bol. Prejdi do iného.';
		}
		$j['voz'] = array_merge( $V, array( $w[0] . '/' . $w[1] ) );
		return '';
	}
	if ( ! $A || $A['taxi'] ) {
		return 'Na toto potrebuješ policajné auto.';
	}
	$d = mytn_vzd( $A['x'], $A['y'], $k['p'][0], $k['p'][1] );
	if ( 'stihaj' === $k['typ'] ) {
		$z = $m['k'][ $j['i'] - 1 ]['p'];
		return mytn_vzd( $A['x'], $A['y'], $z[0], $z[1] ) > 2.5 ? '' : 'Dodávka je ešte ďaleko.';
	}
	return $d <= MYTN_PM_KM ? '' : 'Ešte nie si na mieste: ' . $k['n'] . '.';
}

/** Misia pre hru: názov, stanica, limit, odmena a kroky s otázkami v poradí $P. */
function mytn_pm_popis( $id, $P ) {
	$m = MYTN_PM[ $id ];
	return array( 'id' => $id, 'n' => $m['n'], 'st' => $m['st'], 'min' => $m['min'], 'zac' => $m['zac'], 'cez' => $m['cez'] ?? null, 'eur' => $m['eur'], 'kroky' => mytn_pm_kroky( $id, $P ) );
}

/** Akcie mstart, mkrok (o = odpoveď), mzrus. Volá mytn_pol_rest(), hráč už je policajt. */
function mytn_pm_rest( $uid, $in, $now ) {
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'policia', $x, array( 'status' => $s ) );
	$a   = $in['akcia'];
	if ( 'mzrus' === $a ) {
		delete_user_meta( $uid, 'mytn_pm_jazda' );
		return mytn_pm_stav( $uid, $now );
	}
	if ( 'mstart' === $a ) {
		$id = is_string( $in['id'] ?? null ) ? $in['id'] : '';
		if ( ! isset( MYTN_PM[ $id ] ) ) {
			return $zle( 'Táto misia nie je v ponuke.', 400 );
		}
		if ( mytn_cheat( $uid ) ) {
			return $zle( 'Za policajné misie teraz odmenu nedostaneš.' );
		}
		if ( in_array( $id, mytn_pm_dnes( $uid ), true ) ) {
			return $zle( 'Túto misiu si dnes už splnil. Zajtra ju môžeš hrať znova.' );
		}
		$P = array_map( function ( $k ) {
			$p = array_keys( $k['q'][1] ?? array() );
			shuffle( $p );
			return $p;
		}, MYTN_PM[ $id ]['k'] );
		mytn_pm_uloz( $uid, 'mytn_pm_jazda', array( 'm' => $id, 'od' => $now, 'cas' => $now, 'i' => 0, 'zle' => 0, 'P' => $P ) );
		return array( 'od' => $now ) + mytn_pm_popis( $id, $P );
	}
	if ( 'mkrok' !== $a ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	$j = mytn_pm_meta( $uid, 'mytn_pm_jazda' );
	if ( ! $j || ! isset( MYTN_PM[ $j['m'] ] ) || $j['od'] < $now - MYTN_PM_CAS ) {
		return $zle( 'Misia už neplatí. Začni ju znova.' );
	}
	$m = MYTN_PM[ $j['m'] ];
	$k = $m['k'][ $j['i'] ];
	$t = $k['min'] * 1000;
	if ( 'auto' === $k['typ'] && isset( $j['x'] ) ) { // vzdušnou čiarou, rýchlejšie ako 350 km/h sa to nedá
		$t = max( $t, ( mytn_vzd( $j['x'], $j['y'], $k['p'][0], $k['p'][1] ) - 2 * MYTN_PM_KM ) / 350 * 3600000 );
	}
	if ( $now - $j['cas'] < $t ) {
		return $zle( 'straz' === $k['typ'] ? 'Ešte chvíľu stráž, vlak je blízko.' : 'To bolo príliš rýchlo, skús to o chvíľu.' );
	}
	$j2 = $j;
	$x  = mytn_pm_miesto( $uid, $j2, $k, $now );
	if ( '' !== $x ) {
		return $zle( $x );
	}
	if ( isset( $k['q'] ) && 0 !== ( $j['P'][ $j['i'] ][ (int) ( $in['o'] ?? -1 ) ] ?? -1 ) ) {
		++$j['zle'];
		mytn_pm_uloz( $uid, 'mytn_pm_jazda', $j );
		return array( 'dobre' => 0, 't' => $k['q'][2] );
	}
	$A = mytn_auto_poloha( $uid, $now );
	$j = $j2;
	++$j['i'];
	$j['cas'] = $now;
	if ( $A ) {
		$j['x'] = $A['x'];
		$j['y'] = $A['y'];
	} elseif ( 'hpol2' === $j['m'] ) { // auto stojí pri stanici
		$s      = array_values( array_filter( mytn_stanice_siet(), fn( $q ) => $q[0] === $m['st'] ) )[0];
		$j['x'] = $s[1] / 1e7;
		$j['y'] = $s[2] / 1e7;
	}
	if ( $j['i'] < count( $m['k'] ) ) {
		mytn_pm_uloz( $uid, 'mytn_pm_jazda', $j );
		return array( 'dobre' => 1, 'i' => $j['i'] );
	}
	if ( ! delete_user_meta( $uid, 'mytn_pm_jazda' ) ) { // dve hlásenia naraz
		return $zle( 'Misia už bola započítaná.' );
	}
	$D = mytn_pm_dnes( $uid );
	if ( in_array( $j['m'], $D, true ) ) {
		return $zle( 'Túto misiu si dnes už splnil.' );
	}
	mytn_pm_uloz( $uid, 'mytn_pm_dnes', array( 'den' => wp_date( 'Y-m-d' ), 'm' => array_merge( $D, array( $j['m'] ) ) ) );
	$nar = mytn_cele( $in['narazy'] ?? 0, 0, 99 );
	$mes = $m['min'] && $now - $j['od'] > $m['min'] * 60000 ? 1 : 0;
	$n   = round( ( 1 - min( 0.6, 0.1 * $j['zle'] + 0.2 * $nar ) ) * ( $mes ? 0.7 : 1 ), 3 );
	$eur = (int) round( $m['eur'] * $n );
	$xp  = (int) round( $m['xp'] * $n );
	mytn_pripis( $uid, $xp, 0, 0, false, 'policia', false );
	mytn_na_ucet( $uid, $eur, 'urad', 'Policajná misia ' . $m['n'], 'urad-' . $j['m'] . '-' . $uid . '-' . wp_date( 'Ymd' ) );
	mytn_urad_zarobil( $uid, $eur );
	mytn_pz_splat( $uid, $eur );
	mytn_pm_zapis( $uid, $j['m'] );
	return array( 'dobre' => 1, 'koniec' => 1, 'z' => $m['z'], 'eur' => $eur, 'xp' => $xp, 'k' => (int) round( $n * 100 ), 'zle' => $j['zle'], 'narazy' => $nar, 'mes' => $mes, 'profil' => mytn_profil( $uid ), 'misia' => mytn_pm_stav( $uid, $now ) );
}

// ---------------------------------------------------------------- misia pre dvoch

/** Policajt zabezpečil i-te priecestie. Musí tam stáť v aute skôr, než k nemu dôjde vlak; trať vedie na sever. */
function mytn_pm_zaisti( $uid, $in, $now ) {
	global $wpdb;
	$zle = fn( $x ) => new WP_Error( 'policia', $x, array( 'status' => 409 ) );
	$d   = mytn_spol( $uid, $now );
	$i   = (int) ( $in['i'] ?? -1 );
	if ( ! $d || 'policajt' !== $d['rola'] || $d['vodic'] === $uid || ! isset( MYTN_PM_PRIEC[ $i ] ) ) {
		return $zle( 'Priecestia zabezpečuje policajt v misii Korunný vlak.' );
	}
	$m = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' ORDER BY id DESC LIMIT 1", $d['s'] ) ), true ); // phpcs:ignore WordPress.DB
	if ( ! is_array( $m ) || MYTN_PM_DVAJA !== ( $m['vl'] ?? '' ) ) {
		return $zle( 'Rušňovodič ešte misiu Korunný vlak nespustil.' );
	}
	$p = MYTN_PM_PRIEC[ $i ];
	$A = mytn_auto_poloha( $uid, $now );
	if ( ! $A || $A['taxi'] || abs( $A['v'] ) > 1 || mytn_vzd( $A['x'], $A['y'], $p[0], $p[1] ) > MYTN_PM_KM ) {
		return $zle( 'Zastav policajným autom pri priecestí.' );
	}
	$v = mytn_spol_meta( (int) $d['s'] );
	if ( (int) ( $v['kar'] ?? 0 ) >> $i & 1 ) {
		return array( 'i' => $i, 'spol' => mytn_spol_stav( $uid, $now ) );
	}
	$h = mytn_pm_vlak( (int) $d['s'], $now );
	if ( ! $h || $h['y'] > $p[1] ) {
		return $zle( 'Vlak už tadiaľto prešiel. Ponáhľaj sa k ďalšiemu priecestiu.' );
	}
	$v['kar']  = (int) ( $v['kar'] ?? 0 ) | 1 << $i;
	$v['karn'] = count( MYTN_PM_PRIEC );
	mytn_spol_uloz( (int) $d['s'], $v );
	return array( 'i' => $i, 'spol' => mytn_spol_stav( $uid, $now ) );
}

/** Kde je vlak rušňovodiča. */
function mytn_pm_vlak( $uid, $now ) {
	global $wpdb;
	$h = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $uid, $now - 60000 ) ), true ); // phpcs:ignore WordPress.DB
	return is_array( $h ) && isset( $h['x'], $h['y'] ) ? $h : null;
}

/** Korunný vlak dorazil: splnenú misiu dostanú obaja, keď policajt zabezpečil aspoň jedno priecestie. */
function mytn_pm_koniec( $uid, $vl, $now ) {
	if ( MYTN_PM_DVAJA === $vl && 0 === mytn_dvaja_nezapise( $uid, $vl, $now ) ) {
		mytn_pm_zapis( $uid, $vl );
		mytn_pm_zapis( (int) mytn_spol( $uid, $now )['s'], $vl );
	}
}

/** Prečo sa misia teraz nedá začať: treba policajta. V ponuke sa ukáže aj bez neho. */
function mytn_pol_prijat( $uid, $id, $now ) {
	if ( MYTN_PM_DVAJA !== $id ) {
		return '';
	}
	$d = mytn_spol( $uid, $now );
	if ( $d && 'policajt' === $d['rola'] && $d['vodic'] === $uid && '' !== mytn_pol_zakaz( (int) $d['s'], $now ) ) {
		return 'Druhý hráč má prácu policajta zakázanú. Pozvi niekoho iného.';
	}
	return $d && 'policajt' === $d['rola'] && $d['vodic'] === $uid ? '' : 'Túto misiu nemôžeš hrať sám. Pozvi druhého hráča do misie: Karta rušňovodiča, Spolujazdci, alebo klikni na hráča na mape. Keď pozvánku prijme, spusti misiu znova.';
}

/** Prečo hráč misiu nemá odomknutú; prázdne = má. Pri misii pre dvoch stačí úrad jedného z dvojice. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	if ( '' !== $pre || ( MYTN_PM_DVAJA !== $id && ! isset( MYTN_PM[ $id ] ) ) || mytn_urad_ma( $uid ) ) {
		return $pre;
	}
	if ( MYTN_PM_DVAJA !== $id ) {
		return 'Odomkne sa kúpou Dopravného úradu v časti Moje impérium.';
	}
	$d = $uid ? mytn_spol( $uid, (int) round( microtime( true ) * 1000 ) ) : null;
	return mytn_spol_volna( $d ) && mytn_urad_ma( (int) $d['s'] ) ? '' : 'Odomkne sa kúpou Dopravného úradu v časti Moje impérium. Stačí, že ho má jeden z vás dvoch.';
}, 10, 3 );

/** Misie v spoločnom zozname. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$h   = mytn_pm_meta( $uid, 'mytn_pm_hotove' );
	$ma  = $uid && mytn_urad_ma( $uid );
	$u   = mytn_ur_stav( $uid );
	$kup = ! $ma && ! empty( $u['zap'] ) && $u['p'] ? array( 'urad', $u['p'][0]['id'], $u['p'][0]['cena'], 0 ) : null;
	foreach ( MYTN_PM as $id => $m ) {
		$o[] = array( 'st' => $m['st'], 'n' => 'Policajné misie', 'kde' => 'Hrať online', 'typ' => 'specialna', 'nema' => ! $ma, 'kup' => $kup, 'm' => array( array( 'id' => $id, 'n' => $m['n'], 't' => $m['t'], 'hraci' => 1, 'eur' => array( $m['eur'], $m['eur'] ), 'druh' => 'pribeh', 'hot' => in_array( $id, $h, true ) ? 1 : 0, 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $id ) ) ) );
	}
	$q = mytn_misie_moje()['hlavne'][ MYTN_PM_DVAJA ] ?? null;
	if ( ! empty( $q['zap'] ) ) {
		$ob  = mytn_obtiaznosti() ?: array( 1 );
		$o[] = array( 'st' => $q['zac'], 'n' => 'Policajné misie', 'kde' => 'Hrať online', 'typ' => 'specialna', 'nema' => ! $ma, 'kup' => $kup, 'm' => array( array( 'id' => MYTN_PM_DVAJA, 'n' => $q['nazov'], 't' => $q['t'], 'hraci' => 2, 'eur' => array( $q['eur'] * min( $ob ), $q['eur'] * max( $ob ) ), 'druh' => 'pribeh', 'hot' => in_array( MYTN_PM_DVAJA, $h, true ) ? 1 : 0, 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, MYTN_PM_DVAJA ) ) ) );
	}
	return $o;
} );
