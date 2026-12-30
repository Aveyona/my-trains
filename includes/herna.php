<?php
/**
 * My Trains: herňa Disrespect na poschodí stanice Ružomberok. Vojde do nej každý prihlásený hráč, z prehier majú podiel majitelia stanice (includes/podiely.php cez mytn_herna_prehry). Hrá sa len o hernú menu, za skutočné peniaze sa nedá nič kúpiť ani vybrať.
 * Vytočené číslo losuje server (random_int, 0 až 36) až po prijatí stávok a výhru vypláca sám; z prehliadača prídu len stávky.
 * Ochrana pred rýchlou prehrou: strop na číslo, na jedno točenie a na dennú prehru, posledné peniaze na účte sa staviť nedajú.
 * Stávka na vlak: hráč si vopred zvolí tri čísla. Ak padnú v troch nasledujúcich točeniach presne v tomto poradí, dostane rušeň s vozňami. Šanca je 1 : 37³ = 1 k 50 653 a hra ju hráčovi ukazuje.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_HERNA_ST      = 'Ružomberok';
const MYTN_HERNA_ZETON   = 10; // € najmenší žetón, stávky sú jeho násobky
const MYTN_HERNA_CISLO   = 50; // € najviac na jedno číslo
const MYTN_HERNA_TOCENIE = 500; // € najviac na jedno točenie spolu
const MYTN_HERNA_DEN     = 5000; // € najviac môže hráč za deň prehrať (vsadené mínus vyhraté)
const MYTN_HERNA_REZERVA = 5000; // € vždy ostane na účte
const MYTN_HERNA_VLAK    = 10; // € stojí stávka na vlak
const MYTN_HERNA_VYHRA   = array( array( 1, '350' ), array( 0, 'B' ), array( 0, 'B' ), array( 0, 'B' ) ); // vlak: rušeň? a typ z cenníka
const MYTN_HERNA_CERVENE = array( 1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36 );

function mytn_herna_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_herna (
  user_id bigint(20) unsigned NOT NULL,
  den varchar(10) NOT NULL DEFAULT '',
  prehra int(11) NOT NULL DEFAULT 0,
  tocenia int(10) unsigned NOT NULL DEFAULT 0,
  vsadene bigint(20) NOT NULL DEFAULT 0,
  vyhrate bigint(20) NOT NULL DEFAULT 0,
  tipy varchar(12) NOT NULL DEFAULT '',
  trafene tinyint(3) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (user_id)
) {$wpdb->get_charset_collate()};" );
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_herna_dni (
  den varchar(10) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  prehra int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (den,user_id)
) {$wpdb->get_charset_collate()};" );
}

/** Pripočíta hráčovi k danému dňu čistú prehru (výhra je záporná). Z týchto riadkov sa vypláca zisk majiteľom stanice. */
function mytn_herna_den( $uid, $den, $eur ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_herna_dni';
	$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (den, user_id) VALUES (%s, %d)", $den, $uid ) ); // phpcs:ignore WordPress.DB
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET prehra = prehra + %d WHERE den = %s AND user_id = %d", $eur, $den, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Čisté prehry hráčov za deň ( 'Y-m-d' slovenského času ): user_id => €, pri výhre záporné. Bez skúšobných účtov. */
function mytn_herna_prehry( $den ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, prehra FROM {$wpdb->prefix}mytn_herna_dni WHERE den = %s", $den ) . mytn_bez_testerov() ) as $r ) { // phpcs:ignore WordPress.DB
		$o[ (int) $r->user_id ] = (int) $r->prehra;
	}
	return $o;
}

/** Koľkonásobok stávky sa vráti (aj so vkladom), keď padne číslo $n. Neznáme pole vráti null. */
function mytn_herna_nasobok( $pole, $n ) {
	if ( preg_match( '/^n(\d|[12]\d|3[0-6])$/', $pole, $m ) ) {
		return (int) $m[1] === $n ? 36 : 0;
	}
	if ( preg_match( '/^([ts])([123])$/', $pole, $m ) ) { // tucet, stĺpec
		return $n > 0 && ( 't' === $m[1] ? intdiv( $n - 1, 12 ) : ( $n - 1 ) % 3 ) === (int) $m[2] - 1 ? 3 : 0;
	}
	$c = in_array( $n, MYTN_HERNA_CERVENE, true );
	$v = array( 'cervena' => $c, 'cierna' => ! $c, 'parne' => 0 === $n % 2, 'neparne' => 1 === $n % 2, 'male' => $n <= 18, 'velke' => $n > 18 );
	return isset( $v[ $pole ] ) ? ( $n > 0 && $v[ $pole ] ? 2 : 0 ) : null;
}

/** Skontroluje stávky z prehliadača: pole => €. Vráti array( stávky, chyba ). */
function mytn_herna_stavky( $in ) {
	$s = array();
	foreach ( is_array( $in ) ? $in : array() as $k => $e ) {
		if ( null === mytn_herna_nasobok( (string) $k, 0 ) || ! is_int( $e ) || $e < MYTN_HERNA_ZETON || $e % MYTN_HERNA_ZETON ) {
			return array( array(), 'Táto stávka neplatí.' );
		}
		if ( 'n' === $k[0] && 'neparne' !== $k && $e > MYTN_HERNA_CISLO ) {
			return array( array(), 'Na jedno číslo môžeš staviť najviac ' . MYTN_HERNA_CISLO . ' €.' );
		}
		$s[ $k ] = $e;
	}
	return array( $s, array_sum( $s ) > MYTN_HERNA_TOCENIE ? 'Na jedno točenie môžeš staviť spolu najviac ' . MYTN_HERNA_TOCENIE . ' €.' : '' );
}

/** Riadok hráča, prvýkrát ho založí. Denná prehra sa o polnoci začína rátať od nuly. */
function mytn_herna_riadok( $uid ) {
	global $wpdb;
	$t   = $wpdb->prefix . 'mytn_herna';
	$q   = $wpdb->prepare( "SELECT * FROM $t WHERE user_id = %d", $uid ); // phpcs:ignore WordPress.DB
	$r   = $wpdb->get_row( $q ); // phpcs:ignore WordPress.DB
	$den = mytn_ms_datum( time() * 1000 );
	if ( ! $r ) {
		if ( false === $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (user_id, den) VALUES (%d, %s)", $uid, $den ) ) ) { // phpcs:ignore WordPress.DB
			mytn_herna_install();
			$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (user_id, den) VALUES (%d, %s)", $uid, $den ) ); // phpcs:ignore WordPress.DB
		}
		$r = $wpdb->get_row( $q ); // phpcs:ignore WordPress.DB
	}
	if ( $r && $r->den !== $den ) {
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET den = %s, prehra = 0 WHERE user_id = %d AND den <> %s", $den, $uid, $den ) ); // phpcs:ignore WordPress.DB
		$r = $wpdb->get_row( $q ); // phpcs:ignore WordPress.DB
	}
	return $r;
}

function mytn_herna_stav( $uid ) {
	$r = mytn_herna_riadok( $uid );
	$c = mytn_cennik();
	$e = 0;
	foreach ( MYTN_HERNA_VYHRA as $v ) {
		$e += (int) ( $c[ $v[0] ? 'r' : 'v' ][ $v[1] ]['c'] ?? 0 );
	}
	return array(
		'zvysok' => max( 0, MYTN_HERNA_DEN - (int) $r->prehra ),
		'tipy'   => '' === $r->tipy ? array() : array_map( 'intval', explode( ',', $r->tipy ) ),
		'trafene' => (int) $r->trafene,
		'nast'   => array( 'cislo' => MYTN_HERNA_CISLO, 'tocenie' => MYTN_HERNA_TOCENIE, 'den' => MYTN_HERNA_DEN, 'rezerva' => MYTN_HERNA_REZERVA, 'vlak' => MYTN_HERNA_VLAK, 'cena' => $e ),
		'profil' => mytn_profil( $uid ),
	);
}

/**
 * Strhne vklad. Riadok sa najprv zamkne zmenou počítadla, takže z dvoch požiadaviek naraz prejde len jedna a denný strop sa nedá obísť.
 * Vráti text chyby alebo ''.
 */
function mytn_herna_vklad( $uid, $r, $eur, $popis, $tipy = null ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_herna';
	if ( $eur > 0 && (int) $r->prehra + $eur > MYTN_HERNA_DEN ) {
		return 'Dnešná hranica prehry je ' . mytn_rv_eur( MYTN_HERNA_DEN ) . '. Ešte môžeš staviť ' . mytn_rv_eur( max( 0, MYTN_HERNA_DEN - (int) $r->prehra ) ) . ', zajtra znova viac.';
	}
	if ( $eur > 0 && mytn_profil( $uid )['peniaze'] - $eur < MYTN_HERNA_REZERVA ) {
		return 'Posledných ' . mytn_rv_eur( MYTN_HERNA_REZERVA ) . ' na účte ti herňa nechá, tie sa staviť nedajú.';
	}
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET tocenia = tocenia + 1, prehra = prehra + %d, vsadene = vsadene + %d WHERE user_id = %d AND tocenia = %d AND den = %s", $eur, $eur, $uid, $r->tocenia, $r->den ) ) ) { // phpcs:ignore WordPress.DB
		return 'Predchádzajúca stávka sa ešte spracúva. Skús to znova.';
	}
	if ( ! mytn_zaplat( $uid, $eur, 'herna', $popis ) ) {
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET prehra = prehra - %d, vsadene = vsadene - %d WHERE user_id = %d", $eur, $eur, $uid ) ); // phpcs:ignore WordPress.DB
		return 'Na účte nemáš dosť peňazí.';
	}
	mytn_herna_den( $uid, $r->den, $eur );
	if ( null !== $tipy ) {
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET tipy = %s, trafene = 0 WHERE user_id = %d", $tipy, $uid ) ); // phpcs:ignore WordPress.DB
	}
	return '';
}

/** Vyhraný vlak pribudne medzi vlastné vozidlá hráča. Vráti názvy vozidiel. */
function mytn_herna_daj_vlak( $uid ) {
	global $wpdb;
	$o = array();
	foreach ( MYTN_HERNA_VYHRA as $v ) {
		$c = mytn_cennik()[ $v[0] ? 'r' : 'v' ][ $v[1] ] ?? null;
		if ( $c ) {
			$wpdb->insert( $wpdb->prefix . 'mytn_garaz', array( 'user_id' => $uid, 'rusen' => $v[0], 'typ' => $v[1], 'cena' => $c['c'], 'cas' => time(), 'data' => '{}' ), array( '%d', '%d', '%s', '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
			$o[] = $c['n'];
		}
	}
	return $o;
}

function mytn_herna_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'herna', $x, array( 'status' => $s ) );
	if ( ! get_option( 'mytn_herna_zap', 1 ) ) {
		return $zle( 'Herňa je teraz zatvorená.' );
	}
	$r = mytn_herna_riadok( $uid );
	if ( ! $r ) {
		return $zle( 'Herňa sa nedá načítať. Skús to o chvíľu znova.', 500 );
	}
	if ( 'stav' === $a ) {
		return mytn_herna_stav( $uid );
	}
	if ( 'vlak' === $a ) {
		$T = array_values( array_filter( is_array( $in['tipy'] ?? null ) ? $in['tipy'] : array(), fn( $n ) => is_int( $n ) && $n >= 0 && $n <= 36 ) );
		if ( 3 !== count( $T ) ) {
			return $zle( 'Vyber tri čísla od 0 do 36.' );
		}
		if ( '' !== $r->tipy ) {
			return $zle( 'Stávka na vlak už beží, najprv ju dohraj.' );
		}
		$x = mytn_herna_vklad( $uid, $r, MYTN_HERNA_VLAK, 'Stávka na vlak: ' . implode( ', ', $T ), implode( ',', $T ) );
		return '' === $x ? mytn_herna_stav( $uid ) : $zle( $x );
	}
	if ( 'tocit' !== $a ) {
		return $zle( 'Neznáma akcia.', 400 );
	}
	list( $S, $x ) = mytn_herna_stavky( $in['stavky'] ?? null );
	if ( '' === $x && ! $S && '' === $r->tipy ) {
		$x = 'Najprv polož stávku.';
	}
	$e = array_sum( $S );
	$x = '' === $x ? mytn_herna_vklad( $uid, $r, $e, 'Ruleta, stávka' ) : $x;
	if ( '' !== $x ) {
		return $zle( $x );
	}
	$n = random_int( 0, 36 );
	$v = 0;
	$k = array();
	foreach ( $S as $p => $s ) {
		$z = $s * mytn_herna_nasobok( $p, $n );
		$v += $z;
		if ( $z ) {
			$k[] = $p;
		}
	}
	$t = $wpdb->prefix . 'mytn_herna';
	if ( $v ) {
		mytn_na_ucet( $uid, $v, 'herna', 'Ruleta, výhra na čísle ' . $n );
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET prehra = prehra - %d, vyhrate = vyhrate + %d WHERE user_id = %d", $v, $v, $uid ) ); // phpcs:ignore WordPress.DB
		mytn_herna_den( $uid, $r->den, -$v );
	}
	$o = array( 'cislo' => $n, 'vsadene' => $e, 'vyhra' => $v, 'polia' => $k );
	if ( '' !== $r->tipy ) { // stávka na vlak: číslo musí sedieť v každom z troch točení po sebe
		$T   = array_map( 'intval', explode( ',', $r->tipy ) );
		$ok  = $T[ (int) $r->trafene ] === $n;
		$tr  = $ok ? (int) $r->trafene + 1 : 0;
		$kon = ! $ok || 3 === $tr;
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET tipy = %s, trafene = %d WHERE user_id = %d", $kon ? '' : $r->tipy, $kon ? 0 : $tr, $uid ) ); // phpcs:ignore WordPress.DB
		$o['vlak'] = array( 'ok' => $ok, 'trafene' => $tr, 'koniec' => $kon );
		if ( 3 === $tr ) {
			$o['vlak']['vyhra'] = mytn_herna_daj_vlak( $uid );
			$o['garaz']         = mytn_garaz_stav( $uid );
		}
	}
	return $o + mytn_herna_stav( $uid );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/herna', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => 'mytn_herna_rest' ) );
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( $wpdb->prefix . 'mytn_herna', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( $wpdb->prefix . 'mytn_herna_dni', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

/** herňa v zozname staníc, ktoré majú čo ponúknuť (includes/misie-stanic.php) */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	if ( get_option( 'mytn_herna_zap', 1 ) ) {
		$o[] = array( 'st' => MYTN_HERNA_ST, 'n' => 'Herňa', 'kto' => '', 'kde' => 'Pešo do stanice a po schodoch hore, alebo Môj biznis, Stanice, Ružomberok', 'm' => array( array( 'id' => 'herna', 'n' => 'Herňa Disrespect', 't' => 'Ruleta o herné eurá na poschodí stanice.', 'hraci' => 1, 'eur' => null, 'druh' => 'ina' ) ) );
	}
	return $o;
} );
