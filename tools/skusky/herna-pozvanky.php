<?php
// Čo potrebujú pozvánky k rulete v skúškach herna.php a herna-rest.php: funkcie z vezie.php (bez mytn_cestujuci_kde, polohu si skúšky určujú samy) a stlmenia z vysielacka.php.
foreach ( array( 'vezie.php' => array( 'mytn_vezie_vsetci', 'mytn_vezie_kde' ), 'vysielacka.php' => array( 'mytn_vys_stlmeni' ) ) as $s => $F ) {
	foreach ( $F as $f ) {
		if ( ! function_exists( $f ) ) {
			preg_match( '/^function ' . $f . '\(.*?^}/ms', file_get_contents( MYTN_DIR . 'includes/' . $s ), $m );
			eval( $m[0] );
		}
	}
}
