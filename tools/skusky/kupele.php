<?php
// Kúpele Korytnica na serveri: vypnuté, kúpa s rušňom, zárobok cez skutočnú misiu (denný strop, iný hráč vo vlaku, zlé vozne a trasa), predaj, správca, Môj biznis. php tools/skusky/kupele.php, sekunda.
// Kým stanice a rušne Korytničky nie sú v hre, skúška si ich doplní do dočasnej kópie údajov, súbory hry nemení. S parametrom beží bez staníc.
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
function user_can() { return false; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
$bez = ! empty( $argv[1] );
$hra = dirname( __DIR__, 2 ) . '/';
$tmp = sys_get_temp_dir() . '/mytn-kupele-' . getmypid() . '/';
foreach ( array( '', 'assets', 'assets/siet', 'data' ) as $d ) {
	mkdir( $tmp . $d, 0777, true );
	foreach ( array_diff( scandir( $hra . $d ), array( '.', '..', '.git', 'node_modules' ) ) as $f ) {
		if ( ! in_array( trim( "$d/$f", '/' ), array( 'assets', 'assets/siet', 'data', 'assets/siet/index.json', 'data/cennik.json' ), true ) ) { symlink( "$hra$d/$f", "$tmp$d/$f" ); }
	}
}
register_shutdown_function( fn() => exec( 'rm -rf ' . escapeshellarg( $tmp ) ) );
$z = json_decode( file_get_contents( $hra . 'data/misie-korytnica.json' ), true );
$S = json_decode( file_get_contents( $hra . 'assets/siet/index.json' ), true );
$mena = array_unique( array_filter( array_merge( array_column( $z['hlavne'], 'zac' ), array_column( $z['hlavne'], 'ciel' ), array_column( $z['bocne'], 'stan' ) ) ) );
$chyba = array_diff( $mena, array_column( $S['st'], 0 ) );
if ( $bez ) { $S['st'] = array_values( array_filter( $S['st'], fn( $s ) => ! in_array( $s[0], $mena, true ) ) ); } else { foreach ( $chyba as $n ) { $S['st'][] = array( $n ) + $S['st'][0]; } }
file_put_contents( $tmp . 'assets/siet/index.json', json_encode( $S ) );
$C = json_decode( file_get_contents( $hra . 'data/cennik.json' ), true );
foreach ( array( 'u37', 't47' ) as $r ) { $C['r'][ $r ] ??= $C['r']['3202']; }
file_put_contents( $tmp . 'data/cennik.json', json_encode( $C ) );
define( 'MYTN_DIR', $tmp );
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/vezie.php';
$wpdb->query( 'CREATE UNIQUE INDEX k1 ON wp_mytn_kupele (user_id)' ); $wpdb->query( 'CREATE UNIQUE INDEX p2 ON wp_mytn_pohyby (raz)' );
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_usermeta (user_id INTEGER, meta_key TEXT, meta_value TEXT)' );
$vezie = function ( $k, $now ) use ( $wpdb ) { $wpdb->query( 'DELETE FROM wp_usermeta' ); $wpdb->insert( 'wp_usermeta', array( 'user_id' => 3, 'meta_key' => 'mytn_vezie', 'meta_value' => json_encode( array( 'k' => $k, 'cas' => $now + 60000 ) ) ) ); };
$P  = function ( $b, $u = 1 ) { $GLOBALS['UID'] = $u; $r = mytn_kup_rest( new WP_REST_Request( $b ) ); return is_wp_error( $r ) ? $r->m : $r; };
$ma = fn( $u = 1 ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
$ks = fn( $u ) => (int) $wpdb->get_var( "SELECT COUNT(*) FROM wp_mytn_garaz WHERE user_id = $u AND typ = 'u37'" );
foreach ( array( 1, 2, 3 ) as $u ) { $wpdb->query( "INSERT OR IGNORE INTO wp_mytn_profil (user_id, druhy) VALUES ($u, '{}')" ); $wpdb->query( "UPDATE wp_mytn_profil SET peniaze = 2000000, xp = 100000, misie = 100 WHERE user_id = $u" ); }
foreach ( array( 1, 1, 1, 2, 2, 2 ) as $u ) { $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => $u, 'druh' => 'naklad', 'zac' => 1, 'ciel' => 2, 'km' => 5, 'plan' => 0, 'start' => 0, 'koniec' => 1000, 'peniaze' => 0, 'xp' => 0, 'gvd' => 0, 'data' => '{}', 'stav' => 'hotova' ) ); } // oprávnenie na nákladné vlaky
$k = array( 'akcia' => 'kup', 'cena' => 500000 );
update_option( 'mytn_korytnica_zap', 0 ); // v hre je zapnutá
over( 'vypnuté: nič nevidno, nedá sa kúpiť', array( array(), 'Kúpele Korytnica teraz nie sú v ponuke.' ), array( $P( array( 'akcia' => 'stav' ) )['p'], $P( $k ) ) );
update_option( 'mytn_korytnica_zap', 1 );
if ( $bez ) {
	over( 'zapnuté bez trate: ešte sa nepredávajú', array( array(), 'Kúpele Korytnica teraz nie sú v ponuke.' ), array( $P( array( 'akcia' => 'stav' ) )['p'], $P( $k ) ) );
	exit( $zle ? 1 : 0 );
}
/** celá jazda cez server: prijatie a dokončenie; $voz = súprava, ktorú hlási hra */
$jazda = function ( $druh, $z, $c, $co, $voz, $prace = 2, $u = 1 ) use ( $wpdb ) {
	$GLOBALS['UID'] = $u; $r = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $druh, 'zac' => mytn_stanica_index( $z ), 'ciel' => mytn_stanica_index( $c ), 'co' => $co, 'plan' => time() * 1000 + 9e6 ) ); if ( is_wp_error( $r ) ) { return $r->m; }
	$wpdb->query( "DELETE FROM wp_mytn_hraci WHERE user_id = $u" ); $s = mytn_stanice_siet()[ mytn_stanica_index( $c ) ];
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'cas' => (int) ( microtime( true ) * 1000 ), 'rezim' => 'online', 'data' => json_encode( array( 'x' => $s[1] / 1e7, 'y' => $s[2] / 1e7, 'voz' => $voz ) ) ) );
	$wpdb->query( 'UPDATE wp_mytn_misie SET start = start - 90000000 WHERE id = ' . (int) $r['id'] ); $wpdb->query( "UPDATE wp_mytn_misie SET trasa = '" . json_encode( array( $s[1] / 1e7, $s[2] / 1e7, (int) ( microtime( true ) * 1000 ), 23.4, 0, 0, 0, 0, 0 ) ) . "' WHERE id = " . (int) $r['id'] ); // cesta, ktorú videl server
	$h = rest( array( 'akcia' => 'hotovo', 'id' => $r['id'], 'prace' => $prace ) ); return is_wp_error( $h ) ? $h->m : $h;
};
$voda = fn( $voz = array( 'u37', 'KOZ' ), $pr = 2, $u = 1 ) => $jazda( 'naklad', MYTN_KUP_ST, MYTN_KUP_RK, 'minerálna voda', $voz, $pr, $u );
$host = fn( $voz = array( 'u37', 'KOB' ), $z = MYTN_KUP_RK, $c = MYTN_KUP_ST ) => $jazda( 'osobak', $z, $c, '', $voz, 0 );
$dost = fn( $r ) => is_array( $r ) ? ( $r['kupele']['eur'] ?? null ) : $r;
over( 'bez kúpeľov jazda nič nezarobí', null, $dost( $host() ) );
over( 'zlá cena a málo peňazí', array( true, 'Na účte nemáš dosť peňazí.' ), array( str_contains( $P( array( 'akcia' => 'kup', 'cena' => 1 ) ), 'Potvrď kúpu znova' ), ( function () use ( $P, $k, $wpdb ) { $wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 10 WHERE user_id = 3' ); return $P( $k, 3 ); } )() ) );
$e = $ma(); $r = $P( $k );
over( 'kúpa: cena, rušeň, zámok misií a majiteľ', array( 500000, 1, array( 'zap' => 1, 'ma' => 1 ), array( array( 'Hráč 1', true ) ), 250000 ), is_array( $r ) ? array( $e - $ma(), $ks( 1 ), $r['korytnica'], $r['p'][0]['v'], $r['p'][0]['vykup'] ) : $r );
$e = $ma(); over( 'druhýkrát sa kúpiť nedajú', array( 'Kúpele sú už tvoje.', 0 ), array( $P( $k ), $e - $ma() ) );
$r = $P( $k, 2 ); over( 'druhý hráč si ich kúpi tiež', array( array( 'Hráč 1', false ), array( 'Hráč 2', true ) ), is_array( $r ) ? $r['p'][0]['v'] : $r );
over( 'podniky sa tým nemenia', 0, count( mytn_prm_prehlad() ) );
$r = $voda(); over( 'voda 4 500 €', array( 4500, 0, 1, 3 ), is_array( $r ) ? array( $r['kupele']['eur'], $r['kupele']['ziv'], $r['kupele']['kolko'], $r['kupele']['z'] ) : $r );
over( 'nevyložený vlak, zlé vozne, iný smer a iný tovar nič', array( null, null, null, null ), array( $dost( $voda( array( 'u37', 'KOZ' ), 1 ) ), $dost( $voda( array( 'u37', 'KOB' ) ) ), $dost( $host( array( 'u37', 'KOB' ), MYTN_KUP_ST, MYTN_KUP_RK ) ), $dost( $jazda( 'naklad', MYTN_KUP_ST, MYTN_KUP_RK, 'drevo', array( 'KOZ' ) ) ) ) );
$now = (int) ( microtime( true ) * 1000 ); $vezie( 'h1', $now );
$r = $voda(); over( 'iný hráč vo vlaku: dvojnásobok', array( 9000, 1 ), is_array( $r ) ? array( $r['kupele']['eur'], $r['kupele']['ziv'] ) : $r );
$OPT['mytn_testeri'] = array( 3 ); over( 'skúšobný účet dvojnásobok nedá', 0, mytn_kup_zivy( 1, $now ) ); $OPT['mytn_testeri'] = array();
$vezie( 'h2', $now ); over( 'hráč v cudzom vlaku sa neráta', 0, mytn_kup_zivy( 1, $now ) );
foreach ( array( 'strelec' => 2, 'vypravca' => 0 ) as $rola => $cak ) { foreach ( array( 1 => 2, 2 => 1 ) as $a => $b ) { mytn_spol_uloz( $a, array( 's' => $b, 'vodic' => 1, 'rola' => $rola, 'od' => $now, 'cis' => 5, 'st' => array(), 'voz' => 0 ) ); } $wpdb->query( 'DELETE FROM wp_mytn_hraci WHERE user_id = 2' ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 2, 'cas' => $now, 'rezim' => 'online', 'data' => '{}' ) ); over( "druhý z dvojice: $rola", $cak, mytn_kup_zivy( 1, $now ) ); }
delete_user_meta( 1, 'mytn_spol' ); delete_user_meta( 2, 'mytn_spol' );
$voda(); $e = (int) mytn_kup_riadok( 1 )->zar; $r = $voda(); over( 'štvrtá voda v ten deň nič', array( 0, 3, $e ), is_array( $r ) ? array( $r['kupele']['eur'], $r['kupele']['kolko'], (int) mytn_kup_riadok( 1 )->zar ) : $r );
over( 'hostia majú vlastný počet, oba druhy vozňov', array( 1500, 1500 ), array( $dost( $host() ), $dost( $host( array( 't47', 'KBA' ) ) ) ) );
over( 'cudzí majiteľ z toho nemá nič', 0, (int) mytn_kup_riadok( 2 )->zar );
$s = $P( array( 'akcia' => 'stav' ) )['p'][0]; over( 'stav: zarobené a dnešné vlaky', array( 21000, 5, array( 'voda' => 3, 'hostia' => 2 ) ), array( $s['zar'], $s['vlaky'], $s['dnes'] ) );
$B = mytn_biznis( 1 ); over( 'Môj biznis: majetok, dnešný príjem a graf', array( 1, 21000, 21000 ), array( count( array_filter( $B['maj'], fn( $q ) => 'kupele' === $q['k'] ) ), end( $B['dni'] )[7], array_sum( array_map( fn( $q ) => 'bkupele' === $q[1] ? $q[2] : 0, $B['fin']['p'] ) ) ) );
$wpdb->query( "UPDATE wp_mytn_kupele SET den = '2026-01-01'" ); over( 'na druhý deň zarába znova a počíta od jednej', array( 4500, 1, 0 ), ( function () use ( $voda ) { $r = $voda(); return is_array( $r ) ? array( $r['kupele']['eur'], $r['kupele']['kolko'], (int) mytn_kup_riadok( 1 )->hostia ) : $r; } )() );
$e = $ma(); $r = $P( array( 'akcia' => 'predaj', 'cena' => 250000 ) ); over( 'predaj vráti polovicu, trať sa zatvorí, rušeň ostane', array( 250000, 0, 1, 'Kúpele ti nepatria.' ), is_array( $r ) ? array( $ma() - $e, $r['korytnica']['ma'], $ks( 1 ), $P( array( 'akcia' => 'predaj', 'cena' => 250000 ) ) ) : $r );
$wpdb->query( 'UPDATE wp_mytn_profil SET peniaze = 2000000 WHERE user_id = 1' ); $P( $k ); over( 'nová kúpa druhý rušeň nedá', 1, $ks( 1 ) );
over( 'správca: prevod len na hráča bez kúpeľov, s rušňom', array( false, true, 1, null ), array( mytn_kup_admin_prevod( 1, 2 ), mytn_kup_admin_prevod( 1, 3 ), $ks( 3 ), mytn_kup_riadok( 1 ) ) );
over( 'správca: odobratie s náhradou', array( true, 500000 ), mytn_kup_admin_odober( 3, true ) );
update_option( 'mytn_korytnica_zap', 0 ); $s = $P( array( 'akcia' => 'stav' ), 2 ); over( 'po vypnutí majiteľovi ostanú, nezarábajú a dajú sa predať', array( 1, 0, 'Takúto misiu server nepozná.', true ), array( count( $s['p'] ), $s['zap'], $dost( $voda( array( 'u37', 'KOZ' ), 2, 2 ) ), is_array( $P( array( 'akcia' => 'predaj', 'cena' => 250000 ), 2 ) ) ) );
exec( escapeshellarg( PHP_BINARY ) . ' ' . escapeshellarg( __FILE__ ) . ' bez', $x, $n ); over( 'beh bez staníc Korytničky', 0, $n );
echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
