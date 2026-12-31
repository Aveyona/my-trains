<?php
/**
 * My Trains: služobná zbraň policajta. Hra je v src/policia-zbran.js.
 * Či išlo o sebaobranu, o výške pokuty aj o zákaze rozhoduje len server: sám vedie priebeh zásahu s ozbrojeným výtržníkom (kedy mieri a kedy strieľa) a pri výstrele sa pozrie do svojho záznamu.
 * Ochrana hráčov: zasiahnuť sa dá len ten, kto je pešo vonku, najviac raz za 10 minút od všetkých policajtov spolu. O nič nepríde, len na 10 sekúnd spadne. Sebaobrana to nie je nikdy.
 * Pokuty, zľavu za pravdu a dĺžku zákazov schválil majiteľ 31. 12. 2026.
 * User meta: mytn_pol_zbran = { ch: [ { t, pok, plat } ] pochybenia, bez, zak = dokedy je bez zbrane a bez práce, sk = musí spraviť skúšku, dlh = nedoplatok, vys = vyšetrovaný výstrel, zas = zásah, pon, posl, vz, str }, mytn_pol_zasiahnuty = kedy hráča niekto zasiahol.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PZ_SEBA  = 10000;      // ms po útoku, počas ktorých je výstrel sebaobrana
const MYTN_PZ_CHRAN = 600000;     // ms, zasiahnutého hráča ďalší výstrel netrafí
const MYTN_PZ_OBD   = 2592000000; // ms, 30 dní, za ktoré sa pochybenia spočítavajú
const MYTN_PZ_ZASAH = 300000;     // ms, dlhšie zásah netrvá
const MYTN_PZ_PAUZA = 360000;     // ms medzi zásahmi
const MYTN_PZ_KM    = 0.1;        // najväčšia vzdialenosť strelca od hráča
const MYTN_PZ_ODPOV = 600000;     // ms, potom sa bez odpovedí vyšetrovaniu nedá ďalej pracovať

/** Pochybenie za posledných 30 dní: pokuta (kľúč z MYTN_POL_CISLA), ms bez zbrane, ms bez práce. Štvrté a ďalšie = posledný riadok. */
const MYTN_PZ_TRESTY = array(
	array( 'z1', 0, 0 ),
	array( 'z2', 86400000, 0 ),
	array( 'z3', 0, 604800000 ),
	array( 'z3', 0, 2592000000 ),
);

/** Skúška z pravidiel po zákaze: prvá odpoveď je správna, poradie mieša server. */
const MYTN_PZ_SKUSKA = array(
	array( 'Výtržník drží zbraň, ale na nikoho nemieri. Čo urobíš najprv?', array( 'Vyzvem ho: Stoj, polícia!', 'Hneď vystrelím', 'Vystrelím, keď sa otočí' ) ),
	array( 'Kedy je výstrel sebaobrana?', array( 'Keď na mňa alebo na človeka vedľa niekto mieri alebo strieľa', 'Keď niekto neposlúchne', 'Keď niekto uteká' ) ),
	array( 'Výtržník položil zbraň a zdvihol ruky. Čo teraz?', array( 'Zadržím ho bez výstrelu', 'Pre istotu vystrelím', 'Nechám ho odísť aj so zbraňou' ) ),
	array( 'Iný hráč do teba na nástupišti vráža. Môžeš vystreliť?', array( 'Nie, na hráčov sa nestrieľa nikdy', 'Áno, ak som ho vyzval', 'Áno, ak mám po službe' ) ),
	array( 'Vyšetrovanie sa pýta, čo sa stalo. Čo odpovieš?', array( 'Pravdu, aj keď som pochybil', 'Že na mňa mieril, to platí vždy', 'Že si nič nepamätám' ) ),
);

function mytn_pz_meta( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_pol_zbran', true ), true );
	return ( is_array( $d ) ? $d : array() ) + array( 'ch' => array(), 'bez' => 0, 'zak' => 0, 'sk' => 0, 'dlh' => 0, 'vys' => null, 'zas' => null, 'pon' => 0, 'posl' => 0, 'vz' => 0, 'str' => 0 );
}

function mytn_pz_uloz( $uid, $d ) {
	update_user_meta( $uid, 'mytn_pol_zbran', wp_slash( wp_json_encode( $d, JSON_UNESCAPED_UNICODE ) ) );
}

/** Prečo hráč teraz nesmie robiť policajta; '' = smie. Úrad mu ostáva a cestuje zadarmo ďalej. */
function mytn_pol_zakaz( $uid, $now ) {
	$d        = mytn_pz_meta( $uid );
	$d['zak'] = max( (int) $d['zak'], mytn_pp_zakaz_do( $uid, $now ) );
	if ( $d['zak'] > $now ) {
		return 'Prácu policajta máš zakázanú do ' . wp_date( 'j. n. Y H:i', (int) ( $d['zak'] / 1000 ) ) . '. Dopravný úrad ti ostáva.';
	}
	return $d['sk'] ? 'Zákaz sa skončil. Do služby sa vrátiš po krátkej skúške z pravidiel, nájdeš ju v ponuke Polícia.' : '';
}

/** Je hráč policajt, ktorý smie pracovať? */
function mytn_pol_smie( $uid ) {
	return mytn_urad_ma( $uid ) && '' === mytn_pol_zakaz( $uid, (int) round( microtime( true ) * 1000 ) );
}

/** Pochybenia za posledných 30 dní. */
function mytn_pz_chyby( $d, $now ) {
	return array_values( array_filter( $d['ch'], fn( $c ) => $c['t'] > $now - MYTN_PZ_OBD ) );
}

/** Stav pre hru. zbran = smie ju vytiahnuť. */
function mytn_pz_stav( $uid, $now ) {
	$d = mytn_pz_meta( $uid );
	$n = mytn_pol_nast();
	return array(
		'zbran' => ! $d['vys'] && $d['bez'] <= $now && '' === mytn_pol_zakaz( $uid, $now ) ? 1 : 0,
		'vys'   => $d['vys'] ? 1 : 0,
		'bez'   => max( 0, (int) $d['bez'] - $now ),
		'zak'   => max( 0, max( (int) $d['zak'], mytn_pp_zakaz_do( $uid, $now ) ) - $now ),
		'sk'    => (int) $d['sk'],
		'dlh'   => (int) $d['dlh'],
		'ch'    => count( mytn_pz_chyby( $d, $now ) ),
		'pok'   => array( $n['z1'], $n['z2'], $n['z3'] ),
	);
}

/** Z odmeny policajta strhne nedoplatok pokuty. */
function mytn_pz_splat( $uid, $eur ) {
	$d = mytn_pz_meta( $uid );
	if ( $d['dlh'] < 1 || $eur < 1 ) {
		return 0;
	}
	$e         = mytn_z_uctu( $uid, min( $eur, $d['dlh'] ), 'pokuta', 'Nedoplatok pokuty za zbraň' );
	$d['dlh'] -= $e;
	mytn_pz_uloz( $uid, $d );
	return $e;
}

/** Ohrozoval výtržník v čase $now (alebo najviac 10 s predtým) niekoho? 'nic', 'mieri' alebo 'strela'. */
function mytn_pz_hrozba( $z, $now ) {
	if ( ! $z || empty( $z['hr'] ) || $now < $z['hr'] || $now > $z['hrk'] + MYTN_PZ_SEBA ) {
		return 'nic';
	}
	return $now >= $z['utok'] ? 'strela' : 'mieri';
}

/** Akcie zponuka, zzasah, zvyzva, zzadrz, zvystrel (ciel = v výtržník, o okoloidúci, h12 hráč), zvypoved (o = tri odpovede). Volá mytn_pol_rest(), hráč už je policajt a smie pracovať. */
function mytn_pz_rest( $uid, $in, $now ) {
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'policia', $x, array( 'status' => $s ) );
	$a   = $in['akcia'];
	$d   = mytn_pz_meta( $uid );
	$hot = function ( $o = array() ) use ( $uid, &$d, $now ) {
		mytn_pz_uloz( $uid, $d );
		return $o + array( 'ok' => true, 'zb' => mytn_pz_stav( $uid, $now ) );
	};
	if ( 'zvypoved' === $a ) {
		return mytn_pz_vypoved( $uid, $in, $now );
	}
	if ( $d['vys'] ) {
		return $zle( 'Zbraň je odovzdaná, kým sa výstrel nevyšetrí. Najprv odpovedz vyšetrovaniu.' );
	}
	if ( $d['bez'] > $now ) {
		return $zle( 'Zbraň ti vrátia ' . wp_date( 'j. n. H:i', (int) ( $d['bez'] / 1000 ) ) . '.' );
	}
	$V  = mytn_vezie_vsetci( $now );
	$ja = isset( $V[ $uid ] ) ? mytn_vezie_kde( $uid, $V, $now ) : null; // služba = peší hráč bez vlastného vlaku
	if ( ! $ja || 'n' !== $ja[0] || mytn_auto_poloha( $uid, $now ) ) {
		return $zle( 'Zbraň môžeš použiť len v službe a pešo, nie vo vlaku ani v aute.' );
	}
	$z = $d['zas'] && $d['zas']['cas'] > $now - MYTN_PZ_ZASAH ? $d['zas'] : null;
	if ( 'zponuka' === $a ) {
		if ( $z || $d['posl'] > $now - MYTN_PZ_PAUZA || wp_rand( 1, 3 ) > 1 ) {
			return array( 'je' => 0 );
		}
		$d['pon']  = $now;
		$d['posl'] = $now;
		return $hot( array( 'je' => 1 ) );
	}
	if ( 'zzasah' === $a ) {
		if ( $d['pon'] < $now - 180000 ) {
			return $zle( 'Zásah už prevzala iná hliadka.' );
		}
		$typ = array( 'vzda', 'mieri', 'strela' )[ wp_rand( 0, 2 ) ];
		$z   = array( 'typ' => $typ, 'cas' => $now, 'vz' => 0 );
		if ( 'strela' === $typ ) { // strieľa sám od seba, vyzývať ho netreba
			$z += array( 'hr' => $now + 9000, 'utok' => $now + 13000, 'hrk' => $now + 34000 );
		}
		$d['pon']  = 0;
		$d['posl'] = $now;
		$d['zas']  = $z;
		return $hot( mytn_pz_plan( $z, $now ) );
	}
	if ( 'zvyzva' === $a ) {
		$d['vz'] = $now;
		if ( ! $z || isset( $z['vzd'] ) ) {
			return $hot( array( 'z' => 0 ) );
		}
		$prva = ! $z['vz'];
		if ( $prva ) {
			$z['vz'] = $now;
		}
		if ( 'vzda' === $z['typ'] ) {
			$z['vzd'] = $now + 2500;
		} elseif ( 'mieri' === $z['typ'] && empty( $z['hr'] ) ) {
			$z = array( 'hr' => $now + 3000, 'utok' => $now + 11000, 'hrk' => $now + 28000 ) + $z;
		} elseif ( $now > $z['hr'] && $now < $z['hrk'] && empty( $z['dr'] ) ) { // kým mieri, ďalšia výzva ho raz môže presvedčiť
			$z['dr'] = 1;
			if ( 1 === wp_rand( 1, 2 ) ) {
				$z['vzd'] = $now + 1500;
				$z['hrk'] = $now;
			}
		}
		$d['zas'] = $z;
		return $hot( mytn_pz_plan( $z, $now ) );
	}
	if ( 'zzadrz' === $a ) {
		if ( ! $z || empty( $z['vzd'] ) || $now < $z['vzd'] ) {
			return $zle( 'Zadržať ho môžeš, až keď položí zbraň.' );
		}
		$d['zas'] = null;
		mytn_pz_uloz( $uid, $d );
		$p   = mytn_pol_meta( $uid );
		$eur = mytn_pol_odmena( $uid, $p, 'konf', 'z' . $z['cas'], 'Zadržaný ozbrojený výtržník', 1, $now );
		mytn_pol_uloz( $uid, $p, $now );
		return array( 'ok' => true, 'eur' => $eur, 'zb' => mytn_pz_stav( $uid, $now ), 'profil' => mytn_profil( $uid ) );
	}
	if ( 'zvystrel' !== $a ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	$c    = is_string( $in['ciel'] ?? null ) ? $in['ciel'] : '';
	$komu = preg_match( '/^h([1-9][0-9]{0,9})$/D', $c, $m ) ? (int) $m[1] : 0;
	if ( $now - $d['str'] < 400 ) {
		return $zle( 'Zbraň ešte nie je pripravená.' );
	}
	$d['str'] = $now;
	if ( ( 'v' === $c || 'o' === $c ) && ! $z ) {
		return $zle( 'Zásah sa už skončil.' );
	}
	if ( $komu ) {
		$on = mytn_vezie_kde( $komu, $V, $now );
		if ( $komu === $uid || ! $on || 'n' !== $on[0] || mytn_auto_poloha( $komu, $now ) || mytn_vzd( $ja[2], $ja[3], $on[2], $on[3] ) > MYTN_PZ_KM ) {
			return $hot( array( 'zasah' => 0 ) ); // rušňovodiča v kabíne, cestujúceho vo vlaku ani hráča v aute výstrel netrafí
		}
		if ( (int) get_user_meta( $komu, 'mytn_pol_zasiahnuty', true ) > $now - MYTN_PZ_CHRAN ) {
			return $hot( array( 'zasah' => 0, 'chran' => 1 ) );
		}
		update_user_meta( $komu, 'mytn_pol_zasiahnuty', $now );
		mytn_spol_sprava( $uid, $komu, 'polzasah', '', -1, $now );
	} elseif ( 'v' !== $c && 'o' !== $c ) {
		return $hot( array( 'zasah' => 0 ) );
	}
	$h        = mytn_pz_hrozba( $z, $now );
	$vz       = $z && $z['vz'] ? 1 : ( $d['vz'] > $now - 60000 ? 1 : 0 );
	$d['vys'] = array(
		'kto'  => $komu ? 'hrac' : ( 'v' === $c ? 'vytr' : 'okolo' ),
		'komu' => $komu,
		'vz'   => $vz,
		'hr'   => $h,
		'ok'   => 'v' === $c && ( 'strela' === $h || ( 'mieri' === $h && $vz ) ) ? 1 : 0,
		'cas'  => $now,
	);
	$d['zas'] = null;
	return $hot( array( 'zasah' => 1 ) );
}

/** Čo hra o zásahu smie vedieť: za koľko ms výtržník mieri, strieľa, ujde alebo sa vzdá. */
function mytn_pz_plan( $z, $now ) {
	$o = array( 'z' => 1 );
	foreach ( array( 'hr', 'utok', 'hrk', 'vzd' ) as $k ) {
		if ( isset( $z[ $k ] ) ) {
			$o[ $k ] = $z[ $k ] - $now;
		}
	}
	return $o;
}

/** Tri odpovede policajta: koho zasiahol, či ho vyzval, čo hrozilo. Porovnajú sa so záznamom a hneď sa rozhodne. */
function mytn_pz_vypoved( $uid, $in, $now ) {
	$d = mytn_pz_meta( $uid );
	$v = $d['vys'];
	$o = is_array( $in['o'] ?? null ) ? array_values( $in['o'] ) : array();
	if ( ! $v ) {
		return new WP_Error( 'policia', 'Žiadny výstrel sa nevyšetruje.', array( 'status' => 409 ) );
	}
	if ( 3 !== count( $o ) || ! in_array( $o[0], array( 'vytr', 'okolo', 'hrac' ), true ) || ! in_array( $o[1], array( 0, 1 ), true ) || ! in_array( $o[2], array( 'nic', 'mieri', 'strela' ), true ) ) {
		return new WP_Error( 'policia', 'Odpovedz na všetky tri otázky.', array( 'status' => 400 ) );
	}
	$pravda   = $o[0] === $v['kto'] && $o[1] === $v['vz'] && ( 'nic' === $o[2] ) === ( 'nic' === $v['hr'] ); // mieril a hneď strieľal si môže pomýliť každý
	$d['vys'] = null;
	if ( $v['ok'] ) {
		mytn_pz_uloz( $uid, $d );
		return array( 'ok' => true, 'vina' => 0, 'pravda' => $pravda ? 1 : 0, 'zb' => mytn_pz_stav( $uid, $now ) );
	}
	$d['ch'] = mytn_pz_chyby( $d, $now );
	$t       = MYTN_PZ_TRESTY[ min( count( $d['ch'] ), count( MYTN_PZ_TRESTY ) - 1 ) ];
	$pok     = (int) round( mytn_pol_nast()[ $t[0] ] * ( $pravda ? 0.8 : 1.2 ) );
	$i       = count( $d['ch'] );
	if ( $t[1] ) {
		$d['bez'] = $now + $t[1];
	}
	if ( $t[2] ) {
		$d['zak'] = $now + $t[2];
		$d['sk']  = 1;
		delete_user_meta( $uid, 'mytn_pm_jazda' );
	}
	$d['ch'][] = array( 't' => $now, 'pok' => $pok, 'plat' => 0 );
	mytn_pz_uloz( $uid, $d ); // skôr než platba, rozhodnutie sa už nezopakuje
	$e                       = mytn_z_uctu( $uid, $pok, 'pokuta', 'Pokuta za neoprávnený výstrel' );
	$d['ch'][ $i ]['plat']   = $e;
	$d['dlh']               += $pok - $e;
	mytn_pz_uloz( $uid, $d );
	if ( $v['komu'] ) {
		mytn_spol_sprava( $uid, (int) $v['komu'], 'polvysledok', '', -1, $now );
	}
	return array( 'ok' => true, 'vina' => 1, 'pravda' => $pravda ? 1 : 0, 'kto' => $v['kto'], 'vz' => $v['vz'], 'pok' => $pok, 'plat' => $e, 'por' => $i + 1, 'zb' => mytn_pz_stav( $uid, $now ), 'profil' => mytn_profil( $uid ) );
}

/** Skúška po zákaze: bez o pošle tri otázky, s o (tri poradia) vyhodnotí. Musia byť správne všetky. */
function mytn_pz_skuska( $uid, $in, $now ) {
	$zle = fn( $x ) => new WP_Error( 'policia', $x, array( 'status' => 409 ) );
	$d   = mytn_pz_meta( $uid );
	if ( ! $d['sk'] ) {
		return $zle( 'Skúšku teraz robiť nemusíš.' );
	}
	if ( $d['zak'] > $now ) {
		return $zle( mytn_pol_zakaz( $uid, $now ) );
	}
	if ( ! is_array( $in['o'] ?? null ) || empty( $d['ot'] ) ) {
		$L = array_keys( MYTN_PZ_SKUSKA );
		shuffle( $L );
		$d['ot'] = array_map( function ( $i ) {
			$p = array( 0, 1, 2 );
			shuffle( $p );
			return array( $i, $p );
		}, array_slice( $L, 0, 3 ) );
		mytn_pz_uloz( $uid, $d );
		return array( 'ot' => array_map( fn( $q ) => array( MYTN_PZ_SKUSKA[ $q[0] ][0], array_map( fn( $i ) => MYTN_PZ_SKUSKA[ $q[0] ][1][ $i ], $q[1] ) ), $d['ot'] ) );
	}
	$o  = array_values( $in['o'] );
	$ok = count( array_filter( $d['ot'], fn( $q, $i ) => is_int( $o[ $i ] ?? null ) && 0 === ( $q[1][ $o[ $i ] ] ?? -1 ), ARRAY_FILTER_USE_BOTH ) );
	unset( $d['ot'] );
	if ( 3 === $ok ) {
		$d['sk'] = 0;
	}
	mytn_pz_uloz( $uid, $d );
	return array( 'dobre' => 3 === $ok ? 1 : 0, 'n' => $ok, 'zb' => mytn_pz_stav( $uid, $now ) );
}

// ---------------------------------------------------------------- správca

/** Zruší zákaz práce aj zbrane; s $vrat zruší aj posledné pochybenie a vráti, čo z jeho pokuty hráč zaplatil. Vráti vrátené €. */
function mytn_pz_odpust( $uid, $vrat ) {
	return mytn_po_jednom( $uid, function () use ( $uid, $vrat ) {
		$d = mytn_pz_meta( $uid );
		$e = 0;
		$d = array( 'bez' => 0, 'zak' => 0, 'sk' => 0 ) + $d;
		$c = $vrat ? array_pop( $d['ch'] ) : null;
		if ( $c ) {
			$nedo      = min( $d['dlh'], $c['pok'] - $c['plat'] );
			$d['dlh'] -= $nedo;
			$e         = $c['pok'] - $nedo;
		}
		mytn_pz_uloz( $uid, $d );
		if ( $e > 0 ) {
			mytn_na_ucet( $uid, $e, 'pokuta', 'Vrátená pokuta za zbraň' );
		}
		return $e;
	} );
}

add_action( 'admin_post_mytn_pz_odpust', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_pz_odpust' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	mytn_pz_odpust( absint( $_POST['hrac'] ?? 0 ), ! empty( $_POST['vrat'] ) );
	mytn_poz_admin_spat( 1 );
} );

/** Zoznam policajtov s pochybením na stránke Stavby hráčov, pod nastavením úradu. */
function mytn_admin_pol_zbran() {
	global $wpdb;
	$now = (int) round( microtime( true ) * 1000 );
	$L   = array();
	foreach ( (array) $wpdb->get_results( "SELECT user_id FROM {$wpdb->usermeta} WHERE meta_key = 'mytn_pol_zbran' LIMIT 500" ) as $r ) { // phpcs:ignore WordPress.DB
		$d = mytn_pz_meta( (int) $r->user_id );
		if ( mytn_pz_chyby( $d, $now ) || $d['dlh'] || $d['zak'] > $now || $d['sk'] ) {
			$L[ (int) $r->user_id ] = $d;
		}
	}
	echo '<h3>Neoprávnené výstrely policajtov</h3>';
	if ( ! $L ) {
		echo '<p>Za posledných 30 dní žiadny policajt nepochybil.</p>';
		return;
	}
	echo '<table class="widefat striped" style="max-width:900px"><thead><tr><th>Hráč</th><th>Pochybenia za 30 dní</th><th>Posledná pokuta</th><th>Nedoplatok</th><th>Zákaz</th><th></th></tr></thead><tbody>';
	foreach ( $L as $uid => $d ) {
		$c   = end( $d['ch'] );
		$zak = $d['zak'] > $now ? 'práca do ' . wp_date( 'j. n. Y H:i', (int) ( $d['zak'] / 1000 ) ) : ( $d['sk'] ? 'čaká na skúšku' : ( $d['bez'] > $now ? 'zbraň do ' . wp_date( 'j. n. Y H:i', (int) ( $d['bez'] / 1000 ) ) : 'nemá' ) );
		echo '<tr><td>' . esc_html( mytn_meno( $uid ) ) . '</td><td>' . count( mytn_pz_chyby( $d, $now ) ) . '</td><td>' . esc_html( $c ? number_format( $c['pok'], 0, ',', ' ' ) . ' €' : '' ) . '</td><td>' . esc_html( number_format( $d['dlh'], 0, ',', ' ' ) ) . ' €</td><td>' . esc_html( $zak ) . '</td><td><form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_pz_odpust"><input type="hidden" name="hrac" value="' . (int) $uid . '">';
		wp_nonce_field( 'mytn_pz_odpust' );
		echo '<button class="button">Zrušiť zákaz</button> ' . ( $c ? '<button class="button" name="vrat" value="1">Zrušiť zákaz a vrátiť poslednú pokutu</button>' : '' ) . '</form></td></tr>';
	}
	echo '</tbody></table>';
}
