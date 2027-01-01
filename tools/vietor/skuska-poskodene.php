<?php
// Poškodené súbory nesmú čítanie GRIB zacykliť ani zhodiť. Použitie: php tools/vietor/skuska-poskodene.php súbor.grb
define( 'ABSPATH', '/' ); define( 'HOUR_IN_SECONDS', 3600 ); define( 'MINUTE_IN_SECONDS', 60 ); function add_action() {}
set_error_handler( function ( $c, $t, $f, $r ) { throw new ErrorException( "$t, riadok $r" ); } );
require dirname( __DIR__, 2 ) . '/includes/vietor.php'; $b = file_get_contents( $argv[1] ); $dobre = count( mytn_grib( $b ) ); mt_srand( 1 ); set_time_limit( 50 );
$zle = 0; $max = 0; $S = array( 'dĺžka 0' => substr_replace( $b, str_repeat( "\0", 8 ), 8, 8 ), 'prázdny' => '', 'polovica' => substr( $b, 0, strlen( $b ) >> 1 ), 'dĺžka časti 0' => substr_replace( $b, "\0\0\0\0", 16, 4 ) );
for ( $i = 0; $i < 200; $i++ ) { $x = $b; for ( $j = 0; $j < 3; $j++ ) $x[ mt_rand( 0, 300 ) ] = chr( mt_rand( 0, 255 ) ); $S[ "náhodný $i" ] = $x; }
foreach ( $S as $n => $x ) { $t = microtime( true ); try { mytn_grib( $x ); } catch ( Throwable $e ) { $zle++; echo "CHYBA $n: ", $e->getMessage(), "\n"; } $max = max( $max, microtime( true ) - $t ); }
printf( "%d polí z dobrého súboru, %d poškodených, chýb %d, najdlhšie %.2f s\n", $dobre, count( $S ), $zle, $max ); exit( $zle || $dobre < 30 ? 1 : 0 );
