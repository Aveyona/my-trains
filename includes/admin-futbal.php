<?php
/** My Trains: futbal v administrácii. Výsledky a rozpis zápasov, nastavenia štadiónov a stávok ( includes/stadiony.php, includes/stavky.php ). */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Futbal', 'Futbal', 'manage_options', 'my-trains-futbal', 'mytn_admin_futbal' );
} );

/** Ligové zápasy, ktoré sa už mali odohrať a výsledok im chýba. */
function mytn_zap_chyba( $now = 0 ) {
	global $wpdb;
	$now = $now ? $now : time();
	$d   = mytn_sta_den( $now );
	return (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM ' . mytn_zap_tab() . " WHERE druh = 'L' AND stav = 0 AND den <= %s", $now >= mytn_sta_cas( $d, 20 ) ? $d : mytn_sta_posun( $d, -1 ) ) ); // phpcs:ignore WordPress.DB
}

/** Zásah do zápasu, ktorý ešte nie je vyplatený: vysledok, den ( iný deň, zápas sa ešte len odohrá ) alebo zrus. Vráti '' alebo dôvod, prečo sa nedá. */
function mytn_zap_uprav( $id, $co, $den, $gd, $gh, $now ) {
	global $wpdb;
	$t = mytn_zap_tab();
	$z = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE id = %d", $id ) ); // phpcs:ignore WordPress.DB
	if ( ! $z || (int) $z->vypl ) {
		return 'Zápas je už vyplatený, výsledok sa nedá zmeniť.';
	}
	if ( ! mytn_zap_datum( $den ) ) {
		return 'Dátum zápasu nie je správny.';
	}
	if ( 'vysledok' === $co && ( null === $gd || null === $gh || $gd < 0 || $gh < 0 || $gd > 30 || $gh > 30 ) ) {
		return 'Napíš góly oboch tímov.';
	}
	if ( 'vysledok' === $co && $now < mytn_sta_cas( $den, MYTN_STA_UZAV ) ) {
		return 'Výsledok sa dá zapísať až v deň zápasu po ' . MYTN_STA_UZAV . ':00, keď sú stávky uzavreté.';
	}
	$S = array( 'vysledok' => array( 1, 1 ), 'den' => array( 0, 0 ), 'zrus' => array( 2, 0 ) )[ $co ] ?? null;
	if ( ! $S ) {
		return 'Neznámy zásah.';
	}
	$v = 1 === $S[0];
	$n = $wpdb->query( $wpdb->prepare( "UPDATE $t SET stav = %d, skut = %d, gd = %d, gh = %d, den = %s, cas = %d WHERE id = %d AND vypl = 0", $S[0], $S[1], $v ? $gd : 0, $v ? $gh : 0, $den, $now, $id ) ); // phpcs:ignore WordPress.DB
	return $n ? '' : 'Zmenu sa nepodarilo uložiť. Možno sa medzitým zápas vyplatil alebo domáci v ten deň už hrajú.';
}

function mytn_zap_datum( $d ) {
	return is_string( $d ) && preg_match( '/^(20\d\d)-(\d\d)-(\d\d)$/', $d, $m ) && checkdate( (int) $m[2], (int) $m[3], (int) $m[1] );
}

function mytn_futbal_spat( $chyba, $ok ) {
	wp_safe_redirect( add_query_arg( $chyba ? array( 'zle' => rawurlencode( $chyba ) ) : array( 'ok' => $ok ), admin_url( 'admin.php?page=my-trains-futbal' ) ) );
	exit;
}

function mytn_futbal_smie( $k ) {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( $k ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
}

add_action( 'admin_post_mytn_futbal_zapas', function () {
	mytn_futbal_smie( 'mytn_futbal_zapas' );
	$P = array_map( fn( $x ) => is_string( $x ) ? sanitize_text_field( $x ) : '', wp_unslash( $_POST ) );
	$g = fn( $k ) => preg_match( '/^\d{1,2}$/', $P[ $k ] ?? '' ) ? (int) $P[ $k ] : null;
	mytn_futbal_spat( mytn_zap_uprav( (int) ( $P['id'] ?? 0 ), $P['co'] ?? '', $P['den'] ?? '', $g( 'gd' ), $g( 'gh' ), time() ), 1 );
} );

add_action( 'admin_post_mytn_futbal_novy', function () {
	mytn_futbal_smie( 'mytn_futbal_novy' );
	$P = array_map( fn( $x ) => is_string( $x ) ? sanitize_text_field( $x ) : '', wp_unslash( $_POST ) );
	$d = $P['den'] ?? '';
	if ( ! mytn_zap_datum( $d ) || $d < mytn_sta_den( time() ) ) {
		mytn_futbal_spat( 'Vyber dnešný alebo neskorší deň.', 0 );
	}
	mytn_futbal_spat( mytn_zap_pridaj( 'L', max( 0, min( 99, (int) ( $P['kolo'] ?? 0 ) ) ), $d, $P['dom'] ?? '', $P['hos'] ?? '' ) ? '' : 'Zápas sa nepridal. Vyber dva rôzne tímy, domáci môžu mať v jeden deň len jeden zápas.', 2 );
} );

add_action( 'admin_post_mytn_futbal_nast', function () {
	mytn_futbal_smie( 'mytn_futbal_nast' );
	$n = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1, 'szap' => empty( $_POST['szap'] ) ? 0 : 1, 'mimo' => array_values( array_intersect( array_keys( MYTN_STADIONY ), array_map( 'sanitize_key', (array) wp_unslash( $_POST['mimo'] ?? array() ) ) ) ) );
	foreach ( mytn_sta_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_stadiony_nast', $n );
	mytn_futbal_spat( '', 1 );
} );

function mytn_admin_futbal() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$n    = mytn_sta_nast();
	$dnes = mytn_sta_den( time() );
	$Z    = (array) $wpdb->get_results( $wpdb->prepare( 'SELECT z.*, (SELECT COUNT(*) FROM ' . mytn_stavky_tab() . ' s WHERE s.zapas = z.id) st, (SELECT COALESCE(SUM(eur), 0) FROM ' . mytn_stavky_tab() . ' s WHERE s.zapas = z.id) eur FROM ' . mytn_zap_tab() . " z WHERE (z.druh = 'L' AND (z.den >= %s OR z.vypl = 0)) OR (z.druh = 'P' AND z.den >= %s) ORDER BY z.den, z.id LIMIT 300", mytn_sta_posun( $dnes, -10 ), mytn_sta_posun( $dnes, -4 ) ) ); // phpcs:ignore WordPress.DB
	$V    = fn( $m ) => implode( '', array_map( fn( $id, $q ) => '<option value="' . esc_attr( $id ) . '">' . esc_html( $q['m'] ) . '</option>', array_keys( MYTN_STADIONY ), MYTN_STADIONY ) );
	$url  = esc_url( admin_url( 'admin-post.php' ) );
	echo '<div class="wrap"><h1>Futbal</h1>';
	// phpcs:disable WordPress.Security.NonceVerification
	echo isset( $_GET['ok'] ) ? '<div class="notice notice-success"><p>Uložené.</p></div>' : '';
	echo isset( $_GET['zle'] ) ? '<div class="notice notice-error"><p>' . esc_html( sanitize_text_field( wp_unslash( $_GET['zle'] ) ) ) . '</p></div>' : '';
	// phpcs:enable
	echo '<h2>Zápasy</h2><p>Výsledok ligového zápasu zapíš po jeho skončení. Do 30 minút ho môžeš opraviť, potom sa vyplatia majitelia štadióna aj stávky a výsledok sa už nemení. Keď výsledok nezapíšeš do ' . (int) MYTN_STA_CAKA . ' dní po zápase do ' . (int) MYTN_STA_UZAV . ':00, vyžrebuje ho hra a hráčom ukáže, že nie je skutočný. Dátum je zo začiatku prvý deň kola, oprav ho na skutočný deň zápasu, lebo podľa neho sa uzatvárajú stávky. Prípravné zápasy rozpisuje a žrebuje hra sama.</p>';
	echo '<table class="widefat striped" style="max-width:1100px"><thead><tr><th>Zápas</th><th>Stávky</th><th>Stav</th><th>Dátum a výsledok</th></tr></thead><tbody>';
	foreach ( $Z as $z ) {
		$stav = array( 'Čaká', (int) $z->skut ? 'Skutočný výsledok' : 'Vyžrebovala hra', 'Zrušený' )[ (int) $z->stav ] . ( (int) $z->vypl ? ', vyplatené' : ( (int) $z->stav ? ', dá sa ešte opraviť' : '' ) );
		echo '<tr><td><strong>' . esc_html( mytn_zap_popis( $z ) ) . '</strong><br>' . ( 'L' === $z->druh ? 'Liga' . ( (int) $z->kolo ? ', ' . (int) $z->kolo . '. kolo' : '' ) : 'Prípravný zápas' ) . '</td><td>' . ( (int) $z->st ? (int) $z->st . ', spolu ' . esc_html( mytn_rv_eur( (int) $z->eur ) ) : 'Žiadne' ) . '</td><td>' . esc_html( $stav ) . '</td><td>';
		if ( 'L' === $z->druh && ! (int) $z->vypl ) {
			echo '<form method="post" action="' . $url . '" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><input type="hidden" name="action" value="mytn_futbal_zapas"><input type="hidden" name="id" value="' . (int) $z->id . '">'; // phpcs:ignore WordPress.Security.EscapeOutput -- $url je cez esc_url
			wp_nonce_field( 'mytn_futbal_zapas', '_wpnonce', false );
			echo '<input type="date" name="den" aria-label="Deň zápasu" required value="' . esc_attr( $z->den ) . '"><input type="number" name="gd" aria-label="Góly domácich" min="0" max="30" style="width:60px" value="' . ( 1 === (int) $z->stav ? (int) $z->gd : '' ) . '">:<input type="number" name="gh" aria-label="Góly hostí" min="0" max="30" style="width:60px" value="' . ( 1 === (int) $z->stav ? (int) $z->gh : '' ) . '"><button class="button button-primary" name="co" value="vysledok">Zapísať výsledok</button><button class="button" name="co" value="den">Zmeniť deň</button><button class="button" name="co" value="zrus">Zrušiť a vrátiť stávky</button></form>';
		} else {
			echo esc_html( gmdate( 'j. n. Y', strtotime( $z->den . ' UTC' ) ) );
		}
		echo '</td></tr>';
	}
	echo $Z ? '' : '<tr><td colspan="4">Žiadne zápasy.</td></tr>';
	echo '</tbody></table><h2>Pridať ligový zápas</h2><p>Od 6. marca 2027 sa hrá nadstavba. Jej dvojice budú známe až po 22. kole, pridaj ich tu.</p><form method="post" action="' . $url . '"><input type="hidden" name="action" value="mytn_futbal_novy">'; // phpcs:ignore WordPress.Security.EscapeOutput
	wp_nonce_field( 'mytn_futbal_novy' );
	echo '<p><label>Kolo <input type="number" name="kolo" min="1" max="99" style="width:70px" required></label> <label>Deň <input type="date" name="den" required></label> <label>Domáci <select name="dom">' . $V( 0 ) . '</select></label> <label>Hostia <select name="hos">' . $V( 0 ) . '</select></label></p>'; // phpcs:ignore WordPress.Security.EscapeOutput -- $V escapuje
	submit_button( 'Pridať zápas', 'secondary' );
	echo '</form><h2>Nastavenia</h2><p>Štadión si môže kúpiť viac hráčov, každý za plnú cenu a s celým ziskom. Zisk patrí tomu, kto ho vlastnil aspoň deň pred zápasom. Staviť môže len majiteľ štadióna a len za herné eurá.</p><form method="post" action="' . $url . '"><input type="hidden" name="action" value="mytn_futbal_nast">'; // phpcs:ignore WordPress.Security.EscapeOutput
	wp_nonce_field( 'mytn_futbal_nast' );
	echo '<p><label><input type="checkbox" name="zap" value="1"' . checked( 1, $n['zap'], false ) . '> Hráči môžu kupovať štadióny. Po vypnutí im kúpené ostanú a zarábajú ďalej.</label></p><p><label><input type="checkbox" name="szap" value="1"' . checked( 1, $n['szap'], false ) . '> Hráči môžu stavať na zápasy. Podané stávky sa vyplatia aj po vypnutí.</label></p><table class="form-table">';
	foreach ( mytn_sta_polia() as $k => $q ) {
		$id = 0 === strpos( $k, 'cena_' ) ? substr( $k, 5 ) : '';
		echo '<tr><th><label for="f-' . esc_attr( $k ) . '">' . esc_html( $q[0] ) . '</label></th><td><input type="number" id="f-' . esc_attr( $k ) . '" name="' . esc_attr( $k ) . '" min="' . (int) $q[1] . '" max="' . (int) $q[2] . '" value="' . (int) $n[ $k ] . '">' . ( $id ? ' <label><input type="checkbox" name="mimo[]" value="' . esc_attr( $id ) . '"' . checked( true, in_array( $id, $n['mimo'], true ), false ) . '> klub vypadol z ligy, nepredávať a vykúpiť za plnú cenu</label>' : '' ) . '</td></tr>';
	}
	echo '</table>';
	submit_button( 'Uložiť nastavenia' );
	echo '</form></div>';
}
