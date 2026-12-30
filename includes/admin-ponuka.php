<?php
/** My Trains: poradie a skupiny v ponuke administrácie. Stránka, ktorú zoznam nepozná, sa pridá na koniec skupiny Hra. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PONUKA = array(
	''                  => array( '' ),
	'Hráči'             => array( 'teraz', 'rusnovodici', 'statistika', 'oznamy', 'vysielacka' ),
	'Peniaze a majetok' => array( 'peniaze', 'akcie', 'ekonomika', 'vlastnictvo', 'pozemky', 'garaz' ),
	'Mapa'              => array( 'editor', 'stanice', 'kontrola', 'historia', 'mapy' ),
	'Hra'               => array( 'chyby', 'misie', 'modely', 'dennik', 'plan' ),
);

add_action( 'admin_menu', function () {
	global $submenu;
	if ( empty( $submenu['my-trains'] ) ) {
		return;
	}
	$S = array();
	foreach ( $submenu['my-trains'] as $q ) {
		$S[ (string) preg_replace( '/^my-trains-?/', '', $q[2] ) ] = $q;
	}
	$o = array();
	foreach ( MYTN_PONUKA as $n => $L ) {
		$G = array_filter( array_map( fn( $k ) => $S[ $k ] ?? null, $L ) );
		$S = array_diff_key( $S, array_flip( $L ) );
		$G = array_values( 'Hra' === $n ? array_merge( $G, array_values( $S ) ) : $G );
		if ( $G && $n ) { // nadpis skupiny kreslí štýl nad jej prvou položkou
			$G[0][4] = trim( ( $G[0][4] ?? '' ) . ' mytn-sk mytn-sk-' . sanitize_title( $n ) );
		}
		$o = array_merge( $o, $G );
	}
	$submenu['my-trains'] = $o; // phpcs:ignore WordPress.WP.GlobalVariablesOverride -- iné poradie WordPress pri podstránkach nevie
}, 999 );

add_action( 'admin_head', function () {
	echo '<style>#adminmenu .mytn-sk::before{display:block;padding:12px 12px 3px;font-size:11px;font-weight:600;color:#a7aaad}#adminmenu a.mytn-sk::before{content:none!important}';
	foreach ( array_keys( MYTN_PONUKA ) as $n ) {
		echo $n ? '#adminmenu li.mytn-sk-' . esc_attr( sanitize_title( $n ) ) . '::before{content:"' . esc_html( $n ) . '"}' : '';
	}
	echo '</style>';
} );
