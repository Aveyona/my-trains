<?php
/** Reštart misie na kóde servera: cena, platba len raz, nedostatok peňazí, súhlas dvojice, kto platí, misie bane. php tools/skusky/restart.php, pár sekúnd. */
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'spravy' => 'id INTEGER PRIMARY KEY, od INT, komu INT, typ TEXT, text TEXT, ciel INT, cas INT', 'hraci' => 'user_id INTEGER PRIMARY KEY, data TEXT, cas INT, rezim TEXT' ) as $t => $s ) { $wpdb->query( "CREATE TABLE IF NOT EXISTS wp_mytn_$t ($s)" ); }
$i = fn( $n ) => array_key_first( array_filter( $st, fn( $s ) => $n === $s[0] ) );
$H = array();
foreach ( array( 'hkarci1' => 3000, 'hskuska' => 3000 ) as $k => $e ) { $H[ $k ] = array( 'nazov' => $k, 'druh' => 'osobak', 'zap' => 1, 'zac' => 'Ružomberok', 'ciel' => 'Vrútky', 't' => 'x', 'eur' => $e, 'xp' => 100, 'opak' => 'vzdy' ); }
update_option( 'mytn_misie_moje', mytn_misie_clean( array( 'hlavne' => $H, 'bocne' => array() ) ) );
$wpdb->query( "INSERT INTO wp_mytn_pod_vstupy (st, user_id, cas, hral) VALUES ('Čierny Balog', 1, 1, 0)" );
$ms     = fn() => (int) round( microtime( true ) * 1000 );
$prijmi = fn( $k, $x = array() ) => rest( $x + array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $i( 'Ružomberok' ), 'ciel' => $i( 'Vrútky' ), 'plan' => $ms() + 9e6, 'vlastna' => $k ) );
$chyba  = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';
$ucet   = fn( $u ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$daj    = function ( $u, $n ) use ( $wpdb ) { mytn_pripis( $u, 0, 0, 0, false, 'jazda', false ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = $n WHERE user_id = $u" ); };
$ziak   = fn( $u, $in ) => mytn_res_rest( $u, $in, $ms() );
$daj( 1, 4000 ); $daj( 2, 9000 );

$C = mytn_res_cena( 'hkarci1' ); // mení sa s počtom misií, ktoré podiel odomkne
over( 'cena: polovica podielu na misiu, najviac polovica odmeny', array( true, 0 ), array( $C > 1000 && $C <= 1500, mytn_res_cena( 'hskuska' ) ) );
over( 'bez misie nie je čo reštartovať', 'Táto misia sa už reštartovať nedá, vyber si ju znova v ponuke Hrať online.', $chyba( $ziak( 1, array( 'akcia' => 'resinfo', 'vl' => 'hkarci1' ) ) ) );
$a = $prijmi( 'hkarci1' );
over( 'obyčajný začiatok je zadarmo', 4000, $ucet( 1 ) );
$q = rest( array( 'akcia' => 'resinfo', 'vl' => 'hkarci1' ) );
over( 'cena a zostatok pred potvrdením', array( 'm' . $a['id'], $C, 4000, '', 1 ), array( $q['kluc'], $q['cena'], $q['peniaze'], $q['druhy'], $q['vediem'] ) );
$b = $prijmi( 'hkarci1', array( 'restart' => $q['kluc'] ) );
over( 'reštart strhne cenu', 4000 - $C, $ucet( 1 ) );
over( 'stará misia je zrušená, ide nová', array( 'zrusena', 'ide' ), $wpdb->get_col( 'SELECT stav FROM wp_mytn_misie ORDER BY id' ) );
$c = $prijmi( 'hkarci1', array( 'restart' => $q['kluc'] ) );
over( 'zopakovaná požiadavka sa neplatí druhýkrát', 4000 - $C, $ucet( 1 ) );
$wpdb->query( "UPDATE wp_mytn_misie SET stav = 'havaria' WHERE id = " . $c['id'] );
$d = $prijmi( 'hkarci1', array( 'restart' => 'm' . $c['id'] ) );
over( 'reštart po nehode', 4000 - 2 * $C, $ucet( 1 ) );
over( 'bez peňazí sa nedá', array( 'Na reštart nemáš dosť peňazí, stojí ' . number_format( $C, 0, ',', ' ' ) . ' €.', 4000 - 2 * $C, 'ide' ), array( $chyba( $prijmi( 'hkarci1', array( 'restart' => 'm' . $d['id'] ) ) ), $ucet( 1 ), $wpdb->get_var( 'SELECT stav FROM wp_mytn_misie WHERE id = ' . $d['id'] ) ) );
$e = $prijmi( 'hskuska' ); $prijmi( 'hskuska', array( 'restart' => 'm' . $e['id'] ) );
over( 'misia bez ceny odomknutia je zadarmo', 4000 - 2 * $C, $ucet( 1 ) );
$wpdb->query( "UPDATE wp_mytn_misie SET stav = 'hotova'" );
over( 'splnená misia sa nereštartuje', true, is_wp_error( $ziak( 1, array( 'akcia' => 'resinfo', 'vl' => 'hkarci1' ) ) ) );

// dvojica: 1 vedie, 2 pomáha
$n = $ms(); $D = array( 'vodic' => 1, 'rola' => 'domino', 'od' => $n, 'cis' => 5, 'st' => array(), 'voz' => 0 );
mytn_spol_uloz( 1, array( 's' => 2 ) + $D ); mytn_spol_uloz( 2, array( 's' => 1 ) + $D );
foreach ( array( 1, 2 ) as $u ) { $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $n, 'data' => '{}' ) ); }
$daj( 1, 4000 ); $f = $prijmi( 'hkarci1' );
over( 'bez súhlasu druhého nie', array( 'S reštartom musí súhlasiť aj Hráč 2.', 4000 ), array( $chyba( $prijmi( 'hkarci1', array( 'restart' => 'm' . $f['id'] ) ) ), $ucet( 1 ) ) );
over( 'pomocník vidí misiu vodiča', array( 'hkarci1', 9000, 0 ), array_values( array_intersect_key( $ziak( 2, array( 'akcia' => 'resinfo' ) ), array( 'id' => 1, 'peniaze' => 1, 'vediem' => 1 ) ) ) );
$ziak( 2, array( 'akcia' => 'resziadaj' ) );
over( 'návrh dostal vodič', array( 'spolres', '1' ), array_map( 'strval', array_values( (array) $wpdb->get_row( 'SELECT typ, komu FROM wp_mytn_spravy ORDER BY id DESC LIMIT 1' ) ) ) );
over( 'navrhovateľ si sám nesúhlasí', 'Tento návrh už neplatí.', $chyba( $ziak( 2, array( 'akcia' => 'resodp', 'ano' => 1 ) ) ) );
over( 'samotný návrh nestačí', true, is_wp_error( $prijmi( 'hkarci1', array( 'restart' => 'm' . $f['id'] ) ) ) );
$ziak( 1, array( 'akcia' => 'resodp', 'ano' => 1 ) );
$g = $prijmi( 'hkarci1', array( 'restart' => 'm' . $f['id'] ) );
over( 'platí ten, kto reštart navrhol', array( 4000, 9000 - $C ), array( $ucet( 1 ), $ucet( 2 ) ) );
over( 'súhlas platí len raz', true, is_wp_error( $prijmi( 'hkarci1', array( 'restart' => 'm' . $g['id'] ) ) ) );
$ziak( 1, array( 'akcia' => 'resziadaj', 'vl' => 'hkarci1' ) ); $ziak( 2, array( 'akcia' => 'resodp', 'ano' => 0 ) );
over( 'odmietnutie', array( 'spolresnie', true ), array( $wpdb->get_var( 'SELECT typ FROM wp_mytn_spravy ORDER BY id DESC LIMIT 1' ), is_wp_error( $prijmi( 'hkarci1', array( 'restart' => 'm' . $g['id'] ) ) ) ) );
$wpdb->query( 'UPDATE wp_mytn_hraci SET cas = 1 WHERE user_id = 2' );
$prijmi( 'hkarci1', array( 'restart' => 'm' . $g['id'] ) );
over( 'keď druhý odišiel z hry, stačí vodič', 4000 - $C, $ucet( 1 ) );

// misia bane
mytn_spol_koniec( 1, $ms() );
$wpdb->query( 'DELETE FROM wp_mytn_misie' );
$wpdb->insert( mytn_ban_tab(), array( 'bana' => 'kremnica', 'user_id' => 1 ) );
$daj( 1, 5000 );
over( 'misia bane sa začne zadarmo', array( '', 5000 ), array( $chyba( rest( array( 'akcia' => 'bmzac', 'id' => 'fara' ) ) ), $ucet( 1 ) ) );
over( 'cena reštartu misie bane', array( 'bm-fara', 3000 ), array_values( array_intersect_key( rest( array( 'akcia' => 'resinfo', 'vl' => 'bm-fara' ) ), array( 'id' => 1, 'cena' => 1 ) ) ) );
usleep( 5000 );
$k = rest( array( 'akcia' => 'resinfo', 'vl' => 'bm-fara' ) )['kluc'];
$daj( 1, 9000 );
rest( array( 'akcia' => 'bmzac', 'id' => 'fara', 'restart' => $k ) );
over( 'reštart misie bane', 6000, $ucet( 1 ) );
usleep( 5000 );
over( 'zopakovaný reštart bane po stratenej odpovedi sa neplatí druhýkrát', array( '', 6000 ), array( $chyba( rest( array( 'akcia' => 'bmzac', 'id' => 'fara', 'restart' => $k ) ) ), $ucet( 1 ) ) );
over( 'karta po stratenej odpovedi: cena 0 a pôvodný kľúč', array( $k, 0 ), array_values( array_intersect_key( rest( array( 'akcia' => 'resinfo', 'vl' => 'bm-fara', 'kluc' => $k ) ), array( 'kluc' => 1, 'cena' => 1 ) ) ) );
over( 'cudzí ani vymyslený kľúč neplatí', array( false, false, false ), array( mytn_res_uz( 2, 'bm-fara', $k, $ms() ), mytn_res_uz( 1, 'bm-spad', $k, $ms() ), mytn_res_uz( 1, 'bm-fara', 'b1-5', $ms() ) ) );
$daj( 1, 2000 );
usleep( 5000 );
over( 'v bani bez peňazí nie', true, is_wp_error( rest( array( 'akcia' => 'bmzac', 'id' => 'fara', 'restart' => 1 ) ) ) );
mytn_bm_vyplat( 1, mytn_bm_ide( 1, $ms() ), 0, $ms() );
over( 'splnená misia bane sa nereštartuje', true, is_wp_error( $ziak( 1, array( 'akcia' => 'resinfo', 'vl' => 'bm-fara' ) ) ) );
over( 'pohyby na účte', 'Reštart misie', MYTN_POHYB_DRUH[ $wpdb->get_var( "SELECT druh FROM wp_mytn_pohyby WHERE raz LIKE 'restart-b%'" ) ] );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
