<?php
/**
 * My Trains: účet rušňovodiča. Prihlásenie a registrácia priamo v hre (okno v src/prihlas.js), formuláre spracuje
 * doplnok My Users tými istými kontrolami ako na webe. Bez doplnku My Users hra ukáže obyčajný odkaz na prihlásenie.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Beží požiadavka na subdoméne hry? */
function mytn_na_subdomene() {
	$h = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( preg_replace( '/:\d+$/', '', (string) $_SERVER['HTTP_HOST'] ) ) : ''; // phpcs:ignore
	return in_array( $h, mytn_hosts(), true ) || ( function_exists( 'mypl_host' ) && mypl_host() === $h );
}

/** Adresa hry, na ktorú sa hráč vráti po prihlásení a odhlásení. My Planes si ju filtrom mení na svoju. */
function mytn_hra_url() {
	return (string) apply_filters( 'mytn_hra_url', mytn_url() );
}

/** Patrí adresa hre? */
function mytn_je_adresa_hry( $url ) {
	$p = wp_parse_url( (string) $url );
	$h = strtolower( (string) ( $p['host'] ?? '' ) );
	return in_array( $h, mytn_hosts(), true ) || ( preg_replace( '/^www\./', '', $h ) === mytn_base_host() && 1 === preg_match( '~^/trains(/|$)~', (string) ( $p['path'] ?? '' ) ) );
}

/** /prihlasenie na subdoméne hry: formulár z My Users, číta ho okno v hre. */
function mytn_prihlasenie_stranka() {
	if ( ! defined( 'DONOTCACHEPAGE' ) ) {
		define( 'DONOTCACHEPAGE', true );
	}
	nocache_headers();
	$post = 'POST' === ( $_SERVER['REQUEST_METHOD'] ?? '' );
	if ( ! $post && ( is_user_logged_in() || empty( $_GET['okno'] ) ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		wp_safe_redirect( is_user_logged_in() ? mytn_hra_url() : add_query_arg( 'ucet', 'prihlasenie', mytn_hra_url() ) );
		exit;
	}
	if ( $post && function_exists( 'my_users_handle_post' ) ) {
		my_users_handle_post(); // pri úspechu presmeruje do hry a skončí
	}
	status_header( 200 );
	header( 'Content-Type: text/html; charset=utf-8' );
	header( 'X-Robots-Tag: noindex' );
	header( 'X-Frame-Options: SAMEORIGIN' );
	echo '<!doctype html><html lang="sk"><head><meta charset="utf-8"><meta name="robots" content="noindex"></head><body>' . my_users_render_auth() . '</body></html>'; // phpcs:ignore WordPress.Security.EscapeOutput -- výstup My Users
}

/** Nastavenie prihlasovacieho okna. Prihlásenému odkazy na účet a odhlásenie, bez My Users null. */
function mytn_ucet_cfg() {
	$hra = mytn_hra_url();
	if ( is_user_logged_in() ) {
		return array(
			'odhlas' => html_entity_decode( wp_logout_url( $hra ) ),
			'ucet'   => function_exists( 'my_users_account_url' ) ? (string) my_users_account_url() : admin_url( 'profile.php' ),
		);
	}
	if ( ! function_exists( 'my_users_login_page_url' ) || ! function_exists( 'my_users_opt' ) || ! function_exists( 'my_users_render_auth' ) || ! (int) my_users_opt( 'login_page_id' ) ) {
		return null;
	}
	$mail  = (bool) my_users_opt( 'email_enabled' );
	$pk    = function_exists( 'my_users_pk_enabled' ) && my_users_pk_enabled() && defined( 'MY_USERS_URL' );
	$chyba = isset( $_GET['mu_err'] ) ? sanitize_key( wp_unslash( $_GET['mu_err'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	return array(
		'stranka'   => mytn_na_subdomene() ? '/prihlasenie?okno=1' : (string) wp_parse_url( my_users_login_page_url(), PHP_URL_PATH ),
		'hra'       => $hra,
		'google'    => function_exists( 'my_users_google_ready' ) && my_users_google_ready() ? my_users_google_start_url( $hra ) : '',
		'facebook'  => function_exists( 'my_users_fb_ready' ) && my_users_fb_ready() ? my_users_fb_start_url( $hra ) : '',
		'microsoft' => function_exists( 'my_users_ms_ready' ) && my_users_ms_ready() ? my_users_ms_start_url( $hra ) : '',
		'kluc'      => $pk ? array(
			'js'  => wp_make_link_relative( MY_USERS_URL . 'assets/passkey.js' ) . '?ver=' . ( defined( 'MY_USERS_VERSION' ) ? MY_USERS_VERSION : '' ),
			'api' => wp_make_link_relative( rest_url( 'my-users/v1/pk/' ) ),
		) : null,
		'mail'      => $mail,
		'reg'       => $mail && (bool) my_users_opt( 'email_register' ),
		'podmienky' => (string) my_users_opt( 'terms_url' ),
		'sukromie'  => (string) ( my_users_opt( 'privacy_url' ) ? my_users_opt( 'privacy_url' ) : get_privacy_policy_url() ),
		'novinky'   => (bool) my_users_opt( 'newsletter_option' ),
		'obrazok'   => mytn_asset( 'og-vlak.jpg' ),
		'chyba'     => $chyba && function_exists( 'my_users_err_text' ) ? my_users_err_text( $chyba ) : '',
	);
}

/** Odkaz na prihlásenie, keď sa okno v hre nedá otvoriť. */
function mytn_login_url( $spat = '' ) {
	$spat = $spat ? $spat : mytn_hra_url();
	return function_exists( 'my_users_login_page_url' ) ? my_users_login_page_url( array( 'redirect_to' => rawurlencode( $spat ) ) ) : wp_login_url( $spat );
}

/** Po prihlásení (aj po chybe pri Google a pod.) rovno späť do hry. */
add_filter( 'my_users_back_app', function ( $app, $url ) {
	return $app || mytn_je_adresa_hry( $url );
}, 10, 2 );
add_filter( 'my_users_back_err', function ( $app, $url ) {
	return $app || mytn_je_adresa_hry( $url );
}, 10, 2 );

/** Názov hodnosti podľa úrovne (rovnako v src/karta.js). */
function mytn_hodnost( $uroven ) {
	$n = array( 'Nováčik', 'Učeň rušňovodiča', 'Pomocník rušňovodiča', 'Rušňovodič', 'Skúsený rušňovodič', 'Rušňovodič inštruktor', 'Majster koľají' );
	$i = 0;
	foreach ( MYTN_HODNOSTI as $k => $od ) {
		$i = $uroven >= $od ? $k : $i;
	}
	return $n[ $i ] ?? $n[0];
}

/** Rušňovodič pre iné doplnky (My Users, My Chat): hodnosť, úroveň, km a misie. Kto hru nikdy nehral, null. */
function mytn_rusnovodic( $uid ) {
	global $wpdb;
	static $c = array();
	$uid = (int) $uid;
	if ( ! $uid ) {
		return null;
	}
	if ( ! array_key_exists( $uid, $c ) ) {
		$r  = $wpdb->get_row( $wpdb->prepare( "SELECT xp, km, misie FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
		$je = $r || 'trains' === get_user_meta( $uid, 'mu_reg_site', true ) || $wpdb->get_var( $wpdb->prepare( "SELECT 1 FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
		$u  = mytn_uroven( $r ? (int) $r->xp : 0 );
		$c[ $uid ] = $je ? array( 'uroven' => $u, 'hodnost' => mytn_hodnost( $u ), 'km' => $r ? (int) $r->km : 0, 'misie' => $r ? (int) $r->misie : 0 ) : null;
	}
	return $c[ $uid ];
}

/* ---------- E-maily účtu odoslané z hry (potvrdenie, už máš účet, nové heslo) ---------- */

/** Vzhľad e-mailu hry: hlavička s vlakom, text a tlačidlo. */
function mytn_mail_html( $predmet, $text ) {
	$telo = '';
	foreach ( preg_split( "/\n{2,}/", trim( preg_replace( '~<(https?://[^>\s]+)>~', '$1', str_replace( "\r", '', $text ) ) ) ) as $b ) {
		$b = trim( $b );
		if ( '' === $b || 0 === strpos( $b, '— ' ) || 0 === strpos( $b, '-- ' ) ) { // podpis webu nahradí päta
			continue;
		}
		if ( preg_match( '#^https?://\S+$#', $b ) ) {
			$n     = false !== strpos( $b, 'mu_verify' ) ? 'Potvrdiť účet' : ( preg_match( '/action=rp|resetpass/', $b ) ? 'Nastaviť nové heslo' : 'Otvoriť My Trains' );
			$telo .= '<p style="margin:22px 0 8px"><a href="' . esc_url( $b ) . '" style="display:inline-block;padding:15px 34px;background:#ffd27a;color:#17130a;font-size:17px;font-weight:700;text-decoration:none;border-radius:6px">' . $n . '</a></p><p style="margin:0 0 22px;font-size:12px;color:#6b6f78">Ak tlačidlo nefunguje, skopíruj do prehliadača tento odkaz:<br><a href="' . esc_url( $b ) . '" style="color:#6b5313;word-break:break-all">' . esc_html( $b ) . '</a></p>';
			continue;
		}
		$telo .= '<p style="margin:0 0 16px">' . nl2br( preg_replace( '#(https?://[^\s<]+)#', '<a href="$1" style="color:#6b5313;word-break:break-all">$1</a>', esc_html( $b ) ) ) . '</p>';
	}
	$hra = esc_url( mytn_url() );
	return '<!doctype html><html lang="sk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' . esc_html( $predmet ) . '</title></head><body style="margin:0;padding:0;background:#e8e9ec">'
		. '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#e8e9ec"><tr><td align="center" style="padding:26px 12px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;font-family:Segoe UI,Roboto,Helvetica,Arial,sans-serif">'
		. '<tr><td bgcolor="#0c0e14" style="padding:18px 30px;border-radius:12px 12px 0 0"><a href="' . $hra . '" style="font-size:26px;font-weight:800;color:#ffd27a;text-decoration:none">My Trains</a></td></tr>'
		. '<tr><td style="line-height:0"><a href="' . $hra . '"><img src="' . esc_url( MYTN_URL . 'assets/og-vlak.jpg?ver=' . MYTN_VERSION ) . '" width="600" alt="Vlak v hre My Trains" style="display:block;width:100%;height:auto;border:0"></a></td></tr>'
		. '<tr><td bgcolor="#ffffff" style="padding:30px;font-size:16px;line-height:1.6;color:#2b2f38"><h1 style="margin:0 0 18px;font-size:23px;line-height:1.3;color:#0c0e14">' . esc_html( $predmet ) . '</h1>' . $telo . '</td></tr>'
		. '<tr><td bgcolor="#0c0e14" style="padding:20px 30px;border-radius:0 0 12px 12px;font-size:12px;line-height:1.6;color:#b9bbc2"><a href="' . $hra . '" style="color:#ffffff">' . esc_html( preg_replace( '~^https?://|/$~', '', mytn_url() ) ) . '</a>, 3D simulátor rušňovodiča<br>HEDLAJNER, Aveyona, s. r. o.</td></tr>'
		. '</table></td></tr></table></body></html>';
}

add_filter( 'wp_mail', function ( $a ) {
	$spat = isset( $_POST['redirect_to'] ) ? (string) wp_unslash( $_POST['redirect_to'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	if ( empty( $a['to'] ) || empty( $a['message'] ) || ! is_string( $a['message'] ) || ( ! mytn_na_subdomene() && ! mytn_je_adresa_hry( $spat ) ) ) {
		return $a;
	}
	$hl = is_array( $a['headers'] ) ? $a['headers'] : array_filter( explode( "\n", (string) $a['headers'] ) );
	if ( false !== stripos( implode( ' ', (array) $a['to'] ), (string) get_option( 'admin_email' ) ) || false !== stripos( implode( ' ', $hl ), 'text/html' ) ) {
		return $a; // správca webu a hotové HTML bez zmeny
	}
	$text = $a['message'];
	if ( function_exists( 'my_users_login_page_url' ) ) { // odkazy na prihlásenie otvoria okno v hre
		$text = str_replace( array( my_users_login_page_url( array( 'tab' => 'lost' ) ), my_users_login_page_url() ), array( add_query_arg( 'ucet', 'heslo', mytn_url() ), add_query_arg( 'ucet', 'prihlasenie', mytn_url() ) ), $text );
	}
	$pr = trim( preg_replace( '/^\[[^\]]+\]\s*/', '', (string) $a['subject'] ) );
	$pr = str_replace( array( 'Potvrď svoj účet na Hedlajner', 'Už máš účet na Hedlajner' ), array( 'Potvrď svoj účet v My Trains', 'Účet v My Trains už máš' ), $pr );
	$hl = array_values( array_filter( $hl, function ( $h ) {
		return false === stripos( $h, 'content-type' );
	} ) );
	$hl[] = 'Content-Type: text/html; charset=UTF-8';
	$GLOBALS['mytn_mail_alt'] = $text;
	return array_merge( $a, array( 'subject' => $pr, 'message' => mytn_mail_html( $pr, $text ), 'headers' => $hl ) );
}, 21 );

add_action( 'phpmailer_init', function ( $m ) {
	if ( ! empty( $GLOBALS['mytn_mail_alt'] ) ) {
		$m->AltBody               = $GLOBALS['mytn_mail_alt']; // phpcs:ignore WordPress.NamingConventions
		$GLOBALS['mytn_mail_alt'] = '';
	}
}, 31 );
