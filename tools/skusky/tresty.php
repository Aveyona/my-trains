<?php
/**
 * Tresty za zavinené nehody na skutočnom kóde servera: pokuta, XP, trestné body, pozastavený preukaz, mazanie bodov a uložené oprávnenia.
 * Spustenie z priečinka my-trains: php tools/skusky/tresty.php (treba pdo_sqlite)
 */
require __DIR__ . '/server-zaklad.php';
function mytn_server_ohlas() {}
update_option( 'mytn_psych_nast', array( 'pov' => 0 ) ); // povinné vyšetrenie po 12 bodoch skúša psychiatria.php, tu len samotné tresty
$teraz = fn() => (int) round( microtime( true ) * 1000 );
function novy( $eur = 100000, $xp = 5000 ) {
	global $wpdb, $META, $teraz;
	unset( $META[1] );
	foreach ( array( 'profil', 'misie', 'hraci', 'havarie' ) as $t ) { $wpdb->query( "DELETE FROM wp_mytn_$t" ); }
	$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => 1, 'xp' => $xp, 'peniaze' => $eur, 'km' => 50, 'misie' => 0, 'druhy' => '{}' ) );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $teraz(), 'data' => json_encode( array( 'x' => 19.3, 'y' => 49.08, 'v' => 0 ) ) ) );
}
function zraz( $co, $huk, $brz, $utek = 0, $cer = 0 ) {
	rest( array( 'akcia' => 'zrazkazac', 'co' => $co, 'huk' => $huk, 'nad' => 0, 'cer' => $cer ) );
	return rest( array( 'akcia' => 'zrazka', 'co' => $co, 'brz' => $brz, 'utek' => $utek ) );
}
function posun_cas( $ms, $km = 0 ) { // ako keby od trestu prešiel čas a km
	global $META, $wpdb;
	$s = json_decode( $META[1]['mytn_tresty'], true );
	$s['t'] -= $ms;
	$s['nt'] -= $ms;
	$s['s'] = $s['s'] ? $s['s'] - $ms : 0;
	$META[1]['mytn_tresty'] = json_encode( $s );
	$wpdb->query( "UPDATE wp_mytn_profil SET km = km + $km" );
}
$q = fn( $r ) => array( $r['vinny'], $r['peniaze'], $r['xp'], $r['tb']['n'] ?? 0, 100000 - $r['profil']['peniaze'], 5000 - $r['profil']['xp'], $r['profil']['tresty']['b'] );
foreach ( array( 'auto' => array( 4000, 300, 3 ), 'traktor' => array( 4000, 300, 3 ), 'motorka' => array( 5000, 400, 4 ), 'nakladne' => array( 5000, 400, 4 ), 'autobus' => array( 7000, 500, 5 ), 'clovek' => array( 8000, 600, 6 ) ) as $co => $m ) {
	novy();
	over( "zavinená zrážka, $co", array( true, $m[0], $m[1], $m[2], $m[0], $m[1], $m[2] ), $q( zraz( $co, 0, 0 ) ) );
}
novy();
over( 'nezavinená zrážka', array( false, 0, 0, 0, 0, 0, 0 ), $q( zraz( 'clovek', 1, 1 ) ) );
novy();
over( 'útek pri aute', array( true, 10000, 600, 6, 10000, 600, 6 ), $q( zraz( 'auto', 1, 1, 1 ) ) );
novy();
over( 'auto po prejdení Stoj', array( true, 4000, 300, 5, 4000, 300, 5 ), $q( zraz( 'auto', 1, 1, 0, 1 ) ) );
novy( 100, 50 );
$r = zraz( 'clovek', 0, 0 );
over( 'peniaze a XP nejdú pod nulu', array( 0, 0 ), array( $r['profil']['peniaze'], $r['profil']['xp'] ) );
over( 'vymyslený druh zrážky', true, is_wp_error( rest( array( 'akcia' => 'zrazkazac', 'co' => 'vlak' ) ) ) );
// útek zavretím hry; záznam spred vyšších trestov sa netrestá
novy();
rest( array( 'akcia' => 'zrazkazac', 'co' => 'auto', 'huk' => 1, 'nad' => 0, 'cer' => 0 ) );
over( 'zavretie hry počas vyšetrovania', array( 10000, 6 ), ( fn( $r ) => array( $r['peniaze'], $r['tb']['n'] ) )( rest( array( 'akcia' => 'zrazkautek' ) ) ) );
novy();
update_user_meta( 1, 'mytn_zrazka', json_encode( array( 't' => $teraz() - 1000, 'co' => 'auto', 'huk' => 0, 'nad' => 0, 'cer' => 0 ) ) );
over( 'starý útek sa netrestá', array( 'nic' => true ), rest( array( 'akcia' => 'zrazkautek' ) ) );
// zrážka vlakov
novy();
$u = array( 'id' => 1, 'cislo' => 'Os 1', 'v' => 20, 'cervena' => true, 'bezpov' => false, 'nadrych' => 0, 'naraza' => true, 'cuval' => false, 'vystraha' => 0, 'stalPred' => false, 'brzdil' => true, 'hlasil' => 1 );
$ai = array( 'cislo' => 'Pn 2', 'naraza' => false, 'cuval' => false ) + $u;
$wpdb->insert( 'wp_mytn_havarie', array( 'a' => 1, 'b' => 0, 'cas' => $teraz(), 'stav' => 'nova', 'data' => json_encode( array( 'typ' => 'zozadu', 'hraci' => array( $u ), 'ai' => $ai ) ) ) );
$id = $wpdb->insert_id;
$r = rest( array( 'akcia' => 'vysetri', 'havaria' => $id ) );
over( 'zrážka vlakov po Stoj', array( 10000, 800, 8, 90000, 4200, 8, 1 ), array( $r['trest']['peniaze'], $r['trest']['xp'], $r['trest']['tb']['n'], $r['profil']['peniaze'], $r['profil']['xp'], $r['profil']['tresty']['b'], $r['profil']['zavinene'] ) );
$r = rest( array( 'akcia' => 'vysetri', 'havaria' => $id ) );
over( 'druhé načítanie nestrhne znova', array( 8, 90000 ), array( $r['trest']['tb']['n'], $r['profil']['peniaze'] ) );
// tá istá nehoda: vlak zrazil človeka a hneď narazil do vlaku
$r = zraz( 'clovek', 0, 0 );
over( 'druhý trest do minúty body nepridá, peniaze áno', array( 0, 8, 8000 ), array( $r['tb']['n'], $r['tb']['b'], $r['peniaze'] ) );
// 12 bodov
posun_cas( 61000 );
$r = zraz( 'autobus', 0, 0 );
over( 'preukaz pozastavený, najviac 12 bodov', array( 12, true ), array( $r['tb']['b'], abs( $r['tb']['s'] - $teraz() - 86400000 ) < 5000 ) );
$st = mytn_stanice_siet();
$z = array_key_first( array_filter( $st, fn( $s ) => 'Ružomberok' === $s[0] ) );
$c = array_key_first( array_filter( $st, fn( $s ) => 'Vrútky' === $s[0] ) );
foreach ( array( 'osobak' => 1, 'servis' => 1, 'rychlik' => 0, 'naklad' => 0, 'rusen' => 0 ) as $k => $smie ) {
	over( "pozastavený preukaz, $k", (bool) $smie, ! is_wp_error( rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $k, 'zac' => $z, 'ciel' => $c ) ) ) );
}
over( 'pozastavený preukaz, posun a preteky', array( true, true ), array( is_wp_error( mytn_posun_zac( 1, array( 'stanica' => $z ), $teraz() ) ), is_wp_error( mytn_pret_start( 1, 'ke-ba', $teraz() ) ) ) );
posun_cas( 86400000 + 1000 );
over( 'po 24 hodinách 6 bodov a preukaz späť', array( 6, 0 ), ( fn( $t ) => array( $t['b'], $t['s'] ) )( mytn_profil( 1 )['tresty'] ) );
over( 'po 24 hodinách smie presun rušňa', false, is_wp_error( rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'rusen', 'zac' => $z, 'ciel' => $c ) ) ) );
posun_cas( 7 * 86400000, 250 );
over( 'za 7 dní a 250 km zmiznú 3 body', 3, mytn_profil( 1 )['tresty']['b'] );
$r = zraz( 'auto', 0, 0 );
over( 'nová nehoda pripočíta k zvyšku', 6, $r['tb']['b'] );
posun_cas( 6 * 86400000, 99 );
over( 'počítanie začne odznova', 6, mytn_profil( 1 )['tresty']['b'] );
posun_cas( 90 * 86400000 );
over( 'body nejdú pod nulu', 0, mytn_profil( 1 )['tresty']['b'] );
// oprávnenia ostanú aj po strate úrovne
novy( 100000, 2600 );
for ( $i = 0; $i < 8; $i++ ) { $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'druh' => $i < 4 ? 'osobak' : 'naklad', 'zac' => 1, 'ciel' => 2, 'km' => 20, 'stav' => 'hotova', 'hod' => 90 ) ); }
$ma = fn() => array_keys( array_filter( array_column( mytn_kariera( 1, mytn_profil( 1 )['uroven'] ), 'ma', 'id' ) ) );
$pred = $ma();
for ( $i = 0; $i < 4; $i++ ) { zraz( 'clovek', 0, 0 ); }
over( 'oprávnenia po páde na úroveň ' . mytn_profil( 1 )['uroven'], $pred, $ma() );
over( 'medzi nimi rýchlik a diaľkový nákladný', true, ! array_diff( array( 'rychlik', 'dialka' ), $pred ) );
// vlak podľa grafikonu prevezme automatika tam, kde stojí
novy();
$g = mytn_gvd_subor(); $den = ( new DateTimeImmutable( $g['od'] ) )->diff( new DateTimeImmutable( 'today' ) )->days; $now = $teraz(); $si = mytn_stanice_siet();
for ( $k = 0, $gv = 0; $k < count( $g['tr'] ) && ! $gv; $k++ ) { $t = mytn_gvd( $den * 10000 + $k ); if ( $t ) { foreach ( $t['z'] as $i => $q ) { if ( $i && isset( $t['z'][ $i + 1 ] ) && $q['od'] < $now - 600000 && $q['od'] > $now - 3600000 && $t['z'][ $i + 1 ]['pr'] - $q['od'] > 240000 ) { $gv = $den * 10000 + $k; $zi = $i; break; } } } }
if ( $gv ) {
	$a = $si[ $t['z'][ $zi ]['st'] ]; $b = $si[ $t['z'][ $zi + 1 ]['st'] ];
	$wpdb->query( 'DELETE FROM wp_mytn_hraci' ); $wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $now, 'data' => json_encode( array( 'x' => ( $a[1] + $b[1] ) / 2e7, 'y' => ( $a[2] + $b[2] ) / 2e7, 'v' => 0, 'gvd' => $gv, 'gi' => $zi + 1 ) ) ) );
	$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'druh' => 'osobak', 'zac' => 1, 'ciel' => 2, 'km' => 20, 'stav' => 'ide', 'gvd' => $gv, 'start' => $now - 60000 ) );
	$r = zraz( 'auto', 0, 0 ); $n = mytn_gvd( $gv ); $pol = ( $now - $n['z'][ $zi ]['od'] ) / ( $n['z'][ $zi + 1 ]['pr'] - $n['z'][ $zi ]['od'] );
	over( 'automatika pokračuje z miesta nehody', true, $r['misia'] && $pol > 0.3 && $pol < 0.55 ); echo '  v polovici cesty, poloha ' . round( $pol, 2 ) . "\n";
	over( 'druhé hlásenie nestrhne znova', true, is_wp_error( rest( array( 'akcia' => 'zrazka', 'co' => 'auto' ) ) ) );
} else { echo "Vlak na skúšku sa nenašiel\n"; }
// vlak z misie bez cestovného poriadku odvezie po zavinenej nehode iný rušňovodič
$V = array( 'e' => 100, 's' => 20, 'd' => 1, 'x' => 19.3, 'y' => 49.08, 'P' => array( array( 100, 1 ) ), 'voz' => array( 'EAS', 'EAS', 'R350Q1A' ), 'nl' => '999' );
$odv = function ( $gvd, $vlak, $huk = 0, $druh = 'naklad' ) use ( $wpdb, $teraz ) {
	novy(); $wpdb->query( 'DELETE FROM wp_mytn_vozne' ); $wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'druh' => $druh, 'zac' => 1, 'ciel' => 2, 'km' => 20, 'stav' => 'ide', 'gvd' => $gvd, 'start' => $teraz() - 60000 ) );
	rest( array( 'akcia' => 'zrazkazac', 'co' => 'auto', 'huk' => $huk, 'nad' => 0, 'cer' => 0 ) );
	return array( rest( array( 'akcia' => 'zrazka', 'co' => 'auto', 'brz' => $huk, 'vlak' => $vlak ) ), mytn_vozne_teraz( $teraz() ) );
};
list( $r, $L ) = $odv( 0, $V ); $o = $L[0] ?? array( 'pos' => array( 0, 0, 0 ), 'voz' => array() );
over( 'misijný vlak preberie iný rušňovodič', array( true, 1, 'EAS,EAS,R350', 30, true ), array( isset( $r['odvoz'] ) && $r['odvoz'] === $o['pos'][2], count( $L ), implode( ',', $o['voz'] ), (int) round( ( $o['pos'][0] - $teraz() ) / 1000 ), $r['misia'] ) ); echo '  do stanice ' . ( mytn_stanice_siet()[ $r['odvoz'] ][0] ?? 'žiadnej' ) . "\n";
over( 'odovzdaný vlak si nikto nevezme', true, is_wp_error( rest( array( 'akcia' => 'voznevezmi', 'vozne' => $o['id'] ?? 0 ) ) ) );
$wpdb->query( "UPDATE wp_mytn_vozne SET data = REPLACE( data, '" . $o['pos'][1] . "', '" . ( $teraz() - 10 ) . "' ), cas = cas - 300000" ); delete_transient( 'mytn_posunovac' ); $L = mytn_vozne_teraz( $teraz() );
over( 'po odvoze stojí na bočnej koľaji', true, 1 === count( $L ) && empty( $L[0]['pos'] ) && empty( $L[0]['hav'] ) && $L[0]['e'] !== 100 );
list( $r, $L ) = $odv( 0, $V, 1 ); over( 'nevinnému vlak ostane', array( false, 0 ), array( $r['vinny'], count( $L ) ) );
list( $r, $L ) = $odv( 0, array( 'x' => 21.2 ) + $V ); over( 'vlak inde, než hráč stojí, server neuloží', array( true, 0, false ), array( $r['vinny'], count( $L ), isset( $r['odvoz'] ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
