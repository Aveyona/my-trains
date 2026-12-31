<?php
/**
 * My Trains: práca policajta. Policajtom je každý, kto vlastní areál Dopravného úradu (includes/urad.php). Hra je v src/policia.js, misie v includes/policia-misie.php.
 * Cestuje zadarmo, kontroluje rušňovodičov, sprievodcov a cestujúcich, rieši konflikty a vyšetruje nehody.
 * Pravidlá, ktoré chránia ostatných hráčov: pokuta sa dá len za priestupok, ktorý zaznamenal server, má pevnú výšku a ten istý hráč ju dostane najviac raz za 6 hodín od všetkých policajtov spolu.
 * Policajt z pokuty nemá nič, za kontrolu dostane rovnako, či pokutu dá alebo nie. Cudzí vlak zastaviť nemôže a záver vyšetrovania nemení vinu, tresty ani otvorenie trate.
 * User meta: mytn_pol = kontroly a rozrobené veci { den, n: { druh: počet }, k: { kľúč: čas }, konf, vys }, mytn_pol_pok = čas poslednej pokuty hráča.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** kľúč => názov pre správcu, najmenej, najviac, základ. Pokuty 300 € a 1 000 € a prestávku 6 hodín schválil majiteľ. */
const MYTN_POL_CISLA = array(
	'vodic'    => array( 'Policajt: odmena za kontrolu rušňovodiča (€)', 0, 100000, 400 ),
	'spr'      => array( 'Policajt: odmena za kontrolu sprievodcu (€)', 0, 100000, 250 ),
	'cest'     => array( 'Policajt: odmena za kontrolu cestujúceho (€)', 0, 100000, 100 ),
	'konf'     => array( 'Policajt: odmena za vyriešený konflikt (€)', 0, 100000, 800 ),
	'nehoda'   => array( 'Policajt: odmena za objasnenú nehodu (€)', 0, 100000, 3000 ),
	'pokr'     => array( 'Pokuta za prekročenú rýchlosť (€)', 0, 10000, 300 ),
	'poks'     => array( 'Pokuta za prejdené návestidlo Stoj (€)', 0, 10000, 1000 ),
	'z1'       => array( 'Policajt: pokuta za prvý neoprávnený výstrel (€)', 0, 10000000, 50000 ),
	'z2'       => array( 'Policajt: pokuta za druhý neoprávnený výstrel (€)', 0, 10000000, 100000 ),
	'z3'       => array( 'Policajt: pokuta za tretí a ďalší neoprávnený výstrel (€)', 0, 10000000, 200000 ),
);
const MYTN_POL_DEN   = array( 'vodic' => 20, 'spr' => 20, 'cest' => 40, 'konf' => 15, 'nehoda' => 10 ); // najviac zaplatených za deň
const MYTN_POL_ZNOVA = 21600000; // ms, ten istý hráč alebo vlak sa znova ráta až po 6 hodinách
const MYTN_POL_NAD   = 10;       // km/h nad povolenou, od ktorých je to priestupok
const MYTN_POL_HAV   = 21600000; // ms, ako dlho sa dá nehoda objasniť

/** Konflikty: kde = vlak alebo stanica, n = názov, t = čo sa deje, o = možnosti (prvá je správna, poradie mieša server), ok = ako to dopadlo, nie = prečo zlá odpoveď nepomohla. */
const MYTN_POL_KONF = array(
	array( 'kde' => 'vlak', 'n' => 'Jedno miesto, dva lístky', 't' => 'Dvaja cestujúci majú miestenku na to isté sedadlo a ani jeden nechce vstať. Sprievodca si nevie rady.', 'o' => array( 'Pozrieť dátum a vlak na oboch miestenkách', 'Vyhodiť oboch z vlaku', 'Nechať sedieť toho, kto kričí hlasnejšie' ), 'ok' => 'Jedna miestenka bola na zajtra. Cestujúci sa ospravedlnil a sadol si o rad ďalej.', 'nie' => 'Hádka je ešte hlasnejšia. Najprv zisti, kto má pravdu.' ),
	array( 'kde' => 'vlak', 'n' => 'Hudba na celý vozeň', 't' => 'Partia púšťa hudbu nahlas, vedľa sa mamička snaží uspať dieťa. Prosba sprievodcu nepomohla.', 'o' => array( 'Pokojne vysvetliť pravidlá a ponúknuť iný vozeň', 'Zobrať im reproduktor', 'Tváriť sa, že nič nepočuješ' ), 'ok' => 'Hudba stíchla a partia sa presunula do posledného vozňa. Dieťa spí.', 'nie' => 'To situáciu len zhoršilo. Skús to pokojne a podľa pravidiel.' ),
	array( 'kde' => 'vlak', 'n' => 'Bicykel vo dverách', 't' => 'Bicykel stojí priečne pri dverách a ľudia sa cez neho hádajú. O chvíľu bude stanica.', 'o' => array( 'Presunúť bicykel na miesto pre bicykle', 'Vyložiť bicykel na najbližšom nástupišti', 'Požiadať ľudí, aby ho preliezli' ), 'ok' => 'Bicykel visí na držiaku a dvere sú voľné. Majiteľ sa červená, ale ďakuje.', 'nie' => 'Dvere ostali zablokované. Nájdi bicyklu správne miesto.' ),
	array( 'kde' => 'vlak', 'n' => 'Stratená peňaženka', 't' => 'Pán tvrdí, že mu sused ukradol peňaženku. Sused sa bráni a ukazuje prázdne vrecká.', 'o' => array( 'Spýtať sa, kde ju mal naposledy, a prezrieť sedadlo', 'Hneď obviniť suseda', 'Poslať oboch do iného vozňa' ), 'ok' => 'Peňaženka zapadla medzi sedadlo a stenu. Pán sa susedovi ospravedlnil a kúpil mu čaj.', 'nie' => 'Bez dôkazu nikoho neobviňuj. Začni tým, čo vieš overiť.' ),
	array( 'kde' => 'vlak', 'n' => 'Pes bez košíka', 't' => 'Pani sa bojí veľkého psa, majiteľ tvrdí, že je dobrák. Pes má vodítko, košík nie.', 'o' => array( 'Požiadať majiteľa, nech psovi nasadí košík', 'Zavrieť psa na toaletu', 'Presvedčiť paniu, aby sa nebála' ), 'ok' => 'Košík bol v batohu. Pes spokojne leží a pani si ho nakoniec aj pohladila.', 'nie' => 'Tak to nepôjde. Čo hovoria pravidlá o veľkých psoch vo vlaku?' ),
	array( 'kde' => 'vlak', 'n' => 'Lístok na opačný smer', 't' => 'Cestujúci má lístok, ale na vlak opačným smerom. Sprievodca chce pokutu, cestujúci plače.', 'o' => array( 'Overiť lístok a pomôcť mu prestúpiť v ďalšej stanici', 'Zobrať mu batoh ako zálohu', 'Zatiahnuť záchrannú brzdu' ), 'ok' => 'Bol to omyl. Sprievodca mu napísal, kde má prestúpiť a kedy ide vlak späť.', 'nie' => 'To by nebolo správne. Zisti, či to bol úmysel alebo omyl.' ),
	array( 'kde' => 'stanica', 'n' => 'Hádka o posledný taxík', 't' => 'Pred stanicou stojí jeden taxík a hádajú sa oň dve rodiny s kuframi.', 'o' => array( 'Zistiť, kam idú, a dohodnúť spoločnú cestu', 'Poslať taxík preč', 'Dať taxík tomu, kto pribehol rýchlejšie' ), 'ok' => 'Obe rodiny idú do tej istej ulice. Kufre sa zmestili a cestu si rozdelili.', 'nie' => 'Teraz sa hnevajú všetci. Najprv sa ich spýtaj, kam vlastne idú.' ),
	array( 'kde' => 'stanica', 'n' => 'Za žltou čiarou', 't' => 'Skupina si robí fotky na samom okraji nástupišťa a vlak už hlásia. Výpravca na nich márne píska.', 'o' => array( 'Odviesť ich za žltú čiaru a vysvetliť prečo', 'Pridať sa k fotke', 'Počkať, kým vlak zatrúbi' ), 'ok' => 'Skupina stojí za čiarou a vlak prešiel bezpečne. Fotka aj s vlakom sa im vydarila.', 'nie' => 'Vlak je čoraz bližšie. Najprv ich dostaň do bezpečia.' ),
	array( 'kde' => 'stanica', 'n' => 'Skratka cez koľaje', 't' => 'Dvaja chlapci chcú prejsť cez koľaje, lebo podchod je vraj ďaleko. Ich kamarát už stojí na druhej strane.', 'o' => array( 'Zastaviť ich a previesť podchodom', 'Pozrieť, či nejde vlak, a pustiť ich', 'Zakričať na kamaráta, nech ide tiež späť cez koľaje' ), 'ok' => 'Cez podchod to trvalo minútu. Práve vtedy stanicou prešiel nákladný vlak.', 'nie' => 'Cez koľaje sa nechodí nikdy, ani keď vlak nevidno.' ),
	array( 'kde' => 'stanica', 'n' => 'Zabudnutý kufor', 't' => 'Na lavičke stojí kufor bez majiteľa. Ľudia sa hádajú, či ho otvoriť alebo odniesť.', 'o' => array( 'Nedotýkať sa ho a dať vyhlásiť staničný rozhlas', 'Otvoriť ho a pozrieť dovnútra', 'Odniesť ho domov' ), 'ok' => 'Po hlásení pribehla pani z cukrárne. Kufor bol plný vianočných oblátok.', 'nie' => 'Cudziu batožinu nechaj tak. Kto by mohol nájsť majiteľa najrýchlejšie?' ),
	array( 'kde' => 'stanica', 'n' => 'Kto bol prvý pri okienku', 't' => 'V rade na lístky sa dvaja predbiehajú a ostatným uteká vlak.', 'o' => array( 'Poslať jedného k automatu a s druhým dokončiť rad', 'Zavrieť pokladnicu', 'Nechať ich, nech si to vybavia sami' ), 'ok' => 'Automat aj pokladnica stíhajú. Všetci majú lístok a vlak nikomu neušiel.', 'nie' => 'Rad stojí ďalej. Ako vybaviť viac ľudí naraz?' ),
);

/** Príčiny nehôd: v = vysvetlenie, s = stopy, ktoré na ňu ukazujú. */
const MYTN_POL_PRICINY = array(
	'stoj'    => array( 'v' => 'Vlak prešiel návestidlo Stoj.', 's' => array( 'Záznam stavadla ukazuje, že návestidlo pred miestom nehody svietilo načerveno.', 'Svedok pri trati videl vlak prejsť okolo červeného svetla.', 'Rýchlomer v rušni zapísal, že vlak pri návestidle nezastavil.' ) ),
	'bezpov'  => array( 'v' => 'Vlak odišiel zo stanice bez povolenia.', 's' => array( 'Výpravca v denníku nemá zapísaný súhlas s odchodom.', 'Svedok na nástupišti počul, ako výpravca na vlak píska, aby zastavil.', 'Záznam rušňa ukazuje rozjazd skôr, než sa návestidlo prestavilo.' ) ),
	'cuval'   => array( 'v' => 'Vlak cúval proti inému vlaku.', 's' => array( 'Páka smeru v rušni ostala v polohe dozadu.', 'Stopy na koľajniciach vedú proti smeru jazdy.', 'Svedok videl posledný vozeň ísť dozadu.' ) ),
	'zakruta' => array( 'v' => 'Vlak išiel do zákruty príliš rýchlo.', 's' => array( 'Vonkajšia koľajnica v oblúku je odretá až po hranu.', 'Rýchlomer ukazuje v oblúku viac, než dovoľuje tabuľa.', 'Kolesá vyšli z koľaje smerom von zo zákruty.' ) ),
	'zaraz'   => array( 'v' => 'Vlak nezastavil pred zarážadlom.', 's' => array( 'Zarážadlo je posunuté a brzdné stopy sa začínajú tesne pred ním.', 'Svedok videl vlak prichádzať na koniec koľaje bez spomalenia.', 'Záznam rušňa ukazuje, že brzdenie sa začalo neskoro.' ) ),
	'nebrzdil' => array( 'v' => 'Rušňovodič napriek výstrahe nebrzdil.', 's' => array( 'Na koľajniciach nie sú žiadne brzdné stopy.', 'Výstraha v rušni znela dlho pred nárazom.', 'Svedok hovorí, že vlak pred nárazom nespomalil.' ) ),
	'rychlo'  => array( 'v' => 'Vlak išiel rýchlejšie, než bolo povolené.', 's' => array( 'Rýchlomer v rušni zapísal viac, než dovoľuje trať.', 'Brzdné stopy sú oveľa dlhšie, než by mali byť.', 'Svedok hovorí, že taký rýchly vlak tu ešte nevidel.' ) ),
	'odstup'  => array( 'v' => 'Vlak narazil do vlaku alebo vozňov pred sebou, lebo nestihol zastaviť.', 's' => array( 'Čelo jedného vlaku je zaklinené do konca druhého.', 'Brzdné stopy sa začínajú až kúsok pred miestom nárazu.', 'Svedok videl, že vpredu niečo stálo a vlak zozadu prichádzal.' ) ),
	'auto'    => array( 'v' => 'Auto vošlo na priecestie pred prichádzajúci vlak.', 's' => array( 'Na ceste pred priecestím nie sú stopy brzdenia auta.', 'Rušňovodič trúbil a brzdil, záznam rušňa to potvrdzuje.', 'Svedok videl auto vojsť na koľaje, keď už bolo vlak počuť.' ) ),
	'technika' => array( 'v' => 'Automatika vlaku včas nezastavila, človek chybu neurobil.', 's' => array( 'V pamäti automatiky chýba posledné hlásenie o voľnej trati.', 'Brzdy sú v poriadku, povel na brzdenie však prišiel neskoro.', 'Záznam ukazuje, že vlak nikto neviedol ručne.' ) ),
	'vyhybka' => array( 'v' => 'Výhybka bola pokazená a vlak poslala na zlú koľaj.', 's' => array() ),
	'strom'   => array( 'v' => 'Na trať spadol strom.', 's' => array() ),
);

function mytn_pol_nast() {
	$o = get_option( 'mytn_urad_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array();
	foreach ( MYTN_POL_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

/** Čo policajt za prácu dostane a koľkokrát denne, pre kartu úradu a panel v hre. */
function mytn_pol_cennik() {
	return array( 'eur' => mytn_pol_nast(), 'den' => MYTN_POL_DEN, 'h' => intdiv( MYTN_POL_ZNOVA, 3600000 ) );
}

function mytn_pol_meta( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_pol', true ), true );
	$d = is_array( $d ) ? $d : array();
	if ( ( $d['den'] ?? '' ) !== wp_date( 'Y-m-d' ) ) {
		$d['den'] = wp_date( 'Y-m-d' );
		$d['n']   = array();
	}
	return $d + array( 'n' => array(), 'k' => array(), 'konf' => null, 'vys' => null );
}

function mytn_pol_uloz( $uid, $d, $now ) {
	$d['k'] = array_filter( $d['k'], fn( $t ) => $t > $now - MYTN_POL_ZNOVA );
	update_user_meta( $uid, 'mytn_pol', wp_slash( wp_json_encode( $d, JSON_UNESCAPED_UNICODE ) ) );
}

/** Zaplatí policajtovi prácu $druh nad vecou $kluc. Vráti € (0 = v posledných 6 hodinách už bola, denný počet je plný alebo hráč podvádza). Zmení $d, uložiť ho má volajúci. */
function mytn_pol_odmena( $uid, &$d, $druh, $kluc, $popis, $podiel, $now ) {
	$k = $druh . '-' . $kluc;
	if ( isset( $d['k'][ $k ] ) && $d['k'][ $k ] > $now - MYTN_POL_ZNOVA ) {
		return 0;
	}
	$d['k'][ $k ] = $now;
	if ( (int) ( $d['n'][ $druh ] ?? 0 ) >= MYTN_POL_DEN[ $druh ] || mytn_cheat( $uid ) ) {
		return 0;
	}
	$e = (int) round( mytn_pol_nast()[ $druh ] * $podiel );
	if ( $e <= 0 || ! mytn_na_ucet( $uid, $e, 'urad', $popis, 'urad-' . $k . '-' . $uid . '-' . base_convert( (string) $now, 10, 36 ) ) ) {
		return 0;
	}
	$d['n'][ $druh ] = (int) ( $d['n'][ $druh ] ?? 0 ) + 1;
	mytn_urad_zarobil( $uid, $e );
	mytn_pz_splat( $uid, $e );
	return $e;
}

/** Je policajt pri vlaku hráča $komu? Vezie sa v ňom, alebo stojí vonku do 150 m od neho a vlak stojí. Vráti polohu vlaku alebo null. */
function mytn_pol_pri_vlaku( $uid, $komu, $V, $now ) {
	global $wpdb;
	$h = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $komu, $now - 40000 ) ), true ); // phpcs:ignore WordPress.DB
	$ja = mytn_vezie_kde( $uid, $V, $now );
	if ( ! is_array( $h ) || ! $ja ) {
		return null;
	}
	if ( 'h' . $komu === $ja[0] ) {
		return $h;
	}
	return 'n' === $ja[0] && abs( (float) ( $h['v'] ?? 0 ) ) < 0.3 && isset( $h['x'], $h['y'] ) && mytn_vzd( $ja[2], $ja[3], $h['x'], $h['y'] ) < 0.15 ? $h : null;
}

/** Priestupok, ktorý server zaznamenal v posledných hláseniach vlaku: array( co = stoj | rychlo, nad km/h ) alebo null. */
function mytn_pol_priestupok( $uid, $now ) {
	$s = mytn_skrinka_sucet( $uid, $now, 90 );
	if ( ! $s ) {
		return null;
	}
	return $s['stoj'] ? array( 'co' => 'stoj', 'nad' => (int) round( $s['nad'] ) ) : ( $s['nad'] >= MYTN_POL_NAD ? array( 'co' => 'rychlo', 'nad' => (int) round( $s['nad'] ) ) : null );
}

/** Akcie /policia: stav, vodic, pokuta, napomen, sprievodca, cestujuci, vlak (kontrola vlaku z cestovného poriadku), konflikt, konfliktodp, nehody, vysetruj, zaver a akcie misií. */
function mytn_pol_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = is_string( $in['akcia'] ?? null ) ? $in['akcia'] : '';
	$now = (int) round( microtime( true ) * 1000 );
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'policia', $x, array( 'status' => $s ) );
	if ( 'stav' === $a ) {
		return array( 'ma' => mytn_urad_ma( $uid ) ? 1 : 0, 'prac' => mytn_pol_cennik(), 'dnes' => (object) mytn_pol_meta( $uid )['n'], 'zb' => mytn_pz_stav( $uid, $now ) ) + ( function_exists( 'mytn_pm_stav' ) ? array( 'misia' => mytn_pm_stav( $uid, $now ) ) : array() );
	}
	if ( 'mzaisti' === $a ) { // druhý hráč v misii pre dvoch úrad vlastniť nemusí
		if ( '' !== mytn_pol_zakaz( $uid, $now ) ) {
			return $zle( mytn_pol_zakaz( $uid, $now ), 403 );
		}
		return mytn_pm_zaisti( $uid, $in, $now );
	}
	if ( ! mytn_urad_ma( $uid ) ) {
		return $zle( 'Policajtom je len majiteľ Dopravného úradu. Kúpiš ho v Mojom biznise.', 403 );
	}
	if ( 'zskuska' === $a ) {
		return mytn_pz_skuska( $uid, $in, $now );
	}
	$zak = mytn_pol_zakaz( $uid, $now );
	if ( '' !== $zak ) {
		return $zle( $zak, 403 );
	}
	if ( 'zvypoved' !== $a && ( mytn_pz_meta( $uid )['vys']['cas'] ?? $now ) < $now - MYTN_PZ_ODPOV ) {
		return $zle( 'Najprv odpovedz vyšetrovaniu, ktoré preveruje tvoj výstrel. Nájdeš ho v ponuke Polícia.' );
	}
	if ( 'z' === ( $a[0] ?? '' ) && 'zaver' !== $a ) {
		return mytn_pz_rest( $uid, $in, $now );
	}
	if ( 'm' === ( $a[0] ?? '' ) && function_exists( 'mytn_pm_rest' ) ) {
		return mytn_pm_rest( $uid, $in, $now );
	}
	if ( 'nehody' === $a ) {
		return array( 'nehody' => mytn_pol_nehody( $uid, $now ) );
	}
	$d    = mytn_pol_meta( $uid );
	$V    = mytn_vezie_vsetci( $now );
	$komu = (int) ( $in['komu'] ?? 0 );
	$hot  = function ( $o ) use ( $uid, &$d, $now ) {
		mytn_pol_uloz( $uid, $d, $now );
		return $o + array( 'ok' => true, 'dnes' => (object) $d['n'], 'profil' => mytn_profil( $uid ) );
	};
	if ( in_array( $a, array( 'vodic', 'pokuta', 'napomen', 'sprievodca', 'cestujuci' ), true ) && ( $komu < 1 || $komu === $uid || ! get_userdata( $komu ) ) ) {
		return $zle( 'Tento hráč sa nenašiel.', 400 );
	}
	if ( 'vodic' === $a ) {
		if ( ! mytn_pol_pri_vlaku( $uid, $komu, $V, $now ) ) {
			return $zle( 'Rušňovodiča skontroluješ, keď sa vezieš v jeho vlaku alebo stojíš pri ňom a vlak stojí.' );
		}
		$p             = mytn_pol_priestupok( $komu, $now );
		$b             = mytn_tresty( $komu, (float) $wpdb->get_var( $wpdb->prepare( "SELECT km FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $komu ) ), $now )['b']; // phpcs:ignore WordPress.DB
		$kon           = array( 'pr' => $p, 'cas' => $now );
		$d['kon']      = array( $komu => $kon );
		$eur           = mytn_pol_odmena( $uid, $d, 'vodic', 'h' . $komu, 'Policajná kontrola rušňovodiča', 1, $now );
		$zn            = $now - (int) get_user_meta( $komu, 'mytn_pol_pok', true ) < MYTN_POL_ZNOVA;
		$n             = mytn_pol_nast();
		if ( ! $p ) {
			mytn_spol_sprava( $uid, $komu, 'polkontrola', '', -1, $now );
		}
		return $hot( array( 'meno' => mytn_meno( $komu ), 'preukaz' => mytn_vycvik_ma( $komu ) ? 1 : 0, 'body' => (int) $b, 'pr' => $p, 'pok' => ! $p || $zn ? 0 : $n[ 'stoj' === $p['co'] ? 'poks' : 'pokr' ], 'uz' => $zn ? 1 : 0, 'eur' => $eur ) );
	}
	if ( 'pokuta' === $a || 'napomen' === $a ) {
		$k = $d['kon'][ $komu ] ?? null;
		if ( ! $k || $k['cas'] < $now - 600000 || empty( $k['pr'] ) ) {
			return $zle( 'Najprv rušňovodiča skontroluj. Pokutu dostane len za priestupok, ktorý je v zázname jeho vlaku.' );
		}
		unset( $d['kon'] );
		if ( 'napomen' === $a ) {
			mytn_spol_sprava( $uid, $komu, 'polnapom', $k['pr']['co'], -1, $now );
			return $hot( array( 'pok' => 0 ) );
		}
		if ( $now - (int) get_user_meta( $komu, 'mytn_pol_pok', true ) < MYTN_POL_ZNOVA ) {
			return $zle( 'Tento rušňovodič už v posledných 6 hodinách pokutu dostal. Môžeš ho napomenúť.' );
		}
		update_user_meta( $komu, 'mytn_pol_pok', $now ); // skôr než platba, dvaja policajti naraz dajú len jednu
		$e = mytn_pol_strhni( $komu, mytn_pol_nast()[ 'stoj' === $k['pr']['co'] ? 'poks' : 'pokr' ], 'stoj' === $k['pr']['co'] ? 'Pokuta od polície: prejdené návestidlo Stoj' : 'Pokuta od polície: prekročená rýchlosť', 'urad-pokuta-' . $komu . '-' . $uid . '-' . $k['cas'] );
		mytn_spol_sprava( $uid, $komu, 'polpokuta', $e . '|' . $k['pr']['co'] . '|' . $k['pr']['nad'], -1, $now );
		return $hot( array( 'pok' => $e ) );
	}
	if ( 'sprievodca' === $a || 'cestujuci' === $a ) {
		$ja = mytn_vezie_kde( $uid, $V, $now );
		$on = mytn_vezie_kde( $komu, $V, $now );
		if ( ! $ja || ! $on || 'n' === $ja[0] || $ja[0] !== $on[0] ) {
			return $zle( 'Tento hráč už v tvojom vlaku nie je.' );
		}
		if ( 'sprievodca' === $a ) {
			if ( empty( $V[ $komu ]['spr'] ) ) {
				return $zle( 'Tento hráč v tomto vlaku nepracuje ako sprievodca.' );
			}
			$ma  = mytn_sprievodca_ma( $komu );
			$eur = mytn_pol_odmena( $uid, $d, 'spr', 'h' . $komu, 'Policajná kontrola sprievodcu', 1, $now );
			mytn_spol_sprava( $uid, $komu, 'polkontrola', 'spr', -1, $now );
			return $hot( array( 'meno' => mytn_meno( $komu ), 'vycvik' => $ma ? 1 : 0, 'eur' => $eur ) );
		}
		$r = mytn_cestujuci_rest( $uid, array( 'akcia' => 'ceskontrola', 'komu' => $komu ), $now );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$eur = mytn_pol_odmena( $uid, $d, 'cest', 'h' . $komu, 'Policajná kontrola cestujúceho', 1, $now );
		return $hot( array( 'meno' => mytn_meno( $komu ), 'listok' => $r['listok'], 'uz' => (int) ( $r['uz'] ?? 0 ), 'pok' => (int) ( $r['eur'] ?? 0 ), 'eur' => $eur ) );
	}
	if ( 'vlak' === $a ) { // posádka a cestujúci vlaku z cestovného poriadku
		$co = in_array( $in['co'] ?? '', array( 'vodic', 'spr', 'cest' ), true ) ? $in['co'] : '';
		$ja = mytn_vezie_kde( $uid, $V, $now );
		if ( ! $co || ! $ja || 'g' !== $ja[0][0] ) {
			return $zle( 'Skontrolovať ich môžeš, len keď sa v tom vlaku vezieš.' );
		}
		$eur = mytn_pol_odmena( $uid, $d, $co, $ja[0], array( 'vodic' => 'Policajná kontrola rušňovodiča', 'spr' => 'Policajná kontrola sprievodcu', 'cest' => 'Policajná kontrola cestujúceho' )[ $co ], 1, $now );
		return $hot( array( 'eur' => $eur ) );
	}
	if ( 'konflikt' === $a ) {
		$ja = mytn_vezie_kde( $uid, $V, $now );
		if ( ! $ja || ( 'n' === $ja[0] && ! mytn_cestujuci_kde( $uid ) ) ) {
			return $zle( 'Konflikty sa riešia vo vlaku alebo v stanici.' );
		}
		$c = $d['konf'];
		if ( ! $c || ! empty( $c['hot'] ) || $c['cas'] < $now - 900000 || $c['k'] !== $ja[0] ) {
			if ( $c && $c['cas'] > $now - 240000 ) {
				return $zle( 'Všade je pokoj, skús to o chvíľu.' );
			}
			$L = array_keys( array_filter( MYTN_POL_KONF, fn( $x ) => ( 'n' === $ja[0] ? 'stanica' : 'vlak' ) === $x['kde'] ) );
			$L = array_values( array_diff( $L, array( $c['i'] ?? -1 ) ) );
			$p = range( 0, 2 );
			shuffle( $p );
			$c = array( 'i' => $L[ wp_rand( 0, count( $L ) - 1 ) ], 'p' => $p, 'cas' => $now, 'k' => $ja[0], 'zle' => 0 );
		}
		$d['konf'] = $c;
		$x         = MYTN_POL_KONF[ $c['i'] ];
		return $hot( array( 'n' => $x['n'], 't' => $x['t'], 'o' => array_map( fn( $i ) => $x['o'][ $i ], $c['p'] ) ) );
	}
	if ( 'konfliktodp' === $a ) {
		$c = $d['konf'];
		$v = (int) ( $in['o'] ?? -1 );
		if ( ! $c || ! empty( $c['hot'] ) || ! isset( $c['p'][ $v ] ) ) {
			return $zle( 'Tento konflikt je už vyriešený.' );
		}
		$x = MYTN_POL_KONF[ $c['i'] ];
		if ( 0 !== $c['p'][ $v ] ) {
			++$d['konf']['zle'];
			return $hot( array( 'dobre' => 0, 't' => $x['nie'] ) );
		}
		$d['konf']['hot'] = 1;
		$d['konf']['cas'] = $now;
		return $hot( array( 'dobre' => 1, 't' => $x['ok'], 'eur' => mytn_pol_odmena( $uid, $d, 'konf', 'c' . $now, 'Vyriešený konflikt: ' . $x['n'], $c['zle'] ? 0.5 : 1, $now ) ) );
	}
	if ( 'vysetruj' === $a || 'zaver' === $a ) {
		$id = is_string( $in['id'] ?? null ) ? $in['id'] : '';
		$N  = array_column( mytn_pol_nehody( $uid, $now, true ), null, 'id' )[ $id ] ?? null;
		if ( ! $N ) {
			return $zle( 'Túto nehodu už nie je možné vyšetrovať.' );
		}
		if ( $N['hot'] ) {
			return $zle( 'Túto nehodu si už uzavrel.' );
		}
		if ( in_array( $uid, $N['kto'], true ) ) {
			return $zle( 'Vlastnú nehodu vyšetrovať nemôžeš, musí to urobiť iný policajt.' );
		}
		$A = mytn_auto_poloha( $uid, $now );
		$j = $A ? array( 'n', -1, $A['x'], $A['y'] ) : mytn_vezie_kde( $uid, $V, $now );
		if ( ! $j || 'n' !== $j[0] || mytn_vzd( $j[2], $j[3], $N['x'], $N['y'] ) > 0.5 ) {
			return $zle( 'Na miesto nehody musíš najprv prísť.' );
		}
		if ( 'vysetruj' === $a ) {
			$vys = $d['vys'];
			if ( ! $vys || $vys['id'] !== $id ) {
				$ine = array_values( array_diff( array_keys( MYTN_POL_PRICINY ), $N['pr'] ) );
				shuffle( $ine );
				$o = array_merge( array( $N['pr'][0] ), array_slice( $ine, 0, 3 ) );
				shuffle( $o );
				$vys = array( 'id' => $id, 'o' => $o, 'zle' => 0, 'cas' => $now );
			}
			$d['vys'] = $vys;
			return $hot( array( 'stopy' => MYTN_POL_PRICINY[ $N['pr'][0] ]['s'], 'o' => array_map( fn( $k ) => MYTN_POL_PRICINY[ $k ]['v'], $vys['o'] ), 'popis' => $N['t'] ) );
		}
		$vys = $d['vys'];
		$k   = $vys && $vys['id'] === $id ? $vys['o'][ (int) ( $in['o'] ?? -1 ) ] ?? '' : '';
		if ( '' === $k ) {
			return $zle( 'Najprv preskúmaj stopy na mieste.' );
		}
		if ( $k !== $N['pr'][0] ) {
			++$d['vys']['zle'];
			return $hot( array( 'dobre' => 0, 't' => 'Toto vysvetlenie nesedí so stopami. Prejdi si ich ešte raz.' ) );
		}
		$d['vys'] = null;
		mytn_pol_zapis_zaver( $uid, $id, $now );
		$t = 'Vyšetrené: ' . MYTN_POL_PRICINY[ $k ]['v'];
		foreach ( $N['kto'] as $u ) {
			mytn_spol_sprava( $uid, $u, 'polzaver', $t, -1, $now );
		}
		return $hot( array( 'dobre' => 1, 't' => $t, 'eur' => mytn_pol_odmena( $uid, $d, 'nehoda', $id, 'Objasnená nehoda na trati', $vys['zle'] ? 0.5 : 1, $now ) ) );
	}
	return $zle( 'Neznáma akcia.', 400 );
}

/** Strhne pokutu; kto nemá dosť, zaplatí, čo má. Vráti, koľko naozaj zaplatil. */
function mytn_pol_strhni( $uid, $eur, $popis, $raz ) {
	global $wpdb;
	if ( $eur < 1 || mytn_zaplat( $uid, $eur, 'pokuta', $popis, $raz ) ) {
		return max( 0, $eur );
	}
	if ( mytn_pohyb_je( $raz ) ) {
		return 0;
	}
	$eur = min( $eur, max( 0, (int) $wpdb->get_var( $wpdb->prepare( "SELECT peniaze FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ) ) ); // phpcs:ignore WordPress.DB
	return $eur && mytn_zaplat( $uid, $eur, 'pokuta', $popis, $raz ) ? $eur : 0;
}

/** Uzavreté nehody: id => [ policajti ], drží sa len po dobu, kedy sa dá vyšetrovať. */
function mytn_pol_zavery( $now ) {
	$o = get_option( 'mytn_pol_zavery', array() );
	return array_filter( is_array( $o ) ? $o : array(), fn( $x ) => $x['cas'] > $now - 2 * MYTN_POL_HAV );
}

function mytn_pol_zapis_zaver( $uid, $id, $now ) {
	$Z                 = mytn_pol_zavery( $now );
	$Z[ $id ]['cas']   = $now;
	$Z[ $id ]['kto'][] = (int) $uid;
	update_option( 'mytn_pol_zavery', $Z, false );
}

/** Nehody za posledných 6 hodín: id, x, y, cas, t = čo sa stalo, hot = policajt ju už uzavrel. S $vsetko aj pr = príčiny od najdôležitejšej a kto = účastníci. Záznamy nehôd sa len čítajú. */
function mytn_pol_nehody( $uid, $now, $vsetko = false ) {
	global $wpdb;
	$o = array();
	$Z = mytn_pol_zavery( $now );
	$P = array( 'návestidlo Stoj' => 'stoj', 'bez povolenia' => 'bezpov', 'cúval' => 'cuval', 'zákrute' => 'zakruta', 'zarážadlom' => 'zaraz', 'nebrzdil' => 'nebrzdil', 'protiidúcim' => 'nebrzdil', 'rýchlejšie' => 'rychlo', 'narazil do' => 'odstup', 'automatika' => 'technika' );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, cas, a, b, data FROM {$wpdb->prefix}mytn_havarie WHERE cas > %d ORDER BY id DESC LIMIT 30", $now - MYTN_POL_HAV ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( (string) $r->data, true );
		if ( ! is_array( $d ) || empty( $d['x'] ) || empty( $d['y'] ) ) {
			continue;
		}
		$H  = array_values( array_filter( (array) ( $d['hraci'] ?? array() ), 'is_array' ) );
		$t  = array();
		foreach ( $H as $i => $u ) {
			$iny = $H[ 1 - $i ] ?? array();
			$t   = array_merge( $t, mytn_hav_previnenia( $u + array( 'naraza' => 0, 'cervena' => 0, 'bezpov' => 0, 'vystraha' => 0, 'stalPred' => 0, 'brzdil' => 0, 'v' => 0, 'nadrych' => 0, 'cuval' => 0 ), empty( $u['id'] ), $d['typ'] ?? '', $iny + array( 'cuval' => 0 ) )[1] );
		}
		$pr = array();
		foreach ( $P as $slovo => $k ) {
			if ( array_filter( $t, fn( $x ) => str_contains( $x, $slovo ) ) ) {
				$pr[] = $k;
			}
		}
		$o[] = array( 'id' => 'h' . $r->id, 'x' => (float) $d['x'], 'y' => (float) $d['y'], 'cas' => (int) $r->cas, 't' => ! $H ? 'Zrážka vlakov, ktoré viedla automatika.' : ( 'oproti' === ( $d['typ'] ?? '' ) ? 'Čelná zrážka vlakov.' : 'Náraz vlaku.' ), 'pr' => array_values( array_unique( $pr ) ) ?: array( 'technika' ), 'kto' => array_values( array_filter( array( (int) $r->a, (int) $r->b ) ) ) );
	}
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, cas, auto, hrac, data FROM {$wpdb->prefix}mytn_autovlak WHERE cas > %d ORDER BY id DESC LIMIT 20", $now - MYTN_POL_HAV ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( (string) $r->data, true );
		if ( ! empty( $d['x'] ) && ! empty( $d['y'] ) ) {
			$o[] = array( 'id' => 'a' . $r->id, 'x' => (float) $d['x'], 'y' => (float) $d['y'], 'cas' => (int) $r->cas, 't' => 'Zrážka vlaku s autom.', 'pr' => array( empty( $d['vlakvin'] ) ? 'auto' : 'rychlo' ), 'kto' => array_values( array_filter( array( (int) $r->auto, (int) $r->hrac ) ) ) );
		}
	}
	return array_map( function ( $x ) use ( $Z, $uid, $vsetko ) {
		$x['hot'] = in_array( (int) $uid, $Z[ $x['id'] ]['kto'] ?? array(), true ) ? 1 : 0;
		if ( ! $vsetko ) {
			$x['moja'] = in_array( (int) $uid, $x['kto'], true ) ? 1 : 0;
			unset( $x['pr'], $x['kto'] );
		}
		return $x;
	}, $o );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/policia', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_pol_rest' ) ) );
} );
