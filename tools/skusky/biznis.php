<?php
// Prehľad Môj biznis na serveri: zaplatené, zarobené, predaj, návratnosť a príjem podľa dní. php tools/skusky/biznis.php
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vlastnictvo.php';
$t = time(); $den = 86400;
over( 'bez majetku', array( array(), 14, 0 ), array( mytn_biznis( 1 )['maj'], count( mytn_biznis( 1 )['dni'] ), mytn_biznis( 1 )['spolu']['plat'] ) );
$wpdb->insert( 'wp_mytn_pozemky', array( 'user_id' => 1, 'poz' => 'TT2', 'nazov' => 'Depo', 'plat' => 40000, 'cas' => $t - 10 * $den, 'data' => json_encode( array( array( 'i' => 1, 't' => 'kanc', 'x' => 0, 'z' => 0, 'r' => 0, 'c' => 8000 ) ) ) ) );
foreach ( array( 1, 2, 20 ) as $d ) { mytn_pohyb( 1, 500, 'depo', 'Denný príjem', 'depo-1-' . $d ); $wpdb->query( 'UPDATE wp_mytn_pohyby SET cas = ' . ( ( $t - $d * $den ) * 1000 ) . " WHERE raz = 'depo-1-$d'" ); }
mytn_pohyb( 1, 9999, 'depo', 'Predaj depa' );
$c = array_column( mytn_pod_stanice(), 'c', 'n' )['Štrba'];
foreach ( array( 1, 2 ) as $i ) { $wpdb->insert( 'wp_mytn_podiely', array( 'st' => 'Štrba', 'c' => $i, 'user_id' => 1, 'plat' => $c, 'cas' => $t - 5 * $den, 'zar' => 100 ) ); }
$wpdb->insert( 'wp_mytn_sypky', array( 'st' => 'Leopoldov', 'user_id' => 1, 'plat' => 50000, 'cas' => $t - 10 * $den, 'od' => 0, 'zar' => 8000, 'vlaky' => 10 ) );
$wpdb->insert( 'wp_mytn_sypky', array( 'st' => 'Galanta', 'user_id' => 2, 'plat' => 50000, 'cas' => $t, 'od' => 0, 'zar' => 0, 'vlaky' => 0 ) );
mytn_pohyb( 1, 800, 'sypka', 'Odvezené obilie', 'sypka-5' );
$b = mytn_biznis( 1 ); $M = array_column( $b['maj'], null, 'k' );
over( 'depo: cena so stavbou, z pozemku sa nezarába, 70 % pri predaji', array( 48000, 0, 33600, 0, null ), array( $M['depo']['plat'], $M['depo']['zar'], $M['depo']['predaj'], $M['depo']['den'], $M['depo']['vrati'] ) );
over( 'podiel 2 %', array( 2, 2 * $c, 200, 2 * (int) floor( $c * 0.8 ), 40 ), array( $M['stanica']['ks'], $M['stanica']['plat'], $M['stanica']['zar'], $M['stanica']['predaj'], $M['stanica']['den'] ) );
over( 'silo: len moje', array( 10, 8000, 25000, 800, 53 ), array( $M['sypka']['ks'], $M['sypka']['zar'], $M['sypka']['predaj'], $M['sypka']['den'], $M['sypka']['vrati'] ) );
over( 'dni: príjem áno, predaj nie, starší deň nie', array( 1000, 0, 800 ), array( array_sum( array_column( $b['dni'], 1 ) ), array_sum( array_column( $b['dni'], 2 ) ), array_sum( array_column( $b['dni'], 3 ) ) ) );
over( 'súčet zarobeného', 8200, $b['spolu']['zar'] );
foreach ( array( array( -300, 'oprava', '' ), array( -40000, 'depo', '' ), array( 5000, 'jazda', 'jazda-1' ), array( 70, 'stanica', 'stanice-herna-1-x' ), array( 139, 'stanica', 'stanice-1-x' ), array( 7000, 'farma', 'farmy-vsetky-1' ), array( 1000, 'farma', 'farma-1-x' ), array( 100000, 'uvitanie', 'uvitanie-1' ), array( -66, 'kolok', '' ) ) as $q ) { mytn_pohyb( 1, $q[0], $q[1], 'x', $q[2] ); }
$F = mytn_biz_fin( 1 ); $S = array(); foreach ( $F['p'] as $q ) { $S[ $q[1] . ( $q[2] < 0 ? '-' : '+' ) ] = ( $S[ $q[1] . ( $q[2] < 0 ? '-' : '+' ) ] ?? 0 ) + $q[2]; } ksort( $S );
$ma = array( 'bdepo+' => 1500, 'bfarma+' => 1000, 'bherna+' => 70, 'bstanica+' => 139, 'bsypka+' => 800, 'dar+' => 100000, 'jazda+' => 5000, 'kolok-' => -66, 'kupa-' => -40000, 'oprava-' => -300, 'predaj+' => 9999, 'uloha+' => 7000 ); ksort( $ma );
over( 'financie: druhy príjmov a výdavkov za 30 dní', $ma, $S );
over( 'financie: 30 dní a len moje pohyby', array( 30, array() ), array( count( $F['dni'] ), mytn_biz_fin( 2 )['p'] ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
