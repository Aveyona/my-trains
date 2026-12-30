<?php
/**
 * My Trains: spoločný mesačný strop na umelú inteligenciu v hre. Delia sa oň misie dňa a voľné otázky v chate, vyšetrovanie havárií má vlastný denný limit.
 * Minuté doláre sú v tabuľke options po mesiacoch a druhoch (mytn_ai_2027-01_chat, v milióntinách dolára), aby sa súčasné zápisy nestratili.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_AI_STROP = 5;                 // $ za mesiac, schválil majiteľ 30. 12. 2026, mení sa v administrácii
const MYTN_AI_MISIE = 1.8;               // $ za mesiac odložené pre misie dňa, aby ich otázky v chate nevyjedli
const MYTN_AI_CENA  = array( 1.5, 7.5 ); // $ za milión tokenov dnu a von, gemini-3.8-flash od 1. 1. 2027 (ai.google.dev/pricing)
const MYTN_AI_NARAZ = array( 'misie' => 0.25, 'chat' => 0.02 ); // najviac za jedno volanie, toľko musí v strope ostať

function mytn_ai_strop() {
	return max( 0, min( 100, (float) get_option( 'mytn_ai_strop', MYTN_AI_STROP ) ) );
}

function mytn_ai_kluc( $druh, $mes = '' ) {
	return 'mytn_ai_' . ( $mes ? $mes : ( new DateTimeImmutable( 'now', mytn_zona() ) )->format( 'Y-m' ) ) . '_' . ( 'misie' === $druh ? 'misie' : 'chat' );
}

/** Koľko dolárov sa minulo na druh ('misie' alebo 'chat') v mesiaci 'RRRR-MM', prázdny = teraz. */
function mytn_ai_minute_usd( $druh, $mes = '' ) {
	global $wpdb;
	return (int) $wpdb->get_var( $wpdb->prepare( "SELECT option_value FROM {$wpdb->options} WHERE option_name = %s", mytn_ai_kluc( $druh, $mes ) ) ) / 1e6; // phpcs:ignore WordPress.DB -- bez pamäte, hodnotu menia aj iné požiadavky
}

/** Tokeny z dnešných volaní misií dňa podľa My Hermesa (druh volania 'vlaky'), aj s premýšľaním modelu: array( dnu, von ). */
function mytn_ai_misie_tokeny() {
	$o = array( 0, 0 );
	foreach ( (array) get_option( 'mhr_web_usage', array() ) as $k => $r ) {
		if ( 0 === strpos( (string) $k, wp_date( 'Y-m-d' ) . '|vlaky|' ) ) {
			$o[0] += (int) ( $r[1] ?? 0 );
			$o[1] += (int) ( $r[2] ?? 0 );
		}
	}
	return $o;
}

/** Koľko minútych dolárov smie druh minúť spolu, keď iný druh minul $ine. Otázky v chate nesmú siahnuť na peniaze odložené pre misie. */
function mytn_ai_hranica( $druh, $ine ) {
	return (int) round( ( mytn_ai_strop() - ( 'misie' === $druh ? $ine : max( $ine, MYTN_AI_MISIE ) ) ) * 1e6 );
}

function mytn_ai_naraz( $druh ) {
	return (int) round( MYTN_AI_NARAZ[ $druh ] * 1e6 );
}

/** Ostáva v strope miesto na volanie? Len na zobrazenie a rýchlu odpoveď, pred volaním rozhoduje mytn_ai_rezervuj(). */
function mytn_ai_smie( $druh ) {
	return round( mytn_ai_minute_usd( $druh ) * 1e6 ) + mytn_ai_naraz( $druh ) <= mytn_ai_hranica( $druh, mytn_ai_minute_usd( 'misie' === $druh ? 'chat' : 'misie' ) );
}

/**
 * Pred volaním AI odloží v strope najvyššiu cenu jedného volania. Podmienka aj zápis sú jeden príkaz, preto strop platí aj pri otázkach naraz.
 * Vráti rezerváciu pre mytn_ai_vyuctuj(), alebo null, keď sa volať nesmie. Ak požiadavka spadne, rezervácia ostane zapísaná ako minutá.
 */
function mytn_ai_rezervuj( $druh ) {
	global $wpdb;
	$k   = mytn_ai_kluc( $druh );
	$n   = mytn_ai_naraz( $druh );
	$ine = 'misie' === $druh ? 'chat' : 'misie';
	$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$wpdb->options} (option_name, option_value, autoload) VALUES (%s, '0', 'no')", $k ) ); // phpcs:ignore WordPress.DB
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->options} SET option_value = option_value + %d WHERE option_name = %s AND option_value + 0 <= %d", $n, $k, mytn_ai_hranica( $druh, mytn_ai_minute_usd( $ine ) ) - $n ) ) ) { // phpcs:ignore WordPress.DB
		return null;
	}
	$q = array( 'k' => $k, 'n' => $n );
	if ( round( mytn_ai_minute_usd( $druh ) * 1e6 ) > mytn_ai_hranica( $druh, mytn_ai_minute_usd( $ine ) ) ) { // medzi čítaním a zápisom si miesto zobral druhý druh
		mytn_ai_vyuctuj( $q, 0, 0 );
		return null;
	}
	return $q;
}

/** Po volaní nahradí rezerváciu skutočnou spotrebou v tokenoch (premýšľanie modelu sa ráta do výstupu). Pri nule sa rezervácia vráti celá. */
function mytn_ai_vyuctuj( $q, $dnu, $von ) {
	global $wpdb;
	$n = (int) ceil( max( 0, (int) $dnu ) * MYTN_AI_CENA[0] + max( 0, (int) $von ) * MYTN_AI_CENA[1] );
	$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->options} SET option_value = option_value + %d WHERE option_name = %s", $n - $q['n'], $q['k'] ) ); // phpcs:ignore WordPress.DB
}

/**
 * Denný počet voľných otázok hráča: jeden riadok na hráča v tabuľke options, hodnota je RRMMDD * 1000 + počet.
 * Vráti true, keď sa otázka ešte zmestila do limitu a je zarátaná.
 */
function mytn_ai_otazka( $uid, $limit ) {
	global $wpdb;
	$k = 'mytn_ai_hrac_' . (int) $uid;
	$d = mytn_ai_den() * 1000;
	$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$wpdb->options} (option_name, option_value, autoload) VALUES (%s, '0', 'no')", $k ) ); // phpcs:ignore WordPress.DB
	return $limit > 0 && 1 === (int) $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->options} SET option_value = GREATEST( option_value + 0, %d ) + 1 WHERE option_name = %s AND option_value + 0 < %d", $d, $k, $d + min( 900, (int) $limit ) ) ); // phpcs:ignore WordPress.DB
}

function mytn_ai_den() {
	return (int) ( new DateTimeImmutable( 'now', mytn_zona() ) )->format( 'ymd' );
}

/** Koľko voľných otázok hráč dnes minul. */
function mytn_ai_otazok( $uid ) {
	global $wpdb;
	return max( 0, (int) $wpdb->get_var( $wpdb->prepare( "SELECT option_value FROM {$wpdb->options} WHERE option_name = %s", 'mytn_ai_hrac_' . (int) $uid ) ) - mytn_ai_den() * 1000 ); // phpcs:ignore WordPress.DB
}

/** Vráti otázku, na ktorú AI neodpovedala. */
function mytn_ai_otazka_spat( $uid ) {
	global $wpdb;
	$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->options} SET option_value = option_value - 1 WHERE option_name = %s AND option_value + 0 > %d", 'mytn_ai_hrac_' . (int) $uid, mytn_ai_den() * 1000 ) ); // phpcs:ignore WordPress.DB
}

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->query( $wpdb->prepare( "DELETE FROM {$wpdb->options} WHERE option_name = %s", 'mytn_ai_hrac_' . (int) $uid ) ); // phpcs:ignore WordPress.DB
} );

/** Tokeny, ktoré My Hermes dnes zapísal hráčovi pri volaniach z hry: array( dnu, von ). */
function mytn_ai_tokeny( $uid, $model ) {
	$a = (array) get_option( 'mhr_web_usage', array() );
	$r = $a[ wp_date( 'Y-m-d' ) . '|text|' . (int) $uid . '|' . ( $uid ? '' : 'My Trains' ) . '|' . $model ] ?? array( 0, 0, 0 );
	return array( (int) $r[1], (int) $r[2] );
}

/** Jedno volanie AI v rámci stropu. Vráti text, alebo null, keď je strop minutý, My Hermes chýba alebo volanie zlyhalo. */
function mytn_ai_volaj( $druh, $system, $text, $max, $json = false, $uid = 0, $cas = 30 ) {
	if ( ! function_exists( 'mhr_gemini' ) || ! function_exists( 'mhr_opt' ) ) {
		return null;
	}
	$q = mytn_ai_rezervuj( $druh );
	if ( ! $q ) {
		return null;
	}
	$model = (string) ( mhr_opt()['text_model'] ?? '' );
	$pred  = mytn_ai_tokeny( $uid, $model );
	$r     = mhr_gemini( $system, $text, $model, $max, $json, $cas, array( 'kind' => 'text', 'uid' => (int) $uid, 'nick' => 'My Trains' ) );
	$po    = mytn_ai_tokeny( $uid, $model );
	$dnu   = $po[0] - $pred[0];
	$von   = $po[1] - $pred[1];
	if ( $dnu <= 0 && ! is_wp_error( $r ) ) { // spotreba sa nezistila: radšej zapísať viac ako nič
		$dnu = (int) ceil( strlen( $system . $text ) / 2 );
		$von = (int) $max;
	}
	mytn_ai_vyuctuj( $q, $dnu, $von );
	return is_wp_error( $r ) ? null : (string) $r;
}
