<?php
/**
 * Výcvik rušňovodiča na skutočnom kóde servera: úplnosť učiva, čítanie, testy, záverečná skúška, skúšobná jazda, preukaz a zámok misií.
 * Spustenie z priečinka my-trains: php tools/skusky/vycvik.php (treba pdo_sqlite)
 */
function mytn_server_ohlas() {}
require __DIR__ . '/server-zaklad.php';
$teraz = mytn_vycvik_teraz();
function v( $b ) { $r = mytn_vycvik_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->get_error_message() : $r; }
function stav( $z ) { mytn_vycvik_uloz( 1, $z + mytn_vycvik( 1 ) ); }
/** správne odpovede podľa kľúča na serveri; $zle = koľko ich pokaziť */
function odpovedz( $zle = 0 ) {
	$o = array();
	foreach ( mytn_vycvik( 1 )['q']['q'] as $n => $c ) {
		$i = array_flip( $c[3] );
		ksort( $i );
		$o[] = $c[2] ? ( $n < $zle ? array_reverse( array_values( $i ) ) : array_values( $i ) ) : ( $n < $zle ? $i[1] : $i[0] );
	}
	return v( array( 'akcia' => 'odpovede', 'o' => $o ) );
}
function misia( $druh, $km, $hod, $stav = 'hotova', $start = 0, $zac = 1 ) { global $wpdb, $teraz; $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'druh' => $druh, 'zac' => $zac, 'ciel' => 2, 'km' => $km, 'start' => $start ? $start : $teraz - 9000000, 'koniec' => $teraz - 8000000, 'stav' => $stav, 'hod' => $hod, 'data' => '', 'gvd' => 0 ) ); }

// učivo
$K = mytn_vycvik_ucivo();
$zla = array(); $ot = 0; $us = 0; $nav = explode( ' ', 'stoj vystraha volno o40 o60 o80 o100 r40v r60v r80v r100v r40s priv posun zakaz zv zw zu3 zu1 zu13 zz zn zep ze1 ze4 ze5 ze2 ze6 zkm zs8 zs-8 zs0 za1 zo zar zar4 zk kriz nhlavne nblok npredzvest nposun nnizke' );
foreach ( $K as $k => $c ) {
	$ot += count( $c['o'] ); $us += count( $c['u'] );
	if ( ! $c['z'] || count( $c['c'] ) < 4 || count( $c['o'] ) < 5 ) { $zla[] = $k; }
	foreach ( $c['o'] as $q ) { if ( ! $q[2] || 3 !== count( $q[3] ) || ( $q[1] && ! in_array( $q[1], $nav, true ) ) || 4 !== count( array_unique( array_merge( array( $q[2] ), $q[3] ) ) ) ) { $zla[] = $q[0]; } }
	foreach ( $c['u'] as $q ) { if ( count( $q[1] ) < 4 ) { $zla[] = $q[0]; } }
	foreach ( $c['c'] as $x ) { if ( ! $x[1] ) { $zla[] = $x[0]; } foreach ( $x[1] as $r ) { if ( '@' === $r[0] && ! in_array( trim( explode( '|', substr( $r, 1 ) )[0] ), $nav, true ) ) { $zla[] = $r; } } }
}
echo 'kapitol ', count( $K ), ', otázok ', $ot, ', situácií ', $us, ', slov ', array_sum( array_map( fn( $c ) => mytn_vycvik_slov( $c['c'] ), $K ) ), "\n";
over( 'učivo a otázky sú úplné', array(), $zla );
over( 'zoznam značiek je z učiva', array( 43, 0 ), array( array_sum( array_map( fn( $q ) => count( $q[1] ), mytn_vycvik_znacky() ) ), count( array_filter( mytn_vycvik_znacky(), fn( $q ) => 2 !== count( $q[1][0] ) ) ) ) );
over( 'na záverečný test je dosť otázok', true, $ot >= 2 * MYTN_VY_PISOM && $us >= MYTN_VY_USTNA[0] && count( $K ) <= MYTN_VY_PISOM );

// čítanie
$k = array_key_first( $K );
over( 'test sa dá aj bez prečítania', true, is_array( v( array( 'akcia' => 'test', 'k' => $k ) ) ) );
mytn_vycvik_uloz( 1, array( 'q' => null ) + mytn_vycvik( 1 ) );
v( array( 'akcia' => 'kapitola', 'k' => $k ) );
over( 'rýchle preklikanie neprejde', true, str_starts_with( v( array( 'akcia' => 'precital', 'k' => $k, 'i' => 0 ) ), 'Tak rýchlo' ) );
over( 'preskočenie časti neprejde', 'Časti sa čítajú po poradí.', v( array( 'akcia' => 'precital', 'k' => $k, 'i' => 2 ) ) );
stav( array( 'r' => 1 ) );
over( 'prečítaná časť sa zapíše', array( 'cit' => 1 ), v( array( 'akcia' => 'precital', 'k' => $k, 'i' => 0 ) ) );
stav( array( 'c' => array_map( fn( $c ) => count( $c['c'] ), $K ) ) );

// testy po kapitolách
$t = v( array( 'akcia' => 'test', 'k' => $k ) );
over( 'test má 7 otázok a nič neprezradí', array( 7, array( 'q', 'nav', 'zorad', 'm' ) ), array( count( $t['otazky'] ), array_keys( $t['otazky'][0] ) ) );
$r = odpovedz( 2 );
over( 'dve chyby zo siedmich nestačia', array( false, 5, 2, true ), array( $r['vysledok']['ok'], $r['vysledok']['spravne'], count( $r['vysledok']['zle'] ), $r['vysledok']['zle'][0]['ok'] !== '' ) );
over( 'odpovede druhý raz neprejdú', 'Tento test už na serveri nie je otvorený. Vráť sa na výcvik, uvidíš, čo máš splnené, a test môžeš začať znova.', v( array( 'akcia' => 'odpovede', 'o' => array() ) ) );
over( 'záverečná skúška je zatiaľ zavretá', 'Najprv urob testy zo všetkých kapitol.', v( array( 'akcia' => 'test', 'k' => 'pis' ) ) );
foreach ( array_keys( $K ) as $x ) { v( array( 'akcia' => 'test', 'k' => $x ) ); $r = odpovedz( 1 ); if ( ! $r['vysledok']['ok'] && count( $K[ $x ]['o'] ) > 4 ) { over( "$x: jedna chyba stačí", true, false ); } }

// písomná a ústna
$t = v( array( 'akcia' => 'test', 'k' => 'pis' ) );
over( 'písomný test: 30 otázok zo všetkých kapitol', array( 30, count( $K ) ), array( count( $t['otazky'] ), count( array_unique( array_column( mytn_vycvik( 1 )['q']['q'], 0 ) ) ) ) );
$r = odpovedz( 7 ); over( '23 z 30 nestačí, je to prvý neúspech', array( false, 1, '' ), array( $r['vysledok']['ok'], $r['n'], $r['vysledok']['zle'][0]['ok'] ) );
v( array( 'akcia' => 'test', 'k' => 'pis' ) ); $q = mytn_vycvik( 1 )['q']; $q['z'] -= MYTN_VY_CAS + 60000; stav( array( 'q' => $q ) );
over( 'po čase je neúspech', array( false, true ), array( ( $r = odpovedz() )['vysledok']['ok'], $r['vysledok']['pozde'] ) );
v( array( 'akcia' => 'test', 'k' => 'pis' ) ); $r = odpovedz( 30 );
over( 'po treťom neúspechu sa opakujú testy, učivo ostáva', array( 0, 0, true ), array( $r['n'], $r['kap'][0]['test'], $r['kap'][0]['cit'] === $r['kap'][0]['casti'] ) );
stav( array( 't' => array_map( fn( $c ) => array( 100, 1 ), $K ) ) );
v( array( 'akcia' => 'test', 'k' => 'pis' ) ); over( '24 z 30 stačí', true, odpovedz( 6 )['vysledok']['ok'] );
v( array( 'akcia' => 'test', 'k' => 'ust' ) ); over( 'ústna: dve z troch stačia', true, odpovedz( 1 )['vysledok']['ok'] );

// prax a skúšobná jazda
over( 'bez cvičných jázd sa na skúšobnú nejde', 'Najprv dokonči cvičné jazdy.', v( array( 'akcia' => 'jazda' ) ) );
misia( 'osobak', 25, 90 ); misia( 'osobak', 25, 80 ); misia( 'osobak', 25, 40 );
over( 'slabá jazda sa neráta', 2, v( array( 'akcia' => 'stav' ) )['prax']['n'] );
misia( 'servis', 25, 70 );
$OPT['mytn_misie'] = $OPT['mytn_misie'] ?? array(); $nar = (bool) mytn_obtiaznosti();
over( 'skúšobná jazda sa otvorí', true, v( array( 'akcia' => 'jazda' ) )['jazda']['od'] > 0 );
$d = array( 'ob' => 'narocna' );
define( 'VRUTKY', array_search( 'Vrútky', array_column( mytn_stanice_siet(), 0 ), true ) );
function jazda( $km, $b, $c = array(), $d = array( 'ob' => 'narocna' ), $druh = 'osobak', $zac = null ) { return mytn_vycvik_po( 1, (object) array( 'zac' => $zac ?? VRUTKY, 'druh' => $druh, 'km' => $km, 'start' => mytn_vycvik_teraz() + 10 ), array( 'b' => $b, 'c' => $c ), 0, $d ); }
over( 'krátka jazda sa nehodnotí', array( 'nie' => 'jazda musí mať aspoň 10 km' ), jazda( 5, 90 ) );
over( 'nákladný vlak sa nehodnotí', array( 'nie' => 'skúša sa na osobnom vlaku' ), jazda( 50, 90, array(), $d, 'naklad' ) );
if ( $nar ) { over( 'ľahká jazda sa nehodnotí', array( 'nie' => 'jazda musí byť v náročnej obtiažnosti' ), jazda( 20, 90, array(), array( 'ob' => 'lahka' ) ) ); }
over( 'jazda z inej stanice sa nehodnotí a prihláška ostáva', array( array( 'nie' => 'skúšobná jazda začína v stanici Vrútky' ), true, 'Vrútky' ), array( jazda( 20, 90, array(), array( 'ob' => 'narocna' ), 'osobak', VRUTKY + 1 ), mytn_vycvik( 1 )['j'] > 0, mytn_vycvik_profil( 1 )['jst'] ) );
over( 'vynechaná zastávka je neúspech aj pri 92 bodoch', array( false, array( 'vlak nezastavil v jednej predpísanej stanici' ) ), array( ( $r = jazda( 20, 92, array( 'zastavky' => 8 ) ) )['ok'], $r['zle'] ) );
stav( array( 'n' => 0, 'j' => 1, 'jm' => 0 ) );
over( 'kto sa prihlásil pred presunom do Vrútok, smie začať kdekoľvek', array( '', '', true ), array( mytn_vycvik_profil( 1 )['jst'], v( array( 'akcia' => 'jazda' ) )['jazda']['st'], isset( jazda( 20, 60, array(), array( 'ob' => 'narocna' ), 'osobak', VRUTKY + 1 )['ok'] ) ) );
stav( array( 'n' => 0, 'j' => 1, 'jm' => 1 ) );
over( 'prejdené Stoj je neúspech aj pri 80 bodoch', array( false, array( 'prejdené návestidlo Stoj' ) ), array( ( $r = jazda( 20, 80, array( 'navestidla' => 20 ) ) )['ok'], $r['zle'] ) );
over( 'po neúspechu treba jazdu začať znova', null, jazda( 20, 95 ) );
v( array( 'akcia' => 'jazda' ) ); misia( 'osobak', 20, 0, 'havaria', mytn_vycvik_teraz() + 5, VRUTKY + 1 );
over( 'nehoda na vlaku z inej stanice skúšku nezruší', true, v( array( 'akcia' => 'stav' ) )['jazda']['od'] > 0 );
misia( 'osobak', 20, 0, 'havaria', mytn_vycvik_teraz() + 6, VRUTKY );
$r = v( array( 'akcia' => 'stav' ) );
over( 'zavinená nehoda je neúspech', array( 0, 2, array( 'zavinená nehoda' ) ), array( $r['jazda']['od'], $r['n'], $r['jazda']['zapis']['zle'] ) );

// zámok misií
$wpdb->query( 'DELETE FROM wp_mytn_misie' );
unset( $OPT['mytn_vycvik_nast'] ); $n = mytn_vycvik_nast();
over( 'po vydaní sa zámok zapne pre nových a čas zapnutia sa už nemení', array( 1, 1, 1, true, $n ), array( $n['zap'], $n['stari'], $n['vypr'], $n['od'] >= $teraz, mytn_vycvik_nast() ) );
over( 'po vydaní: nový hráč má zámok', true, mytn_vycvik_zamok( 1 ) );
misia( 'osobak', 20, 50 ); over( 'nový účet sa misiou, XP ani peniazmi neoslobodí', true, mytn_vycvik_zamok( 1 ) ); $wpdb->query( 'DELETE FROM wp_mytn_misie' );
$OPT['mytn_vycvik_nast'] = array( 'zap' => 0 );
over( 'vypnutý zámok nič nebráni', array( false, null ), array( mytn_vycvik_zamok( 1 ), mytn_vycvik_chyba( 1, 'rychlik' ) ) );
$OPT['mytn_vycvik_nast'] = array( 'zap' => 1, 'stari' => 1, 'od' => $teraz );
over( 'zapnutý zámok: nový hráč len osobné vlaky a servis', array( true, true, true, false ), array( mytn_vycvik_zamok( 1 ), is_wp_error( mytn_preukaz_chyba( 1, 'rychlik' ) ), is_wp_error( mytn_preukaz_chyba( 1, 'posun' ) ), is_wp_error( mytn_preukaz_chyba( 1, 'osobak' ) ) ) );
misia( 'osobak', 20, 50 );
$REG[1] = '2026-12-30 03:39:59'; over( 'účet spred spustenia (4:39:59), aj bez misie, zámok nemá', false, mytn_vycvik_zamok( 1 ) );
$wpdb->query( 'DELETE FROM wp_mytn_misie' ); over( 'to isté bez jedinej jazdy', array( false, null ), array( mytn_vycvik_zamok( 1 ), mytn_vycvik_chyba( 1, 'rychlik' ) ) );
$REG[1] = '2026-12-30 03:40:00'; over( 'účet založený o 4:40 a neskôr výcvik potrebuje', true, mytn_vycvik_zamok( 1 ) ); $OPT['mytn_vycvik_nast']['od'] = $teraz + 9e9; over( 'vypnutie a zapnutie zámku nikoho neoslobodí', true, mytn_vycvik_zamok( 1 ) );
$REG[1] = '2026-01-01 00:00:00';
$OPT['mytn_vycvik_nast']['stari'] = 0;
over( 'bez výnimky platí pre všetkých', true, mytn_vycvik_zamok( 1 ) ); unset( $REG[1] );

// preukaz
misia( 'osobak', 30, 80 ); misia( 'osobak', 30, 80 ); misia( 'osobak', 30, 80 );
over( 'pred preukazom sú misie zamknuté', true, count( (array) mytn_profil( 1 )['zamky'] ) > 0 );
v( array( 'akcia' => 'jazda' ) );
over( 'dobrá jazda dá preukaz', true, jazda( 20, 88, array( 'presnost' => 12 ) )['ok'] );
$p = mytn_profil( 1 );
over( 'odomknuté sú všetky misie', array( 0, false, null, null ), array( count( (array) $p['zamky'] ), $p['vycvik']['zam'], mytn_kariera_chyba( 1, 'ic', 200 ), mytn_kariera_chyba( 1, 'naklad', 300 ) ) );
over( 'preukaz má číslo', true, 1 === preg_match( '/^SK \d{4} 00001$/', v( array( 'akcia' => 'stav' ) )['cislo'] ) );
$META[1]['mytn_tresty'] = json_encode( array( 'b' => 12, 's' => mytn_vycvik_teraz() + 1000000, 't' => mytn_vycvik_teraz() ) );
over( 'pozastavenie za body platí aj s preukazom z výcviku', 'preukaz', mytn_preukaz_chyba( 1, 'ic' )->c );
// kurz výpravcu
$V = mytn_vycvik_ucivo( 'v' ); $zla = array(); $ot = 0;
foreach ( $V as $k => $c ) {
	$ot += count( $c['o'] );
	if ( ! $c['z'] || count( $c['c'] ) < 4 || count( $c['o'] ) < MYTN_VY_TEST ) { $zla[] = $k; }
	foreach ( $c['o'] as $q ) { if ( ! $q[2] || 4 !== count( array_unique( array_merge( array( $q[2] ), $q[3] ) ) ) ) { $zla[] = $q[0]; } }
}
over( 'lekcie výpravcu sú úplné a nemiešajú sa s rušňovodičom', array( array(), true, array() ), array( $zla, $ot >= 2 * MYTN_VY_PISOMV[0], array_values( array_intersect( array_keys( $V ), array( 'pis', 'ust', 'cvic', 'pult' ) ) ) ) );
function vv( $b ) { return v( array( 'kurz' => 'v' ) + $b ); }
function pult( $ako ) { return vv( array( 'akcia' => 'odpovede', 'o' => array_map( $ako, mytn_vycvik( 1, 'v' )['q']['q'] ) ) ); }
$dobra = fn( $c ) => mytn_pult_dobre( $c[1] )[0][0] ?? array( 'cakaj' );
$chyb = 0; $cak = 0;
for ( $i = 0; $i < 300; $i++ ) { foreach ( mytn_pult_ulohy()[1] as $c ) { // každá úloha má správnu odpoveď, ostatné neprejdú a čakanie je dobré, len keď sa cesta nedá postaviť
	$D = mytn_pult_dobre( $c[1] )[0]; $cak += ! $D; $z = json_decode( json_encode( $c[1] ), true );
	foreach ( array_merge( array( array( 'cakaj' ) ), array_merge( ...array_map( fn( $s ) => array_map( fn( $e ) => array( $s, $e ), explode( ' ', '1 2 3 4 5 A B' ) ), explode( ' ', 'L S L1 L2 L3 L4 L5 S1 S2 S3 S4 S5' ) ) ) ) as $a ) { $r = mytn_pult_over( $z, $a ); if ( $r['ok'] !== ( $D ? in_array( $a, $D, true ) : array( 'cakaj' ) === $a ) || ! $r['t'] || ( $r['ok'] && $r['ne'] ) ) { ++$chyb; } }
} }
over( 'úlohy na pulte majú jednoznačné hodnotenie, z ôsmich sa v dvoch čaká', array( 0, 600 ), array( $chyb, $cak ) );
over( 'skúška na pulte je najprv zavretá', true, is_string( vv( array( 'akcia' => 'test', 'k' => 'pult' ) ) ) );
over( 'rušňovodič cvičný pult nemá', 'Taký test nie je.', v( array( 'akcia' => 'test', 'k' => 'cvic' ) ) );
vv( array( 'akcia' => 'test', 'k' => 'cvic' ) ); $r = vv( array( 'akcia' => 'over', 'i' => 0, 'o' => $dobra( mytn_vycvik( 1, 'v' )['q']['q'][0] ) ) ); over( 'cvičenie hneď odpovie', true, $r['ok'] );
over( 'zvládnuté cvičenie sa zapíše', true, pult( $dobra )['cv'] > 0 );
mytn_vycvik_uloz( 1, array( 't' => array_map( fn( $c ) => array( 100, 1 ), $V ), 'c' => array_map( fn( $c ) => count( $c['c'] ), $V ), 'pis' => 1, 'ust' => 1 ) + mytn_vycvik( 1, 'v' ) );
vv( array( 'akcia' => 'test', 'k' => 'pult' ) ); over( 'na skúške sa odpoveď vopred neprezradí', true, is_string( vv( array( 'akcia' => 'over', 'i' => 0, 'o' => array( 'cakaj' ) ) ) ) );
$raz = 0; $r = pult( function ( $c ) use ( $dobra, &$raz ) { $z = $c[1]; if ( ! $raz && ! $z['vl']['kde'] && ! ( $z['cesta'] && mytn_pult_zhlavie( $z['cesta'][0] ) === mytn_pult_zhlavie( $z['vl']['sm'] ) ) ) { $raz = 1; return array( $z['vl']['sm'], (string) array_key_first( $z['ob'] ) ); } return $dobra( $c ); } );
over( 'cesta na obsadenú koľaj je neúspech aj pri 7 z 8', array( 7, false, true, 1 ), array( $r['vysledok']['spravne'], $r['vysledok']['ok'], $r['vysledok']['ne'], $r['n'] ) );
vv( array( 'akcia' => 'test', 'k' => 'pult' ) ); $r = pult( $dobra ); over( 'bezchybná skúška dá osvedčenie', array( true, 'V' ), array( $r['ok'] > 0, $r['cislo'][0] ) );
foreach ( array( array( 0, 0, 0 ), array( 1, 1, 0 ), array( 2, 0, -1 ) ) as $x ) { $OPT['mytn_vycvik_nast'] = array( 'vypr' => $x[0] ); over( "riadenie premávky, voľba {$x[0]}", array( $x[1], $x[2] ), array( mytn_vycvik_riadenie( 1 ), mytn_vycvik_riadenie( 2 ) ) ); }
over( 'osvedčenie výpravcu nezmení preukaz rušňovodiča', 'SK', substr( v( array( 'akcia' => 'stav' ) )['cislo'], 0, 2 ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
