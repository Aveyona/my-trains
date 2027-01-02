<?php
/** Server posunu vo dvojici pre skúšku posun-dvaja.mjs: číta riadky { uid, b } a odpovedá kódom z includes/posun-dvaja.php. b bez akcie = pravidelné spojenie hry (poloha, správy, hráči). */
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/posun-dvaja.php';
mytn_pd_install();
$wpdb->query( 'CREATE UNIQUE INDEX pdk ON wp_mytn_posun_dvaja (kluc)' );
$MENA = array( 1 => 'Jana', 2 => 'Peter' );
mytn_profil_zaloz( 1 );
mytn_profil_zaloz( 2 );
foreach ( array_keys( mytn_pd_misie() ) as $s ) {
	$wpdb->insert( 'wp_mytn_podiely', array( 'st' => $s, 'c' => 1, 'user_id' => 1 ) );
}
podnik(); podnik( null, 2 ); // misie areálov vidí a hrá len ten, kto areál vlastní
update_user_meta( 2, 'mytn_vycvik', wp_json_encode( array( 'ok' => 1 ) ) ); // posunovač má kurz, výhybkár nie
echo "ide\n";
while ( $r = fgets( STDIN ) ) {
	$q   = json_decode( $r, true );
	$uid = (int) $q['uid'];
	$b   = $q['b'];
	$now = (int) round( microtime( true ) * 1000 );
	if ( isset( $b['akcia'] ) ) {
		$o = 0 === strpos( $b['akcia'], 'pd' ) ? mytn_pd_rest( $uid, $b, $now ) : array( 'ok' => true, 'id' => 1 );
		$o = is_wp_error( $o ) ? array( 'message' => $o->m, 'zle' => 1 ) : $o;
	} else {
		if ( ! empty( $b['ja'] ) ) {
			$wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $uid, 'data' => wp_json_encode( $b['ja'] ), 'cas' => $now, 'rezim' => 'online' ) );
		}
		$od = (int) ( $b['od'] ?? 0 );
		$sp = $wpdb->get_results( "SELECT * FROM wp_mytn_spravy WHERE komu = $uid AND id > $od ORDER BY id" );
		$h  = array();
		foreach ( $wpdb->get_results( 'SELECT * FROM wp_mytn_hraci' ) as $x ) {
			$h[] = array( 'id' => (int) $x->user_id, 'meno' => $MENA[ $x->user_id ], 'ur' => 9, 'rezim' => $x->rezim, 'vek' => ( $now - $x->cas ) / 1000, 'd' => json_decode( $x->data, true ) );
		}
		$o = array( 'od' => $sp ? (int) end( $sp )->id : $od, 'spravy' => array_map( fn( $m ) => array( 'id' => (int) $m->id, 'od' => (int) $m->od, 'meno' => $MENA[ $m->od ], 'typ' => $m->typ, 'text' => $m->text, 'ciel' => (int) $m->ciel, 'cas' => (int) $m->cas ), $sp ), 'hraci' => $h, 'spol' => null, 'dispecer' => null, 'zasahy' => array(), 'havarie' => array() );
	}
	echo json_encode( array( 'n' => $q['n'], 'o' => $o ) ), "\n";
}
