<?php
// Podiely v staniciach na serveri: vyťaženosť z grafikonu, kúpa, 49 %, strop na hráča, zisk raz denne, predaj a zásahy správcu. php tools/skusky/podiely.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX p1 ON wp_mytn_podiely (st, c)' );
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_pod_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$ks = fn( $u, $s ) => (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_podiely WHERE user_id = $u AND st = '$s'" );
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 1000000 WHERE user_id = $u" ); }
$t = microtime( true ); $S = array_column( mytn_pod_stanice(), null, 'n' ); echo 'prvý výpočet ', round( ( microtime( true ) - $t ) * 1000 ), ' ms, staníc ', count( $S ), "\n";
foreach ( array( 'Bratislava hlavná stanica', 'Štrba', 'Polomka', 'Bacúch' ) as $s ) { echo $s, ' ', json_encode( $S[ $s ] ), "\n"; }
$B = 'Štrba'; $c = $S[ $B ]['c'];
over( 'zlá cena', true, str_contains( $P( array( 'akcia' => 'kup', 'st' => $B, 'ks' => 5, 'cena' => 1 ) ), 'Potvrď kúpu znova' ) );
over( 'neznáma stanica', 'Táto stanica nie je v ponuke.', $P( array( 'akcia' => 'kup', 'st' => 'Nikde', 'ks' => 5, 'cena' => 1 ) ) );
$r = $P( array( 'akcia' => 'kup', 'st' => $B, 'ks' => 20, 'cena' => 20 * $c ) );
over( 'kúpa 20 %', array( 20, 1000000 - 20 * $c ), array( $r['ja'][0]['ks'] ?? $r, $ma() ) );
over( 'viac než 20 % nejde a nič sa nestrhne', array( 'Jeden hráč môže mať najviac 20 % jednej stanice.', 20, 1000000 - 20 * $c ), array( $P( array( 'akcia' => 'kup', 'st' => $B, 'ks' => 1, 'cena' => $c ) ), $ks( 1, $B ), $ma() ) );
$P( array( 'akcia' => 'kup', 'st' => $B, 'ks' => 20, 'cena' => 20 * $c ), 2 );
over( 'cez 49 % nejde', array( 'Voľných je už len 9 %. Nič sme ti nestrhli.', 0, 1000000 ), array( $P( array( 'akcia' => 'kup', 'st' => $B, 'ks' => 10, 'cena' => 10 * $c ), 3 ), $ks( 3, $B ), $ma( 3 ) ) );
$P( array( 'akcia' => 'kup', 'st' => $B, 'ks' => 9, 'cena' => 9 * $c ), 3 );
over( 'spolu presne 49 %', 49, mytn_pod_stav( 1, $B )['maj'][0][1] + mytn_pod_stav( 1, $B )['maj'][1][1] + mytn_pod_stav( 1, $B )['maj'][2][1] );
over( 'potom vypredané', 'Všetky podiely tejto stanice sú predané. Nič sme ti nestrhli.', $P( array( 'akcia' => 'kup', 'st' => $B, 'ks' => 1, 'cena' => $c ), 3 ) );
over( 'v deň kúpy nezarába', 0, mytn_pod_prijem( 1 ) );
$wpdb->query( 'UPDATE wp_mytn_podiely SET cas = cas - 172800' );
$S = array_column( mytn_pod_stanice(), null, 'n' );
$z = mytn_pod_prijem( 1 );
over( 'zisk za včerajšok je 20 % zisku stanice', true, abs( $z - $S[ $B ]['y'] * 0.2 ) <= 1 );
over( 'druhá výplata v ten istý deň nie je', 0, mytn_pod_prijem( 1 ) );
over( 'prehľad: percentá a zárobok', array( 20, $z ), array_values( array_map( fn( $r ) => array( (int) $r->ks, (int) $r->zar ), array_filter( mytn_pod_prehlad(), fn( $r ) => 1 === (int) $r->user_id ) ) )[0] );
$e = 5 * (int) floor( $c * 0.8 ); $pred = $ma();
over( 'predaj za inú cenu', true, str_contains( $P( array( 'akcia' => 'predaj', 'st' => $B, 'ks' => 5, 'cena' => $e + 1 ) ), 'Potvrď predaj znova' ) );
$P( array( 'akcia' => 'predaj', 'st' => $B, 'ks' => 5, 'cena' => $e ) );
over( 'predaj 5 % za 80 %', array( 15, $pred + $e ), array( $ks( 1, $B ), $ma() ) );
over( 'viac než mám nepredám', 'Toľko percent tejto stanice nemáš.', $P( array( 'akcia' => 'predaj', 'st' => $B, 'ks' => 16, 'cena' => 1 ) ) );
$OPT['mytn_podiely_nast'] = array( 'navrat' => 1000 );
over( 'na zdražení sa nedá zarobiť', (int) floor( $c * 0.8 ), mytn_pod_stav( 1 )['ja'][0]['vykup'][0] ); unset( $OPT['mytn_podiely_nast'] );
$now = time() * 1000; $i = array_search( $B, array_column( mytn_stanice_siet(), 0 ), true );
foreach ( range( 1, 5 ) as $x ) { $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 2, 'druh' => 'osobak', 'zac' => 1, 'ciel' => $i, 'km' => 5, 'plan' => 0, 'start' => 0, 'koniec' => mytn_polnoc( 1 ) + 1000, 'peniaze' => 0, 'xp' => 0, 'gvd' => 0, 'data' => '{}', 'stav' => 'hotova' ) ); }
unset( $OPT['mytn_pod_vcera'] ); $y = array_column( mytn_pod_stanice(), null, 'n' )[ $B ];
over( 'zastavenia hráča sa rátajú najviac trikrát', array( 3, $S[ $B ]['y'] + 60 ), array( $y['h'], $y['y'] ) );
over( 'odobratie s náhradou', array( array( 5, 5 * $c ), 4 ), array( mytn_pod_admin_odober( $B, 3, 5, true ), $ks( 3, $B ) ) );
over( 'prevod', array( 4, 24 ), array( function_exists( 'get_userdata' ) && get_userdata( 2 ) ? mytn_pod_admin_prevod( $B, 3, 2, 9 ) : 'nedá sa skúsiť', $ks( 2, $B ) ) );
echo $zle ? "ZLE: $zle\n" : "všetko ok\n"; exit( $zle ? 1 : 0 );
