<?php
/** Opravárske misie v Liptovskom Mikuláši na kóde servera: otvorenie, misia pre dvoch a celá odmena obom. php tools/skusky/opravar.php, pár sekúnd. */
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'spravy' => 'id INTEGER PRIMARY KEY, od INT, komu INT, typ TEXT, text TEXT, ciel INT, cas INT', 'hraci' => 'user_id INTEGER PRIMARY KEY, data TEXT, cas INT, rezim TEXT' ) as $t => $s ) { $wpdb->query( "CREATE TABLE IF NOT EXISTS wp_mytn_$t ($s)" ); }
$z = array_key_first( array_filter( $st, fn( $s ) => 'Ružomberok' === $s[0] ) );
$c = array_key_first( array_filter( $st, fn( $s ) => 'Vrútky' === $s[0] ) );
$H = array();
$U = array( 'xkskus1', 'xkskus2', 'xkskus3' ); $B = array_fill_keys( $U, array( 'n' => 'u', 'zap' => 1, 'kde' => 'stanica', 't' => 'x', 'konce' => array( 'ok' ), 'stoj' => 20 ) );
foreach ( MYTN_OPRAVAR as $i => $k ) { $H[ $k ] = array( 'kroky' => 1, 'bocne' => $U, 'nazov' => $k, 'druh' => 'osobak', 'zap' => 1, 'zac' => 'Ružomberok', 'ciel' => 'Vrútky', 't' => 'x', 'eur' => 3000, 'xp' => 100, 'opak' => 'vzdy' ); }
update_option( 'mytn_misie_moje', mytn_misie_clean( array( 'hlavne' => $H, 'bocne' => $B ) ) );
$ms = fn() => (int) round( microtime( true ) * 1000 );
$prijmi = fn( $k ) => rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'plan' => $ms() + 9e6, 'vlastna' => $k, 'vl' => $k ) );
$chyba = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';
$ponuka = fn() => array_column( mytn_misie_cfg()['hlavne'], 'id' );
$kym = 'Opravárske misie sa odomknú kúpou podielu v stanici Liptovský Mikuláš. Vo dvojici stačí, že ho má jeden z vás.';
over( 'bez podielu zavreté', array( array(), $kym ), array( $ponuka(), $chyba( $prijmi( 'hmik1' ) ) ) );
$wpdb->query( 'INSERT INTO ' . mytn_pod_tab() . " (st, c, user_id, plat) VALUES ('Liptovský Mikuláš', 1, 77, 1)" );
over( 'podiel cudzieho hráča ich neotvorí', array( array(), $kym ), array( $ponuka(), $chyba( $prijmi( 'hmik1' ) ) ) );
$x = array( 'vodic' => 1, 'rola' => 'vozmajster', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0 ); mytn_spol_uloz( 1, array( 's' => 77 ) + $x ); mytn_spol_uloz( 77, array( 's' => 1 ) + $x );
over( 'vo dvojici stačí podiel druhého', MYTN_OPRAVAR, $ponuka() ); mytn_spol_koniec( 1, $ms() );
over( 'po dvojici sú zase zavreté', array(), $ponuka() );
$wpdb->query( 'INSERT INTO ' . mytn_pod_tab() . " (st, c, user_id, plat) VALUES ('Liptovský Mikuláš', 2, 1, 1)" );
over( 'vlastný podiel otvorí všetky', MYTN_OPRAVAR, $ponuka() );
over( 'misia pre dvoch sama nejde', 'Táto misia je pre dvoch. Na Mape klikni na hráča a pozvi ho do misie.', $chyba( $prijmi( 'hmik4' ) ) );
$eura = fn( $u ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$n = $ms(); $d = array( 'vodic' => 1, 'rola' => 'domino', 'od' => $n, 'cis' => 5, 'st' => array(), 'voz' => 0 );
mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
over( 'dvojici s Dominom misia zmení prácu na vozmajstra', array( '', 'vozmajster' ), array( $chyba( $prijmi( 'hmik4' ) ), mytn_spol_meta( 2 )['rola'] ) );
$d['rola'] = 'vozmajster'; mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
over( 'vozmajster sám prijať nemôže', false, '' === mytn_opravar_sam( 2, 'hmik4', $ms() ) );
$wpdb->query( 'DELETE FROM wp_mytn_hraci' ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0 ) ) ) );
$p = $prijmi( 'hmik4' ); over( 's vozmajstrom ide', '', $chyba( $p ) );
over( 'vodič nerobí prácu vozmajstra', 'Túto úlohu robí vozmajster.', $chyba( mytn_karci_rest( 1, array( 'i' => 0 ), $ms() ) ) );
over( 'pred zastavením čaká', 'Počkaj, kým vlak zastaví.', $chyba( mytn_karci_rest( 2, array( 'i' => 0 ), $ms() ) ) );
foreach ( range( 0, 2 ) as $i ) { mytn_karci_rest( 1, array( 'akcia' => 'karstoj', 'i' => $i ), $ms() ); $r = mytn_karci_rest( 2, array( 'i' => $i ), $ms() ); }
over( 'tri úlohy hotové', 7, is_wp_error( $r ) ? $chyba( $r ) : $r['spol']['kar'] );
$wpdb->query( "UPDATE wp_mytn_misie SET start = " . min( MYTN_TRASA_OD - 1000, $ms() - 7200000 ) . " WHERE stav = 'ide'" );
mytn_profil_zaloz( 2 ); $e = $eura( 2 ); $r = rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array() ) );
over( 'odmena vozmajstra', array( 100, 0, true ), is_wp_error( $r ) ? $chyba( $r ) : array( $r['spol']['podiel'], $r['spol']['eur'], $r['spol']['jeho'] > 0 && $eura( 2 ) - $e === $r['spol']['jeho'] ) );
echo 'odpoveď: ', json_encode( $r, JSON_UNESCAPED_UNICODE ), "\n";
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
