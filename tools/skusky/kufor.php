<?php
/**
 * Misia Kufor, ktorý nie je môj na skutočnom kóde servera: len v Čiernej nad Tisou, raz za deň, odmena, pokuty 500 / 1 000 / 2 000 €, málo peňazí, vzdanie, hlásenie a tip policajta.
 * Spustenie z priečinka my-trains: php tools/skusky/kufor.php (treba pdo_sqlite)
 */
function mytn_server_ohlas() {}
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'listok', 'vezie', 'cestujuci', 'kufor' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$t  = (int) round( microtime( true ) * 1000 ); $D = 86400000; $M = 60000;
$p  = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$ch = fn( $x ) => is_wp_error( $x ) ? $x->get_error_message() : 'bez chyby';
foreach ( array( 1 => 10000, 2 => 300, 3 => 10000, 7 => 0, 8 => 0 ) as $u => $e ) { $wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => 0, 'peniaze' => $e, 'km' => 0, 'misie' => 0, 'druhy' => '{}' ) ); }
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_usermeta (user_id INTEGER, meta_key TEXT, meta_value TEXT)' );
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_mytn_spravy (id INTEGER PRIMARY KEY, od INTEGER, komu INTEGER, typ TEXT, text TEXT, ciel INTEGER, cas INTEGER)' );
$tab = function () { global $META, $wpdb; $wpdb->query( 'DELETE FROM wp_usermeta' ); foreach ( $META as $u => $m ) { foreach ( array( 'mytn_vezie', 'mytn_kufor' ) as $k ) { if ( isset( $m[ $k ] ) ) { $wpdb->insert( 'wp_usermeta', array( 'user_id' => $u, 'meta_key' => $k, 'meta_value' => $m[ $k ] ) ); } } } };
foreach ( array( 7, 8 ) as $u ) { $wpdb->insert( mytn_ur_tab(), array( 'urad' => 'ba', 'user_id' => $u, 'zar' => 0, 'dni' => 0 ) ); }
$S = array(); foreach ( mytn_stanice_siet() as $s ) { $S[ $s[0] ] = array( $s[1] / 1e7, $s[2] / 1e7 ); }
/** hráč stojí v stanici alebo sedí vo vlaku; poloha má čas servera, preto ho skúška zapisuje so skutočným časom */
$kde = function ( $u, $x ) use ( $S, $tab ) { $n = (int) round( microtime( true ) * 1000 ); mytn_vezie_zapis( $u, isset( $S[ $x ] ) ? array( 'k' => 'n', 'rola' => 'cestujuci', 'cest' => 1, 'p' => array( $S[ $x ][0], $S[ $x ][1], 0 ) ) : array( 'k' => $x, 'rola' => 'cestujuci', 'cest' => 1, 'm' => array( 1, 0.7, 2.5, 2.4, 1, 0 ) ), $n ); $tab(); };
$r = function ( $u, $a, $n = 0, $in = array() ) use ( $t, $tab ) { $x = mytn_kufor_rest( $u, array( 'akcia' => $a ) + $in, $t + $n ); $tab(); return $x; };
/** poloha sa overuje v čase požiadavky: pri posunutom čase sa posunie aj záznam o vlaku */
$vlak = function ( $u, $k, $n ) use ( $t, $tab ) { mytn_vezie_zapis( $u, array( 'k' => $k, 'rola' => 'cestujuci', 'cest' => 1, 'm' => array( 1, 0.7, 2.5, 2.4, 1, 0 ) ), $t + $n ); $tab(); };

$kde( 1, 'Košice' );
over( 'inde ako v Čiernej kufor nedostane', 'Kufor dostaneš len na stanici Čierna nad Tisou.', $ch( $r( 1, 'kufzac' ) ) );
over( 'kto sa ešte neozval, skúsi to znova', true, str_contains( $ch( $r( 9, 'kufzac' ) ), 'Skús to o chvíľu' ) );
$kde( 1, 'Čierna nad Tisou' );
over( 'ponuka: odmena a prvá pokuta', array( 1, 4000, 500 ), array_values( array_intersect_key( $r( 1, 'kufstav' ), array( 'moz' => 1, 'odm' => 1, 'pok' => 1 ) ) ) );
$x = $r( 1, 'kufzac' ); over( 'dostane kufor', array( 1, 0 ), array( $x['f'], $x['moz'] ) );
over( 'na nástupišti nie je vo vlaku', 'Vo vlaku ťa ešte nevidno.', $ch( $r( 1, 'kufvlak' ) ) );
$vlak( 7, "g99", $M ); $vlak( 1, 'g345', $M ); $x = $r( 1, 'kufvlak', $M ); over( 'nastúpil', 2, $x['f'] );
$q = $wpdb->get_results( 'SELECT * FROM wp_mytn_spravy' ); over( 'policajt v hre dostal vlak, bez mena', array( array( '0', '7', 'kufhlas', 'g345' ) ), array_map( fn( $s ) => array( (string) $s->od, (string) $s->komu, $s->typ, $s->text ), $q ) );
$r( 1, 'kufvlak', 2 * $M ); over( 'druhý raz sa to isté nehlási', 1, count( $wpdb->get_results( 'SELECT * FROM wp_mytn_spravy' ) ) );
$kde( 1, 'Slovenské Nové Mesto' );
over( 'priskoro sa odovzdať nedá', true, is_wp_error( $r( 1, 'kufhotovo', 5 * $M ) ) );
$x = $r( 1, 'kufhotovo', 41 * $M ); over( 'odmena 4 000 €', array( 4000, 14000, 14000, 0 ), array( $x['eur'], $p(), (int) $x['profil']['peniaze'], $x['f'] ) );
over( 'druhýkrát nič', array( 'Kufor už nemáš.', 14000 ), array( $ch( $r( 1, 'kufhotovo', 42 * $M ) ), $p() ) );
$kde( 1, 'Čierna nad Tisou' );
$N = $t - ( $t % $D ) + 12 * 3600000 - $t; // poludnie dneška
over( 'v ten istý deň už nie', 'Dnes si už kufor viezol. Príď zajtra.', $ch( $r( 1, 'kufzac' ) ) );
$n = 0; foreach ( array( 500, 1000, 2000, 2000 ) as $i => $e ) { $n = $N + ( $i + 1 ) * $D; $kde( 1, 'Čierna nad Tisou' ); $pred = $p(); $r( 1, 'kufzac', $n ); $x = $r( 1, 'kufchyt', $n + 1000 ); over( ( $i + 1 ) . '. chytenie za 30 dní', array( $e, $e ), array( $x['eur'], $pred - $p() ) ); }
over( 'chytený už v ten deň nehrá', true, is_wp_error( $r( 1, 'kufzac', $n + 2000 ) ) ); over( 'pole chyt pre políciu', $t + $n + 1000, json_decode( $META[1]['mytn_kufor'], true )['chyt'] );
over( 'po 30 dňoch znova 500 €', 500, $r( 1, 'kufstav', $n + 31 * $D )['pok'] );
$kde( 2, 'Čierna nad Tisou' ); $r( 2, 'kufzac' ); $x = $r( 2, 'kufchyt' ); over( 'kto nemá dosť, zaplatí, čo má', array( 300, 0 ), array( $x['eur'], $p( 2 ) ) );
$kde( 3, 'Čierna nad Tisou' ); $r( 3, 'kufzac' ); $x = $r( 3, 'kufkoniec' ); over( 'vzdanie bez odmeny a bez pokuty', array( 0, 0, 10000 ), array( $x['f'], $x['moz'], $p( 3 ) ) );
// tip policajta
$n = $N + $D; $kde( 3, 'Čierna nad Tisou' ); $r( 3, 'kufzac', $n ); $vlak( 3, 'g500', $n ); $vlak( 7, 'g501', $n ); $vlak( 8, 'g500', $n ); $r( 3, 'kufvlak', $n );
over( 'policajt vidí vlak', array( 'g500' ), $r( 8, 'kufhlas', $n )['vl'] ); over( 'nepolicajt nie', true, is_wp_error( $r( 2, 'kufhlas', $n ) ) );
over( 'z iného vlaku sa určiť nedá', true, is_wp_error( $r( 7, 'kuftip', $n, array( 'k' => 'g500', 'komu' => 3 ) ) ) );
over( 'zlý tip', 0, $r( 8, 'kuftip', $n, array( 'k' => 'g500', 'komu' => 0 ) )['dobre'] );
over( 'druhý pokus v tej istej jazde nemá', array( true, array() ), array( is_wp_error( $r( 8, 'kuftip', $n, array( 'k' => 'g500', 'komu' => 3 ) ) ), $r( 8, 'kufhlas', $n )['vl'] ) );
$vlak( 7, 'g500', $n ); $x = $r( 7, 'kuftip', $n, array( 'k' => 'g500', 'komu' => 3 ) ); over( 'správny tip: polovica zaplatenej pokuty', array( 1, 500, 250, 9500, 250, 250 ), array( $x['dobre'], $x['pok'], $x['eur'], $p( 3 ), $p( 7 ), (int) $wpdb->get_var( 'SELECT zar FROM ' . mytn_ur_tab() . ' WHERE user_id = 7' ) ) );
over( 'majiteľ dostal správu', '500', $wpdb->get_var( "SELECT text FROM wp_mytn_spravy WHERE typ = 'kufchyt' AND komu = 3" ) );
over( 'postava ho potom už nepotrestá', array( true, 9500 ), array( is_wp_error( $r( 3, 'kufchyt', $n ) ), $p( 3 ) ) );
over( 'zabudnutá misia po 3 hodinách skončí', 0, ( function () use ( $r, $kde, $n, $D ) { $kde( 3, 'Čierna nad Tisou' ); $r( 3, 'kufzac', $n + $D ); return $r( 3, 'kufstav', $n + $D + 4 * 3600000 )['f']; } )() );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
