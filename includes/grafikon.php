<?php
/**
 * My Trains: skutočný grafikon ŽSR (assets/grafikon.json z tools/grafikon.py, CC BY) a zásahy výpravcu do AI vlakov.
 * Vlak = deň od začiatku grafikonu × 10000 + poradie. Polohu AI vlakov počíta hra z hodín, server drží len zadržania.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_VLASTNE = 9000; // poradie v dni, od ktorého sú vlaky mimo grafikonu (src/riad-trasa.js)

function mytn_grafikon_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_zasahy (
  gvd bigint(20) unsigned NOT NULL,
  data varchar(500) NOT NULL DEFAULT '{}',
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (gvd),
  KEY cas (cas)
) {$wpdb->get_charset_collate()};" );
}

/** Zásahy do vlaku: array( poradie zastávky => sekundy ). */
function mytn_zasah( $gvd ) {
	global $wpdb;
	$d = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_zasahy WHERE gvd = %d", $gvd ) ), true ); // phpcs:ignore WordPress.DB
	return is_array( $d ) ? $d : array();
}

/** Výpravca zadrží vlak v zastávke o $s sekúnd, 0 = zadržanie zruší. */
function mytn_zasah_uloz( $gvd, $i, $s, $now ) {
	global $wpdb;
	if ( $gvd < 1 || $gvd > 9999999 || $i < 0 || $i > 120 ) {
		return;
	}
	$d = mytn_zasah( $gvd );
	unset( $d[ $i ], $d['d'] );
	if ( $s > 0 ) {
		$d[ $i ] = min( 7200, $s );
	}
	if ( count( $d ) <= 25 ) {
		$wpdb->replace( $wpdb->prefix . 'mytn_zasahy', array( 'gvd' => $gvd, 'data' => wp_json_encode( (object) $d ), 'cas' => $now ), array( '%d', '%s', '%d' ) ); // phpcs:ignore WordPress.DB
	}
}

/** Zásahy novšie než verzia, ktorú hráč pozná. */
function mytn_zasahy_od( $zv, $now ) {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT gvd, data, cas FROM {$wpdb->prefix}mytn_zasahy WHERE cas > %d ORDER BY cas LIMIT 500", max( $zv, $now - 172800000 ) ) ) as $r ) { // phpcs:ignore WordPress.DB
		$o[] = array( (int) $r->gvd, (object) json_decode( $r->data, true ), (int) $r->cas );
	}
	return $o;
}

function mytn_gvd_subor() {
	static $g = null;
	if ( null === $g ) {
		$g = json_decode( (string) file_get_contents( MYTN_DIR . 'assets/grafikon.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	}
	return $g;
}

/** Dĺžka trate medzi susednými stanicami vlaku v km, rovnako ako trat() v src/grafikon.js; bez záznamu vzdušná čiara. */
function mytn_gvd_trat( $st, $a, $b ) {
	$g = mytn_gvd_subor()['g'][ $a . '-' . $b ] ?? array();
	$d = 0;
	for ( $i = 2, $n = count( $g ); $i < $n; $i += 2 ) {
		$d += hypot( $g[ $i ] / 1e4 * 73.2, $g[ $i + 1 ] / 1e4 * 111.2 );
	}
	return $d ? $d : mytn_gvd_km( $st, $a, $b );
}

/** Vlaky mimo grafikonu, ktoré pustili výpravcovia: číslo => array( 'c' => 'Os 90001', 't' => typ, 'k' => kedy, 'z' => array( array( stanica, príchod, odchod ) ), 'x' => už nejazdí ). */
function mytn_vlastne() {
	$o = get_option( 'mytn_vlastne' );
	return is_array( $o ) ? $o : array();
}

/** Zoznam zo servera premávky; vlak, ktorý v ňom už nie je, ostane ešte 6 hodín kvôli rozbehnutej jazde hráča. */
function mytn_vlastne_uloz( $v, $now ) {
	$s = mytn_vlastne();
	$n = array();
	foreach ( array_slice( $v, 0, 60 ) as $q ) {
		if ( ! is_array( $q ) || ! is_array( $q[4] ?? null ) || count( $q[4] ) < 2 || (int) $q[0] % 10000 < MYTN_VLASTNE ) {
			continue;
		}
		$n[ (int) $q[0] ] = array( 'c' => sanitize_text_field( (string) $q[1] ), 't' => preg_replace( '/[^A-Za-z]/', '', (string) $q[2] ), 'k' => (int) $q[3], 'z' => array_map( function ( $z ) {
			return array( (int) $z[0], (int) $z[1], (int) $z[2] );
		}, array_slice( $q[4], 0, 121 ) ) );
	}
	foreach ( $s as $id => $q ) {
		if ( ! isset( $n[ $id ] ) && $q['z'][ count( $q['z'] ) - 1 ][1] > $now - 21600000 ) {
			$n[ $id ] = array( 'x' => 1 ) + $q;
		}
	}
	ksort( $s );
	ksort( $n );
	if ( $n != $s ) { // phpcs:ignore Universal.Operators.StrictComparisons
		update_option( 'mytn_vlastne', $n, false );
	}
}

/** Vlak z grafikonu so skutočnými časmi (ms) alebo null. Výpočet je rovnaký ako v src/grafikon.js. */
function mytn_gvd( $gvd ) {
	$za = mytn_zasah( $gvd );
	if ( (int) $gvd % 10000 >= MYTN_VLASTNE ) { // vlak mimo grafikonu, ktorý pustil výpravca
		$q = mytn_vlastne()[ (int) $gvd ] ?? null;
		return $q ? array( 'cislo' => $q['c'], 'typ' => $q['t'], 'z' => mytn_gvd_casy( $q['z'], $za ) ) : null;
	}
	$g   = mytn_gvd_subor();
	$den = intdiv( (int) $gvd, 10000 );
	$t   = $g['tr'][ (int) $gvd % 10000 ] ?? null;
	if ( isset( $g['mim'] ) && (int) $gvd % 10000 >= $g['mim'] && ! mytn_mimoriadnosti()['naklad'] ) {
		return null; // mimoriadne nákladné vlaky sú vypnuté
	}
	if ( ! $t || $den < 0 || $den >= $g['dni'] || ! ( hexdec( $g['cal'][ $t[2] ][ $den >> 2 ] ) >> ( $den & 3 ) & 1 ) ) {
		return null;
	}
	$z0 = ( ( new DateTimeImmutable( $g['od'] . ' 12:00:00', new DateTimeZone( 'Europe/Bratislava' ) ) )->modify( "+$den days" )->getTimestamp() - 43200 ) * 1000;
	$z  = array();
	for ( $k = 0, $s = $t[5], $n = count( $s ); $k < $n; $k += 3 ) {
		$z[] = array( (int) $s[ $k ], $z0 + $s[ $k + 1 ] * 30000, $z0 + $s[ $k + 2 ] * 30000 );
	}
	return array( 'cislo' => $t[0], 'typ' => strtok( $t[0], ' ' ), 'z' => mytn_gvd_casy( $z, $za ) );
}

/** Časy vlaku so zásahmi výpravcu $za; $z = array( array( stanica, príchod, odchod ) ) podľa poriadku. */
function mytn_gvd_casy( $z, $za ) {
	$o = array();
	$m = 0;
	foreach ( $z as $i => list( $st, $pr, $od ) ) {
		if ( $i ) {
			$m = max( 0, $m - ( $pr - $z[ $i - 1 ][2] ) * 0.05 );
		}
		$p2  = $pr + $m;
		$o2  = max( $od, $p2 + min( $od - $pr, 30000 ) ) + (int) ( $za[ $i ] ?? 0 ) * 1000;
		$m   = $o2 - $od;
		$o[] = array( 'st' => $st, 'pr' => (int) $p2, 'od' => (int) $o2 );
	}
	return $o;
}

/** Môže byť vlak z grafikonu teraz pri tomto mieste? Trať medzi stanicami nie je rovná a vlak môže meškať, preto s rezervou. */
function mytn_gvd_pri( $gvd, $x, $y, $now ) {
	$v = mytn_gvd( $gvd );
	$s = mytn_stanice_siet();
	if ( ! $v ) {
		return false;
	}
	foreach ( $v['z'] as $i => $a ) {
		$b = $v['z'][ $i + 1 ] ?? $a;
		if ( $now < $a['pr'] - 1800000 || $now > $b['od'] + 14400000 || ! isset( $s[ $a['st'] ], $s[ $b['st'] ] ) ) {
			continue;
		}
		$ax = $s[ $a['st'] ][1] / 1e7;
		$ay = $s[ $a['st'] ][2] / 1e7;
		$dx = ( $s[ $b['st'] ][1] / 1e7 - $ax ) * 73.2;
		$dy = ( $s[ $b['st'] ][2] / 1e7 - $ay ) * 111.2;
		$px = ( $x - $ax ) * 73.2;
		$py = ( $y - $ay ) * 111.2;
		$l  = $dx * $dx + $dy * $dy;
		$k  = $l > 0 ? max( 0, min( 1, ( $px * $dx + $py * $dy ) / $l ) ) : 0;
		if ( hypot( $px - $k * $dx, $py - $k * $dy ) <= 5 + 0.3 * sqrt( $l ) ) {
			return true;
		}
	}
	return false;
}

function mytn_gvd_druh( $typ ) {
	return array( 'Os' => 'osobak', 'REX' => 'osobak', 'Zr' => 'osobak', 'R' => 'rychlik', 'RRR' => 'rychlik', 'EN' => 'nocny', 'Pn' => 'naklad', 'Sl' => 'servis' )[ $typ ] ?? 'ic';
}

/** Vyššia odmena za prevzatý vlak na dlhej trase: nad toľko hodín => násobok eur. Násobky sa menia v administrácii (My Trains, Prehľad). */
const MYTN_DLHA = array( 1 => 1.5, 2 => 2, 4 => 3 );

function mytn_dlha_pasma() {
	$u = (array) get_option( 'mytn_dlha', array() );
	$o = array();
	foreach ( MYTN_DLHA as $h => $n ) {
		$o[] = array( $h, max( 1, min( 20, (float) ( $u[ $h ] ?? $n ) ) ) );
	}
	return $o;
}

/** Plánovaný čas jazdy v ms medzi zastávkami $a a $b bez meškania; zo státia sa ráta najviac 5 minút. Rovnako počíta src/dlha-trasa.js. */
function mytn_dlha_ms( $gvd, $a, $b ) {
	$o = 0;
	if ( (int) $gvd % 10000 >= MYTN_VLASTNE ) {
		$z = mytn_vlastne()[ (int) $gvd ]['z'] ?? array();
		for ( $i = $a + 1; $i <= $b && isset( $z[ $i ] ); $i++ ) {
			$o += $z[ $i ][1] - $z[ $i - 1 ][2] + ( $i < $b ? min( 300000, $z[ $i ][2] - $z[ $i ][1] ) : 0 );
		}
		return (int) $o;
	}
	$s = mytn_gvd_subor()['tr'][ (int) $gvd % 10000 ][5] ?? array();
	for ( $i = $a + 1; $i <= $b && isset( $s[ $i * 3 + 2 ] ); $i++ ) {
		$o += $s[ $i * 3 + 1 ] - $s[ $i * 3 - 1 ] + ( $i < $b ? min( 10, $s[ $i * 3 + 2 ] - $s[ $i * 3 + 1 ] ) : 0 );
	}
	return (int) $o * 30000;
}

function mytn_dlha( $ms ) {
	$n = 1;
	foreach ( mytn_dlha_pasma() as $p ) {
		$n = $ms > $p[0] * 3600000 ? $p[1] : $n;
	}
	return $n;
}

add_action( 'admin_post_mytn_dlha', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_dlha' );
	$u = array();
	foreach ( MYTN_DLHA as $h => $n ) {
		$u[ $h ] = max( 1, min( 20, (float) str_replace( ',', '.', (string) wp_unslash( $_POST[ 'n' . $h ] ?? $n ) ) ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	}
	update_option( 'mytn_dlha', $u, true );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains&ulozene=1' ) );
	exit;
} );

function mytn_dlha_form() {
	?>
	<div class="card" style="max-width:900px">
		<h2>Odmena za dlhú trasu</h2>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_dlha">
			<?php wp_nonce_field( 'mytn_dlha' ); ?>
			<p><?php foreach ( mytn_dlha_pasma() as $p ) : ?><label>nad <?php echo esc_html( $p[0] ); ?> h <input type="number" name="n<?php echo esc_attr( $p[0] ); ?>" min="1" max="20" step="0.1" value="<?php echo esc_attr( $p[1] ); ?>" style="width:75px">×</label> &nbsp; <?php endforeach; ?><button class="button button-primary">Uložiť</button><br><span class="description">Platí pre vlak prevzatý z trate. Násobia sa len eurá, spolu s obtiažnosťou a nočným príplatkom. Ráta sa plánovaný čas jazdy od prevzatia po cieľ, meškanie a dlhé státie ho nezvýšia. 1 znamená bez zvýšenia.</span></p>
		</form>
	</div>
	<?php
}

/** Prevzatie vlaku hráčom od zastávky $od. */
function mytn_gvd_prijat( $uid, $gvd, $od, $now, $cak = 0, $ob = '', $noc = false ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_misie';
	$v = mytn_gvd( $gvd );
	$n = $v ? count( $v['z'] ) : 0;
	if ( ! $v || $od < 0 || $od >= $n - 1 ) {
		return new WP_Error( 'misia', 'Tento vlak dnes nejazdí.', array( 'status' => 400 ) );
	}
	if ( ! empty( mytn_vlastne()[ (int) $gvd ]['x'] ) || in_array( (int) $gvd, array_column( mytn_nejazdia( $now ), 0 ), true ) ) {
		return new WP_Error( 'misia', 'Tento vlak je stiahnutý z trate, vyber iný.', array( 'status' => 409 ) );
	}
	if ( $v['z'][ $od ]['od'] + $cak < $now - 60000 || $v['z'][ $od ]['od'] > $now + 7800000 ) {
		return new WP_Error( 'misia', 'Vlak už z tejto stanice odišiel, vyber iný.', array( 'status' => 409 ) );
	}
	if ( $wpdb->get_var( $wpdb->prepare( "SELECT m.id FROM $t m LEFT JOIN {$wpdb->prefix}mytn_hraci h ON h.user_id = m.user_id WHERE m.gvd = %d AND m.stav = 'ide' AND m.user_id <> %d AND ( h.cas > %d OR m.start > %d ) LIMIT 1", $gvd, $uid, $now - 60000, $now - 60000 ) ) ) { // phpcs:ignore WordPress.DB
		return new WP_Error( 'misia', 'Tento vlak práve vedie iný hráč.', array( 'status' => 409 ) );
	}
	if ( mytn_navrat_caka( (int) $gvd, $uid, $now ) ) {
		return new WP_Error( 'misia', 'Tento vlak ešte čaká na svojho rušňovodiča. Skús to o pár minút.', array( 'status' => 409 ) );
	}
	$st = mytn_stanice_siet();
	$km = 0;
	$kon = mytn_zmena_koniec( $uid, $gvd, $od, $n );
	for ( $i = $od + 1; $i <= $kon; $i++ ) {
		$km += mytn_gvd_trat( $st, $v['z'][ $i - 1 ]['st'], $v['z'][ $i ]['st'] );
	}
	$km   = max( 1, (int) round( $km ) );
	$druh = mytn_gvd_druh( $v['typ'] );
	$p    = mytn_misia_druh( $druh );
	$zam  = mytn_kariera_chyba( $uid, $druh, $km );
	if ( $zam ) {
		return $zam;
	}
	$nas = mytn_zmena( $uid ) ? null : ( mytn_obtiaznosti()[ $ob ] ?? null ); // počas zmeny sa obtiažnosť nevyberá
	$dms = mytn_dlha_ms( $gvd, $od, $kon );
	$dl  = mytn_dlha( $dms ); // vypláca sa až v cieli, spolu s odmenou za jazdu
	$eur = (int) round( ( 80 + $km * $p[0] ) * ( $nas ?? 1 ) * $dl );
	mytn_spol_nastav( $uid, $now, mytn_spol_rola_misie( '', $druh ) );
	mytn_spol_misia( $uid, $now );
	$wpdb->update( $t, array( 'stav' => 'zrusena', 'koniec' => $now ), array( 'user_id' => $uid, 'stav' => 'ide' ), array( '%s', '%d' ), array( '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	$ok = $wpdb->insert( $t, array( 'user_id' => $uid, 'druh' => $druh, 'zac' => $v['z'][ $od ]['st'], 'ciel' => $v['z'][ $kon ]['st'], 'km' => $km, 'plan' => $v['z'][ $kon ]['pr'], 'start' => $now, 'peniaze' => $eur, 'xp' => 40 + $km * $p[1], 'gvd' => $gvd, 'data' => wp_json_encode( array( 'od' => $od, 'do' => $kon, 'i' => $od, 't' => $now, 'n' => 0, 'b' => 0, 'sk' => mytn_rozhodca_teraz( $uid, $now ) ) + ( $nas ? array( 'ob' => $ob ) : array() ) + ( $nas || $dl > 1 ? array( 'na' => ( $nas ?? 1 ) * $dl ) : array() ) + ( $noc ? array( 'noc' => max( $now, (int) $v['z'][ $od ]['od'] ) ) : array() ) ) ), array( '%d', '%s', '%d', '%d', '%d', '%d', '%d', '%d', '%d', '%d', '%s' ) ); // phpcs:ignore WordPress.DB
	if ( ! $ok ) {
		return new WP_Error( 'misia', 'Vlak sa nepodarilo prevziať, skús to znova.', array( 'status' => 500 ) );
	}
	return array( 'id' => (int) $wpdb->insert_id, 'km' => $km, 'peniaze' => $eur, 'xp' => 40 + $km * $p[1], 'ob' => $nas ? $ob : '', 'dl' => array( $dms, $dl ) );
}

function mytn_gvd_km( $st, $a, $b ) {
	return mytn_vzd( $st[ $a ][1] / 1e7, $st[ $a ][2] / 1e7, $st[ $b ][1] / 1e7, $st[ $b ][2] / 1e7 );
}

/** Zmení údaje misie, len ak ich medzitým nezmenila iná požiadavka. */
function mytn_misia_data( $m, $d ) {
	global $wpdb;
	return 1 === $wpdb->update( $wpdb->prefix . 'mytn_misie', array( 'data' => wp_json_encode( $d ) ), array( 'id' => $m->id, 'data' => $m->data, 'stav' => 'ide' ), array( '%s' ), array( '%d', '%s', '%s' ) ); // phpcs:ignore WordPress.DB
}

/** Zastavenie podľa rozpisu: body a XP podľa presnosti. */
function mytn_gvd_zastavka( $uid, $m, $i, $now, $cak = 0 ) {
	$v = $m->gvd ? mytn_gvd( (int) $m->gvd ) : null;
	$d = json_decode( $m->data, true );
	if ( ! $v || ! is_array( $d ) || ! isset( $v['z'][ $i ] ) || $i <= $d['i'] ) {
		return new WP_Error( 'misia', 'Táto zastávka už bola započítaná.', array( 'status' => 409 ) );
	}
	$st = mytn_stanice_siet();
	if ( ! mytn_pri_stanici( $uid, $st[ $v['z'][ $i ]['st'] ], $now ) ) {
		return new WP_Error( 'misia', 'Vlak ešte nie je v stanici.', array( 'status' => 409 ) );
	}
	$km = 0;
	for ( $k = $d['i'] + 1; $k <= $i; $k++ ) {
		$km += mytn_gvd_km( $st, $v['z'][ $k - 1 ]['st'], $v['z'][ $k ]['st'] );
	}
	if ( $now - $d['t'] < $km / 175 * 3600000 - 15000 ) {
		return new WP_Error( 'misia', 'Zastávka prišla príliš rýchlo, body nemožno pripísať.', array( 'status' => 409 ) );
	}
	$mes = max( 0, (int) floor( ( $now - $cak - $v['z'][ $i ]['pr'] ) / 60000 ) );
	$b   = $mes <= 1 ? array( 10, 12 ) : ( $mes <= 3 ? array( 6, 8 ) : ( $mes <= 10 ? array( 3, 4 ) : array( 1, 2 ) ) );
	$d['i'] = $i;
	$d['t'] = $now;
	$d['n'] = (int) $d['n'] + 1;
	if ( ! mytn_misia_data( $m, $d ) ) {
		return new WP_Error( 'misia', 'Táto zastávka už bola započítaná.', array( 'status' => 409 ) );
	}
	mytn_pripis( $uid, $b[1], 0, 0, false, $mes <= 1 ? 'zastnacas' : 'zastavky', false, $b[0] );
	return array( 'mes' => $mes, 'body' => $b[0], 'xp' => $b[1], 'profil' => mytn_profil( $uid ) );
}

/** druh bočnej misie => array( XP, €, body ), rovnako v src/bocne.js */
const MYTN_BOCNE = array(
	'presne'  => array( 60, 150, 15 ),
	'balik'   => array( 90, 250, 20 ),
	'lekar'   => array( 70, 200, 15 ),
	'plynulo' => array( 80, 200, 20 ),
);

/** Bočná misia: najviac jedna na každé započítané zastavenie. */
function mytn_gvd_bocna( $uid, $m, $typ ) {
	$d = json_decode( $m->data, true );
	$o = isset( MYTN_BOCNE[ $typ ] ) ? mytn_udalost_def( $typ ) : null;
	if ( ! $o || ! $m->gvd || ! is_array( $d ) || $d['b'] >= $d['n'] ) {
		return new WP_Error( 'misia', 'Bočnú misiu teraz nemožno započítať.', array( 'status' => 409 ) );
	}
	$d['b'] = (int) $d['b'] + 1;
	if ( ! mytn_misia_data( $m, $d ) ) {
		return new WP_Error( 'misia', 'Skús to znova.', array( 'status' => 409 ) );
	}
	mytn_pripis( $uid, $o[0], $o[1], 0, false, 'bocna', false, $o[2] );
	return array( 'xp' => $o[0], 'peniaze' => $o[1], 'body' => $o[2], 'profil' => mytn_profil( $uid ) );
}
