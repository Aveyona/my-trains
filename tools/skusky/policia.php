<?php
// Dopravný úrad a polícia na serveri: kúpa a predaj areálu, kontroly, pokuta len za priestupok a raz za 6 hodín, konflikty, vyšetrovanie nehôd, štyri misie krok za krokom a priecestia korunného vlaku. php tools/skusky/policia.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
function wp_rand( $a, $b ) { return mt_rand( $a, $b ); }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'listok', 'vezie', 'cestujuci' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
$wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_usermeta (user_id INTEGER, meta_key TEXT, meta_value TEXT)' );
$ms = fn() => (int) round( microtime( true ) * 1000 ); $ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
foreach ( array( 1, 2, 3, 4 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 5000000 WHERE user_id = $u" ); }
$z = json_decode( file_get_contents( MYTN_DIR . 'data/misie-policia.json' ), true ); $H = mytn_misie_clean( $z ); update_option( 'mytn_misie_moje', $H );
over( 'misia pre dvoch prešla celá', array( 1, 3, array_column( $z['bocne'], 't' ), 12000 ), array( count( $H['hlavne'] ), count( $H['bocne'] ), array_column( $H['bocne'], 't' ), $H['hlavne']['hpol5']['eur'] ) );
$sp = fn( $f ) => function ( $b, $u = 1 ) use ( $f ) { $GLOBALS['UID'] = $u; $r = $f( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$U = $sp( 'mytn_ur_rest' ); $P = $sp( 'mytn_pol_rest' );
// kúpa
over( 'bez úradu nie je policajt', true, str_contains( $P( array( 'akcia' => 'nehody' ) ), 'majiteľ Dopravného úradu' ) );
over( 'potvrdzuje sa cena', true, is_string( $U( array( 'akcia' => 'kup', 'urad' => 'bratislava', 'cena' => 1 ) ) ) );
$k = array( 'akcia' => 'kup', 'urad' => 'bratislava', 'cena' => 2500000 ); $U( $k ); over( 'kúpa za 2 500 000 €', array( 2500000, true ), array( $ma(), mytn_urad_ma( 1 ) ) );
over( 'druhýkrát nie, iný hráč áno', array( true, 2500000 ), array( is_string( $U( $k ) ), is_array( $U( $k, 3 ) ) ? $ma( 3 ) : 0 ) );
// cestovanie zadarmo
over( 'lístok má policajt stále', array( true, false ), array( mytn_ma_listok( 1, $ms() ), mytn_ma_listok( 2, $ms() ) ) );
// kontrola rušňovodiča: hráč 2 vedie vlak, policajt sa v ňom vezie
$vez = function ( $u, $m, $d = 0 ) use ( $wpdb, $ms ) { global $META; mytn_vezie_zapis( $u, is_array( $m ) ? array( 'k' => 'n', 'p' => array( $m[0], $m[1], 0 ) ) : array( 'k' => $m, 'rola' => 'cestujuci', 'cest' => 1, 'm' => array( $d, 0.7, 2.5, 2.4, 1, 0 ) ), $ms() ); $wpdb->query( "DELETE FROM wp_usermeta WHERE user_id = $u" ); $wpdb->insert( 'wp_usermeta', array( 'user_id' => $u, 'meta_key' => 'mytn_vezie', 'meta_value' => $META[ $u ]['mytn_vezie'] ) ); };
$hrac = function ( $u, $x, $y, $v ) use ( $wpdb, $ms ) { $wpdb->query( "DELETE FROM wp_mytn_hraci WHERE user_id = $u" ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $ms(), 'data' => json_encode( array( 'x' => $x, 'y' => $y, 'v' => $v, 'stoji' => -1 ) ) ) ); };
$hrac( 2, 17.7, 48.3, 20 ); $vez( 1, array( 17.7, 48.3 ) ); over( 'idúci vlak zvonku nie', true, str_contains( $P( array( 'akcia' => 'vodic', 'komu' => 2 ) ), 'vlak stojí' ) );
$vez( 1, 'h2' ); $a = $ma(); $r = $P( array( 'akcia' => 'vodic', 'komu' => 2 ) ); over( 'bez priestupku: odmena 400 € a žiadna pokuta', array( 400, null, 0, 400 ), array( $r['eur'], $r['pr'], $r['pok'], $ma() - $a ) );
over( 'pokuta bez priestupku nejde', true, str_contains( $P( array( 'akcia' => 'pokuta', 'komu' => 2 ) ), 'za priestupok' ) );
over( 'tá istá kontrola druhýkrát bez odmeny', 0, $P( array( 'akcia' => 'vodic', 'komu' => 2 ) )['eur'] );
$pri = function ( $u, $co ) use ( $ms ) { $d = mytn_pol_meta( $u ); $d['kon'] = array( 2 => array( 'pr' => array( 'co' => $co, 'nad' => 25 ), 'cas' => $ms() ) ); mytn_pol_uloz( $u, $d, $ms() ); };
$pri( 1, 'rychlo' ); $a = $ma( 2 ); $b = $ma(); $r = $P( array( 'akcia' => 'pokuta', 'komu' => 2 ) ); over( 'pokuta 300 €, policajt z nej nemá nič', array( 300, 300, 0 ), array( $r['pok'], $a - $ma( 2 ), $ma() - $b ) );
$pri( 3, 'stoj' ); $a = $ma( 2 ); over( 'druhý policajt do 6 hodín pokutu nedá', array( true, 0 ), array( str_contains( $P( array( 'akcia' => 'pokuta', 'komu' => 2 ), 3 ), '6 hodinách' ), $a - $ma( 2 ) ) );
update_user_meta( 2, 'mytn_pol_pok', $ms() - 6 * 3600000 - 1000 ); $pri( 3, 'stoj' ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 400 WHERE user_id = 2' ); over( 'kto nemá dosť, zaplatí, čo má', array( 400, 0 ), array( $P( array( 'akcia' => 'pokuta', 'komu' => 2 ), 3 )['pok'], $ma( 2 ) ) );
// vlak z poriadku a konflikt
$vez( 1, 'g5' ); over( 'posádka vlaku z poriadku', array( 400, 250, 100, 0 ), array_map( fn( $c ) => $P( array( 'akcia' => 'vlak', 'co' => $c ) )['eur'], array( 'vodic', 'spr', 'cest', 'spr' ) ) );
$r = $P( array( 'akcia' => 'konflikt' ) ); $c = mytn_pol_meta( 1 )['konf']; $ok = array_search( 0, $c['p'], true ); $zla = array_search( 1, $c['p'], true );
over( 'konflikt: tri možnosti, jeden omyl = polovica', array( 3, 0, 400 ), array( count( $r['o'] ), $P( array( 'akcia' => 'konfliktodp', 'o' => $zla ) )['dobre'], $P( array( 'akcia' => 'konfliktodp', 'o' => $ok ) )['eur'] ) );
over( 'ďalší hneď nie', array( true, true ), array( is_string( $P( array( 'akcia' => 'konfliktodp', 'o' => $ok ) ) ), str_contains( $P( array( 'akcia' => 'konflikt' ) ), 'pokoj' ) ) );
// nehody
$wpdb->insert( 'wp_mytn_havarie', array( 'cas' => $ms() - 60000, 'a' => 2, 'b' => 0, 'stav' => 'nova', 'data' => wp_json_encode( array( 'x' => 17.5, 'y' => 48.2, 'typ' => 'zozadu', 'hraci' => array( array( 'id' => 2, 'v' => 20, 'cervena' => true, 'naraza' => true, 'brzdil' => true, 'nadrych' => 0, 'vystraha' => 5, 'bezpov' => false, 'cuval' => false, 'stalPred' => false ) ) ), JSON_UNESCAPED_UNICODE ) ) );
$N = $P( array( 'akcia' => 'nehody' ) )['nehody']; over( 'nehoda je v zozname bez prezradenej príčiny', array( 1, false, 0 ), array( count( $N ), isset( $N[0]['pr'] ), $N[0]['hot'] ) ); $id = $N[0]['id'];
over( 'z diaľky nie', true, str_contains( $P( array( 'akcia' => 'vysetruj', 'id' => $id ) ), 'prísť' ) );
$auto = function ( $u, $x, $y, $v = 0 ) use ( $ms ) { mytn_auto_zapis( $u, array( 'x' => $x, 'y' => $y, 'v' => $v, 't' => 'auto', 'k' => 15, 'm' => 1, 'n' => 'Policajné auto' ), $ms() ); };
$auto( 1, 17.5, 48.2 ); $r = $P( array( 'akcia' => 'vysetruj', 'id' => $id ) ); $o = array_search( 'Vlak prešiel návestidlo Stoj.', $r['o'], true );
over( 'tri stopy a štyri vysvetlenia', array( 3, 4, true ), array( count( $r['stopy'] ), count( $r['o'] ), false !== $o ) );
$r = $P( array( 'akcia' => 'zaver', 'id' => $id, 'o' => $o ) ); over( 'objasnená nehoda 3 000 €, druhýkrát nie', array( 1, 3000, true ), array( $r['dobre'], $r['eur'], str_contains( $P( array( 'akcia' => 'vysetruj', 'id' => $id ) ), 'uzavrel' ) ) );
over( 'záznam nehody ostal nedotknutý', 'nova', $wpdb->get_var( 'SELECT stav FROM wp_mytn_havarie' ) );
// auto: 350 km/h len policajt
$auto( 1, 17.5, 48.2, 97 ); $d1 = json_decode( get_user_meta( 1, 'mytn_auto', true ), true ); $auto( 2, 17.5, 48.2, 97 ); $d2 = json_decode( get_user_meta( 2, 'mytn_auto', true ), true ); over( 'policajné auto 350 km/h a majáky len policajtovi', array( 97, 15, 1, 60, 8, 0 ), array( (int) $d1['v'], $d1['k'], $d1['m'], (int) $d2['v'], $d2['k'], $d2['m'] ) );
// misie
$pred = function ( $s, $u = 1 ) { $j = mytn_pm_meta( $u, 'mytn_pm_jazda' ); $j['cas'] -= $s * 1000; mytn_pm_uloz( $u, 'mytn_pm_jazda', $j ); };
$spr = function ( $u = 1 ) { $j = mytn_pm_meta( $u, 'mytn_pm_jazda' ); return array_search( 0, $j['P'][ $j['i'] ], true ); };
$krok = function ( $b = array() ) use ( $P, $pred, $spr ) { $pred( 1200 ); return $P( array( 'akcia' => 'mkrok', 'o' => $spr() ) + $b ); };
$S = array_column( mytn_stanice_siet(), null, 0 ); foreach ( MYTN_PM as $m => $q ) { over( "$m: stanica existuje", true, isset( $S[ $q['st'] ] ) ); }
over( 'bez úradu misia nejde', true, is_string( $P( array( 'akcia' => 'mstart', 'id' => 'hpol1' ), 2 ) ) );
$c = MYTN_PM['hpol1']['k'][0]['p']; $r = $P( array( 'akcia' => 'mstart', 'id' => 'hpol1' ) ); over( 'správna odpoveď sa neprezradí', array( 4, 2 ), array( count( $r['kroky'] ), count( $r['kroky'][0]['q'] ) ) );
$auto( 1, 17.6, 48.3 ); over( 'inde sa krok neráta', true, str_contains( $krok(), 'nie si na mieste' ) );
$auto( 1, $c[0], $c[1] ); $pred( 1200 ); $r = $P( array( 'akcia' => 'mkrok', 'o' => ( $spr() + 1 ) % 3 ) ); over( 'zlá odpoveď', 0, $r['dobre'] ); over( 'dobrá', 1, $krok()['i'] );
over( 'dodávka nie hneď', true, str_contains( $krok(), 'ďaleko' ) ); $auto( 1, 17.5, 48.3 ); over( 'dolapenie', 2, $krok()['i'] );
$auto( 1, $c[0], $c[1] ); over( 'teleport nie', true, str_contains( $P( array( 'akcia' => 'mkrok', 'o' => 0 ) ), 'príliš rýchlo' ) ); over( 'späť', 3, $krok()['i'] );
over( 'stráž trvá', true, str_contains( $P( array( 'akcia' => 'mkrok' ) ), 'stráž' ) ); $a = $ma(); $r = $krok( array( 'narazy' => 1 ) ); over( 'Biela dodávka: chyba −10 %, náraz −20 %', array( 1, 4200, 280, 4200 ), array( $r['koniec'], $r['eur'], $r['xp'], $ma() - $a ) );
over( 'raz za deň', true, str_contains( $P( array( 'akcia' => 'mstart', 'id' => 'hpol1' ) ), 'dnes už' ) );
$pesi = function ( $st ) use ( $S, $vez ) { delete_user_meta( 1, 'mytn_auto' ); $vez( 1, array( $S[ $st ][1] / 1e7, $S[ $st ][2] / 1e7 ) ); };
$P( array( 'akcia' => 'mstart', 'id' => 'hpol2' ) ); $pesi( 'Leopoldov' ); over( 'srdce: prevzatie', 1, $krok()['i'] ); $auto( 1, ...MYTN_PM['hpol2']['k'][1]['p'] ); $r = $krok(); over( 'Srdce na ceste 9 000 €', array( 9000, 100 ), array( $r['eur'], $r['k'] ) );
$P( array( 'akcia' => 'mstart', 'id' => 'hpol4' ) ); $pesi( 'Púchov' ); for ( $i = 0; $i < 4; $i++ ) { $r = $krok(); } over( 'Kto pustil vozne 8 000 €', 8000, $r['eur'] ?? $r );
// revízor: vlak medzi Bratislavou a Žilinou z grafikonu
$si = array_keys( array_column( mytn_stanice_siet(), 0 ) ); $ib = mytn_stanica_index( 'Bratislava hlavná stanica' ); $iz = mytn_stanica_index( 'Žilina osobná stanica' ); $g = 0; for ( $i = 1; $i < 12000 && ! $g; $i++ ) { $v = mytn_gvd( $i ); if ( $v && ! array_diff( array( $ib, $iz ), array_column( $v['z'], 'st' ) ) ) { $g = $i; } }
$P( array( 'akcia' => 'mstart', 'id' => 'hpol3' ) ); over( 'taký vlak v grafikone je', true, $g > 0 ); $vez( 1, 'g5', 1 ); over( 'iný vlak nie', true, str_contains( $krok(), 'medzi Bratislavou' ) );
$vez( 1, 'g' . $g, 1 ); $krok(); over( 'ten istý vozeň nie', true, str_contains( $krok(), 'si už bol' ) ); foreach ( array( 2, 1, 2 ) as $d ) { $vez( 1, 'g' . $g, $d ); $r = $krok(); } over( 'Falošný revízor 7 000 €', 7000, $r['eur'] ?? $r );
// korunný vlak
foreach ( array( 2 => 1, 1 => 2 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 2, 'rola' => 'sprievodca', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0 ) ); }
over( 'zamknuté bez úradu, odomknuté s policajtom vo dvojici', array( '', true ), array( apply_filters( 'mytn_misia_preco', '', 2, 'hpol5' ), '' !== apply_filters( 'mytn_misia_preco', '', 4, 'hpol5' ) ) );
over( 'misia určí prácu policajta', 'policajt', mytn_spol_rola_misie( 'hpol5', 'osobak' ) ); mytn_spol_nastav( 2, $ms(), 'policajt' ); over( 'dá sa začať vo dvojici, sám nie', array( '', true ), array( mytn_pol_prijat( 2, 'hpol5', $ms() ), '' !== mytn_pol_prijat( 4, 'hpol5', $ms() ) ) );
$GLOBALS['UID'] = 2; $m = $H['hlavne']['hpol5']; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => mytn_stanica_index( $m['zac'] ), 'ciel' => mytn_stanica_index( $m['ciel'] ), 'co' => '', 'vlastna' => 'hpol5', 'plan' => $ms() + 9e6, 'obt' => 'normalna' ) ); over( 'rušňovodič misiu prijal', true, is_array( $r ) );
$q = MYTN_PM_PRIEC; $hrac( 2, 17.7269, 48.29, 10 ); $auto( 1, $q[0][0], $q[0][1] ); $o = $P( array( 'akcia' => 'mzaisti', 'i' => 0 ) ); over( 'prvé priecestie', 0, is_array( $o ) ? $o['i'] : $o );
$auto( 1, $q[1][0], $q[1][1] ); $hrac( 2, 17.74, 48.4, 20 ); over( 'po vlaku už nie', true, str_contains( $P( array( 'akcia' => 'mzaisti', 'i' => 1 ) ), 'už tadiaľto prešiel' ) );
$auto( 1, $q[2][0], $q[2][1] ); $P( array( 'akcia' => 'mzaisti', 'i' => 2 ) ); over( 'podiel dve z troch, misia sa zapíše', array( 67, 0 ), array( (int) round( 100 * mytn_spol_podiel( mytn_spol_meta( 2 ), 1 ) ), mytn_dvaja_nezapise( 2, 'hpol5', $ms() ) ) );
$a = $ma( 1 ); $o = mytn_spol_odmena( 2, 12000, 500, 1, $ms(), 'hpol5' ); over( 'policajt má rovnakú odmenu podľa podielu', array( 8000, 0 ), array( $ma( 1 ) - $a, $o['eur'] ) );
$GLOBALS['UID'] = 1; $L = array_values( array_filter( mytn_misie_stanic_cfg( 1 ), fn( $x ) => str_starts_with( $x['id'], 'hpol' ) ) ); over( 'päť misií v zozname staníc', 5, count( $L ) );
over( 'zarobené policajtom', true, (int) $wpdb->get_var( 'SELECT zar FROM wp_mytn_urad WHERE user_id = 1' ) >= 30000 );
defined( 'DB_NAME' ) || define( 'DB_NAME', 'x' );
// služobná zbraň: sebaobranu, pokutu aj zákaz určuje server
delete_user_meta( 1, 'mytn_auto' ); delete_user_meta( 2, 'mytn_auto' ); $ZB = fn( $u = 1 ) => mytn_pz_meta( $u ); $Z = function ( $x, $u = 1 ) { mytn_pz_uloz( $u, $x + mytn_pz_meta( $u ) ); };
$tu = array( 17.7, 48.3 ); $vez( 1, 'g5' ); over( 'vo vlaku zbraň nie', true, str_contains( $P( array( 'akcia' => 'zvyzva' ) ), 'pešo' ) ); $vez( 1, $tu ); $auto( 1, ...$tu ); over( 'v aute nie', true, str_contains( $P( array( 'akcia' => 'zvyzva' ) ), 'pešo' ) ); delete_user_meta( 1, 'mytn_auto' );
over( 'bez úradu zbraň nie', true, is_string( $P( array( 'akcia' => 'zvyzva' ), 2 ) ) );
over( 'zásah bez ponuky nie', true, str_contains( $P( array( 'akcia' => 'zzasah' ) ), 'iná hliadka' ) );
$zas = function ( $typ, $o = array() ) use ( $Z, $ms ) { $t = $ms(); $Z( array( 'str' => 0, 'vys' => null, 'zas' => array( 'typ' => $typ, 'cas' => $t - 1000, 'vz' => 0 ) + array_map( fn( $x ) => $t + $x, $o ) ) ); };
$strel = fn( $c, $u = 1 ) => $P( array( 'akcia' => 'zvystrel', 'ciel' => $c ), $u ); $vyp = fn( ...$o ) => $P( array( 'akcia' => 'zvypoved', 'o' => $o ) );
$zas( 'vzda' ); $r = $P( array( 'akcia' => 'zvyzva' ) ); over( 'výtržník sa vzdá', 2500, $r['vzd'] ); over( 'zadržať hneď nie', true, is_string( $P( array( 'akcia' => 'zzadrz' ) ) ) );
$d = $ZB(); $d['zas']['vzd'] -= 3000; $Z( array( 'zas' => $d['zas'] ) ); $a = $ma(); over( 'zadržanie bez výstrelu 800 €', array( 800, 800, null ), array( $P( array( 'akcia' => 'zzadrz' ) )['eur'], $ma() - $a, $ZB()['zas'] ) );
$a = $ma(); $zas( 'mieri', array( 'hr' => -5000, 'utok' => 5000, 'hrk' => 9000 ) ); $d = $ZB(); $d['zas']['vz'] = $ms() - 8000; $Z( array( 'zas' => $d['zas'] ) ); $strel( 'v' ); over( 'vyzval a výtržník mieril: zbraň odovzdaná', array( 1, 0 ), array( $ZB()['vys']['ok'], $P( array( 'akcia' => 'stav' ) )['zb']['zbran'] ) );
over( 'kým sa vyšetruje, nestrieľa', true, str_contains( $strel( 'v' ), 'odovzdaná' ) ); over( 'neúplná výpoveď nie', true, is_string( $vyp( 'vytr', 1 ) ) ); $r = $vyp( 'vytr', 1, 'strela' ); over( 'sebaobrana bez pokuty', array( 0, 1, 1, 0 ), array( $r['vina'], $r['pravda'], $r['zb']['zbran'], $a - $ma() ) );
$zas( 'strela', array( 'hr' => -9000, 'utok' => -5000, 'hrk' => 9000 ) ); $strel( 'v' ); over( 'kto už strieľa, toho netreba vyzvať', 0, $vyp( 'vytr', 0, 'strela' )['vina'] );
foreach ( array( 'koniec útoku pred 9 s ešte áno' => array( -9000, 1 ), 'pred 11 s už nie' => array( -11000, 0 ) ) as $n => $q ) { $zas( 'strela', array( 'hr' => -30000, 'utok' => -28000, 'hrk' => $q[0] ) ); $strel( 'v' ); over( $n, $q[1], $ZB()['vys']['ok'] ); }
$zas( 'mieri', array( 'hr' => -5000, 'utok' => 5000, 'hrk' => 9000 ) ); $d = $ZB(); $Z( array( 'vz' => 0 ) ); $strel( 'v' ); over( 'mieril, ale bez výzvy nie', 0, $ZB()['vys']['ok'] );
$zas( 'strela', array( 'hr' => -9000, 'utok' => -5000, 'hrk' => 9000 ) ); $strel( 'o' ); over( 'okoloidúci nikdy', 0, $ZB()['vys']['ok'] );
// hráč
$Z( array( 'vys' => null, 'str' => 0, 'vz' => 0 ) ); $hrac( 2, 17.7, 48.3, 0 ); delete_user_meta( 2, 'mytn_vezie' ); over( 'rušňovodiča v kabíne netrafí', array( 0, null ), array( $strel( 'h2' )['zasah'], $ZB()['vys'] ) );
$vez( 2, array( 17.7002, 48.3 ) ); $auto( 2, ...$tu ); $Z( array( 'str' => 0 ) ); over( 'hráča v aute netrafí', 0, $strel( 'h2' )['zasah'] ); delete_user_meta( 2, 'mytn_auto' ); $vez( 2, array( 17.71, 48.3 ) ); $Z( array( 'str' => 0 ) ); over( 'z diaľky netrafí', 0, $strel( 'h2' )['zasah'] );
$vez( 2, array( 17.7002, 48.3 ) ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 1000000 WHERE user_id IN (1, 2)' ); $Z( array( 'str' => 0 ) ); $r = $strel( 'h2' ); over( 'pešieho zasiahne, o nič nepríde a dostane správu', array( 1, 0, 1000000, 'polzasah' ), array( $r['zasah'], $ZB()['vys']['ok'], $ma( 2 ), $wpdb->get_var( 'SELECT typ FROM wp_mytn_spravy WHERE komu = 2 ORDER BY id DESC LIMIT 1' ) ) );
$r = $vyp( 'hrac', 0, 'nic' ); over( '1. pochybenie, pravda: 40 000 €, zbraň ostáva', array( 1, 40000, 40000, 960000, 1 ), array( $r['vina'], $r['pok'], $r['plat'], $ma(), $r['zb']['zbran'] ) );
$Z( array( 'str' => 0 ) ); $r = $strel( 'h2' ); over( 'desať minút je chránený', array( 0, 1, null ), array( $r['zasah'], $r['chran'], $ZB()['vys'] ) ); $U3 = array( 'akcia' => 'zvystrel', 'ciel' => 'h2' ); $vez( 3, $tu ); over( 'aj pred iným policajtom', 0, $P( $U3, 3 )['zasah'] );
$chyba = function ( $o ) use ( $zas, $strel, $vyp ) { $zas( 'vzda' ); $strel( 'o' ); return $vyp( ...$o ); };
$r = $chyba( array( 'vytr', 1, 'strela' ) ); over( '2. pochybenie, klamstvo: 120 000 € a 24 h bez zbrane', array( 120000, 840000, 0, 86400000 ), array( $r['pok'], $ma(), $r['zb']['zbran'], $r['zb']['bez'] ) ); over( 'bez zbrane ostatná práca ide', true, is_array( $P( array( 'akcia' => 'nehody' ) ) ) ); over( 'zbraň nie', true, str_contains( $P( array( 'akcia' => 'zvyzva' ) ), 'vrátia' ) );
$Z( array( 'bez' => 0 ) ); $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 60000 WHERE user_id = 1' ); $r = $chyba( array( 'okolo', 0, 'nic' ) ); over( '3. pochybenie: 160 000 €, zaplatí, čo má, a 7 dní nepracuje', array( 160000, 60000, 100000, 604800000, 0 ), array( $r['pok'], $r['plat'], $r['zb']['dlh'], $r['zb']['zak'], $ma() ) );
over( 'zákaz platí na prácu, misie aj auto, úrad ostáva', array( true, true, false, true ), array( str_contains( $P( array( 'akcia' => 'nehody' ) ), 'zakázanú' ), str_contains( $P( array( 'akcia' => 'mstart', 'id' => 'hpol2' ) ), 'zakázanú' ), mytn_pol_smie( 1 ), mytn_urad_ma( 1 ) ) ); $auto( 1, ...$tu ); over( 'policajné auto nie', 8, json_decode( get_user_meta( 1, 'mytn_auto', true ), true )['k'] ); delete_user_meta( 1, 'mytn_auto' );
over( 'skúška až po zákaze', true, is_string( $P( array( 'akcia' => 'zskuska' ) ) ) ); $Z( array( 'zak' => $ms() - 1 ) ); over( 'bez skúšky späť nie', true, str_contains( $P( array( 'akcia' => 'nehody' ) ), 'skúške' ) );
$odp = function ( $k ) use ( $P, $ZB ) { $P( array( 'akcia' => 'zskuska' ) ); $o = array_map( fn( $q ) => array_search( 0, $q[1], true ), $ZB()['ot'] ); $o[0] = ( $o[0] + $k ) % 3; return $P( array( 'akcia' => 'zskuska', 'o' => $o ) ); }; over( 'skúška: omyl nie, bez omylu späť v službe', array( 0, 1, true ), array( $odp( 1 )['dobre'], $odp( 0 )['dobre'], mytn_pol_smie( 1 ) ) );
$vez( 1, $tu ); $d = mytn_pol_meta( 1 ); $d['n'] = array(); $d['k'] = array(); $e = mytn_pol_odmena( 1, $d, 'nehoda', 'x', 'Skúška', 1, $ms() ); over( 'nedoplatok sa strhne z odmeny', array( 3000, 0, 97000 ), array( $e, $ma(), $ZB()['dlh'] ) );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 1000000 WHERE user_id = 1' ); $r = $chyba( array( 'okolo', 0, 'nic' ) ); over( '4. pochybenie: 30 dní', array( 160000, 2592000000 ), array( $r['pok'], $r['zb']['zak'] ) ); $e = mytn_pz_odpust( 1, true ); over( 'správca vráti pokutu a zruší zákaz', array( 160000, 1000000, 97000, true, 3 ), array( $e, $ma(), $ZB()['dlh'], mytn_pol_smie( 1 ), count( $ZB()['ch'] ) ) );
$d = $ZB(); foreach ( $d['ch'] as &$c ) { $c['t'] -= 2592000001; } unset( $c ); $Z( array( 'ch' => $d['ch'] ) ); $r = $chyba( array( 'okolo', 0, 'nic' ) ); over( 'po 30 dňoch sa ráta odznova', array( 1, 40000 ), array( $r['por'], $r['pok'] ) );
$zas( 'vzda' ); $strel( 'o' ); $d = $ZB(); $d['vys']['cas'] -= 700000; $Z( array( 'vys' => $d['vys'] ) ); over( 'vyšetrovaniu sa nedá vyhnúť', true, str_contains( $P( array( 'akcia' => 'nehody' ) ), 'vyšetrovaniu' ) );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
