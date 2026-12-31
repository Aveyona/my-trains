<?php
// História nákupov v Mojom biznise: doplnenie z pohybov, obchodov a zásahov správcu, staré nákupy, hľadanie, filtre, čo von nejde. php tools/skusky/nakupy.php
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vlastnictvo.php';
if ( ! function_exists( 'remove_accents' ) ) { function remove_accents( $t ) { return strtr( $t, array( 'á' => 'a', 'ä' => 'a', 'č' => 'c', 'ď' => 'd', 'é' => 'e', 'í' => 'i', 'ľ' => 'l', 'ĺ' => 'l', 'ň' => 'n', 'ó' => 'o', 'ô' => 'o', 'ŕ' => 'r', 'š' => 's', 'ť' => 't', 'ú' => 'u', 'ý' => 'y', 'ž' => 'z' ) ); } }
mytn_vlast_install(); $wpdb->query( 'CREATE UNIQUE INDEX nak_raz ON wp_mytn_nakupy (raz)' ); // skúšobná databáza kľúče z dbDelta vynecháva
$OPT['mytn_testeri'] = array( 9 ); $MENA = array( 1 => 'Janko', 2 => 'jozo@example.com', 3 => 'Žofia', 9 => 'Tester 1' );
$now = time(); $od = $now - 20 * 86400; update_option( 'mytn_pohyby_od', $od * 1000 ); $i = 0;
$poh = function ( $u, $druh, $suma, $popis, $dni = 5 ) use ( $wpdb, $now, &$i ) { $wpdb->insert( 'wp_mytn_pohyby', array( 'user_id' => $u, 'cas' => ( $now - $dni * 86400 + ++$i ) * 1000, 'druh' => $druh, 'suma' => $suma, 'popis' => $popis, 'raz' => null ) ); };
$C = mytn_cennik(); $rus = '754'; $voz = array_key_first( $C['v'] );
// staré veci spred zapisovania pohybov
$wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 1, 'rusen' => 1, 'typ' => $rus, 'cena' => 90000, 'cas' => 0, 'data' => '{}' ) );
$wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 1, 'rusen' => 1, 'typ' => $rus, 'cena' => 0, 'cas' => $od - 50, 'data' => '{}' ) ); // darovaný rušeň nie je nákup
foreach ( array( 1, 2, 3 ) as $c ) { $wpdb->insert( mytn_pod_tab(), array( 'st' => 'Žilina', 'c' => $c, 'user_id' => 1, 'plat' => 10000, 'cas' => $od - 86400, 'zar' => 0 ) ); }
$wpdb->insert( mytn_prm_tab(), array( 'podnik' => 'ladce', 'user_id' => 1, 'plat' => 250000, 'cas' => $now - 5 * 86400, 'zar' => 0, 'vlaky' => 0, 'od' => 0 ) ); // je aj v pohyboch, druhýkrát sa nezapíše
$ladce = mytn_prm_miesta()['ladce']['n'];
// pohyby, ako ich píše hra
$poh( 1, 'priemysel', -250000, 'Kúpa podniku: ' . $ladce ); $poh( 1, 'vozidlo', -4000, 'Vozeň ' . strtoupper( $voz ) . ', 4 ks' ); $poh( 1, 'predaj', 60000, 'Rušeň 754' );
$poh( 2, 'depo', -1200000, 'Pozemok ' . mytn_poz_miesta()['LM5']['n'] ); $poh( 2, 'depo', -25000, 'Stavba v depe' ); $poh( 2, 'depo', -25000, 'Stavba v depe' ); $poh( 2, 'depo', 25000, 'Vrátená platba za stavbu' );
$poh( 3, 'stanica', -52000, 'Podiel 10 %: Vrútky' ); $poh( 3, 'stanica', 20000, 'Predaj podielu 4 %: Vrútky' ); $poh( 3, 'stanica', -20000, 'Podiel s misiami: Čierny Balog' ); $poh( 3, 'farma', -30000, 'Kúpa farmy ' . MYTN_FARMY[ array_key_first( MYTN_FARMY ) ]['n'] );
$poh( 3, 'rdepo', -420000, 'Kúpa: ' . mytn_rdepa()['nitra']['n'] ); $poh( 3, 'kupalisko', -400000, 'Kúpa: ' . MYTN_KUPALISKA['kubin']['n'] ); $poh( 3, 'letisko', -800000, 'Kúpa: ' . MYTN_LETISKA['poprad']['n'] ); $poh( 3, 'stadion', -900000, 'Kúpa: ' . MYTN_STADIONY[ array_key_first( MYTN_STADIONY ) ]['n'] ); $poh( 3, 'cbanka', -5000000, 'Podiel 25 %: ' . MYTN_CB_MIESTO['n'] ); $poh( 3, 'sypka', -50000, 'Kúpa sila: Leopoldov' ); $poh( 3, 'bana', 90000, 'Predaj bane: ' . MYTN_BANE['kremnica']['n'] );
$poh( 3, 'kupele', -500000, 'Kúpa: ' . MYTN_KUP_MIEST['korytnica']['n'] ); $poh( 9, 'sypka', -50000, 'Kúpa sila: Leopoldov' );
$ine = array( array( 'depo', 9600, 'Denný príjem z depa' ), array( 'jazda', 900, 'Osobný vlak' ), array( 'vozidlo', -500, 'Náboje do pancierového vlaku, 5 ks' ), array( 'sypka', 40000, 'Náhrada za silo od správcu: Leopoldov' ), array( 'byt', -1, 'Kúpa bytu v Ružomberku' ), array( 'obchod', -7, 'Kúpa od hráča Janko: X' ), array( 'bana', 900, 'Odvezené zlato: Kremnica' ), array( 'vozidlo', 0, 'Cvičný rušeň 754 za výcvik' ) );
foreach ( $ine as $q ) { $poh( 3, ...$q ); }
$wpdb->insert( mytn_obch_tab(), array( 'typ' => 'predaj', 'druh' => 'vozidlo', 'vec' => '77', 'ks' => 1, 'popis' => 'Bardotka', 'kto' => 1, 'cena' => 70000, 'stav' => 'hotova', 'cas' => $now - 90000, 'koniec' => $now - 80000, 'plati' => 3, 'dostane' => 1 ) );
$wpdb->insert( mytn_obch_tab(), array( 'typ' => 'eur', 'druh' => 'eur', 'vec' => '', 'ks' => 1, 'popis' => '', 'kto' => 1, 'cena' => 5, 'stav' => 'hotova', 'cas' => $now, 'koniec' => $now, 'plati' => 3, 'dostane' => 1 ) );
$vl = fn( $z ) => mytn_vlast_zapis( $z + array( 'kto' => 1, 'dovod' => 'tajný dôvod' ) );
$vl( array( 'typ' => 'podiel', 'kde' => 'Žilina', 'od' => 1, 'komu' => 3, 'co' => 'prevod', 'popis' => '2 % stanice', 'eur' => 0 ) );
$vl( array( 'typ' => 'priemysel', 'kde' => 'Ladce', 'od' => 1, 'komu' => 0, 'co' => 'odober', 'popis' => 'Podnik ' . $ladce, 'eur' => 250000 ) );
$vl( array( 'typ' => 'priemysel', 'kde' => 'Ladce', 'od' => 1, 'komu' => 0, 'co' => 'vratit', 'popis' => 'Podnik ' . $ladce, 'eur' => 250000 ) );
$vl( array( 'typ' => 'cbanka', 'kde' => 'Centrálna banka', 'od' => 3, 'komu' => 0, 'co' => 'odober', 'popis' => '25 % centrálnej banky', 'eur' => 0 ) );
$vl( array( 'typ' => 'depo', 'vec' => 1, 'kde' => 'Trnava 1', 'od' => 1, 'komu' => 0, 'co' => 'skry', 'popis' => '', 'eur' => 0 ) );

$S = function ( $f = array() ) { $r = mytn_nakupy( $f + array( 'na' => 500 ) ); return array_map( fn( $q ) => array( $q->co, $q->druh, $q->vec, $q->nazov, (int) $q->ks, (int) $q->eur, (int) $q->uid, (int) $q->od ), $r['r'] ); };
$A = $S( array( 'spravca' => 1 ) ); $je = fn( ...$q ) => in_array( $q, $A, true );
over( 'počet zápisov, nič navyše', 25, count( $A ) );
over( 'druhé čítanie nič nepridá', $A, $S( array( 'spravca' => 1 ) ) );
update_option( 'mytn_nakupy_po', array( 'z' => 1 ) ); over( 'ani keď sa všetko prečíta znova od začiatku', $A, $S( array( 'spravca' => 1 ) ) );
over( 'podnik, vozne, predaj rušňa', array( true, true, true ), array( $je( 'kup', 'priemysel', 'ladce', $ladce, 1, 250000, 1, 0 ), $je( 'kup', 'vozidlo', (string) $voz, $C['v'][ $voz ]['n'], 4, 4000, 1, 0 ), $je( 'predaj', 'vozidlo', $rus, $C['r'][ $rus ]['n'], 1, 60000, 1, 0 ) ) );
over( 'pozemok a stavba, vrátená platba zrušila jednu', array( true, 1 ), array( $je( 'kup', 'depo', 'LM5', 'Pozemok ' . mytn_poz_miesta()['LM5']['n'], 1, 1200000, 2, 0 ), count( array_filter( $A, fn( $q ) => 'Stavba v depe' === $q[3] ) ) ) );
over( 'podiely: percentá, predaj, misie', array( true, true, true ), array( $je( 'kup', 'stanica', 'Vrútky', 'Vrútky', 10, 52000, 3, 0 ), $je( 'predaj', 'stanica', 'Vrútky', 'Vrútky', 4, 20000, 3, 0 ), $je( 'kup', 'stanica', 'Čierny Balog', 'Čierny Balog', 1, 20000, 3, 0 ) ) );
over( 'ostatné druhy majú kľúč', array(), array_values( array_filter( $A, fn( $q ) => '' === $q[2] && ! in_array( $q[3], array( 'Stavba v depe', 'Bardotka' ), true ) ) ) );
over( 'druhy majetku', array( 'bana', 'cbanka', 'depo', 'farma', 'kupalisko', 'kupele', 'letisko', 'priemysel', 'rdepo', 'stadion', 'stanica', 'sypka', 'vozidlo' ), ( function ( $L ) { $L = array_values( array_unique( $L ) ); sort( $L ); return $L; } )( array_column( $A, 1 ) ) );
over( 'obchod medzi hráčmi raz', array( true, 1 ), array( $je( 'obchod', 'vozidlo', '', 'Bardotka', 1, 70000, 3, 1 ), count( array_filter( $A, fn( $q ) => 'obchod' === $q[0] ) ) ) );
over( 'zásahy správcu', array( true, true, true, true ), array( $je( 'prevod', 'stanica', 'Žilina', 'Žilina', 2, 0, 3, 1 ), $je( 'odober', 'priemysel', 'ladce', $ladce, 1, 250000, 1, 0 ), $je( 'vratit', 'priemysel', 'ladce', $ladce, 1, 250000, 1, 0 ), $je( 'odober', 'cbanka', 'cbanka', MYTN_CB_MIESTO['n'], 25, 0, 3, 0 ) ) );
$r = mytn_nakupy( array( 'na' => 500 ) )['r']; $z = end( $r );
over( 'starý nákup bez dátumu je posledný a dátum nemá', array( 'vozidlo', 0, 90000 ), array( $z->druh, (int) $z->cas, (int) $z->eur ) );
over( 'starý podiel má dátum kúpy', array( 3, $od - 86400, 30000 ), ( fn( $q ) => array( (int) $q->ks, (int) $q->cas, (int) $q->eur ) )( $r[ count( $r ) - 2 ] ) );
over( 'hráč nevidí skúšobné účty', array( 0, 1 ), array( count( array_filter( $S(), fn( $q ) => 9 === $q[6] ) ), count( array_filter( $A, fn( $q ) => 9 === $q[6] ) ) ) );
update_option( 'mytn_korytnica_zap', 0 ); over( 'vypnuté kúpele hráč nevidí, správca áno', array( 0, 1 ), array( count( $S( array( 'druh' => 'kupele' ) ) ), count( $S( array( 'druh' => 'kupele', 'spravca' => 1 ) ) ) ) );
over( 'filter hráča: kúpil aj predal', array( 'obchod', 'prevod' ), ( function ( $L ) { $L = array_values( array_unique( array_column( array_filter( $L, fn( $q ) => 1 === $q[7] ), 0 ) ) ); sort( $L ); return $L; } )( $S( array( 'hrac' => 1 ) ) ) );
over( 'hľadanie v názve a v mene bez diakritiky', array( 3, count( $S( array( 'hrac' => 3 ) ) ) ), array( count( $S( array( 'q' => 'Vrútky' ) ) ) + count( $S( array( 'q' => 'Bardot' ) ) ), count( $S( array( 'q' => 'zofia' ) ) ) ) );
over( 'neznámy hráč nemá nič', 0, count( $S( array( 'hrac' => array() ) ) ) );
over( 'znaky % a \' nič nepokazia', array( 0, 0 ), array( count( $S( array( 'q' => '%' ) ) ), count( $S( array( 'q' => "' OR 1=1 --", 'druh' => "x' OR '1'='1" ) ) ) ) );
over( 'strany', array( 5, 5, true ), array( count( mytn_nakupy( array( 'na' => 5 ) )['r'] ), count( mytn_nakupy( array( 'na' => 5, 'str' => 2 ) )['r'] ), mytn_nakupy( array( 'na' => 5 ) )['r'][4]->id !== mytn_nakupy( array( 'na' => 5, 'str' => 2 ) )['r'][0]->id ) );
$poh( 1, 'sypka', -50000, 'Kúpa sila: Žilina', 0 ); $poh( 1, 'depo', -500, 'Stavba v depe', 0 ); over( 'nový nákup sa objaví hneď a prvý', array( 'Stavba v depe', 'Silo Žilina' ), array_column( array_slice( $S(), 0, 2 ), 3 ) );
$R = function ( $b ) { return mytn_nakupy_rest( new WP_REST_Request( $b ) ); };
$h = $R( array( 'hrac' => 'Janko' ) ); $j = wp_json_encode( $h, JSON_UNESCAPED_UNICODE ) . wp_json_encode( $R( array( 'co' => 'maj' ) ), JSON_UNESCAPED_UNICODE );
over( 'von nejde e-mail, číslo hráča ani dôvod správcu', array( false, false, false, true ), array( str_contains( $j, '@' ), str_contains( $j, 'uid' ), str_contains( $j, 'dôvod' ), $h['n'] > 0 ) );
$M = array_column( mytn_nakupy_majetok(), null, 'n' ); over( 'kto čo vlastní', array( array( 1, 3, 30000, $od - 86400 ), 2 ), array( $M['Žilina']['v'][0], $M[ $C['r'][ $rus ]['n'] ]['v'][0][1] ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
