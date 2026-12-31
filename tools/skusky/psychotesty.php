<?php
/** Psychotest na kóde servera: úlohy, bodovanie, hranice, čas, uloženie a akcia pre vyšetrovňu. php tools/skusky/psychotesty.php (treba pdo_sqlite), pár sekúnd. */
function mytn_server_ohlas() {}
$HOTOVO = array();
function do_action( $k, ...$a ) { global $HOTOVO; if ( 'mytn_psy_hotovo' === $k ) { $HOTOVO[] = $a; } }
require __DIR__ . '/server-zaklad.php';
function p( $b ) { $r = mytn_psy_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r; }
function posun_cas( $ms ) { $s = mytn_psy( 1 ); $s['q']['z'] -= $ms; mytn_psy_uloz( 1, $s ); }
/** bezchybné odpovede podľa kľúča */
function dobre() { $k = mytn_psy( 1 )['q']['k']; return array( 'poz' => $k['poz'], 'pam' => $k['pam'], 'rea' => array_map( fn( $z ) => 'stoj' === $z ? 450 : null, $k['rea'] ), 'roz' => array_column( $k['roz'], 1 ), 'jaz' => array( 'p' => 100, 'l' => 4, 'f' => 0 ) ); }
over( 'bez testu', null, mytn_psy_vysledok( 1 ) );
$zla = 0;
foreach ( MYTN_PSY_SITUACIE as $x ) { $zla += 4 === count( $x ) && 4 === count( array_unique( $x ) ) ? 0 : 1; }
over( 'situácie majú tri rôzne riešenia', 0, $zla );
for ( $i = 0; $i < 300; $i++ ) {
	list( $u, $k ) = mytn_psy_priprav();
	$zla += 24 === count( $u['poz']['p'] ) && 7 === count( $k['poz'] ) && 12 === count( $k['rea'] ) && 6 === count( $k['roz'] ) ? 0 : 1;
	foreach ( $k['poz'] as $j ) { $zla += $u['poz']['p'][ $j ] === $u['poz']['ciel'] ? 0 : 1; }
	foreach ( $k['pam'] as $r ) { foreach ( $r as $j => $z ) { $zla += $j && $r[ $j - 1 ] === $z ? 1 : 0; } }
	foreach ( $k['roz'] as $j => $z ) { $zla += $u['roz']['q'][ $j ]['m'][ $z[1] ] === MYTN_PSY_SITUACIE[ $z[0] ][1] ? 0 : 1; }
	foreach ( array( 'poz', 'pam', 'rea', 'roz', 'jaz' ) as $c ) { $zla += isset( $u[ $c ] ) ? 0 : 1; }
}
over( '300 náhodných testov je v poriadku', 0, $zla );
$r = p( array( 'akcia' => 'zacni', 'kde' => 'nemocnica' ) );
over( 'kľúč rozhodovania hra nedostane', array( 'u' ), array_keys( $r ) );
$o = dobre();
over( 'prirýchlo sa nedá', true, str_starts_with( p( array( 'akcia' => 'hotovo', 'o' => $o ) ), 'Tak rýchlo' ) );
posun_cas( 200000 );
$r = p( array( 'akcia' => 'hotovo', 'o' => $o ) );
over( 'bezchybný test', array( true, 100, array( 'poz' => 100, 'pam' => 100, 'rea' => 100, 'roz' => 100, 'jaz' => 100 ), array() ), array( $r['v']['ok'], $r['v']['b'], $r['c'], $r['zle'] ) );
over( 'akcia dostala hráča, výsledok a miesto', array( 1, 1, array( 'ok', 'b', 't', 'kde' ), 'nemocnica' ), array( count( $HOTOVO ), $HOTOVO[0][0], array_keys( $HOTOVO[0][1] ), $HOTOVO[0][1]['kde'] ) );
over( 'uložené sú len výsledok, body a čas', array( array( 'ok', 'b', 't' ), null ), array( array_keys( mytn_psy( 1 )['v'] ), mytn_psy( 1 )['q'] ) );
over( 'odovzdať druhý raz sa nedá', true, str_starts_with( p( array( 'akcia' => 'hotovo', 'o' => $o ) ), 'Žiadny psychotest' ) );
over( 'vo Výcviku je posledný výsledok', 100, mytn_vycvik_rest( new WP_REST_Request( array( 'akcia' => 'stav', 'kurz' => 'v' ) ) )['psy']['b'] );
$b = function ( $zmena ) { p( array( 'akcia' => 'zacni', 'kde' => 'x' ) ); posun_cas( 200000 ); return p( array( 'akcia' => 'hotovo', 'o' => array_merge( dobre(), $zmena( mytn_psy( 1 )['q']['k'] ) ) ) ); };
$r = $b( fn( $k ) => array( 'poz' => range( 0, 23 ) ) );
over( 'označiť všetko nepomôže', array( 0, false ), array( $r['c']['poz'], $r['v']['ok'] ) );
over( 'neznáme miesto je Výcvik', 'vycvik', end( $HOTOVO )[1]['kde'] );
over( 'stláčať brzdu stále nepomôže', 29, $b( fn( $k ) => array( 'rea' => array_fill( 0, 12, 300 ) ) )['c']['rea'] );
over( 'nestlačiť nič = 0', 0, $b( fn( $k ) => array( 'rea' => array() ) )['c']['rea'] );
over( 'pomalá reakcia má menej bodov', 40, $b( fn( $k ) => array( 'rea' => array_map( fn( $z ) => 'stoj' === $z ? 1500 : null, $k['rea'] ) ) )['c']['rea'] );
over( 'stláčať bdelosť naslepo nepomôže', 70, $b( fn( $k ) => array( 'jaz' => array( 'p' => 100, 'l' => 4, 'f' => 50 ) ) )['c']['jaz'] );
$r = $b( fn( $k ) => array( 'roz' => array_map( fn( $z ) => ( $z[1] + 1 ) % 3, $k['roz'] ) ) );
over( 'jedna časť na nule = nevyhovel aj s priemerom 80', array( 80, false, 6 ), array( $r['v']['b'], $r['v']['ok'], count( $r['zle'] ) ) );
p( array( 'akcia' => 'zacni' ) ); posun_cas( 200000 );
foreach ( array( null, 'x', array( 'poz' => 'a', 'pam' => array( 1, array( array() ) ), 'rea' => array( 'x', array() ), 'roz' => array( array() ), 'jaz' => array( 'p' => 'NaN', 'l' => 1e9, 'f' => -5 ) ) ) as $o ) { $r = mytn_psy_body( mytn_psy( 1 )['q']['k'], is_array( $o ) ? $o : array() ); $zla += min( $r[0] ) >= 0 && max( $r[0] ) <= 30 ? 0 : 1; }
over( 'nezmyselné odpovede nespadnú ani nepridajú body', 0, $zla );
posun_cas( 1800001 );
over( 'starý test sa nepočíta', true, str_starts_with( p( array( 'akcia' => 'hotovo', 'o' => array() ) ), 'Psychotest bol otvorený pridlho' ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
