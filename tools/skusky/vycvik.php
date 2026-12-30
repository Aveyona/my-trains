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
function misia( $druh, $km, $hod, $stav = 'hotova', $start = 0 ) { global $wpdb, $teraz; $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'druh' => $druh, 'zac' => 1, 'ciel' => 2, 'km' => $km, 'start' => $start ? $start : $teraz - 9000000, 'koniec' => $teraz - 8000000, 'stav' => $stav, 'hod' => $hod, 'data' => '', 'gvd' => 0 ) ); }

// učivo
$K = mytn_vycvik_ucivo();
$zla = array(); $ot = 0; $us = 0; $nav = explode( ' ', 'stoj vystraha volno o40 o60 o80 o100 r40v r60v r80v r100v r40s priv posun zakaz' );
foreach ( $K as $k => $c ) {
	$ot += count( $c['o'] ); $us += count( $c['u'] );
	if ( ! $c['z'] || count( $c['c'] ) < 4 || count( $c['o'] ) < 5 ) { $zla[] = $k; }
	foreach ( $c['o'] as $q ) { if ( ! $q[2] || 3 !== count( $q[3] ) || ( $q[1] && ! in_array( $q[1], $nav, true ) ) || 4 !== count( array_unique( array_merge( array( $q[2] ), $q[3] ) ) ) ) { $zla[] = $q[0]; } }
	foreach ( $c['u'] as $q ) { if ( count( $q[1] ) < 4 ) { $zla[] = $q[0]; } }
	foreach ( $c['c'] as $x ) { if ( ! $x[1] ) { $zla[] = $x[0]; } foreach ( $x[1] as $r ) { if ( '@' === $r[0] && ! in_array( trim( explode( '|', substr( $r, 1 ) )[0] ), $nav, true ) ) { $zla[] = $r; } } }
}
echo 'kapitol ', count( $K ), ', otázok ', $ot, ', situácií ', $us, ', slov ', array_sum( array_map( fn( $c ) => mytn_vycvik_slov( $c['c'] ), $K ) ), "\n";
over( 'učivo a otázky sú úplné', array(), $zla );
over( 'na záverečný test je dosť otázok', true, $ot >= 2 * MYTN_VY_PISOM && $us >= MYTN_VY_USTNA[0] && count( $K ) <= MYTN_VY_PISOM );

// čítanie
$k = array_key_first( $K );
over( 'test pred prečítaním', 'Najprv prečítaj celú kapitolu.', v( array( 'akcia' => 'test', 'k' => $k ) ) );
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
over( 'odpovede druhý raz neprejdú', 'Žiadny test nemáš rozbehnutý.', v( array( 'akcia' => 'odpovede', 'o' => array() ) ) );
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
function jazda( $km, $b, $c = array(), $d = array( 'ob' => 'narocna' ), $druh = 'osobak' ) { return mytn_vycvik_po( 1, (object) array( 'druh' => $druh, 'km' => $km, 'start' => mytn_vycvik_teraz() + 10 ), array( 'b' => $b, 'c' => $c ), 0, $d ); }
over( 'krátka jazda sa nehodnotí', array( 'nie' => 'jazda musí mať aspoň 10 km' ), jazda( 5, 90 ) );
over( 'nákladný vlak sa nehodnotí', array( 'nie' => 'skúša sa na osobnom vlaku' ), jazda( 50, 90, array(), $d, 'naklad' ) );
if ( $nar ) { over( 'ľahká jazda sa nehodnotí', array( 'nie' => 'jazda musí byť v náročnej obtiažnosti' ), jazda( 20, 90, array(), array( 'ob' => 'lahka' ) ) ); }
over( 'prejdené Stoj je neúspech aj pri 80 bodoch', array( false, array( 'prejdené návestidlo Stoj' ) ), array( ( $r = jazda( 20, 80, array( 'navestidla' => 20 ) ) )['ok'], $r['zle'] ) );
over( 'po neúspechu treba jazdu začať znova', null, jazda( 20, 95 ) );
v( array( 'akcia' => 'jazda' ) ); misia( 'osobak', 20, 0, 'havaria', mytn_vycvik_teraz() + 5 );
$r = v( array( 'akcia' => 'stav' ) );
over( 'zavinená nehoda je neúspech', array( 0, 2, array( 'zavinená nehoda' ) ), array( $r['jazda']['od'], $r['n'], $r['jazda']['zapis']['zle'] ) );

// zámok misií
$wpdb->query( 'DELETE FROM wp_mytn_misie' );
over( 'zámok je predvolene vypnutý', array( false, null ), array( mytn_vycvik_zamok( 1 ), mytn_vycvik_chyba( 1, 'rychlik' ) ) );
$OPT['mytn_vycvik_nast'] = array( 'zap' => 1, 'stari' => 1, 'od' => $teraz );
over( 'zapnutý zámok: nový hráč len osobné vlaky a servis', array( true, true, true, false ), array( mytn_vycvik_zamok( 1 ), is_wp_error( mytn_preukaz_chyba( 1, 'rychlik' ) ), is_wp_error( mytn_preukaz_chyba( 1, 'posun' ) ), is_wp_error( mytn_preukaz_chyba( 1, 'osobak' ) ) ) );
misia( 'osobak', 20, 50 );
over( 'kto už jazdil, zámok nemá', false, mytn_vycvik_zamok( 1 ) );
$OPT['mytn_vycvik_nast']['stari'] = 0;
over( 'bez výnimky platí pre všetkých', true, mytn_vycvik_zamok( 1 ) );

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
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
