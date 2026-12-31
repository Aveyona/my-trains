<?php
// Priemyselné podniky hráčov na serveri: zoznam, kúpa, strop, zárobok cez skutočnú misiu (živý hráč dvakrát, vlastná jazda základ), zásoba, predaj, správca a depo so živým hráčom. php tools/skusky/priemysel.php
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
require __DIR__ . '/server-zaklad.php';
$wpdb->query( 'CREATE UNIQUE INDEX s1 ON wp_mytn_priemysel (podnik, user_id)' ); $wpdb->query( 'CREATE UNIQUE INDEX s2 ON wp_mytn_priemysel_jazdy (misia, podnik, user_id)' ); $wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_prm_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$nast = fn( $u, $e ) => $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = $e WHERE user_id = $u" );
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 5000000, xp = 100000, misie = 100 WHERE user_id = $u" ); }
$L = mytn_prm_miesta(); $men = array_column( $st, 0 ); $D = mytn_prm_data();
over( 'podnikov je 18 a všetky stanice sú v sieti', array( 18, array() ), array( count( $L ), array_values( array_diff( array_column( $L, 'st' ), $men ) ) ) );
over( 'každý tovar má vozne', array(), array_values( array_diff( array_merge( ...array_values( array_map( fn( $p ) => array_merge( $p['dnu'], $p['von'] ), $L ) ) ), array_keys( $D['voz'] ) ) ) );
$k = array( 'akcia' => 'kup', 'podnik' => 'podbrezova', 'cena' => 800000 );
over( 'iná cena', true, str_contains( $P( array( 'cena' => 1 ) + $k ), 'Potvrď' ) );
over( 'neznámy podnik', 'Tento podnik nie je v ponuke.', $P( array( 'podnik' => 'x' ) + $k ) );
$moj = fn( $r, $id = 'podbrezova' ) => array_column( $r['p'], null, 'id' )[ $id ];
$r = $P( $k ); over( 'kúpa: 3 vlaky v zásobe a 800 000 €', array( true, 3, 4200000 ), array( $moj( $r )['ja'], $moj( $r )['z'], $ma() ) );
over( 'druhýkrát ten istý podnik nekúpim', array( 'Tento podnik je už tvoj.', 4200000 ), array( $P( $k ), $ma() ) );
$P( array( 'akcia' => 'kup', 'podnik' => 'ladce', 'cena' => 250000 ) ); $P( array( 'akcia' => 'kup', 'podnik' => 'zirany', 'cena' => 100000 ) );
// počet podnikov nie je obmedzený (ani keď je v nastaveniach starý strop): hráč 4 skúpi všetkých 18
$OPT['mytn_priemysel_nast'] = array( 'najviac' => 3 ); $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES (4, '{}')" ); $nast( 4, 9000000 ); $x = array(); foreach ( $L as $i => $q ) { $x[] = is_array( $P( array( 'akcia' => 'kup', 'podnik' => $i, 'cena' => $q['cena'] ), 4 ) ); }
over( 'jeden hráč kúpi všetky podniky', array( 18, 9000000 - array_sum( array_column( $L, 'cena' ) ) ), array( count( array_filter( $x ) ), $ma( 4 ) ) ); over( 'každý podnik má opis', array(), array_keys( array_filter( $L, fn( $q ) => mb_strlen( $q['co'] ?? '' ) < 60 ) ) );
$wpdb->query( 'DELETE FROM wp_mytn_priemysel WHERE user_id = 4' ); unset( $OPT['mytn_priemysel_nast'] );
$z = fn( $n ) => array_search( $n, $men, true ); $t = fn( $co ) => array_search( $co, array_keys( $D['voz'] ), true );
over( 'údaj do misie', array( array( 'pm' => $t( 'šrot' ) . ':podbrezova' ), array( 'pm' => $t( 'oceľové rúry' ) . ':podbrezova' ), array( 'pm' => $t( 'kontajnery' ) . ':dstreda' ), array(), array(), array() ), array( mytn_prm_misia( 'naklad', 'šrot', $z( 'Galanta' ), $z( 'Podbrezová' ) ), mytn_prm_misia( 'naklad', 'oceľové rúry', $z( 'Podbrezová' ), $z( 'Štrba' ) ), mytn_prm_misia( 'naklad', 'kontajnery', $z( 'Štrba' ), $z( 'Dunajská Streda' ) ), mytn_prm_misia( 'naklad', 'šrot', $z( 'Podbrezová' ), $z( 'Galanta' ) ), mytn_prm_misia( 'osobak', 'šrot', $z( 'Galanta' ), $z( 'Podbrezová' ) ), mytn_prm_misia( 'naklad', 'obilie', $z( 'Galanta' ), $z( 'Podbrezová' ) ) ) );

foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => $u, 'druh' => 'naklad', 'zac' => 1, 'ciel' => 2, 'km' => 5, 'plan' => 0, 'start' => 0, 'koniec' => 1000, 'peniaze' => 0, 'xp' => 0, 'gvd' => 0, 'data' => '{}', 'stav' => 'hotova' ) ); }
$jazda = function ( $u, $voz, $prace = 2, $zo = 'Brezno', $do = 'Podbrezová', $co = 'šrot' ) use ( $wpdb, $st, $z ) {
	$GLOBALS['UID'] = $u; $c = $z( $do ); $r = rest( array( 'akcia' => 'prijat', 'druh' => 'naklad', 'zac' => $z( $zo ), 'ciel' => $c, 'co' => $co, 'plan' => time() * 1000 + 3600000 ) );
	if ( is_wp_error( $r ) ) { return $r->m; }
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = 1000 WHERE id = ' . $r['id'] ); $GLOBALS['dl'] = strlen( $wpdb->get_var( 'SELECT data FROM wp_mytn_misie WHERE id = ' . $r['id'] ) );
	$wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0, 'voz' => $voz ) ), 'cas' => time() * 1000 ) );
	$h = rest( array( 'akcia' => 'hotovo', 'id' => $r['id'], 'prace' => $prace ) ); return is_wp_error( $h ) ? $h->m : $h;
};
$bez = fn( $r ) => is_array( $r ) ? $r['priemysel'] : $r;
$e = $ma(); $r = $jazda( 2, array( 'EAN' ) );
over( 'živý hráč: majiteľ dostane 2 × 8 000 a rušňovodič 10 %', array( 16000, array( array( 'Oceliareň a rúrovňa Podbrezová', false, 16000 ) ), true ), is_array( $r ) && $r['priemysel'] ? array( $ma() - $e, $r['priemysel']['p'], $r['priemysel']['pr'] > 0 && abs( $r['priemysel']['pr'] - $r['peniaze'] / 10 ) <= 1 ) : $r );
over( 'údaj misie sa zmestí do stĺpca', true, $dl < 130 );
$e = $ma(); over( 'zlé vozne a nedokončená nakládka nič', array( null, null, 0 ), array( $bez( $jazda( 2, array( 'FAL' ) ) ), $bez( $jazda( 2, array( 'EAN' ), 1 ) ), $ma() - $e ) );
$r = $bez( $jazda( 1, array( 'EAD' ) ) ); over( 'vlastná jazda: základ 8 000', array( true, 8000 ), array_slice( $r['p'][0] ?? array( 0 ), 1 ) );
$OPT['mytn_biznis_nast'] = array( 'nasob' => 300 ); $r = $bez( $jazda( 3, array( 'EAD' ) ) ); over( 'správca nastaví trojnásobok', 24000, $r['p'][0][2] ?? $r ); unset( $OPT['mytn_biznis_nast'] );
over( 'štvrtý vlak: miesto už nie je', null, $bez( $jazda( 2, array( 'EAN' ) ) ) );
$s = $moj( mytn_prm_stav( 1 ) ); over( 'stav: zarobené, vlaky, zásoba a posledné jazdy', array( 48000, 3, 0, 3 ), array( $s['zar'], $s['vlaky'], $s['z'], count( $s['j'] ) ) );
over( 'cudzí hráč nevidí zárobky', false, isset( $moj( mytn_prm_stav( 2 ) )['zar'] ) );
$B = mytn_biznis( 1 ); $F = array_sum( array_map( fn( $q ) => 'bpriemysel' === $q[1] ? $q[2] : 0, $B['fin']['p'] ) );
over( 'Môj biznis: podniky, dnešný príjem a graf', array( 3, 48000, 48000, 200 ), array( count( array_filter( $B['maj'], fn( $q ) => 'priemysel' === $q['k'] ) ), end( $B['dni'] )[6], $F, $B['nasob'] ) );
$wpdb->query( "UPDATE wp_mytn_priemysel SET od = od - 28800 WHERE podnik = 'podbrezova'" ); over( 'po 8 hodinách pribudne jeden vlak', 1, $moj( mytn_prm_stav( 1 ) )['z'] );
over( 'cudzí podnik nepredám', 'Tento podnik ti nepatrí.', $P( array( 'akcia' => 'predaj', 'podnik' => 'podbrezova', 'cena' => 400000 ), 2 ) );
$e = $ma(); $P( array( 'akcia' => 'predaj', 'podnik' => 'podbrezova', 'cena' => 400000 ) ); over( 'predaj vráti polovicu', array( 400000, null ), array( $ma() - $e, mytn_prm_riadok( 'podbrezova', 1 ) ) );
over( 'správca: prevod a odobratie s náhradou', array( true, array( true, 250000 ), null ), array( mytn_prm_admin_prevod( 'ladce', 1, 3 ), mytn_prm_admin_odober( 'ladce', 3, true ), mytn_prm_riadok( 'ladce', 3 ) ) );
// viac majiteľov toho istého podniku: hráči 1 a 2 vlastnia Žirany, každý má svoju zásobu a zárobok
$kz = array( 'akcia' => 'kup', 'podnik' => 'zirany', 'cena' => 100000 ); $nast( 2, 1000000 ); $r = $P( $kz, 2 );
over( 'druhý hráč si kúpi ten istý podnik a vidí oboch majiteľov', array( 900000, array( array( 'Hráč 1', false ), array( 'Hráč 2', true ) ), 3 ), is_array( $r ) ? array( $ma( 2 ), $moj( $r, 'zirany' )['v'], $moj( $r, 'zirany' )['z'] ) : $r );
foreach ( array( 2, 3, 3, 3, 3 ) as $u ) { $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => $u, 'druh' => 'naklad', 'zac' => 1, 'ciel' => 2, 'km' => 5, 'plan' => 0, 'start' => 0, 'koniec' => 1000, 'peniaze' => 0, 'xp' => 0, 'gvd' => 0, 'data' => '{}', 'stav' => 'hotova' ) ); }
$zv = $L['zirany']; $zj = fn( $u ) => $jazda( $u, array_map( fn( $v ) => $v . 'X', explode( '|', $D['voz'][ $zv['von'][0] ] ) ), 2, $zv['st'], 'Lužianky', $zv['von'][0] );
$e1 = $ma(); $e2 = $ma( 2 ); $r = $zj( 3 ); over( 'cudzí vlak zaplatí obom dvojnásobok', array( 3000, 3000 ), array( $ma() - $e1, $ma( 2 ) - $e2 ) );
$e1 = $ma(); $r = $zj( 2 ); over( 'jazda spolumajiteľa: jemu základ, druhému dvojnásobok', array( array( 3000, false ), array( 1500, true ) ), array( array( $ma() - $e1, $r['priemysel']['p'][0][1] ), array( $r['priemysel']['p'][1][2] ?? 0, $r['priemysel']['p'][1][1] ?? 0 ) ) );
$zj( 3 ); $e1 = $ma(); $e2 = $ma( 2 ); $r = $zj( 3 ); over( 'každému sa platia najviac 3 vlaky, štvrtý nikomu', array( 0, 0, null ), array( $ma() - $e1, $ma( 2 ) - $e2, $r['priemysel'] ) );
over( 'prevod na hráča, ktorý podnik už má, nejde', array( false, 2 ), array( mytn_prm_admin_prevod( 'zirany', 1, 2 ), count( mytn_prm_riadky( 'zirany' )['zirany'] ) ) );
$P( array( 'akcia' => 'predaj', 'podnik' => 'zirany', 'cena' => 50000 ), 2 ); over( 'predaj sa druhého majiteľa netýka', array( null, 3, 9000 ), array( mytn_prm_riadok( 'zirany', 2 ), (int) mytn_prm_riadok( 'zirany', 1 )->vlaky, (int) mytn_prm_riadok( 'zirany', 1 )->zar ) );
// meniareň: platí vlak s elektrickým rušňom, ktorého trasa vedie cez Kráľovu Lehotu
$P( array( 'akcia' => 'kup', 'podnik' => 'menaren', 'cena' => 200000 ) ); $kl = fn( $rus, $a, $b ) => mytn_prm_prud( $rus, $z( $a ), $z( $b ) );
over( 'elektrický rušeň cez stanicu, začiatok aj koniec v nej', array_fill( 0, 4, array( 'menaren' ) ), array( $kl( '350', 'Liptovský Mikuláš', 'Štrba' ), $kl( '1932q12ab', 'Poprad-Tatry', 'Žilina osobná stanica' ), $kl( '163', 'Kráľova Lehota', 'Štrba' ), $kl( '131', 'Východná', 'Kráľova Lehota' ) ) );
over( 'naftový rušeň, iná trať, pred stanicou', array( array(), array(), array() ), array( $kl( '754', 'Liptovský Mikuláš', 'Štrba' ), $kl( '350', 'Žilina osobná stanica', 'Vrútky' ), $kl( '350', 'Východná', 'Štrba' ) ) );
over( 'zoznam elektrických rušňov sedí s hrou', array(), array_filter( MYTN_PRM_EL, fn( $e ) => preg_match( "/\b$e: \[([0-9, ]+)\]/", file_get_contents( __DIR__ . '/../../src/napatie.js' ), $q ) && ! in_array( '1', explode( ', ', $q[1] ), true ) ) );
$elj = function ( $u, $rus, $bez = array() ) use ( $wpdb, $st, $z ) {
	$GLOBALS['UID'] = $u; $c = $z( 'Štrba' ); $r = rest( array( 'akcia' => 'prijat', 'druh' => 'osobak', 'zac' => $z( 'Liptovský Mikuláš' ), 'ciel' => $c, 'plan' => time() * 1000 + 3600000 ) ); if ( is_wp_error( $r ) ) { return $r->m; }
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = 1000 WHERE id = ' . $r['id'] ); $wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0, 'rus' => $rus, 'voz' => array( 'B' ) ) ), 'cas' => time() * 1000 ) );
	$h = rest( array( 'akcia' => 'hotovo', 'id' => $r['id'], 'prace' => 0 ) ); return is_wp_error( $h ) ? $h->m : $h['priemysel'];
};
over( 'meniareň: vlastná jazda 2 400, naftou nič, iný hráč dvojnásobok bez príplatku za náklad', array( array( 'p' => array( array( 'Meniareň Kráľova Lehota', true, 2400 ) ), 'pr' => 0 ), null, array( 'p' => array( array( 'Meniareň Kráľova Lehota', false, 4800 ) ), 'pr' => 0 ) ), array( $elj( 1, '350' ), $elj( 1, '754' ), $elj( 2, '163' ) ) );
// Traťové dielne: servisný vlak zo stanice alebo do nej, aj misie z dielní; iný vlak nič
$sv = fn( $d, $vl, $a, $b ) => mytn_prm_servis( $d, $vl, $z( $a ), $z( $b ) );
over( 'dielne: komu platí', array( array( 'rampova' ), array( 'rampova' ), array( 'rampova' ), array(), array(), array() ), array( $sv( 'servis', '', 'Košice', 'Kysak' ), $sv( 'servis', '', 'Kysak', 'Košice' ), $sv( 'naklad', 'hram1', 'Košice', 'Spišské Vlachy' ), $sv( 'servis', '', 'Kysak', 'Margecany' ), $sv( 'naklad', '', 'Košice', 'Kysak' ), $sv( 'naklad', 'hmon1', 'Košice', 'Kysak' ) ) );
$nast( 1, 1000000 ); over( 'kúpa dielní', true, is_array( $P( array( 'akcia' => 'kup', 'podnik' => 'rampova', 'cena' => 300000 ) ) ) );
$dj = fn( $u, $druh, $a, $b, $vl = '' ) => mytn_prm_odviezol( $u, (object) array( 'id' => 9000 + random_int( 1, 99999 ), 'druh' => $druh, 'zac' => $z( $a ), 'ciel' => $z( $b ) ), array( 'vl' => $vl ), true, 1000 );
over( 'dielne: vlastný servisný vlak 3 500, cudzí dvojnásobok bez príplatku, tretí ešte áno, štvrtý nie', array( 3500, 7000, 0, 7000, null ), array( ( $a1 = $dj( 1, 'servis', 'Košice', 'Kysak' ) )['p'][0][2] ?? $a1, ( $a2 = $dj( 2, 'servis', 'Kysak', 'Košice' ) )['p'][0][2] ?? $a2, $a2['pr'] ?? $a2, ( $a3 = $dj( 2, 'naklad', 'Košice', 'Krásna nad Hornádom', 'hram3' ) )['p'][0][2] ?? $a3, $dj( 2, 'servis', 'Košice', 'Kysak' ) ) );
$wpdb->query( 'DROP TABLE wp_mytn_priemysel' ); $r = $P( $k, 3 ); over( 'chýbajúca tabuľka sa pri kúpe vytvorí sama', true, is_array( $r ) ? $moj( $r )['ja'] : $r );
$OPT['mytn_priemysel_nast'] = array( 'zap' => 0 ); over( 'vypnutý predaj', true, str_contains( $P( array( 'podnik' => 'ladce' ) + $k ), 'vypnuté' ) );

echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
