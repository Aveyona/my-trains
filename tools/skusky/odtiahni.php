<?php
/** Skúška servera: servis po nehode s extra odmenou a misia Odtiahnutie vozňov (ponuka, rezervácia, majiteľ, odmena, zneužitie, vypršanie). Spustenie: php tools/skusky/odtiahni.php */
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'vezie', 'oznamy' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$T = (int) round( microtime( true ) * 1000 );
$V = 'wp_mytn_vozne';
foreach ( array( 1, 2, 3 ) as $u ) {
	$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => 5000, 'peniaze' => 0, 'km' => 50, 'misie' => 0, 'druhy' => '{}' ) );
}
$eur  = fn( $u ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$hrac = function ( $u, $x, $y, $cas, $voz = array() ) use ( $wpdb ) {
	$wpdb->delete( 'wp_mytn_hraci', array( 'user_id' => $u ) );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $cas, 'data' => json_encode( array( 'x' => $x, 'y' => $y, 'v' => 0, 'rus' => '742', 'voz' => $voz ) ) ) );
};
$obch = function ( $now ) { set_transient( 'mytn_posunovac', 0 ); return mytn_vozne_teraz( $now ); };
$zaz  = fn( $id ) => ( $r = $wpdb->get_row( "SELECT * FROM $V WHERE id = $id" ) ) ? array( (int) $r->user_id, json_decode( $r->data, true ) ) : null;
$ch   = fn( $r ) => is_wp_error( $r ) ? 'chyba' : 'ok';

// miesto: koľaj s premávkou pri stanici, ktorá má voľné bočné koľaje
$b    = mytn_bocne();
$k    = array_values( array_filter( $b['k'], fn( $q ) => $q[3] > 300 ) )[0];
$hlav = array_key_first( $b['trat'] );
$ver  = '?ver=' . filemtime( MYTN_DIR . 'assets/siet/index.json' );
$voz  = array( 'EAS', 'EAS', 'EAS' );
$poz  = array( 'e' => $hlav, 's' => 50, 'd' => 1, 'x' => $k[4], 'y' => $k[5], 'P' => array( array( $hlav, 1 ) ), 'voz' => $voz, 'ver' => $ver );
$daj  = function ( $maj, $cas ) use ( $wpdb, $V, $poz ) { $wpdb->insert( $V, array( 'user_id' => $maj, 'cas' => $cas, 'data' => json_encode( $poz ) ) ); return (int) $wpdb->insert_id; };
$ciel = fn( $e, $K ) => array( 'd' => array( 'e' => $e, 'P' => array( array( $e, 1 ) ) ) + $GLOBALS['poz'], 'ver' => $GLOBALS['ver'] ) + $K;

// ---- ponuka
$id = $daj( 1, $T - 200000 );
over( 'sám majiteľ v hre: žiadna ponuka', false, isset( ( function () use ( $hrac, $obch, $T ) { $hrac( 1, 17.2, 48.2, $T ); return $obch( $T ); } )()[0]['odm'] ) );
$wpdb->query( "DELETE FROM $V" );
$id = $daj( 1, $T - 200000 );
$hrac( 2, $k[4], $k[5], $T );
$L = $obch( $T );
over( 'iný hráč v hre: ponuka 1 450 € a 165 XP', array( 1450, 165 ), array_slice( $L[0]['odm'] ?? array(), 0, 2 ) );
$hrac( 1, $k[4], $k[5], $T );
over( 'majiteľ je pri vozňoch: bez ponuky', false, isset( $obch( $T )[0]['odm'] ) );
$hrac( 1, 17.2, 48.2, $T );
$obch( $T );
over( 'majiteľ misiu nedostane', 'chyba', $ch( mytn_odt_zac( 1, array( 'vozne' => $id ), $T ) ) );
$m = mytn_odt_zac( 2, array( 'vozne' => $id ), $T );
over( 'prijatie: koľaje na odstavenie', true, ! is_wp_error( $m ) && count( $m['kolaje'] ) > 0 && ! array_filter( $m['kolaje'], fn( $e ) => isset( $b['trat'][ $e ] ) ) );
over( 'druhý hráč tú istú nedostane', 'chyba', $ch( mytn_odt_zac( 3, array( 'vozne' => $id ), $T ) ) );
$hrac( 3, $k[4], $k[5], $T );
over( 'a ani ich nepripojí', 'chyba', $ch( mytn_vozne_rest( 3, array( 'akcia' => 'voznevezmi', 'vozne' => $id ), $T ) ) );
over( 'posunovač čaká aj po 10 minútach', array( 1, $hlav ), array( $zaz( $id )[0], ( function () use ( $obch, $zaz, $id, $T, $hrac ) { $hrac( 2, 17.2, 48.2, $T + 700000 ); $obch( $T + 700000 ); return $zaz( $id )[1]['e']; } )() ) );
over( 'posunhotovo odmenu nedá', 'chyba', $ch( mytn_posun_hotovo( 2, $wpdb->get_row( "SELECT * FROM wp_mytn_misie WHERE id = {$m['id']}" ), array(), $T + 200000 ) ) );

// ---- práca
$T1 = $T + 300000;
$hrac( 2, $k[4], $k[5], $T1, $voz );
over( 'pripojenie', 'ok', $ch( mytn_vozne_rest( 2, array( 'akcia' => 'voznevezmi', 'vozne' => $id ), $T1 ) ) );
over( 'pripojené vozne ostatní nevidia, majiteľ ostáva', array( 0, 1 ), array( count( $obch( $T1 ) ), $zaz( $id )[0] ) );
$r = mytn_vozne_rest( 2, $ciel( $hlav, array( 'akcia' => 'voznenechaj' ) ), $T1 );
over( 'odstavené zasa na trati: bez odmeny, misia ide ďalej', array( $id, true, 0, false ), array( $r['id'], isset( $r['odt']['nie'] ), $eur( 2 ), $r['odt']['koniec'] ) );
mytn_vozne_rest( 2, array( 'akcia' => 'voznevezmi', 'vozne' => $id ), $T1 );
$r = mytn_vozne_rest( 2, $ciel( $m['kolaje'][0], array( 'akcia' => 'voznenechaj', 'narazy' => 1 ) ), $T1 + 5000 );
over( 'na bočnej koľaji: odmena −15 % za náraz', array( 1233, 140 ), array( $r['odt']['peniaze'], $r['odt']['xp'] ) );
over( 'peniaze sú na účte raz', 1233, $eur( 2 ) );
over( 'vozne patria majiteľovi a stoja na bočnej', array( 1, $m['kolaje'][0], false ), array( $zaz( $id )[0], $zaz( $id )[1]['e'], isset( $zaz( $id )[1]['odt'] ) ) );
$o = mytn_odt_oznamy( 1 );
over( 'majiteľ dostane oznam raz', array( 'odtah', '3', 0 ), array( $o[0]['typ'], $o[0]['text'], count( mytn_odt_oznamy( 1 ) ) ) );

// ---- zneužitie a nedokončené misie
$T2 = $T1 + 60000;
foreach ( array( 1, 2, 3 ) as $u ) { $hrac( $u, 17.2, 48.2, $T2 ); }
$wpdb->query( "DELETE FROM $V" );
$id = $daj( 1, $T2 - 200000 );
$obch( $T2 );
over( 'tá istá dvojica druhýkrát v ten deň nie', 'chyba', $ch( mytn_odt_zac( 2, array( 'vozne' => $id ), $T2 ) ) );
$m3 = mytn_odt_zac( 3, array( 'vozne' => $id ), $T2 );
$hrac( 3, $k[4], $k[5], $T2, $voz );
mytn_vozne_rest( 3, array( 'akcia' => 'voznevezmi', 'vozne' => $id ), $T2 );
$obch( $T2 + 50000 );
over( 'odťahujúci ich vezie', true, isset( $zaz( $id )[1]['veza'] ) );
$obch( $T2 + 130000 );
$z = $zaz( $id );
over( 'odťahujúci odišiel: vozne dostal majiteľ na bočnú koľaj, misia zrušená', array( 1, false, false, 'zrusena' ), array( $z[0], isset( $b['trat'][ $z[1]['e'] ] ), isset( $z[1]['veza'] ), $wpdb->get_var( "SELECT stav FROM wp_mytn_misie WHERE id = {$m3['id']}" ) ) );
$wpdb->query( "DELETE FROM $V" );
$T3 = $T2 + 200000;
foreach ( array( 1, 2, 3 ) as $u ) { $hrac( $u, 17.2, 48.2, $T3 ); }
$id = $daj( 1, $T3 - 200000 );
$obch( $T3 );
$m4 = mytn_odt_zac( 3, array( 'vozne' => $id ), $T3 );
$obch( $T3 + MYTN_ODT_TRVA + 1000 );
over( 'po vypršaní ich vezme posunovač', false, isset( $b['trat'][ $zaz( $id )[1]['e'] ] ) );
$wpdb->query( "DELETE FROM $V" );
foreach ( array( 1, 3 ) as $u ) { $hrac( $u, 17.2, 48.2, $T3 ); }
$id = $daj( 1, $T3 - 200000 );
$obch( $T3 );
$m5 = mytn_odt_zac( 3, array( 'vozne' => $id ), $T3 );
mytn_odt_zrus( $wpdb->get_row( "SELECT * FROM wp_mytn_misie WHERE id = {$m5['id']}" ) );
over( 'zrušená misia vozne hneď uvoľní', false, isset( $zaz( $id )[1]['odt'] ) );

// ---- nehoda: extra odmena za otvorenie trate
$hav = function ( $cas ) use ( $wpdb ) { $wpdb->insert( 'wp_mytn_havarie', array( 'cas' => $cas, 'a' => 1, 'b' => 0, 'stav' => 'hotova', 'data' => json_encode( array( 'x' => 19.3, 'y' => 49.08, 'verdikt' => 'x', 'hraci' => array( array( 'id' => 1, 'vinny' => true, 'cislo' => 'a' ) ) ) ) ) ); return (int) $wpdb->insert_id; };
$prac = function ( $u, $h, $t ) use ( $hrac ) { $o = array(); foreach ( array( 0, 1, 2 ) as $f ) { $hrac( $u, 19.3, 49.08, $t ); mytn_hav_praca( $u, array( 'akcia' => 'havzac', 'havaria' => $h ), $t ); $t += 60000; $hrac( $u, 19.3, 49.08, $t ); $r = mytn_hav_praca( $u, array( 'akcia' => 'havpraca', 'havaria' => $h, 'faza' => $f ), $t ); $o[] = $r['peniaze'] ?? 0; } return $o; };
$t = $T3 + 1000000;
over( 'servis po nehode: 250, 250 a 750 + 1 500 €', array( 250, 250, 2250 ), $prac( 3, $hav( $t ), $t ) );
over( 'vinník nedostane nič', array( 0, 0, 0 ), $prac( 1, $hav( $t + 1000000 ), $t + 1000000 ) );
$prac( 3, $hav( $t + 2000000 ), $t + 2000000 );
$prac( 3, $hav( $t + 3000000 ), $t + 3000000 );
over( 'štvrtá extra odmena v tej istej hodine už nie je', array( 250, 250, 750 ), $prac( 3, $hav( $t + 4000000 ), $t + 4000000 ) );
echo $zle ? "CHYBY: $zle\n" : "bez chýb\n";
exit( $zle ? 1 : 0 );
