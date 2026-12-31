<?php
/**
 * My Trains: pokuty od policajta, odobratie preukazu, cesta na policajné oddelenie a námietky. Hra je v src/policia.js, rozhovory v src/policia-rozhovor.js.
 * Policajt smie dať pokutu komukoľvek za čokoľvek a koľkokrát chce, rozhodol majiteľ 31. 12. 2026. Preto má každá pokuta uloženú istotu: zaz = čo o dôvode hovoril záznam servera v tej chvíli
 * (ano = potvrdzuje ho, nie = nič o ňom nevie, opak = odporuje mu). Podľa nej sa rozhodne námietka, nie podľa toho, čo tvrdí hra.
 * Podiel policajta z pokuty, ktorú záznam nepotvrdzuje, sa vyplatí až po lehote na námietku. Inak by si dvaja hráči pokutou a jej vrátením vyrábali peniaze.
 * Riadok tabuľky mytn_pokuty: co = pokuta | preukaz | oddelenie, stav = caka (odpoveď, či pôjde na oddelenie) | ide | plati | potvrdena | zrusena | pochyb (policajt pochybil),
 * koniec = dokedy je odobratý preukaz alebo dokedy má prísť na oddelenie, rozh = kedy sa rozhodlo o námietke, dlh = čo policajt z pokuty za pochybenie ešte nezaplatil.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Dôvody, rovnaké kľúče má src/policia-rozhovor.js. */
const MYTN_PP_DOVODY = array(
	'rychlo'      => 'prekročená rýchlosť',
	'stoj'        => 'prejdené návestidlo Stoj',
	'listok'      => 'jazda bez lístka',
	'vyrusovanie' => 'vyrušovanie',
	'kolaje'      => 'pohyb po koľajisku',
	'doklad'      => 'nepreukázanie sa',
	'pasovanie'   => 'pašovanie',
	'iny'         => 'iný dôvod',
);
const MYTN_PP_KON   = 600000;     // ms, kontrola platí 10 minút, potom treba novú
const MYTN_PP_ODPOV = 90000;      // ms na odpoveď, či pôjde na oddelenie (hra ukazuje 60 s, zvyšok je na spojenie)
const MYTN_PP_CESTA = 600000;     // ms od vystúpenia z vlaku, za ktoré má na oddelenie prísť; potom je voľný aj tak
const MYTN_PP_VLAK  = 3600000;    // ms, najdlhšie čakanie na najbližšiu stanicu
const MYTN_PP_OBD   = 2592000000; // ms, 30 dní, za ktoré sa pochybenia spočítavajú
const MYTN_PP_NPC   = 3;          // toľko cestujúcich v jednom vlaku z cestovného poriadku sa dá skontrolovať za 6 hodín

function mytn_pp_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_pokuty';
}

function mytn_pokuty_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_pp_tab();
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE $t (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  od bigint(20) unsigned NOT NULL DEFAULT 0,
  komu bigint(20) unsigned NOT NULL DEFAULT 0,
  co varchar(12) NOT NULL DEFAULT '',
  dov varchar(12) NOT NULL DEFAULT '',
  text varchar(80) NOT NULL DEFAULT '',
  eur int(11) NOT NULL DEFAULT 0,
  pod int(11) NOT NULL DEFAULT 0,
  zaz varchar(4) NOT NULL DEFAULT 'nie',
  stav varchar(10) NOT NULL DEFAULT 'plati',
  koniec bigint(20) unsigned NOT NULL DEFAULT 0,
  rozh bigint(20) unsigned NOT NULL DEFAULT 0,
  vypl tinyint(1) NOT NULL DEFAULT 0,
  dlh int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  KEY komu (komu,cas),
  KEY od (od,cas)
) $c;" );
}

function mytn_pp_riadky( $kde, ...$a ) {
	global $wpdb;
	return (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ' . mytn_pp_tab() . ' WHERE ' . $kde, ...$a ) ); // phpcs:ignore WordPress.DB
}

/** Zmení riadok, len kým je v stave $zo. true = zmenila ho práve táto požiadavka, dve naraz teda nikdy nezaplatia dvakrát. */
function mytn_pp_zmen( $id, $zo, $set, ...$a ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_pp_tab() . " SET $set WHERE id = %d AND stav = %s", ...array_merge( $a, array( $id, $zo ) ) ) ); // phpcs:ignore WordPress.DB
}

/** Zapíše pokutu; keď tabuľka po vydaní ešte nevznikla, vyrobí ju. Vráti číslo alebo 0. */
function mytn_pp_zapis( $r ) {
	global $wpdb;
	if ( ! $wpdb->insert( mytn_pp_tab(), $r ) ) { // phpcs:ignore WordPress.DB
		mytn_pokuty_install();
		if ( ! $wpdb->insert( mytn_pp_tab(), $r ) ) { // phpcs:ignore WordPress.DB
			return 0;
		}
	}
	return (int) $wpdb->insert_id;
}

// ---------------------------------------------------------------- preukaz a pochybenia

/** Dokedy má rušňovodič preukaz odobratý policajtom (ms), 0 = nemá. Je to oddelené od pozastavenia za trestné body, body ani ich počítadlo sa nemenia. */
function mytn_pol_preukaz_do( $uid ) {
	global $wpdb;
	$now = (int) round( microtime( true ) * 1000 );
	return mytn_rv_vynimka( mytn_rv( $uid ), $now ) ? 0 : (int) $wpdb->get_var( $wpdb->prepare( 'SELECT MAX(koniec) FROM ' . mytn_pp_tab() . " WHERE komu = %d AND co = 'preukaz' AND stav IN ('plati','potvrdena') AND koniec > %d", $uid, $now ) ); // phpcs:ignore WordPress.DB
}

/** Pochybenia policajta pri pokutách od najstaršieho, za posledných 37 dní (30 dní a najdlhší zákaz). */
function mytn_pp_chyby( $uid, $now ) {
	return array_map( fn( $r ) => (int) $r->rozh, mytn_pp_riadky( "od = %d AND stav = 'pochyb' AND rozh > %d ORDER BY rozh", $uid, $now - MYTN_PP_OBD - 604800000 ) );
}

/** Dokedy má policajt pre pokuty zakázanú prácu: tretie pochybenie za 30 dní = 24 hodín, piate a ďalšie = 7 dní. */
function mytn_pp_zakaz_do( $uid, $now ) {
	$T = mytn_pp_chyby( $uid, $now );
	$o = 0;
	foreach ( $T as $i => $t ) {
		$n = count( array_filter( array_slice( $T, 0, $i + 1 ), fn( $x ) => $x > $t - MYTN_PP_OBD ) );
		$o = max( $o, $n >= 5 ? $t + 604800000 : ( $n >= 3 ? $t + 86400000 : 0 ) );
	}
	return $o > $now ? $o : 0;
}

/** Nedoplatok z pokút za pochybenie sa strháva z odmien policajta, ako pri zbrani. */
function mytn_pp_splat( $uid, $eur ) {
	global $wpdb;
	foreach ( mytn_pp_riadky( 'od = %d AND dlh > 0 ORDER BY id', $uid ) as $r ) {
		$e = $eur > 0 ? mytn_z_uctu( $uid, min( $eur, (int) $r->dlh ), 'pokuta', 'Nedoplatok za neoprávnenú pokutu' ) : 0;
		if ( $e < 1 ) {
			return;
		}
		$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_pp_tab() . ' SET dlh = dlh - %d WHERE id = %d', $e, $r->id ) ); // phpcs:ignore WordPress.DB
		$eur -= $e;
	}
}

// ---------------------------------------------------------------- peniaze

/** Vyplatí policajtovi podiel z pokuty $r, najviac raz. */
function mytn_pp_podiel( $r ) {
	global $wpdb;
	if ( $r->pod < 1 || 1 !== (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_pp_tab() . ' SET vypl = 1 WHERE id = %d AND vypl = 0', $r->id ) ) || mytn_cheat( (int) $r->od ) ) { // phpcs:ignore WordPress.DB
		return 0;
	}
	if ( ! mytn_na_ucet( (int) $r->od, (int) $r->pod, 'urad', 'Podiel z pokuty: ' . MYTN_PP_DOVODY[ $r->dov ], 'pokpod-' . $r->id ) ) {
		return 0;
	}
	mytn_urad_zarobil( (int) $r->od, (int) $r->pod );
	return (int) $r->pod;
}

/** Vyplatí podiely, pri ktorých už uplynula lehota na námietku. Vráti ich súčet. */
function mytn_pp_vyrovnaj( $uid, $now ) {
	return array_sum( array_map( 'mytn_pp_podiel', mytn_pp_riadky( "od = %d AND vypl = 0 AND pod > 0 AND stav = 'plati' AND cas < %d LIMIT 200", $uid, $now - mytn_pol_nast()['plehota'] * 3600000 - 60000 ) ) );
}

/** Strhne pokutu riadku $id, zapíše, koľko hráč naozaj zaplatil a koľko z toho patrí policajtovi. Vráti [ zaplatené, hneď vyplatený podiel, čakajúci podiel ]. */
function mytn_pp_inkaso( $id, $komu, $eur, $dov, $zaz ) {
	global $wpdb;
	$e = mytn_pol_strhni( $komu, $eur, 'Pokuta od polície: ' . MYTN_PP_DOVODY[ $dov ], 'pokpol-' . $id );
	$p = (int) floor( $e * mytn_pol_nast()['ppod'] / 100 );
	$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_pp_tab() . ' SET eur = %d, pod = %d WHERE id = %d', $e, $p, $id ) ); // phpcs:ignore WordPress.DB
	$r = mytn_pp_riadky( 'id = %d', $id );
	return array( $e, 'ano' === $zaz && $r ? mytn_pp_podiel( $r[0] ) : 0, 'ano' === $zaz ? 0 : $p );
}

// ---------------------------------------------------------------- kontrola

/** Kto je hráč $komu pre policajta $uid: vodic | sprievodca | cestujuci | peso, '' = nie je pri ňom. */
function mytn_pp_kto( $uid, $komu, $V, $now ) {
	if ( mytn_pol_pri_vlaku( $uid, $komu, $V, $now ) && ( mytn_vezie_kde( $komu, $V, $now )[0] ?? '' ) === 'h' . $komu ) {
		return 'vodic';
	}
	$ja = mytn_vezie_kde( $uid, $V, $now );
	$on = mytn_vezie_kde( $komu, $V, $now );
	if ( $ja && $on && 'n' !== $ja[0] && $ja[0] === $on[0] ) {
		return empty( $V[ $komu ]['spr'] ) ? 'cestujuci' : 'sprievodca';
	}
	$A = mytn_auto_poloha( $uid, $now );
	$B = mytn_auto_poloha( $komu, $now );
	$a = $A ? array( $A['x'], $A['y'] ) : ( $ja && 'n' === $ja[0] ? array( $ja[2], $ja[3] ) : null );
	$b = $B ? array( $B['x'], $B['y'] ) : ( $on && 'n' === $on[0] ? array( $on[2], $on[3] ) : null );
	return $a && $b && mytn_vzd( $a[0], $a[1], $b[0], $b[1] ) < 0.1 && ( ! $B || abs( $B['v'] ) < 1 ) ? 'peso' : '';
}

/** Čo o hráčovi vie server v tejto chvíli: kto, ma = lístok alebo výcvik má, pr = priestupok zo záznamu vlaku, sk = záznam vlaku existuje, k = vlak. */
function mytn_pp_zistenie( $komu, $kto, $V, $now ) {
	$k = (string) ( mytn_vezie_kde( $komu, $V, $now )[0] ?? '' );
	return array(
		'kto' => $kto,
		'k'   => $k,
		'ma'  => 'cestujuci' === $kto ? ( mytn_bez_listka( $k, $now ) || mytn_ma_listok( $komu, $now ) ) : ( 'peso' === $kto || ( 'vodic' === $kto ? mytn_vycvik_ma( $komu ) : mytn_sprievodca_ma( $komu ) ) ),
		'pr'  => 'vodic' === $kto ? mytn_pol_priestupok( $komu, $now ) : null,
		'sk'  => 'vodic' === $kto && mytn_skrinka_sucet( $komu, $now, 90 ) ? 1 : 0,
		'cas' => $now,
	);
}

/** Čo o dôvode $dov hovorí zistenie $z: ano, nie alebo opak. Ten istý priestupok potvrdí záznam len raz za 6 hodín, inak by sa zaň dalo platiť donekonečna bez možnosti námietky. */
function mytn_pp_istota( $komu, $dov, $z, $now ) {
	$o = 'nie';
	if ( 'rychlo' === $dov && $z['sk'] ) {
		$o = $z['pr'] && $z['pr']['nad'] >= MYTN_POL_NAD ? 'ano' : 'opak';
	} elseif ( 'stoj' === $dov && $z['sk'] ) {
		$o = $z['pr'] && 'stoj' === $z['pr']['co'] ? 'ano' : 'opak';
	} elseif ( 'listok' === $dov && 'cestujuci' === $z['kto'] ) {
		$o = $z['ma'] ? 'opak' : 'ano';
	} elseif ( 'doklad' === $dov && in_array( $z['kto'], array( 'vodic', 'sprievodca' ), true ) && ! $z['ma'] ) {
		$o = 'ano';
	}
	return 'ano' === $o && mytn_pp_riadky( "komu = %d AND dov = %s AND zaz = 'ano' AND cas > %d LIMIT 1", $komu, $dov, $now - MYTN_POL_ZNOVA ) ? 'nie' : $o;
}

/** Odporúčané sumy, najmenej a najviac podľa nastavenia. */
function mytn_pp_sumy() {
	$n = mytn_pol_nast();
	return array_values( array_unique( array_merge( array( $n['pmin'] ), array_filter( array( 100, 300, 500, 1000 ), fn( $e ) => $e > $n['pmin'] && $e < $n['pmax'] ), array( max( $n['pmin'], $n['pmax'] ) ) ) ) );
}

/** Akcie policajta: pokuta, napomen, preukaz, oddelenie, oddstav (ako odpovedal). $d = mytn_pol_meta() s poslednou kontrolou, $hot ju uloží. */
function mytn_pp_rest( $uid, $in, $now, &$d, $V, $hot ) {
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'policia', $x, array( 'status' => $s ) );
	$a   = $in['akcia'];
	if ( 'oddstav' === $a ) {
		$r = mytn_pp_riadky( "id = %d AND od = %d AND co = 'oddelenie'", (int) ( $in['id'] ?? 0 ), $uid )[0] ?? null;
		return $r ? $hot( mytn_pp_dohraj( $r, $now ) ) : $zle( 'Tento záznam sa nenašiel.' );
	}
	$komu = (int) ( $in['komu'] ?? 0 );
	$z    = $d['kon'][ $komu ] ?? null;
	if ( ! $z || $z['cas'] < $now - MYTN_PP_KON ) {
		return $zle( 'Najprv hráča skontroluj, potom rozhodni.' );
	}
	$dov = isset( MYTN_PP_DOVODY[ $in['dovod'] ?? '' ] ) ? $in['dovod'] : 'iny';
	$txt = 'iny' === $dov ? mytn_text_von( is_string( $in['text'] ?? null ) ? $in['text'] : '', 60 ) : '';
	if ( 'napomen' === $a ) {
		unset( $d['kon'] );
		mytn_spol_sprava( $uid, $komu, 'polnapom', $dov . '|' . $txt, -1, $now );
		return $hot( array( 'pok' => 0 ) );
	}
	if ( 'iny' === $dov && '' === $txt ) {
		return $zle( 'Napíš dôvod, hráč ho musí vedieť.' );
	}
	if ( 'pasovanie' === $dov ) {
		$k = json_decode( (string) get_user_meta( $komu, 'mytn_kufor', true ), true );
		if ( is_array( $k ) && (int) ( $k['chyt'] ?? 0 ) > $now - MYTN_POL_ZNOVA ) {
			return $zle( 'Za tento kufor už pokutu dostal.' );
		}
	}
	$n   = mytn_pol_nast();
	$zaz = mytn_pp_istota( $komu, $dov, $z, $now );
	$r   = array( 'cas' => $now, 'od' => $uid, 'komu' => $komu, 'co' => $a, 'dov' => $dov, 'text' => $txt, 'zaz' => $zaz, 'stav' => 'plati' );
	if ( 'preukaz' === $a ) {
		if ( 'vodic' !== $z['kto'] ) {
			return $zle( 'Preukaz odoberieš len rušňovodičovi, ktorý vedie vlak.' );
		}
		if ( mytn_rv_vynimka( mytn_rv( $komu ), $now ) ) {
			return $zle( 'Tento rušňovodič má od správcu výnimku, preukaz sa mu odobrať nedá.' );
		}
		if ( mytn_pp_riadky( "komu = %d AND co = 'preukaz' AND cas > %d LIMIT 1", $komu, $now - 86400000 ) ) {
			return $zle( 'Tomuto rušňovodičovi už za posledných 24 hodín preukaz odobrali.' );
		}
		$h  = 'ano' === $zaz && in_array( $dov, array( 'rychlo', 'stoj' ), true ) ? $n['ph1'] : $n['ph2'];
		$id = mytn_pp_zapis( array( 'koniec' => $now + $h * 3600000 ) + $r );
		if ( ! $id ) {
			return $zle( 'Zápis sa nepodaril, skús to znova.', 500 );
		}
		unset( $d['kon'] );
		mytn_spol_sprava( $uid, $komu, 'polpreukaz', "$id|$h|$dov|$txt", -1, $now );
		return $hot( array( 'id' => $id, 'h' => $h ) );
	}
	if ( 'oddelenie' === $a ) {
		if ( ! in_array( $z['kto'], array( 'cestujuci', 'peso' ), true ) ) {
			return $zle( 'Na oddelenie môže ísť len cestujúci alebo človek pri trati, nie posádka vlaku.' );
		}
		if ( function_exists( 'mytn_spol' ) && mytn_spol( $komu, $now ) ) {
			return $zle( 'Tento hráč je na spoločnej misii, na oddelenie s tebou nemôže.' );
		}
		if ( mytn_pp_riadky( "komu = %d AND co = 'oddelenie' AND stav IN ('caka','ide') AND cas > %d LIMIT 1", $komu, $now - 2 * MYTN_PP_VLAK ) ) {
			return $zle( 'Tento hráč už na oddelenie ide.' );
		}
		$id = mytn_pp_zapis( array( 'stav' => 'caka', 'eur' => $n['podd'], 'koniec' => $now + MYTN_PP_ODPOV ) + $r );
		if ( ! $id ) {
			return $zle( 'Zápis sa nepodaril, skús to znova.', 500 );
		}
		unset( $d['kon'] );
		mytn_spol_sprava( $uid, $komu, 'poloddel', "$id|{$n['podd']}|$dov|$txt", -1, $now );
		return $hot( array( 'id' => $id ) );
	}
	$e  = max( $n['pmin'], min( max( $n['pmin'], $n['pmax'] ), (int) ( $in['eur'] ?? 0 ) ) );
	$id = mytn_pp_zapis( $r );
	if ( ! $id ) {
		return $zle( 'Zápis sa nepodaril, skús to znova.', 500 );
	}
	unset( $d['kon'] );
	list( $e, $hned, $potom ) = mytn_pp_inkaso( $id, $komu, $e, $dov, $zaz );
	if ( 'listok' === $dov && '' !== $z['k'] ) { // sprievodca mu za tú istú jazdu už druhú nedá
		update_user_meta( $komu, 'mytn_cierny', wp_json_encode( array( 'k' => $z['k'], 'cas' => $now ) ) );
	}
	mytn_spol_sprava( $uid, $komu, 'polpokuta', "$id|$e|$dov|$txt", -1, $now );
	return $hot( array( 'id' => $id, 'pok' => $e, 'eur' => $hned, 'potom' => $potom, 'leh' => $n['plehota'] ) );
}

// ---------------------------------------------------------------- oddelenie

/** Policajné oddelenia: m = mesto, st = stanica, lo, la, b = 1 vlastná budova, 0 = miestnosť pri stanici (odhad). Číta ich aj hra. */
function mytn_pol_oddelenia() {
	static $L = null;
	if ( null === $L ) {
		$L = json_decode( (string) file_get_contents( MYTN_DIR . 'data/policia-stanice.json' ), true );
		$L = is_array( $L ) ? $L : array();
	}
	return $L;
}

/** Je hráč pešo alebo v aute na niektorom oddelení? */
function mytn_pp_na_oddeleni( $uid, $V, $now ) {
	$A = mytn_auto_poloha( $uid, $now );
	$k = $A ? array( 'n', -1, $A['x'], $A['y'] ) : mytn_vezie_kde( $uid, $V, $now );
	return $k && 'n' === $k[0] && (bool) array_filter( mytn_pol_oddelenia(), fn( $s ) => mytn_vzd( $k[2], $k[3], $s['lo'], $s['la'] ) < ( $s['b'] ? 0.2 : 0.5 ) );
}

/** Zaplatí a uzavrie cestu na oddelenie. $ako = prisiel | cas | nejde. */
function mytn_pp_uzavri( $r, $ako, $now ) {
	if ( ! mytn_pp_zmen( (int) $r->id, $r->stav, "stav = 'plati', cas = %d, koniec = 0", $now ) ) { // námietka sa ráta od zaplatenia
		return array( 'stav' => 'hotovo' );
	}
	list( $e, $hned, $potom ) = mytn_pp_inkaso( (int) $r->id, (int) $r->komu, (int) $r->eur, $r->dov, $r->zaz );
	$k = 'nejde' === $ako ? (string) ( mytn_vezie_kde( (int) $r->komu, mytn_vezie_vsetci( $now ), $now )[0] ?? '' ) : '';
	if ( '' !== $k && 'n' !== $k[0] ) { // odmietol, vystúpi v najbližšej stanici ako pri vyhodení sprievodcom
		update_user_meta( (int) $r->komu, 'mytn_vyhod', wp_json_encode( array( 'k' => $k, 'cas' => $now, 'kto' => (int) $r->od ) ) );
	} else {
		$k = '';
	}
	mytn_spol_sprava( (int) $r->od, (int) $r->komu, 'poloddkon', "{$r->id}|$e|$ako|$k", -1, $now );
	return array( 'stav' => $ako, 'pok' => $e, 'eur' => $hned, 'potom' => $potom, 'leh' => mytn_pol_nast()['plehota'] );
}

/** Stav cesty na oddelenie; čo už vypršalo, uzavrie. */
function mytn_pp_dohraj( $r, $now ) {
	if ( in_array( $r->stav, array( 'caka', 'ide' ), true ) && (int) $r->koniec < $now ) {
		return mytn_pp_uzavri( $r, 'caka' === $r->stav ? 'nejde' : 'cas', $now );
	}
	return array( 'stav' => in_array( $r->stav, array( 'caka', 'ide' ), true ) ? $r->stav : 'hotovo', 'ms' => max( 0, (int) $r->koniec - $now ) );
}

// ---------------------------------------------------------------- hráč, ktorého policajt kontroloval

/** Akcie hráča: mojepok (pokuty, proti ktorým sa ešte dá namietať), namietka, oddodp (ide = 1 pôjde), oddvon (vystúpil z vlaku), oddhot (je na oddelení alebo vypršal čas). Úrad na ne netreba. */
function mytn_pp_hrac( $uid, $in, $now ) {
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'policia', $x, array( 'status' => $s ) );
	$a   = $in['akcia'];
	$leh = mytn_pol_nast()['plehota'] * 3600000;
	if ( 'mojepok' === $a ) {
		foreach ( mytn_pp_riadky( "komu = %d AND stav IN ('caka','ide') AND koniec < %d", $uid, $now ) as $r ) {
			mytn_pp_dohraj( $r, $now );
		}
		return array( 'pok' => array_map( fn( $r ) => array( 'id' => (int) $r->id, 'kto' => mytn_meno( (int) $r->od ), 'co' => $r->co, 'dov' => $r->dov, 'text' => $r->text, 'eur' => (int) $r->eur, 'cas' => (int) $r->cas, 'koniec' => (int) $r->koniec ), mytn_pp_riadky( "komu = %d AND stav = 'plati' AND cas > %d ORDER BY id DESC LIMIT 20", $uid, $now - $leh ) ), 'preukaz' => mytn_pol_preukaz_do( $uid ) );
	}
	$r = mytn_pp_riadky( 'id = %d AND komu = %d', (int) ( $in['id'] ?? 0 ), $uid )[0] ?? null;
	if ( ! $r ) {
		return $zle( 'Tento záznam sa nenašiel.' );
	}
	if ( 'namietka' === $a ) {
		return mytn_pp_namietka( $r, $now, $leh );
	}
	if ( 'oddelenie' !== $r->co ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	if ( (int) $r->koniec < $now || ! in_array( $r->stav, array( 'caka', 'ide' ), true ) ) {
		return mytn_pp_dohraj( $r, $now ) + array( 'profil' => mytn_profil( $uid ) );
	}
	$V   = mytn_vezie_vsetci( $now );
	$von = 'n' === ( mytn_vezie_kde( $uid, $V, $now )[0] ?? '' );
	if ( 'oddodp' === $a && 'caka' === $r->stav ) {
		if ( empty( $in['ide'] ) ) {
			return mytn_pp_uzavri( $r, 'nejde', $now ) + array( 'profil' => mytn_profil( $uid ) );
		}
		$k = $now + ( $von ? MYTN_PP_CESTA : MYTN_PP_VLAK );
		mytn_pp_zmen( (int) $r->id, 'caka', "stav = 'ide', koniec = %d, rozh = %d", $k, $von ? $now : 0 );
		return array( 'stav' => 'ide', 'ms' => $k - $now );
	}
	if ( 'oddvon' === $a && 'ide' === $r->stav ) {
		if ( $von && ! (int) $r->rozh ) {
			$r->koniec = $now + MYTN_PP_CESTA;
			mytn_pp_zmen( (int) $r->id, 'ide', 'koniec = %d, rozh = %d', $r->koniec, $now );
		}
		return array( 'stav' => 'ide', 'ms' => (int) $r->koniec - $now );
	}
	if ( 'oddhot' === $a && 'ide' === $r->stav ) {
		return mytn_pp_na_oddeleni( $uid, $V, $now ) ? mytn_pp_uzavri( $r, 'prisiel', $now ) + array( 'profil' => mytn_profil( $uid ) ) : $zle( 'Na oddelení ešte nie si.' );
	}
	return $zle( 'Neznáma akcia.', 400 );
}

/** Námietka: rozhodne záznam zo servera uložený pri pokute. Vráti v = plati | zrusena | pochyb a koľko hráč dostal späť. */
function mytn_pp_namietka( $r, $now, $leh ) {
	global $wpdb;
	$uid = (int) $r->komu;
	$od  = (int) $r->od;
	$zle = fn( $x ) => new WP_Error( 'policia', $x, array( 'status' => 409 ) );
	if ( 'plati' !== $r->stav ) {
		return $zle( in_array( $r->stav, array( 'caka', 'ide' ), true ) ? 'Namietať môžeš, až keď je vec uzavretá.' : 'O tejto pokute sa už rozhodlo.' );
	}
	if ( (int) $r->cas < $now - $leh ) {
		return $zle( 'Lehota na námietku už uplynula.' );
	}
	if ( 'ano' === $r->zaz ) {
		if ( mytn_pp_zmen( (int) $r->id, 'plati', "stav = 'potvrdena', rozh = %d", $now ) ) {
			mytn_pp_podiel( $r );
		}
		return array( 'v' => 'plati', 'eur' => 0, 'profil' => mytn_profil( $uid ) );
	}
	$ch = 'opak' === $r->zaz;
	if ( ! mytn_pp_zmen( (int) $r->id, 'plati', 'stav = %s, rozh = %d, koniec = 0', $ch ? 'pochyb' : 'zrusena', $now ) ) {
		return $zle( 'O tejto pokute sa už rozhodlo.' );
	}
	if ( (int) $r->eur > 0 ) {
		mytn_na_ucet( $uid, (int) $r->eur, 'pokuta', 'Vrátená pokuta po námietke', 'pokvrat-' . $r->id );
	}
	$pok = 0;
	if ( $ch ) {
		$n   = mytn_pol_nast();
		$pok = $n['pnas'] * ( 'preukaz' === $r->co ? $n['ppre'] : (int) $r->eur );
		$e   = $pok ? mytn_z_uctu( $od, $pok, 'pokuta', 'Neoprávnená pokuta' ) : 0;
		if ( $e < $pok ) {
			$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_pp_tab() . ' SET dlh = %d WHERE id = %d', $pok - $e, $r->id ) ); // phpcs:ignore WordPress.DB
		}
	}
	mytn_spol_sprava( $uid, $od, 'polnamiet', ( $ch ? 'pochyb' : 'zrusena' ) . "|$pok|" . count( mytn_pp_chyby( $od, $now ) ) . '|' . mytn_pp_zakaz_do( $od, $now ), -1, $now );
	return array( 'v' => $ch ? 'pochyb' : 'zrusena', 'eur' => (int) $r->eur, 'profil' => mytn_profil( $uid ) );
}

// ---------------------------------------------------------------- cestujúci vo vlakoch z cestovného poriadku

/** Akcie npc (nový cestujúci), npchot (rozhodnutie), npcodd (doviedol ho na oddelenie). Či má lístok, určí server. */
function mytn_pp_npc( $uid, $in, $now, &$d, $V, $hot ) {
	$zle = fn( $x ) => new WP_Error( 'policia', $x, array( 'status' => 409 ) );
	$a   = $in['akcia'];
	$n   = mytn_pol_nast();
	$ja  = mytn_vezie_kde( $uid, $V, $now );
	if ( 'npc' === $a ) {
		if ( ! $ja || 'g' !== $ja[0][0] ) {
			return $zle( 'Cestujúcich skontroluješ, len keď sa v tom vlaku vezieš.' );
		}
		$i = 0;
		while ( $i < MYTN_PP_NPC && ( $d['k'][ "cest-{$ja[0]}-$i" ] ?? 0 ) > $now - MYTN_POL_ZNOVA ) {
			++$i;
		}
		if ( $i >= MYTN_PP_NPC ) {
			return $zle( 'V tomto vlaku si už cestujúcich skontroloval. Skús iný vlak.' );
		}
		$eur      = mytn_pol_odmena( $uid, $d, 'cest', $ja[0] . '-' . $i, 'Policajná kontrola cestujúceho', 1, $now );
		$d['npc'] = array( 'ma' => wp_rand( 1, 100 ) > $n['npcbez'] ? 1 : 0, 'cas' => $now, 'k' => $ja[0] );
		return $hot( array( 'ma' => $d['npc']['ma'], 'eur' => $eur, 'pok' => array_values( array_unique( array( min( $n['pmin'], $n['npcmax'] ), min( 100, $n['npcmax'] ), $n['npcmax'] ) ) ), 'podd' => $n['podd'] ) );
	}
	if ( 'npchot' === $a ) {
		$c  = $d['npc'] ?? null;
		$co = $in['co'] ?? '';
		if ( ! $c || $c['cas'] < $now - MYTN_PP_KON ) {
			return $zle( 'Tento cestujúci už odišiel.' );
		}
		unset( $d['npc'] );
		if ( 'oddelenie' === $co && ! $c['ma'] ) {
			$d['npco'] = array( 'cas' => $now );
			return $hot( array( 'eur' => 0 ) );
		}
		$e = 'pokuta' === $co && ! $c['ma'] && 'listok' === ( $in['dovod'] ?? '' ) ? max( 0, min( $n['npcmax'], (int) ( $in['eur'] ?? 0 ) ) ) : 0;
		return $hot( array( 'pok' => $e, 'eur' => mytn_pp_npc_podiel( $uid, $d, $e, $now ), 'vina' => $c['ma'] ? 0 : 1 ) );
	}
	$c = $d['npco'] ?? null;
	if ( ! $c || $c['cas'] < $now - 2 * MYTN_PP_VLAK ) {
		return $zle( 'Nikoho na oddelenie nevedieš.' );
	}
	if ( ! mytn_pp_na_oddeleni( $uid, $V, $now ) || $c['cas'] > $now - 15000 ) {
		return $zle( 'Na oddelení ešte nie si.' );
	}
	unset( $d['npco'] );
	$p = mytn_pp_npc_podiel( $uid, $d, $n['podd'], $now );
	return $hot( array( 'pok' => $n['podd'], 'podiel' => $p, 'eur' => $p + mytn_pol_odmena( $uid, $d, 'odd', 'c' . $now, 'Cestujúci bez lístka na oddelení', 1, $now ) ) );
}

/** Podiel z pokuty cestujúceho, ktorého riadi počítač; najviac MYTN_POL_DEN['npc'] za deň. */
function mytn_pp_npc_podiel( $uid, &$d, $eur, $now ) {
	$e = (int) floor( $eur * mytn_pol_nast()['ppod'] / 100 );
	if ( $e < 1 || (int) ( $d['n']['npc'] ?? 0 ) >= MYTN_POL_DEN['npc'] || mytn_cheat( $uid ) || ! mytn_na_ucet( $uid, $e, 'urad', 'Podiel z pokuty: jazda bez lístka', 'poknpc-' . $uid . '-' . $now . '-' . (int) ( $d['n']['npc'] ?? 0 ) ) ) {
		return 0;
	}
	$d['n']['npc'] = (int) ( $d['n']['npc'] ?? 0 ) + 1;
	mytn_urad_zarobil( $uid, $e );
	return $e;
}

// ---------------------------------------------------------------- správca

/** Zruší pochybenia hráča pri pokutách za posledných 30 dní a nedoplatky, tým aj zákaz práce. */
function mytn_pp_odpust( $uid, $now ) {
	global $wpdb;
	return (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_pp_tab() . " SET stav = 'zrusena', dlh = 0 WHERE od = %d AND stav = 'pochyb'", $uid ) ); // phpcs:ignore WordPress.DB
}

add_action( 'admin_post_mytn_pp_odpust', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_pp_odpust' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	mytn_pp_odpust( absint( $_POST['hrac'] ?? 0 ), (int) round( microtime( true ) * 1000 ) );
	mytn_poz_admin_spat( 1 );
} );

/** Pokuty za posledných 30 dní podľa policajtov, na stránke Stavby hráčov pod výstrelmi. */
function mytn_admin_pol_pokuty() {
	$now = (int) round( microtime( true ) * 1000 );
	$L   = array();
	foreach ( mytn_pp_riadky( 'cas > %d ORDER BY id DESC LIMIT 5000', $now - MYTN_PP_OBD ) as $r ) {
		$q        = $L[ $r->od ] ?? array( 0, 0, 0, 0, 0 );
		$q[0]    += 1;
		$q[1]    += (int) $r->eur;
		$q[2]    += 'zrusena' === $r->stav ? 1 : 0;
		$q[3]    += 'pochyb' === $r->stav ? 1 : 0;
		$q[4]    += (int) $r->dlh;
		$L[ $r->od ] = $q;
	}
	echo '<h3>Pokuty od policajtov za 30 dní</h3>';
	if ( ! $L ) {
		echo '<p>Žiadny policajt zatiaľ pokutu nedal.</p>';
		return;
	}
	$e = fn( $x ) => esc_html( number_format( $x, 0, ',', ' ' ) ) . ' €';
	echo '<table class="widefat striped" style="max-width:900px"><thead><tr><th>Policajt</th><th>Zásahy</th><th>Pokuty spolu</th><th>Zrušené po námietke</th><th>Pochybenia</th><th>Nedoplatok</th><th>Zákaz</th><th></th></tr></thead><tbody>';
	foreach ( $L as $uid => $q ) {
		$z = mytn_pp_zakaz_do( (int) $uid, $now );
		echo '<tr><td>' . esc_html( mytn_meno( (int) $uid ) ) . '</td><td>' . (int) $q[0] . '</td><td>' . $e( $q[1] ) . '</td><td>' . (int) $q[2] . '</td><td>' . (int) $q[3] . '</td><td>' . $e( $q[4] ) . '</td><td>' . esc_html( $z ? 'do ' . wp_date( 'j. n. Y H:i', (int) ( $z / 1000 ) ) : 'nemá' ) . '</td><td>'; // phpcs:ignore WordPress.Security.EscapeOutput -- $e ošetruje
		if ( $q[3] ) {
			echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_pp_odpust"><input type="hidden" name="hrac" value="' . (int) $uid . '">';
			wp_nonce_field( 'mytn_pp_odpust' );
			echo '<button class="button">Odpustiť pochybenia</button></form>';
		}
		echo '</td></tr>';
	}
	echo '</tbody></table>';
}
