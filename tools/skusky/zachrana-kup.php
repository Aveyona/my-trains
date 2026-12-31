<?php
// Skúšobný hráč dostane elektráreň s kúpenou prestavbou na bežné koľaje. Používa zachrana.php a misie-vsetky.php.
return function ( $u ) {
	global $wpdb;
	$wpdb->insert( 'wp_mytn_garaz', array( 'user_id' => $u, 'typ' => 'elektraren', 'rusen' => 1, 'cena' => 99000, 'data' => '{"x":["sir"]}', 'cas' => 1 ) );
};
