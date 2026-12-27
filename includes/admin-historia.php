<?php
/** My Trains: administrácia, História trate (nehody, meškania, odstavené vozne) a stav servera premávky. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: História trate', 'História trate', 'manage_options', 'my-trains-historia', 'mytn_admin_historia' );
}, 12 );

/** JSON zo servera premávky, pamätá sa pol minúty; null = neodpovedá. */
function mytn_server_citaj( $cesta ) {
	$c = mytn_server();
	if ( ! $c ) {
		return null;
	}
	$k = 'mytn_sc_' . md5( $cesta );
	$d = get_transient( $k );
	if ( is_array( $d ) ) {
		return $d;
	}
	$r = wp_remote_get( $c['url'] . $cesta, array( 'timeout' => 8 ) );
	$d = is_wp_error( $r ) || 200 !== (int) wp_remote_retrieve_response_code( $r ) ? null : json_decode( wp_remote_retrieve_body( $r ), true );
	if ( is_array( $d ) ) {
		set_transient( $k, $d, 30 );
		return $d;
	}
	return null;
}

function mytn_admin_historia() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$typy = array( 'nehoda' => 'Nehody', 'praca' => 'Odpratávanie', 'otvorene' => 'Otvorenie trate', 'meskanie' => 'Meškania', 'vozne' => 'Odstavené vozne', 'odtiahnute' => 'Odtiahnuté' );
	$dni  = isset( $_GET['dni'] ) && in_array( (int) $_GET['dni'], array( 1, 7, 30 ), true ) ? (int) $_GET['dni'] : 7; // phpcs:ignore WordPress.Security.NonceVerification
	$typ  = isset( $_GET['typ'] ) && isset( $typy[ $_GET['typ'] ] ) ? sanitize_key( $_GET['typ'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	$od   = ( (int) floor( time() / 60 ) * 60 - $dni * DAY_IN_SECONDS ) * 1000;
	$url  = admin_url( 'admin.php?page=my-trains-historia' );
	$s    = mytn_server_citaj( '/stav.json' );
	$h    = $s ? mytn_server_citaj( '/historia.json?n=3000&od=' . $od ) : null;
	echo '<div class="wrap"><h1>My Trains: História trate</h1>';
	if ( ! mytn_server() ) {
		echo '<div class="notice notice-info inline"><p>Server premávky nie je nastavený. Hra počíta vlaky v prehliadači a históriu si nepamätá.</p></div></div>';
		return;
	}
	if ( ! is_array( $h ) ) {
		echo '<div class="notice notice-error inline"><p>Server premávky neodpovedá. Skús stránku obnoviť, pri dlhšom výpadku pozri My Hetzner.</p></div></div>';
		return;
	}
	$karty = array( 'Vlakov na trati' => $s['vlakov'] ?? 0, 'Mešká viac ako 5 min' => $s['meska'] ?? 0, 'Hráčov online' => $s['zivo'] ?? 0, 'Čaká na cestu' => $s['cakaju'] ?? 0, 'Nehody na trati' => $s['nehody'] ?? 0, 'Odstavené súpravy' => $s['vozne'] ?? 0 );
	echo '<div style="display:flex;flex-wrap:wrap;gap:10px;margin:14px 0">';
	foreach ( $karty as $n => $v ) {
		echo '<div class="card" style="margin:0;padding:10px 16px;min-width:130px"><strong style="font-size:22px;line-height:1.3">' . (int) $v . '</strong><br>' . esc_html( $n ) . '</div>';
	}
	echo '</div>';
	$pocty = array_count_values( array_column( $h, 'typ' ) );
	echo '<p>';
	foreach ( array( 1 => '24 hodín', 7 => '7 dní', 30 => '30 dní' ) as $d => $n ) {
		echo '<a class="button' . ( $d === $dni ? ' button-primary' : '' ) . '" href="' . esc_url( add_query_arg( array( 'dni' => $d, 'typ' => $typ ), $url ) ) . '">' . esc_html( $n ) . '</a> ';
	}
	echo '</p><ul class="subsubsub"><li><a href="' . esc_url( add_query_arg( 'dni', $dni, $url ) ) . '"' . ( $typ ? '' : ' class="current"' ) . '>Všetko <span class="count">(' . count( $h ) . ')</span></a></li>';
	foreach ( $typy as $k => $n ) {
		echo '<li> | <a href="' . esc_url( add_query_arg( array( 'dni' => $dni, 'typ' => $k ), $url ) ) . '"' . ( $k === $typ ? ' class="current"' : '' ) . '>' . esc_html( $n ) . ' <span class="count">(' . (int) ( $pocty[ $k ] ?? 0 ) . ')</span></a></li>';
	}
	echo '</ul><table class="widefat striped" style="clear:both;max-width:1100px"><thead><tr><th style="width:130px">Kedy</th><th style="width:140px">Druh</th><th>Čo sa stalo</th><th style="width:90px">Miesto</th></tr></thead><tbody>';
	$n = 0;
	foreach ( array_reverse( $h ) as $u ) {
		if ( ( $typ && ( $u['typ'] ?? '' ) !== $typ ) || ++$n > 500 ) {
			continue;
		}
		$m = isset( $u['x'], $u['y'] ) ? '<a href="' . esc_url( sprintf( 'https://www.openstreetmap.org/?mlat=%1$.5F&mlon=%2$.5F#map=16/%1$.5F/%2$.5F', $u['y'], $u['x'] ) ) . '" target="_blank" rel="noopener">mapa ↗</a>' : '';
		echo '<tr><td>' . esc_html( wp_date( 'j. n. H:i', (int) ( ( $u['t'] ?? 0 ) / 1000 ) ) ) . '</td><td>' . esc_html( $typy[ $u['typ'] ?? '' ] ?? '' ) . '</td><td>' . esc_html( $u['text'] ?? '' ) . '</td><td>' . $m . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput
	}
	if ( ! $n ) {
		echo '<tr><td colspan="4">V tomto období sa nič nestalo.</td></tr>';
	}
	echo '</tbody></table>' . ( $n > 500 ? '<p>Zobrazených je najnovších 500 z ' . (int) $n . ' záznamov.</p>' : '' ) . '<p class="description">Server si históriu pamätá 30 dní.</p>';
	mytn_trasa_admin();
	echo '</div>';
}
