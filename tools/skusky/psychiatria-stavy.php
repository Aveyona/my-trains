<?php
// Skutočné odpovede vyšetrovne pre skúšku okien v hre (moje-depo.mjs LEN=psych): voľná, obsadená, moja a kroky vyšetrenia. Vypíše JSON { meno: stav }.
ob_start();
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
function mytn_psy_vysledok( $u ) { return $GLOBALS['PSY'][ $u ] ?? null; }
require __DIR__ . '/server-zaklad.php';
$MENA = array( 1 => 'Skúšobný hráč', 2 => 'Janko z Púchova', 3 => 'Strojvodca s veľmi dlhým menom zo Spiša', 4 => 'Zuzka' );
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$P = function ( $b, $u = 1 ) { usleep( 2000 ); $GLOBALS['UID'] = $u; $r = mytn_psych_rest( new WP_REST_Request( $b ) ); if ( is_wp_error( $r ) ) { fwrite( STDERR, $r->m . "\n" ); return $r->m; } unset( $r['profil'] ); return $r; };
$t = function ( $u, $ok, $b ) { usleep( 2000 ); $GLOBALS['PSY'][ $u ] = array( 'ok' => $ok, 'b' => $b, 't' => mytn_rv_teraz() ); };
foreach ( array( 1, 2, 3, 4 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 5000000 WHERE user_id = $u" ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => mytn_rv_teraz(), 'data' => '{}' ) ); }
$S = array( 'stav' => array( 'akcia' => 'stav' ) ); $o = array(); $st = fn( $u ) => $P( array( 'akcia' => 'stav' ), $u );
$o['volna'] = $st( 2 ); $P( array( 'akcia' => 'kup', 'budova' => 'pezinok', 'cena' => 3000000 ) ); $o['prazdna'] = $st( 1 );
mytn_psych_predvolaj( 2, mytn_rv_teraz() ); $o['test'] = $st( 2 ); $t( 2, true, 84 ); $o['vyber'] = $st( 2 ); $id = $o['vyber']['moje']['id']; $o['majvyber'] = $st( 1 );
$P( array( 'akcia' => 'otazky', 'id' => $id, 'q' => array( 1, 2, 8 ) ) ); $o['otazky'] = $st( 2 ); $p = mytn_psych_data( mytn_psych_vys( $id ) )['p'];
$P( array( 'akcia' => 'odpovede', 'id' => $id, 'o' => array_map( fn( $i ) => array_search( $i < 2 ? 2 : 1, $p[ $i ], true ), array( 0, 1, 2 ) ) ), 2 ); $o['rozhod'] = $st( 2 ); $o['majrozhod'] = $st( 1 );
$P( array( 'akcia' => 'zamietni', 'id' => $id ) ); $o['opak'] = $st( 2 ); $wpdb->query( 'UPDATE wp_mytn_vysetrenia SET od = 5' ); $t( 2, true, 91 ); $o['hotovo'] = $st( 2 );
$P( array( 'akcia' => 'pozvi', 'komu' => 3 ) ); $o['pozvanka'] = $st( 3 );
ob_end_clean();
echo json_encode( $o );
