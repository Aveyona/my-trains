<?php
/** My Trains: administrácia, Mapové údaje: krajiny, verzie, veľkosti, vyhľadávanie s ukážkou na mape. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Mapové údaje', 'Mapové údaje', 'manage_options', 'my-trains-mapy', 'mytn_admin_mapy' );
}, 13 );

add_action( 'admin_enqueue_scripts', function () {
	if ( ! isset( $_GET['page'] ) || 'my-trains-mapy' !== $_GET['page'] ) { // phpcs:ignore WordPress.Security.NonceVerification
		return;
	}
	wp_enqueue_script( 'mytn-mapy', mytn_asset( 'mapy.js' ), array(), null, true ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters
	$c = mytn_server();
	wp_add_inline_script( 'mytn-mapy', 'window.MYTN_CONFIG = ' . wp_json_encode( array( 'mapy' => $c ? preg_replace( '~/vlaky/?$~', '/mapy', $c['url'] ) : '', 'hra' => get_option( 'mytn_mapy_vyp' ) ? 0 : 1, 'url' => wp_make_link_relative( rest_url( 'my-trains/v1/mapy' ) ), 'nonce' => wp_create_nonce( 'wp_rest' ) ), JSON_HEX_TAG | JSON_HEX_AMP ) . ';', 'before' );
} );

function mytn_admin_mapy() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	?>
	<div class="wrap"><h1>My Trains: Mapové údaje</h1>
	<p style="max-width:900px">Celé mapy krajín uložené na našom serveri: domy, cesty, lesy, vody, výšky terénu a železnice so všetkými značkami. Hra ich nemusí sťahovať z cudzích služieb.</p>
	<style>
	#mytn-mapy{max-width:1240px}#mytn-mapy .kr{background:#fff;border:1px solid #c3c4c7;border-radius:4px;padding:14px 18px;margin:0 0 14px}#mytn-mapy .kr h2{margin:0 0 8px;font-size:18px}
	#mytn-mapy .st{display:inline-block;margin-left:8px;padding:2px 9px;border-radius:10px;font-size:12px;font-weight:600;background:#edfaef;color:#00691c}#mytn-mapy .st.pr{background:#fcf3dc;color:#7a5200}#mytn-mapy .st.zle{background:#fcf0f1;color:#a02222}
	#mytn-mapy .cis{display:flex;flex-wrap:wrap;gap:8px 26px;margin:10px 0}#mytn-mapy .cis b{display:block;font-size:18px;line-height:1.3}#mytn-mapy .cis span{color:#50575e}
	#mytn-mapy .hl{display:grid;grid-template-columns:minmax(300px,460px) 1fr;gap:14px;align-items:start}#mytn-mapy .hl form{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}#mytn-mapy .hl input[type=search]{flex:1 1 200px}#mytn-mapy .hl select{max-width:200px}
	#mytn-mapy .vy{max-height:560px;overflow:auto;border:1px solid #c3c4c7;background:#fff;border-radius:4px}#mytn-mapy .vy button{display:block;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid #f0f0f1;padding:8px 12px;cursor:pointer}#mytn-mapy .vy button:hover,#mytn-mapy .vy button.on{background:#f0f6fc}#mytn-mapy .vy button:focus-visible{outline:2px solid #2271b1;outline-offset:-2px}#mytn-mapy .vy small{display:block;color:#50575e}#mytn-mapy .vy p{padding:0 12px}
	#mytn-mapy .mp{position:relative;height:420px;border:1px solid #c3c4c7;border-radius:4px;overflow:hidden;background:#f2efe9}#mytn-mapy .mp canvas{width:100%;height:100%;display:block;cursor:grab;touch-action:none}#mytn-mapy .mp em{position:absolute;right:0;bottom:0;background:rgba(255,255,255,.85);padding:1px 6px;font-size:11px}#mytn-mapy .mp div{position:absolute;left:8px;top:8px;display:flex;flex-direction:column;gap:4px}
	#mytn-mapy .zn{margin:10px 0 0;max-height:220px;overflow:auto}#mytn-mapy .zn table{border-collapse:collapse}#mytn-mapy .zn td{padding:2px 14px 2px 0;vertical-align:top;overflow-wrap:anywhere}
	@media(max-width:900px){#mytn-mapy .hl{grid-template-columns:1fr}#mytn-mapy .mp{height:320px}}
	</style>
	<div id="mytn-mapy"><p>Načítavam…</p></div></div>
	<?php
}
