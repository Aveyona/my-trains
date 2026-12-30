<?php
// Futbalové štadióny a stávky na serveri: rozpis, žreb, výsledok od správcu, výplata, vlastníctvo 24 hodín, stávky a ich limity, obchod a správca. php tools/skusky/stadiony.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$F = array();
function add_filter( $k, $f ) { $s = $GLOBALS['F'][ $k ] ?? fn( $x ) => $x; $GLOBALS['F'][ $k ] = fn( $x ) => $f( $s( $x ) ); }
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vlastnictvo.php';
require_once MYTN_DIR . 'includes/admin-futbal.php';
foreach ( array( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)', 'CREATE UNIQUE INDEX z2 ON wp_mytn_zapasy (druh, den, dom)', 'CREATE UNIQUE INDEX s2 ON wp_mytn_stadiony (stadion, user_id, kon)', 'CREATE UNIQUE INDEX s3 ON wp_mytn_stavky (zapas, user_id)' ) as $q ) { @$wpdb->query( $q ); }
$wpdb->query( 'DELETE FROM wp_mytn_zapasy' ); $OPT['mytn_liga_ver'] = ''; mytn_liga_napln();
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_sta_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$z  = fn( $dom, $druh = 'L', $den = '' ) => $wpdb->get_row( "SELECT * FROM wp_mytn_zapasy WHERE dom = '$dom' AND druh = '$druh'" . ( $den ? " AND den = '$den'" : '' ) . ' ORDER BY den' );
$t  = fn( $d, $h ) => mytn_sta_cas( $d, $h );
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 5000000 WHERE user_id = $u" ); }
over( 'liga: 24 zápasov, druhé naplnenie nič nepridá', array( 24, 24 ), array( (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_zapasy' ), ( function () { $GLOBALS['OPT']['mytn_liga_ver'] = ''; mytn_liga_napln(); return (int) $GLOBALS['wpdb']->get_var( 'SELECT COUNT(*) FROM wp_mytn_zapasy' ); } )() ) );
// prípravné kolá: v každom hrá všetkých 12, za dve kolá je každý doma raz
$zle12 = 0; foreach ( range( 0, 60 ) as $k ) { $a = mytn_sta_dvojice( 2 * $k ); $b = mytn_sta_dvojice( 2 * $k + 1 ); $zle12 += (int) ( 12 !== count( array_unique( array_merge( ...$a ) ) ) || 12 !== count( array_unique( array_merge( array_column( $a, 0 ), array_column( $b, 0 ) ) ) ) ); }
over( 'prípravné kolá', 0, $zle12 );
$D = '2027-01-10'; mytn_sta_tik( $t( $D, 12 ) ); $dni = $wpdb->get_col( "SELECT DISTINCT den FROM wp_mytn_zapasy WHERE druh = 'P' ORDER BY den" );
over( 'každý tretí deň, najviac 7 dní dopredu', true, count( $dni ) >= 2 && $dni[1] === mytn_sta_posun( $dni[0], 3 ) && end( $dni ) <= '2027-01-17' && $dni[0] > $D );
foreach ( array( '2027-01-28', '2027-01-31', '2027-02-03', '2027-02-12' ) as $d ) { mytn_sta_plan( $t( $d, 12 ) ); }
over( 'pri ligovom kole sa prípravné nehrajú', 0, (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_zapasy WHERE druh = 'P' AND den >= '2027-02-04' AND den <= '2027-02-08'" ) );
// kúpa
$k = array( 'akcia' => 'kup', 'stadion' => 'zilina', 'cena' => 1000000 );
over( 'iná cena, neznámy štadión', array( true, 'Tento štadión nie je v ponuke.' ), array( str_contains( $P( array( 'cena' => 1 ) + $k ), 'Potvrď' ), $P( array( 'stadion' => 'x' ) + $k ) ) );
$r = $P( $k ); $q = array_column( $r['p'], null, 'id' )['zilina']; over( 'kúpa', array( true, 4000000, 800000, 125000, 50000 ), array( $q['ja'], $ma(), $q['vykup'], $q['liga'], $q['pri'] ) );
over( 'druhýkrát nie', array( 'Tento štadión je už tvoj.', 4000000 ), array( $P( $k ), $ma() ) );
over( 'ten istý kúpi aj druhý hráč', 2, count( array_column( $P( $k, 2 )['p'], null, 'id' )['zilina']['v'] ) );
// 1 vlastní dávno, 2 kúpil menej ako 24 hodín pred zápasom
$den = '2027-02-06'; $uz = $t( $den, 10 );
$wpdb->query( 'UPDATE wp_mytn_stadiony SET cas = ' . ( $uz - 86400 ) . ' WHERE user_id = 1' ); $wpdb->query( 'UPDATE wp_mytn_stadiony SET cas = ' . ( $uz - 86399 ) . ' WHERE user_id = 2' );
// kurzy a stávky
$Z = $z( 'zilina' ); $n = mytn_sta_nast(); $S = mytn_sta_sance( 'zilina', 'bratislava', mytn_sta_sila() ); $K = mytn_stavky_kurzy( $S, $n );
over( 'šance dávajú spolu 100 %, kurz nechá hre aspoň 8 %', array( 10000, true ), array( array_sum( $S ), max( array_map( fn( $s, $c ) => $s * $c / 1e6, $S, $K ) ) <= 0.92 ) );
$zmin = 1; foreach ( array_keys( MYTN_STADIONY ) as $a ) { foreach ( array_keys( MYTN_STADIONY ) as $b ) { $s = mytn_sta_sance( $a, $b, mytn_sta_sila() ); foreach ( mytn_stavky_kurzy( $s, $n ) as $i => $c ) { $zmin = max( $zmin, $s[ $i ] * $c / 1e6 / 0.92 ); } } }
over( 'žiadna dvojica nemá výhodný kurz', true, $zmin <= 1 );
$st = function ( $u, $tip, $eur, $cas, $x = array() ) use ( &$Z, $n ) { return mytn_stavka( $u, $x + array( 'zapas' => (int) $Z->id, 'tip' => $tip, 'eur' => $eur, 'kurz' => mytn_stavky_kurzy( mytn_sta_sance( $Z->dom, $Z->hos, mytn_sta_sila() ), $n )[ array_search( $tip, MYTN_STAVKA_TIPY, true ) ] ?? 0 ), $n, $cas ); };
$pred = $uz - 7200; $e = $ma();
over( 'nedá sa: bez štadióna, málo, veľa, po uzavretí, zlý tip, iný kurz', array( true, true, true, true, true, true, $e ), array( str_contains( $st( 3, '1', 100, $pred ), 'vlastní' ), str_contains( $st( 1, '1', 9, $pred ), 'od 10' ), str_contains( $st( 1, '1', 501, $pred ), 'od 10' ), str_contains( $st( 1, '1', 100, $uz ), 'už staviť nedá' ), str_contains( $st( 1, '5', 100, $pred ), 'ponuke' ), str_contains( $st( 1, '1', 100, $pred, array( 'kurz' => 999 ) ), 'zmenil' ), $ma() ) );
over( 'podaná, druhá na ten istý zápas nie', array( '', 'Na tento zápas už stávku máš.', $e - 500 ), array( $st( 1, '1', 500, $pred ), $st( 1, '2', 500, $pred ), $ma() ) );
over( 'druhý hráč stavil na hostí', '', $st( 2, '2', 100, $pred ) );
$Z0 = $Z; $L = $wpdb->get_results( "SELECT * FROM wp_mytn_zapasy WHERE druh = 'L' AND den = '$den' AND dom <> 'zilina'" ); $v = array(); foreach ( $L as $Z ) { $v[] = $st( 1, '0', 500, $pred ); } $Z = $Z0;
over( 'denný strop 2 000 €', array( array( '', '', '' ), true, $e - 2000 ), array( array_slice( $v, 0, 3 ), str_contains( $v[3], 'najviac 2' ), $ma() ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 5050 WHERE user_id = 2' ); $Z = $L[0]; over( 'rezerva 5 000 €', true, str_contains( $st( 2, '1', 100, $pred ), 'Posledných 5' ) ); $Z = $Z0;
// výsledok
over( 'výsledok pred uzavretím stávok nie', true, str_contains( mytn_zap_uprav( (int) $Z->id, 'vysledok', $den, 2, 1, $pred ), '10:00' ) );
$ve = $t( $den, 20 ); over( 'chýbajúci výsledok hlási správcovi, kým nie je zapísaný', array( 6, '' ), array( mytn_zap_chyba( $ve ), mytn_zap_uprav( (int) $Z->id, 'vysledok', $den, 0, 1, $ve ) ) );
$e = $ma(); $e2 = $ma( 2 ); mytn_sta_tik( $ve + 600 ); over( 'pol hodiny sa dá opraviť, nič sa nevyplatí', array( $e, '' ), array( $ma(), mytn_zap_uprav( (int) $Z->id, 'vysledok', $den, 2, 1, $ve + 700 ) ) );
foreach ( array( 1, 2, 3 ) as $i ) { mytn_sta_vyplat( $ve + 700 + 1800 ); }
over( 'majiteľ dostal zápas s výhrou aj stávku, raz', $e + 156250 + intdiv( 500 * $K[0], 100 ), $ma() );
over( 'kto kúpil neskoro, nedostal nič, jeho stávka nevyšla', array( $e2, 2 ), array( $ma( 2 ), (int) $wpdb->get_var( "SELECT stav FROM wp_mytn_stavky WHERE user_id = 2" ) ) );
over( 'vyplatený výsledok sa nemení', true, str_contains( mytn_zap_uprav( (int) $Z->id, 'vysledok', $den, 0, 5, $ve + 9000 ), 'vyplatený' ) );
// zrušený a preložený zápas vráti stávky, nezapísaný sa vyžrebuje
$e = $ma(); mytn_zap_uprav( (int) $L[0]->id, 'zrus', $den, null, null, $ve ); mytn_zap_uprav( (int) $L[1]->id, 'den', '2027-02-10', null, null, $ve ); mytn_sta_vyplat( $ve + 1800 ); over( 'zrušený: stávka späť', $e + 500, $ma() );
mytn_zap_uprav( (int) $L[1]->id, 'vysledok', '2027-02-10', 1, 1, $t( '2027-02-10', 21 ) ); $e = $ma(); mytn_sta_vyplat( $t( '2027-02-10', 22 ) ); over( 'preložený o štyri dni: stávka späť', $e + 500, $ma() );
mytn_sta_zreb( $t( '2027-02-08', 9 ) ); $a = (int) $z( $L[2]->dom )->stav; mytn_sta_zreb( $t( '2027-02-08', 10 ) ); $b = $z( $L[2]->dom ); over( 'žreb až po dvoch dňoch a je označený', array( 0, 1, 0 ), array( $a, (int) $b->stav, (int) $b->skut ) );
// prípravný zápas: predaj po uzavretí stávok zisk nezoberie, predaj pred ním áno
$pd = $dni[0]; foreach ( $dni as $x ) { if ( $z( 'zilina', 'P', $x ) ) { $pd = $x; break; } } $puz = $t( $pd, 10 );
$wpdb->query( 'UPDATE wp_mytn_stadiony SET cas = ' . ( $puz - 90000 ) . ', kon = 0' ); $wpdb->query( 'UPDATE wp_mytn_stadiony SET kon = ' . ( $puz + 60 ) . ' WHERE user_id = 1' ); $wpdb->query( 'UPDATE wp_mytn_stadiony SET kon = ' . ( $puz - 60 ) . ' WHERE user_id = 2' );
$wpdb->query( 'UPDATE wp_mytn_zapasy SET vypl = 2 WHERE vypl = 0 AND NOT (druh = \'P\' AND dom = \'zilina\')' ); $wpdb->query( "UPDATE wp_mytn_zapasy SET stav = 0, vypl = 0 WHERE druh = 'P' AND dom = 'zilina' AND den = '$pd'" ); $wpdb->query( "DELETE FROM wp_mytn_pohyby WHERE druh = 'stadion'" ); $e = $ma(); $e2 = $ma( 2 );
mytn_sta_zreb( $t( $pd, 17 ) ); $a = (int) $z( 'zilina', 'P', $pd )->stav; mytn_sta_tik( $t( $pd, 18 ) ); mytn_sta_tik( $t( $pd, 19 ) ); $b = $z( 'zilina', 'P', $pd );
over( 'prípravný zápas: zisk dostane, kto štadión mal pri uzavretí', array( 0, $e + ( $b->gd > $b->gh ? 62500 : 50000 ), $e2 ), array( $a, $ma(), $ma( 2 ) ) );
// žreb zodpovedá šanciam
$c = array( 0, 0, 0 ); for ( $i = 0; $i < 20000; $i++ ) { $g = mytn_sta_skore( $S ); ++$c[ $g[0] > $g[1] ? 0 : ( $g[0] === $g[1] ? 1 : 2 ) ]; } over( 'žreb podľa šancí', true, max( array_map( fn( $x, $s ) => abs( $x / 2 - $s ), $c, $S ) ) < 200 );
// obchod, predaj, správca, majetok
$wpdb->query( 'DELETE FROM wp_mytn_stadiony' ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 5000000' ); $P( $k ); $P( array( 'stadion' => 'skalica', 'cena' => 400000 ) + $k, 2 ); $P( $k, 2 );
$O = $F['mytn_obchod_druhy']( array() )['stadion']; over( 'obchod', array( 1, 'Kupujúci už tento štadión má.', '', true, false ), array( $O['majetok']( 1, time() )[0]['ks'], $O['miesto']( 'zilina', 1, 2 ), $O['miesto']( 'zilina', 1, 3 ), $O['presun']( 'zilina', 1, 1, 3, time() ), $O['presun']( 'zilina', 1, 1, 3, time() ) ) );
$b = mytn_biznis( 2 ); over( 'Môj biznis, bohatstvo, karta, banka', array( 2, true, 2, true ), array( count( array_filter( $b['maj'], fn( $q ) => 'stadion' === $q['k'] ) ), str_contains( json_encode( mytn_boh_majetok()[3] ?? '' ), 'stadion' ), count( mytn_karta_majetok( 2 )['stadiony'] ), in_array( 'bstadion', MYTN_BANKA_PRIJEM, true ) && ! in_array( 'stavka', MYTN_BANKA_PRIJEM, true ) ) );
$e = $ma( 2 ); $P( array( 'akcia' => 'predaj', 'stadion' => 'zilina', 'cena' => 800000 ), 2 ); over( 'predaj za 80 %', $e + 800000, $ma( 2 ) );
over( 'po predaji sa dá kúpiť znova', true, is_array( $P( $k, 2 ) ) );
$OPT['mytn_stadiony_nast'] = array( 'mimo' => array( 'skalica' ) ); over( 'mimo ligy: nepredáva sa, výkup za plnú cenu', array( true, 400000 ), array( str_contains( $P( array( 'stadion' => 'skalica', 'cena' => 400000 ) + $k, 3 ), 'nepredáva' ), mytn_sta_vykup( mytn_sta_riadok( 'skalica', 2 ), mytn_sta_nast() ) ) );
over( 'správca: prevod, dva razy nie, odobratie s náhradou', array( true, false, array( true, 400000 ) ), array( mytn_sta_admin_prevod( 'skalica', 2, 1 ), mytn_sta_admin_prevod( 'zilina', 2, 3 ), mytn_sta_admin_odober( 'skalica', 1, true ) ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
