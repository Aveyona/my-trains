<?php
/** My Trains: stránka Hermes. Zapnutie výpravcu v chate, reportov a komentárov, mesačný strop na umelú inteligenciu a koľko sa minulo. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Hermes', 'Hermes', 'manage_options', 'my-trains-hermes', 'mytn_admin_hermes' );
} );

function mytn_admin_hermes() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$usd = fn( $n ) => number_format( $n, 2, ',', ' ' ) . ' $';
	echo '<div class="wrap st"><h1>Hermes</h1>';
	if ( isset( $_POST['mytn_hermes'] ) && check_admin_referer( 'mytn_hermes' ) ) {
		update_option( 'mytn_hermes', array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1, 'report' => empty( $_POST['report'] ) ? 0 : 1, 'koment' => empty( $_POST['koment'] ) ? 0 : 1, 'denne' => max( 0, min( 100, (int) ( $_POST['denne'] ?? 10 ) ) ) ) );
		update_option( 'mytn_ai_strop', max( 0, min( 100, round( (float) str_replace( ',', '.', sanitize_text_field( wp_unslash( $_POST['strop'] ?? '5' ) ) ), 2 ) ) ) );
		echo '<div class="notice notice-success"><p>Uložené.</p></div>';
	}
	$n = mytn_hc_nast();
	$m = mytn_ai_minute_usd( 'misie' );
	$c = mytn_ai_minute_usd( 'chat' );
	mytn_st_styl();
	if ( ! mytn_hc_ide() ) {
		echo '<div class="notice notice-warning"><p>' . ( $n['zap'] ? 'Výpravca teraz neodpovedá. Musia bežať doplnky My Chat a My Hermes a Hermes v nich musí mať svoj účet.' : 'Výpravca je vypnutý.' ) . '</p></div>';
	}
	echo '<div class="st-k"><div><span>Minuté tento mesiac</span><b>' . esc_html( $usd( $m + $c ) ) . '</b><small>strop ' . esc_html( $usd( mytn_ai_strop() ) ) . '</small></div><div><span>Misie dňa</span><b>' . esc_html( $usd( $m ) ) . '</b><small>odložené ' . esc_html( $usd( MYTN_AI_MISIE ) ) . '</small></div><div><span>Otázky v chate</span><b>' . esc_html( $usd( $c ) ) . '</b><small>' . ( mytn_ai_smie( 'chat' ) ? 'ešte odpovedá' : 'strop je minutý, odpovedá hotovými vetami' ) . '</small></div></div>';
	echo '<form method="post" class="st-b">';
	wp_nonce_field( 'mytn_hermes' );
	echo '<h2>Nastavenie</h2>';
	foreach ( array( 'zap' => 'Výpravca odpovedá v miestnostiach Stanica a Misie', 'report' => 'Posiela report o 8:00, 12:00, 18:00 a 21:00', 'koment' => 'Píše dôležité udalosti: nehody, nákupy, dokončené príbehy, rekordy v pretekoch a jazdy od 300 km' ) as $k => $t ) {
		echo '<p><label><input type="checkbox" name="' . esc_attr( $k ) . '" value="1"' . checked( $n[ $k ], 1, false ) . '> ' . esc_html( $t ) . '</label></p>';
	}
	echo '<p><label>Strop na umelú inteligenciu za mesiac v dolároch<br><input type="text" inputmode="decimal" name="strop" class="small-text" value="' . esc_attr( str_replace( '.', ',', (string) mytn_ai_strop() ) ) . '"></label></p>';
	echo '<p><label>Voľných otázok na hráča za deň<br><input type="number" name="denne" min="0" max="100" class="small-text" value="' . (int) $n['denne'] . '"></label></p>';
	echo '<p>Stav hry, reporty a komentáre sú hotové vety a nestoja nič. Vyšetrovanie nehôd má vlastný denný limit a do stropu sa neráta. Zásahy zadané cez Hermesa sú v <a href="' . esc_url( admin_url( 'admin.php?page=my-trains-dennik&typ=hermes' ) ) . '">Denníku správcu</a>.</p>';
	echo '<p><button class="button button-primary" name="mytn_hermes" value="1">Uložiť</button></p></form></div>';
}
