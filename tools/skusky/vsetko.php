<?php
// Rýchlosť Môjho biznisu, keď jeden hráč vlastní všetko, čo sa dá: počet dotazov a čas každej časti pred a po kúpe. php tools/skusky/vsetko.php   KAM=/tmp/vsetko.json uloží odpovede pre skúšku mapy (LEN=vsetko moje-depo.mjs).
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f, $p = 10, $n = 1 ) { $GLOBALS['FIL'][ $k ][] = array( $f, $n ); return true; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $q ) { $v = $q[0]( ...array_slice( array( $v, ...$a ), 0, max( 1, $q[1] ) ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
foreach ( glob( MYTN_DIR . 'includes/*.php' ) as $f ) { if ( str_contains( file_get_contents( $f ), "add_filter( 'mytn_misie_stanic'" ) ) { require_once $f; } } // misie na kartách areálov
ksort( $INIT ); foreach ( $INIT as $l ) { foreach ( $l as $f ) { if ( str_contains( ( new ReflectionFunction( $f ) )->getFileName(), 'misie-editor' ) ) { $f(); } } }
require_once dirname( __DIR__, 2 ) . '/includes/vlastnictvo.php';
$dav = time() - 20 * 86400;
$wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES (1, '{}')" ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 99000000, xp = 100000, misie = 100 WHERE user_id = 1' );
class Pocitadlo { public $n = 0, $d; function __construct( $d ) { $this->d = $d; } function __get( $k ) { return $this->d->$k; } function __set( $k, $v ) { $this->d->$k = $v; } function __call( $f, $a ) { $this->n += in_array( $f, array( 'query', 'get_results', 'get_row', 'get_var', 'get_col', 'insert', 'update', 'replace', 'delete' ), true ); return $this->d->$f( ...$a ); } }
$wpdb = new Pocitadlo( $wpdb );
$F = array( 'biznis' => fn() => mytn_biznis( 1 ), 'podiely' => fn() => mytn_pod_stanice(), 'podiely moje' => fn() => mytn_pod_stav( 1 ), 'sypky' => fn() => mytn_syp_stav( 1 ), 'farmy' => fn() => mytn_far_stav( 1 ), 'bane' => fn() => mytn_ban_stav( 1 ), 'priemysel' => fn() => mytn_prm_stav( 1 ), 'letiska' => fn() => mytn_let_stav( 1 ), 'kupaliska' => fn() => mytn_kpa_stav( 1 ), 'rdepa' => fn() => mytn_rdp_stav( 1 ), 'stadiony' => fn() => mytn_sta_stav( 1 ), 'centrala' => fn() => mytn_cb_stav( 1 ), 'bohati' => fn() => mytn_boh_majetok() );
$V = array(); $meraj = function ( $co ) use ( &$V, $F, $wpdb ) { foreach ( $F as $k => $f ) { $f(); $wpdb->n = 0; $t = microtime( true ); $r = $f(); $V[ $k ][ $co ] = array( $wpdb->n, ( microtime( true ) - $t ) * 1000, strlen( json_encode( $r ) ) ); $V[ $k ]['r'] = $r; } };
$meraj( 'nic' );
$i = 0; foreach ( mytn_pod_priemer() as $s => $q ) { $i++; for ( $c = 1; $c <= mytn_pod_nast()['hrac']; $c++ ) { $wpdb->insert( mytn_pod_tab(), array( 'st' => (string) $s, 'c' => $c, 'user_id' => 1, 'plat' => 900, 'cas' => $dav, 'zar' => 3 ) ); } }
foreach ( mytn_syp_miesta()['s'] as $s => $q ) { $wpdb->insert( mytn_syp_tab(), array( 'st' => $s, 'user_id' => 1, 'plat' => 50000, 'cas' => $dav, 'od' => $dav, 'zar' => 4000, 'vlaky' => 4 ) ); }
foreach ( mytn_prm_miesta() as $s => $q ) { $wpdb->insert( mytn_prm_tab(), array( 'podnik' => $s, 'user_id' => 1, 'plat' => $q['cena'], 'cas' => $dav, 'od' => $dav, 'zar' => 19000, 'vlaky' => 2 ) ); for ( $j = 0; $j < 40; $j++ ) { $wpdb->insert( mytn_prm_tab() . '_jazdy', array( 'misia' => $j, 'podnik' => $s, 'user_id' => 1, 'kto' => 2, 'cas' => $dav + $j, 'eur' => 9500 ) ); } }
foreach ( MYTN_BANE as $s => $q ) { $wpdb->insert( mytn_ban_tab(), array( 'bana' => $s, 'user_id' => 1, 'plat' => $q['cena'], 'cas' => $dav, 'od' => $dav, 'zar' => 40000, 'vlaky' => 1 ) ); }
$meraj( 'vsetko' );
$zar = fn() => (float) $GLOBALS['wpdb']->get_var( 'SELECT SUM(zar) FROM ' . mytn_pod_tab() ); $z0 = $zar(); $wpdb->n = 0; $t = microtime( true ); $e = mytn_pod_prijem( 1 ); $V['výplata staníc'] = array( 'nic' => array( 0, 0, 0 ), 'vsetko' => array( $wpdb->n, ( microtime( true ) - $t ) * 1000, 0 ), 'r' => $e );
over( 'výplata sa rozdelí medzi stanice celá', true, $e > 0 && abs( $zar() - $z0 - $e ) < 1 );
printf( "staníc %d, síl %d, podnikov %d, baní %d\n%-14s %21s %31s\n", $i, count( mytn_syp_miesta()['s'] ), count( mytn_prm_miesta() ), count( MYTN_BANE ), 'časť', 'bez majetku', 'všetko' );
$zle = array(); foreach ( $V as $k => $q ) { printf( "%-14s %5d dotazov %6.1f ms %7d dotazov %6.1f ms %5d kB\n", $k, $q['nic'][0], $q['nic'][1], $q['vsetko'][0], $q['vsetko'][1], $q['vsetko'][2] / 1024 ); if ( $q['vsetko'][0] > 60 ) { $zle[] = $k; } }
if ( getenv( 'KAM' ) ) { file_put_contents( getenv( 'KAM' ), json_encode( array_map( fn( $q ) => $q['r'], $V ) ) ); }
echo $zle ? 'CHYBA: priveľa dotazov: ' . implode( ', ', $zle ) . "\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
