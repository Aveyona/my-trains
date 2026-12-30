<?php
/** Domáca stanica hráča: predvolená, uloženie k účtu, neznámy názov. Spustenie: php tools/skusky/domov.php (treba pdo_sqlite) */
require __DIR__ . '/server-zaklad.php';
over( 'nový hráč nemá uloženú stanicu', '', mytn_domov( 1 ) );
over( 'uloženie', array( 'domov' => 'Čierny Balog' ), mytn_domov_uloz( 1, 'Čierny Balog' ) );
over( 'ostala uložená', 'Čierny Balog', mytn_domov( 1 ) );
foreach ( array( 'Praha hl. n.', '', 5, array( 'Žilina' ) ) as $n ) {
	over( 'neplatná ' . wp_json_encode( $n ), true, is_wp_error( mytn_domov_uloz( 1, $n ) ) );
}
over( 'neplatná nič nezmenila', 'Čierny Balog', mytn_domov( 1 ) );
over( 'iný hráč má svoju', '', mytn_domov( 2 ) );
