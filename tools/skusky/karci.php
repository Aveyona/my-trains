<?php
/** Karčiho misie na kóde servera: podiel v stanici, poradie, úlohy Domina, delenie odmeny a elektráreň obom len raz. php tools/skusky/karci.php, pár sekúnd. */
require __DIR__ . '/server-zaklad.php';
$PODIEL = array(); $DAR = array();
function mytn_podiel_ma( $u, $s ) { return 'Čierny Balog' === $s && in_array( $u, $GLOBALS['PODIEL'], true ); }
function mytn_elektraren_daruj( $u ) { if ( in_array( $u, $GLOBALS['DAR'], true ) ) { return false; } $GLOBALS['DAR'][] = $u; return true; }
foreach ( array( 'spravy' => 'id INTEGER PRIMARY KEY, od INT, komu INT, typ TEXT, text TEXT, ciel INT, cas INT', 'hraci' => 'user_id INTEGER PRIMARY KEY, data TEXT, cas INT, rezim TEXT' ) as $t => $s ) { $wpdb->query( "CREATE TABLE IF NOT EXISTS wp_mytn_$t ($s)" ); }
$z = array_key_first( array_filter( $st, fn( $s ) => 'Ružomberok' === $s[0] ) );
$c = array_key_first( array_filter( $st, fn( $s ) => 'Vrútky' === $s[0] ) );
$H = array();
foreach ( MYTN_KARCI as $i => $k ) { $H[ $k ] = array( 'nazov' => $k, 'druh' => 'osobak', 'zap' => 1, 'zac' => 'Ružomberok', 'ciel' => 'Vrútky', 't' => 'x', 'eur' => 3000, 'xp' => 100, 'opak' => 'vzdy' ); }
update_option( 'mytn_misie_moje', mytn_misie_clean( array( 'hlavne' => $H ) ) );
$ms = fn() => (int) round( microtime( true ) * 1000 );
$prijmi = fn( $k ) => rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'plan' => $ms() + 9e6, 'vlastna' => $k, 'vl' => $k ) );
$chyba = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';
$ponuka = fn() => array_column( mytn_misie_cfg()['hlavne'], 'id' );
over( 'bez podielu je v ponuke len úvodná', array( 'hkarci1' ), $ponuka() );
mytn_karci_hotova( 1, 'hkarci1', $ms() );
over( 'druhá sa bez podielu nedá', 'Ďalšie Karčiho misie sa odomknú kúpou podielu v stanici Čierny Balog.', $chyba( $prijmi( 'hkarci2' ) ) );
update_user_meta( 1, 'mytn_karci', array() );
$PODIEL = array( 1 );
over( 's podielom je v ponuke prvá', array( 'hkarci1' ), $ponuka() );
over( 'druhá až po prvej', 'Najprv splň predchádzajúcu Karčiho misiu.', $chyba( $prijmi( 'hkarci2' ) ) );
$n = $ms(); $d = array( 'vodic' => 1, 'rola' => 'domino', 'od' => $n, 'cis' => 5, 'st' => array(), 'voz' => 0 );
mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
over( 'Domino bez misie nemá čo robiť', 'Karči teraz nemá žiadnu misiu.', $chyba( mytn_karci_rest( 2, array( 'i' => 0 ), $n ) ) );
foreach ( MYTN_KARCI as $j => $k ) {
	$wpdb->query( 'DELETE FROM wp_mytn_hraci' ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0 ) ) ) );
	$p = $prijmi( $k ); over( "$k prijatá", '', $chyba( $p ) );
	if ( is_wp_error( $p ) ) { break; }
	if ( ! $j ) {
		over( 'úlohy idú po poradí', 'Najprv dokonči predchádzajúcu úlohu.', $chyba( mytn_karci_rest( 2, array( 'i' => 1 ), $ms() ) ) );
		over( 'Karči nerobí úlohu za Domina', 'Túto úlohu robí Domino.', $chyba( mytn_karci_rest( 1, array( 'i' => 0 ), $ms() ) ) );
	}
	foreach ( range( 0, 2 ) as $i ) { $r = mytn_karci_rest( 2, array( 'i' => $i ), $ms() ); }
	over( "$k úlohy Domina", 7, is_wp_error( $r ) ? $chyba( $r ) : $r['spol']['kar'] );
	$wpdb->query( "UPDATE wp_mytn_misie SET start = " . min( MYTN_TRASA_OD - 1000, $ms() - 7200000 ) . " WHERE stav = 'ide'" );
	$r = rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array() ) );
	over( "$k dokončená", array( '', $j + 1, 3 === $j ? 1 : 0, 100 ), is_wp_error( $r ) ? $chyba( $r ) : array( '', $r['karci']['n'], $r['karci']['dar'], $r['spol']['podiel'] ) );
	over( "$k úlohy sa vynulovali", 0, mytn_spol_stav( 1, $ms() )['kar'] );
}
over( 'elektráreň dostal Karči aj Domino', array( 1, 2 ), ( function () { sort( $GLOBALS['DAR'] ); return $GLOBALS['DAR']; } )() );
over( 'pri opakovaní už nie', 0, mytn_karci_hotova( 1, 'hkarci4', $ms() )['dar'] );
over( 'iná misia sa neráta', null, mytn_karci_hotova( 1, 'hlavina', $ms() ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
