<?php
// Obilné silá hráčov na serveri: kúpa, strop, zárobok za odvezený vlak cez skutočnú misiu, zásoba a dopĺňanie, predaj, zásahy správcu. php tools/skusky/sypky.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX s1 ON wp_mytn_sypky (st)' ); $wpdb->query( 'CREATE UNIQUE INDEX s2 ON wp_mytn_sypky_jazdy (misia)' ); $wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_syp_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 1000000, xp = 100000, misie = 100 WHERE user_id = $u" ); }
$m = mytn_syp_miesta(); $men = array_column( $st, 0 );
over( 'síl je 12 a všetky stanice sú v sieti', array( 12, array() ), array( count( $m['s'] ), array_values( array_diff( array_merge( array_keys( $m['s'] ), $m['v'] ), $men ) ) ) );
$S = 'Leopoldov'; $k = array( 'akcia' => 'kup', 'st' => $S, 'cena' => 50000 );
over( 'iná cena', true, str_contains( $P( array( 'cena' => 1 ) + $k ), 'Potvrď' ) );
over( 'neznáme silo', 'Toto silo nie je v ponuke.', $P( array( 'st' => 'Štrba' ) + $k ) );
$r = $P( $k );
over( 'kúpa: plné silo a 50 000 €', array( 3, 950000 ), array( $r['ja'][0]['z'] ?? $r, $ma() ) );
over( 'druhý hráč to isté nekúpi', array( 'Toto silo práve kúpil iný hráč, nič sme ti nestrhli.', 1000000 ), array( $P( $k, 2 ), $ma( 2 ) ) );
$P( array( 'st' => 'Galanta' ) + $k );
over( 'tretie silo nejde', array( 'Jeden hráč môže mať najviac 2 silá.', 900000 ), array( $P( array( 'st' => 'Malacky' ) + $k ), $ma() ) );

// údaj do misie: len náklad, len obilie, len zo sila a len tam, kde sa vykladá
$z = array_search( $S, $men, true ); $c = array_search( 'Trnava', $men, true ); $x = array_search( 'Štrba', $men, true );
over( 'náklad obilia sa zapíše len správne', array( array( 'sypka' => $S ), array(), array(), array(), array() ), array( mytn_syp_misia( 'naklad', 'obilie', $z, $c ), mytn_syp_misia( 'naklad', 'uhlie', $z, $c ), mytn_syp_misia( 'osobak', 'obilie', $z, $c ), mytn_syp_misia( 'naklad', 'obilie', $x, $c ), mytn_syp_misia( 'naklad', 'obilie', $z, $x ) ) );

foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => $u, 'druh' => 'naklad', 'zac' => 1, 'ciel' => 2, 'km' => 5, 'plan' => 0, 'start' => 0, 'koniec' => 1000, 'peniaze' => 0, 'xp' => 0, 'gvd' => 0, 'data' => '{}', 'stav' => 'hotova' ) ); } // oprávnenie na nákladné vlaky
// skutočná misia hráča 2: prijatie, poloha v cieli s vozňami, dokončenie
$jazda = function ( $u, $voz, $prace = 2 ) use ( $wpdb, $st, $z, $c ) {
	$GLOBALS['UID'] = $u; $r = rest( array( 'akcia' => 'prijat', 'druh' => 'naklad', 'zac' => $z, 'ciel' => $c, 'co' => 'obilie', 'plan' => time() * 1000 + 3600000 ) );
	if ( is_wp_error( $r ) ) { return $r->m; }
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = 1000 WHERE id = ' . $r['id'] );
	$wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0, 'voz' => $voz ) ), 'cas' => time() * 1000 ) );
	$h = rest( array( 'akcia' => 'hotovo', 'id' => $r['id'], 'prace' => $prace ) ); return is_wp_error( $h ) ? $h->m : $h;
};
$e = $ma(); $r = $jazda( 2, array( 'TDS', 'HAD' ) );
over( 'odvoz: majiteľ za živého hráča +1600, rušňovodič príplatok 10 %', array( 1600, true, false, 2 ), is_array( $r ) ? array( $ma() - $e, ( $r['sypka']['pr'] ?? 0 ) > 0 && abs( $r['sypka']['pr'] - $r['peniaze'] / 10 ) <= 1, $r['sypka']['moje'] ?? null, mytn_syp_stav( 1 )['ja'][0]['st'] === $S ? mytn_syp_stav( 1 )['ja'][0]['z'] : mytn_syp_stav( 1 )['ja'][1]['z'] ) : $r );
$bez = fn( $r ) => is_array( $r ) ? $r['sypka'] : $r; $e = $ma();
over( 'bez vozňov na obilie nič', array( null, 0 ), array( $bez( $jazda( 2, array( 'EAS' ) ) ), $ma() - $e ) );
over( 'nedokončená nakládka nič', array( null, 0 ), array( $bez( $jazda( 2, array( 'TDS' ), 1 ) ), $ma() - $e ) );
over( 'vlastný vozeň hráča platí', 1600, ( $bez( $jazda( 3, array( 'TDSQ1A' ) ) ) ?: array( 'eur' => 'nič' ) )['eur'] );
over( 'majiteľ odvezie sám', true, ( $bez( $jazda( 1, array( 'HAD' ) ) ) ?: array( 'moje' => 'nič' ) )['moje'] );
$e = $ma(); over( 'štvrtý vlak: silo je prázdne', array( null, 0 ), array( $bez( $jazda( 2, array( 'TDS' ) ) ), $ma() - $e ) );
$wpdb->query( "UPDATE wp_mytn_sypky SET od = od - 28800 WHERE st = '$S'" );
over( 'po 8 hodinách pribudol jeden', 1, mytn_syp_zasoba( mytn_syp_silo( $S ), mytn_syp_nast() ) );
$wpdb->query( "UPDATE wp_mytn_sypky SET od = od - 2880000 WHERE st = '$S'" );
over( 'viac ako 3 sa nezmestia', 3, mytn_syp_zasoba( mytn_syp_silo( $S ), mytn_syp_nast() ) );
$jazda( 2, array( 'TDS' ) ); over( 'po odvoze z dávno plného sila ostanú 2', 2, mytn_syp_zasoba( mytn_syp_silo( $S ), mytn_syp_nast() ) );
over( 'prehľad: zarobené a vlaky', array( 5600, 4, 4 ), array( (int) mytn_syp_silo( $S )->zar, (int) mytn_syp_silo( $S )->vlaky, count( mytn_syp_jazdy( $S ) ) ) );
over( 'cudzie silo nepredám', 'Toto silo ti nepatrí.', $P( array( 'akcia' => 'predaj', 'st' => $S, 'cena' => 25000 ), 2 ) );
$e = $ma(); $P( array( 'akcia' => 'predaj', 'st' => $S, 'cena' => 25000 ) );
over( 'predaj vráti polovicu', array( 25000, null ), array( $ma() - $e, mytn_syp_silo( $S ) ) );
over( 'nekúpené silo nikomu neplatí', null, $bez( $jazda( 2, array( 'TDS' ) ) ) );
over( 'správca: prevod a odobratie s náhradou', array( true, array( true, 50000 ), null ), array( mytn_syp_admin_prevod( 'Galanta', 3 ), mytn_syp_admin_odober( 'Galanta', true ), mytn_syp_silo( 'Galanta' ) ) );
$wpdb->query( 'DROP TABLE wp_mytn_sypky' ); $r = $P( $k, 3 ); over( 'chýbajúca tabuľka sa pri kúpe vytvorí sama', $S, $r['ja'][0]['st'] ?? $r );
$OPT['mytn_sypky_nast'] = array( 'zap' => 0 ); over( 'vypnutý predaj', true, str_contains( $P( $k ), 'vypnuté' ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
