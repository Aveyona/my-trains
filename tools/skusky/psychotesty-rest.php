<?php
/** Jedna požiadavka pre psychotesty.mjs: php psychotesty-rest.php súbor-so-stavom vycvik|psychotest < telo. */
function mytn_server_ohlas() {}
ob_start();
require __DIR__ . '/server-zaklad.php';
$META = json_decode( (string) @file_get_contents( $argv[1] ), true ) ?: array();
$q = new WP_REST_Request( json_decode( file_get_contents( 'php://stdin' ), true ) );
$r = 'vycvik' === $argv[2] ? mytn_vycvik_rest( $q ) : mytn_psy_rest( $q );
file_put_contents( $argv[1], json_encode( $META ) );
$x = ob_get_clean();
echo json_encode( is_wp_error( $r ) ? array( 'chyba' => $r->get_error_message() ) : array( 'r' => $r, 'k' => mytn_psy( 1 )['q']['k'] ?? null, 'x' => $x ) );
