<?php
// Vyšetrovňa rušňovodičov v Pezinku na serveri: jediný majiteľ, denný zárobok, 60 dní bez hrania, predvolanie po 12 bodoch, otázky, povolenie, odmietnutie len raz, lehota 6 hodín, poplatky, pozvánky, správca. php tools/skusky/psychiatria.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
function mytn_psy_vysledok( $u ) { return $GLOBALS['PSY'][ $u ] ?? null; } // psychotesty nahrádza skúška
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$ms = fn() => (int) round( microtime( true ) * 1000 );
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$P  = function ( $b, $u = 1 ) { usleep( 2000 ); $GLOBALS['UID'] = $u; $r = mytn_psych_rest( new WP_REST_Request( $b ) ); $GLOBALS['UID'] = 1; return is_wp_error( $r ) ? $r->m : $r; };
$test = function ( $u, $ok, $b = 80, $za = 0 ) use ( $ms ) { usleep( 2000 ); $GLOBALS['PSY'][ $u ] = array( 'ok' => $ok, 'b' => $b, 't' => $ms() + $za ); usleep( 2000 ); };
$smie = fn( $u, $d = 'osobak' ) => ! is_wp_error( mytn_preukaz_chyba( $u, $d ) );
$vina = function ( $u, $b = 9 ) use ( $ms ) { $s = array( 'b' => $b, 't' => $ms() - 100000, 'k' => 0, 's' => 0 ); update_user_meta( $u, 'mytn_tresty', wp_json_encode( $s ) ); return mytn_potrestaj( $u, 'auto', false, false, $ms() ); };
foreach ( array( 1, 2, 3, 4, 5 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 5000000 WHERE user_id = $u" ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $ms(), 'data' => '{}' ) ); }
$K = array( 'akcia' => 'kup', 'budova' => 'pezinok', 'cena' => 3000000 );
// bez majiteľa rozhodne test
$vina( 4, 5 ); over( 'pod 12 bodov sa nejde na vyšetrenie', array( false, true ), array( mytn_psych_treba( 4 ), $smie( 4 ) ) );
$r = $vina( 4 ); over( '12 bodov: preukaz pozastavený a treba povolenie', array( 12, true, false, false, 1 ), array( $r['tb']['b'], mytn_psych_treba( 4 ), $smie( 4 ), $smie( 4, 'servis' ), mytn_profil( 4 )['tresty']['ps'] ?? 0 ) );
$m = $ma( 4 ); $test( 4, false, 40 ); over( 'bez majiteľa: nezvládnutý test sa len opakuje', 'opak', $P( array( 'akcia' => 'stav' ), 4 )['moje']['stav'] );
$test( 4, true ); $s = $P( array( 'akcia' => 'stav' ), 4 ); over( 'zvládnutý test dá povolenie, zadarmo', array( null, 'test', false, 0 ), array( $s['moje'], $s['stare'][0]['kto'], mytn_psych_treba( 4 ), $m - $ma( 4 ) ) );
over( 'pozastavenie na 24 hodín platí ďalej', array( true, false ), array( $smie( 4 ), $smie( 4, 'naklad' ) ) );
// kúpa
over( 'potvrdzuje sa cena', true, str_contains( $P( array( 'cena' => 1 ) + $K ), 'Potvrď' ) );
$s = $P( $K ); over( 'kúpa', array( true, 2000000, 2400000 ), array( $s['p'][0]['ja'], $ma(), $s['p'][0]['vykup'] ) );
over( 'druhý hráč kúpiť nemôže a nič neplatí', array( true, 5000000, 1 ), array( str_contains( $P( $K, 2 ), 'už má majiteľa' ), $ma( 2 ), count( mytn_psych_prehlad() ) ) );
$s = $P( array( 'akcia' => 'stav' ), 2 ); over( 'ostatní vidia majiteľa, nie jeho pracovňu', array( 1, false, false ), array( count( $s['p'][0]['v'] ), isset( $s['maj'] ), isset( $s['p'][0]['zar'] ) ) );
// povinné vyšetrenie
$vina( 2 ); $id = $P( array( 'akcia' => 'stav' ), 2 )['moje']['id']; $m = $ma( 2 ); $a = $ma(); $GLOBALS['PSY'][2] = array( 'ok' => true, 'b' => 90, 't' => $ms() - 60000 );
over( 'starý test neplatí', 'test', $P( array( 'akcia' => 'stav' ), 2 )['moje']['stav'] );
$test( 2, true ); $s = $P( array( 'akcia' => 'stav' ), 2 )['moje']; over( 'po teste 1 000 € majiteľovi', array( 'vyber', 1000, 1000 ), array( $s['stav'], $m - $ma( 2 ), $ma() - $a ) ); $P( array( 'akcia' => 'stav' ), 2 ); over( 'platí sa raz', 1000, $m - $ma( 2 ) );
$c = $P( array( 'akcia' => 'stav' ) )['maj']['caka']; over( 'majiteľ ho vidí', array( 1, 'Hráč 2' ), array( count( $c ), $c[0]['meno'] ) );
over( 'cudzí hráč rozhodovať nemôže', true, str_contains( $P( array( 'akcia' => 'povol', 'id' => $id ), 3 ), 'len majiteľ' ) );
over( 'povolenie až po otázkach', true, str_contains( $P( array( 'akcia' => 'povol', 'id' => $id ) ), 'nedá' ) );
over( 'tri rôzne otázky', true, is_string( $P( array( 'akcia' => 'otazky', 'id' => $id, 'q' => array( 1, 1, 2 ) ) ) ) );
$P( array( 'akcia' => 'otazky', 'id' => $id, 'q' => array( 1, 2, 3 ) ) ); $s = $P( array( 'akcia' => 'stav' ), 2 )['moje']; over( 'hráč dostane otázky bez prezradenej odpovede', array( 3, 3, false ), array( count( $s['q'] ), count( $s['q'][0]['o'] ), isset( $s['q'][0]['ok'] ) ) );
$odp = function ( $id, $zle, $u ) use ( $P ) { $p = mytn_psych_data( mytn_psych_vys( $id ) )['p']; return $P( array( 'akcia' => 'odpovede', 'id' => $id, 'o' => array_map( fn( $i ) => array_search( $i < $zle ? 2 : 1, $p[ $i ], true ), array( 0, 1, 2 ) ) ), $u ); };
over( 'odpovedať za iného nejde', true, is_string( $P( array( 'akcia' => 'odpovede', 'id' => $id, 'o' => array( 0, 0, 0 ) ), 3 ) ) );
$odp( $id, 1, 2 ); $c = $P( array( 'akcia' => 'stav' ) )['maj']['caka'][0]; over( 'jedna chyba: odmietnuť sa nedá', array( 'rozhod', 0, true ), array( $c['stav'], $c['smie'], str_contains( $P( array( 'akcia' => 'zamietni', 'id' => $id ) ), 'patrí' ) ) );
$P( array( 'akcia' => 'povol', 'id' => $id ) ); $s = $P( array( 'akcia' => 'stav' ), 2 ); over( 'povolenie', array( null, 'majitel', false, true ), array( $s['moje'], $s['stare'][0]['kto'], mytn_psych_treba( 2 ), $smie( 2 ) ) );
// odmietnutie, chudobný hráč
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 4500 WHERE user_id = 3' ); $a = $ma(); $vina( 3 ); $id = $P( array( 'akcia' => 'stav' ), 3 )['moje']['id']; $test( 3, true ); $s = $P( array( 'akcia' => 'stav' ), 3 )['moje'];
over( 'kto nemá na poplatok, nič neplatí', array( 'vyber', 500, 0 ), array( $s['stav'], $ma( 3 ), $ma() - $a ) );
$P( array( 'akcia' => 'otazky', 'id' => $id, 'q' => array( 4, 5, 6 ) ) ); $odp( $id, 2, 3 ); $P( array( 'akcia' => 'zamietni', 'id' => $id ) ); $test( 3, true );
over( 'po odmietnutí hodinu čaká', array( 'opak', true ), array( $P( array( 'akcia' => 'stav' ), 3 )['moje']['stav'], mytn_psych_treba( 3 ) ) );
over( 'druhýkrát ho odmietnuť nemožno', true, is_string( $P( array( 'akcia' => 'zamietni', 'id' => $id ) ) ) );
$wpdb->query( "UPDATE wp_mytn_vysetrenia SET od = od - 3600000 WHERE id = $id" ); $test( 3, true ); over( 'potom rozhodne test', false, mytn_psych_treba( 3 ) );
// lehota
$vina( 5 ); $id = $P( array( 'akcia' => 'stav' ), 5 )['moje']['id']; $test( 5, true ); $l = $P( array( 'akcia' => 'stav' ), 5 )['moje']['lehota']; over( 'majiteľ má 6 hodín', true, abs( $l - $ms() - 6 * 3600000 ) < 5000 );
$wpdb->query( "UPDATE wp_mytn_vysetrenia SET lehota = 5 WHERE id = $id" ); over( 'po lehote rozhodne test sám', false, mytn_psych_treba( 5 ) );
// majiteľ sám
$vina( 1 ); $a = $ma(); $test( 1, true ); over( 'majiteľa rozhodne test, neplatí si sám', array( false, 0 ), array( mytn_psych_treba( 1 ), $a - $ma() ) );
// dobrovoľné a pozvánky
$P( array( 'akcia' => 'objednaj' ), 2 ); over( 'dobrovoľné nič nezakáže', array( true, false ), array( $smie( 2 ), mytn_psych_treba( 2 ) ) ); $m = $ma( 2 ); $test( 2, false, 30 ); over( 'dobrovoľné za 300 €', array( 'vyber', 300 ), array( $P( array( 'akcia' => 'stav' ), 2 )['moje']['stav'], $m - $ma( 2 ) ) );
$P( array( 'akcia' => 'pozvi', 'komu' => 3 ) ); $z = $P( array( 'akcia' => 'stav' ), 3 )['pozv']; over( 'pozvánka', array( true, true ), array( $z > 0, is_string( $P( array( 'akcia' => 'pozvi', 'komu' => 3 ) ) ) ) );
$P( array( 'akcia' => 'odmietni', 'id' => $z ), 3 ); over( 'odmietnutá bez následkov a hneď sa neopakuje', array( 0, true, true ), array( $P( array( 'akcia' => 'stav' ), 3 )['pozv'], $smie( 3 ), is_string( $P( array( 'akcia' => 'pozvi', 'komu' => 3 ) ) ) ) );
$P( array( 'akcia' => 'pozvi', 'komu' => 4 ) ); $s = $P( array( 'akcia' => 'prijmi', 'id' => $P( array( 'akcia' => 'stav' ), 4 )['pozv'] ), 4 ); over( 'prijatá', array( 'test', 0 ), array( $s['moje']['stav'], $s['moje']['pov'] ) );
// správca
$vina( 5 ); over( 'odvolanie sa dá podať', true, mytn_rv_poziadaj( 5, 'Prosím o zrušenie vyšetrenia.', $ms() ) ); mytn_rv_zasah( 5, 9, 'schval', array(), $ms() ); over( 'správca vyšetrenie zruší', array( false, true, null ), array( mytn_psych_treba( 5 ), $smie( 5, 'naklad' ), $P( array( 'akcia' => 'stav' ), 5 )['moje'] ) );
$vina( 5 ); mytn_rv_zasah( 5, 9, 'priepustka', array( 'n' => 5, 'jed' => 'hodiny' ), $ms() ); over( 'priepustka platí aj pred vyšetrením', true, $smie( 5, 'naklad' ) );
// zárobok
$wpdb->query( 'UPDATE wp_mytn_psychiatria SET cas = ' . ( intdiv( mytn_polnoc( 2 ), 1000 ) + 3600 ) ); $a = $ma(); mytn_psych_vyplat(); mytn_psych_vyplat(); over( 'dva dni po 10 000 €, každý raz', 20000, $ma() - $a );
$B = mytn_biznis( 1 ); $x = array_values( array_filter( $B['maj'], fn( $q ) => 'psych' === $q['k'] ) )[0]; over( 'v prehľade biznisu', array( 22300, 2400000, 22300 ), array( $x['zar'], $x['predaj'], array_sum( array_column( $B['dni'], 12 ) ) ) );
// predaj, 60 dní, správca
$a = $ma(); $P( array( 'akcia' => 'predaj', 'budova' => 'pezinok', 'cena' => 2400000 ) ); over( 'predaj za 80 % a hneď voľná', array( 2400000, 0 ), array( $ma() - $a, mytn_psych_majitel() ) );
over( 'bez majiteľa sa rozbehnuté dokončí testom', 'opak', $P( array( 'akcia' => 'stav' ), 2 )['moje']['stav'] );
$P( $K, 4 ); over( 'kúpi iný', 4, mytn_psych_majitel() ); mytn_psych_opustena( time() + 59 * 86400 ); $j = mytn_psych_majitel(); $a = $ma( 4 ); mytn_psych_opustena( time() + 61 * 86400 ); over( 'po 60 dňoch bez hrania sa predá', array( 4, 0, 2400000 ), array( $j, mytn_psych_majitel(), $ma( 4 ) - $a ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 3000000 WHERE user_id = 2' ); $P( $K, 2 ); over( 'správca prevedie a odoberie s náhradou', array( true, 3, array( true, 3000000 ), 0 ), array( mytn_psych_admin_prevod( 'pezinok', 2, 3 ), mytn_psych_majitel(), mytn_psych_admin_odober( 'pezinok', 3, true ), mytn_psych_majitel() ) );
// mazanie
mytn_psych_uprac( $ms() + 31 * 86400000 ); over( 'výsledky aj správy po 30 dňoch zmiznú', array( 0, 0 ), array( (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_vysetrenia WHERE stav = 'hotovo'" ), (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_zasahy_rv WHERE co = 'vysetrenie'" ) ) );
over( 'každá otázka má tri rôzne odpovede', array(), array_keys( array_filter( MYTN_PSYCH_OT, fn( $q ) => 4 !== count( array_unique( $q ) ) ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
