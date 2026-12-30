<?php
/**
 * My Trains: správy vysielačkou medzi vlakmi. Hráč píše všetkým vlakom do 15 km alebo jednému vlaku.
 * Doručuje sa cez tabuľku mytn_spravy (typ vys = všetkým, vysm = len tebe), ktorú hra aj tak číta. Text sa čistí a obmedzuje tu, nie v hre.
 * Kto riadi premávku, posiela vlakom aj príkazy (vysp, rušňovodič ich potvrdí správou vyso), upozornenia (vysu) a vlastné správy (vysd) a trasu cez zvolené stanice (vyst, text = čísla staníc).
 * Záznam správ je len na riešenie nahlásení: zmaže sa po 24 hodinách, nahlásené správy po 30 dňoch.
 * User meta: mytn_stlmeni = ",5,7," koho nepočuje, mytn_vys_vyp = 1 správy hráčov vypnuté, mytn_vys_zakaz = dokedy nesmie vysielať (ms).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VYS_DOSAH  = 15000; // m
const MYTN_VYS_ZNAKOV = 160;
const MYTN_VYS_HRACOV = 30;
/** najviac správ: za 2 sekundy, za minútu, za hodinu */
const MYTN_VYS_LIMIT = array( 2000 => 1, 60000 => 6, 3600000 => 60 );
/** Hotové správy; rovnaký zoznam s rovnakými kľúčmi je v src/radio-chat.js. */
const MYTN_VYS_RYCHLE = array(
	'pozdrav'  => 'Zdravím na trati, šťastnú cestu.',
	'zver'     => 'Pozor, zver pri trati. Choďte opatrne a trúbte.',
	'prekazka' => 'Pozor, prekážka na trati. Buďte pripravení zastaviť.',
	'zatebou'  => 'Idem za tebou.',
	'stojim'   => 'Stojím na trati, za mnou opatrne.',
	'pomoc'    => 'Mám poruchu, potrebujem pomoc.',
	'dakujem'  => 'Ďakujem, rozumiem.',
);

/** najviac správ toho, kto riadi premávku */
const MYTN_VYS_LIMIT_DIS = array( 1000 => 1, 60000 => 20, 3600000 => 400 );
/** Príkazy a upozornenia výpravcu; rovnaké zoznamy s rovnakými kľúčmi sú v src/radio-pult.js. Znenie viet je odhad. */
const MYTN_VYS_PRIKAZY = array(
	'odchod'  => 'Odchod povolený, šťastnú cestu.',
	'chod'    => 'Cesta je voľná, pokračujte v jazde.',
	'stoj'    => 'Zastavte pred najbližším návestidlom a čakajte na povolenie.',
	'stanica' => 'V najbližšej stanici zastavte a čakajte na ďalší príkaz.',
	'r40'     => 'Znížte rýchlosť na 40 km/h.',
	'r80'     => 'Znížte rýchlosť na 80 km/h.',
	'rkon'    => 'Obmedzenie rýchlosti skončilo, pokračujte traťovou rýchlosťou.',
	'uvolni'  => 'Uvoľnite koľaj, za vami ide ďalší vlak.',
	'ohlas'   => 'Ohláste, kde ste a v akom stave je vlak.',
);
const MYTN_VYS_UPOZ    = array(
	'zver'     => 'Pozor, zver pri trati. Choďte opatrne a trúbte.',
	'prekazka' => 'Pozor, prekážka na trati. Buďte pripravení zastaviť.',
	'osoby'    => 'Pozor, osoby v blízkosti trate. Choďte opatrne a trúbte.',
	'nehoda'   => 'Pozor, na trati je nehoda. Buďte pripravení zastaviť.',
	'praca'    => 'Pozor, na trati sa pracuje. Znížte rýchlosť a trúbte.',
	'pocasie'  => 'Pozor, zhoršené počasie. Prispôsobte rýchlosť viditeľnosti.',
	'zdrz'     => 'Počítajte so zdržaním v najbližšej stanici.',
);

function mytn_vysielacka_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_vys (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  od bigint(20) unsigned NOT NULL DEFAULT 0,
  komu longtext NOT NULL,
  text varchar(300) NOT NULL DEFAULT '',
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  KEY od (od,cas)
) $c;" );
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_vys_hlas (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  sprava bigint(20) unsigned NOT NULL DEFAULT 0,
  kto bigint(20) unsigned NOT NULL DEFAULT 0,
  autor bigint(20) unsigned NOT NULL DEFAULT 0,
  text longtext NOT NULL,
  stav varchar(12) NOT NULL DEFAULT 'nove',
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (id),
  KEY sprava (sprava)
) $c;" );
}

function mytn_vys_teraz() {
	return (int) round( microtime( true ) * 1000 );
}

/** Zoznam čísel hráčov z user meta v tvare ",5,7,". */
function mytn_vys_stlmeni( $uid ) {
	return array_values( array_filter( array_map( 'intval', explode( ',', (string) get_user_meta( $uid, 'mytn_stlmeni', true ) ) ) ) );
}

/** Čistý text na jeden riadok: bez značiek, riadiacich a neviditeľných znakov. */
function mytn_vys_text( $t ) {
	$t = is_string( $t ) ? wp_strip_all_tags( mb_substr( $t, 0, 2000 ) ) : '';
	$t = (string) preg_replace( '/[\p{Cc}\p{Cf}\p{Co}\p{Cn}\p{Zl}\p{Zp}]+/u', ' ', $t );
	$t = (string) preg_replace( '/(\p{M}{2})\p{M}+/u', '$1', $t ); // nakopené diakritické znamienka
	$t = (string) preg_replace( '/(.)\1{5,}/u', '$1$1$1', $t );
	return trim( mb_substr( trim( (string) preg_replace( '/\s+/u', ' ', $t ) ), 0, MYTN_VYS_ZNAKOV ) );
}

/** Odkazy, e-maily a telefónne čísla vysielačkou neidú. */
function mytn_vys_odkaz( $t ) {
	return (bool) preg_match( '~https?:|www\.|\S@\S+\.\S|\b[a-z0-9-]{2,}\.(sk|cz|com|net|org|eu|info|io|gg|ru|me|tv|xyz|link)\b|(?:\+|00)\d[\d ]{8,}|\b0\d{3}[ /]?\d{3}[ ]?\d{3}\b~iu', $t );
}

/** Prečo hráč nesmie vysielať, alebo ''. Platí aj pre hlas. */
function mytn_vys_zakaz( $uid, $now ) {
	$b = function_exists( 'mytn_rv_zakaz' ) ? mytn_rv_zakaz( $uid, $now ) : null;
	if ( $b ) {
		return 'Máš zákaz jazdy online, vysielačka ti teraz nejde.';
	}
	$do = (int) get_user_meta( $uid, 'mytn_vys_zakaz', true );
	return $do > $now ? 'Správca ti vysielačku vypol do ' . wp_date( 'j. n. Y G:i', (int) ( $do / 1000 ) ) . '.' : '';
}

/** Podpísaný lístok pre server premávky: 5 minút smie hovoriť a počúvať. Zákaz tak platí najneskôr do 5 minút. */
function mytn_vys_hlas_listok( $uid, $now ) {
	$z = mytn_vys_zakaz( $uid, $now );
	$c = mytn_server();
	if ( $z || ! $c ) {
		return array( 'listok' => '', 'dovod' => $z ? $z : 'Hlas teraz nefunguje, server premávky nie je zapnutý.' );
	}
	$t = (int) $uid . '.' . ( (int) ( $now / 1000 ) + 300 );
	return array( 'listok' => $t . '.' . hash_hmac( 'sha256', 'hlas.' . $t, $c['kluc'] ) );
}

function mytn_vys_vzdial( $a, $b ) {
	$kx = 111320 * cos( deg2rad( (float) $a['y'] ) );
	return hypot( ( $a['x'] - $b['x'] ) * $kx, ( $a['y'] - $b['y'] ) * 110540 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/vysielacka', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => 'mytn_vys_rest',
	) );
} );

function mytn_vys_rest( WP_REST_Request $q ) {
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$uid = get_current_user_id();
	$now = mytn_vys_teraz();
	switch ( $in['akcia'] ?? '' ) {
		case 'posli':
			return mytn_vys_posli( $uid, $in, $now );
		case 'dis':
			return mytn_vys_dis( $uid, $in, $now );
		case 'potvrd':
			return mytn_vys_potvrd( $uid, (int) ( $in['id'] ?? 0 ), ! empty( $in['ano'] ), $now );
		case 'stlm':
			return mytn_vys_stlm( $uid, (int) ( $in['kto'] ?? 0 ), ! empty( $in['on'] ) );
		case 'vypni':
			update_user_meta( $uid, 'mytn_vys_vyp', empty( $in['on'] ) ? 0 : 1 );
			return mytn_vys_stav( $uid, $now );
		case 'nahlas':
			return mytn_vys_nahlas( $uid, (int) ( $in['id'] ?? 0 ), $now );
		case 'hlas':
			return mytn_vys_hlas_listok( $uid, $now );
		case 'stav':
			return mytn_vys_stav( $uid, $now );
	}
	return new WP_Error( 'mytn_vys', 'Neznámy príkaz.', array( 'status' => 400 ) );
}

function mytn_vys_stav( $uid, $now ) {
	return array(
		'stlmeni' => array_map( function ( $u ) {
			return array( 'id' => $u, 'meno' => mytn_meno( $u ) );
		}, mytn_vys_stlmeni( $uid ) ),
		'vyp'     => (int) get_user_meta( $uid, 'mytn_vys_vyp', true ),
		'zakaz'   => mytn_vys_zakaz( $uid, $now ),
	);
}

/** $in = { text alebo rychla, komu = 0 všetkým v okolí alebo číslo hráča } */
function mytn_vys_posli( $uid, $in, $now ) {
	global $wpdb;
	$zle = function ( $t, $s = 400 ) {
		return new WP_Error( 'mytn_vys', $t, array( 'status' => $s ) );
	};
	$z = mytn_vys_zakaz( $uid, $now );
	if ( $z ) {
		return $zle( $z, 403 );
	}
	$r    = is_string( $in['rychla'] ?? null ) ? $in['rychla'] : '';
	$text = '' !== $r ? ( MYTN_VYS_RYCHLE[ $r ] ?? '' ) : mytn_vys_text( $in['text'] ?? '' );
	if ( '' === $text ) {
		return $zle( 'Napíš správu.' );
	}
	if ( '' === $r && mytn_vys_odkaz( $text ) ) {
		return $zle( 'Odkazy, e-maily a telefónne čísla sa vysielačkou neposielajú.' );
	}
	$tv = $wpdb->prefix . 'mytn_vys';
	foreach ( MYTN_VYS_LIMIT as $ms => $n ) {
		if ( (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM $tv WHERE od = %d AND cas > %d", $uid, $now - $ms ) ) >= $n ) { // phpcs:ignore WordPress.DB
			return $zle( 'Vysielaš príliš často, chvíľu počkaj.', 429 );
		}
	}
	$th = $wpdb->prefix . 'mytn_hraci';
	$ja = null;
	$V  = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, data FROM $th WHERE cas > %d ORDER BY cas DESC LIMIT 200", $now - 40000 ) ) as $h ) { // phpcs:ignore WordPress.DB
		$d = json_decode( $h->data, true );
		if ( ! isset( $d['x'], $d['y'] ) ) {
			continue;
		}
		if ( (int) $h->user_id === $uid ) {
			$ja = $d;
		} else {
			$V[ (int) $h->user_id ] = $d;
		}
	}
	if ( ! $ja ) {
		return $zle( 'Vysielačka funguje, len keď jazdíš.', 409 );
	}
	$komu = (int) ( $in['komu'] ?? 0 );
	$K    = array();
	foreach ( mytn_vypravcovia() as $q ) { // výpravca počuje vlaky, na ktoré dohliada, a každého, kto volá priamo jeho
		$id = (int) $q['id'];
		if ( $id !== $uid && ( $komu ? $komu === $id : mytn_vys_pri( $ja, (int) ( $q['st'] ?? -1 ) ) ) && ! get_user_meta( $id, 'mytn_vys_vyp', true ) && ! in_array( $uid, mytn_vys_stlmeni( $id ), true ) ) {
			$K[ $id ] = 0;
		}
		unset( $V[ $id ] );
	}
	foreach ( $V as $id => $d ) {
		$m = mytn_vys_vzdial( $ja, $d );
		if ( ( $komu && $komu !== $id ) || $m > MYTN_VYS_DOSAH || get_user_meta( $id, 'mytn_vys_vyp', true ) || in_array( $uid, mytn_vys_stlmeni( $id ), true ) ) {
			continue;
		}
		$K[ $id ] = $m;
	}
	asort( $K );
	$K = array_slice( array_keys( $K ), 0, MYTN_VYS_HRACOV );
	if ( $komu && ! $K ) {
		return $zle( 'Tento vlak ťa teraz nepočuje.', 409 ); // rovnaká odpoveď, aj keď ťa stlmil
	}
	$wpdb->insert( $tv, array( 'od' => $uid, 'komu' => ',' . implode( ',', $K ) . ',', 'text' => $text, 'cas' => $now ), array( '%d', '%s', '%s', '%d' ) ); // phpcs:ignore WordPress.DB
	$id = (int) $wpdb->insert_id;
	foreach ( $K as $k ) {
		$wpdb->insert( $wpdb->prefix . 'mytn_spravy', array( 'od' => $uid, 'komu' => $k, 'typ' => $komu ? 'vysm' : 'vys', 'text' => $text, 'ciel' => $id, 'cas' => $now ), array( '%d', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
	}
	mytn_vys_uprac( $now );
	return array( 'ok' => 1, 'text' => $text, 'pocet' => count( $K ) );
}

/** Stojí vlak v stanici $st alebo k nej ide? -1 = celé Slovensko. */
function mytn_vys_pri( $d, $st ) {
	return $st < 0 || (int) ( $d['stoji'] ?? -1 ) === $st || (int) ( $d['st'] ?? -1 ) === $st;
}

/** Vlak práve vedie iný výpravca (stojí v jeho stanici alebo ide k nej): vráti jeho meno, inak ''. Vlastná stanica má prednosť. */
function mytn_vys_cudzi( $uid, $d ) {
	$iny = '';
	foreach ( mytn_vypravcovia() as $q ) {
		$st = (int) ( $q['st'] ?? -1 );
		if ( $st < 0 || ! mytn_vys_pri( $d, $st ) ) {
			continue;
		}
		if ( (int) $q['id'] === (int) $uid ) {
			return '';
		}
		$iny = $iny ? $iny : mytn_meno( (int) $q['id'] );
	}
	return $iny;
}

/** Poloha hráča, ktorý práve jazdí, alebo null. */
function mytn_vys_vlak( $id, $now ) {
	global $wpdb;
	$d = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $id, $now - 40000 ) ), true ); // phpcs:ignore WordPress.DB
	return is_array( $d ) ? $d : null;
}

/** Smie výpravca dať tomuto hráčovi trasu alebo misiu? Text k nej sa čistí rovnako ako správy. */
function mytn_vys_trasa_smie( $uid, $komu, $now ) {
	$d = mytn_vys_vlak( $komu, $now );
	return $d && ! mytn_vys_zakaz( $uid, $now ) && '' === mytn_vys_cudzi( $uid, $d );
}

/** $in = { druh: prikaz, upoz, text alebo trasa, kluc, text alebo P = čísla staníc v poradí, komu = číslo hráča alebo 0, st = 1: len vlaky pri mojej stanici } */
function mytn_vys_dis( $uid, $in, $now ) {
	global $wpdb;
	$zle = function ( $t, $s = 400 ) {
		return new WP_Error( 'mytn_vys', $t, array( 'status' => $s ) );
	};
	$ja = null;
	foreach ( mytn_vypravcovia() as $q ) {
		if ( (int) $q['id'] === (int) $uid ) {
			$ja = $q;
		}
	}
	if ( ! $ja ) {
		return $zle( 'Toto môže posielať len ten, kto práve riadi premávku.', 403 );
	}
	$z = mytn_vys_zakaz( $uid, $now );
	if ( $z ) {
		return $zle( $z, 403 );
	}
	$druh = is_string( $in['druh'] ?? null ) ? $in['druh'] : '';
	$kluc = is_string( $in['kluc'] ?? null ) ? $in['kluc'] : '';
	$komu = (int) ( $in['komu'] ?? 0 );
	$typ  = array( 'prikaz' => 'vysp', 'upoz' => 'vysu', 'text' => 'vysd', 'trasa' => 'vyst' )[ $druh ] ?? '';
	$P    = 'vyst' === $typ && is_array( $in['P'] ?? null ) ? array_values( array_filter( array_slice( $in['P'], 0, 12 ), function ( $s ) {
		return is_int( $s ) && $s >= 0 && $s <= 5000;
	} ) ) : array();
	$text = 'vysp' === $typ ? ( MYTN_VYS_PRIKAZY[ $kluc ] ?? '' ) : ( 'vysu' === $typ ? ( MYTN_VYS_UPOZ[ $kluc ] ?? '' ) : ( $typ ? mytn_vys_text( $in['text'] ?? '' ) : '' ) );
	if ( 'vyst' === $typ ) {
		$text = implode( ',', $P );
	}
	if ( '' === $text ) {
		return $zle( 'vyst' === $typ ? 'Vyber cieľovú stanicu.' : 'Napíš správu.' );
	}
	if ( 'vysd' === $typ && mytn_vys_odkaz( $text ) ) {
		return $zle( 'Odkazy, e-maily a telefónne čísla sa vysielačkou neposielajú.' );
	}
	if ( in_array( $typ, array( 'vysp', 'vyst' ), true ) && ! $komu ) {
		return $zle( 'Príkaz sa dáva vždy len jednému vlaku.' );
	}
	$tv = $wpdb->prefix . 'mytn_vys';
	foreach ( MYTN_VYS_LIMIT_DIS as $ms => $n ) {
		if ( (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM $tv WHERE od = %d AND cas > %d", $uid, $now - $ms ) ) >= $n ) { // phpcs:ignore WordPress.DB
			return $zle( 'Vysielaš príliš často, chvíľu počkaj.', 429 );
		}
	}
	$K  = array();
	$st = empty( $in['st'] ) ? -1 : (int) ( $ja['st'] ?? -1 );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, data FROM {$wpdb->prefix}mytn_hraci WHERE cas > %d ORDER BY cas DESC LIMIT 200", $now - 40000 ) ) as $h ) { // phpcs:ignore WordPress.DB
		$id = (int) $h->user_id;
		$d  = json_decode( $h->data, true );
		if ( $id === (int) $uid || ! is_array( $d ) || ( $komu ? $komu !== $id : ! mytn_vys_pri( $d, $st ) ) ) {
			continue;
		}
		if ( 'vysp' === $typ || 'vyst' === $typ ) {
			$iny = mytn_vys_cudzi( $uid, $d );
			if ( $iny ) {
				return $zle( 'Tento vlak teraz vedie výpravca ' . $iny . '. Napísať mu môžeš, príkaz nie.', 409 );
			}
		}
		if ( 'vysd' === $typ && ( get_user_meta( $id, 'mytn_vys_vyp', true ) || in_array( (int) $uid, mytn_vys_stlmeni( $id ), true ) ) ) {
			continue; // hotové príkazy a upozornenia patria k jazde, vypnúť sa dajú len vlastné správy
		}
		$K[] = $id;
	}
	if ( $komu && ! $K ) {
		return $zle( 'Tento vlak ťa teraz nepočuje.', 409 );
	}
	$wpdb->insert( $tv, array( 'od' => $uid, 'komu' => ',' . implode( ',', $K ) . ',', 'text' => 'vyst' === $typ ? 'Trasa cez stanice ' . $text : $text, 'cas' => $now ), array( '%d', '%s', '%s', '%d' ) ); // phpcs:ignore WordPress.DB
	$id = (int) $wpdb->insert_id;
	foreach ( $K as $k ) {
		$wpdb->insert( $wpdb->prefix . 'mytn_spravy', array( 'od' => $uid, 'komu' => $k, 'typ' => $typ, 'text' => $text, 'ciel' => $id, 'cas' => $now ), array( '%d', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
	}
	mytn_vys_uprac( $now );
	return array( 'ok' => 1, 'id' => $id, 'text' => $text, 'pocet' => count( $K ) );
}

/** Rušňovodič potvrdí príkaz raz, výpravca to uvidí pri príkaze. */
function mytn_vys_potvrd( $uid, $id, $ano, $now ) {
	global $wpdb;
	$ts = $wpdb->prefix . 'mytn_spravy';
	$od = (int) $wpdb->get_var( $wpdb->prepare( "SELECT od FROM $ts WHERE komu = %d AND typ IN ('vysp', 'vyst') AND ciel = %d", $uid, $id ) ); // phpcs:ignore WordPress.DB
	if ( ! $od || $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $ts WHERE od = %d AND typ = 'vyso' AND ciel = %d", $uid, $id ) ) ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'mytn_vys', 'Tento príkaz už potvrdiť nejde.', array( 'status' => 404 ) );
	}
	$wpdb->insert( $ts, array( 'od' => $uid, 'komu' => $od, 'typ' => 'vyso', 'text' => $ano ? 'Rozumiem.' : 'Nemôžem splniť.', 'ciel' => $id, 'cas' => $now ), array( '%d', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
	return array( 'ok' => 1 );
}

function mytn_vys_uprac( $now ) {
	global $wpdb;
	if ( get_transient( 'mytn_vys_uprac' ) ) {
		return;
	}
	set_transient( 'mytn_vys_uprac', 1, HOUR_IN_SECONDS );
	$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->prefix}mytn_vys WHERE cas < %d", $now - 86400000 ) ); // phpcs:ignore WordPress.DB
	$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->prefix}mytn_vys_hlas WHERE cas < %d", $now - 30 * 86400000 ) ); // phpcs:ignore WordPress.DB
}

function mytn_vys_stlm( $uid, $kto, $on ) {
	$S = array_diff( mytn_vys_stlmeni( $uid ), array( $kto ) );
	if ( $on && $kto > 0 && $kto !== $uid && get_userdata( $kto ) ) {
		$S[] = $kto;
	}
	update_user_meta( $uid, 'mytn_stlmeni', $S ? ',' . implode( ',', array_slice( $S, -200 ) ) . ',' : '' );
	return mytn_vys_stav( $uid, mytn_vys_teraz() );
}

/** Nahlásiť správu môže len ten, komu prišla. Správca dostane aj posledné správy autora. */
function mytn_vys_nahlas( $uid, $id, $now ) {
	global $wpdb;
	$tv = $wpdb->prefix . 'mytn_vys';
	$tn = $wpdb->prefix . 'mytn_vys_hlas';
	$m  = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $tv WHERE id = %d", $id ) ); // phpcs:ignore WordPress.DB
	if ( ! $m || false === strpos( $m->komu, ',' . $uid . ',' ) ) {
		return new WP_Error( 'mytn_vys', 'Túto správu už nahlásiť nejde.', array( 'status' => 404 ) );
	}
	if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $tn WHERE sprava = %d AND kto = %d", $id, $uid ) ) ) { // phpcs:ignore WordPress.DB
		return array( 'ok' => 1 );
	}
	if ( (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM $tn WHERE kto = %d AND cas > %d", $uid, $now - 86400000 ) ) >= 10 ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'mytn_vys', 'Dnes si už nahlásil desať správ. Hráča môžeš stlmiť.', array( 'status' => 429 ) );
	}
	$P = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, text, cas FROM $tv WHERE od = %d AND id <= %d ORDER BY id DESC LIMIT 10", $m->od, $id ) ) as $r ) { // phpcs:ignore WordPress.DB
		$P[] = array( (int) $r->cas, $r->text );
	}
	$wpdb->insert( $tn, array( 'sprava' => $id, 'kto' => $uid, 'autor' => (int) $m->od, 'text' => wp_json_encode( $P, JSON_UNESCAPED_UNICODE ), 'stav' => 'nove', 'cas' => $now ), array( '%d', '%d', '%d', '%s', '%s', '%d' ) ); // phpcs:ignore WordPress.DB
	return array( 'ok' => 1 );
}

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( $wpdb->prefix . 'mytn_vys', array( 'od' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( $wpdb->prefix . 'mytn_vys_hlas', array( 'autor' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

// ---------------------------------------------------------------- administrácia

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Vysielačka', 'Vysielačka', 'manage_options', 'my-trains-vysielacka', 'mytn_admin_vysielacka' );
}, 30 );

add_action( 'admin_post_mytn_vysielacka', function () {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_vysielacka' );
	$id  = (int) ( $_POST['id'] ?? 0 );
	$kto = (int) ( $_POST['autor'] ?? 0 );
	$dni = (int) ( $_POST['dni'] ?? 0 );
	$co  = sanitize_key( $_POST['co'] ?? '' );
	if ( 'zakaz' === $co && $kto > 0 && in_array( $dni, array( 1, 7, 30 ), true ) ) {
		update_user_meta( $kto, 'mytn_vys_zakaz', mytn_vys_teraz() + $dni * 86400000 );
	} elseif ( 'zrus' === $co && $kto > 0 ) {
		delete_user_meta( $kto, 'mytn_vys_zakaz' );
	}
	if ( $id && in_array( $co, array( 'zakaz', 'zamietni' ), true ) ) {
		$wpdb->update( $wpdb->prefix . 'mytn_vys_hlas', array( 'stav' => 'zakaz' === $co ? 'zakaz' : 'zamietnute' ), array( 'id' => $id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	}
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-vysielacka' ) );
	exit;
} );

function mytn_vys_tlacidlo( $n, $co, $id, $autor, $dni = 0 ) {
	echo '<form method="post" action="', esc_url( admin_url( 'admin-post.php' ) ), '" style="display:inline-block;margin:2px">';
	wp_nonce_field( 'mytn_vysielacka' );
	foreach ( array( 'action' => 'mytn_vysielacka', 'co' => $co, 'id' => $id, 'autor' => $autor, 'dni' => $dni ) as $k => $v ) {
		echo '<input type="hidden" name="', esc_attr( $k ), '" value="', esc_attr( $v ), '">';
	}
	echo '<button class="button button-small">', esc_html( $n ), '</button></form>';
}

function mytn_admin_vysielacka() {
	global $wpdb;
	$now = mytn_vys_teraz();
	$cas = function ( $ms ) {
		return wp_date( 'j. n. G:i', (int) ( $ms / 1000 ) );
	};
	$S = array( 'nove' => 'Nové', 'zakaz' => 'Vysielačka zakázaná', 'zamietnute' => 'Zamietnuté' );
	$N = (array) $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}mytn_vys_hlas ORDER BY stav = 'nove' DESC, id DESC LIMIT 100" ); // phpcs:ignore WordPress.DB
	$Z = (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, meta_value FROM {$wpdb->usermeta} WHERE meta_key = 'mytn_vys_zakaz' AND meta_value + 0 > %d", $now ) ); // phpcs:ignore WordPress.DB
	echo '<div class="wrap"><h1>Vysielačka</h1><p>Správy medzi hráčmi sa mažú po 24 hodinách, nahlásené po 30 dňoch. Hlas sa nenahráva.</p><h2>Nahlásené správy</h2>';
	if ( ! $N ) {
		echo '<p>Nikto nič nenahlásil.</p>';
	} else {
		echo '<table class="widefat striped"><thead><tr><th>Kedy</th><th>Autor</th><th>Nahlásená správa</th><th>Nahlásil</th><th>Stav</th><th></th></tr></thead><tbody>';
		foreach ( $N as $r ) {
			$P = (array) json_decode( $r->text, true );
			echo '<tr><td>', esc_html( $cas( $r->cas ) ), '</td><td>', esc_html( mytn_meno( (int) $r->autor ) ), '</td><td><b>', esc_html( $P[0][1] ?? '' ), '</b>';
			if ( count( $P ) > 1 ) {
				echo '<details><summary>Predchádzajúce správy autora</summary>';
				foreach ( array_slice( $P, 1 ) as $p ) {
					echo '<div>', esc_html( $cas( $p[0] ) . ' ' . $p[1] ), '</div>';
				}
				echo '</details>';
			}
			echo '</td><td>', esc_html( mytn_meno( (int) $r->kto ) ), '</td><td>', esc_html( $S[ $r->stav ] ?? $r->stav ), '</td><td>';
			if ( 'nove' === $r->stav ) {
				mytn_vys_tlacidlo( 'Zamietnuť', 'zamietni', $r->id, $r->autor );
				foreach ( array( 1 => 'Zakázať na 1 deň', 7 => 'na 7 dní', 30 => 'na 30 dní' ) as $d => $t ) {
					mytn_vys_tlacidlo( $t, 'zakaz', $r->id, $r->autor, $d );
				}
			}
			echo '</td></tr>';
		}
		echo '</tbody></table>';
	}
	echo '<h2>Zákaz vysielačky</h2>';
	if ( ! $Z ) {
		echo '<p>Nikto nemá zakázanú vysielačku.</p>';
	}
	foreach ( $Z as $r ) {
		echo '<p>', esc_html( mytn_meno( (int) $r->user_id ) . ' do ' . $cas( $r->meta_value ) ), ' ';
		mytn_vys_tlacidlo( 'Zrušiť zákaz', 'zrus', 0, $r->user_id );
		echo '</p>';
	}
	echo '</div>';
}
