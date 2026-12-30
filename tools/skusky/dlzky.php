<?php
/** Zmestia sa najdlhšie údaje do krátkych stĺpcov aj na hostingu so serialize_precision 100? Zápis, ktorý sa nezmestí, databáza celý odmietne. php tools/skusky/dlzky.php */
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/nicenie.php';
require_once MYTN_DIR . 'includes/autovlak.php';
mytn_misie_install(); mytn_nicenie_install(); mytn_av_install();
$t = 1798640000123;
$d = array( 'prace' => 12, 'sk' => array( 1200, 100, 100 ), 'vm' => 100, 'bez' => $t, 'vl' => 'korytnica-kupele-4', 'va' => 3, 'ob' => 'narocna', 'na' => 2.1, 'noc' => $t, 'pm' => 'papier:ruzomberok,zilina', 'st' => 1, 'kr' => 31 );
$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'druh' => 'naklad', 'zac' => 1, 'ciel' => 2, 'data' => wp_json_encode( $d ) ) );
for ( $i = 1; $i <= 6; $i++ ) { $d['stal'][] = array( $t, $t ); }
over( 'nočná misia so šiestimi zamknutými prestávkami sa dá dokončiť', 1, (int) $wpdb->update( 'wp_mytn_misie', array( 'data' => wp_json_encode( array( 'nz' => 1, 'h' => array( 198, 86400, 2000 ) ) + $d ) ), array( 'id' => 1 ) ) );
$f = -12.339999999999999857891452847979962825775146484375;
over( 'zásah kanónom', 1, (int) $wpdb->insert( 'wp_mytn_kanon', array( 'cas' => $t, 'kto' => 1, 'ciel' => 'h1', 'data' => wp_json_encode( array_merge( array( 80 ), array_fill( 0, 7, $f ) ) ) ) ) );
over( 'zrážka vlaku s autom', 1, (int) $wpdb->insert( 'wp_mytn_autovlak', array( 'cas' => $t, 'auto' => 1, 'data' => wp_json_encode( array( 'x' => $f, 'y' => $f, 'k' => 22, 'c' => 16777215, 'a' => $f, 'h' => 9973, 'r' => $f, 'sm' => array( $f, $f ), 'os' => array( $f, $f ), 'vlakvin' => 1 ) ) ) ) );
echo $zle ? "ZLE\n" : "bez chýb\n";
exit( $zle ? 1 : 0 );
