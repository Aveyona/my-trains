<?php
/** My Trains: stránka Obchody hráčov. Hotové prevody majetku a eur medzi hráčmi, otvorené ponuky a stropy (includes/obchod.php). */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Obchody hráčov', 'Obchody hráčov', 'manage_options', 'my-trains-obchod', 'mytn_admin_obchod' );
} );

add_action( 'admin_post_mytn_obchod_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_obchod_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = mytn_obchod_nast();
	foreach ( MYTN_OBCH_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $n[ $k ] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	$n['zap'] = empty( $_POST['zap'] ) ? 0 : 1;
	update_option( 'mytn_obchod_nast', $n );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-obchod&ok=1' ) );
	exit;
} );

/** Dvojice hráčov, medzi ktorými za posledných 30 dní prešlo najviac peňazí: jeden poslal druhému alebo mu zaplatil iné ako hodnotu veci. */
function mytn_obch_podozrive() {
	global $wpdb;
	return (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM ( SELECT plati, dostane, COUNT(*) n, SUM(CASE WHEN druh = %s THEN cena ELSE 0 END) eur, SUM(CASE WHEN druh <> %s THEN cena - hodnota ELSE 0 END) nad FROM ' . mytn_obch_tab() . " WHERE stav = 'hotova' AND koniec > %d GROUP BY plati, dostane ) s WHERE n > 2 OR eur > 0 ORDER BY eur + ABS(nad) DESC LIMIT 20", 'eur', 'eur', time() - 30 * 86400 ) ); // phpcs:ignore WordPress.DB
}

function mytn_admin_obchod() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$n    = mytn_obchod_nast();
	$t    = mytn_obch_tab();
	$hrac = fn( $u ) => '<td><a href="' . esc_url( mytn_fin_url( (int) $u ) ) . '">' . esc_html( mytn_meno( (int) $u ) ) . '</a></td>';
	$tab  = fn( $H ) => '<table class="widefat striped" style="max-width:1100px"><thead><tr><th>' . implode( '</th><th>', array_map( 'esc_html', $H ) ) . '</th></tr></thead><tbody>';
	echo '<div class="wrap"><h1>Obchody hráčov</h1>';
	echo isset( $_GET['ok'] ) ? '<div class="notice notice-success"><p>Nastavenia sú uložené.</p></div>' : ''; // phpcs:ignore WordPress.Security.NonceVerification
	echo '<p>Hráči si v časti Moje impérium navzájom predávajú podiely, podniky, silá, bane a vozidlá a posielajú si herné eurá. Každý prevod je aj v Denníku správcu a v pohyboch na účte oboch hráčov.</p><h2>Posledné prevody</h2>';
	echo $tab( array( 'Kedy', 'Zaplatil', 'Dostal', 'Čo', 'Cena', 'Hodnota', 'Poplatok banke' ) ); // phpcs:ignore WordPress.Security.EscapeOutput -- hlavička je ošetrená
	$L = (array) $wpdb->get_results( "SELECT * FROM $t WHERE stav = 'hotova' ORDER BY koniec DESC, id DESC LIMIT 100" ); // phpcs:ignore WordPress.DB
	foreach ( $L as $r ) {
		echo '<tr><td>' . esc_html( mytn_rv_cas( 1000 * $r->koniec ) ) . '</td>' . $hrac( $r->plati ) . $hrac( $r->dostane ) . '<td>' . esc_html( $r->popis ) . '</td><td>' . esc_html( mytn_rv_eur( (int) $r->cena ) ) . '</td><td>' . ( 'eur' === $r->druh ? '' : esc_html( mytn_rv_eur( (int) $r->hodnota ) ) ) . '</td><td>' . ( (int) $r->poplatok ? esc_html( mytn_rv_eur( (int) $r->poplatok ) ) : '' ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput -- $hrac je ošetrené
	}
	echo $L ? '' : '<tr><td colspan="7">Zatiaľ žiadny prevod.</td></tr>';
	echo '</tbody></table><h2>Medzi kým ide najviac peňazí</h2><p>Posledných 30 dní. Pomôže odhaliť hráča s dvoma účtami: jeden účet druhému stále posiela eurá alebo mu platí inú cenu, ako je hodnota.</p>';
	echo $tab( array( 'Zaplatil', 'Dostal', 'Prevodov', 'Poslané eurá', 'Zaplatené nad hodnotu' ) ); // phpcs:ignore WordPress.Security.EscapeOutput
	$P = mytn_obch_podozrive();
	foreach ( $P as $r ) {
		echo '<tr>' . $hrac( $r->plati ) . $hrac( $r->dostane ) . '<td>' . (int) $r->n . '</td><td>' . esc_html( mytn_rv_eur( (int) $r->eur ) ) . '</td><td>' . esc_html( mytn_rv_eur( (int) $r->nad ) ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput
	}
	echo $P ? '' : '<tr><td colspan="5">Zatiaľ nič.</td></tr>';
	echo '</tbody></table><h2>Otvorené ponuky</h2>';
	echo $tab( array( 'Od', 'Čo', 'Cena', 'Hodnota', 'Komu', 'Podané' ) ); // phpcs:ignore WordPress.Security.EscapeOutput
	$O = (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t WHERE stav = 'ide' AND druh <> 'eur' AND cas > %d ORDER BY id DESC LIMIT 100", time() - $n['dni'] * 86400 ) ); // phpcs:ignore WordPress.DB
	foreach ( $O as $r ) {
		echo '<tr>' . $hrac( $r->kto ) . '<td>' . esc_html( ( 'kupa' === $r->typ ? 'Chce kúpiť: ' : 'Predáva: ' ) . $r->popis ) . '</td><td>' . esc_html( mytn_rv_eur( (int) $r->cena ) ) . '</td><td>' . esc_html( mytn_rv_eur( (int) $r->hodnota ) ) . '</td>' . ( (int) $r->komu ? $hrac( $r->komu ) : '<td>Všetkým</td>' ) . '<td>' . esc_html( mytn_rv_cas( 1000 * $r->cas ) ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput
	}
	echo $O ? '' : '<tr><td colspan="6">Žiadna.</td></tr>';
	echo '</tbody></table><h2>Pravidlá</h2><form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_obchod_nast">';
	wp_nonce_field( 'mytn_obchod_nast' );
	echo '<table class="form-table"><tr><th>Obchodovanie a posielanie eur</th><td><label><input type="checkbox" name="zap" value="1"' . checked( 1, $n['zap'], false ) . '> povolené</label></td></tr>';
	foreach ( MYTN_OBCH_CISLA as $k => $q ) {
		echo '<tr><th><label for="mo-' . esc_attr( $k ) . '">' . esc_html( $q[0] ) . '</label></th><td><input type="number" id="mo-' . esc_attr( $k ) . '" name="' . esc_attr( $k ) . '" min="' . (int) $q[1] . '" max="' . (int) $q[2] . '" value="' . (int) $n[ $k ] . '"></td></tr>';
	}
	echo '</table>';
	submit_button( 'Uložiť' );
	echo '</form></div>';
}
