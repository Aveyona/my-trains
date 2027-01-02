<?php
/**
 * Oblaky na spoločnej mape počasia, stránka administrácie My Trains (platí aj pre My Planes). Len číta zoznam data/oblaky.json,
 * ktorý vyrába tools/oblaky/zoznam.mjs zo src/oblaky-druhy.js, a náhľady modelov assets/oblaky/ (tools/oblaky/nahlady.mjs).
 * Počasie sa tu nenastavuje: hra oblaky skladá sama zo skutočnej predpovede alebo zo zvoleného počasia.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function mytn_oblaky() {
	$f = MYTN_DIR . 'data/oblaky.json';
	$D = is_file( $f ) ? json_decode( (string) file_get_contents( $f ), true ) : array(); // phpcs:ignore WordPress.WP.AlternativeFunctions -- vlastný súbor doplnku
	$L = array_filter( is_array( $D['oblaky'] ?? null ) ? $D['oblaky'] : array(), fn( $q ) => is_array( $q ) && ! empty( $q['n'] ) );
	uasort( $L, fn( $a, $b ) => (int) ( $a['c'] ?? 0 ) <=> (int) ( $b['c'] ?? 0 ) );
	return array( 'skupiny' => is_array( $D['skupiny'] ?? null ) ? $D['skupiny'] : array(), 'oblaky' => $L );
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Oblaky', 'Oblaky', 'manage_options', 'my-trains-oblaky', 'mytn_admin_oblaky' );
} );

function mytn_admin_oblaky() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$D   = mytn_oblaky();
	$km  = fn( $m ) => str_replace( '.', ',', (string) round( $m / 1000, 1 ) );
	$zr  = array( 'žiadne', 'mrholenie', 'dážď alebo sneh', 'lejak, blesky, krúpy' );
	$obr = function ( $id, $p, $n ) {
		$f = 'assets/oblaky/' . sanitize_file_name( $id . '-' . $p . '.jpg' );
		return is_file( MYTN_DIR . $f ) ? '<img src="' . esc_url( MYTN_URL . $f ) . '" alt="' . esc_attr( $n ) . '" width="240" height="135" loading="lazy" style="display:block;border-radius:4px">' : '';
	};
	echo '<div class="wrap"><h1>Oblaky</h1><p style="max-width:1000px">Druhy oblakov na spoločnej mape počasia. Vidia ich rušňovodiči aj piloti, lebo mapa a počasie sú spoločné. Počasie sa tu nenastavuje: hra oblaky skladá sama zo skutočnej predpovede, v My Planes aj zo zvoleného počasia. Výšky sú približné, v kilometroch nad morom.</p>';
	if ( ! $D['oblaky'] ) {
		echo '<p>Zoznam oblakov v tejto verzii hry nie je.</p></div>';
		return;
	}
	foreach ( $D['skupiny'] as $sk => $nadpis ) {
		$G = array_filter( $D['oblaky'], fn( $q ) => ( $q['sk'] ?? '' ) === $sk );
		if ( ! $G ) {
			continue;
		}
		echo '<h2>' . esc_html( $nadpis ) . ' (' . count( $G ) . ')</h2><table class="widefat striped" style="max-width:1250px"><thead><tr><th style="width:36px">Č.</th><th style="width:250px">Zďaleka</th><th style="width:250px">Zblízka</th><th style="width:17%">Oblak</th><th>Ako vyzerá a čo znamená</th></tr></thead><tbody>';
		foreach ( $G as $id => $q ) {
			$v = array_map( 'floatval', (array) ( $q['vys'] ?? array() ) ) + array( 0, 0, 0 );
			echo '<tr><td>' . (int) ( $q['c'] ?? 0 ) . '</td><td>' . $obr( $id, 'dalej', $q['n'] ) . '</td><td>' . $obr( $id, 'blizko', $q['n'] ) . '</td>'; // phpcs:ignore WordPress.Security.EscapeOutput -- obrázok je zložený vyššie z ošetrených častí
			echo '<td><b>' . esc_html( $q['n'] ) . '</b><br><i>' . esc_html( $q['lat'] ?? '' ) . '</i><br><br>Spodok ' . esc_html( $km( $v[0] ) . ' až ' . $km( $v[1] ) ) . ' km<br>Vrch najviac ' . esc_html( $km( $v[2] ) ) . ' km<br>Zrážky: ' . esc_html( $zr[ (int) ( $q['zr'] ?? 0 ) ] ?? $zr[0] ) . '</td>';
			echo '<td>' . esc_html( $q['opis'] ?? '' ) . '<br><br><b>Zblízka:</b> ' . esc_html( $q['blizko'] ?? '' ) . '<br><br><b>Pre pilota:</b> ' . esc_html( $q['let'] ?? '' ) . '</td></tr>';
		}
		echo '</tbody></table>';
	}
	echo '</div>';
}
