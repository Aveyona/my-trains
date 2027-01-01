<?php
/**
 * My Trains online: polohy hráčov, mapa SR, riadenie premávky (len prihlásení).
 * Hra volá jedinú adresu my-trains/v1/sync raz za 3 s. Hráč je „online“, kým sa ozval v posledných 20 s.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ZIVY = 20; // sekúnd od posledného ozvania
const MYTN_OKOLIE_KM = 30; // hra s novým serverom premávky dostane z webu len hráčov do tejto vzdialenosti

function mytn_online_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_hraci (
  user_id bigint(20) unsigned NOT NULL,
  rezim varchar(10) NOT NULL DEFAULT 'volne',
  data longtext NOT NULL,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (user_id),
  KEY cas (cas)
) $c;" );
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_spravy (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  od bigint(20) unsigned NOT NULL DEFAULT 0,
  komu bigint(20) unsigned NOT NULL DEFAULT 0,
  typ varchar(12) NOT NULL,
  text varchar(300) NOT NULL DEFAULT '',
  ciel int(11) NOT NULL DEFAULT -1,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  KEY komu (komu,id)
) $c;" );
}

/** Meno pre ostatných hráčov, nikdy nie e-mail. */
function mytn_meno( $uid ) {
	$u = get_userdata( $uid );
	$n = $u ? trim( (string) $u->display_name ) : '';
	if ( false !== strpos( $n, '@' ) ) {
		$n = strstr( $n, '@', true );
	}
	return '' !== $n ? mb_substr( $n, 0, 40 ) : 'Hráč ' . (int) $uid;
}

/** Čísla skúšobných účtov (includes/tester.php). V pretekoch, výhrach a rebríčkoch sa nerátajú. */
function mytn_testeri() {
	return array_values( array_filter( array_map( 'intval', (array) get_option( 'mytn_testeri', array() ) ) ) );
}

/** Podmienka do otázky, ktorá skúšobné účty vynechá; prázdna, keď žiadne nie sú. */
function mytn_bez_testerov( $stlpec = 'user_id' ) {
	$t = mytn_testeri();
	return $t ? ' AND ' . $stlpec . ' NOT IN (' . implode( ',', $t ) . ')' : '';
}

/** Údaje pre stránku hry, neprihlásenému null. */
function mytn_hrac_cfg() {
	if ( ! is_user_logged_in() ) {
		return null;
	}
	$f = MYTN_DIR . 'assets/mapa-sr.json';
	mytn_profil_zaloz( get_current_user_id() );
	return array(
		'id'       => get_current_user_id(),
		'meno'     => mytn_meno( get_current_user_id() ),
		'nonce'    => wp_create_nonce( 'wp_rest' ),
		'nonceUrl' => wp_make_link_relative( admin_url( 'admin-ajax.php?action=rest-nonce' ) ),
		'sync'     => wp_make_link_relative( rest_url( 'my-trains/v1/sync' ) ),
		'mena'     => wp_make_link_relative( rest_url( 'my-trains/v1/mena' ) ),
		'misia'    => wp_make_link_relative( rest_url( 'my-trains/v1/misia' ) ),
		'farby'    => (object) mytn_farby( get_current_user_id() ),
		'kartaUrl' => wp_make_link_relative( rest_url( 'my-trains/v1/karta' ) ),
		'domov'    => mytn_domov( get_current_user_id() ),
		'garazUrl' => wp_make_link_relative( rest_url( 'my-trains/v1/garaz' ) ),
		'garaz'    => mytn_garaz_stav( get_current_user_id() ),
		'profil'   => mytn_profil( get_current_user_id() ),
		'zamknute' => mytn_zamknute( get_current_user_id() ),
		'autazam'  => function_exists( 'mytn_autozam' ) ? mytn_autozam( get_current_user_id() ) : array(),
		'chodec'   => function_exists( 'mytn_chodec' ) ? mytn_chodec( get_current_user_id(), (int) round( microtime( true ) * 1000 ) ) : null,
		'pokuta'   => mytn_rv_nast()['ceur'], // jazda bez lístka, includes/cestujuci.php
		'zmena'    => mytn_zmena_stav( get_current_user_id() ),
		'zmenaPr'  => mytn_zmena_pr(),
		'grafikony' => mytn_grafikony_url(),
		'mapa'     => wp_make_link_relative( MYTN_URL . 'assets/mapa-sr.json' ) . '?ver=' . ( is_file( $f ) ? filemtime( $f ) : 0 ),
	);
}

/** Zoznam dvojíc [hrana, smer]. */
function mytn_dvojice( $in, $max ) {
	$o = array();
	foreach ( is_array( $in ) ? array_slice( $in, 0, $max ) : array() as $p ) {
		if ( is_array( $p ) && isset( $p[0], $p[1] ) && is_numeric( $p[0] ) ) {
			$o[] = array( max( 0, (int) $p[0] ), (int) $p[1] < 0 ? -1 : 1 );
		}
	}
	return $o;
}

/** Rušňovodič, ktorý vstal zo svojho stanovišťa: [ dĺžka, šírka, natočenie, 1 = vo vlaku ], vo vlaku aj [ vlak, diel, x, z, y, 0 stojí | 1 sedí | 2 leží ], alebo null. */
function mytn_pesi_clean( $p ) {
	if ( ! is_array( $p ) || ! isset( $p[0], $p[1] ) || ! is_numeric( $p[0] ) || ! is_numeric( $p[1] ) ) {
		return null;
	}
	$o = array( round( max( 16, min( 23, (float) $p[0] ) ), 6 ), round( max( 47, min( 50, (float) $p[1] ) ), 6 ), round( max( -7, min( 7, is_numeric( $p[2] ?? null ) ? (float) $p[2] : 0 ) ), 2 ), empty( $p[3] ) ? 0 : 1 );
	if ( $o[3] && is_string( $p[4] ?? null ) && preg_match( '/^[hgvp][0-9]{1,10}$/D', $p[4] ) && is_int( $p[5] ?? null ) && is_numeric( $p[6] ?? null ) && is_numeric( $p[7] ?? null ) && is_numeric( $p[8] ?? null ) ) {
		array_push( $o, $p[4], max( 0, min( 80, $p[5] ) ), round( max( -2, min( 2, (float) $p[6] ) ), 2 ), round( max( -20, min( 20, (float) $p[7] ) ), 2 ), round( max( 0, min( 6, (float) $p[8] ) ), 2 ), max( 0, min( 2, is_numeric( $p[9] ?? null ) ? (int) $p[9] : 0 ) ) );
	}
	return $o;
}

/** Zoznam presne $n čísel, alebo null. */
function mytn_praca_clean( $a, $n ) {
	if ( ! is_array( $a ) || count( $a ) !== $n || array_filter( array_values( $a ), static function ( $v ) {
		return ! is_int( $v ) && ! is_float( $v );
	} ) ) {
		return null;
	}
	return array_map( static function ( $v ) {
		return is_int( $v ) ? max( -1, min( 10000000, $v ) ) : round( max( -10, min( 1000000, $v ) ), 2 );
	}, array_values( $a ) );
}

/** Dvere, ktoré hráč otvoril alebo zatvoril: array( vlak, diel, dvere, 1 = otvoril, pred koľkými sekundami ), najviac 24. */
function mytn_dvere_clean( $a ) {
	$o = array();
	foreach ( is_array( $a ) ? array_slice( array_values( $a ), 0, 24 ) : array() as $q ) {
		if ( is_array( $q ) && 5 === count( $q ) && is_string( $q[0] ?? null ) && preg_match( '/^[hgvp][0-9]{1,10}$/D', $q[0] ) && is_int( $q[1] ?? null ) && is_int( $q[2] ?? null ) && is_numeric( $q[4] ?? null ) ) {
			$o[] = array( $q[0], max( 0, min( 80, $q[1] ) ), max( 0, min( 7, $q[2] ) ), empty( $q[3] ) ? 0 : 1, round( max( 0, min( 99999, (float) $q[4] ) ), 1 ) );
		}
	}
	return $o ? $o : null;
}

/** Plán voľnej jazdy: array( stanica, príchod v minútach od roku 1970, 1 = zastaví ), najviac 24, posledná je cieľ. */
function mytn_plan_clean( $a ) {
	$o = array();
	foreach ( is_array( $a ) ? array_slice( array_values( $a ), 0, 24 ) : array() as $q ) {
		if ( is_array( $q ) && is_int( $q[0] ?? null ) && is_int( $q[1] ?? null ) && $q[0] >= 0 && $q[0] <= 5000 && $q[1] > 0 && $q[1] < 1e9 ) {
			$o[] = array( $q[0], $q[1], empty( $q[2] ) ? 0 : 1 );
		}
	}
	return $o;
}

function mytn_poloha_clean( $d ) {
	if ( ! is_array( $d ) || ! isset( $d['e'], $d['s'], $d['x'], $d['y'] ) ) {
		return null;
	}
	$n = function ( $k, $lo, $hi, $r = 2 ) use ( $d ) {
		$v = isset( $d[ $k ] ) && is_numeric( $d[ $k ] ) ? (float) $d[ $k ] : 0;
		return round( max( $lo, min( $hi, $v ) ), $r );
	};
	$voz = array();
	foreach ( is_array( $d['voz'] ?? null ) ? array_slice( $d['voz'], 0, MYTN_MAX_VOZNOV ) : array() as $v ) {
		if ( is_string( $v ) && preg_match( '/^[A-Z0-9]{1,10}$/', $v ) ) {
			$voz[] = $v;
		}
	}
	$vz = array(); // vlastný vzhľad v misii: typ vozidla => kód kúpeného kusu, ktorého farby má
	foreach ( is_array( $d['vz'] ?? null ) ? array_slice( $d['vz'], 0, 12, true ) : array() as $k => $v ) {
		if ( preg_match( '/^[A-Za-z0-9]{1,12}$/D', (string) $k ) && is_string( $v ) && preg_match( '/^[A-Za-z0-9]{3,22}$/D', $v ) && mytn_garaz_cislo( $v ) ) {
			$vz[ $k ] = $v;
		}
	}
	return array(
		'vz'   => (object) $vz,
		'e'    => (int) $n( 'e', 0, 1e7, 0 ),
		's'    => $n( 's', 0, 1e6 ),
		'd'    => $n( 'd', -1, 1, 0 ) < 0 ? -1 : 1,
		'te'   => (int) $n( 'te', -1, 1e7, 0 ), // koniec vlaku: hrana a miesto na nej
		'ts'   => $n( 'ts', 0, 1e6, 1 ),
		'v'    => $n( 'v', -200, 200 ),
		'f'    => $n( 'f', -1, 1, 0 ) < 0 ? -1 : 1,
		'x'    => $n( 'x', 16, 23, 5 ),
		'y'    => $n( 'y', 47, 50, 5 ),
		'a'    => $n( 'a', -7, 7 ),
		'cs'   => $n( 'cs', -1, 1, 0 ) < 0 ? -1 : 1,
		'P'    => mytn_dvojice( $d['P'] ?? null, 60 ),
		'c'    => mytn_dvojice( $d['c'] ?? null, 40 ),
		'voz'  => $voz,
		'nl'   => is_string( $d['nl'] ?? null ) && preg_match( '/^[0-9]{1,60}$/', $d['nl'] ) ? $d['nl'] : '', // náklad: číslica 0 až 9 za každé vozidlo, prázdne = všetko naložené
		'nk'   => mytn_praca_clean( $d['nk'] ?? null, 2 ), // nakládka alebo vykládka: druh a hotové tisíciny
		'ns'   => mytn_praca_clean( $d['ns'] ?? null, 6 ), // zásobník na nakladacej koľaji
		'rus'  => is_string( $d['rus'] ?? null ) && preg_match( '/^[a-z0-9]{1,12}$/', $d['rus'] ) ? $d['rus'] : '350',
		'st'   => (int) $n( 'st', -1, 5000, 0 ),
		'stoji' => (int) $n( 'stoji', -1, 5000, 0 ),
		'ciel' => (int) $n( 'ciel', -1, 5000, 0 ),
		'pl'   => mytn_plan_clean( $d['pl'] ?? null ),
		'gvd'  => (int) $n( 'gvd', 0, 9999999, 0 ),
		'gi'   => (int) $n( 'gi', 0, 120, 0 ),
		'por'  => (int) $n( 'por', 0, 31, 0 ), // porušenia: 1 rýchlosť, 2 návestidlo Stoj, 4 odchod bez povolenia, 8 vynechaná zastávka, 16 nesprávna koľaj
		'rob'  => (int) $n( 'rob', 0, 1, 0 ), // hráč niečo robí, vlak sa nedá odtiahnuť
		'lim'  => (int) $n( 'lim', 0, 250, 0 ),
		'brz'  => (int) $n( 'brz', 0, 1, 0 ), // vlak brzdí
		'zav'  => (int) $n( 'zav', 0, 1, 0 ), // preteky: vlak má voľnú trať, iní s ním nemôžu naraziť
		'vs'   => (int) $n( 'vs', 0, 1, 0 ),
		'kot'  => is_array( $d['kot'] ?? null ) && 4 === count( $d['kot'] ) ? array_map( fn( $x ) => max( 0, min( 200, (int) $x ) ), array_values( $d['kot'] ) ) : 0, // agregát elektrárne pre druhého hráča: nádržka v stotinách, teplota motora, sud v stotinách, číslo misie
		'nav'  => (int) $n( 'nav', 0, 999, 0 ), // skládka v Žiline: metre vozňov od prístrešku + 100, 0 = nenavádza sa (src/zilina.js)
		'krp'  => (int) $n( 'krp', 0, 999999999, 0 ), // radar v misii Krúpy: poloha vlaku a dve búrky v jednom čísle (src/automobilka.js)
		'obm'  => (int) $n( 'obm', 0, 72401, 0 ), // obloha misie pre druhého hráča: hodina a počasie v jednom čísle (src/obloha-misie.js)
		'mes'  => (int) $n( 'mes', -999, 999, 0 ),
		'misia' => mytn_text_von( $d['misia'] ?? '', 40 ),
		'vlak' => mytn_text_von( $d['vlak'] ?? '', 24 ),
		'pes'  => mytn_pesi_clean( $d['pes'] ?? null ),
		'dv'   => mytn_dvere_clean( $d['dv'] ?? null ),
		'rad'  => is_array( $d['rad'] ?? null ) && is_numeric( $d['rad'][0] ?? null ) && $d['rad'][0] > 0 && $d['rad'][0] < 1e9 ? array( (int) $d['rad'][0], empty( $d['rad'][1] ) ? 0 : 1 ) : 0, // rádio v kabíne: číslo stanice a či hrá aj vo vozňoch
		'pk'   => (int) $n( 'pk', 0, 1009, 0 ), // stopy na rušni: pokrivený predok v % krát 10 a stupeň prachu
		'neh'  => mytn_nehoda_clean( $d['neh'] ?? null ),
		'vy'   => is_array( $d['vy'] ?? null ) && 6 === count( $d['vy'] ) ? array_map( fn( $x ) => is_numeric( $x ) ? max( 0, min( 9999999999, (int) $x ) ) : 0, array_values( $d['vy'] ) ) : 0, // dohoda s protiidúcim hráčom: s kým, poradie, kto ustúpi, dve koľaje, chce odísť
	);
}

/** Kde stojí hráč, ktorý hrá ako cestujúci a je vonku (v zozname vlakov nie je): array( dĺžka, šírka ) alebo null. */
function mytn_pesi_miesto( $uid, $now ) {
	$v = json_decode( (string) get_user_meta( $uid, 'mytn_vezie', true ), true );
	return is_array( $v ) && 'n' === ( $v['k'] ?? '' ) && ( $v['cas'] ?? 0 ) > $now - 40000 && is_array( $v['pes'] ?? null ) ? array( (float) $v['pes'][0], (float) $v['pes'][1] ) : null;
}

/** Sú títo dvaja hráči pri sebe? $data = poloha prvého s vlakom, cestujúci pešo ju nemá. */
function mytn_su_pri_sebe( $uid, $data, $komu, $now ) {
	$ja = $data ? array( $data['pes'][0] ?? $data['x'], $data['pes'][1] ?? $data['y'] ) : mytn_pesi_miesto( $uid, $now );
	$on = $ja ? mytn_pesi_miesto( $komu, $now ) : null;
	return $ja && ( mytn_vozne_pri( $komu, $ja[0], $ja[1], $now ) || ( $on && mytn_vzd( $on[0], $on[1], $ja[0], $ja[1] ) <= 1.5 ) );
}

/** Všetci výpravcovia v poradí, v akom prišli: array( array( id, cas ), … ). */
function mytn_vypravcovia() {
	$d = get_option( 'mytn_dispecer' );
	$d = is_array( $d ) ? ( isset( $d['id'] ) ? array( $d ) : $d ) : array(); // starší zápis mal len jedného
	return array_values( array_filter( $d, function ( $q ) {
		return is_array( $q ) && ! empty( $q['id'] ) && time() - (int) $q['cas'] <= MYTN_ZIVY;
	} ) );
}

/** Kto riadi premávku: array( id, meno ) alebo null. Výpravca vidí seba, ostatní toho, kto prišiel prvý. */
function mytn_dispecer( $uid = 0 ) {
	$v = array_column( mytn_vypravcovia(), 'id' );
	$id = in_array( (int) $uid, $v, true ) ? (int) $uid : (int) ( $v[0] ?? 0 );
	return $id ? array( 'id' => $id, 'meno' => mytn_meno( $id ) ) : null;
}

/** Pre mapu hráčov: kto riadi a ktorú stanicu má otvorenú (-1 = žiadnu, dohliada na celé Slovensko). */
function mytn_vypravcovia_mapa() {
	return array_map( function ( $q ) {
		return array( 'id' => (int) $q['id'], 'meno' => mytn_meno( (int) $q['id'] ), 'st' => (int) ( $q['st'] ?? -1 ) );
	}, mytn_vypravcovia() );
}

/** Zapíše alebo odhlási výpravcu; poradie ostatných sa nemení. $st = stanica, ktorú práve riadi, inak -1; $pl = názov stanice, ktorej plán má otvorený, aj keď ju riadi niekto iný. */
function mytn_vypravca_zapis( $uid, $je, $st = -1, $pl = '' ) {
	$v = mytn_vypravcovia();
	$k = array_search( (int) $uid, array_column( $v, 'id' ), true );
	if ( $je && false === $k ) {
		$v[] = array( 'id' => (int) $uid, 'cas' => time(), 'st' => (int) $st, 'pl' => (string) $pl );
	} elseif ( $je ) {
		$v[ $k ]['cas'] = time();
		$v[ $k ]['st']  = (int) $st;
		$v[ $k ]['pl']  = (string) $pl;
	} elseif ( false !== $k ) {
		array_splice( $v, $k, 1 );
	}
	$v ? update_option( 'mytn_dispecer', array_slice( $v, 0, 50 ), false ) : delete_option( 'mytn_dispecer' );
}

/**
 * Prednosť pri výhybkách stanice má hráč s najväčším podielom v nej. Vráti array( pl, id, meno, tu ) alebo null, keď tu podiel nikto nemá.
 * tu = práve riadi premávku a má otvorený plán tejto stanice. Vtedy mu ju výpravca, ktorý ju ovláda, po dokončení postavenej cesty odovzdá (src/riad-prednost.js).
 */
function mytn_vypravca_prednost( $pl ) {
	$id = '' !== $pl && function_exists( 'mytn_podiel_najvacsi' ) ? mytn_podiel_najvacsi( $pl ) : 0;
	if ( ! $id ) {
		return null;
	}
	$tu = false;
	foreach ( mytn_vypravcovia() as $q ) {
		$tu = $tu || ( (int) $q['id'] === $id && ( $q['pl'] ?? '' ) === $pl );
	}
	return array( 'pl' => $pl, 'id' => $id, 'meno' => mytn_meno( $id ), 'tu' => $tu );
}

/** Riadenie premávky je pre hráčov od tohto počtu XP, mení sa v administrácii (My Trains, Prehľad). */
const MYTN_RIADENIE_XP = 5000;

function mytn_riadenie_xp() {
	return max( 0, (int) get_option( 'mytn_riadenie_xp', MYTN_RIADENIE_XP ) );
}

/** Smie hráč začať riadiť premávku? Správca vždy. */
function mytn_riadenie_smie( $uid ) {
	global $wpdb;
	if ( user_can( (int) $uid, 'manage_options' ) ) {
		return true;
	}
	$os = mytn_vycvik_riadenie( $uid ); // osvedčenie z kurzu výpravcu: 1 = stačí namiesto XP, -1 = chýba, 0 = nerozhoduje
	if ( $os ) {
		return $os > 0;
	}
	return (int) $wpdb->get_var( $wpdb->prepare( "SELECT xp FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ) >= mytn_riadenie_xp(); // phpcs:ignore WordPress.DB
}

/** Prepínač práv: vlaky podľa grafikonu (zdržanie a koľaj) mení predvolene len správca. Nový názov nastavenia, lebo starý mytn_gvd_len_spravca sa mohol uložiť vypnutý spolu s hranicou XP. */
function mytn_gvd_len_spravca() {
	return (bool) get_option( 'mytn_gvd_spravca', 1 );
}

/** Smie hráč meniť vlaky podľa grafikonu? Stiahnuť ich smie vždy len správca. */
function mytn_smie_gvd( $uid ) {
	return ! mytn_gvd_len_spravca() || user_can( (int) $uid, 'manage_options' );
}

add_action( 'admin_post_mytn_riadenie', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_riadenie' );
	update_option( 'mytn_riadenie_xp', max( 0, min( 10000000, (int) ( $_POST['xp'] ?? MYTN_RIADENIE_XP ) ) ), true );
	update_option( 'mytn_gvd_spravca', empty( $_POST['len'] ) ? 0 : 1, true );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains&ulozene=1' ) );
	exit;
} );

function mytn_riadenie_form() {
	$xp = mytn_riadenie_xp();
	?>
	<div class="card" style="max-width:900px">
		<h2>Riadenie premávky</h2>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_riadenie">
			<?php wp_nonce_field( 'mytn_riadenie' ); ?>
			<p><label>Odomkne sa od <input type="number" name="xp" min="0" max="10000000" step="100" value="<?php echo esc_attr( $xp ); ?>" style="width:110px"> XP</label> <button class="button button-primary">Uložiť</button><br><span class="description">Teraz to je úroveň <?php echo esc_html( mytn_uroven( $xp ) ); ?>. Nula odomkne riadenie každému prihlásenému. Správca ho má vždy. Kto už riadi, dokončí to, aj keby mu XP kleslo.</span></p>
			<p><label><input type="checkbox" name="len" value="1" <?php checked( mytn_gvd_len_spravca() ); ?>> Vlaky podľa grafikonu smie zdržať a poslať po inej koľaji len správca</label><br><span class="description">Nezaškrtnuté: smie to každý výpravca. Stiahnuť vlak podľa grafikonu z trate smie vždy len správca. Vlaky mimo grafikonu púšťa a sťahuje každý výpravca.</span></p>
		</form>
	</div>
	<?php
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/sync', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => 'mytn_sync',
	) );
	register_rest_route( 'my-trains/v1', '/mena', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => 'mytn_mena',
	) );
} );

/**
 * Mená hráčov pre Mapu: živé polohy nesie server premávky, ktorý pozná len čísla hráčov.
 * Telo { ids: [čísla, najviac 200] }, odpoveď { mena: [ { id, meno, ur, rezim, vlak } ] }. Vráti len hráčov, ktorých teraz ukazuje aj /sync:
 * kto neposiela polohu (nočná misia, vypnuté ukazovanie) alebo má tajné auto, v odpovedi nie je.
 */
function mytn_mena( WP_REST_Request $q ) {
	global $wpdb;
	$in  = json_decode( $q->get_body(), true );
	$ids = array_slice( array_values( array_unique( array_filter( array_map( 'intval', is_array( $in['ids'] ?? null ) ? $in['ids'] : array() ), function ( $i ) {
		return $i > 0;
	} ) ) ), 0, 200 );
	if ( ! $ids ) {
		return new WP_REST_Response( array( 'mena' => array() ) );
	}
	$now = (int) round( microtime( true ) * 1000 );
	$kde = implode( ',', $ids ); // samé celé čísla
	$o   = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, rezim, data FROM {$wpdb->prefix}mytn_hraci WHERE user_id IN ($kde) AND cas > %d", $now - MYTN_ZIVY * 1000 ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d                       = json_decode( $r->data, true );
		$o[ (int) $r->user_id ] = array( 'rezim' => $r->rezim, 'vlak' => is_array( $d ) ? mytn_text_von( $d['vlak'] ?? '', 40 ) : '' );
	}
	update_meta_cache( 'user', $ids );
	foreach ( $ids as $i ) {
		$a = json_decode( (string) get_user_meta( $i, 'mytn_auto', true ), true );
		if ( is_array( $a ) && empty( $a['taj'] ) && (int) ( $a['cas'] ?? 0 ) > $now - MYTN_AUTO_MS * 2 ) { // hra s novým serverom premávky sa webu ozýva raz za 10 s
			$o[ $i ] = array( 'rezim' => (string) $a['t'], 'vlak' => (string) ( $a['n'] ?? '' ) );
		}
	}
	$ur  = $o ? mytn_profily( array_keys( $o ) ) : array();
	$von = array();
	foreach ( $o as $i => $h ) {
		$von[] = array( 'id' => $i, 'meno' => mytn_meno( $i ), 'ur' => $ur[ $i ] ?? 1 ) + $h;
	}
	return new WP_REST_Response( array( 'mena' => $von ) );
}

/** Ako dlho web počítal odpoveď: hra to odčíta a vedľa FPS ukáže čistý čas cesty na server a späť (ping). */
add_filter( 'rest_post_dispatch', function ( $r, $s, $q ) {
	if ( $r instanceof WP_REST_Response && '/my-trains/v1/sync' === $q->get_route() && ! empty( $_SERVER['REQUEST_TIME_FLOAT'] ) ) {
		$r->header( 'Server-Timing', 'php;dur=' . round( ( microtime( true ) - (float) $_SERVER['REQUEST_TIME_FLOAT'] ) * 1000, 1 ), false );
	}
	return $r;
}, 10, 3 );

function mytn_sync( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$th  = $wpdb->prefix . 'mytn_hraci';
	$ts  = $wpdb->prefix . 'mytn_spravy';
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$now = (int) round( microtime( true ) * 1000 );
	$rez = in_array( $in['rezim'] ?? '', array( 'volne', 'online', 'mapa', 'dispecer' ), true ) ? $in['rezim'] : 'mapa';
	$dis = mytn_dispecer( $uid );

	if ( ! empty( $in['koniec'] ) ) {
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT data FROM $th WHERE user_id = %d AND rezim = 'online' AND cas > %d", $uid, $now - 150000 ) ); // phpcs:ignore WordPress.DB
		if ( ! empty( $in['opustil'] ) ) { // hráč vlak opustil sám, nič naňho nečaká
			$wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $uid, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
		} elseif ( $r ) {
			mytn_navrat_odchod( $uid, (array) json_decode( $r->data, true ), $now, $now );
		}
		$wpdb->delete( $th, array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		if ( function_exists( 'mytn_vezie_zapis' ) ) {
			mytn_vezie_zapis( $uid, null, $now );
		}
		if ( function_exists( 'mytn_auto_zapis' ) ) {
			mytn_auto_zapis( $uid, null, $now );
		}
		if ( $dis && $dis['id'] === $uid ) {
			mytn_vypravca_zapis( $uid, false );
		}
		return array( 'ok' => true );
	}
	// úloha výpravcu: viacerí naraz, každý svoja stanica (stráži server premávky); so starším serverom len jeden, kto príde prvý
	if ( 'dispecer' === $rez && ( $dis && $dis['id'] === $uid || ( ( ! $dis || get_option( 'mytn_server_viac' ) ) && mytn_riadenie_smie( $uid ) ) ) ) { // kto už riadi, toho pokles XP nevyhodí
		$plan = is_string( $in['pl'] ?? null ) ? mb_substr( sanitize_text_field( $in['pl'] ), 0, 60 ) : '';
		mytn_vypravca_zapis( $uid, true, max( -1, min( 9999, is_numeric( $in['st'] ?? null ) ? (int) $in['st'] : -1 ) ), $plan );
		$dis = array( 'id' => $uid, 'meno' => mytn_meno( $uid ) );
	} elseif ( 'dispecer' !== $rez && $dis && $dis['id'] === $uid ) {
		mytn_vypravca_zapis( $uid, false );
		$dis = mytn_dispecer();
	}
	$ja_dis = $dis && $dis['id'] === $uid;

	$data = in_array( $rez, array( 'volne', 'online' ), true ) ? mytn_poloha_clean( $in['ja'] ?? null ) : null;
	$odt = $data && (int) ( $in['od'] ?? -1 ) >= 0 && $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $ts WHERE komu = %d AND typ = 'odtiahnute' AND id > %d AND cas > %d LIMIT 1", $uid, (int) $in['od'], $now - 60000 ) ); // phpcs:ignore WordPress.DB
	if ( $odt ) {
		$data = null; // vlak si práve odtiahol iný hráč
	}
	if ( $data ) {
		$pr          = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM $th WHERE user_id = %d AND cas > %d", $uid, $now - 40000 ) ), true ); // phpcs:ignore WordPress.DB
		$data['sod'] = $pr && abs( $data['v'] ) < 0.1 && $pr['e'] === $data['e'] && abs( $pr['s'] - $data['s'] ) < 1.5 && isset( $pr['sod'] ) ? $pr['sod'] : $now; // odkedy vlak stojí
		$data        = mytn_skrinka_pridaj( $pr, $data, $now );
		$wpdb->replace( $th, array( 'user_id' => $uid, 'rezim' => $rez, 'data' => wp_json_encode( $data, JSON_UNESCAPED_UNICODE ), 'cas' => $now ), array( '%d', '%s', '%s', '%d' ) ); // phpcs:ignore WordPress.DB
	} else {
		$wpdb->delete( $th, array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	}

	$vz = function_exists( 'mytn_vezie_zapis' ); // počas nahrávania novej verzie môže súbor ešte chýbať
	if ( $vz ) {
		mytn_vezie_zapis( $uid, $data ? null : ( $in['vez'] ?? null ), $now );
	}
	if ( isset( $in['kde'] ) && function_exists( 'mytn_chodec_zapis' ) ) {
		mytn_chodec_zapis( $uid, $in['kde'], $now );
	}
	$au = function_exists( 'mytn_auto_zapis' );
	if ( $au ) {
		mytn_auto_zapis( $uid, $in['auto'] ?? null, $now, ! empty( $in['auto']['taj'] ) );
	}
	if ( $data && 'online' === $rez ) {
		if ( ! $pr ) {
			mytn_push_zacal( $uid );
		}
		mytn_navrat_spat( $uid, $data, $now );
		mytn_trasa_pridaj( $uid, $data, $now );
		if ( $data['zav'] ) {
			mytn_pret_sleduj( $uid, $pr, $data, $now );
		}
	}
	mytn_navrat_spadnuti( $now );
	if ( $data && mytn_rozhodca_zrazky( $uid, $data, $rez, $now ) ) {
		mytn_server_ohlas( true );
	}

	$posl = empty( $in['poslat'] ) ? 0 : (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM $ts WHERE od = %d AND cas > %d AND typ NOT IN ('vys', 'vysm', 'vysp', 'vysu', 'vysd', 'vyst', 'vyso')", $uid, $now - 60000 ) ); // phpcs:ignore WordPress.DB
	foreach ( is_array( $in['poslat'] ?? null ) ? array_slice( $in['poslat'], 0, 5 ) : array() as $m ) {
		$typ = is_array( $m ) ? ( $m['typ'] ?? '' ) : '';
		if ( 'zasah' === $typ ) {
			if ( $ja_dis && ( (int) ( $m['gvd'] ?? 0 ) % 10000 >= MYTN_VLASTNE || mytn_smie_gvd( $uid ) ) ) {
				mytn_server_ohlas( true );
				mytn_zasah_uloz( (int) ( $m['gvd'] ?? 0 ), (int) ( $m['i'] ?? -1 ), (int) ( $m['d'] ?? 0 ), $now );
			}
			continue;
		}
		if ( 'stiahni' === $typ ) {
			if ( mytn_stiahni( (int) ( $m['gvd'] ?? 0 ), (int) ( $m['cas'] ?? 0 ), $now ) ) {
				mytn_server_ohlas( true );
			}
			continue;
		}
		if ( in_array( $typ, array( 'trasa', 'hlasenie', 'misia' ), true ) ) {
			if ( ! $ja_dis ) {
				continue; // trasy a hlásenia posiela len výpravca
			}
			$komu = (int) ( $m['komu'] ?? 0 );
			if ( 'hlasenie' === $typ ? '' !== mytn_vys_zakaz( $uid, $now ) : ! mytn_vys_trasa_smie( $uid, $komu, $now ) ) {
				continue; // vlak vedie iný výpravca, nejazdí, alebo má odosielateľ vypnutú vysielačku
			}
			$m['text'] = mytn_vys_text( $m['text'] ?? '' );
			$m['text'] = mytn_vys_odkaz( $m['text'] ) ? '' : $m['text'];
		} elseif ( in_array( $typ, array( 'nastup', 'nastupAno', 'nastupNie' ), true ) ) { // prosba o miesto v rušni, len medzi hráčmi, ktorí sú pri sebe
			$komu = (int) ( $m['komu'] ?? 0 );
			if ( $komu === $uid || ! mytn_su_pri_sebe( $uid, $data, $komu, $now ) ) {
				continue;
			}
			if ( 'nastup' === $typ && function_exists( 'mytn_misia_plna' ) && mytn_misia_plna( $komu, $uid, $now ) ) { // misiu už hrajú dvaja, vodiča to neruší
				mytn_spol_sprava( $komu, $uid, 'nastupNie', '', -1, $now );
				continue;
			}
			$m['text'] = '';
		} elseif ( 'odpoved' === $typ && $dis && ! $ja_dis ) {
			$komu = (int) $wpdb->get_var( $wpdb->prepare( "SELECT od FROM $ts WHERE komu = %d AND typ IN ('trasa', 'misia', 'hlasenie', 'vysp', 'vysu', 'vysd', 'vyst') ORDER BY id DESC LIMIT 1", $uid ) ); // phpcs:ignore WordPress.DB
			if ( ! in_array( $komu, array_map( 'intval', array_column( mytn_vypravcovia(), 'id' ) ), true ) ) {
				$komu = $dis['id']; // odpovedá sa tomu výpravcovi, ktorý volal naposledy
			}
		} else {
			continue;
		}
		$text = mb_substr( sanitize_text_field( is_string( $m['text'] ?? null ) ? $m['text'] : '' ), 0, 200 );
		if ( ++$posl > 30 || ( $komu > 0 && ! $wpdb->get_var( $wpdb->prepare( "SELECT user_id FROM $th WHERE user_id = %d AND cas > %d", $komu, $now - 60000 ) ) && ( ! $dis || $dis['id'] !== $komu ) && ! ( 0 === strpos( $typ, 'nastup' ) && mytn_pesi_miesto( $komu, $now ) ) ) ) { // phpcs:ignore WordPress.DB
			continue; // najviac 30 správ za minútu a len hráčom, ktorí sú v hre
		}
		if ( $komu > 0 && ( '' !== $text || in_array( $typ, array( 'trasa', 'misia', 'nastup', 'nastupAno', 'nastupNie' ), true ) ) ) {
			$wpdb->insert( $ts, array( 'od' => $uid, 'komu' => $komu, 'typ' => $typ, 'text' => $text, 'ciel' => max( -1, min( 5000, (int) ( $m['ciel'] ?? -1 ) ) ), 'cas' => $now ), array( '%d', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
		}
	}

	mytn_meskania_dna( $now );
	$od  = (int) ( $in['od'] ?? -1 );
	$spr = array();
	if ( $od >= 0 ) {
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, od, typ, text, ciel FROM $ts WHERE komu = %d AND id > %d ORDER BY id LIMIT 20", $uid, $od ) ) as $r ) { // phpcs:ignore WordPress.DB
			$spr[] = array( 'id' => (int) $r->id, 'od' => (int) $r->od, 'meno' => mytn_meno( (int) $r->od ), 'typ' => $r->typ, 'text' => $r->text, 'ciel' => (int) $r->ciel );
			$od    = (int) $r->id;
		}
	} else {
		$od = (int) $wpdb->get_var( "SELECT COALESCE(MAX(id),0) FROM $ts" ); // phpcs:ignore WordPress.DB
	}
	$spr = array_merge( $spr, mytn_odt_oznamy( $uid ) );

	$hr = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, rezim, data, cas FROM $th WHERE cas > %d ORDER BY cas DESC LIMIT 1000", $now - MYTN_ZIVY * 1000 ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( $r->data, true );
		if ( $d ) {
			$d['nec'] = (int) round( ( $now - (int) ( $d['sod'] ?? $now ) ) / 1000 );
			unset( $d['sod'], $d['cb'], $d['sk'] );
			$hr[] = array( 'id' => (int) $r->user_id, 'meno' => mytn_meno( (int) $r->user_id ), 'rezim' => $r->rezim, 'vek' => round( ( $now - (int) $r->cas ) / 1000, 2 ), 'd' => $d );
		}
	}
	// Hra s novým serverom premávky (okolie: 1) dostane len hráčov do 30 km a tých, čo sa jej týkajú; vzdialených nesie server premávky a mená adresa /mena.
	$tu = ! empty( $in['okolie'] ) ? ( $data ? $data : ( is_array( $in['auto'] ?? null ) ? $in['auto'] : null ) ) : null;
	if ( $tu && is_numeric( $tu['x'] ?? null ) && is_numeric( $tu['y'] ?? null ) && count( $hr ) > 1 ) {
		$moji = array_column( $spr, 'od' );
		$dvo  = mytn_spol( $uid, $now );
		if ( $dvo ) {
			$moji[] = (int) $dvo['s'];
		}
		if ( $dis ) {
			$moji[] = (int) $dis['id'];
		}
		$hr = array_values( array_filter( $hr, function ( $h ) use ( $tu, $moji, $uid ) {
			return $h['id'] === $uid || in_array( $h['id'], $moji, true ) || ! isset( $h['d']['x'], $h['d']['y'] ) || mytn_vzd( (float) $tu['x'], (float) $tu['y'], (float) $h['d']['x'], (float) $h['d']['y'] ) < MYTN_OKOLIE_KM;
		} ) );
	}
	$ur = mytn_profily( array_merge( array_column( $hr, 'id' ), $dis ? array( $dis['id'] ) : array() ) );
	if ( $hr ) {
		update_meta_cache( 'user', array_column( $hr, 'id' ) );
	}
	$tes = mytn_testeri();
	$tes = in_array( $uid, $tes, true ) ? array() : $tes;
	foreach ( $hr as $k => $h ) {
		if ( in_array( $h['id'], $tes, true ) ) {
			$hr[ $k ]['tes'] = 1; // skúšobný účet nesmie hráčovi držať stanicu
		}
		$hr[ $k ]['ur'] = $ur[ $h['id'] ] ?? 1;
		$dvo = mytn_spol( $h['id'], $now );
		if ( $dvo ) {
			$hr[ $k ]['dvo'] = $dvo['s']; // s kým práve hrá, tretí sa k nim už nepridá
		}
		$ka = function_exists( 'mytn_kanon_von' ) ? mytn_kanon_von( $h['id'], $now ) : null;
		if ( $ka ) {
			$hr[ $k ]['ka'] = $ka; // výstrel z kanóna
		}
		$gr = (int) get_user_meta( $h['id'], 'mytn_garaz_rev', true );
		if ( $gr ) {
			$hr[ $k ]['gr'] = $gr; // po zmene si hra načíta vzhľad jeho vozidiel znova
		}
	}
	if ( $dis ) {
		$dis['ur'] = $ur[ $dis['id'] ] ?? 1;
	}
	if ( 0 === wp_rand( 0, 199 ) ) { // občasné upratanie
		$wpdb->query( $wpdb->prepare( "DELETE FROM $ts WHERE cas < %d", $now - 7200000 ) ); // phpcs:ignore WordPress.DB
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->prefix}mytn_zasahy WHERE cas < %d", $now - 172800000 ) ); // phpcs:ignore WordPress.DB
		$wpdb->query( $wpdb->prepare( "DELETE FROM $th WHERE cas < %d", $now - 86400000 ) ); // phpcs:ignore WordPress.DB
	}
	mytn_server_ohlas();
	$r = new WP_REST_Response( ( function_exists( 'mytn_bez_vlaku' ) ? array( 'bv' => mytn_bez_vlaku( $uid, $now ) ) : array() ) + array( 'spol' => mytn_spol_stav( $uid, $now ), 'vez' => $vz ? mytn_vezie_zoznam( $uid, $now ) : array(), 'spv' => function_exists( 'mytn_vezie_sprievodcovia' ) ? mytn_vezie_sprievodcovia( $now ) : array(), 'auta' => $au ? mytn_auta_zoznam( $uid, $now ) : array(), 'od' => $od, 'hraci' => $hr, 'spravy' => $spr, 'havarie' => mytn_havarie_teraz( $now ), 'nic' => function_exists( 'mytn_nic_stav' ) ? mytn_nic_stav( $uid, array_column( $hr, 'id' ), $now ) : null, 'kam' => function_exists( 'mytn_kamene_prec' ) ? (int) get_option( 'mytn_kamene', 0 ) : 0, 'av' => function_exists( 'mytn_av_teraz' ) ? mytn_av_teraz( $now ) : array(), 'vozne' => mytn_vozne_teraz( $now, $data['pes'][0] ?? $data['x'] ?? ( is_numeric( $in['auto']['x'] ?? null ) ? (float) $in['auto']['x'] : null ), $data['pes'][1] ?? $data['y'] ?? ( is_numeric( $in['auto']['y'] ?? null ) ? (float) $in['auto']['y'] : 0 ) ), 'odt' => mytn_nejazdia( $now ), 'gvdzam' => mytn_smie_gvd( $uid ) ? 0 : 1, 'stan' => array_keys( mytn_stanicne_vzate( $now ) ), 'dispecer' => $dis, 'vyp' => mytn_vypravcovia_mapa(), 'prv' => $ja_dis && ! empty( $plan ) ? mytn_vypravca_prednost( $plan ) : null, 'zasahy' => (int) ( $in['zv'] ?? -1 ) >= 0 ? mytn_zasahy_od( (int) $in['zv'], $now ) : array() ) + ( empty( $in['zt'] ) ? array() : array( 'zt' => mytn_server_listok( $uid ) ) ) );
	$r->header( 'Cache-Control', 'no-store' );
	$ak = is_array( $in['ak'] ?? null ) ? $in['ak'] : array(); // pravidelná otázka misie pre dvoch (src/spolu-otazka.js) ide v tej istej požiadavke
	if ( in_array( $ak['akcia'] ?? '', array( 'bmstav', 'pdstav', 'kvstav' ), true ) ) {
		$o        = mytn_misia_akcia( $uid, $ak );
		$d        = $r->get_data();
		$d['ako'] = is_wp_error( $o ) ? array( 'zle' => $o->get_error_message(), 'status' => (int) ( ( (array) $o->get_error_data() )['status'] ?? 400 ) ) : array( 'j' => $o instanceof WP_REST_Response ? $o->get_data() : $o );
		$r->set_data( $d );
	}
	return $r;
}
