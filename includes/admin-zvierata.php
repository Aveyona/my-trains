<?php
/**
 * Zvieratá a vtáky v hre, spoločná stránka administrácie My Trains aj My Planes. Len číta zoznam data/zvierata.json:
 * kľúč druhu (rovnaký ako v hre) => n názov, sk skupina (zver, hosp, vtak), hry (vlaky, lietadla), nepovinne kde = kde ho hráč stretne, noc = 1 len v noci, zap = 0 pripravuje sa.
 * Zoznam dopĺňa ten, kto druh do hry pridá. Skúška tools/skusky/planes-admin.py stráži, aby v ňom nechýbal druh, ktorý hra pozná.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ZV_SKUPINY = array( 'zver' => 'Lesná a poľná zver', 'hosp' => 'Hospodárske a domáce zvieratá', 'vtak' => 'Vtáky' );
const MYTN_ZV_HRY     = array( 'vlaky' => 'My Trains', 'lietadla' => 'My Planes' );

function mytn_zvierata() {
	$f = MYTN_DIR . 'data/zvierata.json';
	$L = is_file( $f ) ? json_decode( (string) file_get_contents( $f ), true ) : array(); // phpcs:ignore WordPress.WP.AlternativeFunctions -- vlastný súbor doplnku
	return array_filter( is_array( $L ) ? $L : array(), fn( $q ) => is_array( $q ) && ! empty( $q['n'] ) );
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Zvieratá a vtáky', 'Zvieratá a vtáky', 'manage_options', 'my-trains-zvierata', 'mytn_admin_zvierata' );
} );

function mytn_admin_zvierata() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$L = mytn_zvierata();
	echo '<div class="wrap"><h1>Zvieratá a vtáky</h1><p style="max-width:900px">Druhy, ktoré žijú na mape. Mapa je spoločná, preto ich vidia rušňovodiči aj piloti. Na telefóne sa pre plynulosť nekreslia všetky.</p>';
	if ( ! $L ) {
		echo '<p>Zoznam zvierat v tejto verzii hry nie je.</p></div>';
		return;
	}
	foreach ( MYTN_ZV_SKUPINY as $sk => $nadpis ) {
		$G = array_filter( $L, fn( $q ) => ( isset( MYTN_ZV_SKUPINY[ $q['sk'] ?? '' ] ) ? $q['sk'] : 'zver' ) === $sk );
		if ( ! $G ) {
			continue;
		}
		uasort( $G, fn( $a, $b ) => strcasecmp( remove_accents( $a['n'] ), remove_accents( $b['n'] ) ) );
		echo '<h2>' . esc_html( $nadpis ) . ' (' . count( $G ) . ')</h2><table class="widefat striped" style="max-width:900px"><thead><tr><th style="width:26%">Druh</th><th>Kde ho stretneš</th><th style="width:22%">V hre</th><th style="width:16%">Stav</th></tr></thead><tbody>';
		foreach ( $G as $q ) {
			$hry = array_intersect_key( MYTN_ZV_HRY, array_flip( (array) ( $q['hry'] ?? array_keys( MYTN_ZV_HRY ) ) ) );
			echo '<tr><td><b>' . esc_html( $q['n'] ) . '</b></td><td>' . esc_html( trim( ( $q['kde'] ?? '' ) . ( empty( $q['noc'] ) ? '' : ' Len v noci.' ) ) ?: '–' ) . '</td><td>' . esc_html( implode( ', ', $hry ) ) . '</td><td>' . ( isset( $q['zap'] ) && ! $q['zap'] ? 'Pripravuje sa' : '<span style="color:#008a20">V hre</span>' ) . '</td></tr>';
		}
		echo '</tbody></table>';
	}
	echo '</div>';
}
