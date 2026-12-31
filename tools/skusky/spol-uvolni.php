<?php
/** Dvojica sa uvoľní, keď druhý hráč odíde alebo misia skončí bez neho; F5 a kto sedí vo vlaku, ostáva. php tools/skusky/spol-uvolni.php */
$JA = 1;
function get_current_user_id() { return $GLOBALS['JA']; }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'dvaja', 'karci', 'spolocne' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_mytn_spravy (id INTEGER PRIMARY KEY, od INT, komu INT, typ TEXT, text TEXT, ciel INT, cas INT)' );
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_mytn_hraci (user_id INTEGER PRIMARY KEY, data TEXT, cas INT, rezim TEXT)' );
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_mytn_tu (kto TEXT PRIMARY KEY, user_id INT, kde TEXT, od INT, cas INT)' );
$zle = 0;
$ok  = function ( $t, $x ) use ( &$zle ) { echo $x ? 'ok   ' : 'ZLE  ', $t, "\n"; $zle += $x ? 0 : 1; };
$T   = 1800000000000;
$nova = function ( $rola = 'domino', $od = 0 ) use ( &$T, $wpdb ) {
	$T += 100000000; $d = array( 'vodic' => 1, 'rola' => $rola, 'od' => $T - 600000 + $od, 'cis' => random_int( 1, 1e9 ), 'poz' => 2, 'st' => array(), 'voz' => 0, 'kar' => 1, 'karc' => 2, 'kark' => array( 'a', 'b' ) );
	mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d ); delete_user_meta( 1, 'mytn_vezie' ); delete_user_meta( 2, 'mytn_vezie' ); $wpdb->query( 'DELETE FROM wp_mytn_tu' ); $wpdb->query( 'DELETE FROM wp_mytn_spravy' );
};
$tu  = function ( $u ) use ( &$T, $wpdb ) { $wpdb->query( "DELETE FROM wp_mytn_tu WHERE kto = 'u$u'" ); $wpdb->query( "INSERT INTO wp_mytn_tu (kto, user_id, kde, od, cas) VALUES ('u$u', $u, 'menu', $T, $T)" ); };
$sed = function () use ( &$T ) { update_user_meta( 2, 'mytn_vezie', wp_json_encode( array( 'k' => 'h1', 'cas' => $T ) ) ); };
$beh = function ( $min, $f ) use ( &$T ) { for ( $i = 0; $i < $min * 6; $i++ ) { $T += 10000; $f( $i ); mytn_spol_stav( 1, $T ); } };
$sprava = fn( $komu ) => (string) $wpdb->get_var( "SELECT text FROM wp_mytn_spravy WHERE typ = 'spolkoniec' AND komu = $komu" );

$nova(); $beh( 20, function ( $i ) use ( $tu ) { if ( 0 === $i % 6 ) { $tu( 2 ); } } ); $ok( 'druhý hráč v menu alebo inde v hre ostáva vo dvojici', mytn_spol( 1, $T ) && mytn_spol( 2, $T ) );
$nova(); $beh( 3, fn() => 0 ); $ok( 'tri minúty bez spojenia (F5, výpadok) dvojicu nezrušia', (bool) mytn_spol( 1, $T ) );
$tu( 2 ); $beh( 4, fn() => 0 ); $ok( 'po návrate sa čas ráta odznova', (bool) mytn_spol( 1, $T ) );
$beh( 6, fn() => 0 ); $ok( 'zatvorené okno: po piatich minútach sú voľní obaja', ! mytn_spol_meta( 1 ) && ! mytn_spol_meta( 2 ) && 'preč' === $sprava( 1 ) );
$nova(); $sed(); mytn_spol_po_misii( 1, $T ); $d = mytn_spol( 1, $T ); $ok( 'zrušená misia: kto sedí vo vlaku, ostáva a rozrobená práca je preč', $d && ! isset( $d['kar'] ) && ! isset( $d['karc'] ) );
$nova(); mytn_spol_po_misii( 1, $T ); $ok( 'zrušená misia: kto vo vlaku nie je, je hneď voľný', ! mytn_spol_meta( 2 ) && ! mytn_spol_meta( 1 ) && 'nič' === $sprava( 1 ) && 'nič' === $sprava( 2 ) );
$nova( 'domino', 500000 ); mytn_spol_po_misii( 1, $T ); $ok( 'čerstvá dvojica má čas nastúpiť', (bool) mytn_spol( 1, $T ) );
$nova(); mytn_spol_po_misii( 1, $T, 50 ); $ok( 'dokončená misia, na ktorej pracoval: ostáva', (bool) mytn_spol( 1, $T ) );
$nova(); mytn_spol_misia( 2, $T, 'hranna1' ); $ok( 'pomocník začal vlastnú misiu: vodič je voľný', ! mytn_spol_meta( 1 ) && 'sám' === $sprava( 1 ) );
$nova( 'druhyvlak' ); mytn_spol_misia( 2, $T, 'hkna5' ); $ok( 'druhý rušňovodič si svoju misiu berie a dvojica ostáva', (bool) mytn_spol( 1, $T ) );
$nova(); mytn_spol_koniec( 2, $T ); $ok( 'tlačidlo Ukončiť uvoľní oboch', ! mytn_spol_meta( 1 ) && ! mytn_spol_meta( 2 ) && '' === $sprava( 1 ) );
// Nočná zmena a ostatné pešie misie: druhý hráč nikdy nesedí vo vlaku, o ňom vie server len z ohlasu otvorenej hry
$nova( 'pumpar' ); mytn_spol_po_misii( 1, $T ); mytn_spol_misia( 1, $T ); mytn_spol_misia( 2, $T ); $ok( 'pešia misia: začiatok a koniec misie druhého hráča nevyhodia', mytn_spol( 1, $T ) && mytn_spol( 2, $T ) );
$beh( 40, function ( $i ) use ( $tu ) { if ( 0 === $i % 6 ) { $tu( 2 ); } } ); $ok( 'pešia misia: 40 minút hry dvojicu nezruší', mytn_spol( 1, $T ) && mytn_spol( 2, $T ) );
echo $zle ? "$zle chýb\n" : "bez chýb\n"; exit( $zle ? 1 : 0 );
