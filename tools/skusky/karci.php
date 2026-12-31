<?php
/** Karčiho misie na kóde servera: podiel v stanici, poradie, úlohy Domina, delenie odmeny a elektráreň obom len raz. php tools/skusky/karci.php, pár sekúnd. */
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'spravy' => 'id INTEGER PRIMARY KEY, od INT, komu INT, typ TEXT, text TEXT, ciel INT, cas INT', 'hraci' => 'user_id INTEGER PRIMARY KEY, data TEXT, cas INT, rezim TEXT' ) as $t => $s ) { $wpdb->query( "CREATE TABLE IF NOT EXISTS wp_mytn_$t ($s)" ); }
$z = array_key_first( array_filter( $st, fn( $s ) => 'Ružomberok' === $s[0] ) );
$c = array_key_first( array_filter( $st, fn( $s ) => 'Vrútky' === $s[0] ) );
$H = array();
$U = array( 'xkskus1', 'xkskus2', 'xkskus3' ); $B = array_fill_keys( $U, array( 'n' => 'u', 'zap' => 1, 'kde' => 'stanica', 't' => 'x', 'konce' => array( 'ok' ), 'stoj' => 20 ) );
foreach ( MYTN_KARCI as $i => $k ) { $H[ $k ] = array( 'kroky' => 1, 'bocne' => $U, 'nazov' => $k, 'druh' => 'osobak', 'zap' => 1, 'zac' => 'Ružomberok', 'ciel' => 'Vrútky', 't' => 'x', 'eur' => 3000, 'xp' => 100, 'opak' => 'vzdy' ); }
update_option( 'mytn_misie_moje', mytn_misie_clean( array( 'hlavne' => $H, 'bocne' => $B ) ) );
$ms = fn() => (int) round( microtime( true ) * 1000 );
$prijmi = fn( $k ) => rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'plan' => $ms() + 9e6, 'vlastna' => $k, 'vl' => $k ) );
$chyba = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';
$ponuka = fn() => array_column( mytn_misie_cfg()['hlavne'], 'id' );
over( 'bez podielu sa neponúkajú', array(), $ponuka() );
over( 'bez podielu sa nedajú prijať', 'Karčiho misie sa odomknú kúpou podielu v stanici Čierny Balog.', $chyba( $prijmi( 'hkarci1' ) ) );
$wpdb->query( "INSERT INTO wp_mytn_pod_vstupy (st, user_id, cas, hral) VALUES ('Čierny Balog', 1, 1, 0)" );
over( 's podielom je v ponuke prvá', array( 'hkarci1' ), $ponuka() );
over( 'druhá až po prvej', 'Najprv splň predchádzajúcu Karčiho misiu.', $chyba( $prijmi( 'hkarci2' ) ) );
$n = $ms(); $d = array( 'vodic' => 1, 'rola' => 'domino', 'od' => $n, 'cis' => 5, 'st' => array(), 'voz' => 0 );
mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
over( 'Domino bez misie nemá čo robiť', 'Karči teraz nemá žiadnu misiu.', $chyba( mytn_karci_rest( 2, array( 'i' => 0 ), $n ) ) );
foreach ( MYTN_KARCI as $j => $k ) {
	$wpdb->query( 'DELETE FROM wp_mytn_hraci' ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0 ) ) ) );
	$p = $prijmi( $k ); over( "$k prijatá", '', $chyba( $p ) );
	if ( is_wp_error( $p ) ) { break; }
	if ( ! $j ) {
		over( 'Karči nerobí úlohu za Domina', 'Túto úlohu robí Domino.', $chyba( mytn_karci_rest( 1, array( 'i' => 0 ), $ms() ) ) );
	}
	if ( ! $j ) {
		$kur = fn( $u, $t ) => ( function ( $r ) use ( $chyba ) { return is_wp_error( $r ) ? $chyba( $r ) : $r['spol']['kur']; } )( mytn_kuric_rest( $u, $t ) ); $t = $ms();
		over( 'druhý hráč pumpuje, častejšie ako raz za 4 s sa neráta, vodič pumpovať nemôže', array( 1, 1, 2, 'Naftu pumpuje Domino.', 2 ), array( $kur( 2, $t ), $kur( 2, $t + 1000 ), $kur( 2, $t + 5000 ), $kur( 1, $t + 9000 ), mytn_spol_stav( 1, $t )['kur'] ) );
		over( 'prečerpanie nezmení úlohy', 0, mytn_spol_stav( 1, $t )['kar'] ); over( 'cez REST', true, ! is_wp_error( ( function () { $GLOBALS['UID'] = 2; $r = rest( array( 'akcia' => 'kurpriloz' ) ); $GLOBALS['UID'] = 1; return $r; } )() ) );
		over( 'misia je označená ako mimoriadny vlak', 1, mytn_misie_cfg()['hlavne'][0]['mim'] ?? 0 );
	}
	if ( ! $j ) { over( 'pred zastavením Domino čaká', 'Počkaj, kým Karči zastaví.', $chyba( mytn_karci_rest( 2, array( 'i' => 0 ), $ms() ) ) ); }
	foreach ( range( 0, 2 ) as $i ) { mytn_karci_rest( 1, array( 'akcia' => 'karstoj', 'i' => $i ), $ms() ); if ( ! $j && ! $i ) { over( 'Domino vie, čo má robiť', array( 'kar' => 0, 'karc' => 1, 'kark' => array( 'xkskus1' ) ), array_intersect_key( mytn_spol_stav( 2, $ms() ), array( 'kar' => 1, 'karc' => 1, 'kark' => 1 ) ) ); over( 'druhú úlohu ešte nie', 'Počkaj, kým Karči zastaví.', $chyba( mytn_karci_rest( 2, array( 'i' => 1 ), $ms() ) ) ); } $r = mytn_karci_rest( 2, array( 'i' => $i ), $ms() ); }
	over( "$k úlohy Domina", 7, is_wp_error( $r ) ? $chyba( $r ) : $r['spol']['kar'] );
	$wpdb->query( "UPDATE wp_mytn_misie SET start = " . min( MYTN_TRASA_OD - 1000, $ms() - 7200000 ) . " WHERE stav = 'ide'" );
	$r = rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'ludia' => 90, 'hod' => array() ) );
	over( "$k dokončená", array( '', $j + 1, 3 === $j ? 1 : 0, 100 ), is_wp_error( $r ) ? $chyba( $r ) : array( '', $r['karci']['n'], $r['karci']['dar'], $r['spol']['podiel'] ) );
	over( "$k bez príplatku za cestujúcich", array( 0, 0 ), is_wp_error( $r ) ? $chyba( $r ) : array( $r['ludia'] ?? 0, $r['bonus'] ?? 0 ) );
	if ( $j < 3 ) { over( "po $k je hneď v ponuke ďalšia", true, in_array( MYTN_KARCI[ $j + 1 ], array_column( $r['hlavne'] ?? array(), 'id' ), true ) ); }
	over( "$k úlohy sa vynulovali", 0, mytn_spol_stav( 1, $ms() )['kar'] );
}
over( 'elektráreň dostal Karči aj Domino', array( 1, 2 ), array_map( 'intval', $wpdb->get_col( "SELECT user_id FROM {$wpdb->prefix}mytn_garaz WHERE typ = 'elektraren' ORDER BY user_id" ) ) );
over( 'pri opakovaní už nie', 0, mytn_karci_hotova( 1, 'hkarci4', $ms() )['dar'] );
over( 'stanica dostane prvú misiu nového hráča', 1, (int) $wpdb->get_var( 'SELECT hral > 0 FROM wp_mytn_pod_vstupy WHERE user_id = 1' ) );
over( 'iná misia sa neráta', null, mytn_karci_hotova( 1, 'hlavina', $ms() ) );
// lazníčky: dve časti, druhá po prvej, vo dvojici celá odmena obom; do štyroch misií sa nerátajú
$o = mytn_misie_moje(); $q = $o['hlavne']['hkarci1'];
foreach ( MYTN_LAZNICKY as $k ) { $o['hlavne'][ $k ] = array( 'nazov' => $k ) + $q; } update_option( 'mytn_misie_moje', $o );
over( 'večer až po ráne', array( true, false ), array( in_array( 'hkarci5', $ponuka(), true ), in_array( 'hkarci6', $ponuka(), true ) ) );
over( 'elektráreň je aj s lazníčkami mimoriadny vlak', 1, array_column( mytn_misie_cfg()['hlavne'], null, 'id' )['hkarci5']['mim'] ?? 0 );
$p = $prijmi( 'hkarci5' ); over( 'ráno prijaté', '', $chyba( $p ) );
foreach ( range( 0, 2 ) as $i ) { mytn_karci_rest( 1, array( 'akcia' => 'karstoj', 'i' => $i ), $ms() ); $r = mytn_karci_rest( 2, array( 'i' => $i ), $ms() ); }
$wpdb->query( "UPDATE wp_mytn_misie SET start = " . min( MYTN_TRASA_OD - 1000, $ms() - 7200000 ) . " WHERE stav = 'ide'" );
$r = rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'ludia' => 90, 'hod' => array() ) );
over( 'ráno dokončené, celá odmena obom, otvorí sa večer', array( 1, 100, true, 0, true ), is_wp_error( $r ) ? $chyba( $r ) : array( $r['karci']['laz'], $r['spol']['podiel'], $r['spol']['jeho'] >= $q['eur'] * 0.4 && $r['spol']['jeho'] <= $r['peniaze'], $r['spol']['eur'], in_array( 'hkarci6', $ponuka(), true ) ) );
over( 'štyri misie ostali štyri', array( 4, array( 'hkarci5' ) ), array( count( mytn_karci_stav( 1 )['s'] ), mytn_karci_stav( 2 )['laz'] ) );
// nestihnutá úloha: vodič ju po odchode uzavrie bez zásluhy, pri ďalšej zastávke dostane pomocník novú; to isté, keď sa správa o odchode stratí
foreach ( array( true, false ) as $sprava ) {
	$wpdb->query( "DELETE FROM wp_mytn_misie WHERE stav = 'ide'" ); $v = mytn_spol_meta( 1 ); foreach ( array( 'kar', 'karc', 'kark', 'karx', 'karn' ) as $x ) { unset( $v[ $x ] ); } mytn_spol_uloz( 1, $v ); $p = $prijmi( 'hkarci5' );
	mytn_karci_rest( 1, array( 'akcia' => 'karstoj', 'i' => 0 ), $ms() ); if ( $sprava ) { mytn_karci_rest( 1, array( 'akcia' => 'karstoj', 'i' => 0, 'bez' => 1 ), $ms() ); mytn_karci_rest( 1, array( 'akcia' => 'karstoj', 'i' => 0, 'bez' => 1 ), $ms() ); }
	mytn_karci_rest( 1, array( 'akcia' => 'karstoj', 'i' => 1 ), $ms() ); $r = mytn_karci_rest( 2, array( 'i' => 1 ), $ms() ); $v = mytn_spol_meta( 1 );
	over( 'nestihnutá úloha neostane, zásluha je len za druhú' . ( $sprava ? '' : ' (bez správy o odchode)' ), array( 3, 1, 0.33 ), is_wp_error( $r ) ? $chyba( $r ) : array( $v['kar'], $v['karx'], round( mytn_karci_podiel( $v ), 2 ) ) );
}
// nové trasy v uložených misiách, čo zmenil správca, ostane
$T = json_decode( file_get_contents( __DIR__ . '/../../data/misie-karci.json' ), true )['hlavne']; $T['hkarci1']['var'][0]['n'] = 'Mokré polená'; /* meno spred nafty, podľa neho sa trasa hľadá */ foreach ( MYTN_KARCI_TRASY as $k => $x ) { if ( $x[1] ) { list( $T[ $k ]['zac'], $T[ $k ]['ciel'] ) = $x[1]; } foreach ( $T[ $k ]['var'] as $i => $v ) { list( $T[ $k ]['var'][ $i ]['zac'], $T[ $k ]['var'][ $i ]['ciel'] ) = $x[2][ $v['n'] ] ?? array( '', '' ); } } /* trasy z 30. 12., kratšie z nich robí data/kratke-misie.json */ $S = $T; list( $S['hkarci3']['zac'], $S['hkarci3']['ciel'] ) = MYTN_KARCI_TRASY['hkarci3'][0];
foreach ( $S as $k => $m ) { foreach ( $m['var'] as $i => $v ) { $S[ $k ]['var'][ $i ]['zac'] = $S[ $k ]['var'][ $i ]['ciel'] = ''; } }
$S['hkarci2']['zac'] = $T['hkarci2']['zac']; $S['hkarci2']['ciel'] = $T['hkarci2']['ciel']; over( 'staré uložené misie dostanú tie isté trasy ako nové', true, mytn_karci_trasy( $S ) === $T ); $S['hkarci2']['zac'] = 'Svätý Ján'; over( 'upravenú trasu nemení', 'Svätý Ján', mytn_karci_trasy( $S )['hkarci2']['zac'] );
// kratšie trasy (data/kratke-misie.json): uložená misia dostane novú trasu, vlastná úprava správcu ostane, nová hra sa nemení
if ( function_exists( 'mytn_misie_skrat' ) ) {
	$K = json_decode( file_get_contents( __DIR__ . '/../../data/kratke-misie.json' ), true ); $P = array( 'hlavne' => array(), 'bocne' => array() ); foreach ( glob( __DIR__ . '/../../data/misie-*.json' ) as $f ) { $d = json_decode( file_get_contents( $f ), true ); $P['hlavne'] += $d['hlavne'] ?? array(); $P['bocne'] += $d['bocne'] ?? array(); }
	over( 'každá skrátená misia je v údajoch', array(), array_values( array_diff( array_merge( array_keys( $K['polia'] ), array_keys( $K['var'] ) ), array_keys( $P['hlavne'] + $P['bocne'] ) ) ) );
	$S = $P; foreach ( array( 'hlavne', 'bocne' ) as $g ) { foreach ( $K['polia'] as $id => $q ) { if ( isset( $S[ $g ][ $id ] ) ) { foreach ( $q as $k => $x ) { $S[ $g ][ $id ][ $k ] = $x[0]; } } } } foreach ( $K['var'] as $id => $q ) { foreach ( $q as $n => $x ) { foreach ( $S['hlavne'][ $id ]['var'] as $i => $v ) { if ( $v['n'] === ( $x['n'][1] ?? $n ) ) { foreach ( $x as $k => $y ) { $S['hlavne'][ $id ]['var'][ $i ][ $k ] = $y[0]; } } } } }
	over( 'uložené misie dostanú kratšie trasy', array( true, true, 'Korytnica kúpele' ), array( mytn_misie_skrat( $S, $K ) === $P, mytn_misie_skrat( $P, $K ) === $P, $S['hlavne']['hkor2']['zac'] ) ); $S['hlavne']['hkor2']['zac'] = 'Podsuchá'; over( 'trasu upravenú správcom neskráti', 'Podsuchá', mytn_misie_skrat( $S, $K )['hlavne']['hkor2']['zac'] );
}
// elektráreň na naftu: zo starých textov (data/karci-nafta.json naopak) vzniknú tie, ktoré sú v súboroch misií, a úprava správcu ostane
$N = json_decode( file_get_contents( __DIR__ . '/../../data/karci-nafta.json' ), true ); $T = array( 'hlavne' => array(), 'bocne' => array() );
foreach ( array( 'karci', 'laznicky', 'elektrina', 'zachrana' ) as $f ) { $q = json_decode( file_get_contents( __DIR__ . "/../../data/misie-$f.json" ), true ); $T['hlavne'] += $q['hlavne']; $T['bocne'] += $q['bocne']; }
$B = json_decode( file_get_contents( __DIR__ . '/../../data/karci-benzin.json' ), true ); $naopak = fn( $N ) => array( 'texty' => array_map( fn( $L ) => array_map( 'array_reverse', $L ), $N['texty'] ), 'polia' => array_map( fn( $L ) => array_map( 'array_reverse', $L ), $N['polia'] ) ); $benzin = $T; $T = mytn_karci_nafta( $T, $naopak( $B ) );
over( 'v misiách je benzín, pred úpravou bola nafta', array( false, true ), array( (bool) preg_match( '/naft/iu', json_encode( $benzin, JSON_UNESCAPED_UNICODE ) ), (bool) preg_match( '/naft/iu', json_encode( $T, JSON_UNESCAPED_UNICODE ) ) ) ); over( 'misie na benzín sú rovnaké ako nové', true, mytn_karci_nafta( $T, $B ) === $benzin );
$otoc = array( 'texty' => array_map( fn( $L ) => array_map( 'array_reverse', $L ), $N['texty'] ), 'polia' => array_map( fn( $L ) => array_map( 'array_reverse', $L ), $N['polia'] ) ); $S = mytn_karci_nafta( $T, $otoc );
over( 'pred úpravou bol kotol, po nej nie je', array( true, false ), array( (bool) strpos( json_encode( $S, JSON_UNESCAPED_UNICODE ), 'kotol' ), (bool) preg_match( '/kotol|kotl|polen|prikúr/u', json_encode( $T, JSON_UNESCAPED_UNICODE ) ) ) );
over( 'misie na naftu sú rovnaké ako nové', true, mytn_karci_nafta( $S, $N ) === $T ); $S['bocne']['xkar11']['t'] = 'Vlastný text'; over( 'vlastný text ostane', 'Vlastný text', mytn_karci_nafta( $S, $N )['bocne']['xkar11']['t'] );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
