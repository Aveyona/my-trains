<?php
/** Poloha vlaku tak, ako ju po prepísaní serverom dostane druhý hráč (mytn_poloha_clean). Na vstupe JSON z poza(), na výstupe JSON. Používajú ju stretnutie-hracov.mjs a stretnutie-hra.mjs: údaj, ktorý server nepozná, sa k druhému hráčovi nedostane. */
define( 'ABSPATH', '/' );
define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' );
foreach ( array( 'add_action', 'add_filter', 'register_activation_hook', 'add_shortcode' ) as $f ) { eval( "function $f() {}" ); }
function sanitize_text_field( $t ) { return trim( strip_tags( (string) $t ) ); }
foreach ( array( 'supravy', 'garaz', 'nehody', 'online' ) as $f ) { require_once MYTN_DIR . "includes/$f.php"; }
echo json_encode( mytn_poloha_clean( json_decode( stream_get_contents( STDIN ), true ) ), JSON_UNESCAPED_UNICODE );
