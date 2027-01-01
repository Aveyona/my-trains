<?php
// Podiely v staniciach na serveri: vyťaženosť z grafikonu, kúpa, 49 %, strop na hráča, zisk raz denne, predaj a zásahy správcu. php tools/skusky/podiely.php; MISIE=1 skúsi aj podiel s misiami v Čiernom Balogu
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
if ( getenv( 'MISIE' ) ) { // dočasná kópia siete, do ktorej je stanica pridaná
	$R = dirname( __DIR__, 2 ); $T = sys_get_temp_dir() . '/mytn-misie-' . getmypid(); mkdir( "$T/assets/siet", 0700, true );
	foreach ( array( 'includes', 'data' ) as $f ) { symlink( "$R/$f", "$T/$f" ); }
	foreach ( glob( "$R/assets/*" ) as $f ) { if ( 'siet' !== basename( $f ) ) { symlink( $f, "$T/assets/" . basename( $f ) ); } }
	$j = json_decode( file_get_contents( "$R/assets/siet/index.json" ), true ); $j['st'][] = array( 'Čierny Balog', 196500000, 487500000, 0 ); file_put_contents( "$T/assets/siet/index.json", json_encode( $j ) );
	define( 'MYTN_DIR', "$T/" );
	register_shutdown_function( function () use ( $T ) { foreach ( array_merge( glob( "$T/assets/*" ), array( "$T/includes", "$T/data" ) ) as $f ) { if ( is_link( $f ) ) { unlink( $f ); } } unlink( "$T/assets/siet/index.json" ); rmdir( "$T/assets/siet" ); rmdir( "$T/assets" ); rmdir( $T ); } );
}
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
$mj = ( (array) mytn_pod_stav( 1 )['maja'] )[ $B ]; over( 'spolu presne 49 %, najväčší podiel navrchu a ja označený', array( 49, true, 1 ), array( array_sum( array_column( $mj, 2 ) ), $mj[0][2] >= $mj[1][2] && $mj[1][2] >= $mj[2][2], count( array_filter( array_column( $mj, 1 ) ) ) ) );
foreach ( array( array( 1, 8, 100 ), array( 2, 8, 200 ), array( 3, 9, 50 ), array( 4, 9, 60 ), array( 5, 7, 10 ) ) as $q ) { $wpdb->insert( mytn_pod_tab(), array( 'st' => 'Skúšobná', 'c' => $q[0], 'user_id' => $q[1], 'plat' => 1, 'cas' => $q[2] ) ); }
over( 'najväčší podiel: pri zhode ten, kto ho dosiahol skôr, inde nikto', array( 9, 0 ), array( mytn_podiel_najvacsi( 'Skúšobná' ), mytn_podiel_najvacsi( 'Nikde' ) ) );
$wpdb->query( "UPDATE " . mytn_pod_tab() . " SET cas = 300 WHERE st = 'Skúšobná' AND c = 4" ); over( 'kto druhé percento získal neskôr, je druhý', 8, mytn_podiel_najvacsi( 'Skúšobná' ) ); $wpdb->query( "DELETE FROM " . mytn_pod_tab() . " WHERE st = 'Skúšobná'" );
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
over( 'zastavenia hráča sa rátajú najviac trikrát', array( 3, $S[ $B ]['y'] + 120 ), array( $y['h'], $y['y'] ) );
over( 'odobratie s náhradou', array( array( 5, 5 * $c ), 4 ), array( mytn_pod_admin_odober( $B, 3, 5, true ), $ks( 3, $B ) ) );
over( 'prevod', array( 4, 24 ), array( function_exists( 'get_userdata' ) && get_userdata( 2 ) ? mytn_pod_admin_prevod( $B, 3, 2, 9 ) : 'nedá sa skúsiť', $ks( 2, $B ) ) );
// herňa: čisté prehry dáva includes/herna.php, tu sú vymyslené
if ( ! function_exists( 'mytn_herna_prehry' ) ) {
	over( 'bez herne nič', array(), mytn_pod_herna_zisk( 1 ) );
	defined( 'MYTN_HERNA_ST' ) || define( 'MYTN_HERNA_ST', 'Štrba' ); $HP = array();
	function mytn_herna_prehry( $den ) { return mytn_ms_datum( mytn_polnoc( 1 ) ) === $den ? $GLOBALS['HP'] : array(); }
	$k = $ks( 1, $B ); $hz = function ( $P ) { $GLOBALS['HP'] = $P; return round( array_sum( mytn_pod_herna_zisk( 1 ) ), 2 ); };
	over( 'herňa: podiel zo zisku', 30 * $k, (int) $hz( array( 2 => 5000, 3 => -2000 ) ) );
	over( 'vlastná prehra nič, výhra proti spoluhráčovi nič, strata herne nič', array( 0.0, 0.0, 0.0 ), array( $hz( array( 1 => 5000 ) ), $hz( array( 1 => -5000, 2 => 5000 ) ), $hz( array( 2 => -300 ) ) ) );
	$hz( array( 2 => 1000000 ) ); $wpdb->query( "DELETE FROM wp_mytn_pohyby WHERE raz LIKE 'stanice-%'" ); $pred = $ma(); $v = mytn_pod_prijem( 1 );
	over( 'výplata so stropom, zapíše sa zvlášť a raz', array( $pred + $v, 1000, 0 ), array( $ma(), (int) $wpdb->get_var( "SELECT suma FROM wp_mytn_pohyby WHERE raz LIKE 'stanice-herna-1-%'" ), mytn_pod_prijem( 1 ) ) ); $HP = array();
}
// misie za podiel prídu hneď s kúpou, hra sa nenačítava znova; platí pre každú stanicu z MYTN_MISIE_PODIEL
$mi = array(); foreach ( glob( MYTN_DIR . 'data/misie-{karci,mikulas}.json', GLOB_BRACE ) as $f ) { $mi = array_replace_recursive( $mi, json_decode( file_get_contents( $f ), true ) ); }
update_option( 'mytn_misie_moje', mytn_misie_clean( $mi ) ); $hl = fn( $r, $I ) => array_values( array_intersect( array_column( $r['hlavne'] ?? array(), 'id' ), $I ) );
$bez = array_diff( array_keys( MYTN_MISIE_PODIEL ), array_column( mytn_stanice_siet(), 0 ) ); if ( $bez ) { echo 'nie je v sieti: ', implode( ', ', $bez ), "\n"; }
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 5000000 WHERE user_id = 7' ); $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy, peniaze) VALUES (7, '{}', 5000000)" );
foreach ( array_diff_key( MYTN_MISIE_PODIEL, array_flip( $bez ) ) as $s => $q ) {
	$GLOBALS['UID'] = 7; $pred = $hl( mytn_misie_cfg(), $q['id'] ); $m = isset( mytn_pod_misijne()[ $s ] );
	$r = $P( array( 'akcia' => $m ? 'misie' : 'kup', 'st' => $s, 'ks' => 1, 'cena' => $m ? mytn_pod_nast()['misie'] : array_column( mytn_pod_stanice(), null, 'n' )[ $s ]['c'] ), 7 );
	$po = $hl( $r, $q['id'] ); $ot = array_column( array_filter( $r['misieStanic'] ?? array(), fn( $x ) => $s === $x['st'] && $x['ok'] ), 'id' );
	over( "$s: misie sú v odpovedi na kúpu", array( array(), true, true ), array( $pred, in_array( $q['id'][0], $po, true ), in_array( $q['id'][0], $ot, true ) ) );
	if ( 'dvojica' === $q['kto'] ) { over( "$s: všetky misie", $q['id'], $po ); }
	$wpdb->query( "DELETE FROM wp_mytn_podiely WHERE st = '$s'" ); $wpdb->query( "DELETE FROM wp_mytn_pod_vstupy WHERE st = '$s'" );
}
// stanica bez osobných vlakov: podiel sa už nekúpi, kto ho má, tomu ostane a môže ho predať
$n = 'Výhybňa Paludza'; $Q = array_column( mytn_pod_stanice(), null, 'n' )[ $n ]; $e = $ma( 1 );
over( 'v Paludzi sa podiel kúpiť nedá a nič sa nestrhne', array( 1, true, 0, $e ), array( $Q['bez'] ?? 0, is_string( $P( array( 'akcia' => 'kup', 'st' => $n, 'ks' => 1, 'cena' => $Q['c'] ) ) ), $ks( 1, $n ), $ma( 1 ) ) );
for ( $i = 0; $i < 20; $i++ ) { mytn_pod_pridaj( $n, 1, 1, 1 ); }
over( 'kto podiel v Paludzi má, vidí ho', 20, array_column( mytn_pod_stav( 1 )['ja'], 'ks', 'n' )[ $n ] ?? null );
$v = array_column( mytn_pod_stav( 1 )['ja'], 'vykup', 'n' )[ $n ][4]; $r = $P( array( 'akcia' => 'predaj', 'st' => $n, 'ks' => 5, 'cena' => $v ) );
over( 'a môže ho predať', array( true, 15, $e + $v ), array( is_array( $r ), $ks( 1, $n ), $ma( 1 ) ) );
// podiel, ktorý odomkne misie: stanica sa do siete pridá len tu, keď tam ešte nie je
if ( ! mytn_pod_misijne() ) { echo "Čierny Balog ešte nie je na trati, misie sa skúšajú s MISIE=1\n"; }
else {
	$b = 'Čierny Balog'; $eur = $ma( 1 );
	over( 'bez podielu misie nemá', false, mytn_podiel_ma( 1 ) );
	over( 'iná cena', true, str_contains( $P( array( 'akcia' => 'misie', 'st' => $b, 'cena' => 5 ) ), 'Potvrď' ) );
	$r = $P( array( 'akcia' => 'misie', 'st' => $b, 'cena' => 20000 ) );
	over( 'kúpa odomkne misie a dá 1 %', array( true, array( $b ), 1, $eur - 20000 ), array( mytn_podiel_ma( 1 ), $r['misie'] ?? $r, $ks( 1, $b ), $ma( 1 ) ) );
	over( 'druhýkrát nejde', array( 'Misie už máš odomknuté.', $eur - 20000 ), array( $P( array( 'akcia' => 'misie', 'st' => $b, 'cena' => 20000 ) ), $ma( 1 ) ) );
	for ( $u = 10; $u < 58; $u++ ) { mytn_pod_pridaj( $b, $u, 1, 0 ); }
	$P( array( 'akcia' => 'misie', 'st' => $b, 'cena' => 20000 ), 2 );
	over( 'po rozdaní 49 % dostane misie, percento už nie', array( true, 0, 49 ), array( mytn_podiel_ma( 2 ), $ks( 2, $b ), (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_podiely WHERE st = '$b'" ) ) );
	over( 'predať sa nedá', true, is_string( $P( array( 'akcia' => 'predaj', 'st' => $b, 'ks' => 1, 'cena' => 0 ) ) ) );
	over( 'prvá dokončená misia sa ráta raz', array( true, false, false ), array( mytn_pod_misie_odohral( 2 ), mytn_pod_misie_odohral( 2 ), mytn_pod_misie_odohral( 3 ) ) );
	$wpdb->query( 'UPDATE wp_mytn_pod_vstupy SET hral = hral - 86400 WHERE hral > 0' ); $wpdb->query( 'UPDATE wp_mytn_podiely SET cas = cas - 172800' );
	over( 'jeden nový živý hráč včera = dvakrát 100 € na 1 %, základ 100 €', array( 200.0, 100.0 ), array_map( 'floatval', array_slice( mytn_pod_moj_zisk( 1 )[ $b ], 1 ) ) );
	$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100 WHERE user_id = 3' ); $r = $P( array( 'akcia' => 'misie', 'st' => $b, 'cena' => 20000 ), 3 );
	over( 'bez peňazí nič nedostane', array( 'Na účte nemáš dosť peňazí.', false, 100 ), array( $r, mytn_podiel_ma( 3 ), $ma( 3 ) ) );
}
echo $zle ? "ZLE: $zle\n" : "všetko ok\n"; exit( $zle ? 1 : 0 );
