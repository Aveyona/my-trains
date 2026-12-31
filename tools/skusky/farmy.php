<?php
// Farmy proti nákaze na serveri: kúpa, poradie misií, odmena podľa nákazy, opakovanie, záchrana a denný príjem. php tools/skusky/farmy.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' ); $wpdb->query( 'CREATE UNIQUE INDEX f1 ON wp_mytn_farmy (user_id, farma)' );
foreach ( $INIT[20] as $f ) { if ( str_contains( ( new ReflectionFunction( $f ) )->getFileName(), 'farmy.php' ) ) { $f(); $f(); } }
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_far_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 100000, xp = 0 WHERE user_id = $u" ); }
$H = mytn_misie_moje(); $men = array_column( $st, 0 );
over( 'deväť misií a 21 úloh sa pridali celé', array( 9, 21, array( 'Dunajská Streda', 'Zemianska Olča', 'Zemianska Olča' ), array( 'Zemianska Olča', 'Komárno', 'Dunajská Streda' ), array( 1, 2, 3 ) ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_slice( array_column( $H['hlavne'], 'zac' ), 0, 3 ), array_slice( array_column( $H['hlavne'], 'ciel' ), 0, 3 ), array_slice( array_values( array_map( fn( $m ) => count( $m['bocne'] ), $H['hlavne'] ) ), 0, 3 ) ) );
over( 'texty sa neskrátili', true, array_reduce( json_decode( file_get_contents( MYTN_DIR . 'data/misie-farmy.json' ), true )['hlavne'], fn( $a, $m ) => $a && in_array( $m['t'], array_column( $H['hlavne'], 't' ), true ), true ) );
$jazda = function ( $u, $id, $nak = 0, $obt = 'lahka', $mes = 0 ) use ( $wpdb, $st, $men, $H ) {
	$GLOBALS['UID'] = $u; $z = array_search( $H['hlavne'][ $id ]['zac'], $men, true ); $c = array_search( $H['hlavne'][ $id ]['ciel'], $men, true );
	$r = rest( array( 'akcia' => 'prijat', 'druh' => 'naklad', 'zac' => $z, 'ciel' => $c, 'co' => 'kontajnery', 'vlastna' => $id, 'obt' => $obt, 'plan' => time() * 1000 + 3600000 ) );
	if ( is_wp_error( $r ) ) { return $r->m; }
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = 1000, plan = ' . ( ( time() - $mes * 60 ) * 1000 ) . ' WHERE id = ' . $r['id'] );
	$wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0, 'voz' => array( 'SGS' ) ) ), 'cas' => time() * 1000 ) );
	$h = rest( array( 'akcia' => 'hotovo', 'id' => $r['id'], 'prace' => 2, 'nak' => $nak ) ); return is_wp_error( $h ) ? $h->m : $h;
};
$den = fn() => $wpdb->query( "UPDATE wp_mytn_misie SET koniec = koniec - 172800000 WHERE stav = 'hotova'" ); // ďalší deň
$k = array( 'akcia' => 'kup', 'farma' => 'agat', 'cena' => 60000 );
over( 'bez farmy misia nejde', true, str_contains( $jazda( 1, 'hfarma1' ), 'Agátový dvor' ) );
$F = array_values( array_filter( mytn_misie_stanic_cfg( 1 ), fn( $q ) => str_starts_with( $q['id'], 'hfarma' ) ) ); // iné misie do skúšky nepatria
over( 'bez farmy nie je v ponuke hry, v zozname staníc je zamknutá', array( 0, 9, false, 'specialna' ), array( count( mytn_misie_cfg()['hlavne'] ), count( $F ), $F[0]['ok'], $F[0]['typ'] ) );
over( 'iná cena', true, str_contains( $P( array( 'cena' => 1 ) + $k ), 'Potvrď' ) );
$r = $P( $k ); over( 'kúpa', array( 1, 0, 40000, 'hfarma1' ), array( $r['farmy'][0]['ja'] ?? $r, $r['farmy'][0]['zach'] ?? 9, $ma(), $r['misie'][0]['id'] ?? '' ) );
over( 'druhá kúpa tej istej nič nestrhne', array( 'Na účte nemáš dosť peňazí.', 40000 ), array( $P( $k ), $ma() ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000 WHERE user_id = 1' ); over( 'ani s peniazmi', array( 'Táto farma je už tvoja, nič sme ti nestrhli.', 100000 ), array( $P( $k ), $ma() ) );
over( 'tú istú farmu kúpi aj druhý hráč', 1, $P( $k, 2 )['farmy'][0]['ja'] ?? 0 );
over( 'druhá misia až po prvej', 'Najprv splň predchádzajúcu misiu tejto farmy.', $jazda( 1, 'hfarma2' ) );
over( 'nákaza 100: nič, misia sa neráta', array( true, 100000, 0 ), array( str_contains( $jazda( 1, 'hfarma1', 100 ), 'nepodarila' ), $ma(), (int) mytn_far_moje( 1 )['agat']->hotove ) );
// základná suma bez bežných príplatkov hry: jazda na jednotku 10 % a hodnosť
$z = fn( $r ) => is_array( $r ) ? array( (int) round( $r['peniaze'] / 1.1 / ( 1 + ( $r['priplatok'] ?? 0 ) / 100 ) ), $r['mes'], $r['farma']['ma'], $r['farma']['zach'], $r['farmy'] ) : $r;
over( 'dve hodiny po pláne: plná odmena, meškanie sa neráta', array( 8000, 0, 1, 0, 0 ), $z( $jazda( 1, 'hfarma1', 49, 'lahka', 120 ) ) );
over( 'v ten istý deň druhýkrát nie', 'Túto misiu si dnes už splnil, skús ju zajtra.', $jazda( 1, 'hfarma1' ) ); $den();
over( 'opakovanie za štvrtinu', array( 2000, 0, 1, 0, 0 ), $z( $jazda( 1, 'hfarma1' ) ) );
over( 'nákaza 50: polovica, aj tak splnená', array( 5000, 0, 2, 0, 0 ), $z( $jazda( 1, 'hfarma2', 50 ) ) );
over( 'tretia v náročnej: päťnásobok, záchrana a hneď prvý príjem', array( 100000, 0, 3, 1, 1000 ), $z( $jazda( 1, 'hfarma3', 0, 'narocna' ) ) );
$den(); over( 'príjem raz za deň', array( 5000, 0, 3, 0, 0 ), $z( $jazda( 1, 'hfarma3' ) ) );
$wpdb->query( "UPDATE wp_mytn_farmy SET prijem = '2020-01-01'" ); $den(); over( 'ani po úprave dňa sa ten istý deň nevyplatí znova', 0, $jazda( 1, 'hfarma1' )['farmy'] );
over( 'stav pre krajinu', array( 2, 1, array() ), array( mytn_far_hra( 1 )->agat, mytn_far_hra( 2 )->agat, (array) mytn_far_hra( 3 ) ) );
over( 'cudzia nezachránená farma nezarába', 0, $jazda( 2, 'hfarma1' )['farmy'] );
$b = mytn_biznis( 1 ); over( 'Môj biznis: cena, zarobené a príjem dňa', array( 'farma', 60000, 1000, 1000 ), array( $b['maj'][0]['k'], $b['maj'][0]['plat'], $b['maj'][0]['zar'], end( $b['dni'] )[4] ) );
$wpdb->query( 'DROP TABLE wp_mytn_farmy' ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 100000 WHERE user_id = 3' ); $r = $P( $k, 3 ); over( 'chýbajúca tabuľka sa pri kúpe vytvorí sama', 1, $r['farmy'][0]['ja'] ?? $r );
$OPT['mytn_farmy_nast'] = array( 'zap' => 0 ); over( 'vypnutý predaj', true, str_contains( $P( $k ), 'vypnuté' ) );
$OPT['mytn_farmy_nast'] = array();
// ---- farmy pre dvoch: vodič 11 má farmu, veterinár je 12
foreach ( array( 11, 12 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 1000000, xp = 0 WHERE user_id = $u" ); }
$dvojica = function ( $rola = 'veterinar' ) { foreach ( array( 11 => 12, 12 => 11 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 11, 'rola' => $rola, 'od' => time() * 1000, 'cis' => 5, 'st' => array(), 'voz' => 0 ) ); } };
$akt = function ( $u, $a, $i ) { $GLOBALS['UID'] = $u; $r = rest( array( 'akcia' => $a, 'i' => $i ) ); return is_wp_error( $r ) ? $r->m : (array) $r['spol']['kark'] + array( 'kar' => $r['spol']['kar'], 'n' => $r['spol']['karn'] ); };
$zacni = function ( $id, $plan = 0 ) use ( $H, $men ) { $GLOBALS['UID'] = 11; $r = rest( array( 'akcia' => 'prijat', 'druh' => 'naklad', 'zac' => array_search( $H['hlavne'][ $id ]['zac'], $men, true ), 'ciel' => array_search( $H['hlavne'][ $id ]['ciel'], $men, true ), 'co' => 'kontajnery', 'vlastna' => $id, 'obt' => 'lahka', 'plan' => $plan ) ); return is_wp_error( $r ) ? $r->m : $r['id']; };
$ciel = function ( $id, $misia, $nak = 0, $mes = 0 ) use ( $wpdb, $st, $men, $H ) { $GLOBALS['UID'] = 11; $c = $st[ array_search( $H['hlavne'][ $misia ]['ciel'], $men, true ) ]; $wpdb->query( "UPDATE wp_mytn_misie SET start = 1000, plan = " . ( ( time() - $mes * 60 ) * 1000 ) . " WHERE id = $id" ); $wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => 11, 'rezim' => 'online', 'data' => json_encode( array( 'x' => $c[1] / 1e7, 'y' => $c[2] / 1e7, 'v' => 0, 'voz' => array( 'SGS' ) ) ), 'cas' => time() * 1000 ) ); $r = rest( array( 'akcia' => 'hotovo', 'id' => $id, 'nak' => $nak ) ); return is_wp_error( $r ) ? $r->m : $r; };
over( 'stanice všetkých misií sú v sieti', array(), array_values( array_diff( array_merge( array_column( $H['hlavne'], 'zac' ), array_column( $H['hlavne'], 'ciel' ) ), $men ) ) );
$P( array( 'akcia' => 'kup', 'farma' => 'topol', 'cena' => 90000 ), 11 ); $P( array( 'akcia' => 'kup', 'farma' => 'cer', 'cena' => 120000 ), 11 ); $P( array( 'akcia' => 'kup', 'farma' => 'topol', 'cena' => 90000 ), 12 );
over( 'obe farmy kúpené', true, isset( mytn_far_moje( 11 )['topol'], mytn_far_moje( 11 )['cer'] ) );
over( 'sám misiu nezačne', true, str_contains( $zacni( 'hfarma4' ), 'nemôžeš hrať sám' ) );
$dvojica( 'vypravca' ); $zacni( 'hfarma4' ); over( 'výpravcovi misia zmení prácu na veterinára', 'veterinar', mytn_spol( 11, (int) round( microtime( true ) * 1000 ) )['rola'] ?? '' );
$dvojica(); $i4 = $zacni( 'hfarma4' ); over( 'vo dvojici áno, má dve úlohy', array( true, array( 'xfar41', 'xfar42' ) ), array( is_int( $i4 ), mytn_far_ulohy( array( 'vl' => 'hfarma4' ) ) ) );
over( 'veterinár pred zastavením nič', 'Počkaj, kým vlak zastaví.', $akt( 12, 'karkrok', 0 ) ); over( 'vodič úlohu neurobí', 'Túto úlohu robí veterinár.', $akt( 11, 'karkrok', 0 ) );
$akt( 11, 'karstoj', 0 ); over( 'po zastavení úlohu splní', array( 'xfar41', 'kar' => 1, 'n' => 2 ), $akt( 12, 'karkrok', 0 ) );
$pr = $ma( 12 ); $r = $ciel( $i4, 'hfarma4' ); over( 'splnená, veterinár za polovicu úloh dostal štvrtinu, misia sa ráta obom', array( 1, 50, true, 1, 1, 0 ), array( $r['farma']['ma'] ?? $r, $r['spol']['podiel'] ?? 0, abs( $ma( 12 ) - $pr - $r['spol']['jeho'] ) < 2, (int) mytn_far_moje( 11 )['topol']->hotove, (int) mytn_far_moje( 12 )['topol']->hotove, $r['farma']['sam'] ) );
$i5 = $zacni( 'hfarma5' ); over( 'pečate sú prvá zo štyroch úloh', array( 'pecat', 'xfar51', 'xfar52', 'xfar53' ), mytn_far_ulohy( array( 'vl' => 'hfarma5' ) ) );
$r = $ciel( $i5, 'hfarma5' ); over( 'veterinár nič neurobil: misia sa neráta, odmena polovičná', array( 1, 1, 1 ), array( $r['farma']['sam'] ?? $r, $r['farma']['ma'], $r['farma']['pol'] ) );
$i5 = $zacni( 'hfarma5' ); over( 'veterinár prišiel neskôr: staršie úlohy sa preskočia bez zásluhy', array( 2 => 'xfar52', 'kar' => 3, 'n' => 4 ), $akt( 11, 'karstoj', 2 ) ); $akt( 12, 'karkrok', 2 ); over( 'podiel je štvrtina', 0.25, mytn_karci_podiel( mytn_spol_meta( 11 ) ) ); $ciel( $i5, 'hfarma5' );
$vsetko = function ( $m, $nak = 0, $mes = 0 ) use ( $zacni, $akt, $ciel ) { $id = $zacni( $m ); if ( ! is_int( $id ) ) { return $id; } foreach ( array_keys( mytn_far_ulohy( array( 'vl' => $m ) ) ) as $i ) { $akt( 11, 'karstoj', $i ); $akt( 12, 'karkrok', $i ); } return $ciel( $id, $m, $nak, $mes ); };
$r = $vsetko( 'hfarma6' ); over( 'druhá farma je zachránená obom', array( 1, 100, true, true ), array( $r['farma']['zach'] ?? $r, $r['spol']['podiel'], mytn_far_moje( 11 )['topol']->zach > 0, mytn_far_moje( 12 )['topol']->zach > 0 ) );
$t0 = time() * 1000; $i7 = $zacni( 'hfarma7', $t0 + 45 * 60000 + 60000 ); $pl = (int) $wpdb->get_var( "SELECT plan FROM wp_mytn_misie WHERE id = $i7" ) - $t0; over( 'tretia farma je na čas: 45 minút a odchod', true, abs( $pl - 46 * 60000 ) < 5000 );
$i7 = $zacni( 'hfarma7', $t0 + 9e7 ); over( 'dlhší čas si hra nevypýta', true, abs( (int) $wpdb->get_var( "SELECT plan FROM wp_mytn_misie WHERE id = $i7" ) - $t0 - 48 * 60000 ) < 5000 );
$a = $vsetko( 'hfarma7', 0, 2 ); over( 'po termíne je odmena polovičná, misia sa ráta', array( 1, 1, 1 ), array( $a['farma']['po'] ?? $a, $a['farma']['pol'], $a['farma']['ma'] ) );
over( 'na čas v ten istý deň druhýkrát nie', true, is_string( $vsetko( 'hfarma7' ) ) ); $den(); $b = $vsetko( 'hfarma7' ); over( 'opakovaná v termíne je štvrtina', array( 0, 0 ), array( $b['farma']['po'] ?? $b, $b['farma']['pol'] ) ); $vsetko( 'hfarma8' );
$P( array( 'akcia' => 'kup', 'farma' => 'agat', 'cena' => 60000 ), 11 ); $wpdb->query( "UPDATE wp_mytn_farmy SET hotove = 7, zach = 5 WHERE user_id = 11 AND farma = 'agat'" ); $r = $vsetko( 'hfarma9' ); over( 'za všetky farmy 50 000 € a odznak, len raz', array( 50000, 1, true ), array( $r['farma']['dar'] ?? $r, (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_pohyby WHERE raz = 'farmy-vsetky-11'" ), in_array( 'farmar', mytn_profil( 11 )['odznaky'], true ) ) );
// ---- zásahy správcu: hráč 11 má všetky tri, 12 má topol, 13 nič
$wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES (13, '{}')" ); $p0 = array_values( array_filter( mytn_far_prehlad(), fn( $r ) => in_array( (int) $r->user_id, array( 11, 12 ), true ) ) );
over( 'správca vidí farmy všetkých hráčov so všetkými údajmi', array( 4, array( 'farma', 'user_id', 'plat', 'cas', 'hotove', 'zach', 'zar' ) ), array( count( $p0 ), array_keys( (array) $p0[0] ) ) );
over( 'prevod tomu, kto farmu už má, sebe ani neznámemu sa nestane', array( false, false, false, true ), array( mytn_far_admin_prevod( 'topol', 11, 12 ), mytn_far_admin_prevod( 'topol', 11, 11 ), mytn_far_admin_prevod( 'topol', 11, 0 ), isset( mytn_far_moje( 11 )['topol'] ) ) );
over( 'prevod aj s misiami a záchranou', array( true, false, 7, '5' ), array( mytn_far_admin_prevod( 'agat', 11, 13 ), isset( mytn_far_moje( 11 )['agat'] ), (int) mytn_far_moje( 13 )['agat']->hotove, (string) mytn_far_moje( 13 )['agat']->zach ) );
$pr = $ma( 13 ); over( 'odobratie s náhradou', array( array( true, 60000 ), 60000, array() ), array( mytn_far_admin_odober( 'agat', 13, true ), $ma( 13 ) - $pr, mytn_far_moje( 13 ) ) );
over( 'druhýkrát a bez náhrady nič nepripíše', array( array( false, 0 ), array( true, 0 ), 60000 ), array( mytn_far_admin_odober( 'agat', 13, true ), mytn_far_admin_odober( 'topol', 12, false ), $ma( 13 ) - $pr ) );
$GLOBALS['UID'] = 1;
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
