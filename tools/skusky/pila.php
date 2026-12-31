<?php
/** Skúška servera: ranný posun na píle (includes/pila.php a posun.php) a ponuka troch misií. Spustenie: php tools/skusky/pila.php */
require __DIR__ . '/server-zaklad.php';
// pila.php je v server-zaklad.php
$now = 1798700000000;
$st  = array_flip( array_column( mytn_stanice_siet(), 0 ) );
$zac = function ( $s = 'Liptovský Hrádok', $m = 'hpil3' ) use ( &$now, $st ) { return mytn_posun_zac( 1, array( 'stanica' => $st[ $s ], 'vozne' => 5, 'kroky' => 4 ) + ( $m ? array( 'misia' => $m ) : array() ), $now ); };
$kon = function ( $po, $narazy = 0 ) use ( &$now, $zac ) { global $wpdb; $z = $zac(); $now += $po * 1000; $m = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_misie WHERE id = %d", $z['id'] ) ); return mytn_posun_hotovo( 1, $m, array( 'narazy' => $narazy ), $now ); };
$txt = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : $r;
over( 'iná stanica', 'Táto misia sa hrá v stanici Liptovský Hrádok.', $txt( $zac( 'Ružomberok' ) ) );
over( 'bez píly sa nezačne', true, false !== strpos( (string) $txt( $zac() ), 'Misiu odomkne kúpa' ) );
podnik( 'lhradok' );
over( 'odmena je pevná', array( 2500, 250 ), array( $zac()['peniaze'], $zac()['xp'] ) );
over( 'bežný posun ostal ako bol', 60 + 30 * 4 + 40 * 2, $zac( 'Liptovský Hrádok', '' )['peniaze'] );
over( 'príliš rýchlo', true, is_wp_error( $kon( 100 ) ) );
over( 'načas', 2500, $kon( 600 )['peniaze'] );
over( 'druhýkrát v ten deň', 'Dnes si ju už splnil, znova pôjde po polnoci.', $txt( $zac() ) );
$now += 86400000; update_user_meta( 1, 'mytn_mj', array() ); // ďalší deň
over( 'po začiatku zmeny polovica', 1250, $kon( 1600 )['peniaze'] );
$now += 86400000; update_user_meta( 1, 'mytn_mj', array() ); // ďalší deň
over( 'dva nárazy', 1750, $kon( 700, 2 )['peniaze'] );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
