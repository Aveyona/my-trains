<?php
/** Pokračovanie rozohratej misie po obnovení stránky na kóde servera (akcia pokr): beží, skončila, cudzí začiatok, čas ani pokuta sa neobídu, odmena len raz, dvojica. php tools/skusky/pokracovanie.php, sekunda. */
function get_current_user_id() { return $GLOBALS['UID'] ?? 1; }
function wp_rand( $a, $b ) { return $a; }
$FIL = array();
function add_filter( $k, $f ) { $GLOBALS['FIL'][ $k ][] = $f; }
function apply_filters( $k, $v, ...$a ) { foreach ( $GLOBALS['FIL'][ $k ] ?? array() as $f ) { $n = ( new ReflectionFunction( $f ) )->getNumberOfParameters(); $v = $f( ...array_slice( array( $v, ...$a ), 0, $n ) ); } return $v; }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'drezina-misie', 'para-misie', 'vykres', 'kocka-misia', 'policia-misie', 'letiska-jazdy', 'letisko-liskova', 'bana-misie', 'pokracovanie' ) as $f ) { if ( file_exists( MYTN_DIR . "includes/$f.php" ) ) { require_once MYTN_DIR . "includes/$f.php"; } }
$wpdb->query( 'CREATE UNIQUE INDEX IF NOT EXISTS poh_raz ON wp_mytn_pohyby (raz)' );
foreach ( array( 1, 2 ) as $u ) { mytn_pripis( $u, 0, 5000, 0, false, 'spolu', false ); }
$ms = fn() => (int) round( microtime( true ) * 1000 );
$ch = fn( $r ) => is_wp_error( $r ) ? $r->get_error_message() : '';
$eu = fn( $u ) => (int) mytn_profil( $u )['peniaze'];
$P  = fn( $druh, $z, $u = 1 ) => mytn_pokr_rest( $u, array( 'druh' => $druh, 'z' => $z ), $ms() );
$KON = 'Táto misia už skončila alebo jej vypršal čas. Môžeš ju začať znova.';
// nočná misia sám
over( 'bez misie', $KON, $ch( $P( 'para', 5 ) ) );
$q = rest( array( 'akcia' => 'parazac', 'obt' => 'narocna' ) ); $m0 = get_user_meta( 1, 'mytn_para', true );
over( 'cez cestu hry', array( $q['z'], 'narocna', 1, '' ), array_values( rest( array( 'akcia' => 'pokr', 'druh' => 'para', 'z' => $q['z'] ) ) ) );
over( 'začiatok misie sa neposunie', $m0, get_user_meta( 1, 'mytn_para', true ) );
over( 'hneď po obnovení sa utiecť nedá', 'Rušeň nemohol byť tak rýchlo preč.', $ch( rest( array( 'akcia' => 'parautek' ) ) ) );
over( 'cudzí začiatok', $KON, $ch( $P( 'para', $q['z'] + 1 ) ) ); over( 'iný hráč', $KON, $ch( $P( 'para', $q['z'], 2 ) ) ); over( 'iná misia', $KON, $ch( $P( 'kocka', $q['z'] ) ) ); over( 'nezmysel', $KON, $ch( mytn_pokr_rest( 1, array( 'druh' => array( 'x' ), 'z' => 'y' ), $ms() ) ) );
$a = $eu( 1 ); rest( array( 'akcia' => 'parachyt', 'zle' => 1 ) ); over( 'pokuta ostáva', $a - 500, $eu( 1 ) ); over( 'po chytení sa pokračovať nedá', $KON, $ch( $P( 'para', $q['z'] ) ) );
$q = rest( array( 'akcia' => 'parazac', 'obt' => 'lahka' ) ); $m = get_user_meta( 1, 'mytn_para', true ); $m['z'] -= 200000; update_user_meta( 1, 'mytn_para', $m ); $n = get_user_meta( 1, 'mytn_paranoc', true ); $n['z'] = $m['z']; update_user_meta( 1, 'mytn_paranoc', $n ); $P( 'para', $m['z'] ); $a = $eu( 1 ); $r = rest( array( 'akcia' => 'parautek' ) );
over( 'odmena po pokračovaní', true, $eu( 1 ) - $a === (int) $r['eur'] && $r['eur'] > 0 ); over( 'po odmene už nie', $KON, $ch( $P( 'para', $m['z'] ) ) );
// dvojica
$d = array( 'vodic' => 1, 'rola' => 'pomocnik', 'od' => $ms(), 'cis' => 5, 'st' => array(), 'voz' => 0 ); mytn_spol_uloz( 1, array( 's' => 2 ) + $d ); mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
$q = rest( array( 'akcia' => 'parazac', 'obt' => 'normalna' ) ); mytn_para_rest( 2, array( 'akcia' => 'paraprid' ), $ms() );
$r = $P( 'para', $q['z'] ); over( 'vodič z dvojice', array( 1, mytn_meno( 2 ) ), array( $r['vedie'], $r['druhy'] ) ); $r = $P( 'para', $q['z'], 2 ); over( 'druhý z dvojice', array( 0, mytn_meno( 1 ) ), array( $r['vedie'], $r['druhy'] ) );
$n = get_user_meta( 2, 'mytn_paranoc', true ); $n['c'] = 1; update_user_meta( 2, 'mytn_paranoc', $n ); $P( 'para', $q['z'], 2 ); over( 'vodič vidí, že sa druhý vrátil', true, get_user_meta( 2, 'mytn_paranoc', true )['c'] > $ms() - 5000 );
rest( array( 'akcia' => 'paraprec', 'z' => $q['z'] ) ); over( 'vodič misiu zrušil', $KON, $ch( $P( 'para', $q['z'], 2 ) ) );
mytn_spol_uloz( 1, null ); mytn_spol_uloz( 2, null );
// misie s vlastnou jazdou: polícia, taxík, rogalo
$id = array_key_first( MYTN_PM ); $T = $ms() - 60000; mytn_pm_uloz( 1, 'mytn_pm_jazda', array( 'm' => $id, 'od' => $T, 'cas' => $T, 'i' => 1, 'zle' => 2, 'P' => array_map( fn( $k ) => isset( $k['q'] ) ? array_keys( $k['q']['o'] ?? array( 0, 1, 2 ) ) : array(), MYTN_PM[ $id ]['k'] ) ) );
$j0 = mytn_pm_meta( 1, 'mytn_pm_jazda' ); $r = $P( 'pol', $T ); over( 'polícia: krok a ubehnutý čas', array( $id, 1, true ), array( $r['r']['id'] ?? $ch( $r ), $r['i'] ?? 0, ( $r['ubeh'] ?? 0 ) >= 60000 ) ); over( 'polícia: chyby ostávajú', $j0, mytn_pm_meta( 1, 'mytn_pm_jazda' ) ); over( 'polícia: cudzí začiatok', $KON, $ch( $P( 'pol', $T + 1 ) ) );
$j0['od'] = $ms() - MYTN_PM_CAS - 1000; mytn_pm_uloz( 1, 'mytn_pm_jazda', $j0 ); over( 'polícia: po čase nie', $KON, $ch( $P( 'pol', $j0['od'] ) ) );
$r0 = mytn_lej_rest( 1, array( 'akcia' => 'jazda', 'letisko' => 'kosice' ), $ms() ); $r = $P( 'let', $r0['z'] ); over( 'taxík: tá istá jazda', array( $r0, 0 ), array( $r['r'], $r['i'] ) ); mytn_lej_rest( 1, array( 'akcia' => 'jzrus' ), $ms() ); over( 'taxík: zrušená', $KON, $ch( $P( 'let', $r0['z'] ) ) );
$j = array( 'm' => 'scp', 'od' => $T, 'cas' => $T, 'i' => 1, 'x' => 6, 'pos' => 2 ); mytn_lej_uloz( 1, 'mytn_rogalo', $j ); $r = $P( 'rogalo', $T ); over( 'rogalo: krok a rovnaké otázky', array( 1, mytn_lis_kroky( $j ), $T ), array( $r['i'], $r['r']['kroky'], $r['r']['z'] ) ); over( 'rogalo: nič sa nezmenilo', $j, mytn_lej_meta( 1, 'mytn_rogalo' ) );
// baňa
$wpdb->query( "INSERT INTO wp_mytn_bane (bana, user_id, plat, cas, od) VALUES ('kremnica', 1, 1500000, 1, 1)" ); $T = $ms() - 9000;
mytn_bm_rest( 1, array( 'akcia' => 'bmzac', 'id' => 'fara', 'obt' => 'normalna' ), $T ); mytn_bm_rest( 1, array( 'akcia' => 'bmkrok', 'k' => 1 ), $T + 4000 ); $d = mytn_bm_ide( 1, $ms() );
$r = $P( 'bana', (int) $d['z'] ); over( 'baňa: krok ostal', array( 1, 1 ), array( $r['bana']['k'] ?? $ch( $r ), $r['bana']['vedie'] ?? 0 ) ); over( 'baňa: nič sa nezmenilo', $d, mytn_bm_ide( 1, $ms() ) ); over( 'baňa: cudzí začiatok', $KON, $ch( $P( 'bana', $d['z'] + 1 ) ) );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
