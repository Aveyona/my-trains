<?php
/**
 * Cestujúci bez lístka na skutočnom kóde servera: pokuta raz za jazdu, penalizácia rušňovodiča bez trestných bodov, lístok, kontrola hráčom, ktorý je sprievodca, málo peňazí, nastavenie.
 * Spustenie z priečinka my-trains: php tools/skusky/cestujuci.php (treba pdo_sqlite)
 */
function mytn_server_ohlas() {}
class WP_REST_Response { public $data; function __construct( $d = null ) { $this->data = $d; } }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'listok', 'vezie', 'cestujuci' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$t   = (int) round( microtime( true ) * 1000 );
$p   = fn( $u = 1 ) => (array) $wpdb->get_row( "SELECT peniaze, xp FROM wp_mytn_profil WHERE user_id = $u" );
$r   = fn( $u, $in, $n = 0 ) => mytn_cestujuci_rest( $u, $in, $t + $n );
$ch  = fn( $x ) => is_wp_error( $x ) ? $x->get_error_message() : 'bez chyby';
foreach ( array( 1, 2, 3, 4 ) as $u ) { $wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => 5000, 'peniaze' => 4 === $u ? 25 : 1000, 'km' => 0, 'misie' => 0, 'druhy' => '{}' ) ); }
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_usermeta (user_id INTEGER, meta_key TEXT, meta_value TEXT)' );
$sedi = function ( $u, $k, $d, $rola = 'cestujuci', $n = 0 ) use ( $t ) {
	global $META, $wpdb; mytn_vezie_zapis( $u, array( 'k' => $k, 'rola' => $rola, 'cest' => 'cestujuci' === $rola ? 1 : 0, 'm' => array( $d, 0.7, 2.5, 2.4, 1, 0 ) ), $t + $n );
	$wpdb->query( "DELETE FROM wp_usermeta WHERE user_id = $u" );
	$wpdb->insert( 'wp_usermeta', array( 'user_id' => $u, 'meta_key' => 'mytn_vezie', 'meta_value' => $META[ $u ]['mytn_vezie'] ) );
};

$x = $r( 1, array( 'akcia' => 'cespokuta', 'k' => 'g170884' ) );
over( 'bez lístka pokuta 60 €, bez preukazu žiadne XP', array( 60, 0, 940, 5000 ), array( $x['eur'], $x['xp'], (int) $p()['peniaze'], (int) $p()['xp'] ) );
$x = $r( 1, array( 'akcia' => 'cespokuta', 'k' => 'g170884' ), 60000 );
over( 'v tom istom vlaku druhá nepríde', array( 1, 940 ), array( $x['uz'], (int) $p()['peniaze'] ) );
unset( $META[1]['mytn_cierny'] );
$r( 1, array( 'akcia' => 'cespokuta', 'k' => 'g170884' ) );
over( 'ani pri dvoch kontrolách naraz', 940, (int) $p()['peniaze'] );
$r( 1, array( 'akcia' => 'cespokuta', 'k' => 'g170885' ), 70000 );
over( 'v ďalšom vlaku áno', 880, (int) $p()['peniaze'] );
over( 'zlé označenie vlaku', 'Tento vlak sa nenašiel.', $ch( $r( 1, array( 'akcia' => 'cespokuta', 'k' => "g1'x" ) ) ) );

$META[2]['mytn_vycvik'] = json_encode( array( 'ok' => $t - 1000 ) );
over( 'druhý hráč má preukaz rušňovodiča', true, mytn_vycvik_ma( 2 ) );
$x = $r( 2, array( 'akcia' => 'cespokuta', 'k' => 'g170884' ) );
over( 'rušňovodič príde aj o 20 XP, trestné body nedostane', array( 60, 20, 4980, 0 ), array( $x['eur'], $x['xp'], (int) $p( 2 )['xp'], mytn_profil( 2 )['tresty']['b'] ) );
$x = $r( 4, array( 'akcia' => 'cespokuta', 'k' => 'g170884' ) );
over( 'kto nemá dosť, zaplatí, čo má', array( 25, 0 ), array( $x['eur'], (int) $p( 4 )['peniaze'] ) );

$META[3]['mytn_cesta'] = json_encode( array( 'od' => $t, 'do' => 5, 'km' => 10, 'zv' => 10 ) );
over( 's lístkom nič', array( 1, 1000 ), array( $r( 3, array( 'akcia' => 'cespokuta', 'k' => 'g170884' ), 1000 )['listok'], (int) $p( 3 )['peniaze'] ) );
over( 'lístok inam v tomto vlaku neplatí', 60, $r( 3, array( 'akcia' => 'cespokuta', 'k' => 'g170884', 'mimo' => 1 ), 1000 )['eur'] );

// lístok na čas: hodina jazdy bez smeru
$c = fn( $in, $n = 0, $u = 5 ) => mytn_listok_rest( $u, array( 'akcia' => 'cescas' ) + $in, $t + $n );
$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => 5, 'xp' => 0, 'peniaze' => 20, 'km' => 0, 'misie' => 0, 'druhy' => '{}' ) );
over( 'bez kúpy len povie cenu', array( 6, 0, 20 ), array( $c( array() )['eur'], $c( array() )['zost'], (int) $p( 5 )['peniaze'] ) );
$x = $c( array( 'kup' => 1 ) );
over( 'hodina stojí 6 €', array( 3600000, 14, 14 ), array( $x['zost'], (int) $x['profil']['peniaze'], (int) $p( 5 )['peniaze'] ) );
over( 'platí v každom vlaku, aj keď má lístok inam', array( 1, 1 ), array( $r( 5, array( 'akcia' => 'cespokuta', 'k' => 'g170884', 'mimo' => 1 ), 3500000 )['listok'], $r( 5, array( 'akcia' => 'cespokuta', 'k' => 'h7' ), 3500000 )['listok'] ) );
over( 'druhá hodina sa pripočíta', 3600000 + 1800000, $c( array( 'kup' => 1 ), 1800000 )['zost'] );
over( 'po uplynutí je pokuta', array( 0, 8 ), array( $c( array(), 7200001 )['zost'], $r( 5, array( 'akcia' => 'cespokuta', 'k' => 'g170884' ), 7200001 )['eur'] ) );
over( 'bez peňazí nič nekúpi', array( 'Na lístok nemáš dosť peňazí.', 0 ), array( $ch( $c( array( 'kup' => 1 ), 7300000 ) ), $c( array(), 7300000 )['zost'] ) );
$META[3]['mytn_listok_cas'] = (string) ( $t + 5 * 3600000 );
over( 'najviac päť hodín dopredu', array( 'Lístok na čas máš kúpený na dosť dlho dopredu.', 1000 ), array( $ch( $c( array( 'kup' => 1 ), 0, 3 ) ), (int) $p( 3 )['peniaze'] + 60 ) );
unset( $META[3]['mytn_listok_cas'] );

// kontroluje hráč
$n = 10 * 3600000;
$sedi( 1, 'g99', 2, 'sprievodca', $n );
$sedi( 2, 'g99', 2, 'cestujuci', $n );
over( 'bez preukazu sprievodcu nekontroluje', 'Lístky kontroluje len sprievodca.', $ch( $r( 1, array( 'akcia' => 'ceskontrola', 'komu' => 2 ), $n ) ) );
$META[1]['mytn_sprievodca'] = json_encode( array( 'ok' => $t - 1000 ) );
$x = $r( 1, array( 'akcia' => 'ceskontrola', 'komu' => 2 ), $n );
over( 'sprievodca dá pokutu a cestujúci dostane správu', array( 0, 60, '60|20' ), array( $x['listok'], $x['eur'], $wpdb->get_var( "SELECT text FROM wp_mytn_spravy WHERE typ = 'vezpokuta' AND komu = 2" ) ) );
over( 'druhýkrát nie', array( 1, 0 ), array_values( array_intersect_key( $r( 1, array( 'akcia' => 'ceskontrola', 'komu' => 2 ), $n + 1000 ), array( 'uz' => 1, 'eur' => 1 ) ) ) );
$sedi( 2, 'g99', 3, 'cestujuci', $n );
over( 'v inom vozni nekontroluje', 'Tento cestujúci už v tvojom vozni nie je.', $ch( $r( 1, array( 'akcia' => 'ceskontrola', 'komu' => 2 ), $n ) ) );
$sedi( 3, 'g99', 2, 'sprievodca', $n );
over( 'kto nehrá ako cestujúci, pokutu nedostane', 'Tento cestujúci už v tvojom vozni nie je.', $ch( $r( 1, array( 'akcia' => 'ceskontrola', 'komu' => 3 ), $n ) ) );

$OPT['mytn_rv_nast'] = array( 'ceur' => 0, 'cxp' => 0 );
$x = $r( 1, array( 'akcia' => 'cespokuta', 'k' => 'g5' ), 2 * $n );
over( 'nula v administrácii pokutu vypne', 0, $x['eur'] );
// ruleta v Ružomberku: skutočná poloha cestujúceho a skutočná herňa
if ( ! function_exists( 'mytn_herna_rest' ) ) { require MYTN_DIR . 'includes/herna.php'; }
mytn_herna_install();
$teraz = (int) round( microtime( true ) * 1000 );
$v     = function ( $a = 'vstup' ) use ( $ch ) { $r = mytn_herna_rest( new WP_REST_Request( array( 'akcia' => $a, 'tipy' => array( 1, 2, 3 ) ) ) ); return is_wp_error( $r ) ? mb_substr( $r->get_error_message(), 0, 34 ) : 'pustí'; };
$stoji = function ( $kde ) use ( $teraz, $wpdb ) {
	global $META;
	$s = current( array_filter( mytn_stanice_siet(), fn( $s ) => $s[0] === $kde ) );
	mytn_vezie_zapis( 1, array( 'k' => 'n', 'p' => array( $s[1] / 1e7, $s[2] / 1e7, 0 ) ), $teraz );
	$wpdb->query( "DELETE FROM wp_usermeta WHERE user_id = 1" );
	$wpdb->insert( 'wp_usermeta', array( 'user_id' => 1, 'meta_key' => 'mytn_vezie', 'meta_value' => $META[1]['mytn_vezie'] ) );
};
$wpdb->query( 'DELETE FROM wp_usermeta' );
over( 'ruleta: kto nie je v hre online, nevojde', 'Server nevie, že si v stanici Ružo', $v() );
$stoji( 'Kraľovany' );
over( 'ruleta: cestujúci v inej stanici nevojde', 'K rulete sa dostaneš len pešo v st', $v() );
$sedi( 1, 'g99', 2, 'cestujuci', $teraz - $t );
over( 'ruleta: cestujúci vo vlaku nevojde', 'K rulete sa dostaneš len pešo v st', $v() );
$stoji( 'Ružomberok' );
over( 'ruleta: cestujúci pešo v Ružomberku vojde', 'pustí', $v() );
$stoji( 'Kraľovany' );
over( 'ruleta: po odchode inam už nestaví', 'K rulete sa dostaneš len pešo v st', $v( 'vlak' ) );
$wpdb->query( 'DELETE FROM wp_usermeta' );
$hrac = function ( $pes ) use ( $wpdb, $teraz ) { $wpdb->query( 'DELETE FROM wp_mytn_hraci' ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'cas' => $teraz, 'data' => json_encode( array( 'pes' => $pes ) ) ) ); };
$rk   = current( array_filter( mytn_stanice_siet(), fn( $s ) => 'Ružomberok' === $s[0] ) );
$hrac( null );
over( 'ruleta: rušňovodič v kabíne nevojde', 'K rulete sa dostaneš len pešo v st', $v() );
$hrac( array( $rk[1] / 1e7, $rk[2] / 1e7, 0, 0 ) );
over( 'ruleta: kto v Ružomberku vystúpil z vlaku, vojde', 'pustí', $v() );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
