<?php
/** Skúška servera: zásahy kanónom, tri pokusy na cudzích hráčov, náhrada, povolenie, odpratanie trate a zarážadlo. Spustenie: php tools/skusky/nicenie.php */
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/nicenie.php';
mytn_nicenie_install();
$wpdb->p->sqliteCreateFunction( 'GET_LOCK', fn() => 1 );
$wpdb->p->sqliteCreateFunction( 'RELEASE_LOCK', fn() => 1 );
function mytn_server_ohlas() {}
$teraz = fn() => (int) round( microtime( true ) * 1000 );
foreach ( range( 1, 7 ) as $u ) {
	$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => 5000, 'peniaze' => 50000, 'km' => 50, 'misie' => 0, 'druhy' => '{}' ) );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $teraz(), 'data' => json_encode( array( 'x' => 19.3, 'y' => 49.08, 'v' => 12, 'rus' => '350', 'voz' => array( 'BDS' ), 'P' => array( array( 1, 1 ) ), 'e' => 1, 's' => 10, 'd' => 1 ) ) ) );
}
$strel = fn( $ciel, $sila = 1, $x = 19.31, $diel = 1 ) => rest( array( 'akcia' => 'kanon', 'ciel' => $ciel, 'x' => $x, 'y' => 49.08, 'useky' => array( 5, 6 ), 'tp' => 0, 'z' => array( $diel, 1.4, 2, 3, -1, 0, 0, $sila ) ) );
$eur = fn( $u ) => (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" );
over( 'bez kanóna sa strieľať nedá', true, is_wp_error( $strel( 'h2' ) ) );
eval( 'function mytn_kanon_zasah( $uid, $now ) { return $GLOBALS["NABOJ"] ?? array( "x" => 19.3, "y" => 49.08 ); }' );
$NABOJ = new WP_Error( 'kanon', 'Nemáš náboje.' );
over( 'bez náboja', true, is_wp_error( $strel( 'h2' ) ) );
$NABOJ = null;
over( 'mimo dostrelu', true, is_wp_error( $strel( 'h2', 1, 19.6 ) ) );
over( 'vlastný vlak', true, is_wp_error( $strel( 'h1' ) ) );
$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 2, 'zac' => 1, 'ciel' => 2, 'druh' => 'osobak', 'stav' => 'ide', 'gvd' => 0, 'start' => 1, 'plan' => 1 ) );
over( 'prvý a druhý zásah vlak nezničia', array( false, false ), array( $strel( 'h2' )['znicene'], $strel( 'h2' )['znicene'] ) );
over( 'zásahy vidia ostatní', 2, count( mytn_nic_stav( 5, array( 2 ), $teraz() )['zas']->h2 ) );
over( 'zásah do iného vozňa sa nesčíta', false, $strel( 'h2', 1, 19.31, 2 )['znicene'] );
$r = $strel( 'h2' );
over( 'tretí zásah vlak zničí', array( true, 1000, 30000, 2, 49000, 80000 ), array( $r['znicene'], $r['zaplatil'], $r['nahrada'], $r['stav']['ostava'], $eur( 1 ), $eur( 2 ) ) );
$h = mytn_havarie_teraz( $teraz() )[0];
over( 'vrak na trati', array( 'kanon', 1, 4, false, 1200000 ), array( $h['typ'], $h['stav']->h2['diel'], count( $h['stav']->h2['zas'] ), $h['hraci'][0]['vinny'], $h['koniec'] - $h['cas'] ) );
over( 'misia zasiahnutého nie je nehoda', 'zrusena', $wpdb->get_var( 'SELECT stav FROM wp_mytn_misie WHERE user_id = 2' ) );
$v = mytn_hav_vysetri( 2, $h['id'], $teraz() );
over( 'zasiahnutý nemá trest ani nehodu v profile', array( null, 0, 0, 5000 ), array( $v['trest'], $v['profil']['havarie'], $v['profil']['zavinene'], $v['profil']['xp'] ) );
echo '     ', $v['verdikt'], "\n";
$wpdb->query( 'UPDATE wp_mytn_havarie SET cas = cas - 90000' );
over( 'ten istý hráč druhýkrát', array( false, 80000 ), array( $strel( 'h2' )['ok'], $eur( 2 ) ) );
foreach ( array( 3, 4 ) as $u ) {
	$strel( "h$u" );
	$strel( "h$u" );
	$r = $strel( "h$u" );
}
over( 'po treťom vlaku neostáva nič', array( true, 0, 80000 ), array( $r['znicene'], $r['stav']['ostava'], $eur( 4 ) ) );
over( 'štvrtý hráč je nepriestrelný', false, $strel( 'h5' )['ok'] );
update_user_meta( 5, 'mytn_nic_povol', 1 );
$strel( 'h5' );
$strel( 'h5' );
$r = $strel( 'h5' );
over( 's povolením sa zničiť dá, bez náhrady', array( true, 0, 50000 ), array( $r['znicene'], $r['nahrada'], $eur( 5 ) ) );
$wpdb->insert( 'wp_mytn_misie', array( 'user_id' => 6, 'zac' => 1, 'ciel' => 2, 'druh' => 'osobak', 'stav' => 'ide', 'gvd' => 1234, 'start' => 1, 'plan' => 1 ) );
over( 'vlak z poriadku, ktorý vedie hráč, je vlak hráča', false, $strel( '1234' )['ok'] );
over( 'iný strelec má svoje tri pokusy', 3, mytn_nic_stav( 7, array(), $teraz() )['ostava'] );
over( 'povolenie sa dá zapnúť aj vypnúť', array( 1, 0 ), array( rest( array( 'akcia' => 'kanonpovol', 'on' => 1 ) )['moj'], rest( array( 'akcia' => 'kanonpovol', 'on' => 0 ) )['moj'] ) );
// zarážadlo
update_user_meta( 7, 'x', 1 );
$u = array( 'id' => 7, 'cislo' => 'Os 1', 'v' => 20, 'cervena' => false, 'bezpov' => false, 'nadrych' => 0, 'naraza' => true, 'cuval' => false, 'vystraha' => 0, 'stalPred' => true, 'brzdil' => true, 'hlasil' => 1 );
$wpdb->insert( 'wp_mytn_havarie', array( 'a' => 7, 'b' => 0, 'cas' => $teraz(), 'stav' => 'nova', 'data' => json_encode( array( 'typ' => 'zozadu', 'hraci' => array( $u ), 'ai' => array( 'cislo' => 'zarážadlo', 'naraza' => false ) + $u ) ) ) );
$r = mytn_hav_vysetri( 7, $wpdb->insert_id, $teraz() );
over( 'prerazené zarážadlo', array( 4000, 300, 3 ), array( $r['trest']['peniaze'], $r['trest']['xp'], $r['trest']['tb']['n'] ) );
echo '     ', $r['verdikt'], "\n", $zle ? "ZLE: $zle\n" : "všetko ok\n";
exit( $zle ? 1 : 0 );
