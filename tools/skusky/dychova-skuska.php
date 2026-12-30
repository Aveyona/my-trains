<?php
/**
 * Dychová skúška po zavinenej nehode na skutočnom kóde servera: dvojnásobná pokuta, 48 hodín, preskúšanie, úplatok, kto trest nedostane.
 * Spustenie z priečinka my-trains: php tools/skusky/dychova-skuska.php (treba pdo_sqlite)
 */
require __DIR__ . '/server-zaklad.php';
defined( 'DB_NAME' ) || define( 'DB_NAME', 'skuska' );
function mytn_server_ohlas() {}
$teraz = fn() => (int) round( microtime( true ) * 1000 );
const OPITY = array( 's' => 170, 'str' => 12, 'skok' => 5, 'stoj' => 0, 'nad' => 31, 'ryc' => 0, 'tru' => 0 );
const TRIEZVY = array( 's' => 170, 'str' => 2, 'skok' => 1, 'stoj' => 1, 'nad' => 40, 'ryc' => 1, 'tru' => 3 );
function novy( $eur = 1000000, $ob = 'normalna' ) {
	global $wpdb, $META, $teraz;
	unset( $META[1] );
	foreach ( array( 'profil', 'misie', 'hraci', 'havarie', 'pohyby', 'zasahy_rv' ) as $t ) { $wpdb->query( "DELETE FROM wp_mytn_$t" ); }
	$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => 1, 'xp' => 5000, 'peniaze' => $eur, 'km' => 50, 'misie' => 0, 'druhy' => '{}' ) );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $teraz(), 'data' => json_encode( array( 'x' => 19.3, 'y' => 49.08, 'v' => 0 ) ) ) );
	$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'druh' => 'osobak', 'zac' => 1, 'ciel' => 2, 'km' => 20, 'stav' => 'ide', 'start' => $teraz() - 60000, 'data' => json_encode( array( 'ob' => $ob ) ) ) );
}
function zraz( $dy, $vina = 1, $utek = 0, $co = 'auto' ) {
	$a = rest( array( 'akcia' => 'zrazkazac', 'co' => $co, 'huk' => $vina ? 0 : 1, 'nad' => 0, 'cer' => 0, 'dy' => $dy ) );
	return rest( array( 'akcia' => 'zrazka', 'co' => $co, 'brz' => $vina ? 0 : 1, 'utek' => $utek ) ) + array( 'prve' => $a );
}
function vyc( $b, $kz = 'x' ) { return mytn_vycvik_rest( new WP_REST_Request( $b + array( 'kurz' => $kz ) ) ); }
function ub( $ms ) { // od nehody prešiel čas
	global $META; $s = json_decode( $META[1]['mytn_tresty'], true ); foreach ( array( 't', 'nt', 's', 'dt' ) as $k ) { if ( ! empty( $s[ $k ] ) ) { $s[ $k ] -= $ms; } } $META[1]['mytn_tresty'] = json_encode( $s );
}
/** odpovede podľa kľúča uloženého na serveri; $zle = všetky pokaziť */
function odpovedz( $zle = 0 ) {
	return vyc( array( 'akcia' => 'odpovede', 'o' => array_map( function ( $c ) use ( $zle ) { $p = $c[3]; if ( $c[2] ) { $o = array_map( fn( $j ) => array_search( $j, $p, true ), range( 0, count( $p ) - 1 ) ); return $zle ? array_reverse( $o ) : $o; } return array_search( $zle ? 1 : 0, $p, true ); }, mytn_vycvik( 1, 'x' )['q']['q'] ) ) );
}
$smie = fn( $d = 'naklad' ) => ! is_wp_error( mytn_preukaz_chyba( 1, $d ) );
$eur  = fn() => mytn_profil( 1 )['peniaze'];

novy(); $r = zraz( OPITY );
over( 'pozitívna: dvojnásobná pokuta, body a XP ako doteraz', array( true, 8000, 300, 3, 992000 ), array( $r['vinny'], $r['peniaze'], $r['xp'], $r['tb']['n'], $r['profil']['peniaze'] ) );
over( 'pozastavenie na 48 hodín', true, abs( $r['tb']['s'] - $teraz() - 172800000 ) < 5000 );
over( 'hráč vidí dôvody', array( '12× si prešiel z ťahu do brzdy alebo z brzdy do ťahu', '5× si prudko pridal alebo ubral ťah', '31 s si išiel o viac než 20 km/h nad povolenú rýchlosť' ), $r['dych'] );
over( 'výsledok pozná hra hneď po zrážke', 3, count( $r['prve']['dych'] ?? array() ) );
over( 'osobný vlak smie, nákladný nie', array( true, false ), array( $smie( 'osobak' ), $smie() ) );
over( 'v histórii je dychová skúška aj preskúšanie', true, str_contains( mytn_rv_historia( 1, 5 )[0]->text, 'Dychová skúška pozitívna. Preukaz sa vráti až po preskúšaní' ) );
ub( 172800000 + 1000 );
over( 'po 48 hodinách bez preskúšania preukaz nemá', array( false, 0, 1 ), array( $smie(), mytn_profil( 1 )['tresty']['s'], mytn_profil( 1 )['tresty']['pr'] ?? 0 ) );
over( 'úplatok bez absolvovaného výcviku sa nedá', true, is_wp_error( vyc( array( 'akcia' => 'uplatok', 'suma' => 100000 ) ) ) );
over( 'ústna až po písomnej', true, is_wp_error( vyc( array( 'akcia' => 'test', 'k' => 'ust' ) ) ) );
for ( $i = 0; $i < 4; $i++ ) { vyc( array( 'akcia' => 'test', 'k' => 'pis' ) ); $v = odpovedz( 1 ); }
over( 'štyri neúspešné pokusy, ďalší sa stále dá', array( false, 30, false ), array( $v['vysledok']['ok'], $v['vysledok']['z'], is_wp_error( vyc( array( 'akcia' => 'test', 'k' => 'pis' ) ) ) ) );
$v = odpovedz(); over( 'písomný test', array( true, false ), array( $v['vysledok']['ok'], $smie() ) );
vyc( array( 'akcia' => 'test', 'k' => 'ust' ) ); $v = odpovedz( 1 ); over( 'ústna neúspešná, písomná ostáva', array( false, true ), array( $v['vysledok']['ok'], $v['pis'] > 0 ) );
vyc( array( 'akcia' => 'test', 'k' => 'ust' ) ); $v = odpovedz(); over( 'po preskúšaní má preukaz späť', array( true, true, 0 ), array( $v['vysledok']['ok'], $smie(), $v['profil']['tresty']['pr'] ?? 0 ) );
over( 'preskúšanie nedá preukaz z výcviku ani nič nestojí', array( false, 992000 ), array( mytn_vycvik_ma( 1 ), $eur() ) );

novy(); zraz( OPITY ); vyc( array( 'akcia' => 'test', 'k' => 'pis' ) ); odpovedz(); vyc( array( 'akcia' => 'test', 'k' => 'ust' ) ); $v = odpovedz();
over( 'preskúšanie skôr: 48 hodín platí ďalej', array( true, false, true ), array( $v['ok'] > 0, $smie(), $v['presk']['do'] > $teraz() ) ); ub( 172800000 + 1000 ); over( 'potom má preukaz hneď', true, $smie() );

novy( 350000 ); mytn_vycvik_uloz( 1, array( 'kz' => 'r', 'ok' => 5 ) ); zraz( OPITY ); $m = $eur();
over( 'zlá suma', true, is_wp_error( vyc( array( 'akcia' => 'uplatok', 'suma' => 1 ) ) ) );
$v = vyc( array( 'akcia' => 'uplatok', 'suma' => 100000 ) ); over( 'úplatok 100 000 €, 48 hodín ostáva', array( $m - 100000, true, false ), array( $eur(), $v['ok'] > 0, $smie() ) );
over( 'druhýkrát sa nezaplatí', array( true, $m - 100000 ), array( is_wp_error( vyc( array( 'akcia' => 'uplatok', 'suma' => 200000 ) ) ), $eur() ) );
over( 'správca vidí úplatok v histórii', true, str_starts_with( mytn_rv_historia( 1, 1 )[0]->text, 'Úplatok inštruktorovi 100 000 €' ) );
ub( 172800000 + 1000 ); over( 'po 48 hodinách má preukaz', true, $smie() );
$wpdb->update( 'wp_mytn_misie', array( 'stav' => 'ide' ), array( 'user_id' => 1 ) ); sleep( 0 ); usleep( 3000 ); zraz( OPITY ); $m = $eur(); $v = vyc( array( 'akcia' => 'stav' ) ); over( 'nabudúce dvojnásobok', 200000, $v['presk']['eur'] );
over( 'bez peňazí sa úplatok nedá, účet nejde do mínusu', array( true, 3 ), ( function () use ( $wpdb, $eur ) { $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 3' ); return array( is_wp_error( vyc( array( 'akcia' => 'uplatok', 'suma' => 200000 ) ) ), $eur() ); } )() );

novy(); $r = zraz( TRIEZVY ); over( 'triezvy vinník: doterajší trest', array( 4000, 0, false, false ), array( $r['peniaze'], $r['tb']['s'], isset( $r['dych'] ), mytn_presk_treba( 1 ) ) );
novy(); $r = zraz( null ); over( 'staršia hra bez údajov', array( 4000, false ), array( $r['peniaze'], isset( $r['dych'] ) ) );
novy(); $r = zraz( OPITY, 0 ); over( 'nevinný nemá nič', array( false, 0, false, 1000000 ), array( $r['vinny'], $r['peniaze'], mytn_presk_treba( 1 ), $eur() ) );
novy( 1000000, 'lahka' ); $r = zraz( OPITY ); over( 'ľahká obtiažnosť', array( 4000, false ), array( $r['peniaze'], isset( $r['dych'] ) ) );
novy(); mytn_vycvik_uloz( 1, array( 'kz' => 'r', 'j' => 5 ) ); $r = zraz( OPITY ); over( 'skúšobná jazda výcviku', array( 4000, false ), array( $r['peniaze'], isset( $r['dych'] ) ) );
$OPT['mytn_vycvik_nast'] = array( 'zap' => 1, 'stari' => 0, 'kolok' => 0, 'kolokv' => 0 ); novy(); $r = zraz( OPITY ); over( 'nováčik bez preukazu', array( 4000, false ), array( $r['peniaze'], isset( $r['dych'] ) ) ); $OPT['mytn_vycvik_nast']['zap'] = 0;
novy(); rest( array( 'akcia' => 'zrazkazac', 'co' => 'auto', 'huk' => 1, 'nad' => 0, 'cer' => 0, 'dy' => OPITY ) ); $r = rest( array( 'akcia' => 'zrazkautek' ) ); over( 'výpadok alebo zavretá hra: len útek', array( 10000, false ), array( $r['peniaze'], isset( $r['dych'] ) ) );
novy(); $r = zraz( OPITY, 1, 1 ); over( 'odišiel z miesta: útek sa nezdvojnásobí', array( 14000, 6 ), array( $r['peniaze'], $r['tb']['n'] ) );
novy(); zraz( OPITY ); $wpdb->update( 'wp_mytn_misie', array( 'stav' => 'ide' ), array( 'user_id' => 1 ) ); $r = zraz( OPITY, 1, 0, 'clovek' ); over( 'druhá zrážka tej istej nehody: skúška sa trestá raz', array( 8000, false, true ), array( $r['peniaze'], isset( $r['dych'] ), abs( $r['tb']['s'] - $teraz() - 172800000 ) < 5000 ) );
over( 'jedno pozastavenie sa ráta raz', 1, count( mytn_rv( 1 )['st'] ) );
novy(); mytn_rv_uloz( 1, array( 'vy' => array( 'do' => 0 ) ) + mytn_rv( 1 ) ); $r = zraz( OPITY ); over( 'výnimka správcu: len pokuta', array( 8000, 0, true, false ), array( $r['peniaze'], $r['tb']['s'], $smie(), mytn_presk_treba( 1 ) ) );
novy(); zraz( OPITY ); mytn_rv_zasah( 1, 9, 'odomkni', array(), $teraz() ); over( 'správca vráti preukaz aj bez preskúšania', array( true, false ), array( $smie(), mytn_presk_treba( 1 ) ) );
novy(); zraz( OPITY ); ub( 172800000 + 1000 ); over( 'žiadosť sa dá podať aj po 48 hodinách', true, mytn_rv_poziadaj( 1, 'Už budem jazdiť pokojne.', $teraz() ) ); mytn_rv_zasah( 1, 9, 'schval', array(), $teraz() ); over( 'schválená žiadosť vráti preukaz', true, $smie() );
novy(); zraz( OPITY ); ub( 172800000 + 1000 ); mytn_rv_zasah( 1, 9, 'priepustka', array( 'n' => 5, 'jed' => 'hodiny' ), $teraz() ); over( 'priepustka platí aj pred preskúšaním', true, $smie() );
// zrážka vlakov
$hav = function ( $dy, $cerv ) use ( $wpdb, $teraz ) { novy(); rest( array( 'akcia' => 'havaria', 'z' => array( 'dy' => $dy, 'typ' => 'zozadu', 'sila' => 0.5, 'x' => 19.3, 'y' => 49.08, 'poz' => array( 'x' => 19.3, 'y' => 49.08 ), 'ja' => array( 'cislo' => 'Os 1', 'v' => 10, 'naraza' => $cerv, 'cervena' => $cerv, 'brzdil' => true ), 'iny' => array( 'typ' => 'ai', 'cislo' => 'Os 2', 'v' => 0 ) ) ) ); $id = (int) $wpdb->get_var( 'SELECT id FROM wp_mytn_havarie' ); return array( rest( array( 'akcia' => 'vysetri', 'havaria' => $id ) ), $wpdb->get_var( 'SELECT data FROM wp_mytn_havarie' ) ); };
list( $r, $data ) = $hav( OPITY, true ); over( 'zavinená zrážka vlakov', array( 20000, 3, 1 ), array( $r['trest']['peniaze'], count( $r['trest']['dych'] ), $r['trest']['presk'] ) ); over( 'ostatní hráči výsledok skúšky nevidia', false, str_contains( $data, 'dych' ) || str_contains( $data, '"dy"' ) );
list( $r ) = $hav( TRIEZVY, true ); over( 'triezvy pri zrážke vlakov', array( 10000, false ), array( $r['trest']['peniaze'], isset( $r['trest']['dych'] ) ) );
list( $r ) = $hav( OPITY, false ); over( 'nevinný pri zrážke vlakov', array( null, false ), array( $r['trest'], mytn_presk_treba( 1 ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
