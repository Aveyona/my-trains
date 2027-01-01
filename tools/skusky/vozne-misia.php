<?php
/** Odpojené vozne na trati: s misiou stoja 10 minút, aj keď hráč odíde, a nezmiznú, bez misie platí 3 a 10 minút, po zmene koľají sa presunú. php tools/skusky/vozne-misia.php */
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'vezie', 'oznamy' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$T = (int) round( microtime( true ) * 1000 ) + 3600000; // hodinu po nahratí koľají
$V = 'wp_mytn_vozne';
$b = mytn_bocne();
$k = array_values( array_filter( $b['k'], fn( $q ) => $q[3] > 300 ) )[0];
$h = array_key_first( $b['trat'] );
$ver = '?ver=' . filemtime( MYTN_DIR . 'assets/siet/index.json' );
$P = array( 'e' => $h, 's' => 50, 'd' => 1, 'x' => $k[4], 'y' => $k[5], 'P' => array( array( $h, 1 ) ), 'voz' => array( 'EAS', 'EAS', 'EAS' ), 'ver' => $ver );
/** vozne staré $vek sekúnd, hráč $km od nich (null = nehrá); vráti trat, posunovac, bocna alebo nic */
$po = function ( $vek, $misia, $km, $zmena = array() ) use ( $wpdb, $V, $P, $T, $h ) {
	foreach ( array( $V, 'wp_mytn_misie', 'wp_mytn_hraci' ) as $t ) { $wpdb->query( "DELETE FROM $t" ); }
	$wpdb->insert( $V, array( 'user_id' => 1, 'cas' => $T - $vek * 1000, 'data' => json_encode( $zmena + $P ) ) );
	if ( $misia ) { $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'stav' => 'ide', 'start' => $T - $vek * 1000 - 60000, 'gvd' => 0, 'druh' => 'osobak', 'zac' => 0, 'ciel' => 1, 'km' => 5, 'plan' => $T, 'data' => '{}' ) ); }
	if ( null !== $km ) { $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $T, 'data' => json_encode( array( 'x' => $P['x'], 'y' => $P['y'] + $km / 111.2, 'v' => 0, 'rus' => '742', 'voz' => array() ) ) ) ); }
	set_transient( 'mytn_posunovac', 0 );
	mytn_posunovac( $T );
	$r = $wpdb->get_var( "SELECT data FROM $V" );
	$d = $r ? json_decode( $r, true ) : null;
	return ! $d ? 'nic' : ( isset( $d['pos'] ) ? 'posunovac' : ( $d['e'] === $h && 50 === (int) $d['s'] ? 'trat' : 'bocna' ) );
};
over( 'bez misie, 4 minúty, hráč ďaleko: odviezli ich', 'bocna', $po( 240, 0, 20 ) );
over( 'bez misie, 4 minúty, hráč pri nich: stoja', 'trat', $po( 240, 0, 0.1 ) );
over( 'bez misie, 11 minút, hráč pri nich: ide posunovač', 'posunovac', $po( 660, 0, 0.1 ) );
over( 'misia, 4 minúty, hráč ďaleko: stoja', 'trat', $po( 240, 1, 20 ) );
over( 'misia, 9 minút, hráč ďaleko: stoja', 'trat', $po( 540, 1, 20 ) );
over( 'misia, 11 minút, hráč pri nich: ide posunovač', 'posunovac', $po( 660, 1, 0.1 ) );
over( 'misia, 11 minút, hráč ďaleko: bočná koľaj', 'bocna', $po( 660, 1, 20 ) );
over( 'misia, hráč prestal hrať: ako bez misie', 'bocna', $po( 240, 1, null ) );
$dlhe = array( 'voz' => array_fill( 0, 200, 'EAS' ) );
over( 'misia, niet kam: stoja', 'trat', $po( 660, 1, 20, $dlhe ) );
over( 'bez misie, niet kam: preč', 'nic', $po( 660, 0, 20, $dlhe ) );
over( 'bočná koľaj, misia, 5 hodín: stoja', 'bocna', $po( 18000, 1, 20, array( 'e' => $k[0], 'P' => array( array( $k[0], 1 ) ) ) ) );
over( 'bočná koľaj, bez misie, 5 hodín: preč', 'nic', $po( 18000, 0, 20, array( 'e' => $k[0], 'P' => array( array( $k[0], 1 ) ) ) ) );
over( 'nové koľaje, nikto pri nich: bočná koľaj', 'bocna', $po( 60, 0, 20, array( 'ver' => '?ver=1' ) ) );
over( 'a dostali novú verziu', $ver, json_decode( $wpdb->get_var( "SELECT data FROM $V" ), true )['ver'] ?? '' );
over( 'nové koľaje, hráč pri nich: počkajú', 'trat', $po( 60, 0, 0.1, array( 'ver' => '?ver=1' ) ) );
echo $zle ? "CHYBY: $zle\n" : "bez chýb\n";
exit( $zle ? 1 : 0 );
