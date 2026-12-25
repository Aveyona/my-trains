<?php
/** My Trains: súpravy zostavené v administrácii (option mytn_supravy). Kým nič nie je uložené, hra použije predvolené zo src/modely/vagony/index.js. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_MAX_VOZNOV = 24;

/** Uložené súpravy alebo null. */
function mytn_supravy() {
	$s = get_option( 'mytn_supravy' );
	return is_array( $s ) && $s ? array_values( $s ) : null;
}

/** Očistí zoznam súprav z formulára. */
function mytn_supravy_clean( $in ) {
	$out = array();
	foreach ( is_array( $in ) ? array_slice( $in, 0, 30 ) : array() as $s ) {
		if ( ! is_array( $s ) ) {
			continue;
		}
		$n  = sanitize_text_field( (string) ( $s['nazov'] ?? '' ) );
		$id = substr( sanitize_key( (string) ( $s['id'] ?? '' ) ), 0, 40 );
		if ( '' === $n ) {
			continue;
		}
		if ( '' === $id || isset( $out[ $id ] ) ) {
			$id = 's' . substr( md5( $n . count( $out ) . microtime() ), 0, 8 );
		}
		$v = array();
		foreach ( (array) ( $s['voz'] ?? array() ) as $k ) {
			if ( is_string( $k ) && preg_match( '/^[A-Z0-9]{1,6}$/', $k ) && count( $v ) < MYTN_MAX_VOZNOV ) {
				$v[] = $k;
			}
		}
		$out[ $id ] = array( 'id' => $id, 'nazov' => mb_substr( $n, 0, 60 ), 'voz' => $v );
	}
	return array_values( $out );
}
