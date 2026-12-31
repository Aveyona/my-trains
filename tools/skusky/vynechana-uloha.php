<?php
/**
 * Misie pre dvoch: zrušená alebo vynechaná úloha nesmie pomocníkovi zablokovať ďalšie. Všetky roly, misie aj variácie, skutočný kód servera.
 * Vodič otvorí úlohy okrem vynechaných, pomocník ich spraví v poradí, v akom mu ich hra ukáže (prvá bez bitu v kar). Podiel sa počíta len z urobených. php tools/skusky/vynechana-uloha.php, pár sekúnd.
 */
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'spravy' => 'id INTEGER PRIMARY KEY, od INT, komu INT, typ TEXT, text TEXT, ciel INT, cas INT', 'hraci' => 'user_id INTEGER PRIMARY KEY, data TEXT, cas INT, rezim TEXT' ) as $t => $s ) { $wpdb->query( "CREATE TABLE IF NOT EXISTS wp_mytn_$t ($s)" ); }
$M = array( 'hlavne' => array(), 'bocne' => array() );
foreach ( glob( MYTN_DIR . 'data/misie-*.json' ) as $f ) { $j = json_decode( file_get_contents( $f ), true ); foreach ( $M as $k => $x ) { $M[ $k ] += (array) ( $j[ $k ] ?? array() ); } }
update_option( 'mytn_misie_moje', mytn_misie_clean( $M ) );
$n = (int) round( microtime( true ) * 1000 ); $spolu = 0;
foreach ( mytn_praca_roly() as $rola => $misie ) {
	$chyby = array(); $kusov = 0;
	foreach ( $misie as $id ) { for ( $va = 0; $va <= count( $M['hlavne'][ $id ]['var'] ?? array() ); $va++ ) {
		$m = array( 'vl' => $id, 'va' => $va ); $U = mytn_karci_ulohy( $rola, $m ); $z = count( $U );
		if ( ! $z && 'hleo1' === $id ) { continue; } // vozmajster sa len vezie, listy má na starosti rušňovodič
		if ( ! $z ) { $chyby[] = "$id/$va nemá úlohy"; continue; }
		for ( $vyn = 0; $vyn < ( 1 << $z ) - 1; $vyn++ ) { // každá kombinácia vynechaných, aspoň jedna úloha ostane
			$wpdb->query( 'DELETE FROM wp_mytn_misie' ); $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'stav' => 'ide', 'druh' => 'osobak', 'zac' => 0, 'ciel' => 1, 'km' => 5, 'start' => $n, 'data' => json_encode( $m ) ) );
			$d = array( 'vodic' => 1, 'rola' => $rola, 'od' => $n, 'cis' => 5, 'st' => array(), 'voz' => 0 ); mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
			$ok = 0; $kusov++;
			for ( $i = 0; $i < $z; $i++ ) {
				if ( $vyn >> $i & 1 ) { continue; }
				mytn_karci_rest( 1, array( 'akcia' => 'karstoj', 'i' => $i ), $n );
				$q = mytn_spol_stav( 2, $n ); for ( $k = 0; $q['kar'] >> $k & 1; $k++ ); // to isté robí src/karci.js
				$r = $k < $q['karc'] && $U[ $i ] === ( $q['kark'][ $k ] ?? '' ) ? mytn_karci_rest( 2, array( 'akcia' => 'karkrok', 'i' => $k ), $n ) : null;
				$ok += $r && ! is_wp_error( $r ) ? 1 : 0;
			}
			$ma = $z - substr_count( decbin( $vyn ), '1' ); $p = mytn_karci_podiel( mytn_spol_meta( 1 ) );
			if ( $ok !== $ma || abs( $p - $ma / $z ) > 0.001 ) { $chyby[] = "$id/$va vynechané " . decbin( $vyn ) . ": urobil $ok z $ma, podiel " . round( $p, 2 ); }
		}
	} }
	over( "$rola: ďalšie úlohy prídu a odmena je len za urobené (" . count( $misie ) . " misií, $kusov prípadov)", array(), array_slice( $chyby, 0, 4 ) ); $spolu += $kusov;
}
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle || ! $spolu ? 1 : 0 );
