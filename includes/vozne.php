<?php
/**
 * My Trains: vozne odstavené na trati. Vidia ich všetci hráči online. Keď blokujú trať, odvezie ich posunovač; po 4 hodinách bez použitia zmiznú.
 * Hra ich posiela cez /misia: voznenechaj uloží odpojenú súpravu, voznevezmi ju pridelí prvému, kto ju spriahne.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VOZNE_HRAC  = 6; // najviac odstavených súprav jedného hráča, potom zmizne najstaršia
const MYTN_VOZNE_SPOLU = 80;
const MYTN_VOZNE_DNI   = 7;
const MYTN_VOZNE_HODIN = 4; // po toľkých hodinách bez použitia vozne zmiznú, keď pri nich nikto nie je
const MYTN_POSUN_CAKA  = 600; // sekúnd, ktoré môžu vozne blokovať trať; keď pri nich nikto nie je, stačia 3 minúty
const MYTN_POSUN_MISIA = 600; // sekúnd, ktoré smú na trati stáť vozne hráča, ktorý má práve misiu, aj keď od nich odíde; vlaky z poriadku ich obísť nevedia, preto nie viac
const MYTN_POSUN_PRIDE = 90; // sekúnd, kým posunovač príde
const MYTN_POSUN_VEZIE = 240; // sekúnd, počas ktorých hráči vidia, ako vozne odváža
const MYTN_NEHODA_PRIDE = 30; // sekúnd, kým po zavinenej nehode príde po vlak iný rušňovodič
const MYTN_VOZNE_NECINNY = 170; // sekúnd bez pohybu, po ktorých sa dá odtiahnuť vlak hráča

/** Vlaky z grafikonu, ktoré hráči odtiahli: array( array( vlak, čas ), … ). */
function mytn_odtiahnute( $now ) {
	$o = get_transient( 'mytn_odtiahnute' );
	return array_values( array_filter( is_array( $o ) ? $o : array(), function ( $q ) use ( $now ) {
		return $q[1] > $now - DAY_IN_SECONDS * 1000;
	} ) );
}

/** Vlaky z grafikonu, ktoré stiahol správca: array( vlak, čas ), do toho času vlak ešte dôjde do stanice. */
function mytn_stiahnute( $now ) {
	$o = get_transient( 'mytn_stiahnute' );
	return array_values( array_filter( is_array( $o ) ? $o : array(), function ( $q ) use ( $now ) {
		return $q[1] > $now - DAY_IN_SECONDS * 1000;
	} ) );
}

/** Správca stiahne vlak z grafikonu z trate. Vlak, ktorý vedie hráč alebo naňho čaká, sa stiahnuť nedá. */
function mytn_stiahni( $gvd, $cas, $now ) {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) || $gvd % 10000 >= MYTN_VLASTNE || ! mytn_gvd( $gvd ) || in_array( $gvd, array_column( mytn_nejazdia( $now ), 0 ), true ) ) {
		return false;
	}
	if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE gvd = %d AND stav = 'ide' AND start > %d LIMIT 1", $gvd, $now - 43200000 ) ) ) { // phpcs:ignore WordPress.DB
		return false;
	}
	$o   = mytn_stiahnute( $now );
	$o[] = array( $gvd, max( $now + 5000, min( $now + 10800000, $cas ) ) );
	set_transient( 'mytn_stiahnute', array_slice( $o, -100 ), DAY_IN_SECONDS );
	return true;
}

/** Všetky vlaky z grafikonu, ktoré už nejazdia: odtiahnuté hráčmi aj stiahnuté správcom. */
function mytn_nejazdia( $now ) {
	return array_merge( mytn_odtiahnute( $now ), mytn_stiahnute( $now ) );
}

/** Prázdne vlaky zo staníc (assets/odstavene.json), ktoré si niekto vzal: číslo => array( čas, hráč ). Po dni sa objaví nový. */
function mytn_stanicne_vzate( $now ) {
	$o = get_transient( 'mytn_stanicne' );
	return array_filter( is_array( $o ) ? $o : array(), function ( $q ) use ( $now ) {
		return $q[0] > $now - DAY_IN_SECONDS * 1000;
	} );
}

function mytn_stanicne_vezmi( $uid, $in, $now ) {
	$id = (int) ( $in['stan'] ?? 0 );
	$o  = mytn_stanicne_vzate( $now );
	if ( ! empty( $in['vrat'] ) ) { // prestup sa nepodaril
		if ( isset( $o[ $id ] ) && $o[ $id ][1] === $uid && $o[ $id ][0] > $now - 120000 ) {
			unset( $o[ $id ] );
			set_transient( 'mytn_stanicne', $o, DAY_IN_SECONDS );
		}
		return array( 'ok' => true );
	}
	$d = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/odstavene.json' ), true );
	$q = null;
	foreach ( is_array( $d ) ? $d['s'] : array() as $r ) {
		if ( $r[0] === $id ) {
			$q = $r;
			break;
		}
	}
	if ( ! $q || ! mytn_vozne_pri( $uid, $q[5], $q[6], $now ) ) {
		return new WP_Error( 'vozne', 'Nestojíš pri tomto vlaku, skús to o chvíľu.', array( 'status' => 400 ) );
	}
	if ( isset( $o[ $id ] ) ) {
		return new WP_Error( 'vozne', 'Tento vlak už vzal iný rušňovodič.', array( 'status' => 409 ) );
	}
	$o[ $id ] = array( $now, $uid );
	set_transient( 'mytn_stanicne', $o, DAY_IN_SECONDS );
	return array( 'ok' => true );
}

function mytn_vozne_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_vozne (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  cas bigint(20) unsigned NOT NULL,
  data longtext NOT NULL,
  PRIMARY KEY  (id),
  KEY user_id (user_id)
) {$wpdb->get_charset_collate()};" );
}

/** Bočné koľaje a koľaje s premávkou (assets/bocne.json, tools/bocne.py): array( 'trat' => array( hrana => 1 ), 'k' => …, 'dl' => … ). */
function mytn_bocne() {
	static $b = null;
	if ( null === $b ) {
		$b = json_decode( (string) @file_get_contents( MYTN_DIR . 'assets/bocne.json' ), true ); // phpcs:ignore WordPress.PHP.NoSilencedErrors
		$b = is_array( $b ) ? $b : array( 'trat' => array(), 'k' => array(), 'dl' => array() );
		$n = 0;
		$t = array();
		foreach ( $b['trat'] as $r ) {
			$n      += $r;
			$t[ $n ] = 1;
		}
		$b['trat'] = $t;
	}
	return $b;
}

/** Dĺžka vozňov v metroch podľa assets/bocne.json. */
function mytn_vozne_dlzka( $voz ) {
	$b = mytn_bocne();
	$l = 0;
	foreach ( $voz as $v ) {
		$z  = preg_replace( '/^R|Q[0-9A-Z]+$/', '', $v );
		$l += $b['dl'][ $z ] ?? ( 'R' === $v[0] && isset( $v[1] ) && ctype_digit( $v[1] ) ? 18 : 26.4 );
	}
	return $l;
}

/** Najbližšia voľná bočná koľaj, na ktorú sa súprava zmestí; $plne = hrany, na ktorých už niečo stojí. */
function mytn_bocna_pre( $d, $plne, $km = 60 ) {
	$b = mytn_bocne();
	$l = mytn_vozne_dlzka( $d['voz'] );
	$naj = null;
	foreach ( $b['k'] as $k ) {
		if ( $k[3] < $l + 8 || isset( $plne[ $k[0] ] ) ) {
			continue;
		}
		$m = mytn_vzd( $k[4], $k[5], $d['x'], $d['y'] );
		if ( $m < $km && ( ! $naj || $m < $naj[0] ) ) {
			$naj = array( $m, $k );
		}
	}
	return $naj ? array( $naj[1], $l ) : null;
}

/** Záznam vozňov po presune na bočnú koľaj $k z mytn_bocna_pre. */
function mytn_vozne_na_bocnu( $d, $k, $ver = '' ) {
	list( $q, $l ) = $k;
	return array( 'e' => $q[0], 's' => round( $q[3] / 2 + $q[2] * $l / 2, 2 ), 'd' => $q[2], 'x' => $q[4], 'y' => $q[5], 'P' => array( array( $q[0], $q[2] ) ), 'st' => $q[1] ) + ( $ver ? array( 'ver' => $ver ) : array() ) + $d;
}

/**
 * Zabudnuté vozne: tie, ktoré blokujú trať, odvezie posunovač na bočnú koľaj najbližšej stanice; dlho nepoužité zmiznú, keď pri nich nikto nie je.
 * Kým má majiteľ misiu a hrá, ostanú mu stáť dlhšie (MYTN_POSUN_MISIA) a nikdy nezmiznú. Po vydaní s novými koľajami sa presunú na bočnú koľaj, len čo pri nich nikto nie je.
 * Spúšťa sa pri ohlasovaní hráčov, najviac raz za 15 sekúnd. Kým posunovač pracuje, má záznam 'pos' = array( ide, do, stanica ).
 */
function mytn_posunovac( $now ) {
	global $wpdb;
	if ( $now - (int) get_transient( 'mytn_posunovac' ) < 15000 ) {
		return;
	}
	set_transient( 'mytn_posunovac', $now, HOUR_IN_SECONDS );
	$t = $wpdb->prefix . 'mytn_vozne';
	$R = (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, user_id, cas, data FROM $t WHERE data NOT LIKE %s ORDER BY id LIMIT 200", '%"zam":1%' ) ); // phpcs:ignore WordPress.DB
	if ( ! $R ) {
		set_transient( 'mytn_odt_ponuky', array(), HOUR_IN_SECONDS );
		return;
	}
	$hraci = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, data FROM {$wpdb->prefix}mytn_hraci WHERE cas > %d", $now - 60000 ) ) as $j ) { // phpcs:ignore WordPress.DB
		$h = json_decode( $j->data, true );
		if ( isset( $h['x'], $h['y'] ) ) {
			$hraci[] = array( $h['x'], $h['y'], (int) $j->user_id );
			if ( ! empty( $h['pes'] ) ) {
				$hraci[] = array( $h['pes'][0], $h['pes'][1], (int) $j->user_id );
			}
		}
	}
	$mis = array_flip( array_map( 'intval', (array) $wpdb->get_col( $wpdb->prepare( "SELECT DISTINCT m.user_id FROM {$wpdb->prefix}mytn_misie m JOIN {$wpdb->prefix}mytn_hraci h ON h.user_id = m.user_id WHERE m.stav = 'ide' AND m.start > %d AND h.cas > %d", $now - 43200000, $now - 300000 ) ) ) ); // phpcs:ignore WordPress.DB -- kto má misiu a pred najviac 5 minútami hral
	$tes  = array_flip( mytn_testeri() );
	$vhre = function_exists( 'mytn_vezie_vsetci' ) ? mytn_v_hre( $now ) : array(); // kto by mohol prijať misiu na odtiahnutie
	$pon  = array();
	$pri  = function ( $d, $km, $kto = 0 ) use ( $hraci ) {
		foreach ( $hraci as $h ) {
			if ( ( ! $kto || $h[2] === $kto ) && mytn_vzd( $h[0], $h[1], $d['x'], $d['y'] ) < $km ) {
				return true;
			}
		}
		return false;
	};
	$plne = array();
	foreach ( mytn_zam_mapa( $now ) as $r ) { // na koľaj so zamknutým vlakom sa nič neodstaví
		foreach ( $r['P'] as $p ) {
			$plne[ $p[0] ] = 1;
		}
	}
	foreach ( $R as $r ) {
		$r->d = json_decode( $r->data, true );
		foreach ( empty( $r->d['veza'] ) ? $r->d['P'] ?? array() : array() as $p ) {
			$plne[ $p[0] ] = 1;
		}
	}
	$trat = mytn_bocne()['trat'];
	$siet = MYTN_DIR . 'assets/siet/index.json';
	$ver  = '?ver=' . ( is_file( $siet ) ? filemtime( $siet ) : 0 );
	$nova = is_file( $siet ) && $now / 1000 - filemtime( $siet ) < 300; // vydanie sa ešte môže nahrávať
	foreach ( $R as $r ) {
		$d    = $r->d;
		$kde  = array( 'id' => (int) $r->id, 'data' => $r->data ); // keď si vozne medzitým niekto vzal, nič sa nezmení
		$vek  = ( $now - (int) $r->cas ) / 1000;
		$vrat = false;
		if ( ! empty( $d['odt'] ) ) { // niekto ich odťahuje ako misiu, includes/odtiahni.php
			if ( empty( $d['veza'] ) ? mytn_odt_ide( $d, $now ) : mytn_odt_veza( $d, $now ) ) {
				continue;
			}
			$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'id' => $d['odt'][2], 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
			$vrat = ! empty( $d['veza'] ); // odťahujúci odišiel, vozne dostane majiteľ späť na bočnej koľaji
			unset( $d['odt'], $d['veza'] );
			$j = wp_json_encode( $d );
			if ( ! $vrat && 1 !== (int) $wpdb->update( $t, array( 'data' => $j ), $kde, array( '%s' ), array( '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
				continue;
			}
			$kde['data'] = $vrat ? $r->data : $j;
		}
		$vm = isset( $mis[ (int) $r->user_id ] ) && empty( $d['hav'] );
		if ( $d && ! empty( $d['P'] ) && ! empty( $d['voz'] ) && ! empty( $d['ver'] ) && $d['ver'] !== $ver && empty( $d['hav'] ) && ( $vm || $vek < MYTN_VOZNE_HODIN * 3600 ) ) { // koľaje sa zmenili: miesto podľa starých čísel už neplatí, poloha áno
			$k = $nova || $pri( $d, 1.5 ) ? null : mytn_bocna_pre( $d, $plne );
			if ( $k ) {
				$plne[ $k[0][0] ] = 1;
				unset( $d['pos'] );
				$wpdb->update( $t, array( 'data' => wp_json_encode( mytn_vozne_na_bocnu( $d, $k, $ver ) ) ), $kde, array( '%s' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
			}
			continue;
		}
		if ( ! $d || empty( $d['P'] ) || empty( $d['voz'] ) || ( ! empty( $d['ver'] ) && $d['ver'] !== $ver ) || ( ! $vm && $vek > MYTN_VOZNE_HODIN * 3600 && ! $pri( $d, 1.5 ) ) ) {
			$wpdb->delete( $t, $kde, array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
			continue;
		}
		$pos = $d['pos'] ?? null;
		if ( ! $pos && ! $vrat ) {
			$maj = (int) $r->user_id;
			if ( ! $trat || ! mytn_odt_blokuje( $d['P'] ) || $vek < ( $vm ? MYTN_POSUN_MISIA : 180 ) ) {
				continue;
			}
			if ( $vek < MYTN_POSUN_CAKA ) {
				$iny = (bool) array_diff_key( $vhre, array( $maj => 1 ), isset( $tes[ $maj ] ) ? array() : $tes );
				$kol = $iny && $vek >= MYTN_ODT_OD && count( $d['voz'] ) <= MYTN_ODT_MAXV && ! $pri( $d, 1.5, $maj ) ? mytn_odt_kolaje( $d, $plne ) : array();
				if ( $kol ) { // majiteľ pri nich nie je a niekto iný hrá: posunovač ešte počká, vozne sa ponúknu ako misia
					$o = mytn_odt_odmena( count( $d['voz'] ) );
					$pon[ (int) $r->id ] = array( $o[0], $o[1], $kol[0][1] );
					continue;
				}
				if ( $pri( $d, 1.5 ) ) {
					continue;
				}
			}
		} elseif ( $pos && $now < $pos[1] ) {
			continue;
		}
		$k = mytn_bocna_pre( $d, $plne );
		if ( ! $pos && ! $vrat && $k && $pri( $d, 4 ) ) { // niekto to uvidí: posunovač príde a vozne odtiahne
			$d['pos'] = array( $now + MYTN_POSUN_PRIDE * 1000, $now + ( MYTN_POSUN_PRIDE + MYTN_POSUN_VEZIE ) * 1000, $k[0][1] );
			$wpdb->update( $t, array( 'data' => wp_json_encode( $d ) ), $kde, array( '%s' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
			continue;
		}
		if ( ! $k && $vm && ! $vrat ) {
			continue; // niet ich kam odviezť, hráčovi s misiou ostanú stáť
		}
		if ( ! $k ) { // v okolí niet voľnej koľaje, vozne idú do depa
			$wpdb->delete( $t, $kde, array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
			continue;
		}
		unset( $d['pos'], $d['hav'], $d['odt'], $d['veza'] );
		$d = mytn_vozne_na_bocnu( $d, $k );
		$plne[ $k[0][0] ] = 1;
		$wpdb->update( $t, array( 'data' => wp_json_encode( $d ) ), $kde, array( '%s' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	}
	set_transient( 'mytn_odt_ponuky', $pon, HOUR_IN_SECONDS );
}

/**
 * Vlak bez cestovného poriadku po zavinenej nehode: hráča odvolali, vlak hneď prevezme iný rušňovodič a odvezie ho na bočnú koľaj najbližšej stanice.
 * Vráti číslo stanice, -1 keď v okolí niet voľnej koľaje (vlak odíde z trate), alebo null, keď vlak odovzdať nemožno.
 */
function mytn_vozne_po_nehode( $uid, $in, $now ) {
	global $wpdb;
	$p = mytn_poloha_clean( $in['vlak'] ?? null );
	if ( ! $p || ! $p['voz'] || ! $p['P'] || ! mytn_vozne_pri( $uid, $p['x'], $p['y'], $now ) || $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE user_id = %d AND stav = 'ide' AND ( gvd > 0 OR druh = 'preteky' ) LIMIT 1", $uid ) ) ) { // phpcs:ignore WordPress.DB
		return null;
	}
	$t        = $wpdb->prefix . 'mytn_vozne';
	$d        = array_intersect_key( $p, array_flip( array( 'e', 's', 'd', 'x', 'y', 'P', 'voz', 'nl' ) ) ) + array( 'ver' => mb_substr( preg_replace( '/[^0-9a-z?=.]/', '', (string) ( $in['ver'] ?? '' ) ), 0, 40 ), 'hav' => 1 );
	$d['voz'] = preg_replace( '/^(GBQ|.+?)Q[0-9A-Z]+$/', '$1', $d['voz'] ); // kúpené vozidlá ostávajú hráčovi v depe
	$plne     = array();
	foreach ( (array) $wpdb->get_col( "SELECT data FROM $t LIMIT 200" ) as $j ) { // phpcs:ignore WordPress.DB
		foreach ( json_decode( $j, true )['P'] ?? array() as $q ) {
			$plne[ $q[0] ] = 1;
		}
	}
	$k        = mytn_bocna_pre( $d, $plne );
	$st       = $k ? $k[0][1] : -1;
	$d['pos'] = array( $now + MYTN_NEHODA_PRIDE * 1000, $now + ( MYTN_NEHODA_PRIDE + MYTN_POSUN_VEZIE ) * 1000, $st );
	return $wpdb->insert( $t, array( 'user_id' => $uid, 'cas' => $now, 'data' => wp_json_encode( $d ) ), array( '%d', '%d', '%s' ) ) ? $st : null; // phpcs:ignore WordPress.DB
}

/** Všetky odstavené súpravy pre hru a zamknuté vlaky v okolí miesta x, y (bez miesta prvých 200). */
function mytn_vozne_teraz( $now, $x = null, $y = null ) {
	global $wpdb;
	mytn_posunovac( $now );
	$pon = mytn_odt_ponuky();
	$o   = mytn_zam_mapa( $now, $x, $y );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, user_id, data FROM {$wpdb->prefix}mytn_vozne WHERE cas > %d AND data NOT LIKE %s ORDER BY id DESC LIMIT %d", $now - MYTN_VOZNE_DNI * DAY_IN_SECONDS * 1000, '%"zam":1%', MYTN_VOZNE_SPOLU ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( $r->data, true );
		if ( $d && empty( $d['veza'] ) ) { // čo práve vezie hráč s misiou, je v jeho vlaku
			unset( $d['jz'], $d['mis'] );
			if ( ! empty( $d['odt'] ) ) {
				$d['odt'] = array( 'uid' => (int) $d['odt'][0], 'meno' => mytn_meno( (int) $d['odt'][0] ), 'do' => $d['odt'][1] );
			} elseif ( isset( $pon[ (int) $r->id ] ) && empty( $d['pos'] ) ) {
				$d['odm'] = $pon[ (int) $r->id ]; // ponuka misie: €, XP, stanica
			}
			$o[] = array( 'id' => (int) $r->id, 'uid' => (int) $r->user_id, 'meno' => mytn_meno( (int) $r->user_id ) ) + $d;
		}
	}
	return $o;
}

/** Hráč (alebo jeho vlak, keď je sám vonku) je pri danom mieste; polohu berie z posledného ohlásenia. */
function mytn_vozne_pri( $uid, $x, $y, $now ) {
	global $wpdb;
	$h = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$p = $h ? json_decode( $h->data, true ) : null;
	return $p && $now - (int) $h->cas <= 40000 && ( mytn_vzd( $p['x'], $p['y'], $x, $y ) <= 1.5 || ( ! empty( $p['pes'] ) && mytn_vzd( $p['pes'][0], $p['pes'][1], $x, $y ) <= 1.5 ) );
}

function mytn_vozne_rest( $uid, $in, $now ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_vozne';
	if ( 'voznegvd' === $in['akcia'] ) { // vlak z grafikonu, ktorý stojí v stanici
		$id = (int) ( $in['gvd'] ?? 0 );
		$o  = mytn_odtiahnute( $now );
		if ( ! mytn_gvd( $id ) ) {
			return new WP_Error( 'vozne', 'Taký vlak dnes nejazdí.', array( 'status' => 404 ) );
		}
		if ( in_array( $id, array_column( mytn_nejazdia( $now ), 0 ), true ) ) {
			return new WP_Error( 'vozne', 'Tento vlak už odtiahol iný rušeň.', array( 'status' => 409 ) );
		}
		if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_misie WHERE gvd = %d AND stav = 'ide' LIMIT 1", $id ) ) ) { // phpcs:ignore WordPress.DB
			return new WP_Error( 'vozne', 'Tento vlak vedie iný hráč.', array( 'status' => 409 ) );
		}
		$h = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND rezim = 'online' AND cas > %d", $uid, $now - 60000 ) ), true ); // phpcs:ignore WordPress.DB
		$k = $h && ! empty( $h['pes'] ) ? $h['pes'] : array( $h['x'] ?? 0, $h['y'] ?? 0 );
		if ( ! $h || ( ! mytn_gvd_pri( $id, $h['x'], $h['y'], $now ) && ! mytn_gvd_pri( $id, $k[0], $k[1], $now ) ) ) {
			return new WP_Error( 'vozne', 'Tento vlak pri tebe nestojí.', array( 'status' => 409 ) );
		}
		if ( mytn_hav_casto( 'odtg', $uid, 20 ) ) {
			return new WP_Error( 'vozne', 'Odtiahol si priveľa vlakov, skús to neskôr.', array( 'status' => 429 ) );
		}
		$o[] = array( $id, $now );
		set_transient( 'mytn_odtiahnute', array_slice( $o, -60 ), DAY_IN_SECONDS );
		return array( 'ok' => true );
	}
	if ( 'voznehrac' === $in['akcia'] ) { // vlak hráča, ktorý dlho stojí a nič nerobí
		$h  = (int) ( $in['hrac'] ?? 0 );
		$th = $wpdb->prefix . 'mytn_hraci';
		$r  = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM $th WHERE user_id = %d AND rezim = 'online' AND cas > %d", $h, $now - 30000 ) ); // phpcs:ignore WordPress.DB
		$d  = $r ? json_decode( $r->data, true ) : null;
		if ( ! $d || $h === $uid || ! mytn_vozne_pri( $uid, $d['x'], $d['y'], $now ) ) {
			return new WP_Error( 'vozne', 'Tento vlak pri tebe nestojí.', array( 'status' => 409 ) );
		}
		if ( ! empty( $d['rob'] ) || ! empty( $d['zav'] ) || abs( $d['v'] ) > 0.1 || $now - (int) ( $d['sod'] ?? $now ) < MYTN_VOZNE_NECINNY * 1000 ) {
			return new WP_Error( 'vozne', 'Hráč vlak ešte vedie. Odtiahnuť sa dá, až keď aspoň 3 minúty stojí a nič nerobí.', array( 'status' => 409 ) );
		}
		if ( 1 !== $wpdb->delete( $th, array( 'user_id' => $h ), array( '%d' ) ) ) { // phpcs:ignore WordPress.DB
			return new WP_Error( 'vozne', 'Tento vlak už odtiahol iný rušeň.', array( 'status' => 409 ) );
		}
		$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $h, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		$wpdb->insert( $wpdb->prefix . 'mytn_spravy', array( 'od' => $uid, 'komu' => $h, 'typ' => 'odtiahnute', 'text' => '', 'ciel' => -1, 'cas' => $now ), array( '%d', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
		return array( 'ok' => true );
	}
	if ( 'voznestan' === $in['akcia'] ) {
		return mytn_stanicne_vezmi( $uid, $in, $now );
	}
	if ( 'voznevezmi' === $in['akcia'] ) {
		$id = (int) ( $in['vozne'] ?? 0 );
		$r  = $wpdb->get_row( $wpdb->prepare( "SELECT user_id, cas, data FROM $t WHERE id = %d", $id ) ); // phpcs:ignore WordPress.DB
		$d  = $r ? json_decode( $r->data, true ) : null;
		if ( $d && ! mytn_vozne_pri( $uid, $d['x'], $d['y'], $now ) ) {
			return new WP_Error( 'vozne', 'Nestojíš pri týchto vozňoch, skús to o chvíľu.', array( 'status' => 400 ) );
		}
		if ( $d && ! empty( $d['zam'] ) ) {
			return new WP_Error( 'vozne', (int) $r->user_id === $uid ? 'Tento vlak máš zamknutý. Vrátiš sa doň v ponuke Hrať, Zamknuté vozidlá.' : 'Vlak je zamknutý, odstavil ho hráč ' . mytn_meno( (int) $r->user_id ) . '.', array( 'status' => 423 ) );
		}
		if ( $d && ! empty( $d['pos'] ) && ( $now > $d['pos'][0] || ! empty( $d['hav'] ) ) ) {
			return new WP_Error( 'vozne', 'Tieto vozne už odváža posunovač, blokovali trať.', array( 'status' => 400 ) );
		}
		$odt = $d && ! empty( $d['odt'] ) ? mytn_odt_vezmi( $uid, $id, $r, $d, $now ) : null;
		if ( $odt ) {
			return $odt;
		}
		if ( ! $d || 1 !== $wpdb->delete( $t, array( 'id' => $id ), array( '%d' ) ) ) { // phpcs:ignore WordPress.DB
			return new WP_Error( 'vozne', 'Tieto vozne už vzal iný rušeň.', array( 'status' => 409 ) );
		}
		mytn_spol_vozne( $uid, (int) $r->user_id, count( $d['voz'] ), (int) $r->cas, $now );
		return array( 'ok' => true );
	}
	$p = mytn_poloha_clean( $in['d'] ?? null );
	if ( ! $p || ! $p['voz'] || ! $p['P'] ) {
		return new WP_Error( 'vozne', 'Vozne sa nepodarilo prečítať.', array( 'status' => 400 ) );
	}
	if ( ! mytn_vozne_pri( $uid, $p['x'], $p['y'], $now ) ) {
		return new WP_Error( 'vozne', 'Vlak pri vozňoch nestojí.', array( 'status' => 409 ) );
	}
	$odt = mytn_odt_nechaj( $uid, $p, $in, $now );
	if ( $odt ) {
		return $odt;
	}
	$d = array_intersect_key( $p, array_flip( array( 'e', 's', 'd', 'x', 'y', 'P', 'voz' ) ) ) + array( 'ver' => mb_substr( preg_replace( '/[^0-9a-z?=.]/', '', (string) ( $in['ver'] ?? '' ) ), 0, 40 ) );
	$wpdb->insert( $t, array( 'user_id' => $uid, 'cas' => $now, 'data' => wp_json_encode( $d ) ), array( '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	$id = (int) $wpdb->insert_id;
	if ( ! $id ) {
		return new WP_Error( 'vozne', 'Vozne sa nepodarilo uložiť.', array( 'status' => 500 ) );
	}
	$moje = array_map( 'intval', (array) $wpdb->get_col( $wpdb->prepare( "SELECT id FROM $t WHERE user_id = %d AND data NOT LIKE %s AND data NOT LIKE %s ORDER BY id DESC", $uid, '%"zam":1%', '%"veza":%' ) ) ); // phpcs:ignore WordPress.DB
	foreach ( array_slice( $moje, MYTN_VOZNE_HRAC ) as $stare ) {
		$wpdb->delete( $t, array( 'id' => $stare ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	}
	$wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE cas < %d AND data NOT LIKE %s", $now - MYTN_VOZNE_DNI * DAY_IN_SECONDS * 1000, '%"zam":1%' ) ); // phpcs:ignore WordPress.DB
	return array( 'id' => $id );
}

const MYTN_PRIS_MS = 40000; // koľko čaká žiadosť o prisadnutie na odpoveď vodiča

/** Kód vozidla, ktoré si hráč kúpil (napr. 350q1a). */
function mytn_je_kupene( $d ) {
	foreach ( array_merge( array( $d['rus'] ?? '' ), (array) ( $d['voz'] ?? array() ) ) as $k ) {
		if ( mytn_garaz_cislo( $k ) ) {
			return true;
		}
	}
	return false;
}

/** Vlak iného hráča, ktorý stojí v stanici a hráč ho vidí vo výbere online jazdy: prevzatie prázdneho a prosba o prisadnutie do obsadeného. */
function mytn_stanvlak_rest( $uid, $in, $now ) {
	global $wpdb;
	$a   = $in['akcia'];
	$h   = (int) ( $in['hrac'] ?? 0 );
	$th  = $wpdb->prefix . 'mytn_hraci';
	$ts  = $wpdb->prefix . 'mytn_spravy';
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'stanvlak', $t, array( 'status' => $s ) );
	};
	$vlak = function ( $id ) use ( $wpdb, $th, $now ) { // len živý vlak, ktorý stojí; po výpadku vodiča tu nie je a čaká naňho includes/navrat.php
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas, rezim FROM $th WHERE user_id = %d AND cas > %d", $id, $now - MYTN_ZIVY * 1000 ) ); // phpcs:ignore WordPress.DB
		$d = $r ? json_decode( $r->data, true ) : null;
		return $d && abs( $d['v'] ) <= 0.1 ? array( $d, $r ) : null;
	};

	if ( 'prisadniodp' === $a ) { // odpoveď vodiča; h = kto sa pýta
		$z = get_transient( 'mytn_pris_' . $uid );
		if ( ! $z || $z['od'] !== $h || $now - $z['cas'] > MYTN_PRIS_MS || 'caka' !== $z['stav'] ) {
			return $zle( 'Hráč už na odpoveď nečaká.' );
		}
		if ( ! empty( $in['ano'] ) && ! $vlak( $uid ) ) {
			return $zle( 'Prisadnúť sa dá, len keď vlak stojí.' );
		}
		$z['stav'] = empty( $in['ano'] ) ? 'nie' : 'ano';
		set_transient( 'mytn_pris_' . $uid, $z, 120 );
		if ( empty( $in['ano'] ) ) {
			set_transient( 'mytn_prisn_' . $h . '_' . $uid, 1, 5 * MINUTE_IN_SECONDS ); // odmietnutý sa hneď znova nepýta
		}
		return array( 'ok' => true );
	}
	if ( 'prisadnistav' === $a || 'prisadnizrus' === $a ) {
		$z = get_transient( 'mytn_pris_' . $h );
		if ( ! $z || $z['od'] !== $uid ) {
			return array( 'stav' => 'nic' );
		}
		if ( 'prisadnizrus' === $a ) {
			delete_transient( 'mytn_pris_' . $h );
			return array( 'stav' => 'nic' );
		}
		if ( 'caka' === $z['stav'] ) {
			return array( 'stav' => $now - $z['cas'] > MYTN_PRIS_MS ? 'vyprsalo' : 'caka' );
		}
		delete_transient( 'mytn_pris_' . $h ); // súhlas platí raz
		return array( 'stav' => $z['stav'] );
	}

	$v = $h !== $uid ? $vlak( $h ) : null;
	if ( ! $v ) {
		return $zle( 'Vlak tu už nestojí.' );
	}
	list( $d, $r ) = $v;
	if ( ! empty( $d['zav'] ) ) {
		return $zle( 'Tento hráč ide preteky na čas.' );
	}
	if ( 'prisadni' === $a ) {
		$z = get_transient( 'mytn_pris_' . $h );
		if ( get_transient( 'mytn_prisn_' . $uid . '_' . $h ) ) {
			return $zle( 'Tento hráč ťa pred chvíľou odmietol. Skús to neskôr alebo vyber iný vlak.', 429 );
		}
		if ( $z && 'caka' === $z['stav'] && $now - $z['cas'] < MYTN_PRIS_MS ) {
			return $zle( $z['od'] === $uid ? 'Na odpoveď ešte čakáš.' : 'Vodič práve odpovedá inému hráčovi, skús to o chvíľu.', 429 );
		}
		if ( $now - (int) get_transient( 'mytn_prisz_' . $uid ) < 15000 || mytn_hav_casto( 'prisadni', $uid, 20 ) ) {
			return $zle( 'Pýtaš sa priveľmi často, chvíľu počkaj.', 429 );
		}
		set_transient( 'mytn_prisz_' . $uid, $now, 60 );
		set_transient( 'mytn_pris_' . $h, array( 'od' => $uid, 'cas' => $now, 'stav' => 'caka' ), 120 );
		$wpdb->insert( $ts, array( 'od' => $uid, 'komu' => $h, 'typ' => 'prisadni', 'text' => '', 'ciel' => -1, 'cas' => $now ), array( '%d', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
		return array( 'ok' => true, 'ms' => MYTN_PRIS_MS );
	}
	if ( 'stanuvolni' === $a ) { // na jeho mieste začína jazda iného hráča: opustený vlak alebo vlak skúšobného účtu uvoľní koľaj, misia mu ostane
		$t   = mytn_testeri();
		$tes = in_array( $h, $t, true ) && ! in_array( (int) $uid, $t, true );
		if ( ! $tes && ( 'online' !== $r->rezim || ! empty( $d['rob'] ) || $now - (int) ( $d['sod'] ?? $now ) < MYTN_VOZNE_NECINNY * 1000 ) ) {
			return $zle( 'Vo vlaku je vodič.' );
		}
		if ( mytn_hav_casto( 'stanu', $uid, 12 ) ) {
			return $zle( 'Skús to neskôr.', 429 );
		}
		if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "DELETE FROM $th WHERE user_id = %d AND cas = %d", $h, (int) $r->cas ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Vlak sa práve pohol, skús to znova.' );
		}
		mytn_navrat_odchod( $h, $d, $now, $now ); // vlak čaká na návrat ako po zatvorení okna, potom ho vezme automatika
		$wpdb->insert( $ts, array( 'od' => $uid, 'komu' => $h, 'typ' => 'odtiahnute', 'text' => 'uvolnil', 'ciel' => -1, 'cas' => $now ), array( '%d', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
		mytn_server_ohlas( true );
		return array( 'ok' => true );
	}
	// stanprevezmi: prázdny vlak
	if ( 'online' !== $r->rezim || ! empty( $d['rob'] ) || $now - (int) ( $d['sod'] ?? $now ) < MYTN_VOZNE_NECINNY * 1000 ) {
		return $zle( 'Vo vlaku je vodič. Môžeš ho požiadať o prisadnutie.' );
	}
	if ( mytn_je_kupene( $d ) ) {
		return $zle( 'Vlak patrí hráčovi ' . mytn_meno( $h ) . ', má v ňom vozidlá zo svojho depa.', 423 );
	}
	if ( empty( $d['P'] ) || ! array_filter( mytn_stanice_siet(), function ( $s ) use ( $d ) {
		return mytn_vzd( $s[1] / 1e7, $s[2] / 1e7, $d['x'], $d['y'] ) <= 1.5;
	} ) ) {
		return $zle( 'Vlak nestojí v stanici.' );
	}
	if ( mytn_hav_casto( 'stanp', $uid, 12 ) ) {
		return $zle( 'Prevzal si priveľa vlakov, skús to neskôr.', 429 );
	}
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "DELETE FROM $th WHERE user_id = %d AND cas = %d", $h, (int) $r->cas ) ) ) { // phpcs:ignore WordPress.DB
		return $zle( 'Vlak sa práve pohol alebo ho prevzal niekto iný, skús to znova.' );
	}
	// misia sa ruší bez odmeny, nový vodič dostane len vlak: odmena sa nedá získať dvakrát
	$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $h, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	$wpdb->insert( $ts, array( 'od' => $uid, 'komu' => $h, 'typ' => 'odtiahnute', 'text' => 'prevzal', 'ciel' => -1, 'cas' => $now ), array( '%d', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
	mytn_server_ohlas( true );
	return array( 'ok' => true, 'd' => array_intersect_key( $d, array_flip( array( 'e', 's', 'd', 'f', 'x', 'y', 'P', 'c', 'cs', 'voz', 'nl', 'rus' ) ) ) );
}
