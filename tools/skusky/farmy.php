<?php
// Farmy proti nákaze na serveri: kúpa, poradie misií, odmena podľa nákazy, opakovanie, záchrana a denný príjem. php tools/skusky/farmy.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' ); $wpdb->query( 'CREATE UNIQUE INDEX f1 ON wp_mytn_farmy (user_id, farma)' );
foreach ( $INIT[20] as $f ) { if ( str_contains( ( new ReflectionFunction( $f ) )->getFileName(), 'farmy.php' ) ) { $f(); $f(); } }
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_far_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 100000, xp = 0 WHERE user_id = $u" ); }
$H = mytn_misie_moje(); $men = array_column( $st, 0 );
over( 'tri misie a šesť úloh sa pridali celé', array( 3, 6, array( 'Dunajská Streda', 'Zemianska Olča', 'Zemianska Olča' ), array( 'Zemianska Olča', 'Nové Zámky', 'Veľké Leváre' ), array( 1, 2, 3 ) ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_values( array_column( $H['hlavne'], 'zac' ) ), array_values( array_column( $H['hlavne'], 'ciel' ) ), array_values( array_map( fn( $m ) => count( $m['bocne'] ), $H['hlavne'] ) ) ) );
over( 'texty sa neskrátili', true, array_reduce( json_decode( file_get_contents( MYTN_DIR . 'data/misie-farmy.json' ), true )['hlavne'], fn( $a, $m ) => $a && in_array( $m['t'], array_column( $H['hlavne'], 't' ), true ), true ) );
$jazda = function ( $u, $id, $nak = 0, $obt = 'lahka', $mes = 0 ) use ( $wpdb, $st, $men, $H ) {
	$GLOBALS['UID'] = $u; $z = array_search( $H['hlavne'][ $id ]['zac'], $men, true ); $c = array_search( $H['hlavne'][ $id ]['ciel'], $men, true );
	$r = rest( array( 'akcia' => 'prijat', 'druh' => 'naklad', 'zac' => $z, 'ciel' => $c, 'co' => 'kontajnery', 'vlastna' => $id, 'obt' => $obt, 'plan' => time() * 1000 + 3600000 ) );
	if ( is_wp_error( $r ) ) { return $r->m; }
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = 1000, plan = ' . ( ( time() - $mes * 60 ) * 1000 ) . ' WHERE id = ' . $r['id'] );
	$wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0, 'voz' => array( 'SGS' ) ) ), 'cas' => time() * 1000 ) );
	$h = rest( array( 'akcia' => 'hotovo', 'id' => $r['id'], 'prace' => 2, 'nak' => $nak ) ); return is_wp_error( $h ) ? $h->m : $h;
};
$k = array( 'akcia' => 'kup', 'farma' => 'agat', 'cena' => 60000 );
over( 'bez farmy misia nejde', true, str_contains( $jazda( 1, 'hfarma1' ), 'Agátový dvor' ) );
$F = array_values( array_filter( mytn_misie_stanic_cfg( 1 ), fn( $q ) => str_starts_with( $q['id'], 'hfarma' ) ) ); // iné misie do skúšky nepatria
over( 'bez farmy nie je v ponuke hry, v zozname staníc je zamknutá', array( 0, 3, false, 'specialna' ), array( count( mytn_misie_cfg()['hlavne'] ), count( $F ), $F[0]['ok'], $F[0]['typ'] ) );
over( 'iná cena', true, str_contains( $P( array( 'cena' => 1 ) + $k ), 'Potvrď' ) );
$r = $P( $k ); over( 'kúpa', array( 1, 0, 40000, 'hfarma1' ), array( $r['farmy'][0]['ja'] ?? $r, $r['farmy'][0]['zach'] ?? 9, $ma(), $r['misie'][0]['id'] ?? '' ) );
over( 'druhá kúpa tej istej nič nestrhne', array( 'Na účte nemáš dosť peňazí.', 40000 ), array( $P( $k ), $ma() ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000 WHERE user_id = 1' ); over( 'ani s peniazmi', array( 'Táto farma je už tvoja, nič sme ti nestrhli.', 100000 ), array( $P( $k ), $ma() ) );
over( 'tú istú farmu kúpi aj druhý hráč', 1, $P( $k, 2 )['farmy'][0]['ja'] ?? 0 );
over( 'druhá misia až po prvej', 'Najprv splň predchádzajúcu misiu tejto farmy.', $jazda( 1, 'hfarma2' ) );
over( 'nákaza 100: nič, misia sa neráta', array( true, 100000, 0 ), array( str_contains( $jazda( 1, 'hfarma1', 100 ), 'nepodarila' ), $ma(), (int) mytn_far_moje( 1 )['agat']->hotove ) );
// základná suma bez bežných príplatkov hry: jazda na jednotku 10 % a hodnosť
$z = fn( $r ) => is_array( $r ) ? array( (int) round( $r['peniaze'] / 1.1 / ( 1 + ( $r['priplatok'] ?? 0 ) / 100 ) ), $r['mes'], $r['farma']['ma'], $r['farma']['zach'], $r['farmy'] ) : $r;
over( 'dve hodiny po pláne: plná odmena, meškanie sa neráta', array( 8000, 0, 1, 0, 0 ), $z( $jazda( 1, 'hfarma1', 49, 'lahka', 120 ) ) );
over( 'opakovanie za štvrtinu', array( 2000, 0, 1, 0, 0 ), $z( $jazda( 1, 'hfarma1' ) ) );
over( 'nákaza 50: polovica, aj tak splnená', array( 5000, 0, 2, 0, 0 ), $z( $jazda( 1, 'hfarma2', 50 ) ) );
over( 'tretia v náročnej: päťnásobok, záchrana a hneď prvý príjem', array( 100000, 0, 3, 1, 1000 ), $z( $jazda( 1, 'hfarma3', 0, 'narocna' ) ) );
over( 'príjem raz za deň', array( 5000, 0, 3, 0, 0 ), $z( $jazda( 1, 'hfarma3' ) ) );
$wpdb->query( "UPDATE wp_mytn_farmy SET prijem = '2020-01-01'" ); over( 'ani po úprave dňa sa ten istý deň nevyplatí znova', 0, $jazda( 1, 'hfarma1' )['farmy'] );
over( 'stav pre krajinu', array( 2, 1, array() ), array( mytn_far_hra( 1 )->agat, mytn_far_hra( 2 )->agat, (array) mytn_far_hra( 3 ) ) );
over( 'cudzia nezachránená farma nezarába', 0, $jazda( 2, 'hfarma1' )['farmy'] );
$b = mytn_biznis( 1 ); over( 'Môj biznis: cena, zarobené a príjem dňa', array( 'farma', 60000, 1000, 1000 ), array( $b['maj'][0]['k'], $b['maj'][0]['plat'], $b['maj'][0]['zar'], end( $b['dni'] )[4] ) );
$wpdb->query( 'DROP TABLE wp_mytn_farmy' ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000 WHERE user_id = 3' ); $r = $P( $k, 3 ); over( 'chýbajúca tabuľka sa pri kúpe vytvorí sama', 1, $r['farmy'][0]['ja'] ?? $r );
$OPT['mytn_farmy_nast'] = array( 'zap' => 0 ); over( 'vypnutý predaj', true, str_contains( $P( $k ), 'vypnuté' ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
