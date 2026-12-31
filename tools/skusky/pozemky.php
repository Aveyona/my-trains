<?php
// Vlastné depá hráčov na serveri: kúpa, stavanie, zľava na opravy, viac pozemkov, billboard, točňa a predaj. php tools/skusky/pozemky.php
require __DIR__ . '/server-zaklad.php'; if ( ! function_exists( 'mytn_znacky' ) ) { function mytn_znacky() { return array(); } function mytn_znacky_len_moje( $u, $d ) { return $d; } }
$wpdb->query( 'CREATE UNIQUE INDEX u1 ON wp_mytn_pozemky (poz)' );
if ( ! function_exists( 'user_can' ) ) { function user_can() { return false; } }
$CN = array( 'ceny' => array_fill_keys( array( 'Trnava', 'Ružomberok', 'Liptovský Mikuláš' ), 40000 ), 'pct' => 100 ); update_option( 'mytn_pozemky_nast', $CN ); // staré čísla, aby sa peniaze v skúške ľahko rátali
$P = function ( $b ) { $r = mytn_poz_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
foreach ( array( 1, 2 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); }
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000 WHERE user_id = 1' );
$wpdb->query( 'DROP TABLE wp_mytn_pozemky' );
$r = $P( array( 'akcia' => 'kup', 'poz' => 'TT5', 'nazov' => 'Bez tabuľky', 'cena' => 40000 ) );
over( 'chýbajúca tabuľka sa pri kúpe doplní', array( 'TT5', 60000 ), is_string( $r ) ? $r : array( $r['ja']['poz'], $ma() ) );
$wpdb->query( 'DELETE FROM wp_mytn_pozemky' );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000 WHERE user_id = 1' );
over( 'iná cena', 'Pozemok stojí 40 000 €. Potvrď kúpu znova.', $P( array( 'akcia' => 'kup', 'poz' => 'TT5', 'nazov' => 'Moje', 'cena' => 1 ) ) );
over( 'neznámy pozemok', 'Tento pozemok nie je v ponuke.', $P( array( 'akcia' => 'kup', 'poz' => 'X', 'nazov' => 'Moje', 'cena' => 40000 ) ) );
$wpdb->insert( 'wp_mytn_pozemky', array( 'poz' => 'RK1', 'user_id' => 2, 'nazov' => 'Cudzie', 'data' => '[]', 'plat' => 40000, 'rev' => 1, 'skry' => 0, 'prijem' => '', 'cas' => 0 ) );
over( 'obsadený', true, is_string( $P( array( 'akcia' => 'kup', 'poz' => 'RK1', 'nazov' => 'Moje', 'cena' => 40000 ) ) ) );
over( 'nič sa nestrhlo', 100000, $ma() );
$r = $P( array( 'akcia' => 'kup', 'poz' => 'TT5', 'nazov' => 'Moje <b>depo</b>', 'cena' => 40000 ) );
over( 'kúpa', array( 'TT5', 'Moje depo', 60000 ), is_string( $r ) ? $r : array( $r['ja']['poz'], $r['ja']['nazov'], $ma() ) );
$q = $P( array( 'akcia' => 'kup', 'poz' => 'LM5', 'nazov' => 'Druhý', 'cena' => 40000 ) );
over( 'druhý pozemok: vybraný je nový, v zozname sú oba', array( 'LM5', array( 'TT5', 'LM5' ), 20000 ), is_string( $q ) ? $q : array( $q['ja']['poz'], array_column( $q['moje'], 'poz' ), $ma() ) );
$q = $P( array( 'akcia' => 'predaj', 'moj' => 'LM5', 'cena' => 28000 ) ); over( 'predá sa len vybraný', array( 'TT5', 48000 ), is_string( $q ) ? $q : array( $q['ja']['poz'], $ma() ) );
over( 'cudzí pozemok', 'Tento pozemok nie je tvoj.', $P( array( 'akcia' => 'premenuj', 'moj' => 'RK1', 'nazov' => 'X' ) ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 60000 WHERE user_id = 1' );
$wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 1, 'typ' => '350', 'rusen' => 1, 'cena' => 100000, 'data' => '{}', 'op' => '10000' ) );
$kod = mytn_garaz_stav( 1 )['vozidla'][0]['kod'];
$pred = mytn_garaz_stav( 1 )['vozidla'][0]['oprava'];
$hala = array( 't' => 'hala', 'x' => -30, 'z' => 0, 'r' => 0 );
over( 'mimo pozemku', 'Hala pre rušeň je mimo pozemku.', $P( array( 'akcia' => 'uloz', 'rev' => 1, 'cena' => 25000, 'o' => array( array( 'x' => -40 ) + $hala ) ) ) );
over( 'cez seba', 'Kancelária a Hala pre rušeň stoja cez seba.', $P( array( 'akcia' => 'uloz', 'rev' => 1, 'cena' => 33000, 'o' => array( $hala, array( 't' => 'kanc', 'x' => -30, 'z' => 5, 'r' => 45 ) ) ) ) );
over( 'málo peňazí', true, str_contains( (string) json_encode( $P( array( 'akcia' => 'uloz', 'rev' => 1, 'cena' => 1, 'o' => array( $hala ) ) ) ), 'Cena' ) );
$O = array( $hala, array( 't' => 'kanc', 'x' => 30, 'z' => -10, 'r' => 0 ), array( 't' => 'kolaj', 'x' => 10, 'z' => 10, 'r' => 0, 'v' => array( $kod, 'EASQ9' ) ), array( 't' => 'plocha', 'x' => 10, 'z' => 10, 'r' => 0 ), array( 't' => 'plot', 'x' => 0, 'z' => 0, 'r' => 90 ) );
$r = $P( array( 'akcia' => 'uloz', 'rev' => 1, 'cena' => 44000, 'o' => $O ) );
over( 'stavba', 16000, is_string( $r ) ? $r : $ma() );
over( 'cudzie vozidlo sa nevystaví', array( $kod ), $r['ja']['o'][2]['v'] );
over( 'oprava lacnejšia o 60 %', (int) round( $pred * 0.4 ), $r['garaz']['vozidla'][0]['oprava'] );
over( 'staré okno', true, is_string( $P( array( 'akcia' => 'uloz', 'rev' => 1, 'cena' => 0, 'o' => array() ) ) ) );
$N = $r['ja']['o']; $N[0]['x'] = -31; array_splice( $N, 3, 1 );
$r = $P( array( 'akcia' => 'uloz', 'rev' => 2, 'cena' => -2100, 'o' => $N ) );
over( 'presun zadarmo, plocha zbúraná', 18100, is_string( $r ) ? $r : $ma() );
over( 'z pozemku sa nezarába', array( false, 18100 ), array( function_exists( 'mytn_poz_prijem' ), $ma() ) );
over( 'verejný zoznam', array( 2, 'Moje depo', array( $kod ) ), array( count( mytn_poz_vsetky() ), mytn_poz_vsetky()[1]['n'], mytn_poz_vsetky()[1]['o'][2][4] ) );
$wpdb->query( "DELETE FROM wp_mytn_garaz" );
over( 'predané vozidlo zmizne', array(), mytn_poz_vsetky()[1]['o'][2][4] );
$v = (int) round( ( 40000 + 25000 + 8000 + 6000 + 2000 ) * 0.7 );
$r = $P( array( 'akcia' => 'predaj', 'cena' => $v ) );
over( 'predaj', array( null, 18100 + $v ), is_string( $r ) ? $r : array( $r['ja'], $ma() ) );
$bu = array( mytn_bunker_ma( 1 ), mytn_bunker_ma( 0 ) ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 300000 WHERE user_id = 1' );
$P( array( 'akcia' => 'kup', 'poz' => 'TT5', 'nazov' => 'Depo', 'cena' => 40000 ) ); $BU = array( 't' => 'bunker', 'x' => 0, 'z' => 0, 'r' => 0 );
over( 'dva bunkre nejdú', true, is_string( $P( array( 'akcia' => 'uloz', 'rev' => 1, 'cena' => 300000, 'o' => array( $BU, array( 'x' => 25 ) + $BU ) ) ) ) );
$r = $P( array( 'akcia' => 'uloz', 'rev' => 1, 'cena' => 150000, 'o' => array( $BU ) ) ); over( 'bez pancierového vlaku sa bunker nekúpi', array( true, 260000, array( 'bunker' ) ), array( is_string( $r ) && false !== strpos( $r, 'pancierový vlak' ), $ma(), mytn_poz_zamknute( 1 ) ) );
$wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => 1, 'rusen' => 1, 'typ' => '3202', 'data' => '{}' ) ); over( 's vlakom je odomknutý', array(), mytn_poz_zamknute( 1 ) );
$r = $P( array( 'akcia' => 'uloz', 'rev' => 1, 'cena' => 150000, 'o' => array( $BU ) ) ); over( 'bunker: pred kúpou nie, po kúpe áno, aj cez partnera', array( array( false, false ), 110000, true, true, false ), is_string( $r ) ? $r : array( $bu, $ma(), mytn_bunker_ma( 1 ), mytn_bunker_ma( 2, 1 ), mytn_bunker_ma( 2 ) ) );
$r = $P( array( 'akcia' => 'uloz', 'rev' => 2, 'cena' => -105000, 'o' => array() ) ); over( 'po zbúraní sa zamkne a vráti 70 %', array( 215000, false ), is_string( $r ) ? $r : array( $ma(), mytn_bunker_ma( 1 ) ) );
// pozemky s prípojkou, ceny a bezplatný presun zo starého pozemku
update_option( 'mytn_pozemky_nast', array( 'pozemok' => 40000, 'prijem' => 500 ) ); $cen = array_map( 'mytn_poz_cena', array_keys( array_filter( mytn_poz_miesta(), fn( $m ) => empty( $m['star'] ) ) ) );
over( 'každý pozemok v ponuke stojí aspoň 5 miliónov, staré nastavenie nevadí', array( true, 6400000 ), array( min( $cen ) >= 5000000, mytn_poz_cena( 'LM5' ) ) );
over( 'starý pozemok sa nepredáva', false, mytn_poz_vponuke( 'LM3' ) );
$M = mytn_poz_miesta(); $H = array( 'i' => 1, 't' => 'hala', 'x' => 0, 'z' => 14, 'r' => 0, 'c' => 25000 );
over( 'prípojka: prázdny pozemok, bez haly, starý, hala na osi z oboch strán', array( 0, 0, 0, 55.5, 55.5 ), array_map( 'floatval', array( mytn_poz_kolaj( array(), $M['LM5'] ), mytn_poz_kolaj( array( array( 't' => 'kanc' ) + $H ), $M['LM5'] ), mytn_poz_kolaj( array( $H ), $M['LM3'] ), mytn_poz_kolaj( array( $H ), $M['LM5'] ), mytn_poz_kolaj( array( $H ), $M['VR3'] ) ) ) === array( 0.0, 0.0, 0.0, 55.5, 55.5 ) ? array( 0, 0, 0, 55.5, 55.5 ) : 'inak' );
over( 'prípojka končí pred prekážkou a pred halou mimo osi', array( 34.7, 30 ), array( mytn_poz_kolaj( array( $H, array( 't' => 'lampa', 'x' => ( $M['LM5']['sm'] > 0 ? -1 : 1 ) * 8, 'z' => 14, 'r' => 0 ) ), $M['LM5'] ), (int) mytn_poz_kolaj( array( array( 'z' => 10 ) + $H ), $M['LM5'] ) ) );
$wpdb->query( 'DELETE FROM wp_mytn_pozemky' ); $e = $ma(); $O = array( array( 'x' => -20, 'z' => -5 ) + $H, array( 'i' => 2, 't' => 'kanc', 'x' => 20, 'z' => -10, 'r' => 0, 'c' => 8000 ), array( 'i' => 3, 't' => 'plocha', 'x' => 0, 'z' => 10, 'r' => 0, 'c' => 3000 ) );
$wpdb->insert( 'wp_mytn_pozemky', array( 'poz' => 'LM3', 'user_id' => 1, 'nazov' => 'Staré', 'data' => wp_json_encode( $O ), 'plat' => 40000, 'rev' => 1, 'skry' => 0, 'prijem' => '', 'cas' => 5 ) ); $wpdb->insert( 'wp_mytn_pozemky', array( 'poz' => 'RK1', 'user_id' => 2, 'nazov' => 'Cudzie', 'data' => '[]', 'plat' => 40000, 'rev' => 1, 'skry' => 0, 'prijem' => '', 'cas' => 0 ) );
$s = $P( array( 'akcia' => 'stav' ) ); over( 'pred presunom ostáva všetko, ako bolo', array( 'LM3', wp_json_encode( $O ) ), array( $s['ja']['poz'], wp_json_encode( $s['ja']['o'] ) ) ); over( 'pri obsadenom je majiteľ', array( 'LM3', 'RK1' ), array_keys( (array) $s['maj'] ) );
over( 'na obsadený ani na starý pozemok sa presunúť nedá', array( true, true, 'LM3' ), array( is_string( $P( array( 'akcia' => 'presun', 'poz' => 'RK1' ) ) ), is_string( $P( array( 'akcia' => 'presun', 'poz' => 'LM1' ) ) ), mytn_poz_moje( 1 )->poz ) );
$r = $P( array( 'akcia' => 'presun', 'poz' => 'LM5' ) ); over( 'presun je zadarmo, hala stojí na prípojke, zaplatená cena sa nemení', array( 'LM5', 3, 14, 40000, 0, true ), is_string( $r ) ? $r : array( $r['ja']['poz'], count( $r['ja']['o'] ), (int) $r['ja']['o'][0]['z'], $r['ja']['plat'], $ma() - $e, mytn_poz_kolaj( $r['ja']['o'], $M['LM5'] ) > 30 ) );
over( 'výkup sa nezvýšil', (int) round( 76000 * 0.7 ), mytn_poz_vykup( mytn_poz_moje( 1 ) ) ); over( 'druhý presun nejde', true, is_string( $P( array( 'akcia' => 'presun', 'poz' => 'VR1' ) ) ) ); over( 'hra dostane prípojku', array( 'LM5' ), array_keys( (array) mytn_poz_pripojky() ) ); over( 'verejný zoznam má dĺžku koľaje', true, array_column( mytn_poz_vsetky(), 'k', 'p' )['LM5'] > 30 );
// veľkosti, točňa, výška pri trati, strop, prístupová cesta
$n = mytn_poz_nast(); $vm = array( 'w' => 150, 'h' => 70, 'os' => 22, 'v' => 'v', 'sm' => 1, 'od' => array( 2 ), 'pr' => array( 0, 1, 1 ) ); $mm = array( 'w' => 90, 'h' => 40, 'sm' => 1, 'od' => array( 2 ) ); $o = fn( $t, $x = 0, $z = 0, $r = 0 ) => array( 'i' => 1, 't' => $t, 'x' => $x, 'z' => $z, 'r' => $r, 'c' => 1 );
over( 'výšková len na veľký', array( 'Výšková budova sa zmestí len na veľký pozemok.', '' ), array( mytn_poz_zle( array( $o( 'vyskova' ) ), $mm, $n ), mytn_poz_zle( array( $o( 'vyskova' ) ), $vm, $n ) ) );
over( 'vysoká stavba nesmie stáť pri trati', true, str_contains( mytn_poz_zle( array( $o( 'vyskova', 0, 23 ) ), $vm, $n ), 'príliš blízko pri trati' ) );
over( 'točňa má pevné miesto', array( '', 'Točňa môže stáť len na koľaji hneď za vjazdom.', true ), array( mytn_poz_zle( array( $o( 'tocna', -61, 22 ) ), $vm, $n ), mytn_poz_zle( array( $o( 'tocna', -50, 22 ) ), $vm, $n ), '' !== mytn_poz_zle( array( $o( 'tocna', -31, 14 ) ), $mm, $n ) ) );
over( 'koľaj pokračuje cez točňu do haly', array( 60.5 ), array( mytn_poz_kolaj( array( $o( 'tocna', -61, 22 ), $o( 'hala', -25, 22 ) ), $vm ) ) );
over( 'prístupová cesta len kde vedie, neprekáža budovám', array( '', true ), array( mytn_poz_zle( array( $o( 'prijazd' ), $o( 'hala' ), $o( 'plot' ) ), $vm, $n ), str_contains( mytn_poz_zle( array( $o( 'prijazd' ) ), $mm, $n ), 'nedá' ) ) );
over( 'najviac 40, 60 a 80 stavieb', array( 40, 60, 80 ), array( mytn_poz_strop( $mm, $n ), mytn_poz_strop( array( 'v' => 's' ), $n ), mytn_poz_strop( $vm, $n ) ) );
$wpdb->query( 'DELETE FROM wp_mytn_pozemky' ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 30000000 WHERE user_id = 1' ); $P( array( 'akcia' => 'kup', 'poz' => 'LM5', 'nazov' => 'Reklama', 'cena' => 6400000 ) );
$r = $P( array( 'akcia' => 'uloz', 'rev' => 1, 'cena' => 15000, 'o' => array( array( 'b' => 'Vitajte v Mikuláši' ) + $o( 'billboard', -30, -10 ), array( 'b' => '#3' ) + $o( 'billboard', 0, -10 ), array( 'b' => '#2' ) + $o( 'parkovisko', 30, -10 ) ) ) ); $b = is_string( $r ) ? $r : array_column( $r['ja']['o'], 'b' );
over( 'billboard: vlastný text, motív a odparkované auto', array( 'Vitajte v Mikuláši', '#3', '#2' ), $b ); over( 'vidia to všetci, správca len texty', array( 'Vitajte v Mikuláši', 1 ), array( mytn_poz_vsetky()[0]['o'][0][5] ?? '', count( mytn_poz_texty() ) ) );
update_option( 'mytn_pozemky_nast', array( 'stavat' => 0 ) );
over( 'vypnuté', true, str_contains( $P( array( 'akcia' => 'kup' ) ), 'vypnuté' ) );
exit( $zle ? 1 : 0 );
