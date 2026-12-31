<?php
/** Skúška servera pre zamknuté vozidlá: vlak ostáva natrvalo, odomknutie ho nezmaže, prekážajúci sa presunie, najviac 10 nevlastných spolu s autami. Spustenie: php tools/skusky/zamknute.php (treba pdo_sqlite) */
class WP_REST_Response { public $data; function __construct( $d = null ) { $this->data = $d; } }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'garaz', 'odtiahni', 'vozne', 'zamknute', 'online', 'auto', 'havarie' ) as $f ) {
	require_once MYTN_DIR . "includes/$f.php";
}
foreach ( array( 'vozne', 'garaz', 'online' ) as $f ) {
	if ( function_exists( "mytn_{$f}_install" ) ) {
		"mytn_{$f}_install"();
	}
}
if ( ! function_exists( 'wp_rand' ) ) {
	function wp_rand() { return random_int( 0, 1 << 30 ); }
}
$V   = 'wp_mytn_vozne';
$DEN = 86400000;
$T   = (int) round( microtime( true ) * 1000 );
$b   = mytn_bocne();
$ver = '?ver=' . filemtime( MYTN_DIR . 'assets/siet/index.json' );
$dlhe = array_values( array_filter( $b['k'], fn( $k ) => $k[3] > 60 ) );
$tr   = array_key_first( $b['trat'] );
$vlak = function ( $u, $e, $x, $y, $o = array(), $cas = null, $rus = '754' ) use ( &$T, $ver, $wpdb ) {
	$now = $cas ?? $T;
	$wpdb->delete( 'wp_mytn_hraci', array( 'user_id' => $u ) );
	$ja  = array( 'e' => $e, 's' => 30, 'd' => 1, 'x' => $x, 'y' => $y, 'P' => array( array( $e, 1 ) ), 'voz' => array( 'R' . strtoupper( $rus ) ), 'v' => 0 );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $now, 'data' => wp_json_encode( $ja ) ) );
	return mytn_zam_rest( $u, $o + array( 'akcia' => 'zamkni', 'ver' => $ver, 'd' => $ja, 'jazda' => array( 'rus' => $rus, 'voz' => array(), 'cp' => null, 'ver' => $ver, 'geo' => array( array( $x, $y ) ) ) + $ja ), $now );
};
$sprava = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : $r;
$kolko  = fn( $u ) => count( mytn_zamknute( $u ) );
$q = $dlhe[0];
$r = $vlak( 1, $q[0], $q[4], $q[5] );
over( 'vlak sa zamkne na bočnej koľaji a ostane na mieste', array( 1, $q[4], '', 0 ), array( count( $r['zamknute'] ?? array() ), $r['zamknute'][0]['x'] ?? $sprava( $r ), $r['pres'] ?? '', $r['zamknute'][0]['vl'] ?? null ) );
$id = $r['zamknute'][0]['id'];
$wpdb->query( "UPDATE $V SET cas = cas - " . 40 * $DEN );
delete_transient( 'mytn_zam_mapa' );
mytn_vozne_rest( 2, array( 'akcia' => 'voznenechaj' ), $T );
delete_transient( 'mytn_posunovac' );
$L = mytn_vozne_teraz( $T, $q[4], $q[5] );
over( 'po 40 dňoch tam stále je, vidia ho aj ostatní a jazdu neprezradí', array( 1, $id, false ), array( $kolko( 1 ), $L[0]['id'] ?? 0, isset( $L[0]['jz'] ) ) );
over( 'ďaleko od neho sa neposiela', 0, count( mytn_vozne_teraz( $T, 22.2, 48.4 ) ) );
$r = mytn_zam_rest( 1, array( 'akcia' => 'odomkni', 'vlak' => $id ), $T );
over( 'po odomknutí záznam ostáva, na trati ho nevidno', array( '754', 1, true, 0 ), array( $r['jazda']['rus'], count( $r['zamknute'] ), ! empty( $r['zamknute'][0]['von'] ), count( mytn_vozne_teraz( $T, $q[4], $q[5] ) ) ) );
over( 'cudzí hráč ho neodomkne ani nezruší', array( true, true ), array( is_wp_error( mytn_zam_rest( 2, array( 'akcia' => 'odomkni', 'vlak' => $id ), $T ) ), is_wp_error( mytn_zam_rest( 2, array( 'akcia' => 'zamzrus', 'vlak' => $id ), $T ) ) ) );
$r = mytn_zam_rest( 1, array( 'akcia' => 'odomkni', 'vlak' => $id ), $T + 3 * $DEN );
over( 'po páde hry sa dá začať znova', '754', $r['jazda']['rus'] ?? $sprava( $r ) );
$w = $dlhe[ count( $dlhe ) >> 1 ];
$r = $vlak( 1, $w[0], $w[4], $w[5], array( 'bol' => $id ) );
over( 'nové zamknutie zmení polohu, vlak je jeden', array( 1, $w[4], false ), array( count( $r['zamknute'] ?? array() ), $r['zamknute'][0]['x'] ?? $sprava( $r ), isset( $r['zamknute'][0]['von'] ) ) );
$r = $vlak( 1, $q[0], $q[4], $q[5], array( 'bol' => $r['zamknute'][0]['id'] ) );
over( 'zamknutý vlak sa cez bol nahradiť nedá', 2, count( $r['zamknute'] ?? array() ) );
$wpdb->query( "DELETE FROM $V" );

// prekáža
$r = $vlak( 1, $tr, $q[4], $q[5] );
over( 'z trate ho posunovač odvezie na voľnú bočnú koľaj', array( true, false ), array( '' !== ( $r['pres'] ?? '' ), isset( $b['trat'][ json_decode( $wpdb->get_var( "SELECT data FROM $V" ), true )['e'] ] ) ) );
$d1 = json_decode( $wpdb->get_var( "SELECT data FROM $V" ), true );
over( 'aj v uloženej jazde a do 8 km', array( $d1['e'], $d1['P'], true ), array( $d1['jz']['e'], $d1['jz']['P'], mytn_vzd( $d1['x'], $d1['y'], $q[4], $q[5] ) < 8 ) );
$r = $vlak( 3, $tr, $q[4], $q[5] );
$E = array_map( fn( $j ) => json_decode( $j, true )['e'], $wpdb->get_col( "SELECT data FROM $V" ) );
over( 'druhý dostane inú koľaj', array( 2, 2 ), array( count( $E ), count( array_unique( $E ) ) ) );
over( 'kde koľaj nie je, vlak sa nezamkne a hráč vie prečo', true, str_contains( (string) ( is_wp_error( $z = $vlak( 1, $tr, 16.1, 47.1 ) ) ? $z->get_error_message() : '' ), 'nie je voľná bočná koľaj' ) );
$wpdb->query( "DELETE FROM $V" );
$r  = $vlak( 1, $q[0], $q[4], $q[5] );
$x  = $wpdb->get_row( "SELECT id, data FROM $V" );
$d  = json_decode( $x->data, true );
$d['P'] = array( array( $tr, 1 ) );
$wpdb->update( $V, array( 'data' => wp_json_encode( $d ) ), array( 'id' => $x->id ) );
delete_transient( 'mytn_zam_mapa' );
mytn_vozne_teraz( $T, $q[4], $q[5] );
$m = mytn_zamknute( 1 )[0];
over( 'keď po novej verzii prekáža, presunie sa a v zozname je kam', true, '' !== ( $m['pres'] ?? '' ) );

// náraz
$x = $wpdb->get_row( "SELECT id, data FROM $V" );
$d = json_decode( $x->data, true );
$h = mytn_hav_odst( array( 'id' => $x->id ), 2, $d['x'], $d['y'] );
$m = mytn_zamknute( 1 )[0];
over( 'po náraze ostane v zozname, začne sa v stanici', array( 1, 1, 1, null ), array( $h[1] ?? 0, $m['nar'] ?? 0, $m['bezk'] ?? 0, mytn_hav_odst( array( 'id' => $x->id ), 3, $d['x'], $d['y'] ) ) );
$r = mytn_zam_rest( 1, array( 'akcia' => 'odomkni', 'vlak' => (int) $x->id ), $T );
over( 'hra dostane pokyn začať v stanici', 1, $r['stanica'] );
$wpdb->query( "DELETE FROM $V" );

// misia
$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'stav' => 'ide', 'druh' => 'naklad', 'gvd' => 0, 'start' => $T, 'plan' => $T + 1000000, 'zac' => 1, 'ciel' => 2, 'data' => '{}' ) );
$mis = (int) $wpdb->insert_id;
$cp  = array( 'misia' => array( 'id' => $mis, 'nazov' => 'Drevo' ) );
$sm  = function ( $cas ) use ( $vlak, $q, $cp, $ver ) { $ja = array( 'e' => $q[0], 's' => 30, 'd' => 1, 'x' => $q[4], 'y' => $q[5], 'P' => array( array( $q[0], 1 ) ), 'voz' => array( 'R754' ) ); return $vlak( 1, $q[0], $q[4], $q[5], array( 'jazda' => array( 'rus' => '754', 'voz' => array(), 'cp' => $cp, 'ver' => $ver ) + $ja ), $cas ); };
$stav = fn() => $wpdb->get_row( "SELECT stav, plan FROM wp_mytn_misie WHERE id = $mis" );
$r = $sm( $T );
over( 'misia čaká', array( 'caka', 'Drevo' ), array( $stav()->stav, $r['zamknute'][0]['misia'] ?? $sprava( $r ) ) );
$id = $r['zamknute'][0]['id'];
$r  = mytn_zam_rest( 1, array( 'akcia' => 'odomkni', 'vlak' => $id ), $T + 500000 );
$r  = mytn_zam_rest( 1, array( 'akcia' => 'odomkni', 'vlak' => $id ), $T + 600000 );
over( 'keď sa hra nenačíta, misia sa hneď dá skúsiť znova a plán sa neposunie dvakrát', array( 'ide', $T + 1000000 + 600000 + 60000, $mis ), array( $stav()->stav, (int) $stav()->plan, $r['jazda']['cp']['misia']['id'] ?? 0 ) );
$r  = mytn_zam_rest( 1, array( 'akcia' => 'odomkni', 'vlak' => $id ), $T + 2 * $DEN );
over( 'neskôr už len vlak bez misie', array( null, 1 ), array( $r['jazda']['cp'], count( $r['zamknute'] ) ) );
$wpdb->query( "DELETE FROM $V" );
$wpdb->query( "UPDATE wp_mytn_misie SET stav = 'ide'" );
$r = $sm( $T );
$wpdb->query( "UPDATE $V SET cas = cas - " . 8 * $DEN );
delete_transient( 'mytn_zam_mapa' );
mytn_vozne_teraz( $T, $q[4], $q[5] );
$m = mytn_zamknute( 1 )[0];
over( 'po týždni sa zruší misia, vlak ostáva a hráč to vidí', array( 'zrusena', '', 'Drevo' ), array( $stav()->stav, $m['misia'], $m['mzr'] ?? '' ) );
$wpdb->query( "DELETE FROM $V" );

// najviac 10 nevlastných, vlaky a autá spolu
$auto = fn( $o = array() ) => mytn_autozam_rest( 1, $o + array( 'akcia' => 'autozamkni', 'x' => 19.6 , 'y' => 49.09, 'a' => 0, 'k' => 5, 'c' => 1 ), $T );
for ( $i = 0; $i < 4; $i++ ) { $auto(); }
for ( $i = 0; $i < 6; $i++ ) { $vlak( 1, $dlhe[ $i ][0], $dlhe[ $i ][4], $dlhe[ $i ][5] ); }
over( 'šesť vlakov a štyri autá, jedenáste vozidlo nie', array( 10, true, true ), array( mytn_zam_pocet( 1 ), is_wp_error( $auto() ), is_wp_error( $vlak( 1, $dlhe[7][0], $dlhe[7][4], $dlhe[7][5] ) ) ) );
$wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 1, 'typ' => '754', 'rusen' => 1, 'data' => '{}', 'cas' => $T ) );
$kod = mytn_garaz_kod( (object) array( 'id' => $wpdb->insert_id, 'typ' => '754', 'rusen' => 1 ) );
$r   = $vlak( 1, $dlhe[7][0], $dlhe[7][4], $dlhe[7][5], array(), null, $kod );
over( 'vlastný rušeň sa do desiatich neráta', array( 1, 10, 7 ), array( $r['zamknute'][0]['vl'] ?? $sprava( $r ), mytn_zam_pocet( 1 ), count( $r['zamknute'] ?? array() ) ) );
over( 'ten istý rušeň druhýkrát už áno', true, is_wp_error( $vlak( 1, $dlhe[8][0], $dlhe[8][4], $dlhe[8][5], array(), null, $kod ) ) );
over( 'cudzí kód sa ako vlastný neuzná', '', mytn_zam_kupeny( 2, array( 'R' . strtoupper( $kod ) ) ) );
$a = mytn_autozam( 1 )[0]['id'];
mytn_autozam_rest( 1, array( 'akcia' => 'autoodomkni', 'id' => $a, 'jazda' => 1 ), $T );
over( 'auto po nasadnutí v zozname ostáva', array( 4, true ), array( count( mytn_autozam( 1 ) ), ! empty( mytn_autozam( 1 )[0]['von'] ) ) );
$auto( array( 'id' => $a, 'x' => 19.35, 'y' => 48.95 ) );
over( 'po jazde má novú polohu, aj ďaleko od stanice a pri plnom počte', array( 4, 19.35, false ), array( count( mytn_autozam( 1 ) ), mytn_autozam( 1 )[0]['x'], isset( mytn_autozam( 1 )[0]['von'] ) ) );
mytn_autozam_rest( 1, array( 'akcia' => 'autoodomkni', 'id' => $a ), $T );
over( 'Vrátiť na parkovisko ho uvoľní', array( 3, 9 ), array( count( mytn_autozam( 1 ) ), mytn_zam_pocet( 1 ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
