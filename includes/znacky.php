<?php
/**
 * My Trains: vlastné značky (obrázky) hráčov na vozidlá.
 * Nahraný obrázok server vždy nanovo prekreslí do PNG, pôvodný súbor sa nikam neukladá. Kým ho správca neschváli
 * (stránka Vozidlá hráčov), vidí ho len autor. Vrstva na vozidle má v údajoch len číslo značky, kreslí ju src/nalepky.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ZNACKY_MAX   = 6;      // značiek na hráča
const MYTN_ZNACKY_DENNE = 10;     // nahratí za deň
const MYTN_ZNACKA_PX    = 256;    // dlhšia strana uloženého obrázka
const MYTN_ZNACKA_B     = 400000; // najväčší prijatý súbor v bajtoch, hra ho zmenší ešte pred odoslaním
/** Stav značky: čaká na správcu, schválená, zamietnutá. */
const MYTN_ZNACKA_STAV  = array( 'caka', 'ok', 'nie' );

function mytn_znacky_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_znacky (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  user_id bigint(20) unsigned NOT NULL,
  stav tinyint(1) unsigned NOT NULL DEFAULT 0,
  nazov varchar(40) NOT NULL DEFAULT '',
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  obr mediumtext NOT NULL,
  PRIMARY KEY  (id),
  KEY user_id (user_id),
  KEY stav (stav)
) {$wpdb->get_charset_collate()};" );
}

/** Značky hráča bez obrázkov: array( id, nazov, stav ). */
function mytn_znacky( $uid ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, nazov, stav FROM {$wpdb->prefix}mytn_znacky WHERE user_id = %d ORDER BY id", $uid ) ) as $r ) { // phpcs:ignore WordPress.DB
		$o[] = array( 'id' => (int) $r->id, 'nazov' => $r->nazov, 'stav' => MYTN_ZNACKA_STAV[ (int) $r->stav ] ?? 'caka' );
	}
	return $o;
}

/** Z údajov „data:image/…;base64,…“ vyrobí nové PNG do 256 bodov ako base64, alebo vráti prázdny text. */
function mytn_znacka_prekresli( $s ) {
	if ( ! is_string( $s ) || strlen( $s ) > MYTN_ZNACKA_B * 1.4 || ! preg_match( '#^data:image/(?:png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$#D', $s, $m ) || ! function_exists( 'imagecreatefromstring' ) ) {
		return '';
	}
	$b = base64_decode( $m[1], true ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions
	$i = $b ? @getimagesizefromstring( $b ) : false; // phpcs:ignore WordPress.PHP.NoSilencedErrors
	if ( ! $i || strlen( $b ) > MYTN_ZNACKA_B || ! in_array( $i[2], array( IMAGETYPE_PNG, IMAGETYPE_JPEG, IMAGETYPE_WEBP ), true ) || min( $i[0], $i[1] ) < 16 || max( $i[0], $i[1] ) > 1024 ) {
		return '';
	}
	$z = @imagecreatefromstring( $b ); // phpcs:ignore WordPress.PHP.NoSilencedErrors
	if ( ! $z ) {
		return '';
	}
	$k = min( 1, MYTN_ZNACKA_PX / max( $i[0], $i[1] ) );
	$w = max( 1, (int) round( $i[0] * $k ) );
	$h = max( 1, (int) round( $i[1] * $k ) );
	$n = imagecreatetruecolor( $w, $h );
	imagealphablending( $n, false );
	imagesavealpha( $n, true );
	imagecopyresampled( $n, $z, 0, 0, 0, 0, $w, $h, $i[0], $i[1] );
	ob_start();
	imagepng( $n, null, 9 );
	return base64_encode( (string) ob_get_clean() ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions
}

/** Pridá značku. Vráti jej číslo alebo WP_Error. */
function mytn_znacka_pridaj( $uid, $obr, $nazov ) {
	global $wpdb;
	if ( count( mytn_znacky( $uid ) ) >= MYTN_ZNACKY_MAX ) {
		return mytn_garaz_chyba( 'Môžeš mať najviac ' . MYTN_ZNACKY_MAX . ' značiek, niektorú najprv zmaž.', 409 );
	}
	$kl = 'mytn_znacky_' . $uid . '_' . gmdate( 'Ymd' );
	if ( (int) get_transient( $kl ) >= MYTN_ZNACKY_DENNE ) {
		return mytn_garaz_chyba( 'Dnes si už nahral dosť obrázkov, skús to zajtra.', 429 );
	}
	if ( ! function_exists( 'imagecreatefromstring' ) ) {
		return mytn_garaz_chyba( 'Server teraz obrázky spracovať nevie.', 500 );
	}
	$p = mytn_znacka_prekresli( $obr );
	if ( '' === $p ) {
		return mytn_garaz_chyba( 'Obrázok sa nedá použiť. Musí byť PNG, JPG alebo WebP.' );
	}
	set_transient( $kl, (int) get_transient( $kl ) + 1, DAY_IN_SECONDS );
	$nazov = trim( mytn_text_von( $nazov, 30 ) );
	$wpdb->insert( $wpdb->prefix . 'mytn_znacky', array( 'user_id' => $uid, 'stav' => user_can( $uid, 'manage_options' ) ? 1 : 0, 'nazov' => '' !== $nazov ? $nazov : 'Značka', 'cas' => time(), 'obr' => $p ), array( '%d', '%d', '%s', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	return (int) $wpdb->insert_id;
}

/**
 * Zloží značku zo všetkých vozidiel hráča. $vrat = vrátiť, čo za ňu zaplatil. Vráti počet miest, kde bola.
 * Peniaze vracia len ten, komu sa podarilo vrstvu z vozidla naozaj odobrať (podmienka na pôvodné údaje v UPDATE), preto sa každá
 * kúpa vráti práve raz: opakované zamietnutie už vrstvu nenájde a po novej kúpe ju nájde znova.
 */
function mytn_znacka_zloz( $uid, $id, $vrat ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_garaz';
	$n = 0;
	foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT id FROM $t WHERE user_id = %d", $uid ) ) as $kus ) { // phpcs:ignore WordPress.DB
		for ( $i = 0; $i < 5; $i++ ) { // keď sa vozidlo medzitým zmenilo, skúsi to znova s novými údajmi
			$r = $wpdb->get_row( $wpdb->prepare( "SELECT rusen, data FROM $t WHERE id = %d", $kus ) ); // phpcs:ignore WordPress.DB
			$d = $r ? json_decode( $r->data, true ) : null;
			$v = is_array( $d['v'] ?? null ) ? $d['v'] : array();
			$z = array_values( array_filter( $v, function ( $q ) use ( $id ) {
				return 'obr' !== $q['t'] || (int) $q['k'] !== $id;
			} ) );
			$m = count( $v ) - count( $z );
			if ( ! $m ) {
				break;
			}
			if ( $z ) {
				$d['v'] = $z;
			} else {
				unset( $d['v'] );
			}
			if ( 1 !== (int) $wpdb->update( $t, array( 'data' => wp_json_encode( (object) $d, JSON_UNESCAPED_UNICODE ) ), array( 'id' => (int) $kus, 'data' => $r->data ), array( '%s' ), array( '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
				continue;
			}
			$n += $m;
			if ( $vrat ) {
				mytn_na_ucet( $uid, $m * MYTN_CENY_UPRAV['obr'][ $r->rusen ? 0 : 1 ], 'uprava', 'Vrátené za zamietnutú značku' );
			}
			break;
		}
	}
	do_action( 'mytn_znacka_zloz', $uid, $id, $vrat ); // iné hry ju odoberú zo svojich strojov (includes/planes-hangar.php)
	if ( $n ) {
		mytn_garaz_zmena( $uid );
	}
	return $n;
}

/** Zmaže značku hráča aj z jeho vozidiel. */
function mytn_znacka_zmaz( $uid, $id ) {
	global $wpdb;
	if ( 1 !== (int) $wpdb->delete( $wpdb->prefix . 'mytn_znacky', array( 'id' => $id, 'user_id' => $uid ), array( '%d', '%d' ) ) ) { // phpcs:ignore WordPress.DB
		return false;
	}
	mytn_znacka_zloz( $uid, $id, false );
	return true;
}

/** Rozhodnutie správcu: 1 = schválená, vidia ju všetci; 2 = zamietnutá, z vozidiel zmizne a peniaze sa vrátia. */
function mytn_znacka_rozhodni( $id, $stav ) {
	global $wpdb;
	$uid = (int) $wpdb->get_var( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_znacky WHERE id = %d", $id ) ); // phpcs:ignore WordPress.DB
	if ( ! $uid || ! in_array( $stav, array( 1, 2 ), true ) ) {
		return false;
	}
	$wpdb->update( $wpdb->prefix . 'mytn_znacky', array( 'stav' => $stav ), array( 'id' => $id ), array( '%d' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	if ( 2 === $stav ) {
		mytn_znacka_zloz( $uid, $id, true );
	}
	mytn_garaz_zmena( $uid );
	return true;
}

/** Koľko značiek čaká na správcu, napríklad pre číslo pri položke v administrácii. */
function mytn_znacky_caka() {
	global $wpdb;
	return (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}mytn_znacky WHERE stav = 0" ); // phpcs:ignore WordPress.DB
}

/** Z vrstiev vyhodí obrázky, ktoré hráčovi nepatria alebo ich správca zamietol. */
function mytn_znacky_len_moje( $uid, $d ) {
	if ( ! is_array( $d['v'] ?? null ) || ! in_array( 'obr', array_column( $d['v'], 't' ), true ) ) {
		return $d;
	}
	$mam    = array_column( array_filter( mytn_znacky( $uid ), function ( $z ) {
		return 'nie' !== $z['stav'];
	} ), 'id' );
	$d['v'] = array_values( array_filter( $d['v'], function ( $q ) use ( $mam ) {
		return 'obr' !== $q['t'] || in_array( (int) $q['k'], $mam, true );
	} ) );
	if ( ! $d['v'] ) {
		unset( $d['v'] );
	}
	return $d;
}

add_action( 'rest_api_init', function () {
	// obrázok značky: schválený vidí každý, neschválený len autor a správca
	register_rest_route( 'my-trains/v1', '/znacka/(?P<id>\d+)', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => 'mytn_znacka_rest',
	) );
} );

function mytn_znacka_rest( WP_REST_Request $q ) {
	global $wpdb;
	$r   = $wpdb->get_row( $wpdb->prepare( "SELECT user_id, stav, obr FROM {$wpdb->prefix}mytn_znacky WHERE id = %d", (int) $q->get_param( 'id' ) ) ); // phpcs:ignore WordPress.DB
	$uid = get_current_user_id();
	$ok  = $r && 1 === (int) $r->stav;
	if ( ! $r || ( ! $ok && ( ! $uid || ( (int) $r->user_id !== $uid && ! user_can( $uid, 'manage_options' ) ) ) ) ) {
		return new WP_Error( 'znacka', 'Značka nie je dostupná.', array( 'status' => 404 ) );
	}
	$x = new WP_REST_Response( array( 'obr' => 'data:image/png;base64,' . $r->obr ) );
	$x->header( 'Cache-Control', $ok && ! $uid ? 'public, max-age=3600' : 'no-store' );
	return $x;
}

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( $wpdb->prefix . 'mytn_znacky', array( 'user_id' => (int) $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );
