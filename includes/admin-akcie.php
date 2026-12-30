<?php
/** My Trains: stránka Akcie a kódy. Vyššia odmena na vybraný čas a darčekové kódy. Výplatu robí includes/akcie.php. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_AKC_NAS  = array( 100 => 'bez zmeny', 125 => '1,25×', 150 => '1,5×', 200 => '2×', 300 => '3×', 500 => '5×' );
const MYTN_AKC_TRVA = array( 1 => '1 hodinu', 2 => '2 hodiny', 4 => '4 hodiny', 24 => '1 deň', 48 => '2 dni', 72 => '3 dni', 168 => '7 dní' );
const MYTN_KOD_TRVA = array( 1 => '1 deň', 7 => '7 dní', 30 => '30 dní', 90 => '90 dní', 365 => '1 rok' );

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Akcie a kódy', 'Akcie a kódy', 'manage_options', 'my-trains-akcie', 'mytn_admin_akcie' );
} );

/** Uloží akciu alebo kód z formulára, prípadne ich ukončí. Vráti hlášku alebo chybu. */
function mytn_akc_uloz( $co, $in, $kto ) {
	global $wpdb;
	$p   = $wpdb->prefix;
	$now = mytn_ch_teraz();
	$zle = fn( $t ) => new WP_Error( 'akcia', $t );
	if ( 'akciakon' === $co || 'kodkon' === $co ) {
		$t = 'kodkon' === $co ? 'mytn_kody' : 'mytn_akcie';
		$wpdb->query( $wpdb->prepare( "UPDATE {$p}$t SET kon = %d WHERE id = %d AND kon > %d", $now, (int) ( $in['id'] ?? 0 ), $now ) ); // phpcs:ignore WordPress.DB
		if ( 'akciakon' === $co ) { // s akciou zmizne aj jej oznam
			$wpdb->query( $wpdb->prepare( "UPDATE {$p}mytn_oznamy o JOIN {$p}mytn_akcie a ON a.raz = o.raz SET o.kon = %d WHERE a.id = %d AND o.kon > %d", $now, (int) ( $in['id'] ?? 0 ), $now ) ); // phpcs:ignore WordPress.DB
		}
		return 'kodkon' === $co ? 'Kód už neplatí. Kto ho použil, odmena mu ostáva.' : 'Akcia je ukončená.';
	}
	if ( 'kod' === $co ) {
		$kod = mytn_kod_tvar( $in['kod'] ?? '' );
		$eur = (int) ( $in['eur'] ?? 0 );
		$xp  = (int) ( $in['xp'] ?? 0 );
		$naj = (int) ( $in['naj'] ?? 0 );
		$dni = (int) ( $in['trva'] ?? 0 );
		if ( strlen( $kod ) < 4 ) {
			return $zle( 'Kód musí mať aspoň 4 písmená alebo číslice.' );
		}
		if ( $eur < 0 || $eur > MYTN_EUR_MAX || $xp < 0 || $xp > MYTN_KOD_XP || ( ! $eur && ! $xp ) || $naj < 0 || $naj > 1000000 || ! isset( MYTN_KOD_TRVA[ $dni ] ) ) {
			return $zle( 'Zadaj odmenu do ' . mytn_rv_eur( MYTN_EUR_MAX ) . ' alebo do ' . mytn_st_c( MYTN_KOD_XP ) . ' XP a počet použití.' );
		}
		$n = $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$p}mytn_kody (kod, eur, xp, naj, kon, kto, cas) VALUES (%s, %d, %d, %d, %d, %d, %d)", $kod, $eur, $xp, $naj, $now + $dni * MYTN_DEN_MS, $kto, $now ) ); // phpcs:ignore WordPress.DB
		return 1 === (int) $n ? 'Kód ' . $kod . ' platí. Hráč ho zadá v hre na Karte rušňovodiča.' : $zle( 'Kód ' . $kod . ' už existuje, vymysli iný.' );
	}
	$n   = mb_substr( trim( sanitize_text_field( $in['nazov'] ?? '' ) ), 0, 60 );
	$eur = (int) ( $in['eur'] ?? 0 );
	$xp  = (int) ( $in['xp'] ?? 0 );
	$od  = mytn_ozn_cas( sanitize_text_field( $in['od'] ?? '' ) );
	$h   = (int) ( $in['trva'] ?? 0 );
	$kon = $od + $h * 3600000;
	if ( '' === $n || ! $od || ! isset( MYTN_AKC_TRVA[ $h ], MYTN_AKC_NAS[ $eur ], MYTN_AKC_NAS[ $xp ] ) || 200 === $eur + $xp || $kon <= $now ) {
		return $zle( 'Napíš názov, vyber aspoň jeden násobok a koniec v budúcnosti.' );
	}
	$raz = 'a' . substr( sanitize_key( $in['raz'] ?? '' ), 0, 30 );
	$r   = $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$p}mytn_akcie (nazov, eur, xp, od, kon, kto, cas, raz) VALUES (%s, %d, %d, %d, %d, %d, %d, %s)", $n, $eur, $xp, $od, $kon, $kto, $now, $raz ) ); // phpcs:ignore WordPress.DB
	if ( false === $r ) {
		return $zle( 'Akciu sa nepodarilo uložiť, skús to znova.' );
	}
	if ( ! empty( $in['oznam'] ) ) {
		mytn_oznam_pridaj( $kto, 0, 'oznam', $n . '! Do ' . mytn_rv_cas( $kon ) . ' máš za každú dokončenú jazdu ' . implode( ' a ', array_filter( array( $eur > 100 ? MYTN_AKC_NAS[ $eur ] . ' toľko peňazí' : '', $xp > 100 ? MYTN_AKC_NAS[ $xp ] . ' toľko XP' : '' ) ) ) . '.', $od, $kon, $raz );
	}
	return $od > $now ? 'Akcia je naplánovaná na ' . mytn_rv_cas( $od ) . '.' : 'Akcia práve začala.';
}

add_action( 'admin_post_mytn_akcie', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_akcie' );
	$in = array_filter( wp_unslash( $_POST ), 'is_string' );
	$r  = mytn_akc_uloz( sanitize_key( $in['co'] ?? '' ), $in, get_current_user_id() );
	set_transient( 'mytn_rv_hlas_' . get_current_user_id(), array( is_wp_error( $r ) ? 'error' : 'success', is_wp_error( $r ) ? $r->get_error_message() : $r ), 60 );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains-akcie' ) );
	exit;
} );

function mytn_akc_form( $co, $x = '' ) {
	return '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_akcie"><input type="hidden" name="co" value="' . esc_attr( $co ) . '">' . $x . wp_nonce_field( 'mytn_akcie', '_wpnonce', true, false );
}

function mytn_akc_vyber( $n, $L, $v ) {
	$h = '<select name="' . esc_attr( $n ) . '">';
	foreach ( $L as $k => $t ) {
		$h .= '<option value="' . (int) $k . '"' . ( $k === $v ? ' selected' : '' ) . '>' . esc_html( $t ) . '</option>';
	}
	return $h . '</select>';
}

function mytn_akc_stav( $r, $now, $od ) {
	return (int) $r->kon <= $now ? ( (int) $r->kon <= $od ? 'zrušená' : 'skončila' ) : ( $od > $now ? '<span class="st-f pozor">naplánovaná</span>' : '<span class="st-f ok">platí</span>' );
}

function mytn_admin_akcie() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$ja   = get_current_user_id();
	$hlas = get_transient( 'mytn_rv_hlas_' . $ja );
	delete_transient( 'mytn_rv_hlas_' . $ja );
	$now = mytn_ch_teraz();
	$p   = $wpdb->prefix;
	mytn_st_styl();
	mytn_pen_styl();
	echo '<style>.ak .k{overflow-x:auto;margin-bottom:24px}.ak .k table{min-width:760px}.ak td{vertical-align:middle}.ak td small{display:block;color:#50575e}.ak .pe-b label.z{font-weight:400}.ak .pe-b label.z input{display:inline-block;width:auto;margin:0 6px 0 0}.ak code{font-size:14px}</style><div class="wrap pe st ak"><h1>Akcie a kódy</h1>';
	mytn_rv_hlaska( $hlas );
	// phpcs:disable WordPress.Security.EscapeOutput -- časti formulára sú ošetrené vo funkciách
	echo '<div class="st-2"><div class="pe-b"><h2>Nová akcia</h2><p>Kto počas nej dokončí jazdu, dostane vyššiu odmenu. Pretekov sa netýka. Dve akcie naraz sa nesčítajú, platí vyšší násobok.</p>' . mytn_akc_form( 'akcia', '<input type="hidden" name="raz" value="' . esc_attr( strtolower( wp_generate_password( 20, false ) ) ) . '">' )
		. '<label>Názov, uvidí ho aj hráč<input type="text" name="nazov" maxlength="60" required placeholder="Víkend s dvojnásobnou odmenou"></label><label>Peniaze' . mytn_akc_vyber( 'eur', MYTN_AKC_NAS, 200 ) . '</label><label>XP' . mytn_akc_vyber( 'xp', MYTN_AKC_NAS, 100 ) . '</label><label>Začiatok, prázdne znamená hneď<input type="datetime-local" name="od"></label><label>Trvanie' . mytn_akc_vyber( 'trva', MYTN_AKC_TRVA, 48 ) . '</label><label class="z"><input type="checkbox" name="oznam" value="1" checked>Od začiatku akcie ju ukázať hráčom ako oznam</label><button class="button button-primary">Vytvoriť akciu</button></form></div>';
	echo '<div class="pe-b"><h2>Nový darčekový kód</h2><p>Hráč ho zadá na Karte rušňovodiča a odmenu dostane hneď. Každý hráč ho môže použiť raz.</p>' . mytn_akc_form( 'kod' )
		. '<label>Kód<input type="text" name="kod" maxlength="24" minlength="4" required value="VLAK-' . esc_attr( strtoupper( wp_generate_password( 5, false ) ) ) . '"></label><label>Peniaze v €<input type="number" name="eur" min="0" max="' . (int) MYTN_EUR_MAX . '" value="10000"></label><label>XP<input type="number" name="xp" min="0" max="' . (int) MYTN_KOD_XP . '" value="0"></label><label>Koľko hráčov ho môže použiť, 0 = všetci<input type="number" name="naj" min="0" max="1000000" value="0"></label><label>Platí' . mytn_akc_vyber( 'trva', MYTN_KOD_TRVA, 30 ) . '</label><button class="button button-primary">Vytvoriť kód</button></form></div></div>';
	echo '<h2>Akcie</h2><div class="k"><table class="widefat striped"><thead><tr><th>Názov</th><th>Peniaze</th><th>XP</th><th>Kedy</th><th>Stav</th><th>Jazdy</th><th>Vyplatené navyše</th><th></th></tr></thead><tbody>';
	$L = (array) $wpdb->get_results( "SELECT * FROM {$p}mytn_akcie ORDER BY od DESC LIMIT 100" ); // phpcs:ignore WordPress.DB
	foreach ( $L as $r ) {
		echo '<tr><td>' . esc_html( $r->nazov ) . '</td><td>' . esc_html( MYTN_AKC_NAS[ (int) $r->eur ] ?? '' ) . '</td><td>' . esc_html( MYTN_AKC_NAS[ (int) $r->xp ] ?? '' ) . '</td><td>' . esc_html( mytn_rv_cas( (int) $r->od ) ) . ( (int) $r->kon > (int) $r->od ? '<small>do ' . esc_html( mytn_rv_cas( (int) $r->kon ) ) . '</small>' : '' ) . '</td><td>' . mytn_akc_stav( $r, $now, (int) $r->od ) . '</td><td>' . (int) $r->jazd . '</td><td>' . esc_html( mytn_rv_eur( (int) $r->spolu ) ) . '</td><td>' . ( (int) $r->kon > $now ? mytn_akc_form( 'akciakon', '<input type="hidden" name="id" value="' . (int) $r->id . '">' ) . '<button class="button">Ukončiť</button></form>' : '' ) . '</td></tr>';
	}
	echo $L ? '' : '<tr><td colspan="8">Zatiaľ žiadna akcia.</td></tr>';
	echo '</tbody></table></div><h2>Darčekové kódy</h2><div class="k"><table class="widefat striped"><thead><tr><th>Kód</th><th>Odmena</th><th>Platí do</th><th>Stav</th><th>Použilo</th><th></th></tr></thead><tbody>';
	$L = (array) $wpdb->get_results( "SELECT * FROM {$p}mytn_kody ORDER BY id DESC LIMIT 200" ); // phpcs:ignore WordPress.DB
	foreach ( $L as $r ) {
		$plny = (int) $r->naj && (int) $r->pouz >= (int) $r->naj;
		echo '<tr><td><code>' . esc_html( $r->kod ) . '</code></td><td>' . esc_html( implode( ' a ', array_filter( array( $r->eur > 0 ? mytn_rv_eur( (int) $r->eur ) : '', $r->xp > 0 ? mytn_st_c( $r->xp ) . ' XP' : '' ) ) ) ) . '</td><td>' . esc_html( mytn_rv_cas( (int) $r->kon ) ) . '</td><td>' . ( (int) $r->kon <= $now ? 'neplatí' : ( $plny ? 'vyčerpaný' : '<span class="st-f ok">platí</span>' ) ) . '</td><td>' . (int) $r->pouz . ( (int) $r->naj ? ' z ' . (int) $r->naj : '' ) . '</td><td>' . ( (int) $r->kon > $now ? mytn_akc_form( 'kodkon', '<input type="hidden" name="id" value="' . (int) $r->id . '">' ) . '<button class="button">Ukončiť</button></form>' : '' ) . '</td></tr>';
	}
	echo $L ? '' : '<tr><td colspan="6">Zatiaľ žiadny kód.</td></tr>';
	echo '</tbody></table></div></div>';
	// phpcs:enable
}
