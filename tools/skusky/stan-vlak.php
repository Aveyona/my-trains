<?php
/** Skúška servera: vlak iného hráča v stanici, prevzatie prázdneho a prosba o prisadnutie. Spustenie: php tools/skusky/stan-vlak.php */
define( 'MINUTE_IN_SECONDS', 60 );
$KTO = 1;
function get_current_user_id() { global $KTO; return $KTO; }
function wp_rand( $a = 0, $b = 1 ) { return $b; }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'mytn_server_ohlas' ) as $f ) { if ( ! function_exists( $f ) ) { eval( "function $f() { return null; }" ); } }
$s0 = $st[0];
/** hráč $u stojí v prvej stanici; $o = zmeny polohy, $nec = koľko sekúnd stojí */
function vlak( $u, $nec, $o = array(), $rez = 'online', $vek = 1 ) { global $wpdb, $s0; $n = (int) round( microtime( true ) * 1000 ); $wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => $rez, 'data' => json_encode( $o + array( 'e' => 5, 's' => 10, 'd' => 1, 'f' => 1, 'v' => 0, 'x' => $s0[1] / 1e7, 'y' => $s0[2] / 1e7, 'P' => array( array( 5, 1 ) ), 'c' => array(), 'cs' => 1, 'voz' => array( 'EAS' ), 'nl' => '9', 'rus' => '131', 'rob' => 0, 'zav' => 0, 'sod' => $n - $nec * 1000 ) ), 'cas' => $n - $vek * 1000 ) ); }
function akcia( $u, $a, $h, $x = array() ) { global $KTO; $KTO = $u; $r = mytn_misia_rest( new WP_REST_Request( array( 'akcia' => $a, 'hrac' => $h ) + $x ) ); return is_wp_error( $r ) ? 'nie: ' . $r->m : ( $r['stav'] ?? 'ok' ); }
function nie( $co, $kus, $je ) { over( $co, true, str_starts_with( $je, 'nie: ' ) && str_contains( $je, $kus ) ?: $je ); }
function cista() { global $TR; $TR = array(); }
function misia( $u ) { global $wpdb; return $wpdb->get_var( "SELECT stav FROM wp_mytn_misie WHERE user_id = $u ORDER BY id DESC LIMIT 1" ); }

$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 2, 'druh' => 'naklad', 'stav' => 'ide', 'zac' => 0, 'ciel' => 1 ) );
vlak( 2, 60 );
nie( 'vodič stojí minútu', 'je vodič', akcia( 1, 'stanprevezmi', 2 ) );
vlak( 2, 400, array( 'rob' => 1 ) );
nie( 'hráč niečo robí', 'je vodič', akcia( 1, 'stanprevezmi', 2 ) );
vlak( 2, 400, array( 'v' => 5 ) );
nie( 'vlak ide', 'nestojí', akcia( 1, 'stanprevezmi', 2 ) );
vlak( 2, 400, array( 'rus' => '350q1a' ) );
nie( 'kúpený rušeň', 'patrí', akcia( 1, 'stanprevezmi', 2 ) );
vlak( 2, 400, array( 'voz' => array( 'EAS', 'EASQ1B' ) ) );
nie( 'kúpený vozeň', 'patrí', akcia( 1, 'stanprevezmi', 2 ) );
vlak( 2, 400, array(), 'online', 25 );
nie( 'vodič práve vypadol', 'nestojí', akcia( 1, 'stanprevezmi', 2 ) );
vlak( 2, 400, array(), 'volne' );
nie( 'voľná jazda sa neprevezme', 'je vodič', akcia( 1, 'stanprevezmi', 2 ) );
vlak( 2, 400, array( 'zav' => 1 ) );
nie( 'preteky', 'preteky', akcia( 1, 'stanprevezmi', 2 ) );
vlak( 2, 400, array( 'x' => $s0[1] / 1e7 + 0.9, 'y' => 47.0 ) );
nie( 'mimo stanice', 'v stanici', akcia( 1, 'stanprevezmi', 2 ) );
vlak( 2, 400 );
nie( 'vlastný vlak', 'nestojí', akcia( 2, 'stanprevezmi', 2 ) );
over( 'misia dovtedy ide', 'ide', misia( 2 ) );
over( 'prázdny vlak sa prevezme', 'ok', akcia( 1, 'stanprevezmi', 2 ) );
over( 'jeho misia sa zruší', 'zrusena', misia( 2 ) );
over( 'dostane správu', 'odtiahnute prevzal', $wpdb->get_var( "SELECT typ || ' ' || text FROM wp_mytn_spravy WHERE komu = 2 ORDER BY id DESC LIMIT 1" ) );
nie( 'druhý hráč ho už nedostane', 'nestojí', akcia( 3, 'stanprevezmi', 2 ) );

// začiatok misie: koľaj uvoľní len opustený vlak alebo skúšobný účet, misia sa neruší
cista();
$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 2, 'druh' => 'naklad', 'stav' => 'ide', 'zac' => 0, 'ciel' => 1 ) );
vlak( 2, 60 );
nie( 'živý hráč koľaj neuvoľní', 'je vodič', akcia( 1, 'stanuvolni', 2 ) );
vlak( 2, 400, array( 'v' => 5 ) );
nie( 'idúci vlak neuvoľní', 'nestojí', akcia( 1, 'stanuvolni', 2 ) );
vlak( 2, 400, array( 'rus' => '350q1a' ) );
over( 'opustený vlak uvoľní aj s kúpeným rušňom', 'ok', akcia( 1, 'stanuvolni', 2 ) );
over( 'misia mu ostane', 'ide', misia( 2 ) );
over( 'dostane správu o uvoľnení', 'odtiahnute uvolnil', $wpdb->get_var( "SELECT typ || ' ' || text FROM wp_mytn_spravy WHERE komu = 2 ORDER BY id DESC LIMIT 1" ) );
update_option( 'mytn_testeri', array( 2 ) );
vlak( 2, 5 );
over( 'skúšobný účet uvoľní hneď', 'ok', akcia( 1, 'stanuvolni', 2 ) );
update_option( 'mytn_testeri', array( 1, 2 ) );
vlak( 2, 5 );
nie( 'skúšobný účet skúšobnému nie', 'je vodič', akcia( 1, 'stanuvolni', 2 ) );
update_option( 'mytn_testeri', array() );

cista();
vlak( 2, 5 );
over( 'žiadosť', 'ok', akcia( 1, 'prisadni', 2 ) );
over( 'čaká', 'caka', akcia( 1, 'prisadnistav', 2 ) );
nie( 'opakovaná žiadosť', 'ešte čakáš', akcia( 1, 'prisadni', 2 ) );
nie( 'iný hráč naraz', 'inému hráčovi', akcia( 3, 'prisadni', 2 ) );
over( 'cudzí stav nevidí', 'nic', akcia( 3, 'prisadnistav', 2 ) );
nie( 'cudzí nemôže súhlasiť', 'nečaká', akcia( 3, 'prisadniodp', 1, array( 'ano' => 1 ) ) );
vlak( 2, 5, array( 'v' => 8 ) );
nie( 'súhlas za jazdy', 'keď vlak stojí', akcia( 2, 'prisadniodp', 1, array( 'ano' => 1 ) ) );
vlak( 2, 5 );
over( 'súhlas', 'ok', akcia( 2, 'prisadniodp', 1, array( 'ano' => 1 ) ) );
over( 'pýtajúci vidí súhlas', 'ano', akcia( 1, 'prisadnistav', 2 ) );
over( 'súhlas platí raz', 'nic', akcia( 1, 'prisadnistav', 2 ) );
nie( 'hneď ďalšia žiadosť', 'priveľmi často', akcia( 1, 'prisadni', 2 ) );
cista();
akcia( 1, 'prisadni', 2 );
akcia( 2, 'prisadniodp', 1 );
over( 'odmietnutie', 'nie', akcia( 1, 'prisadnistav', 2 ) );
$TR['mytn_prisz_1'] = 0;
nie( 'odmietnutý sa hneď nepýta', 'odmietol', akcia( 1, 'prisadni', 2 ) );
cista();
akcia( 1, 'prisadni', 2 );
$TR['mytn_pris_2']['cas'] -= 41000;
over( 'vypršalo', 'vyprsalo', akcia( 1, 'prisadnistav', 2 ) );
nie( 'neskorý súhlas', 'nečaká', akcia( 2, 'prisadniodp', 1, array( 'ano' => 1 ) ) );
cista();
akcia( 1, 'prisadni', 2 );
over( 'odchod z obrazovky', 'nic', akcia( 1, 'prisadnizrus', 2 ) );
nie( 'potom vodič nepustí nikoho', 'nečaká', akcia( 2, 'prisadniodp', 1, array( 'ano' => 1 ) ) );
over( 'správ v stanici', 4, (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_spravy WHERE typ = 'prisadni'" ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
