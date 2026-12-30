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
function mytn_rv_zakaz( $u, $now ) { return 2 === $u ? array( 'do' => $now + 1 ) : null; }
over( 'zákaz online', 'Máš zákaz jazdy online, vysielačka ti teraz nejde.', vys( 2, array( 'text' => 'x' ), $t ) );
preg_match_all( "/(\w+): \['[^']+', '([^']+)'\]/u", explode( '};', explode( 'RYCHLE = {', file_get_contents( MYTN_DIR . 'src/radio-chat.js' ) )[1] )[0], $m );
over( 'hotové správy sú rovnaké v hre aj na serveri', MYTN_VYS_RYCHLE, array_combine( $m[1], $m[2] ) );
echo $zle ? "ZLE: $zle\n" : "všetko v poriadku\n";
exit( $zle ? 1 : 0 );
