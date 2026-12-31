<?php
// Misie s fanúšikmi na serveri: otvorí ich štadión, tretia má tri časti za sebou, misia pre dvoch potrebuje usporiadateľa a celú odmenu dostanú obaja. php tools/skusky/fanusikovia.php, sekunda.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-futbal.json' ), true );
$H = mytn_misie_clean( $z ); update_option( 'mytn_misie_moje', $H );
foreach ( array( 'hlavne', 'bocne' ) as $k ) { $ine = array(); foreach ( $z[ $k ] as $id => $m ) { foreach ( $m as $p => $v ) { if ( 'var' !== $p && ( $H[ $k ][ $id ][ $p ] ?? null ) != $v ) { $ine[] = "$id.$p"; } } } over( "$k prešli celé", array( count( $z[ $k ] ), array() ), array( count( $H[ $k ] ), $ine ) ); }
over( 'stanice existujú', array(), array_filter( $z['hlavne'], fn( $m ) => mytn_stanica_index( $m['zac'] ) < 0 || mytn_stanica_index( $m['ciel'] ) < 0 ) );
over( 'stanice úloh existujú', array(), array_filter( $z['bocne'], fn( $b ) => $b['stan'] && mytn_stanica_index( $b['stan'] ) < 0 ) );
$ms  = fn() => (int) round( microtime( true ) * 1000 );
$pon = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( preg_grep( '/^hfut/', array_column( mytn_misie_cfg()['hlavne'], 'id' ) ) ) : 0;
$zoz = fn( $u ) => ( $GLOBALS['UID'] = $u ) ? array_values( array_filter( mytn_misie_stanic_cfg( $u ), fn( $q ) => str_starts_with( $q['id'], 'hfut' ) ) ) : 0;
$par = function ( $vodic, $s, $kar = 0, $rola = 'usporiadatel' ) use ( $ms ) { foreach ( array( $vodic => $s, $s => $vodic ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => $vodic, 'rola' => $rola, 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => $kar, 'karc' => 0, 'kark' => array(), 'karn' => 4 ) ); } };
$prijmi = function ( $id, $u = 1 ) use ( $z ) { $GLOBALS['UID'] = $u; $m = $z['hlavne'][ $id ]; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => '', 'vlastna' => $id, 'plan' => round( microtime( true ) * 1000 ) + 9e6 ) ); return is_wp_error( $r ) ? $r->m : $r['id']; };
over( 'bez štadióna nič', array(), $pon( 1 ) );
$q = $zoz( 1 ); over( 'zoznam ukáže päť zamknutých misií a najlacnejší štadión', array( 5, 0, 'stadion', true ), array( count( $q ), count( array_filter( array_column( $q, 'ok' ) ) ), $q[0]['kup'][0], $q[0]['kup'][2] === min( array_column( MYTN_STADIONY, 'cena' ) ) && MYTN_STADIONY[ $q[0]['kup'][1] ]['cena'] === $q[0]['kup'][2] ) );
over( 'bez štadióna sa nedá ani cez server', true, str_contains( (string) $prijmi( 'hfut1' ), 'štadión' ) );
foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); }
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 3000000 WHERE user_id = 1' ); $GLOBALS['UID'] = 1;
$r = mytn_sta_rest( new WP_REST_Request( array( 'akcia' => 'kup', 'stadion' => 'zilina', 'cena' => 1000000 ) ) );
over( 'kúpa hneď pošle nové misie', array( 'hfut1', 'hfut2', 'hfut3', 'hfut4', 'hfut5' ), is_wp_error( $r ) ? $r->m : array_values( preg_grep( '/^hfut/', array_column( $r['hlavne'], 'id' ) ) ) );
over( 'v zozname je päť misií, jedna pre dvoch', array( 5, 5, array( 'hfut5' ) ), array( count( $q = $zoz( 1 ) ), count( array_filter( array_column( $q, 'ok' ) ) ), array_column( array_filter( $q, fn( $m ) => 2 === $m['hraci'] ), 'id' ) ) );
over( 'prvá sa dá prijať', true, is_int( $prijmi( 'hfut1' ) ) );
// tri časti
$i = $prijmi( 'hfut3b' ); over( 'druhá časť pred prvou nejde', true, str_contains( (string) $i, 'predchádzajúcu' ) );
$r = mytn_fan_koniec( 1, 'hfut3', $ms() - 10 ); over( 'po prvej časti ide návrat', array( true, true ), array( str_contains( $r['dalej'], 'návrat' ), in_array( 'hfut3b', $pon( 1 ), true ) && ! in_array( 'hfut3', $pon( 1 ), true ) ) );
mytn_fan_koniec( 1, 'hfut3b', $ms() - 5 ); over( 'po návrate druhá skupina', array( 'hfut1', 'hfut2', 'hfut3c', 'hfut4', 'hfut5' ), $pon( 1 ) );
$r = mytn_fan_koniec( 1, 'hfut3c', $ms() ); over( 'po tretej znova od začiatku', array( '', true ), array( $r['dalej'], in_array( 'hfut3', $pon( 1 ), true ) ) );
$wpdb->query( 'SELECT 1' ); update_user_meta( 1, 'mytn_fan', array( 'hfut3' => $ms() - MYTN_FAN_CAKA - 1 ) ); over( 'na druhý deň sa začína prvou', 'hfut3', mytn_fan_cast( 1, $ms() ) );
// dvojica
over( 'pre dvoch sám nezačne', true, str_contains( (string) $prijmi( 'hfut5' ), 'nemôžeš hrať sám' ) );
$par( 1, 2, 0, 'strelec' ); $prijmi( 'hfut5' ); over( 'strelcovi misia zmení prácu na usporiadateľa', 'usporiadatel', mytn_spol_meta( 2 )['rola'] );
$par( 2, 1 ); over( 'štadión má usporiadateľ, vodič vidí len misiu pre dvoch', array( 'hfut5' ), $pon( 2 ) );
$par( 1, 2 ); over( 's usporiadateľom ide', true, is_int( $prijmi( 'hfut5' ) ) );
$a = function ( $u, $x, $k ) { $GLOBALS['UID'] = $u; $r = rest( array( 'akcia' => $x, 'i' => $k ) ); return is_wp_error( $r ) ? $r->m : $r['spol']['kar']; };
over( 'usporiadateľ čaká na vlak', 'Počkaj, kým vlak zastaví.', $a( 2, 'karkrok', 0 ) ); over( 'vodič jeho prácu nerobí', 'Túto úlohu robí usporiadateľ.', $a( 1, 'karkrok', 0 ) );
$a( 1, 'karstoj', 0 ); $GLOBALS['UID'] = 2; over( 'prvá úloha je pred odchodom', array( 'nastup', 4 ), array( mytn_spol_stav( 2, $ms() )['kark'][0], mytn_spol_stav( 2, $ms() )['karn'] ) );
$v = $a( 2, 'karkrok', 0 ); foreach ( array( 1, 2, 3 ) as $k ) { $a( 1, 'karstoj', $k ); $v = $a( 2, 'karkrok', $k ); } over( 'štyri úlohy', 15, $v );
$r = mytn_fan_koniec( 1, 'hfut5', $ms() ); over( 'zapíše sa obom', array( 0, true, true ), array( $r['sam'], isset( mytn_fan_splnene( 1 )['hfut5'] ), isset( mytn_fan_splnene( 2 )['hfut5'] ) ) );
$o = mytn_spol_odmena( 1, 6000, 600, 3, $ms() ); over( 'usporiadateľ dostane celú odmenu', array( 6000, 0 ), array( $o['jeho'], $o['eur'] ) );
$par( 1, 2, 0 ); over( 'bez práce sa nezapíše', array( 1, 1 ), array( mytn_fan_koniec( 1, 'hfut5', $ms() )['sam'], mytn_dvaja_nezapise( 1, 'hfut5', $ms() ) ) );
over( 'reštart najviac polovica ceny', true, mytn_res_cena( 'hfut1' ) > 0 && mytn_res_cena( 'hfut1' ) <= 3500 );
over( 'iná misia nič', null, mytn_fan_koniec( 1, 'hbun1', $ms() ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
