<?php
/**
 * My Trains: mimoriadnosti v premávke. Raz za deň sa vylosuje, ktoré vlaky budú meškať, kde a prečo; uloží sa to ako zadržanie vlaku (mytn_zasahy),
 * takže to isté vidia všetci hráči aj server premávky. Mimoriadne nákladné vlaky sú na konci grafikonu (tools/mimoriadne.py).
 * Oboje sa vypína v administrácii: My Trains, Prehľad.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_MESKA = 0.05; // podiel vlakov, ktoré v daný deň meškajú

/** Nastavenie: array( 'mesk' => meškania, 'naklad' => mimoriadne nákladné vlaky ). */
function mytn_mimoriadnosti() {
	$o = get_option( 'mytn_mimoriadnosti' );
	return ( is_array( $o ) ? $o : array() ) + array( 'mesk' => 1, 'naklad' => 1 );
}

/** Vylosuje meškania na dnešný deň, ak ešte nie sú. Volá sa pri ohlasovaní hráčov. */
function mytn_meskania_dna( $now ) {
	global $wpdb;
	$den = ( new DateTimeImmutable( '@' . intdiv( $now, 1000 ) ) )->setTimezone( new DateTimeZone( 'Europe/Bratislava' ) )->format( 'Y-m-d' );
	if ( get_option( 'mytn_mesk_den' ) === $den ) {
		return 0;
	}
	update_option( 'mytn_mesk_den', $den, true );
	$g = mytn_mimoriadnosti()['mesk'] ? json_decode( (string) file_get_contents( MYTN_DIR . 'assets/grafikon.json' ), true ) : null; // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( ! $g ) {
		return 0;
	}
	$q = (int) ( new DateTimeImmutable( $g['od'] ) )->diff( new DateTimeImmutable( $den ) )->format( '%r%a' );
	if ( $q < 0 || $q >= $g['dni'] ) {
		return 0;
	}
	$z0 = ( ( new DateTimeImmutable( $den . ' 12:00:00', new DateTimeZone( 'Europe/Bratislava' ) ) )->getTimestamp() - 43200 ) * 1000;
	$n  = 0;
	foreach ( $g['tr'] as $i => $t ) {
		if ( ! ( hexdec( $g['cal'][ $t[2] ][ $q >> 2 ] ) >> ( $q & 3 ) & 1 ) || wp_rand( 0, 9999 ) >= MYTN_MESKA * 10000 ) {
			continue;
		}
		$k = wp_rand( 0, max( 0, intdiv( count( $t[5] ), 3 ) - 2 ) );
		if ( $z0 + $t[5][ 3 * $k + 2 ] * 30000 < $now + 600000 ) {
			continue; // vlak odtiaľ už odišiel alebo hneď odíde
		}
		$l  = wp_rand( 1, 100 );
		$s  = $l <= 60 ? wp_rand( 120, 300 ) : ( $l <= 90 ? wp_rand( 300, 900 ) : wp_rand( 900, 2100 ) );
		$id = $q * 10000 + $i;
		if ( mytn_zasah( $id ) ) {
			continue; // vlak už zadržal výpravca
		}
		$wpdb->replace( $wpdb->prefix . 'mytn_zasahy', array( 'gvd' => $id, 'data' => wp_json_encode( array( $k => $s, 'd' => $s < 300 ? wp_rand( 0, 3 ) : wp_rand( 2, 7 ) ) ), 'cas' => $now ), array( '%d', '%s', '%d' ) ); // phpcs:ignore WordPress.DB
		++$n;
	}
	return $n;
}

add_action( 'admin_post_mytn_mimoriadnosti', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_mimoriadnosti' );
	update_option( 'mytn_mimoriadnosti', array( 'mesk' => empty( $_POST['mesk'] ) ? 0 : 1, 'naklad' => empty( $_POST['naklad'] ) ? 0 : 1 ), true );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains&ulozene=1' ) );
	exit;
} );

function mytn_mimoriadnosti_form() {
	$o = mytn_mimoriadnosti();
	?>
	<div class="card" style="max-width:900px">
		<h2>Mimoriadnosti v premávke</h2>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_mimoriadnosti">
			<?php wp_nonce_field( 'mytn_mimoriadnosti' ); ?>
			<p><label><input type="checkbox" name="mesk" value="1"<?php checked( $o['mesk'], 1 ); ?>> Náhodné meškania vlakov</label><br><span class="description">Každý deň mešká asi 5 % vlakov, väčšina do 5 minút. Vypnutie platí od ďalšieho dňa, dnešné meškania dobehnú.</span></p>
			<p><label><input type="checkbox" name="naklad" value="1"<?php checked( $o['naklad'], 1 ); ?>> Mimoriadne nákladné vlaky</label><br><span class="description">Vymyslené vlaky, ktoré idú len v niektoré dni, spolu asi 27 denne.</span></p>
			<p><button class="button button-primary">Uložiť</button></p>
		</form>
	</div>
	<?php
}
