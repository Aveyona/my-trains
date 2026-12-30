<?php
/** Správy vysielačkou na serveri: kto správu dostane, čistenie textu, limity, stlmenie, zákaz, nahlásenie. php tools/skusky/vysielacka.php */
$KTO = 1;
function get_current_user_id() { return $GLOBALS['KTO']; }
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vysielacka.php';
mytn_vysielacka_install();
$t = mytn_vys_teraz();
function hrac( $u, $x, $y, $cas ) { global $wpdb; $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'data' => json_encode( array( 'x' => $x, 'y' => $y ) ), 'cas' => $cas ) ); }
hrac( 1, 19.3, 49.1, $t ); hrac( 2, 19.35, 49.1, $t ); hrac( 3, 19.3, 49.2, $t ); hrac( 4, 20.3, 49.1, $t ); hrac( 5, 19.31, 49.1, $t - 90000 );
function vys( $uid, $b, $now ) { $r = mytn_vys_posli( $uid, $b, $now ); return is_wp_error( $r ) ? $r->m : $r; }
$n = fn( $w = '1' ) => (int) $GLOBALS['wpdb']->get_var( "SELECT COUNT(*) FROM wp_mytn_spravy WHERE $w" );
$vela = 'Vysielaš príliš často, chvíľu počkaj.';
over( 'čistenie', 'Ahoj b x', mytn_vys_text( "Ahoj <i>b</i>\n\u{202E}x\u{200B}" ) );
over( 'dĺžka', 160, mb_strlen( mytn_vys_text( str_repeat( 'abč', 200 ) ) ) );
over( 'odkazy', array( true, true, true, true, false, false ), array_map( 'mytn_vys_odkaz', array( 'choď na www.x.sk', 'pozri hra.com teraz', 'mail a@b.sk', 'volaj 0905 123 456', 'Vlak Os 3045, odchod 12:05.', 'Idem do stanice Kraľovany. Skúsim 80 km/h' ) ) );
$r = vys( 1, array( 'text' => 'Ahoj všetci' ), $t );
over( 'dostanú len blízki a prítomní', array( 2, 2, 0 ), array( $r['pocet'], $n( "typ = 'vys' AND komu IN (2, 3)" ), $n( 'komu IN (4, 5)' ) ) );
over( 'priveľa naraz', $vela, vys( 1, array( 'text' => 'x' ), $t + 500 ) );
over( 'jednému', 1, vys( 1, array( 'text' => 'Len tebe', 'komu' => 2 ), $t + 3000 )['pocet'] );
over( 'jednému má vlastný typ', 1, $n( "typ = 'vysm' AND komu = 2" ) );
over( 'ďalekému nie', 'Tento vlak ťa teraz nepočuje.', vys( 1, array( 'text' => 'x', 'komu' => 4 ), $t + 6000 ) );
over( 'hotová', 'Idem za tebou.', vys( 1, array( 'rychla' => 'zatebou', 'text' => 'podvrh' ), $t + 9000 )['text'] );
over( 'neznáma hotová', 'Napíš správu.', vys( 1, array( 'rychla' => 'nic' ), $t + 12000 ) );
foreach ( array( 15, 18, 21 ) as $s ) { vys( 1, array( 'text' => 's' . $s ), $t + $s * 1000 ); }
over( 'šesť za minútu', $vela, vys( 1, array( 'text' => 'siedma' ), $t + 24000 ) );
mytn_vys_stlm( 2, 1, true );
$wpdb->query( 'UPDATE wp_mytn_hraci SET cas = cas + 80000' );
over( 'stlmený sa nedoručí', 1, vys( 1, array( 'text' => 'po stlmení' ), $t + 90000 )['pocet'] );
$wpdb->query( 'UPDATE wp_mytn_hraci SET cas = cas - 80000' );
over( 'kto nejazdí, nevysiela', 'Vysielačka funguje, len keď jazdíš.', vys( 9, array( 'text' => 'x' ), $t ) );
$id = (int) $wpdb->get_var( 'SELECT MIN(id) FROM wp_mytn_vys' );
over( 'nahlásiť cudziu nejde', true, is_wp_error( mytn_vys_nahlas( 4, $id, $t ) ) );
over( 'nahlásiť', array( 'ok' => 1 ), mytn_vys_nahlas( 3, $id, $t ) );
mytn_vys_nahlas( 3, $id, $t );
over( 'nahlásená raz', array( 1, '[[' . $t . ',"Ahoj všetci"]]' ), array( (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_vys_hlas' ), $wpdb->get_var( 'SELECT text FROM wp_mytn_vys_hlas' ) ) );
$META[3]['mytn_vys_zakaz'] = $t + 9e6;
over( 'zákaz', true, str_starts_with( vys( 3, array( 'text' => 'x' ), $t ), 'Správca ti vysielačku vypol' ) );
mytn_rv_daj_zakaz( 2, 1, $t + 9e6, 'skúška', $t );
over( 'zákaz online', 'Máš zákaz jazdy online, vysielačka ti teraz nejde.', vys( 2, array( 'text' => 'x' ), $t ) );
// výpravca
$t += 9e6;
$wpdb->query( 'DELETE FROM wp_mytn_hraci' );
$wpdb->query( 'DELETE FROM wp_mytn_spravy' );
$META = array();
$vl = function ( $u, $st, $stoji = -1 ) use ( $t ) { global $wpdb; $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'data' => json_encode( array( 'x' => 19.3, 'y' => 49.1, 'st' => $st, 'stoji' => $stoji ) ), 'cas' => $t ) ); };
$vl( 11, 5 ); $vl( 12, 7, 5 ); $vl( 13, 9 );
$dis = function ( $u, $b, $now ) { $r = mytn_vys_dis( $u, $b, $now ); return is_wp_error( $r ) ? $r->m : $r; };
$pr = array( 'druh' => 'prikaz', 'kluc' => 'stoj', 'komu' => 11 );
over( 'kto neriadi, neprikáže', 'Toto môže posielať len ten, kto práve riadi premávku.', $dis( 20, $pr, $t ) );
mytn_vypravca_zapis( 20, true, 5 );
$r = $dis( 20, $pr, $t );
over( 'príkaz jednému', array( 1, 1, 1 ), array( $r['pocet'], $n( "typ = 'vysp' AND komu = 11" ), $n() ) );
over( 'potvrdí len ten, komu prišiel', true, is_wp_error( mytn_vys_potvrd( 12, $r['id'], true, $t ) ) );
over( 'potvrdenie', array( 'ok' => 1 ), mytn_vys_potvrd( 11, $r['id'], true, $t ) );
over( 'potvrdí sa len raz', true, is_wp_error( mytn_vys_potvrd( 11, $r['id'], false, $t ) ) );
over( 'výpravca dostal odpoveď', 1, $n( "typ = 'vyso' AND komu = 20 AND ciel = {$r['id']}" ) );
over( 'príkaz všetkým nejde', 'Príkaz sa dáva vždy len jednému vlaku.', $dis( 20, array( 'komu' => 0 ) + $pr, $t + 2000 ) );
over( 'upozornenie vlakom pri stanici', 2, $dis( 20, array( 'druh' => 'upoz', 'kluc' => 'zver', 'st' => 1 ), $t + 4000 )['pocet'] );
over( 'upozornenie všetkým', 3, $dis( 20, array( 'druh' => 'upoz', 'kluc' => 'zver' ), $t + 6000 )['pocet'] );
over( 'odkaz nejde', 'Odkazy, e-maily a telefónne čísla sa vysielačkou neposielajú.', $dis( 20, array( 'druh' => 'text', 'text' => 'choď na www.x.sk' ), $t + 8000 ) );
mytn_vys_stlm( 11, 20, true );
over( 'stlmený výpravca nenapíše', 'Tento vlak ťa teraz nepočuje.', $dis( 20, array( 'druh' => 'text', 'text' => 'ahoj', 'komu' => 11 ), $t + 8000 ) );
over( 'príkaz však prejde', 1, $dis( 20, $pr, $t + 10000 )['pocet'] );
$r = $dis( 20, array( 'druh' => 'trasa', 'P' => array( 8, 'x', 99999, 4 ), 'komu' => 13 ), $t + 12000 );
over( 'trasa cez stanice', '8,4', $wpdb->get_var( "SELECT text FROM wp_mytn_spravy WHERE typ = 'vyst'" ) );
over( 'prázdna trasa', 'Vyber cieľovú stanicu.', $dis( 20, array( 'druh' => 'trasa', 'P' => 'x', 'komu' => 13 ), $t + 14000 ) );
mytn_vypravca_zapis( 21, true, 9 );
over( 'cudzí vlak neriadi', true, str_starts_with( $dis( 20, array( 'komu' => 13 ) + $pr, $t + 16000 ), 'Tento vlak teraz vedie výpravca' ) );
over( 'cudziemu smie napísať', 1, $dis( 20, array( 'druh' => 'text', 'text' => 'ahoj', 'komu' => 13 ), $t + 18000 )['pocet'] );
over( 'trasa a misia len svojmu', array( false, true, false ), array( mytn_vys_trasa_smie( 20, 13, $t ), mytn_vys_trasa_smie( 21, 13, $t ), mytn_vys_trasa_smie( 20, 99, $t ) ) );
$wpdb->query( 'DELETE FROM wp_mytn_spravy' );
vys( 13, array( 'text' => 'Som pri tuneli' ), $t );
over( 'vlak počuje len jeho výpravca', array( 1, 0 ), array( $n( 'komu = 21' ), $n( 'komu = 20' ) ) );
vys( 13, array( 'text' => 'Haló', 'komu' => 20 ), $t + 3000 );
over( 'priamo výpravcovi', 1, $n( "komu = 20 AND typ = 'vysm'" ) );
foreach ( array( 'PRIKAZY_V' => MYTN_VYS_PRIKAZY, 'UPOZ_V' => MYTN_VYS_UPOZ ) as $k => $ma ) {
	preg_match_all( "/(\w+): \['[^']+', '([^']+)'\]/u", explode( '};', explode( $k . ' = {', file_get_contents( MYTN_DIR . 'src/radio-pult.js' ) )[1] )[0], $m );
	over( 'rovnaké texty ' . $k, $ma, array_combine( $m[1], $m[2] ) );
}
preg_match_all( "/(\w+): \['[^']+', '([^']+)'\]/u", explode( '};', explode( 'RYCHLE = {', file_get_contents( MYTN_DIR . 'src/radio-chat.js' ) )[1] )[0], $m );
over( 'hotové správy sú rovnaké v hre aj na serveri', MYTN_VYS_RYCHLE, array_combine( $m[1], $m[2] ) );
echo $zle ? "ZLE: $zle\n" : "všetko v poriadku\n";
exit( $zle ? 1 : 0 );
