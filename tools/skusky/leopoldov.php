<?php
// Misie s väzňami na serveri: sám sa nedajú začať, termín je pevný, načas platia obom, po termíne neplatia a nezapíšu sa. php tools/skusky/leopoldov.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX IF NOT EXISTS p2 ON wp_mytn_pohyby (raz)' );
$ms = fn() => (int) round( microtime( true ) * 1000 ); $men = array_column( $st, 0 );
foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 0, xp = 100000, misie = 100 WHERE user_id = $u" ); }
$uc   = fn( $u ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$akc  = function ( $b ) { $GLOBALS['UID'] = 1; $r = rest( $b ); return is_wp_error( $r ) ? $r->m : $r; };
$dvo  = function ( $kar ) use ( $ms ) { $D = array( 'vodic' => 1, 'rola' => 'dozorca', 'od' => $ms() - 9e6, 'cis' => 5, 'st' => array(), 'voz' => 0, 'kar' => $kar, 'karn' => 3, 'dr' => 0 ); mytn_spol_uloz( 1, array( 's' => 2 ) + $D ); mytn_spol_uloz( 2, array( 's' => 1 ) + $D ); };
$kde  = function ( $s ) use ( $wpdb, $st, $ms ) { foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "DELETE FROM wp_mytn_hraci WHERE user_id = $u" ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $st[ $s ][1] / 1e7, 'y' => $st[ $s ][2] / 1e7, 'v' => 0 ) ) ) ); } };
$ide  = function ( $id, $a, $b, $min ) use ( $wpdb, $st ) { // prejde cestu a termín posunie tak, akoby od štartu ubehlo $min minút
	global $ms; $n = 200; $t = $ms() - 2100000; $wpdb->query( "UPDATE wp_mytn_misie SET trasa = '', start = " . ( $ms() - 2200000 ) . ", plan = plan - $min * 60000 WHERE id = $id" );
	for ( $i = 0; $i <= $n; $i++ ) { $t += 10000; $f = $i / $n; mytn_trasa_pridaj( 1, array( 'e' => 2000000, 'v' => 20, 'x' => round( ( $st[ $a ][1] + ( $st[ $b ][1] - $st[ $a ][1] ) * $f ) / 1e7, 5 ), 'y' => round( ( $st[ $a ][2] + ( $st[ $b ][2] - $st[ $a ][2] ) * $f ) / 1e7, 5 ) ), $t ); }
};
ksort( $INIT ); foreach ( $INIT as $l ) { foreach ( $l as $f ) { if ( str_contains( ( new ReflectionFunction( $f ) )->getFileName(), 'misie-editor' ) ) { $f(); } } } // pripravené misie sa pridajú ako pri prvom načítaní webu
$H = mytn_misie_moje()['hlavne'];
$GLOBALS['UID'] = 1; podnik();
foreach ( MYTN_VAZ_CAS as $id => $cas ) {
	$z = array_search( $H[ $id ]['zac'], $men, true ); $c = array_search( $H[ $id ]['ciel'], $men, true ); $b = array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'naklad', 'zac' => $z, 'ciel' => $c, 'plan' => $ms() + 36e6, 'vlastna' => $id, 'va' => 0, 'rus' => '', 'obt' => 'lahka' );
	$kde( $z ); mytn_spol_koniec( 1, $ms() ); $r = $akc( $b ); over( "$id: sám sa nezačne", true, is_string( $r ) && str_contains( $r, 'nemôžeš hrať sám' ) );
	foreach ( array( 'načas' => $cas - 5, 'po termíne' => $cas + 30 ) as $co => $min ) {
		$wpdb->query( "DELETE FROM wp_mytn_misie" ); update_user_meta( 1, 'mytn_mj', array() ); $kde( $z ); $dvo( 0 ); $r = $akc( $b ); if ( is_string( $r ) ) { over( "$id: začne sa vo dvojici", '', $r ); continue; }
		$p = (int) $wpdb->get_var( "SELECT plan FROM wp_mytn_misie WHERE id = {$r['id']}" ); over( "$id: termín v minútach", $cas + 3, (int) round( ( $p - $ms() ) / 60000 ) );
		$ide( $r['id'], $z, $c, $min ); $kde( $c ); $dvo( 7 ); $pr = array( $uc( 1 ), $uc( 2 ) ); $h = $akc( array( 'akcia' => 'hotovo', 'id' => $r['id'], 'hod' => array(), 'prace' => 0, 'nak' => 0 ) ); if ( is_string( $h ) ) { over( "$id, $co: dokončí sa", '', $h ); continue; }
		$ma = array( $uc( 1 ) - $pr[0] > 0, $uc( 2 ) - $pr[1] > 0, $h['nezap']['preco'] ?? 0 ); over( "$id, $co: peniaze vodičovi a dozorcovi, dôvod nezapísania", 'načas' === $co ? array( true, true, 0 ) : array( false, false, 4 ), $ma );
	}
}
echo $zle ? "CHYBY: $zle\n" : "všetko sedí\n"; exit( $zle ? 1 : 0 );
