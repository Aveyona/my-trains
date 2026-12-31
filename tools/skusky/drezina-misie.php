<?php
/** Misie s drezinou na kóde servera: nočná misia, pokuta, poradie, dvojica, odmena každému celá a drezina obom raz. php tools/skusky/drezina-misie.php, pár sekúnd. */
require __DIR__ . '/server-zaklad.php';
if ( ! function_exists( 'add_user_meta' ) ) { function add_user_meta( $u, $k, $v, $j = false ) { global $META; if ( $j && isset( $META[ $u ][ $k ] ) ) { return false; } $META[ $u ][ $k ] = $v; return true; } }
$wpdb->query( 'CREATE UNIQUE INDEX IF NOT EXISTS poh_raz ON wp_mytn_pohyby (raz)' );
foreach ( array( 'spravy' => 'id INTEGER PRIMARY KEY, od INT, komu INT, typ TEXT, text TEXT, ciel INT, cas INT', 'hraci' => 'user_id INTEGER PRIMARY KEY, data TEXT, cas INT, rezim TEXT' ) as $t => $s ) { $wpdb->query( "CREATE TABLE IF NOT EXISTS wp_mytn_$t ($s)" ); }
$D = json_decode( file_get_contents( MYTN_DIR . 'data/misie-drezina.json' ), true );
$C = mytn_misie_clean( $D );
over( 'všetky misie a úlohy prešli očistením', array( count( $D['hlavne'] ), count( $D['bocne'] ) ), array( count( $C['hlavne'] ), count( $C['bocne'] ) ) );
over( 'stanice sú v sieti a každá misia má dve variácie', array( 3, 3, 6 ), array( count( array_filter( array_column( $C['hlavne'], 'zac' ) ) ), count( array_filter( array_column( $C['hlavne'], 'ciel' ) ) ), array_sum( array_map( fn( $m ) => count( $m['var'] ), $C['hlavne'] ) ) ) );
update_option( 'mytn_misie_moje', array_diff_key( $C, array( 'obt' => 1 ) ) );
foreach ( array( 1, 2 ) as $u ) { mytn_pripis( $u, 0, 1, 0, false, 'spolu', false ); }
$ms = fn() => (int) round( microtime( true ) * 1000 );
$ch = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';
$po = fn() => array_column( mytn_misie_cfg()['hlavne'], 'id' );
$eu = fn( $u ) => (int) mytn_profil( $u )['peniaze'];
$ix = fn( $n ) => array_key_first( array_filter( $st, fn( $s ) => $n === $s[0] ) );
$prijmi = fn( $k, $ob = 'normalna' ) => rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'rusen', 'zac' => $ix( $C['hlavne'][ $k ]['zac'] ), 'ciel' => $ix( $C['hlavne'][ $k ]['ciel'] ), 'plan' => $ms() + 9e6, 'vlastna' => $k, 'obt' => $ob ) );
$daj = function ( $u, $n ) { $m = get_user_meta( $u, 'mytn_drez', true ); $m['z'] -= $n; update_user_meta( $u, 'mytn_drez', $m ); };
over( 'pred krádežou sa nič neponúka', array(), $po() );
over( 'útek bez začiatku', 'Nočná misia už skončila, začni ju znova.', $ch( rest( array( 'akcia' => 'drezutek' ) ) ) );
mytn_pripis( 1, 0, 2000, 0, false, 'spolu', false ); $z = $eu( 1 );
rest( array( 'akcia' => 'drezzac', 'obt' => 'narocna' ) );
over( 'pokuta', 500, rest( array( 'akcia' => 'drezchyt' ) )['eur'] ); over( 'zopakovaná požiadavka nepokutuje znova', 0, rest( array( 'akcia' => 'drezchyt' ) )['eur'] ); over( 'pokuta je na účte', $z - 500, $eu( 1 ) );
over( 'príliš rýchly útek', 'Drezina nemohla byť tak rýchlo preč.', $ch( rest( array( 'akcia' => 'drezutek' ) ) ) );
$daj( 1, 110000 ); $r = rest( array( 'akcia' => 'drezutek' ) ); over( 'prvý útek v náročnej', array( 25000, 300, 1 ), array( $r['eur'], $r['xp'], $r['prvy'] ) ); over( 'peniaze prišli raz', $z - 500 + 25000, $eu( 1 ) );
over( 'odomkla sa prvá misia', array( 'hdrez1' ), array_column( $r['misie']['hlavne'], 'id' ) );
foreach ( array( 6250, 0 ) as $e ) { rest( array( 'akcia' => 'drezzac', 'obt' => 'narocna' ) ); $daj( 1, 110000 ); over( 'opakovanie za štvrtinu a raz za deň', $e, rest( array( 'akcia' => 'drezutek' ) )['eur'] ); }
// nočná misia vo dvojici: začína vodič, druhý sa pridá, výsledok dostanú obaja
$META[3] = $META[4] = array(); foreach ( array( 3, 4 ) as $u ) { mytn_pripis( $u, 0, 2000, 0, false, 'spolu', false ); } $dn = array( 'vodic' => 3, 'rola' => 'pomocnik', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0 ); mytn_spol_uloz( 3, array( 's' => 4 ) + $dn ); mytn_spol_uloz( 4, array( 's' => 3 ) + $dn );
$dr = fn( $u, $b ) => mytn_drez_rest( $u, $b, $ms() );
over( 'sám môže začať aj ten, kto má dvojicu', '', $dr( 4, array( 'akcia' => 'drezzac', 'sam' => 1 ) )['druhy'] ); $dr( 4, array( 'akcia' => 'drezprec', 'z' => 0 ) ); delete_user_meta( 4, 'mytn_dreznoc' ); over( 'nočnú misiu začína vodič', true, str_contains( $ch( $dr( 4, array( 'akcia' => 'drezzac' ) ) ), 'Misiu začína' ) ); over( 'pridať sa dá až po začiatku', 'Druhý hráč už nočnú misiu nehrá.', $ch( $dr( 4, array( 'akcia' => 'drezprid' ) ) ) );
$noc = function ( $ob ) use ( $dr, $ms ) { $z = $dr( 3, array( 'akcia' => 'drezzac', 'obt' => $ob ) )['z']; over( 'druhému príde výzva', $z, mytn_spol_stav( 4, $ms() )['noc'] ?? 0 ); $dr( 4, array( 'akcia' => 'drezprid' ) ); return $z; };
$z = $noc( 'normalna' ); $dr( 3, array( 'akcia' => 'dreznoc', 'z' => $z, 'd' => array( 'V' => 3, 'ja' => array( 1.234, 5 ), 'zlý kľúč' => 'text', 'S' => array( array( 1, 2, 3 ) ) ) ) ); over( 'druhá hra dostane len čísla', array( 'V' => 3.0, 'ja' => array( 1.23, 5.0 ), 'S' => array( array( 1.0, 2.0, 3.0 ) ) ), $dr( 4, array( 'akcia' => 'dreznoc', 'z' => $z, 'd' => array( 'd' => 0 ) ) )['d'] );
over( 'druhý výsledok nehlási', 'Drezinu vedie druhý hráč.', $ch( $dr( 4, array( 'akcia' => 'drezutek' ) ) ) ); $e3 = $eu( 3 ); $e4 = $eu( 4 ); $dr( 3, array( 'akcia' => 'drezchyt', 'zle' => 'dobehol' ) ); $r = $dr( 4, array( 'akcia' => 'dreznoc', 'z' => $z, 'd' => null ) ); over( 'dobehnutie políciou platia obaja', array( 'dobehol', 500, -500, -500 ), array( $r['zle'], $r['eur'], $eu( 3 ) - $e3, $eu( 4 ) - $e4 ) ); over( 'po dobehnutí je misia na konci', 'Nočná misia už skončila, začni ju znova.', $ch( $dr( 3, array( 'akcia' => 'drezutek' ) ) ) );
foreach ( array( 1, 0 ) as $pom ) { $z = $noc( 'lahka' ); $dr( 4, array( 'akcia' => 'dreznoc', 'z' => $z, 'd' => array( 'd' => $pom ) ) ); $daj( 3, 110000 ); $e4 = $eu( 4 ); $r = $dr( 3, array( 'akcia' => 'drezutek' ) ); $q = $dr( 4, array( 'akcia' => 'dreznoc', 'z' => $z, 'd' => null ) )['hotovo']; over( $pom ? 'kto pomohol, má rovnakú odmenu' : 'kto nepomohol, nemá nič', $pom ? array( 5000, 5000, 5000 ) : array( 1250, 0, 0 ), array( $r['eur'], $q['eur'], $eu( 4 ) - $e4 ) ); }
over( 'sám nemôže', 'Táto misia je pre dvoch. Na mape hráčov (M) vyber hráča a pozvi ho do misie.', $ch( $prijmi( 'hdrez1' ) ) );
$dvoj = function ( $v = 1 ) use ( $ms ) { $d = array( 'vodic' => $v, 'rola' => 'pumpar', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0 ); mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d ); };
$dvoj( 2 ); over( 'prijíma vodič', 'Misiu prijíma ten, kto drezinu vedie. Ty nastúp k nemu.', $ch( $prijmi( 'hdrez1' ) ) ); over( 'parťákovi stačí zachránená drezina druhého', '', mytn_drez_preco( 2, 'hdrez1' ) );
$dvoj(); over( 'poradie', 'Najprv splňte predchádzajúcu misiu s drezinou.', $ch( $prijmi( 'hdrez2' ) ) );
$jazda = function ( $k, $uloh, $ob = 'normalna' ) use ( $prijmi, $ms, $ch, $wpdb, $C, $st, $ix ) {
	$p = $prijmi( $k, $ob ); if ( is_wp_error( $p ) ) { return $p; }
	over( "$k: parťák čaká na zastavenie", 'Počkaj, kým drezina zastaví.', $ch( mytn_drez_rest( 2, array( 'akcia' => 'drezkrok', 'i' => 0 ), $ms() ) ) );
	for ( $i = 0; $i < $uloh; $i++ ) { mytn_drez_rest( 1, array( 'akcia' => 'drezstoj', 'i' => $i ), $ms() ); $r = mytn_drez_rest( 2, array( 'akcia' => 'drezkrok', 'i' => $i ), $ms() ); }
	if ( $uloh ) { over( "$k: stav pre hru", array( $k, ( 1 << $uloh ) - 1, $C['hlavne'][ $k ]['bocne'][0] ), array( $r['spol']['dm'], $r['spol']['dr'], $r['spol']['drk'][0] ) ); }
	$c = $ix( $C['hlavne'][ $k ]['ciel'] ); $wpdb->query( 'DELETE FROM wp_mytn_hraci' ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0 ) ) ) );
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $ms() - 7200000 ) . " WHERE stav = 'ide'" );
	return rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array() ) ) + array( 'prij' => $p['peniaze'] );
};
$r = mytn_drez_rest( 2, array( 'akcia' => 'drezrytmus', 't' => 2 ), $ms() ); over( 'rytmus parťáka vidia obaja', array( 0, 2 ), $r['spol']['tp'] );
foreach ( MYTN_DREZ as $j => $k ) {
	$a = $eu( 2 ); $r = $jazda( $k, 3 ); if ( is_wp_error( $r ) ) { over( $k, '', $ch( $r ) ); break; }
	over( "$k: základ, postup a drezina", array( $C['hlavne'][ $k ]['eur'] * 2, $j + 1, 2 === $j ? 1 : 0 ), array( $r['prij'], $r['drez']['n'], $r['drez']['dar'] ) ); over( "$k: parťák má celú odmenu", $r['peniaze'], $eu( 2 ) - $a );
}
$g = fn( $u ) => (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_garaz WHERE user_id = $u AND typ = 'drezina'" ); over( 'drezinu majú obaja po jednej', array( 1, 1 ), array( $g( 1 ), $g( 2 ) ) );
over( 'v ten istý deň sa misia neponúka', array(), array_values( array_diff( $po(), array() ) ) );
$wpdb->query( "UPDATE wp_mytn_misie SET koniec = koniec - 90000000" ); delete_user_meta( 2, 'mytn_drez_den_hdrez1' ); $a = $eu( 2 ); $r = $jazda( 'hdrez1', 2 ); over( 'opakovanie za štvrtinu aj pre parťáka', array( 3000, $r['peniaze'], 0 ), array( $r['prij'], $eu( 2 ) - $a, $r['drez']['dar'] ) );
$META[3] = $META[4] = array(); over( 'kúpiť sa nedá', 'Toto vozidlo sa nepredáva, dá sa získať len za misie.', $ch( mytn_garaz_rest( new WP_REST_Request( array( 'akcia' => 'kup', 'rusen' => 1, 'typ' => 'drezina' ) ) ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
