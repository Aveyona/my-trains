<?php
/**
 * Dostane sa úplne nový hráč so zapnutým zámkom až k preukazu? Celá cesta cez skutočné požiadavky na server vrátane misií: učivo, testy, cvičné jazdy,
 * neúspešná skúšobná jazda, nehoda, tretí neúspech, opakovanie a preukaz. Vlak sa neriadi, len sa presunie do cieľa a posunie sa čas.
 * Spustenie z priečinka my-trains: php tools/skusky/vycvik-cesta.php (treba pdo_sqlite)
 */
require __DIR__ . '/server-zaklad.php';
unset( $OPT['mytn_vycvik_nast'] ); // ako po vydaní
$z  = array_key_first( array_filter( $st, fn( $s ) => 'Vrútky' === $s[0] ) );
$c  = array_key_first( array_filter( $st, fn( $s ) => 'Ružomberok' === $s[0] ) );
$km = mytn_trasa_km( $z, $c );
function v( $b ) { $r = mytn_vycvik_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r; }
function test( $k ) { // otvorí test a odpovie správne
	$t = v( array( 'akcia' => 'test', 'k' => $k ) );
	if ( is_string( $t ) ) { return $t; }
	return v( array( 'akcia' => 'odpovede', 'o' => array_map( function ( $c ) { $i = array_flip( $c[3] ); ksort( $i ); return $c[2] ? array_values( $i ) : $i[0]; }, mytn_vycvik( 1 )['q']['q'] ) ) )['vysledok']['ok'];
}
function testy() { global $K; return array_filter( array_keys( $K ), fn( $k ) => true !== test( $k ) ); }
/** prijme osobný vlak, $ako = hodnotenie jazdy, 'nehoda' ju ukončí haváriou */
function jazda( $ako = array(), $druh = 'osobak' ) {
	global $wpdb, $st, $z, $c;
	$now = (int) round( microtime( true ) * 1000 );
	$wpdb->query( 'DELETE FROM wp_mytn_hraci' );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $now, 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0 ) ) ) );
	$p = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $druh, 'zac' => $z, 'ciel' => $c, 'plan' => $now + 9e6, 'obt' => 'narocna' ) );
	if ( is_wp_error( $p ) ) { return $p->get_error_message(); }
	$s = mytn_vycvik( 1 );
	if ( $s['j'] ) { $s['j'] = 1; mytn_vycvik_uloz( 1, $s ); } // čas v skúške posúvame dozadu, prihlásenie musí ostať pred jazdou
	if ( 'nehoda' === $ako ) { $wpdb->query( "UPDATE wp_mytn_misie SET stav = 'havaria', koniec = $now WHERE id = " . $p['id'] ); return v( array( 'akcia' => 'stav' ) ); }
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $now - 7200000 ) . ' WHERE id = ' . $p['id'] );
	$r = rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => $ako ) );
	return is_wp_error( $r ) ? $r->get_error_message() : $r;
}
$K = mytn_vycvik_ucivo();
over( 'nový hráč má zámok', true, mytn_vycvik_zamok( 1 ) );
over( 'nákladný vlak nedostane', true, is_string( jazda( array(), 'naklad' ) ) && str_contains( jazda( array(), 'naklad' ), 'preukaz' ) );
foreach ( $K as $k => $q ) {
	v( array( 'akcia' => 'kapitola', 'k' => $k ) );
	foreach ( array_keys( $q['c'] ) as $i ) { $s = mytn_vycvik( 1 ); $s['r'] = 1; mytn_vycvik_uloz( 1, $s ); v( array( 'akcia' => 'precital', 'k' => $k, 'i' => $i ) ); }
}
over( 'všetky testy z kapitol sa dajú urobiť', array(), testy() );
$eur = fn( $n = null ) => null === $n ? (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 1' ) : $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = $n WHERE user_id = 1" );
mytn_profil( 1 ); $eur( 0 );
over( 'bez kolku sa skúška nezačne', 'Najprv zaplať kolok za skúšku.', test( 'pis' ) );
over( 'bez peňazí poradí osobný vlak', true, str_contains( v( array( 'akcia' => 'kolok', 'suma' => 66 ) ), 'osobný vlak' ) );
$r = jazda(); over( 'jeden osobný vlak na kolok stačí', true, $eur() >= 66 ); $pred = $eur();
over( 'kolok so starou cenou neprejde', array( true, $pred ), array( is_string( v( array( 'akcia' => 'kolok', 'suma' => 50 ) ) ), $eur() ) );
over( 'kolok stojí 66 € a platí sa raz', array( true, 'Kolok už máš zaplatený.', $pred - 66 ), array( v( array( 'akcia' => 'kolok', 'suma' => 66 ) )['kolok']['ma'], v( array( 'akcia' => 'kolok', 'suma' => 66 ) ), $eur() ) );
$wpdb->query( 'DELETE FROM wp_mytn_misie' );
over( 'výpravca má vlastný kolok za 77 €', array( 'eur' => 77, 'ma' => false ), v( array( 'akcia' => 'stav', 'kurz' => 'v' ) )['kolok'] );
over( 'písomná a ústna', array( true, true ), array( test( 'pis' ), test( 'ust' ) ) );
over( 'skúšobná jazda čaká na cvičné', 'Najprv dokonči cvičné jazdy.', v( array( 'akcia' => 'jazda' ) ) );
for ( $i = 0; $i < 3; $i++ ) { $r = jazda(); if ( ! is_array( $r ) ) { over( 'cvičná jazda', 'hotová', $r ); } }
over( 'tri cvičné jazdy sa dajú odjazdiť so zámkom', array( 3, true ), array( ( $p = v( array( 'akcia' => 'stav' ) ) )['prax']['n'], $p['prax']['km'] >= $p['prax']['zkm'] ) );
over( 'jazda bez prihlásenia preukaz nedá', array( null, false ), array( jazda()['skuska'], mytn_vycvik_ma( 1 ) ) );
v( array( 'akcia' => 'jazda' ) );
over( 'prejdené Stoj: nevyhovel', array( false, 1 ), array( ( $r = jazda( array( 'stoj' => 1 ) ) )['skuska']['ok'] ?? $r, mytn_vycvik( 1 )['n'] ) );
over( 'dá sa hneď prihlásiť znova', true, v( array( 'akcia' => 'jazda' ) )['jazda']['od'] > 0 );
over( 'nehoda: nevyhovel', array( 0, 2 ), array( ( $r = jazda( 'nehoda' ) )['jazda']['od'], $r['n'] ) );
v( array( 'akcia' => 'jazda' ) );
over( 'tretí neúspech vráti hráča k testom, učivo ostáva', array( false, 0, 'Najprv urob testy zo všetkých kapitol.' ), array( jazda( array( 'stoj' => 1 ) )['skuska']['ok'], mytn_vycvik( 1 )['n'], v( array( 'akcia' => 'jazda' ) ) ) );
over( 'osobné vlaky môže jazdiť ďalej', true, is_array( jazda() ) );
over( 'testy sa dajú zopakovať, kolok sa platí znova', array( array(), 'Najprv zaplať kolok za skúšku.', true ), array( testy(), test( 'pis' ), is_array( v( array( 'akcia' => 'kolok', 'suma' => 66 ) ) ) ) );
over( 'písomná a ústna sa dajú zopakovať', array( true, true ), array( test( 'pis' ), test( 'ust' ) ) );
v( array( 'akcia' => 'jazda' ) );
over( 'dobrá skúšobná jazda dá preukaz', true, jazda()['skuska']['ok'] );
over( 'zámok je preč a nákladný vlak dostane', array( false, true ), array( mytn_vycvik_zamok( 1 ), is_array( jazda( array(), 'naklad' ) ) || ! str_contains( jazda( array(), 'naklad' ), 'preukaz' ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
