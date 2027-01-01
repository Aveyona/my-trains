<?php
/** Server pre skúšku odtiahni.mjs: číta riadky { uid, b } a odpovedá skutočným kódom z includes/. b bez akcie = pravidelné spojenie hry, b.sk = príprava skúšky. */
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'vezie', 'oznamy' ) as $f ) {
	require_once MYTN_DIR . "includes/$f.php";
}
mytn_oznamy_install();
$MENA = array( 1 => 'Jana', 2 => 'Peter' );
foreach ( $MENA as $u => $m ) {
	mytn_profil_zaloz( $u );
}
$VER = '?ver=' . filemtime( MYTN_DIR . 'assets/siet/index.json' );
echo "ide\n";
while ( $r = fgets( STDIN ) ) {
	$q   = json_decode( $r, true );
	$uid = (int) $q['uid'];
	$b   = $q['b'];
	$now = (int) round( microtime( true ) * 1000 );
	if ( 'info' === ( $b['sk'] ?? '' ) ) {
		$o = array( 'ver' => $VER, 'trat' => array_keys( mytn_bocne()['trat'] ) );
	} elseif ( 'vozne' === ( $b['sk'] ?? '' ) ) {
		$wpdb->insert( 'wp_mytn_vozne', array( 'user_id' => 2, 'cas' => $now - 200000, 'data' => json_encode( $b['d'] + array( 'ver' => $VER ) ) ) );
		$o = array( 'id' => (int) $wpdb->insert_id );
	} elseif ( 'starni' === ( $b['sk'] ?? '' ) ) { // vozne sú o toľko sekúnd staršie a posunovač smie hneď konať
		$wpdb->query( 'UPDATE wp_mytn_vozne SET cas = cas - ' . 1000 * (int) $b['s'] );
		set_transient( 'mytn_posunovac', 0, 1 );
		$o = array( 'ok' => 1 );
	} elseif ( 'nehoda' === ( $b['sk'] ?? '' ) ) {
		$wpdb->insert( 'wp_mytn_havarie', array( 'cas' => $now - 60000, 'a' => 2, 'b' => 0, 'stav' => 'hotova', 'data' => json_encode( $b['d'] + array( 'verdikt' => 'Vinu má Os 7301.', 'useky' => array(), 'vlaky' => array(), 'zrusene' => array(), 'hraci' => array( array( 'id' => 2, 'vinny' => true, 'cislo' => 'Os 7301' ) ) ) ) ) );
		$o = array( 'id' => (int) $wpdb->insert_id );
	} elseif ( 'stav' === ( $b['sk'] ?? '' ) ) {
		$o = array( 'vozne' => array_map( fn( $x ) => array( (int) $x->user_id, json_decode( $x->data, true ) ), $wpdb->get_results( 'SELECT * FROM wp_mytn_vozne' ) ), 'eur' => (int) $wpdb->get_var( 'SELECT peniaze FROM wp_mytn_profil WHERE user_id = 1' ), 'oznam' => mytn_odt_oznamy( 2 ) );
	} elseif ( isset( $b['akcia'] ) ) {
		$GLOBALS['UID'] = $uid;
		$a = $b['akcia'];
		$m = $wpdb->get_row( 'SELECT * FROM wp_mytn_misie WHERE id = ' . (int) ( $b['id'] ?? 0 ) );
		$o = 'odtzac' === $a ? mytn_odt_zac( $uid, $b, $now ) : ( 0 === strpos( $a, 'vozne' ) ? mytn_vozne_rest( $uid, $b, $now ) : ( 0 === strpos( $a, 'hav' ) ? mytn_hav_praca( $uid, $b, $now ) : ( 'zrusit' === $a && $m ? mytn_odt_zrus( $m ) : array( 'ok' => true, 'id' => 1 ) ) ) );
		$wpdb->query( "UPDATE wp_mytn_misie SET start = start - 90000 WHERE stav = 'ide' AND start > $now - 1000" ); // rušeň v skúške ide rýchlejšie než hodiny
		$o = is_wp_error( $o ) ? array( 'message' => $o->m, 'zle' => 1 ) : ( $o ?? array( 'ok' => true ) );
	} else {
		$wpdb->query( "DELETE FROM wp_mytn_tu" );
		$wpdb->insert( 'wp_mytn_tu', array( 'kto' => 'u' . $uid, 'user_id' => $uid, 'kde' => 'hra', 'od' => $now, 'cas' => $now ) );
		if ( ! empty( $b['ja'] ) ) {
			$wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $uid, 'data' => wp_json_encode( $b['ja'] ), 'cas' => $now, 'rezim' => 'online' ) );
		}
		$o = array( 'od' => 1, 'spravy' => array(), 'hraci' => array(), 'spol' => null, 'dispecer' => null, 'zasahy' => array(), 'havarie' => mytn_havarie_teraz( $now ), 'vozne' => mytn_vozne_teraz( $now ) );
	}
	echo json_encode( array( 'n' => $q['n'], 'o' => $o ) ), "\n";
}
