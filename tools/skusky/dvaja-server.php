<?php
/** Server misie pre dvoch pre skúšku dvaja.mjs: číta riadky { uid, b, posun, hrac } a odpovedá kódom z includes/spolocne.php, dvaja.php a sprievodca.php. */
$JA = 1;
function get_current_user_id() { return $GLOBALS['JA']; }
function wp_rand( $a, $b ) { return mt_rand( $a, $b ); }
require __DIR__ . '/server-zaklad.php';
foreach ( array( 'sprievodca', 'dvaja', 'ocel', 'menaren', 'mondi', 'krmiva', 'silo', 'zlatovce-silo', 'svit', 'cukrovar', 'pila', 'kysak', 'rampova', 'depa-trencin', 'kosice-nakladna', 'zilina', 'nove-mesto', 'srot', 'sladovna', 'ladce', 'prekladisko', 'automobilka', 'strojarne', 'piestany', 'hricov', 'teplaren', 'magnezitka', 'kostolany', 'krompachy', 'sklad-pb', 'liehovar', 'puchov', 'tsk', 'sucany', 'trafo', 'pila', 'varin', 'opravovne', 'vkostolany', 'pezinok', 'trnava', 'trnava-zapad', 'raca', 'hnojiva', 'devinska', 'dynamitka', 'teplaren-nm' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
update_user_meta( 2, 'mytn_vycvik_spr_skuska', 1 );
if ( function_exists( 'mytn_online_install' ) ) { mytn_online_install(); }
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_mytn_spravy (id INTEGER PRIMARY KEY, od INT, komu INT, typ TEXT, text TEXT, ciel INT, cas INT)' );
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_mytn_hraci (user_id INTEGER PRIMARY KEY, data TEXT, cas INT, rezim TEXT)' );
// misie areálov patria majiteľovi podniku (pole mis v data/priemysel.json), preto obaja hráči podniky s misiami vlastnia
$wpdb->query( 'CREATE TABLE IF NOT EXISTS wp_mytn_priemysel (podnik TEXT, user_id INT, plat INT DEFAULT 0, cas INT DEFAULT 0, od INT DEFAULT 0, zar INT DEFAULT 0, vlaky INT DEFAULT 0, PRIMARY KEY (podnik, user_id))' );
preg_match_all( '/"id": "(\w+)", "mis": \[/', file_get_contents( MYTN_DIR . 'data/priemysel.json' ), $pm );
foreach ( $pm[1] as $p ) { foreach ( array( 1, 2 ) as $u ) { $wpdb->insert( 'wp_mytn_priemysel', array( 'podnik' => $p, 'user_id' => $u, 'plat' => 1, 'cas' => 1, 'od' => 1 ) ); } }
$pos = 0;
while ( $r = fgets( STDIN ) ) {
	$q    = json_decode( $r, true );
	$pos += (int) ( $q['posun'] ?? 0 );
	$now  = (int) round( microtime( true ) * 1000 ) + $pos;
	$uid  = $q['uid'];
	$b    = $q['b'];
	if ( isset( $q['hrac'] ) ) {
		$wpdb->query( "DELETE FROM wp_mytn_hraci WHERE user_id = $uid" );
		$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $uid, 'data' => json_encode( $q['hrac'] ), 'cas' => $now, 'rezim' => 'online' ) );
	}
	$a = $b['akcia'] ?? '';
	if ( 'dvojica' === $a ) { // priama dvojica bez pozvánky, tú skúša časť s pozvaním
		$d = array( 'vodic' => 1, 'rola' => 'sprievodca', 'od' => $now, 'cis' => 5, 'st' => array(), 'voz' => 0 );
		mytn_spol_uloz( 1, array( 's' => 2 ) + $d );
		mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
		$o = array( 'ok' => true );
	} elseif ( 'karci' === $a ) { // skúška karci.mjs: dvojica Karči a Domino s misiou id a variáciou va
		update_option( 'mytn_misie_moje', mytn_misie_clean( json_decode( file_get_contents( MYTN_DIR . ( str_starts_with( $b['id'], 'hpbs' ) ? 'data/misie-sklad-pb.json' : ( str_starts_with( $b['id'], 'hpil' ) ? 'data/misie-pila.json' : ( str_starts_with( $b['id'], 'hkro' ) ? 'data/misie-krompachy.json' : ( str_starts_with( $b['id'], 'hvar' ) ? 'data/misie-varin.json' : ( str_starts_with( $b['id'], 'hzach' ) ? 'data/misie-zachrana.json' : ( preg_match( '/^h(hut|men|mon|krm|spv|siz|svi|cuk|kys|kos|kro|mag|ram|kna|zil|nmv|nms|byt|sla|lad|hri|pst|tau|pie|kon|kub|lie|puc|tsk|tur|suc|trf|vru|vko|pez|trn|kov|skl|rac|boh|tep|dnv|dyn|nmt|leo|vaz)/', $b['id'], $sb ) ? 'data/misie-' . array( 'dyn' => 'dynamitka', 'nmt' => 'teplaren-nm', 'hut' => 'ocel', 'men' => 'hmen1' === $b['id'] ? 'menaren-2' : 'menaren', 'mon' => 'mondi', 'krm' => 'krmiva', 'spv' => 'silo', 'siz' => 'zlatovce-silo', 'svi' => 'svit', 'cuk' => 'cukrovar', 'kys' => 'kysak', 'tau' => 'automobilka', 'kon' => 'prekladisko', 'pst' => 'strojarne', 'vko' => 'vkostolany', 'kov' => 'trnava-stroje', 'skl' => 'trnava-sklo', 'pie' => 'piestany', 'boh' => 'hnojiva', 'tep' => 'teplaren', 'hri' => 'hricov', 'lad' => 'ladce', 'byt' => 'srot', 'sla' => 'sladovna', 'zil' => 'zilina', 'nmv' => 'vyhybkaren', 'nms' => 'nove-mesto-silo', 'kna' => 'hkna1' === $b['id'] ? 'kosice-nakladna' : 'kosice-nakladna-2', 'ram' => 'rampova', 'mag' => 'magnezitka', 'kub' => 'depa-trencin', 'trn' => 'trnava', 'kro' => 'krompachy', 'kos' => 'kostolany', 'lie' => 'lieh', 'puc' => 'puchov', 'tsk' => 'tsk', 'tur' => 'turany', 'suc' => 'sucany', 'trf' => 'trafo', 'vru' => 'opravovne', 'pez' => 'pezinok', 'rac' => 'raca', 'dnv' => 'devinska', 'leo' => 'leopoldov', 'vaz' => 'vaznica' )[ $sb[1] ] . '.json' : ( 'hkarci7' === $b['id'] ? 'data/misie-elektrina.json' : ( preg_match( '/^hkarci[56]$/', $b['id'] ) ? 'data/misie-laznicky.json' : ( str_starts_with( $b['id'], 'hcad' ) ? 'data/misie-cadca.json' : ( str_starts_with( $b['id'], 'hcie' ) ? 'data/misie-cierna.json' : ( str_starts_with( $b['id'], 'hzvo' ) ? 'data/misie-zvolen.json' : ( str_starts_with( $b['id'], 'hhan' ) ? 'data/misie-handlova.json' : ( str_starts_with( $b['id'], 'hmik' ) ? 'data/misie-mikulas.json' : 'data/misie-karci.json' ) ) ) ) ) ) ) ) ) ) ) ) ) ), true ) ) );
		$d = array( 'vodic' => 1, 'rola' => array( 'hvar1' => 'stopar', 'hvar2' => 'agent', 'hvar3' => 'vapenkar', 'hvar4' => 'vozmajster' )[ $b['id'] ] ?? ( preg_match( '/^h(mik|zvo|cie|cad|hut|men|mon|krm|spv|siz|svi|pil|cuk|kys|kos|kro|mag|ram|kna|zil|nmv|nms|byt|sla|lad|hri|pst|tau|pie|kon|tep|pbs|kub|lie|puc|tsk|tur|suc|trf|vru|vko|pez|trn|kov|skl|rac|boh|dnv|dyn|nmt|leo)/', $b['id'] ) ? 'vozmajster' : ( str_starts_with( $b['id'], 'hvaz' ) ? 'dozorca' : ( str_starts_with( $b['id'], 'hhan' ) ? 'tunelar' : 'domino' ) ) ), 'od' => $now, 'cis' => 5, 'st' => array(), 'voz' => 0 );
		mytn_spol_uloz( 1, array( 's' => 2 ) + $d );
		mytn_spol_uloz( 2, array( 's' => 1 ) + $d );
		$wpdb->query( 'DELETE FROM wp_mytn_misie' );
		$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 1, 'stav' => 'ide', 'druh' => 'osobak', 'zac' => 0, 'ciel' => 1, 'km' => 5, 'start' => $now, 'data' => json_encode( array( 'vl' => $b['id'], 'va' => $b['va'] ) ) ) );
		$o = array( 'kroky' => array_values( mytn_misia_kroky( array( 'vl' => $b['id'], 'va' => $b['va'] ) ) ) );
	} elseif ( 'podiel' === $a ) {
		$o = array( 'podiel' => mytn_spol_podiel( mytn_spol_meta( 1 ), 1 ) );
	} elseif ( 'kody' === $a ) {
		$o = MYTN_DVAJA;
	} elseif ( 'spr' === $a ) {
		$o = array( 'ma' => mytn_spr_smie( $uid ) );
	} else {
		$o = 'kurpriloz' === $a ? mytn_kuric_rest( $uid, $now ) : ( str_starts_with( $a, 'kar' ) ? mytn_karci_rest( $uid, $b, $now ) : ( str_starts_with( $a, 'dv' ) ? mytn_dvaja_rest( $uid, $b, $now ) : mytn_spol_rest( $uid, $b, $now ) ) );
	}
	echo json_encode( is_wp_error( $o ) ? array( 'chyba' => $o->get_error_message() ) : $o + array( 'stav' => mytn_spol_stav( $uid, $now ) ), JSON_UNESCAPED_UNICODE ), "\n";
}
