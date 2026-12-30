<?php
/** Desať misií cez vysielačku na serveri: odmena, najkratší čas, splnenie počas jazdy a zdržanie, ktoré sa neráta ako meškanie. php tools/skusky/radio-misie.php (treba pdo_sqlite) */
require __DIR__ . '/server-zaklad.php';
$js = file_get_contents( MYTN_DIR . 'src/udalosti.js' );
// úlohy zapísané naraz pre viac čísel ([1, 2, 3].map((i) => ['kahan' + i, {…}])) rozpíš na samostatné riadky
preg_match_all( "/\[([\d, ]+)\]\.map\(\(i\) => \['(\w+)' \+ i, (\{.*\})\]\)/", $js, $hr, PREG_SET_ORDER );
foreach ( $hr as $h ) {
	foreach ( explode( ',', $h[1] ) as $c ) {
		$js .= "\n  " . $h[2] . trim( $c ) . ': ' . $h[3];
	}
}
$i = array_key_first( $st );
foreach ( MYTN_RADIO_MISIE as $k => $r ) {
	$o = MYTN_UDALOSTI[ $k ];
	preg_match( "/^  $k: \{.*$/m", $js, $m );
	preg_match( '/eur: (\d+), xp: (\d+), body: (\d+)/', $m[0] ?? '', $e );
	over( "$k, odmena rovnaká v hre aj na serveri", array( $o[1], $o[0], $o[2] ), array_map( 'intval', array_slice( $e, 1 ) ) );
	over( "$k, zdržanie rovnaké v hre aj na serveri", (bool) $r[1], ! str_contains( $m[0], 'bezc: 1' ) );
	foreach ( array( 'hraci', 'misie', 'profil' ) as $t ) { $wpdb->query( "DELETE FROM wp_mytn_$t" ); }
	unset( $META[1] );
	$now = (int) round( microtime( true ) * 1000 );
	$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'stav' => 'ide', 'druh' => 'osobak', 'zac' => $i, 'ciel' => $i, 'km' => 1, 'xp' => 1, 'peniaze' => 1, 'start' => $now, 'plan' => 1000, 'gvd' => 0, 'data' => '{}' ) );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $now, 'data' => json_encode( array( 'x' => $st[ $i ][1] / 1e7, 'y' => $st[ $i ][2] / 1e7, 'v' => 25 ) ) ) );
	rest( array( 'akcia' => 'udalostzac', 'typ' => $k, 'st' => -1 ) );
	over( "$k, hneď po prijatí sa nedá započítať", true, is_wp_error( rest( array( 'akcia' => 'udalost', 'typ' => $k ) ) ) );
	$s = json_decode( $META[1]['mytn_udalost'], true );
	$s['t'] -= 600;
	$META[1]['mytn_udalost'] = json_encode( $s );
	$a = rest( array( 'akcia' => 'udalost', 'typ' => $k ) );
	over( "$k, pri 90 km/h", (bool) $r[0], ! is_wp_error( $a ) );
	if ( is_wp_error( $a ) ) { $wpdb->query( "UPDATE wp_mytn_hraci SET data = '" . json_encode( array( 'x' => $st[ $i ][1] / 1e7, 'y' => $st[ $i ][2] / 1e7, 'v' => 0 ) ) . "'" ); $a = rest( array( 'akcia' => 'udalost', 'typ' => $k ) ); }
	over( "$k, odmena", array( $o[1], $o[0] ), is_wp_error( $a ) ? $a->get_error_message() : array( $a['peniaze'], $a['xp'] ) );
	over( "$k, posun cieľa", 1000 + 180000 * $r[1], (int) $wpdb->get_var( 'SELECT plan FROM wp_mytn_misie' ) );
	over( "$k, druhý raz nič", true, is_wp_error( rest( array( 'akcia' => 'udalost', 'typ' => $k ) ) ) );
}
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
