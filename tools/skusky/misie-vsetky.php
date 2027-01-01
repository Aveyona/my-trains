<?php
/**
 * Prejde na skutočnom kóde servera VŠETKY hlavné misie aj ich variácie v poradí, v akom ich hráč odomyká:
 * začať, opustiť a začať znova, začať znova bez opustenia (zavretá hra), dokončiť, výplata len raz (vodič aj pomocník), opakovanie podľa nastavenia misie.
 * php tools/skusky/misie-vsetky.php [začiatok id]    (treba pdo_sqlite, asi minúta; vypisuje len chyby a súhrn)
 */
$FILTRE = array();
function add_filter( $k, $f, $p = 10, $n = 1 ) { global $FILTRE; $FILTRE[ $k ][] = array( $f, $n ); return true; }
function apply_filters( $k, $v, ...$a ) { global $FILTRE; foreach ( $FILTRE[ $k ] ?? array() as $q ) { $v = $q[0]( ...array_slice( array( $v, ...$a ), 0, max( 1, $q[1] ) ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
if ( ! function_exists( 'mytn_ma_prestavbu' ) ) { function mytn_ma_prestavbu( $u ) { return true; } } else { foreach ( array( 1, 2 ) as $u ) { ( require __DIR__ . '/zachrana-kup.php' )( $u ); } }
$ms  = fn() => (int) round( microtime( true ) * 1000 );
$ZLE = array();
$zle_ = function ( $id, $co ) use ( &$ZLE ) { $ZLE[] = "$id: $co"; echo "ZLE  $id: $co\n"; };
$akc = function ( $b, $u = 1 ) use ( $ms ) { $r = 1 === $u ? mytn_misia_rest( new WP_REST_Request( $b ) ) : mytn_misia_akcia( $u, $b ); return $r; };
$ch  = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';
$uc  = fn( $u ) => array_map( 'intval', array_values( (array) $wpdb->get_row( "SELECT peniaze, xp FROM wp_mytn_profil WHERE user_id = $u" ) ) );
foreach ( array( 1, 2 ) as $u ) {
	mytn_pripis( $u, 5000000, 5000000, 0, false, 'jazda', false );
	foreach ( array_unique( array( 'Čierny Balog', 'Liptovský Mikuláš', MYTN_POD_ZLATO, MYTN_PANCIER_ST, MYTN_HANDLOVA_ST, MYTN_CIERNA_ST, MYTN_CADCA_ST ) ) as $s ) {
		$wpdb->query( "INSERT INTO wp_mytn_pod_vstupy (st, user_id, cas, hral) VALUES ('$s', $u, 1, 0)" );
		for ( $i = 1; $i <= 12; $i++ ) { $wpdb->insert( mytn_pod_tab(), array( 'st' => $s, 'c' => $u * 20 + $i, 'user_id' => $u, 'cas' => 1, 'plat' => 0 ) ); }
	}
}
ksort( $INIT ); foreach ( $INIT as $l ) { foreach ( $l as $f ) { if ( preg_match( '/misie-editor|farmy|zlato|centrala-misie/', ( new ReflectionFunction( $f ) )->getFileName() ) ) { $f(); } } } // pripravené misie sa pridajú ako pri prvom načítaní webu
foreach ( MYTN_FARMY as $f => $q ) { $wpdb->insert( mytn_far_tab(), array( 'user_id' => 1, 'farma' => $f, 'plat' => 1, 'cas' => 1 ) ); $wpdb->insert( mytn_far_tab(), array( 'user_id' => 2, 'farma' => $f, 'plat' => 1, 'cas' => 1 ) ); }
$wpdb->insert( mytn_poz_tab(), array( 'poz' => 'TT1', 'user_id' => 1, 'druh' => 'depo', 'data' => '[{"i":1,"t":"bunker"}]' ) );
$wpdb->insert( mytn_cb_tab(), array( 'c' => 1, 'user_id' => 1, 'cas' => 1, 'den' => '2026-01-01' ) );
update_user_meta( 1, 'mytn_bm', array( 's' => array( 'vozik' => 1 ) ) );
update_user_meta( 1, 'mytn_drez', array( 'u' => 1 ) );
update_user_meta( 1, 'mytn_vykres', array( 'u' => 1 ) );
$wpdb->insert( mytn_sta_tab(), array( 'stadion' => array_key_first( MYTN_STADIONY ), 'user_id' => 1, 'cas' => 1 ) );
foreach ( array_keys( MYTN_LETISKA ) as $l ) { $wpdb->insert( 'wp_mytn_letiska', array( 'letisko' => $l, 'user_id' => 1, 'cas' => 1 ) ); }
podnik(); // všetky areály a depá, ktoré odomykajú misie
$H = mytn_misie_moje()['hlavne'];
echo 'misií: ', count( $H ), "\n";
$poloha = function ( $s, $q = null ) use ( $wpdb, $st, $ms ) { // $q = koniec v areáli mimo stanice
	$q = $q ?? $st[ $s ];
	foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "DELETE FROM wp_mytn_hraci WHERE user_id = $u" ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $q[1] / 1e7, 'y' => $q[2] / 1e7, 'v' => 0 ) ) ) ); }
};
$roly = function ( $id ) { // ako čo má prísť pomocník
	$r = mytn_dvaja_povinne()[ $id ] ?? ( in_array( $id, MYTN_DREZ, true ) ? 'pumpar' : '' );
	foreach ( mytn_praca_roly() as $k => $l ) { if ( '' === $r && in_array( $id, $l, true ) ) { $r = $k; } }
	return $r;
};
$dvojica = function ( $id, $praca ) use ( $roly, $ms ) {
	$r = $roly( $id );
	$D = array( 'vodic' => 1, 'rola' => $r ?: 'cestujuci', 'od' => $ms() - 9e6, 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => $praca, 'karn' => 3, 'dr' => $praca );
	mytn_spol_uloz( 1, array( 's' => 2 ) + $D ); mytn_spol_uloz( 2, array( 's' => 1 ) + $D );
	update_user_meta( 2, 'mytn_vezie', wp_json_encode( array( 'k' => 'h1', 'cas' => $ms() ) ) ); // pomocník sedí vo vlaku, inak ho zrušenie misie uvoľní
};
/** vlak naozaj prejde cestu: server dostáva polohu každých 10 sekúnd, na každej tretine cesty $vyp sekúnd nič; $cast = akú časť cesty prešiel */
$jazda = function ( $id, $z, $c, $cast = 1, $vyp = 0 ) use ( $wpdb, $st, $ms ) {
	$a = array( $st[ $z ][1] / 1e7, $st[ $z ][2] / 1e7 ); $b = array( $st[ $c ][1] / 1e7, $st[ $c ][2] / 1e7 );
	$kruh = $z === $c; if ( $kruh ) { $b[0] += 1.8 / 73.2; } // okružná misia: 1,8 km tam a späť
	if ( $kruh && MYTN_OKRUHY[ json_decode( $wpdb->get_var( "SELECT data FROM wp_mytn_misie WHERE id = $id" ), true )['vl'] ?? '' ] > 30 ) { $q = $st[ array_search( 'Kraľovany', array_column( $st, 0 ), true ) ]; $b = array( $q[1] / 1e7, $q[2] / 1e7 ); } // dlhý okruh Vrútky – Kraľovany a späť
	$n = max( 6, (int) ceil( ( $kruh ? 2 : 1 ) * mytn_vzd( $a[0], $a[1], $b[0], $b[1] ) / 0.2 ) ); // okolo 70 km/h
	$t = $ms() - $n * 10000 - 4 * $vyp * 1000 - 60000;
	$wpdb->query( "UPDATE wp_mytn_misie SET trasa = '', start = " . min( $t - 1000, $ms() - 36000000 ) . " WHERE id = $id" );
	for ( $i = 0; $i <= $n * $cast; $i++ ) {
		$t += 10000; $f = $i / $n; $g = $kruh ? 1 - abs( 1 - 2 * $f ) : $f;
		if ( $vyp && $i && 0 === $i % max( 2, (int) ( $n / 3 ) ) ) { $t += $vyp * 1000; }
		mytn_trasa_pridaj( 1, array( 'e' => 2000000, 'v' => 20, 'x' => round( $a[0] + ( $b[0] - $a[0] ) * $g, 5 ), 'y' => round( $a[1] + ( $b[1] - $a[1] ) * $g, 5 ) ), $t );
	}
};
$ciel = function ( $m, $z ) use ( $st ) { // voľný cieľ: prvá stanica v dovolenej vzdialenosti, ako ju vyberá hra
	if ( $m['ciel'] ) { return mytn_stanica_index( $m['ciel'] ); }
	foreach ( $st as $i => $s ) { if ( $i !== $z ) { $k = mytn_trasa_km( $z, $i ); if ( $k >= $m['kmod'] && $k <= $m['kmdo'] ) { return $i; } } }
	return -1;
};
$n = 0; $dl = 0; $odm = array(); $vypis = getenv( 'VYPIS' );
foreach ( $H as $id => $m0 ) {
	if ( isset( $argv[1] ) && 0 !== strpos( $id, $argv[1] ) ) { continue; }
	if ( function_exists( 'mytn_kv_rola' ) && mytn_kv_rola( $id ) ) { continue; } // každý hráč vedie vlastný vlak: tools/skusky/kosice-dvaja.php
	foreach ( range( 0, count( $m0['var'] ?? array() ) ) as $va ) {
		$me = $id . ( $va ? "/$va" : '' );
		$m  = mytn_hlavna_var( $m0, $va );
		$z  = $m['zac'] ? mytn_stanica_index( $m['zac'] ) : mytn_stanica_index( 'Ružomberok' );
		$c  = $ciel( $m, $z );
		if ( $z < 0 || $c < 0 ) { $zle_( $me, 'chýba stanica alebo cieľ' ); continue; }
		$wpdb->query( "UPDATE wp_mytn_misie SET koniec = koniec - 172800000 WHERE stav = 'hotova'" ); // akoby to bolo predvčerom
		update_user_meta( 1, 'mytn_mj', array() );
		$wpdb->query( "DELETE FROM wp_mytn_misie WHERE data LIKE '%\"vl\":\"$id\"%'" );
		$dva = '' !== $roly( $id ); $dvojica( $id, 0 ); $poloha( $z );
		if ( ! $dva ) { mytn_spol_koniec( 1, $ms() ); }
		$b  = array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => $z, 'ciel' => $c, 'plan' => $ms() + 36e6, 'vlastna' => $id, 'va' => $va, 'rus' => $m['rus'], 'obt' => 'normalna' );
		$a1 = $akc( $b );
		if ( is_wp_error( $a1 ) ) { $zle_( $me, 'nezačala: ' . $ch( $a1 ) ); continue; }
		$pr = $uc( 1 );
		$r  = $akc( array( 'akcia' => 'zrusit', 'id' => $a1['id'] ) );
		if ( is_wp_error( $r ) || $uc( 1 ) !== $pr ) { $zle_( $me, 'opustenie' ); }
		$a2 = $akc( $b );
		if ( is_wp_error( $a2 ) ) { $zle_( $me, 'po opustení nezačala: ' . $ch( $a2 ) ); continue; }
		$a3 = $akc( $b ); // zavretá hra bez opustenia
		if ( is_wp_error( $a3 ) ) { $zle_( $me, 'po zavretí hry nezačala: ' . $ch( $a3 ) ); continue; }
		if ( 1 !== (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_misie WHERE user_id = 1 AND stav = 'ide'" ) ) { $zle_( $me, 'naraz ide viac misií' ); }
		$jazda( $a3['id'], $z, $c, 0.05 );
		$fin = array( 'akcia' => 'hotovo', 'hod' => array(), 'prace' => 5, 'nak' => 0 );
		$daleko = $akc( array( 'id' => $a3['id'] ) + $fin );
		if ( ! is_wp_error( $daleko ) && ( $z === $c || mytn_vzd( $st[ $z ][1] / 1e7, $st[ $z ][2] / 1e7, $st[ $c ][1] / 1e7, $st[ $c ][2] / 1e7 ) > 3 ) ) { $zle_( $me, 'vyplatila sa na štarte' ); continue; }
		$poloha( $c, MYTN_AREAL_KONIEC[ $id ] ?? null );
		if ( $dva ) { $dvojica( $id, 7 ); }
		if ( mytn_vzd( $st[ $z ][1] / 1e7, $st[ $z ][2] / 1e7, $st[ $c ][1] / 1e7, $st[ $c ][2] / 1e7 ) > 3 && ! is_wp_error( $akc( array( 'id' => $a3['id'] ) + $fin ) ) ) { $zle_( $me, 'vyplatila sa bez prejdenej cesty' ); continue; }
		$jazda( $a3['id'], $z, $c, 1, $va ? 170 : 0 );
		if ( ! is_wp_error( $akc( array( 'id' => $a2['id'] ) + $fin ) ) ) { $zle_( $me, 'vyplatila sa opustená jazda' ); }
		$pr = $uc( 1 );
		$h  = $akc( array( 'id' => $a3['id'] ) + $fin );
		if ( is_wp_error( $h ) ) { $zle_( $me, 'nedokončila sa: ' . $ch( $h ) ); continue; }
		$po = $uc( 1 );
		if ( $po[0] - $pr[0] < 0.4 * $a3['peniaze'] || $h['peniaze'] < 1 ) { $zle_( $me, 'odmena ' . ( $po[0] - $pr[0] ) . ' € z ' . $a3['peniaze'] ); }
		$po2 = $uc( 2 );
		$h2  = $akc( array( 'id' => $a3['id'] ) + $fin );
		if ( is_wp_error( $h2 ) || $h2['peniaze'] !== $h['peniaze'] || $uc( 1 ) !== $po || $uc( 2 ) !== $po2 ) { $zle_( $me, 'druhá výplata' ); }
		$z2 = $akc( array( 'akcia' => 'zrusit', 'id' => $a3['id'] ) );
		if ( ! is_wp_error( $z2 ) || 'hotova' !== $wpdb->get_var( 'SELECT stav FROM wp_mytn_misie WHERE id = ' . $a3['id'] ) ) { $zle_( $me, 'splnená sa dá zrušiť' ); }
		$poloha( $z ); if ( $dva ) { $dvojica( $id, 0 ); }
		$a4 = $akc( $b ); $ma = ( 'vzdy' === $m0['opak'] && ! mytn_mj_viazana( $id ) ) || ! empty( $h['nezap'] );
		if ( $ma === is_wp_error( $a4 ) ) { $zle_( $me, "opakovanie ({$m0['opak']}): " . ( $ch( $a4 ) ?: 'dovolené' ) ); }
		if ( $vypis ) { echo "$me {$a3['km']} km, {$a3['peniaze']} €, vyplatené ", $po[0] - $pr[0], ' €', $dva ? ', dvaja' : '', empty( $h['nezap'] ) ? '' : ', nezapísaná', getenv( 'ROZPIS' ) ? ' ' . json_encode( array_filter( array_diff_key( $h, array( 'profil' => 1, 'hod' => 1, 'hlavne' => 1, 'misieStanic' => 1 ) ) ), JSON_UNESCAPED_UNICODE ) : '', "\n"; }
		$n++;
	}
}
foreach ( array_unique( array_map( fn( $q ) => substr( $q, 0, 230 ), $wpdb->dlhe ) ) as $q ) { if ( ++$dl > 8 ) { break; } $zle_( 'databáza', $q ); }
echo "prešlo $n jázd, chýb ", count( $ZLE ), "\n";
exit( $ZLE ? 1 : 0 );
