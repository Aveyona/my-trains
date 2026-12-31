<?php
/** Skúška servera: misie z Košíc, v ktorých obaja hráči vedú vlak. Spustenie: php tools/skusky/kosice-dvaja.php */
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/kosice-dvaja.php';
$now = 1798700000000; $M = 3600000;
function dvojica( $cis, $rola = 'pomocnik' ) { global $now; $d = array( 'vodic' => 1, 'rola' => $rola, 'od' => $now, 'cis' => $cis, 'st' => array(), 'voz' => 0 ); mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d ); }
function kv( $u, $b ) { return mytn_kv_rest( $u, $b, $GLOBALS['now'] ); }
function peniaze( $u ) { global $wpdb; return (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" ); }
function preco( $u, $id ) { return mytn_kv_preco( '', $u, $id ); }
mytn_profil_zaloz( 1 ); mytn_profil_zaloz( 2 );
over( 'bez dvojice sa misia neprijme', true, '' !== mytn_kv_prijat( 1, 'hkna4', $now ) );
over( 'iná misia sa neblokuje', array( '', null ), array( mytn_kv_prijat( 1, 'hkna1', $now ), mytn_kv_ciel( 1, 'hkna1', 10, 1, $now ) ) );
over( 'prácu druhého určí misia', array( 'druhyvlak', 'postrk' ), array( mytn_spol_rola_misie( 'hkna4' ), mytn_spol_rola_misie( 'hkna6' ) ) );
$now = (int) round( microtime( true ) * 1000 ); // filter ponuky sa pýta na skutočný čas
dvojica( 7 ); over( 's dvojicou vodič smie', '', mytn_kv_prijat( 1, 'hkna4', $now ) ); over( 'druhý hráč nesmie viesť predný', true, '' !== mytn_kv_prijat( 2, 'hkna4', $now ) );
over( 'zadný vlak až po prednom', true, '' !== preco( 2, 'hkna5' ) );
mytn_spol_nastav( 1, $now, 'druhyvlak' ); mytn_kv_zac( 1, 'hkna4', $now ); over( 'po začiatku predného smie zadný', '', preco( 2, 'hkna5' ) ); over( 'cudzí hráč zadný nevidí', true, '' !== preco( 3, 'hkna5' ) );
over( 'druhý hráč vidí predný vlak ešte pred nástupom', 'hkna4', kv( 2, array() )['on']['m'] );
mytn_kv_zac( 2, 'hkna5', $now ); kv( 1, array( 'm' => 'hkna4', 'd' => 40000, 'v' => 50, 'p' => 4, 'b' => 0, 'h' => array( 1, 0, 2, 0 ), 'ch' => 1 ) );
$r = kv( 2, array( 'm' => 'hkna5', 'd' => 44000, 'ch' => 1 ) ); over( 'hlásenia došli', array( 1, 2 ), array( $r['on']['h']->{0} ?? 0, $r['on']['h']->{2} ?? 0 ) );
kv( 1, array( 'm' => 'hkna4', 'd' => 39000, 'h' => array( 2, 0, 1, 0 ), 'ch' => 0 ) ); $r = kv( 2, array() ); over( 'hlásenie ani chyba sa nedajú vziať späť', array( 1, 2, 1 ), array( $r['on']['h']->{0}, $r['on']['h']->{2}, $r['on']['ch'] ) );
$a = peniaze( 1 ); $b = peniaze( 2 ); $o = mytn_kv_ciel( 1, 'hkna4', 6500, 600, $now ); over( 'prvý v cieli čaká na druhého', array( 0, 5850, $a ), array( $o[0], $o[2]['caka'], peniaze( 1 ) ) );
over( 'druhýkrát sa neplatí', 0, mytn_kv_ciel( 1, 'hkna4', 6500, 600, $now )[0] );
mytn_spol_koniec( 1, $now ); $o = mytn_kv_ciel( 2, 'hkna5', 6500, 600, $now + $M ); over( 'po príchode druhého majú odmenu obaja, aj keď sa dvojica rozišla', array( 5850, 5850 ), array( $o[0], peniaze( 1 ) - $a ) );
dvojica( 8 ); over( 'starý záznam nová dvojica nevidí', null, kv( 2, array() )['on'] ); mytn_spol_nastav( 1, $now, 'postrk' ); mytn_kv_zac( 1, 'hkna6', $now );
over( 'návrat postrku až po vrchole', true, '' !== preco( 2, 'hkna7' ) ); kv( 2, array( 'tlaci' => 1 ) ); kv( 2, array( 'm' => 'hkna7', 'tlaci' => 1, 'p' => 6, 'ch' => 2 ) ); over( 'vodič vidí ťah postrku', 6, kv( 1, array( 'm' => 'hkna6', 'd' => 20000 ) )['on']['p'] );
kv( 2, array( 'm' => 'hkna7', 'tlaci' => 1, 'p' => 0, 'ch' => 2, 'odp' => 1 ) ); over( 'odpojenie dôjde vodičovi', 1, kv( 1, array( 'm' => 'hkna6', 'd' => 2800, 'vrch' => 1 ) )['on']['odp'] ); over( 'po odpojení smie domov', '', preco( 2, 'hkna7' ) );
mytn_kv_zac( 2, 'hkna7', $now + 1000 ); over( 'chyby z tlačenia ostanú', array( 2, 1 ), array( mytn_kv_zaznam( 2 )['ch'], mytn_kv_zaznam( 2 )['odp'] ) );
over( 'každý dostane odmenu za svoju časť', array( 5400, 5400 ), array( mytn_kv_ciel( 1, 'hkna6', 6000, 550, $now )[0], mytn_kv_ciel( 2, 'hkna7', 6000, 550, $now )[0] ) );
dvojica( 9 ); mytn_spol_nastav( 1, $now, 'postrk' ); mytn_kv_zac( 1, 'hkna6', $now + 5000 ); $o = mytn_kv_ciel( 1, 'hkna6', 6000, 550, $now ); over( 'bez druhého hráča odmena nie je', array( 0, 1 ), array( $o[0], $o[2]['sam'] ?? 0 ) );
echo $zle ? "CHYBY: $zle\n" : "bez chýb\n";
exit( $zle ? 1 : 0 );
