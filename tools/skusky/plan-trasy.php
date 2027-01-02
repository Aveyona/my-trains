<?php
/**
 * Platená okľuka vlastného vlaku na skutočnom kóde servera (includes/trasa.php, misie.php): dĺžku ráta server, vynechaná zastávka, preskočenie, úsek platený raz a výplata len raz.
 * Spustenie z priečinka my-trains: php tools/skusky/plan-trasy.php (treba pdo_sqlite a node, ktorým sa porovná výpočet hry)
 */
require __DIR__ . '/server-zaklad.php';
$ix = fn( $n ) => mytn_stanica_index( $n );
$RU = $ix( 'Ružomberok' ); $PP = $ix( 'Poprad-Tatry' ); $LM = $ix( 'Liptovský Mikuláš' ); $VR = $ix( 'Vrútky' ); $ZV = $ix( 'Zvolen osobná stanica' ); $BB = $ix( 'Banská Bystrica' );
$P = MYTN_MISIE['osobak'];
/** celá cesta ako poradie staníc, rovnako ako ju ráta server */
function cesta( $z, $cez, $c, $s ) { $u = array( array( 2 * $z + $s, 0 ) ); foreach ( array_merge( $cez, array( $c ) ) as $k ) { $p = mytn_plan_usek( end( $u )[0], $k ); if ( ! $p ) { return null; } $u = array_merge( $u, array_slice( $p, 1 ) ); } return array_map( fn( $q ) => $q[0] >> 1, $u ); }
/** prijme misiu, prejde stanice $L (asi 80 km/h, zápis po 12 s) a dokončí ju; $stoj = kde vlak zastaví, $skok = do cieľa sa preniesol */
function jazda( $z, $cez, $c, $s, $L, $stoj, $navyse = array(), $skok = false ) {
	global $wpdb, $st, $META;
	unset( $META[1] );
	foreach ( array( 'profil', 'misie', 'hraci' ) as $t ) { $wpdb->query( "DELETE FROM wp_mytn_$t" ); }
	$now = (int) round( microtime( true ) * 1000 );
	$t   = $now - 40 * 3600000;
	$p   = rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $z, 'ciel' => $c, 'plan' => $now + 9e8 ) + ( null === $cez ? array() : array( 'cez' => $cez, 'smer' => $s ) ) + $navyse );
	if ( is_wp_error( $p ) ) { return array( $p, null, null ); }
	$bod = fn( $x, $y, $v ) => array( 'x' => $x, 'y' => $y, 'v' => $v, 'e' => 1000000 );
	$wpdb->query( "UPDATE wp_mytn_misie SET start = $t" );
	$L = $skok ? array( $L[0], end( $L ) ) : $L;
	foreach ( $L as $i => $k ) {
		$b = array( $st[ $k ][1] / 1e7, $st[ $k ][2] / 1e7 );
		if ( $i ) {
			$n = $skok ? 1 : max( 1, (int) ceil( mytn_vzd( $a[0], $a[1], $b[0], $b[1] ) / 0.27 ) );
			for ( $j = 1; $j <= $n; $j++ ) { $t += 12000; mytn_trasa_pridaj( 1, $bod( $a[0] + ( $b[0] - $a[0] ) * $j / $n, $a[1] + ( $b[1] - $a[1] ) * $j / $n, 22 ), $t ); }
		} else { mytn_trasa_pridaj( 1, $bod( $b[0], $b[1], 0 ), $t ); }
		if ( in_array( $k, $stoj, true ) ) { $t += 20000; mytn_trasa_pridaj( 1, $bod( $b[0], $b[1], 0 ), $t ); }
		$a = $b;
	}
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => 1, 'rezim' => 'online', 'cas' => (int) round( microtime( true ) * 1000 ), 'data' => json_encode( $bod( $st[ $c ][1] / 1e7, $st[ $c ][2] / 1e7, 0 ) ) ) );
	$h = array( 'akcia' => 'hotovo', 'id' => $p['id'], 'hod' => array() ) + $navyse;
	return array( $p, rest( $h ), $h );
}
$chyba = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';

// okľuka: z Ružomberka do Popradu opačným smerom, časť trate vlak prejde dvakrát
$O = mytn_plan_trasa( $RU, array(), $PP, null );
$s = null; foreach ( array( 0, 1 ) as $k ) { $q = mytn_plan_trasa( $RU, array(), $PP, $k ); if ( $q && $q['m'] > $O['m'] + 1000 ) { $s = $k; $D = $q; } }
over( 'opačný smer je dlhší', true, null !== $s );
echo '     priamo ', $O['m'], ' m, okľuka ', $D['m'], ' m, platí sa ', $D['plat'], " m\n";
over( 'opakovaný úsek sa platí raz', true, $D['plat'] < $D['m'] && $D['plat'] > $O['m'] );
$zkm = mytn_trasa_km( $RU, $PP ); $pkm = (int) round( $D['plat'] / 1000 ); $dkm = (int) round( $D['m'] / 1000 );
$eur = fn( $k ) => 80 + $k * $P[0];
$L  = cesta( $RU, array(), $PP, $s );
$r0 = jazda( $RU, null, $PP, null, cesta( $RU, array(), $PP, 1 - $s ), array() );
over( 'misia bez plánu platí ako doteraz', array( $eur( $zkm ), $zkm ), array( $r0[0]['peniaze'], $r0[0]['km'] ) );
over( 'a dokončí sa', '', $chyba( $r0[1] ) );
$r1 = jazda( $RU, array(), $PP, $s, $L, array() );
over( 'okľuka, prijatie', array( $eur( $pkm ), $pkm, $dkm ), array( $r1[0]['peniaze'], $r1[0]['pkm'], $r1[0]['km'] ) );
over( 'okľuka, prejdená celá', array( '', true, $dkm ), array( $chyba( $r1[1] ), $r1[1]['plan']['ok'] ?? null, $r1[1]['km'] ?? 0 ) );
over( 'okľuka zaplatila viac ako najkratšia cesta', true, ( $r1[1]['peniaze'] ?? 0 ) > ( $r0[1]['peniaze'] ?? 0 ) * 1.1 );
// výplata len raz
$pr = (array) $wpdb->get_row( 'SELECT * FROM wp_mytn_profil WHERE user_id = 1' );
over( 'stratená odpoveď: druhé dokončenie vráti tú istú odmenu', $r1[1]['peniaze'], rest( $r1[2] )['peniaze'] ?? null ); // includes/misie.php si odpoveď pamätá 15 minút
$TR = array();
over( 'neskôr sa druhé dokončenie odmietne', true, is_wp_error( rest( $r1[2] ) ) );
over( 'a nič nepripíše', $pr, (array) $wpdb->get_row( 'SELECT * FROM wp_mytn_profil WHERE user_id = 1' ) );
// podvrhnuté čísla od hry
$r2 = jazda( $RU, array(), $PP, $s, $L, array(), array( 'km' => 99999, 'pkm' => 99999, 'plat' => 99999999, 'd' => 99999999, 'peniaze' => 9999999, 'xp' => 999999 ) );
over( 'podvrhnutá dĺžka nič nezmení', array( $r1[0]['peniaze'], $r1[0]['km'], $r1[1]['peniaze'], $r1[1]['xp'] ), array( $r2[0]['peniaze'], $r2[0]['km'], $r2[1]['peniaze'] ?? 0, $r2[1]['xp'] ?? 0 ) );
// sľúbil okľuku, išiel najkratšou cestou
$r3 = jazda( $RU, array(), $PP, $s, cesta( $RU, array(), $PP, 1 - $s ), array() );
over( 'neprejdená okľuka platí ako najkratšia cesta', array( false, $r0[1]['peniaze'], $r0[1]['xp'], $zkm ), array( $r3[1]['plan']['ok'] ?? null, $r3[1]['peniaze'] ?? 0, $r3[1]['xp'] ?? 0, $r3[1]['km'] ?? 0 ) );
$r4 = jazda( $RU, array(), $PP, $s, $L, array(), array(), true );
over( 'preskočenie do cieľa nedostane nič', true, is_wp_error( $r4[1] ) );
// zastávky mimo najkratšej cesty: Vrútky – Zvolen cez Banskú Bystricu a späť najkratšou cestou
$C = mytn_plan_trasa( $VR, array( $BB ), $ZV, null ); $C0 = mytn_plan_trasa( $VR, array(), $ZV, null );
if ( ! $C ) { over( 'cesta cez Banskú Bystricu je', true, false ); }
$cs = null; foreach ( array( 0, 1 ) as $k ) { $q = mytn_plan_trasa( $VR, array( $BB ), $ZV, $k ); if ( $q && $q['m'] === $C['m'] ) { $cs = $k; } }
echo '     Vrútky – Zvolen priamo ', $C0['m'], ' m, cez Banskú Bystricu ', $C['m'], " m\n";
$LC = cesta( $VR, array( $BB ), $ZV, $cs );
$v1 = jazda( $VR, array( $BB ), $ZV, $cs, $LC, array( $BB ) );
over( 'zastávka prejdená aj so zastavením', array( '', true, 0, 0 ), array( $chyba( $v1[1] ), $v1[1]['plan']['ok'] ?? null, $v1[1]['plan']['nestal'] ?? null, $v1[1]['vynechane'] ?? null ) );
$v2 = jazda( $VR, array( $BB ), $ZV, $cs, $LC, array() );
over( 'v zastávke nezastavil, odmena je nižšia', array( true, 1, true ), array( $v2[1]['plan']['ok'] ?? null, $v2[1]['vynechane'] ?? null, ( $v2[1]['peniaze'] ?? 0 ) < $v1[1]['peniaze'] ) );
$q0 = null; foreach ( array( 0, 1 ) as $k ) { $q = mytn_plan_trasa( $VR, array(), $ZV, $k ); if ( $q && $q['m'] === $C0['m'] ) { $q0 = cesta( $VR, array(), $ZV, $k ); } }
$bez = ! in_array( $BB, $q0, true );
$v3 = jazda( $VR, array( $BB ), $ZV, $cs, $q0, array() );
over( 'vynechaná zastávka', $bez ? array( false, 'Banská Bystrica', mytn_trasa_km( $VR, $ZV ) ) : null, $bez ? array( $v3[1]['plan']['ok'] ?? null, $v3[1]['plan']['chyba'] ?? '', $v3[1]['km'] ?? 0 ) : null );
$v4 = jazda( $VR, null, $ZV, null, $q0, array() );
over( 'a platí najkratšiu cestu', $v4[1]['peniaze'] ?? -1, $v3[1]['peniaze'] ?? 0 );
// nezmyselné požiadavky
foreach ( array( 'veľa zastávok' => range( 1, 9 ), 'neznáma stanica' => array( 99999 ), 'začiatok ako zastávka' => array( $RU ), 'dvakrát tá istá' => array( $LM, $LM ), 'text' => array( 'x' ), 'nie je zoznam' => 'x' ) as $n => $cz ) {
	over( "odmietne: $n", true, is_wp_error( rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $RU, 'ciel' => $PP, 'cez' => $cz ) ) ) );
}
// starý plán sa pri ďalšej misii bez plánu nepoužije
rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $RU, 'ciel' => $PP, 'cez' => array( $LM ), 'smer' => 1 - $s ) );
rest( array( 'akcia' => 'prijat', 'nova' => 1, 'druh' => 'osobak', 'zac' => $RU, 'ciel' => $PP ) );
over( 'nová misia bez plánu starý plán zmaže', '', get_user_meta( 1, 'mytn_plan', true ) );
// hra a server rátajú rovnako
$prip = array(); mt_srand( 5 ); $n = count( $st );
while ( count( $prip ) < 60 ) { $z = mt_rand( 0, $n - 1 ); $c = mt_rand( 0, $n - 1 ); $cez = array_values( array_unique( array_map( fn() => mt_rand( 0, $n - 1 ), range( 1, 1 + count( $prip ) % 3 ) ) ) ); if ( $z !== $c && ! in_array( $z, $cez, true ) && ! in_array( $c, $cez, true ) ) { $prip[] = array( $z, count( $prip ) % 4 ? $cez : array(), $c ); } }
$js = 'import {trasaPlanu} from "' . MYTN_DIR . 'src/trasa-planu.js";import {readFileSync} from "node:fs";const g=JSON.parse(readFileSync("' . MYTN_DIR . 'assets/mapa-sr.json","utf8")).g;const P=' . json_encode( $prip ) . ';console.log(JSON.stringify(P.map(([z,cez,ciel])=>{const c=trasaPlanu(g,z,{ciel,cez});return c?[Math.round(c.d),Math.round(c.plat)]:null})));';
file_put_contents( $f = sys_get_temp_dir() . '/plan-trasy-' . getmypid() . '.mjs', $js );
exec( 'cd ' . escapeshellarg( MYTN_DIR ) . ' && npx esbuild ' . escapeshellarg( $f ) . ' --bundle --platform=node --format=cjs --log-level=error --banner:js=' . escapeshellarg( 'globalThis.matchMedia=()=>({matches:false});globalThis.document=globalThis.X=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:X,set:()=>true,apply:()=>X,construct:()=>X});' /* prehliadač, ktorý výpočet nepotrebuje */ ) . ' 2>&1 | node - 2>&1', $von ); unlink( $f );
$J = json_decode( end( $von ), true ); $S = array_map( function ( $q ) { $o = mytn_plan_trasa( $q[0], $q[1], $q[2], null ); return $o ? array( (int) round( $o['m'] ), (int) round( $o['plat'] ) ) : null; }, $prip );
if ( ! is_array( $J ) ) { echo implode( "\n", array_slice( $von, 0, 12 ) ), "\n"; }
over( 'hra ukáže rovnakú dĺžku, akú zaplatí server (' . count( array_filter( $S ) ) . ' ciest)', $S, $J );
echo $zle ? "$zle chýb\n" : "bez chýb\n";
exit( $zle ? 1 : 0 );
