<?php
// Rebríček najbohatších hráčov na serveri: bohatstvo, denný príjem, poradie, majetok, dlh, skúšobné účty a kúpele. php tools/skusky/bohati.php
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vlastnictvo.php';
mytn_vlast_install();
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_users (ID INTEGER PRIMARY KEY)' );
$OPT['mytn_testeri'] = array( 9 ); $MENA = array( 1 => 'Janko', 2 => 'jozo@example.com', 3 => 'Zuzka' );
foreach ( array( 1 => 100000, 2 => 500000, 3 => 40000, 8 => 7, 9 => 9000000 ) as $u => $e ) { 8 === $u || $wpdb->query( "INSERT OR IGNORE INTO wp_users VALUES ($u)" ); $wpdb->query( "INSERT OR REPLACE INTO wp_mytn_profil (user_id, druhy, peniaze, xp, misie, km) VALUES ($u, '{}', $e, 5000, 12, 900)" ); }
$pred = time() - 10 * 86400;
$wpdb->insert( mytn_poz_tab(), array( 'user_id' => 1, 'druh' => 'depo', 'poz' => array_key_first( mytn_poz_miesta() ), 'nazov' => 'Depo Janka', 'plat' => 40000, 'data' => '[{"i":1,"t":"bunker","c":150000}]', 'cas' => $pred, 'rev' => 1, 'skry' => 0 ) );
$wpdb->insert( 'wp_mytn_pohyby', array( 'user_id' => 1, 'cas' => ( time() - 86400 ) * 1000, 'druh' => 'depo', 'suma' => 5000, 'popis' => '', 'raz' => 'depo-1-x' ) );
foreach ( array( 1, 2, 3 ) as $c ) { $wpdb->insert( mytn_pod_tab(), array( 'st' => 'Žilina', 'c' => $c, 'user_id' => 1, 'plat' => 10000, 'cas' => $pred, 'zar' => 1000 ) ); }
$wpdb->insert( mytn_syp_tab(), array( 'st' => 'Leopoldov', 'user_id' => 2, 'plat' => 50000, 'cas' => $pred, 'zar' => 8000, 'vlaky' => 5, 'od' => $pred ) );
$wpdb->insert( mytn_prm_tab(), array( 'podnik' => 'ladce', 'user_id' => 1, 'plat' => 250000, 'cas' => $pred, 'zar' => 90000, 'vlaky' => 9, 'od' => $pred ) );
$kup = function_exists( 'mytn_kup_tab' ); update_option( 'mytn_korytnica_zap', 0 ); // kúpele Korytnica sú samostatná časť
$kup && $wpdb->insert( mytn_kup_tab(), array( 'user_id' => 1, 'plat' => 500000, 'cas' => $pred, 'zar' => 0, 'vlaky' => 0 ) );
foreach ( array( 700, 300 ) as $c ) { $wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 3, 'rusen' => 0, 'typ' => 'BDS', 'cena' => $c, 'cas' => 1, 'data' => '{}' ) ); }
$wpdb->insert( mytn_banka_tab(), array( 'user_id' => 2, 'aktivna' => 2, 'suma' => 450000, 'dni' => 30, 'splatka' => 1, 'istina' => 440000, 'dlzne' => 1000, 'den' => mytn_ms_datum( mytn_polnoc() ) ) );
foreach ( array( array( 2, 'jazda', 70000 ), array( 2, 'spravca', 999999 ), array( 2, 'oprava', -7000 ), array( 3, 'jazda', 700 ) ) as $q ) { $wpdb->insert( 'wp_mytn_pohyby', array( 'user_id' => $q[0], 'cas' => mytn_polnoc( 1 ) + 5, 'druh' => $q[1], 'suma' => $q[2], 'popis' => '', 'raz' => null ) ); }

$r = mytn_bohati( 3 ); $H = array_column( $r['l'], null, 'm' );
over( 'len skutoční hráči bez skúšobných a zmazaných', array( 3, 3 ), array( $r['n'], count( $r['l'] ) ) );
over( 'mená bez e-mailu', array( 'Janko', 'Zuzka', 'jozo' ), ( function ( $k ) { sort( $k ); return $k; } )( array_keys( $H ) ) );
over( 'poradie podľa bohatstva', array( 1, 2, 3 ), array( $H['Janko']['pb'], $H['jozo']['pb'], $H['Zuzka']['pb'] ) );
over( 'bohatstvo: účet, majetok, dlh', array( 570000 + ( $kup ? 500000 : 0 ), 470000 + ( $kup ? 500000 : 0 ), 109000, 59000, 50000 ), array( $H['Janko']['b'], $H['Janko']['h'], $H['jozo']['b'], $H['jozo']['u'], $H['jozo']['h'] ) );
$n = mytn_banka_nast(); over( 'príjem ako v banke, bez darov, s opravou', array( mytn_banka_prijem( 1, $n ), mytn_banka_prijem( 2, $n ), 9000, 1 ), array( $H['Janko']['d'], $H['jozo']['d'], $H['jozo']['d'], $H['jozo']['pd'] ) );
$O = array_column( $H['Janko']['o'], null, 0 );
over( 'majetok Janka', array( array( 'depo', 'Depo Janka', 190000, 500 ), array( 'stanica', 'Žilina', 3, 30000, 300 ), 9000 ), array( array( 'depo', $O['depo'][1], $O['depo'][4], $O['depo'][5] ), array( 'stanica', $O['stanica'][1], $O['stanica'][3], $O['stanica'][4], $O['stanica'][5] ), $O['priemysel'][5] ) );
$kup && over( 'vypnuté kúpele cudzí nevidí, majiteľ áno', array( false, true ), array( isset( $O['kupele'] ), in_array( 'kupele', array_column( array_column( mytn_bohati( 1 )['l'], null, 'm' )['Janko']['o'], 0 ), true ) ) );
over( 'bunker, dlh ani číslo hráča von nejdú', array( false, array( 'm', 'ja', 'ur', 'o', 'b', 'u', 'h', 'd', 'misie', 'km', 'pd', 'pb' ) ), array( str_contains( strtolower( json_encode( $r ) ), 'bunker' ), array_keys( $r['l'][0] ) ) );
over( 'vozidlá spolu', array( 'vozidlo', 2, 1000 ), array( $H['Zuzka']['o'][0][0], $H['Zuzka']['o'][0][3], $H['Zuzka']['o'][0][4] ) );
over( 'moje je len jedno', array( 'Zuzka' ), array_values( array_column( array_filter( $r['l'], fn( $q ) => $q['ja'] ), 'm' ) ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 5000000 WHERE user_id = 3' ); over( 'poradie sa päť minút neráta znova', 3, array_column( mytn_bohati( 3 )['l'], null, 'm' )['Zuzka']['pb'] );
delete_transient( 'mytn_bohati' ); over( 'potom áno', 1, array_column( mytn_bohati( 3 )['l'], null, 'm' )['Zuzka']['pb'] );
for ( $u = 20; $u < 60; $u++ ) { $wpdb->query( "INSERT INTO wp_users VALUES ($u)" ); $wpdb->query( "INSERT INTO wp_mytn_profil (user_id, druhy, peniaze, xp, misie, km) VALUES ($u, '{}', " . ( 9000000 + $u ) . ', 1, 1, 1)' ); }
delete_transient( 'mytn_bohati' ); $r = mytn_bohati( 1 ); $j = array_values( array_filter( $r['l'], fn( $q ) => $q['ja'] ) )[0]; over( 'kto je mimo prvých 30, vidí svoje miesto aj majetok', array( 43, 42, $kup ? 4 : 3 ), array( $r['n'], $j['pb'], count( $j['o'] ) ) );
over( 'skúšobný účet vidí rebríček bez seba', 0, count( array_filter( mytn_bohati( 9 )['l'], fn( $q ) => $q['ja'] ) ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
