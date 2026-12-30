<?php
/**
 * My Trains: stránka Grafikony (/grafikony) na prezeranie poriadku: odchody a príchody stanice, trať a vlak. Beží bez 3D hry a bez prihlásenia.
 * Vzhľad a výpočty sú v src/grafikony.js, meškania počíta ten istý kód ako hra (src/grafikon.js) zo zásahov v tabuľke mytn_zasahy.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function mytn_grafikony_url() {
	return mytn_url() . 'grafikony';
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/grafikony', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => function () {
			$r = new WP_REST_Response( array( 'zas' => mytn_zasahy_od( 0, (int) round( microtime( true ) * 1000 ) ) ) );
			$r->header( 'Cache-Control', 'public, max-age=30' );
			return $r;
		},
	) );
} );

function mytn_grafikony_render() {
	status_header( 200 );
	header( 'Content-Type: text/html; charset=utf-8' );
	header( 'Cache-Control: no-cache' );
	$cfg = array(
		'grafikon'   => mytn_data( 'grafikon.json' ),
		'trate'      => mytn_data( 'trate.json' ),
		'udaje'      => mytn_data( 'grafikony.json' ),
		'mimoriadne' => mytn_mimoriadnosti()['naklad'],
		'zasahy'     => wp_make_link_relative( rest_url( 'my-trains/v1/grafikony' ) ),
		'hra'        => mytn_url(),
	);
	?>
<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Grafikony vlakov · My Trains</title>
<meta name="description" content="Odchody, príchody a trasy vlakov na Slovensku podľa cestovného poriadku ŽSR v hre My Trains, aj s Tatrami.">
<meta name="theme-color" content="#0a2540">
<link rel="icon" type="image/svg+xml" href="<?php echo esc_url( mytn_asset( 'icon.svg' ) ); ?>">
<link rel="stylesheet" href="<?php echo esc_url( mytn_asset( 'grafikony.css' ) ); ?>">
</head>
<body>
<div id="g"><p class="nac">Načítavam grafikon…</p><noscript>Stránka potrebuje zapnutý JavaScript.</noscript></div>
<script>window.GRAFIKONY = <?php echo wp_json_encode( $cfg, JSON_HEX_TAG | JSON_HEX_AMP ); ?>;</script>
<script src="<?php echo esc_url( mytn_asset( 'grafikony.js' ) ); ?>"></script>
</body>
</html>
	<?php
}
