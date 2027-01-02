<?php
/** My Trains: poradie a skupiny v ponuke administrácie. Stránka, ktorú zoznam nepozná, sa pridá na koniec skupiny Hra. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_PONUKA = array(
	''                  => array( '' ),
	'Hráči'             => array( 'teraz', 'rusnovodici', 'statistika', 'navstevnost', 'oznamy', 'vysielacka', 'hermes' ),
	'Peniaze a majetok' => array( 'peniaze', 'banka', 'centrala', 'obchod', 'akcie', 'ekonomika', 'vlastnictvo', 'pozemky', 'futbal', 'garaz', 'kanon' ),
	'Mapa'              => array( 'editor', 'stanice', 'kontrola', 'historia', 'mapy' ),
	'Hra'               => array( 'chyby', 'misie', 'misie-dna', 'modely', 'zvierata', 'dennik', 'ochrana', 'plan' ),
);

/** Čo čaká na rozhodnutie správcu: stránka => array( počet, text s počtom ). Bez čakajúcich je prázdne. */
function mytn_caka_spravca() {
	$z = mytn_znacky_caka();
	$r = (int) mytn_rv_zoznam( true );
	$b = mytn_cb_caka();
	$f = function_exists( 'mytn_zap_chyba' ) ? mytn_zap_chyba() : 0;
	return array_filter( array(
		'my-trains-garaz'       => $z ? array( $z, $z . ' ' . mytn_st_tvar( $z, array( 'značka na vozidlo čaká', 'značky na vozidlá čakajú', 'značiek na vozidlá čaká' ) ) . ' na schválenie' ) : null,
		'my-trains-rusnovodici' => $r ? array( $r, $r . ' ' . mytn_st_tvar( $r, array( 'žiadosť rušňovodiča čaká', 'žiadosti rušňovodičov čakajú', 'žiadostí rušňovodičov čaká' ) ) . ' na odpoveď' ) : null,
		'my-trains-centrala'    => $b ? array( $b, $b . ' ' . mytn_st_tvar( $b, array( 'označená transakcia čaká', 'označené transakcie čakajú', 'označených transakcií čaká' ) ) . ' na posúdenie' ) : null,
		'my-trains-futbal'      => $f ? array( $f, $f . ' ' . mytn_st_tvar( $f, array( 'futbalový zápas čaká', 'futbalové zápasy čakajú', 'futbalových zápasov čaká' ) ) . ' na výsledok' ) : null,
	) );
}

add_action( 'admin_menu', function () { // súčet aj pri hlavnej položke, aby ho bolo vidno mimo stránok My Trains
	global $menu;
	$n = current_user_can( 'manage_options' ) ? array_sum( array_column( mytn_caka_spravca(), 0 ) ) : 0;
	foreach ( $n ? (array) $menu : array() as $i => $q ) {
		if ( 'my-trains' === ( $q[2] ?? '' ) ) {
			$menu[ $i ][0] .= ' <span class="awaiting-mod">' . (int) $n . '</span>'; // phpcs:ignore WordPress.WP.GlobalVariablesOverride
		}
	}
}, 998 );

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
