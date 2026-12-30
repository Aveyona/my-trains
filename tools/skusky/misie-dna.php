<?php
/**
 * Misie dňa: záložné misie aj kontrola odpovede Hermesa (napodobnenej) na skutočnom kóde servera, prijatie a dokončenie.
 * Spustenie z priečinka my-trains: php tools/skusky/misie-dna.php [podujatia.json] (treba pdo_sqlite). Súbor je zoznam
 * { title, category, town, starts_at, ends_at, time, venue_name, location }, bez neho sa použijú vymyslené podujatia. VYPIS=1 vypíše misie.
 */
define( 'MINUTE_IN_SECONDS', 60 );
function esc_url_raw( $u ) { return $u; }
function my_events_table() { return 'wp_my_events'; }
function myrss_t_items() { return 'wp_my_rss_items'; }
function myrss_t_feeds() { return 'wp_my_rss_feeds'; }
function mhr_opt() { return array( 'text_model' => 'skuska' ); }
function mhr_gemini( $s, $u ) { $GLOBALS['OTAZKA'] = array( $s, $u ); return $GLOBALS['ODPOVED'] ?? new WP_Error( 'x', 'nejde' ); }
require __DIR__ . '/server-zaklad.php';
require MYTN_DIR . 'includes/hermes-ai.php'; // spoločný strop na AI
require MYTN_DIR . 'includes/misie-dna.php';
$wpdb->query( 'CREATE TABLE wp_my_events (id INTEGER PRIMARY KEY, dedup_key TEXT, town TEXT, title TEXT, category TEXT, scale TEXT, starts_at TEXT, ends_at TEXT, time_start TEXT, venue_name TEXT, location TEXT, lat REAL, lon REAL, geo_precision TEXT, source_url TEXT, event_status TEXT)' );
$wpdb->query( 'CREATE TABLE wp_my_rss_items (id INTEGER PRIMARY KEY, feed_id INT, title TEXT, summary TEXT, url TEXT, cluster_id INT, published TEXT, hidden INT)' );
$wpdb->query( 'CREATE TABLE wp_my_rss_feeds (id INTEGER PRIMARY KEY, active INT)' );
$wpdb->insert( 'wp_my_rss_feeds', array( 'id' => 1, 'active' => 1 ) );
$d0 = mytn_dna_den();
$d1 = mytn_dna_den( 1 );
if ( isset( $argv[1] ) ) {
	$P = json_decode( file_get_contents( $argv[1] ), true );
} else {
	$P = array();
	foreach ( array( $d0, $d1, mytn_dna_den( 2 ) ) as $i => $d ) {
		foreach ( array( array( 'Koncert dychovky', 'Koncert/Hudba', 'Poprad' ), array( 'Hokejový zápas', 'Šport', 'Žilina' ), array( 'Snehová kráľovná <b>x</b>', 'Divadlo', 'Košice' ), array( 'Vianočný jarmok', 'Gastronómia/Trh/Festival', 'Trnava' ), array( 'Rozprávkový les', 'Deti a rodina', 'Zvolen' ), array( 'Beh cez mesto', 'Šport', 'Nitra' ), array( 'Spomienka na obete', 'Spoločenské podujatie/Zábava', 'Martin' ), array( 'Ples', 'Spoločenské podujatie/Zábava', 'Svidník' ) ) as $q ) {
			$P[] = array( 'title' => $q[0] . ' ' . ( $i + 1 ), 'category' => $q[1], 'town' => $q[2], 'starts_at' => $d, 'ends_at' => $d, 'time' => '19:00', 'venue_name' => 'Dom kultúry', 'location' => '' );
		}
	}
}
foreach ( $P as $i => $e ) {
	$wpdb->insert( 'wp_my_events', array( 'id' => $i + 1, 'dedup_key' => 'p' . $i, 'town' => $e['town'], 'title' => $e['title'], 'category' => $e['category'], 'starts_at' => $e['starts_at'], 'ends_at' => $e['ends_at'], 'time_start' => preg_match( '/^\d\d:\d\d/', $e['time'], $x ) ? $x[0] . ':00' : null, 'venue_name' => $e['venue_name'], 'location' => $e['location'], 'lat' => $e['lat'] ?? null, 'lon' => $e['lon'] ?? null, 'geo_precision' => $e['geo_precision'] ?? 'town', 'source_url' => $e['source_url'] ?? 'https://example.com/' . $i, 'event_status' => 'planned' ) );
}
foreach ( array( array( 'V Tatrách napadlo pol metra čerstvého snehu', 'Lyžiarske strediská otvárajú ďalšie svahy.' ), array( 'Pri nehode na D1 zahynul vodič', 'Polícia prípad vyšetruje.' ), array( 'V zoo sa narodilo mláďa pandy červenej', 'Meno mu vyberú deti.' ) ) as $i => $n ) {
	$wpdb->insert( 'wp_my_rss_items', array( 'feed_id' => 1, 'title' => $n[0], 'summary' => $n[1], 'url' => 'https://spravy.example.com/' . $i, 'cluster_id' => 0, 'published' => gmdate( 'Y-m-d H:i:s' ), 'hidden' => 0 ) );
}
$vypis = function () {
	foreach ( getenv( 'VYPIS' ) ? range( 0, 2 ) : array() as $i ) {
		echo "\n== ", mytn_dna_den( $i ), "\n";
		foreach ( mytn_dna_zoznam( mytn_dna_den( $i ) ) as $m ) { echo "{$m['id']} {$m['n']} | {$m['zac']} – {$m['ciel']} {$m['km']} km {$m['druh']} {$m['co']} | {$m['eur']}–{$m['eurdo']} € | {$m['kto']}\n   {$m['t']}\n   {$m['info']} [{$m['zdroj']['n']}]\n"; }
	}
};
/** každá misia má trasu, smie sa prijať a text sa zmestí */
$sedi = function () {
	$zl = array();
	foreach ( mytn_dna_dni() as $d => $q ) {
		foreach ( $q['m'] as $id => $m ) {
			$z = mytn_stanica_index( $m['zac'] );
			$c = mytn_stanica_index( $m['ciel'] );
			if ( $z < 0 || $c < 0 || mytn_trasa_km( $z, $c ) !== $m['dna']['km'] || ! preg_match( '/^h[a-z0-9]{4,11}$/', $id ) || mb_strlen( $m['t'] ) > 300 || preg_match( '/[{}<>]/', $m['nazov'] . $m['t'] . $m['z'] ) ) { $zl[] = $id; }
		}
	}
	return $zl;
};
if ( getenv( 'JSON' ) ) { // údaje pre misie-dna.mjs
	mytn_dna_dnes();
	echo json_encode( mytn_misie_cfg()['hlavne'] );
	exit;
}
$t = microtime( true );
$n = count( mytn_dna_dnes() );
echo 'výroba záložných misií ', round( microtime( true ) - $t, 2 ), " s\n";
over( 'záložné misie na dnes', MYTN_DNA_MALO, $n );
over( 'pripravené tri dni', 3, count( mytn_dna_dni() ) );
over( 'záložné misie sú v poriadku', array(), $sedi() );
$vypis();
$stara = array_key_first( mytn_dna_dnes() );
$cfg   = array_column( mytn_misie_cfg()['hlavne'], 'id' );
over( 'misia dňa je v ponuke hry', true, in_array( $stara, $cfg, true ) );
over( 'misia dňa nie je medzi misiami správcu', false, isset( mytn_misie_moje()['hlavne'][ $stara ] ) );

// Hermes
$ok = mytn_dna_podujatia( $d1 );
$GLOBALS['ODPOVED'] = 'x';
$r = mytn_dna_vyrob( true );
over( 'zlá odpoveď Hermesa: ostanú záložné', array( 0, true ), array( $r['hermes'], count( mytn_dna_dnes() ) >= MYTN_DNA_MALO ) );
preg_match_all( '/^(E\d+): (.*)$/m', $OTAZKA[1], $E );
over( 'nehoda zo správ sa Hermesovi neposiela', false, strpos( $OTAZKA[1], 'zahynul' ) );
$den = null; $L = array();
foreach ( explode( "\n", $OTAZKA[1] ) as $r ) {
	if ( preg_match( '/^Podujatia (\S+)/', $r, $x ) ) { $den = $x[1]; $j = 0; }
	if ( preg_match( '/^(E\d+)/', $r, $x ) && $j++ < 14 ) { $L[] = array( 'd' => $den, 'z' => $x[1], 'n' => 'Misia ' . $x[1], 't' => 'Vezieš veselú partiu do stanice {c} a <b>všetci</b> spievajú.', 'k' => 'Hotovo.', 'vlak' => $j % 3 ? 'osobak' : 'naklad', 'naklad' => 'diamanty', 'smer' => $j % 4 ? 'tam' : 'spat' ); }
}
$L[] = array( 'd' => $d1, 'z' => 'S1', 'n' => 'Lyže v uličke', 't' => 'Lyžiari obsadili celý vlak do stanice {c} a tešia sa na sneh.', 'k' => 'Lyže sú na svahu.', 'vlak' => 'osobak', 'mesto' => 'Poprad' );
array_unshift( $L, array_pop( $L ), array( 'd' => $d1, 'z' => 'S2', 'n' => 'Meno', 't' => 'Vo vlaku do stanice {c} sedí Jozef Mrkvička a spieva pesničky.', 'vlak' => 'osobak', 'mesto' => 'Poprad' ), array( 'd' => $d1, 'z' => 'E999', 'n' => 'Vymyslené', 't' => 'Vo vlaku do stanice {c} sedí niekto a spieva pesničky.', 'vlak' => 'osobak' ), array( 'd' => $d1, 'z' => 'S2', 'n' => 'Smutná', 't' => 'Pri nehode v stanici {c} sa stalo niečo smutné a veľké.', 'vlak' => 'osobak', 'mesto' => 'Poprad' ) );
$GLOBALS['ODPOVED'] = "```json\n" . json_encode( array( 'm' => $L ) ) . "\n```";
$r = mytn_dna_vyrob( true );
$M = mytn_dna_zoznam( $d1 );
$N = array_column( $M, 'n' );
over( 'misie od Hermesa', true, $r['hermes'] > 3 );
over( 'najviac 10 na deň', true, max( $r['dni'] ) <= MYTN_DNA_NAJ );
over( 'správa áno, meno, vymyslený námet a nehoda nie', array( true, false, false, false ), array( in_array( 'Lyže v uličke', $N, true ), in_array( 'Meno', $N, true ), in_array( 'Vymyslené', $N, true ), in_array( 'Smutná', $N, true ) ) );
over( 'misie od Hermesa sú v poriadku', array(), $sedi() );
over( 'neznámy náklad sa nahradí', array(), array_diff( array_filter( array_column( $M, 'co' ) ), MYTN_DNA_NAKLADY ) );
over( 'nahradená misia sa dá ešte prijať', true, isset( mytn_misie_hlavne()[ $stara ] ) );

// prijatie a dokončenie
$id  = array_key_first( mytn_dna_dnes() );
$m   = mytn_dna_dnes()[ $id ];
$z   = mytn_stanica_index( $m['zac'] );
$c   = mytn_stanica_index( $m['ciel'] );
$now = (int) round( microtime( true ) * 1000 );
$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => $now, 'data' => json_encode( array( 'x' => $st[ $c ][1] / 1e7, 'y' => $st[ $c ][2] / 1e7, 'v' => 0 ) ) ) );
$b   = array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => $m['druh'], 'zac' => $z, 'ciel' => $c, 'vlastna' => $id, 'plan' => $now + 9e6 );
$p   = rest( $b );
over( 'prijatie, odmena ako bežná misia', 80 + $m['dna']['km'] * MYTN_MISIE[ $m['druh'] ][0], is_wp_error( $p ) ? $p->m : $p['peniaze'] );
$wpdb->query( 'UPDATE wp_mytn_misie SET start = ' . min( MYTN_TRASA_OD - 1000, $now - 7200000 ) );
$h = rest( array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array() ) );
over( 'dokončenie dá odmenu', true, ! is_wp_error( $h ) && $h['peniaze'] > 0 );
over( 'splnená misia zmizne z ponuky a druhýkrát sa neprijme', array( false, true ), array( in_array( $id, array_column( mytn_misie_cfg()['hlavne'], 'id' ), true ), is_wp_error( rest( $b ) ) ) );
$zaj = array_key_first( mytn_dna_dni()[ $d1 ]['m'] );
over( 'zajtrajšia misia sa dnes prijať nedá', false, isset( mytn_misie_hlavne()[ $zaj ] ) );

// zrušené podujatie
$n = count( mytn_dna_dni()[ $d1 ]['m'] );
$k = array_values( array_filter( mytn_dna_dni()[ $d1 ]['m'], fn( $x ) => '' !== $x['dna']['p'] ) )[0]['dna']['k'];
$wpdb->update( 'wp_my_events', array( 'event_status' => 'cancelled' ), array( 'dedup_key' => $k ) );
mytn_dna_zrusene();
over( 'zrušené podujatie vypadne', $n - 1, count( mytn_dna_dni()[ $d1 ]['m'] ) );

// bez podujatí
$wpdb->query( 'DELETE FROM wp_my_events' );
$GLOBALS['ODPOVED'] = null;
mytn_dna_vyrob( true );
over( 'deň bez podujatí má náhradné misie', MYTN_DNA_MALO, count( mytn_dna_dnes() ) );
over( 'náhradné misie sú v poriadku', array(), $sedi() );
$vypis();
echo $zle ? "\nCHÝB: $zle\n" : "\nvšetko sedí\n";
exit( $zle ? 1 : 0 );
