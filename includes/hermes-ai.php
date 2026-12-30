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
const MYTN_AI_NARAZ = array( 'misie' => 0.2, 'chat' => 0.02 ); // najviac za jedno volanie, toľko musí v strope ostať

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

/** Dá sa ešte volať AI? Otázky v chate nesmú siahnuť na peniaze odložené pre misie. */
function mytn_ai_smie( $druh ) {
	$strop = mytn_ai_strop();
	if ( 'misie' === $druh ) {
		$GLOBALS['mytn_ai_pred'] = mytn_ai_misie_tokeny(); // stav pred volaním, mytn_ai_minute() podľa neho zapíše skutočnú spotrebu
	}
	$m     = mytn_ai_minute_usd( 'misie' );
	$c     = mytn_ai_minute_usd( 'chat' );
	return 'misie' === $druh ? $m + $c + MYTN_AI_NARAZ['misie'] <= $strop : $c + max( $m, MYTN_AI_MISIE ) + MYTN_AI_NARAZ['chat'] <= $strop;
}

/** Zapíše spotrebu jedného volania v tokenoch (premýšľanie modelu sa ráta do výstupu). */
function mytn_ai_minute( $druh, $dnu, $von ) {
	global $wpdb;
	$k = mytn_ai_kluc( $druh );
	if ( 'misie' === $druh && isset( $GLOBALS['mytn_ai_pred'] ) ) { // misie posielajú len odhad bez premýšľania modelu
		$t   = mytn_ai_misie_tokeny();
		$dnu = max( (int) $dnu, $t[0] - $GLOBALS['mytn_ai_pred'][0] );
		$von = max( (int) $von, $t[1] - $GLOBALS['mytn_ai_pred'][1] );
		unset( $GLOBALS['mytn_ai_pred'] );
	}
	$n = (int) ceil( max( 0, (int) $dnu ) * MYTN_AI_CENA[0] + max( 0, (int) $von ) * MYTN_AI_CENA[1] );
	$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$wpdb->options} (option_name, option_value, autoload) VALUES (%s, '0', 'no')", $k ) ); // phpcs:ignore WordPress.DB
	$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->options} SET option_value = option_value + %d WHERE option_name = %s", $n, $k ) ); // phpcs:ignore WordPress.DB
}

/** Tokeny, ktoré My Hermes dnes zapísal hráčovi pri volaniach z hry: array( dnu, von ). */
function mytn_ai_tokeny( $uid, $model ) {
	$a = (array) get_option( 'mhr_web_usage', array() );
	$r = $a[ wp_date( 'Y-m-d' ) . '|text|' . (int) $uid . '|' . ( $uid ? '' : 'My Trains' ) . '|' . $model ] ?? array( 0, 0, 0 );
	return array( (int) $r[1], (int) $r[2] );
}

/** Jedno volanie AI v rámci stropu. Vráti text, alebo null, keď je strop minutý, My Hermes chýba alebo volanie zlyhalo. */
function mytn_ai_volaj( $druh, $system, $text, $max, $json = false, $uid = 0, $cas = 30 ) {
	if ( ! function_exists( 'mhr_gemini' ) || ! function_exists( 'mhr_opt' ) || ! mytn_ai_smie( $druh ) ) {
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
	mytn_ai_minute( $druh, $dnu, $von );
	return is_wp_error( $r ) ? null : (string) $r;
}
