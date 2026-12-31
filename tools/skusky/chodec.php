<?php
/**
 * Pokračovať ako postava, časť na serveri: čo sa uloží, ako často, kedy sa vráti lístok a kedy hráč, ktorého sprievodca vyhodil.
 * Spustenie z priečinka my-trains: php tools/skusky/chodec.php (treba pdo_sqlite)
 */
function mytn_server_ohlas() {}
class WP_REST_Response { public $data; function __construct( $d = null ) { $this->data = $d; } }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'listok', 'vezie', 'chodec', 'cestujuci' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$t = 1798700000000;
$d = array( 'p' => array( 18.9225431, 49.1157502, 382.961, 1.1 ), 'k' => '', 'lis' => null );
$v = array( 'k' => 'g345', 'm' => array( 2, 0.4, -3.25, 1, 0 ), 'gv' => 0, 'c' => 'R 605', 'kon' => 'Košice', 'lis' => array( 5, 9, 1798703600000, 12, 1 ) ) + $d;
over( 'kto postavou nebol, nemá nič', null, mytn_chodec( 1, $t ) );
over( 'nezmysel sa neuloží', array( false, false, false, false ), array( mytn_chodec_zapis( 1, 'x', $t ), mytn_chodec_zapis( 1, array( 'p' => array( 1, 2 ) ), $t ), mytn_chodec_zapis( 1, array( 'p' => array( 0, 0, 0, 0 ) ), $t ), mytn_chodec_zapis( 1, array( 'p' => array( '18', 49, 0, 0 ) ), $t ) ) );
over( 'miesto pešo', array( true, array( 18.922543, 49.11575, 382.96, 1.1 ), '' ), array( mytn_chodec_zapis( 1, $d, $t ), mytn_chodec( 1, $t )['p'], mytn_chodec( 1, $t )['k'] ) );
over( 'častejšie než raz za 10 s nezapisuje, pri zatvorení áno', array( false, true, true ), array( mytn_chodec_zapis( 1, $d, $t + 4000 ), mytn_chodec_zapis( 1, $d, $t + 5000, true ), mytn_chodec_zapis( 1, $d, $t + 15100 ) ) );
over( 'nástup do vlaku zapíše hneď', true, mytn_chodec_zapis( 1, $v, $t + 16000 ) );
$x = mytn_chodec( 1, $t + 16000 );
over( 'vlak, miesto a konečná', array( 'g345', array( 2, 0.4, -3.25, 1, 0 ), 'R 605', 'Košice' ), array( $x['k'], $x['m'], $x['c'], $x['kon'] ) );
over( 'vymyslený lístok sa nevráti', null, $x['lis'] );
$META[1]['mytn_cesta'] = json_encode( array( 'od' => $t, 'do' => 9, 'km' => 50, 'zv' => 40 ) );
over( 'skutočný áno, po 12 hodinách nie', array( 9, null ), array( mytn_chodec( 1, $t + 16000 )['lis'][1], mytn_chodec( 1, $t + 13 * 3600000 )['lis'] ) );
$META[1]['mytn_cesta'] = json_encode( array( 'od' => $t, 'do' => 8, 'km' => 50, 'zv' => 40 ) );
over( 'lístok inam sa nevráti', null, mytn_chodec( 1, $t + 16000 )['lis'] );
unset( $META[1]['mytn_cesta'] );
$META[1]['mytn_vyhod'] = json_encode( array( 'k' => 'g345', 'cas' => $t + 17000, 'kto' => 2 ) );
over( 'vyhodený sa do vlaku nevráti', 1, mytn_chodec( 1, $t + 18000 )['vyh'] ?? 0 );
$META[1]['mytn_listok_cas'] = (string) ( $t + 3600000 );
over( 'keď si kúpil lístok, vráti sa', 0, mytn_chodec( 1, $t + 18000 )['vyh'] ?? 0 );
$x = mytn_chodec_rest( 1, array( 'akcia' => 'chodec', 'd' => array( 'c' => "R <b>1</b>\n", 'k' => "g1'x" ) + $v ), $t + 20000 );
over( 'zlé označenie vlaku sa zahodí', array( true, '', '' ), array( $x['ok'], $x['chodec']['k'], $x['chodec']['c'] ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
