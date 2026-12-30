<?php
/** Práca sprievodcu na kóde servera: oprávnenie, odmena so stropom a správy medzi sprievodcom a rušňovodičom. php tools/skusky/sprievodca-praca.php */
$JA = 1;
function get_current_user_id() { return $GLOBALS['JA']; }
$SPR = array( 1 => true );
require __DIR__ . '/server-zaklad.php';
if ( ! function_exists( 'mytn_sprievodca_ma' ) ) { function mytn_sprievodca_ma( $u ) { return ! empty( $GLOBALS['SPR'][ $u ] ); } $moj = true; }
require_once MYTN_DIR . 'includes/sprievodca.php';
$zle = 0;
function ok( $n, $v, $c ) { global $zle; if ( $v !== $c ) { $zle++; echo "ZLE $n: ", json_encode( $v, JSON_UNESCAPED_UNICODE ), ' namiesto ', json_encode( $c, JSON_UNESCAPED_UNICODE ), "\n"; } else { echo "ok  $n\n"; } }
$t = 1000000000000;
ok( 'odmena', mytn_spr_odmena( 10, 2, 2, 600000 ), array( 10 * 25 + 2 * 150 - 40, 60, 12 ) );
ok( 'pomocný sprievodca úlohy nemá', mytn_spr_odmena( 0, 0, 0, 600000, 5, 0 ), array( 0, 0, 0 ) );
ok( 'úlohy a príplatok za hodnosť', mytn_spr_odmena( 0, 0, 0, 600000, 99, 2 ), array( 840, 84, 35 ) );
ok( 'hodnosti', array_map( 'mytn_spr_hodnost', array( 0, 79, 80, 300, 899, 900 ) ), array( 0, 0, 1, 2, 2, 3 ) );
ok( 'rýchle klikanie sa neráta', mytn_spr_odmena( 500, 0, 50, 60000 ), array( 12 * 25 + 150, 12 * 3 + 15, 15 ) );
ok( 'záporná odmena nie je', mytn_spr_odmena( 0, 9, 0, 60000 )[0], 0 );
if ( ! empty( $moj ) ) {
	ok( 'bez výcviku nie', is_wp_error( mytn_sprievodca_rest( 2, array( 'akcia' => 'sprstart', 'vlak' => 'v5' ), $t ) ), true );
	ok( 'zlý vlak', is_wp_error( mytn_sprievodca_rest( 1, array( 'akcia' => 'sprstart', 'vlak' => 'x' ), $t ) ), true );
	ok( 'nástup', mytn_sprievodca_rest( 1, array( 'akcia' => 'sprstart', 'vlak' => 'h7' ), $t )['ok'], true );
	ok( 'hlásenie', mytn_sprievodca_rest( 1, array( 'akcia' => 'sprhlas', 'text' => 'Vozeň 2' ), $t + 9000 ), array( 'ok' => true ) );
	ok( 'hlásenie hneď znova nie', is_wp_error( mytn_sprievodca_rest( 1, array( 'akcia' => 'sprhlas', 'text' => 'x' ), $t + 10000 ) ), true );
	ok( 'odpoveď cudzieho nie', is_wp_error( mytn_sprievodca_rest( 8, array( 'akcia' => 'sprodp', 'komu' => 1, 'ano' => 1 ), $t + 12000 ) ), true );
	ok( 'odpoveď rušňovodiča', mytn_sprievodca_rest( 7, array( 'akcia' => 'sprodp', 'komu' => 1, 'ano' => 1, 'text' => 'Áno' ), $t + 12000 ), array( 'ok' => true ) );
	$r = mytn_sprievodca_rest( 1, array( 'akcia' => 'sprkoniec', 'ok' => 10000, 'zle' => 0, 'stan' => 10000 ), $t + 5 * 3600000 );
	ok( 'povýšenie', array( $r['nova'], $r['hodn'], $r['dalsia'] ), array( true, 3, 0 ) );
	ok( 'strop za hodinu', $r['eur'], MYTN_SPR['strop'] );
	ok( 'druhý koniec bez služby nie', is_wp_error( mytn_sprievodca_rest( 1, array( 'akcia' => 'sprkoniec', 'ok' => 5 ), $t + 5 * 3600000 ) ), true );
	$b = $r['body']; $r = mytn_sprievodca_rest( 1, array( 'akcia' => 'sprstart', 'vlak' => 'v5' ), $t + 6 * 3600000 );
	ok( 'body ostali aj v novej službe', array( $r['hodn'], $r['body'] ), array( 3, $b ) );
	mytn_sprievodca_rest( 1, array( 'akcia' => 'sprstart', 'vlak' => 'h7' ), $t + 6 * 3600000 ); mytn_sprievodca_rest( 1, array( 'akcia' => 'sprhlas', 'text' => 'x' ), $t + 6 * 3600000 + 9000 );
	$r = mytn_sprievodca_rest( 1, array( 'akcia' => 'sprkoniec', 'zle' => 100000 ), $t + 7 * 3600000 );
	ok( 'hodnosť sa nestráca', array( $r['hodn'], $r['body'], $r['nova'] ), array( 3, 900, false ) );
}
exit( $zle ? 1 : 0 );
