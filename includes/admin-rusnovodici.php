<?php
/** My Trains: stránka Rušňovodiči v administrácii. Žiadosti o vrátenie preukazu, hráči s trestnými bodmi a zásahy správcu. Pravidlá sú v includes/rusnovodici.php. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Hráči, ktorí majú trestné body, pozastavený preukaz, zákaz, priepustku, výnimku alebo žiadosť. $len_ziadosti = iba počet čakajúcich žiadostí do menu. */
function mytn_rv_zoznam( $len_ziadosti = false ) {
	global $wpdb;
	$now = mytn_rv_teraz();
	if ( $len_ziadosti ) {
		$n = 0;
		foreach ( (array) $wpdb->get_col( "SELECT user_id FROM {$wpdb->usermeta} WHERE meta_key = 'mytn_rv' AND meta_value LIKE '%\"stav\":\"caka\"%'" ) as $u ) { // phpcs:ignore WordPress.DB
			$n += mytn_rv_caka( (int) $u, mytn_rv( (int) $u ), $now ) ? 1 : 0;
		}
		return $n;
	}
	$ids = array_map( 'intval', (array) $wpdb->get_col( "SELECT DISTINCT user_id FROM {$wpdb->usermeta} WHERE meta_key IN ('mytn_rv','mytn_tresty')" ) ); // phpcs:ignore WordPress.DB
	if ( $ids ) {
		cache_users( $ids );
	}
	$L = array();
	foreach ( $ids as $u ) {
		$h = mytn_rv_hrac( $u, $now );
		if ( $h['t']['b'] || $h['poz'] || $h['presk'] || $h['psych'] || $h['zakaz'] || $h['prie'] || $h['vyn'] || $h['caka'] ) {
			$L[] = $h;
		}
	}
	usort( $L, function ( $a, $b ) { // žiadosti navrchu od najstaršej, potom zákazy, pozastavené preukazy a najviac bodov
		$k = function ( $h ) {
			return array( $h['caka'] ? 0 : 1, $h['caka'] ? $h['d']['zi']['t'] : 0, $h['zakaz'] ? 0 : 1, $h['poz'] ? 0 : 1, -$h['t']['b'] );
		};
		return $k( $a ) <=> $k( $b );
	} );
	return $L;
}

/** Všetko o jednom hráčovi pre stránku. */
function mytn_rv_hrac( $uid, $now ) {
	$p = mytn_rv_profil( $uid );
	$d = mytn_rv( $uid );
	$s = (int) mytn_tresty_stav( $uid )['s'];
	$v = json_decode( (string) $p->druhy, true );
	return array( 'id' => $uid, 'p' => $p, 'd' => $d, 't' => mytn_tresty( $uid, (int) $p->km, $now ), 'poz' => $s > $now ? $s : 0, 'zakaz' => mytn_rv_zakaz( $uid, $now ), 'presk' => mytn_presk_treba( $uid ), 'psych' => mytn_psych_treba( $uid ), 'prie' => $s > $now || mytn_rv_skuska( $uid ) ? mytn_rv_priepustka( $uid, $d, $now ) : null, 'vyn' => mytn_rv_vynimka( $d, $now ), 'caka' => mytn_rv_caka( $uid, $d, $now ), 'vin' => array( 'vlak' => (int) $p->zavinene, 'zrazka' => (int) ( $v['zrazkavina'] ?? 0 ), 'posun' => (int) ( $v['posunvina'] ?? 0 ) ) );
}

add_action( 'admin_menu', function () {
	$n = current_user_can( 'manage_options' ) ? mytn_rv_zoznam( true ) : 0;
	add_submenu_page( 'my-trains', 'My Trains: Rušňovodiči', 'Rušňovodiči' . ( $n ? ' <span class="awaiting-mod">' . (int) $n . '</span>' : '' ), 'manage_options', 'my-trains-rusnovodici', 'mytn_admin_rusnovodici' );
} );

function mytn_rv_url( $hrac = 0 ) {
	return admin_url( 'admin.php?page=my-trains-rusnovodici' . ( $hrac ? '&hrac=' . (int) $hrac : '' ) );
}

add_action( 'admin_post_mytn_rv', function () {
	$uid = (int) ( $_POST['hrac'] ?? 0 );
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_rv_' . $uid );
	$raz = 'mytn_rv_' . md5( get_current_user_id() . '|' . sanitize_text_field( wp_unslash( $_POST['raz'] ?? '' ) ) );
	if ( ! get_userdata( $uid ) ) {
		$r = new WP_Error( 'hrac', 'Taký hráč neexistuje.' );
	} elseif ( get_transient( $raz ) ) {
		$r = new WP_Error( 'raz', 'Tento zásah je už zapísaný, druhýkrát sa nevykonal.' );
	} else {
		$in = array( 'n' => (int) ( $_POST['n'] ?? 0 ), 'raz' => $raz );
		foreach ( array( 'jed', 'do' ) as $k ) {
			$in[ $k ] = sanitize_text_field( wp_unslash( $_POST[ $k ] ?? '' ) );
		}
		$in['text'] = sanitize_textarea_field( wp_unslash( $_POST['text'] ?? '' ) );
		if ( 'uber' === ( $_POST['smer'] ?? '' ) ) {
			$in['n'] = -abs( $in['n'] );
		}
		$r = mytn_rv_zasah( $uid, get_current_user_id(), sanitize_key( $_POST['co'] ?? '' ), $in, mytn_rv_teraz() );
		if ( ! is_wp_error( $r ) ) {
			set_transient( $raz, 1, HOUR_IN_SECONDS ); // dvojité kliknutie nepošle peniaze dvakrát
		}
	}
	set_transient( 'mytn_rv_hlas_' . get_current_user_id(), array( is_wp_error( $r ) ? 'error' : 'success', is_wp_error( $r ) ? $r->get_error_message() : mytn_meno( $uid ) . ': ' . $r ), 60 );
	wp_safe_redirect( mytn_rv_url( empty( $_POST['spat'] ) ? 0 : $uid ) );
	exit;
} );

add_action( 'admin_post_mytn_rv_nast', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_rv_nast' );
	$o = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1 );
	foreach ( MYTN_RV_NAST as $k => $v ) {
		if ( 'zap' !== $k ) {
			$o[ $k ] = isset( $_POST[ $k ] ) && is_numeric( $_POST[ $k ] ) ? (int) $_POST[ $k ] : $v;
		}
	}
	update_option( 'mytn_rv_nast', $o );
	update_option( 'mytn_rv_nast', mytn_rv_nast() ); // hodnoty mimo medzí sa uložia upravené
	set_transient( 'mytn_rv_hlas_' . get_current_user_id(), array( 'success', 'Pravidlá sú uložené.' ), 60 );
	wp_safe_redirect( mytn_rv_url() );
	exit;
} );

/** Začiatok formulára zásahu. */
function mytn_rv_form( $uid, $co, $spat = 1 ) {
	echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_rv"><input type="hidden" name="hrac" value="' . (int) $uid . '"><input type="hidden" name="spat" value="' . (int) $spat . '"><input type="hidden" name="raz" value="' . esc_attr( wp_generate_password( 12, false ) ) . '">';
	if ( $co ) {
		echo '<input type="hidden" name="co" value="' . esc_attr( $co ) . '">';
	}
	wp_nonce_field( 'mytn_rv_' . $uid, '_wpnonce', false );
}

/** Štítky stavu hráča. */
function mytn_rv_stitky( $h ) {
	$o = array();
	if ( $h['zakaz'] ) {
		$o[] = array( 'z', 'Zákaz online do ' . mytn_rv_cas( $h['zakaz']['do'] ) );
	}
	if ( $h['vyn'] ) {
		$o[] = array( 'd', 'Výnimka ' . ( $h['d']['vy']['do'] ? 'do ' . mytn_rv_cas( $h['d']['vy']['do'] ) : 'bez konca' ) );
	}
	if ( $h['poz'] ) {
		$o[] = array( 'p', 'Preukaz pozastavený do ' . mytn_rv_cas( $h['poz'] ) );
	}
	if ( $h['psych'] ) {
		$o[] = array( 'p', 'Čaká na vyšetrenie' );
	}
	if ( $h['presk'] ) {
		$o[] = array( 'p', 'Čaká na preskúšanie' );
	}
	if ( $h['prie'] ) {
		$o[] = array( 'd', isset( $h['prie']['do'] ) ? 'Priepustka do ' . mytn_rv_cas( $h['prie']['do'] ) : 'Priepustka, ostáva ' . mytn_rv_pocet( $h['prie']['n'], 'jazda', 'jazdy', 'jázd' ) );
	}
	if ( ! $o ) {
		$o[] = array( '', 'Preukaz platný' );
	}
	foreach ( $o as $q ) {
		echo '<span class="rv-s' . ( $q[0] ? ' ' . esc_attr( $q[0] ) : '' ) . '">' . esc_html( $q[1] ) . '</span> ';
	}
}

function mytn_rv_vina( $h ) {
	$c = array();
	foreach ( array( 'vlak' => 'vlaky', 'zrazka' => 'autá a ľudia', 'posun' => 'posun' ) as $k => $n ) {
		if ( $h['vin'][ $k ] ) {
			$c[] = $n . ' ' . $h['vin'][ $k ];
		}
	}
	echo (int) array_sum( $h['vin'] ) . ( $c ? '<br><small>' . esc_html( implode( ', ', $c ) ) . '</small>' : '' );
}

function mytn_admin_rusnovodici() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	// phpcs:disable WordPress.Security.NonceVerification
	$hrac = (int) ( $_GET['hrac'] ?? 0 );
	$hlas = get_transient( 'mytn_rv_hlas_' . get_current_user_id() );
	delete_transient( 'mytn_rv_hlas_' . get_current_user_id() );
	?>
	<style>
		.rv{max-width:1180px}.rv small{color:#50575e}.rv td{vertical-align:middle}.rv td.c,.rv th.c{text-align:right;white-space:nowrap}
		.rv-s{display:inline-block;margin:1px 0;padding:2px 8px;border-radius:3px;background:#e7e8ea;color:#1d2327;font-size:12px;line-height:1.5}.rv-s.z{background:#8a1f1f;color:#fff}.rv-s.p{background:#fbe3cf;color:#6e2f00}.rv-s.d{background:#d8efdc;color:#0b4a1c}
		.rv-z{background:#fff;border:1px solid #c3c4c7;border-left:4px solid #c2410c;padding:14px 18px;margin:0 0 12px}.rv-z h3{margin:0 0 6px;font-size:15px}.rv-z blockquote{margin:10px 0;padding:0;font-size:14px;white-space:pre-line}.rv-z form{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.rv-z input[type=text]{flex:1 1 260px}
		.rv-u{display:flex;flex-wrap:wrap;gap:4px 34px;margin:14px 0 18px;padding:14px 18px;background:#fff;border:1px solid #c3c4c7}.rv-u div{min-width:90px}.rv-u b{display:block;font-size:19px;line-height:1.4}.rv-u b small{display:block;font-size:12px;font-weight:400}
		.rv-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:14px;margin:0 0 22px}.rv-b{background:#fff;border:1px solid #c3c4c7;padding:4px 18px 16px}.rv-b h3{margin:12px 0 4px}.rv-b p{margin:0 0 10px;color:#50575e}.rv-b form+form{margin-top:12px;padding-top:12px;border-top:1px solid #e2e4e7}.rv-b .r{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}.rv-b input[type=text]{width:100%;margin:0 0 8px}.rv-b input[type=number]{width:92px}
		@media(max-width:782px){.rv-t thead{display:none}.rv-t tr{display:flex;flex-wrap:wrap;gap:0 18px;padding:8px 0}.rv-t td{display:block;padding:4px 10px}.rv-t td.c{text-align:left;white-space:normal}.rv-t td[data-n]::before{content:attr(data-n);display:block;color:#50575e;font-size:12px}.rv-g{grid-template-columns:minmax(0,1fr)}}
		.rv-n label{display:block;margin:8px 0}.rv-n input[type=number]{width:84px}
	</style>
	<div class="wrap rv">
	<?php
	if ( $hrac && get_userdata( $hrac ) ) {
		mytn_rv_strana_hraca( $hrac, $hlas );
	} else {
		mytn_rv_strana_zoznamu( $hlas, isset( $_GET['s'] ) ? trim( sanitize_text_field( wp_unslash( $_GET['s'] ) ) ) : '' );
	}
	echo '</div>';
	// phpcs:enable
}

function mytn_rv_hlaska( $hlas ) {
	if ( is_array( $hlas ) ) {
		echo '<div class="notice notice-' . ( 'error' === $hlas[0] ? 'error' : 'success' ) . '"><p>' . esc_html( $hlas[1] ) . '</p></div>';
	}
}

/** Čakajúca žiadosť s rozhodnutím. */
function mytn_rv_ziadost_karta( $h, $spat ) {
	$z = $h['d']['zi'];
	?>
	<div class="rv-z">
		<h3><?php echo esc_html( mytn_meno( $h['id'] ) ); ?> žiada o <?php echo 'zakaz' === $z['co'] ? 'zrušenie zákazu jazdy online' : 'vrátenie preukazu'; ?></h3>
		<small><?php echo esc_html( mytn_rv_cas( $z['t'] ) ); ?></small>
		<blockquote><?php echo esc_html( $z['text'] ); ?></blockquote>
		<?php mytn_rv_form( $h['id'], '', $spat ); ?>
			<input type="text" name="text" maxlength="500" placeholder="Odpoveď hráčovi, pri zamietnutí povinná" aria-label="Odpoveď hráčovi">
			<button class="button button-primary" name="co" value="schval">Schváliť</button>
			<button class="button" name="co" value="zamietni">Zamietnuť</button>
		</form>
	</div>
	<?php
}

function mytn_rv_strana_zoznamu( $hlas, $hladaj ) {
	global $wpdb;
	$now = mytn_rv_teraz();
	$L   = mytn_rv_zoznam();
	$Z   = array_filter( $L, function ( $h ) {
		return $h['caka'];
	} );
	$n   = mytn_rv_nast();
	?>
	<h1>Rušňovodiči</h1>
	<p>Hráči s trestnými bodmi, pozastaveným preukazom alebo zákazom. O každom zásahu dostane hráč v hre správu. Peniaze sú len herné.</p>
	<?php mytn_rv_hlaska( $hlas ); ?>
	<h2>Žiadosti<?php echo $Z ? ' (' . count( $Z ) . ')' : ''; ?></h2>
	<?php
	foreach ( $Z as $h ) {
		mytn_rv_ziadost_karta( $h, 0 );
	}
	if ( ! $Z ) {
		echo '<p>Nikto teraz o nič nežiada.</p>';
	}
	if ( '' !== $hladaj ) {
		$L = array();
		foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT u.ID FROM {$wpdb->users} u JOIN {$wpdb->prefix}mytn_profil p ON p.user_id = u.ID WHERE u.display_name LIKE %s ORDER BY u.display_name LIMIT 50", '%' . $wpdb->esc_like( $hladaj ) . '%' ) ) as $u ) { // phpcs:ignore WordPress.DB
			$L[] = mytn_rv_hrac( (int) $u, $now );
		}
	}
	?>
	<h2><?php echo '' === $hladaj ? 'Problémoví rušňovodiči' : 'Nájdení hráči'; ?></h2>
	<form method="get" style="margin:0 0 10px"><input type="hidden" name="page" value="my-trains-rusnovodici"><input type="search" name="s" value="<?php echo esc_attr( $hladaj ); ?>" placeholder="Meno hráča" aria-label="Meno hráča"> <button class="button">Hľadať medzi všetkými</button><?php echo '' === $hladaj ? '' : ' <a href="' . esc_url( mytn_rv_url() ) . '">Späť na problémových</a>'; ?></form>
	<table class="widefat striped rv-t"><thead><tr><th>Hráč</th><th>Stav</th><th class="c">Trestné body</th><th class="c">Zavinené nehody</th><th class="c">Peniaze</th><th class="c">XP</th><th></th></tr></thead><tbody>
	<?php foreach ( $L as $h ) : ?>
		<tr>
			<td><a href="<?php echo esc_url( mytn_rv_url( $h['id'] ) ); ?>"><b><?php echo esc_html( mytn_meno( $h['id'] ) ); ?></b></a><br><small>úroveň <?php echo (int) mytn_uroven( (int) $h['p']->xp ); ?></small></td>
			<td><?php mytn_rv_stitky( $h ); ?></td>
			<td class="c" data-n="Trestné body"><?php echo (int) $h['t']['b']; ?> z <?php echo (int) MYTN_TB_MAX; ?></td>
			<td class="c" data-n="Zavinené nehody"><?php mytn_rv_vina( $h ); ?></td>
			<td class="c" data-n="Peniaze"><?php echo esc_html( mytn_rv_eur( (int) $h['p']->peniaze ) ); ?></td>
			<td class="c" data-n="XP"><?php echo esc_html( number_format( (int) $h['p']->xp, 0, ',', ' ' ) ); ?></td>
			<td class="c"><a class="button" href="<?php echo esc_url( mytn_rv_url( $h['id'] ) ); ?>">Spravovať</a></td>
		</tr>
	<?php endforeach; ?>
	<?php if ( ! $L ) : ?>
		<tr><td colspan="7"><?php echo '' === $hladaj ? 'Nikto nemá trestné body ani pozastavený preukaz.' : 'Hráč s takým menom v hre nie je.'; ?></td></tr>
	<?php endif; ?>
	</tbody></table>
	<h2>Pravidlá</h2>
	<div class="rv-b rv-n" style="max-width:760px">
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_rv_nast"><?php wp_nonce_field( 'mytn_rv_nast' ); ?>
			<h3>Zákaz jazdy online za opakované porušenia</h3>
			<label><input type="checkbox" name="zap" value="1"<?php checked( $n['zap'], 1 ); ?>> Hra dáva zákaz sama</label>
			<label>Zákaz príde pri <input type="number" name="n" min="2" max="20" value="<?php echo (int) $n['n']; ?>">. pozastavení preukazu za <input type="number" name="okno" min="1" max="365" value="<?php echo (int) $n['okno']; ?>"> dní</label>
			<label>Prvý zákaz trvá <input type="number" name="d1" min="1" max="365" value="<?php echo (int) $n['d1']; ?>"> dní, každý ďalší <input type="number" name="d2" min="1" max="365" value="<?php echo (int) $n['d2']; ?>"> dní</label>
			<h3>Dychová skúška</h3>
			<p>Po zavinenej nehode hra vyhodnotí posledné 3 minúty jazdy. Pozitívna skúška znamená dvojnásobnú pokutu, preukaz pozastavený na 48 hodín a preskúšanie vo Výcviku. Kto už výcvik celý absolvoval, môže preskúšanie preskočiť za <?php echo esc_html( mytn_rv_eur( MYTN_UPLATOK ) ); ?>, zakaždým za dvojnásobok. Úplatok vidíš v histórii hráča.</p>
			<h3>Nehoda pri posune</h3>
			<label>Náraz od <input type="number" name="pkmh" min="7" max="60" value="<?php echo (int) $n['pkmh']; ?>"> km/h je zavinená nehoda</label>
			<label>Trest: <input type="number" name="peur" min="0" max="100000" step="100" value="<?php echo (int) $n['peur']; ?>"> €, <input type="number" name="pxp" min="0" max="10000" step="10" value="<?php echo (int) $n['pxp']; ?>"> XP a <input type="number" name="pb" min="1" max="12" value="<?php echo (int) $n['pb']; ?>"> trestné body</label>
			<h3>Cestujúci bez lístka</h3>
			<label>Pokuta: <input type="number" name="ceur" min="0" max="10000" value="<?php echo (int) $n['ceur']; ?>"> €, najviac raz za jazdu. Kto má preukaz rušňovodiča, príde aj o <input type="number" name="cxp" min="0" max="1000" value="<?php echo (int) $n['cxp']; ?>"> XP, bez trestných bodov</label>
			<p style="margin-top:14px"><button class="button button-primary">Uložiť pravidlá</button></p>
		</form>
	</div>
	<?php
}

function mytn_rv_strana_hraca( $uid, $hlas ) {
	$now = mytn_rv_teraz();
	$h   = mytn_rv_hrac( $uid, $now );
	$d   = $h['d'];
	$text = function ( $p, $t = 0 ) {
		echo '<input type="text" name="text" maxlength="500" placeholder="' . esc_attr( $p ) . '" aria-label="' . esc_attr( $p ) . '"' . ( $t ? ' required' : '' ) . '>';
	};
	$za7 = ( new DateTimeImmutable( '@' . ( intdiv( $now, 1000 ) + 7 * 86400 ) ) )->setTimezone( new DateTimeZone( 'Europe/Bratislava' ) )->format( 'Y-m-d\TH:i' );
	?>
	<p><a href="<?php echo esc_url( mytn_rv_url() ); ?>">‹ Všetci rušňovodiči</a></p>
	<h1><?php echo esc_html( mytn_meno( $uid ) ); ?></h1>
	<?php mytn_rv_hlaska( $hlas ); ?>
	<p><?php mytn_rv_stitky( $h ); ?></p>
	<?php if ( $h['zakaz'] ) : ?>
		<p>Dôvod zákazu: <?php echo esc_html( $h['zakaz']['dovod'] ); ?></p>
	<?php endif; ?>
	<div class="rv-u">
		<div><small>Trestné body</small><b><?php echo (int) $h['t']['b']; ?> z <?php echo (int) MYTN_TB_MAX; ?></b></div>
		<div><small>Zavinené nehody</small><b><?php mytn_rv_vina( $h ); ?></b></div>
		<div><small>Pozastavení za <?php echo (int) mytn_rv_nast()['okno']; ?> dní</small><b><?php echo count( array_filter( $d['st'], function ( $t ) use ( $now ) { return $t > $now - mytn_rv_nast()['okno'] * MYTN_RV_DEN; } ) ); ?></b></div>
		<div><small>Peniaze</small><b><?php echo esc_html( mytn_rv_eur( (int) $h['p']->peniaze ) ); ?></b></div>
		<div><small>XP</small><b><?php echo esc_html( number_format( (int) $h['p']->xp, 0, ',', ' ' ) ); ?></b></div>
		<div><small>Úroveň</small><b><?php echo (int) mytn_uroven( (int) $h['p']->xp ); ?></b></div>
		<div><small>Splnené misie</small><b><?php echo (int) $h['p']->misie; ?></b></div>
	</div>
	<?php
	if ( $h['caka'] ) {
		mytn_rv_ziadost_karta( $h, 1 );
	}
	?>
	<div class="rv-g">
		<div class="rv-b"><h3>Preukaz</h3>
			<?php if ( $h['poz'] || $h['presk'] || $h['psych'] ) : ?>
				<?php mytn_rv_form( $uid, 'odomkni' ); ?><p>Hráčovi ostane najviac <?php echo (int) MYTN_TB_PO; ?> bodov.</p><?php $text( 'Odkaz pre hráča, nepovinný' ); ?><button class="button button-primary">Odomknúť preukaz</button></form>
				<?php mytn_rv_form( $uid, 'priepustka' ); ?><p>Priepustka: preukaz ostane pozastavený, ale hráč smie na čas viesť všetko.</p><div class="r"><input type="number" name="n" min="1" max="720" value="3" aria-label="Koľko"><select name="jed" aria-label="Jednotka"><option value="jazdy">jazdy</option><option value="hodiny">hodiny</option></select></div><?php $text( 'Odkaz pre hráča, nepovinný' ); ?><button class="button">Dať priepustku</button></form>
			<?php else : ?>
				<p>Preukaz nie je pozastavený.</p>
			<?php endif; ?>
			<?php if ( $h['prie'] ) : ?>
				<?php mytn_rv_form( $uid, 'priepkoniec' ); ?><button class="button">Zrušiť priepustku</button></form>
			<?php endif; ?>
		</div>
		<div class="rv-b"><h3>Výnimka</h3><p>Kým platí, hra hráčovi preukaz nepozastaví ani nedá zákaz. Pokuty a body sa rátajú ďalej.</p>
			<?php mytn_rv_form( $uid, 'vynimka' ); ?><div class="r"><label>Na <input type="number" name="n" min="0" max="365" value="7"> dní, 0 = bez konca</label></div><?php $text( 'Odkaz pre hráča, nepovinný' ); ?><button class="button">Dať výnimku</button></form>
			<?php if ( $h['vyn'] ) : ?>
				<?php mytn_rv_form( $uid, 'vynkoniec' ); ?><button class="button">Zrušiť výnimku</button></form>
			<?php endif; ?>
		</div>
		<div class="rv-b"><h3>Zákaz jazdy online</h3><p>Ostáva mu len voľná jazda. Rozbehnutá misia sa zruší hneď.</p>
			<?php mytn_rv_form( $uid, 'zakaz' ); ?><div class="r"><label>Do <input type="datetime-local" name="do" required value="<?php echo esc_attr( $za7 ); ?>"></label></div><?php $text( 'Dôvod, hráč ho uvidí', 1 ); ?><button class="button"><?php echo $h['zakaz'] ? 'Zmeniť koniec zákazu' : 'Dať zákaz'; ?></button></form>
			<?php if ( $h['zakaz'] ) : ?>
				<?php mytn_rv_form( $uid, 'zakkoniec' ); ?><button class="button">Zrušiť zákaz</button></form>
			<?php endif; ?>
		</div>
		<div class="rv-b"><h3>Trestné body</h3><p>Pri <?php echo (int) MYTN_TB_MAX; ?> bodoch sa preukaz pozastaví na 24 hodín.</p>
			<?php mytn_rv_form( $uid, 'body' ); ?><div class="r"><select name="smer" aria-label="Pridať alebo ubrať"><option value="uber">Ubrať</option><option value="pridaj">Pridať</option></select><input type="number" name="n" min="1" max="12" value="1" aria-label="Počet bodov"></div><?php $text( 'Dôvod, nepovinný' ); ?><button class="button">Zmeniť body</button></form>
		</div>
		<div class="rv-b"><h3>Odmena</h3><p>Herné eurá na účet hráča, napríklad za polepšenie alebo na nákup v depe.</p><p><a class="button" href="<?php echo esc_url( mytn_pen_url( $uid ) ); ?>">Poslať peniaze</a> <a class="button" href="<?php echo esc_url( mytn_fin_url( $uid ) ); ?>">Financie hráča</a></p>
		</div>
		<div class="rv-b"><h3>Pokuta</h3><p>Strhne sa z herných peňazí, najviac toľko, koľko hráč má.</p>
			<?php mytn_rv_form( $uid, 'pokuta' ); ?><div class="r"><label><input type="number" name="n" min="1" max="1000000" value="1000"> €</label></div><?php $text( 'Za čo je pokuta', 1 ); ?><button class="button">Dať pokutu</button></form>
		</div>
	</div>
	<h2>História</h2>
	<table class="widefat striped"><thead><tr><th style="width:130px">Kedy</th><th style="width:130px">Kto</th><th>Čo sa stalo</th><th>Dôvod alebo odkaz</th></tr></thead><tbody>
	<?php $H = mytn_rv_historia( $uid, 100 ); ?>
	<?php foreach ( $H as $r ) : ?>
		<tr><td><?php echo esc_html( mytn_rv_cas( (int) $r->cas ) ); ?></td><td><?php echo esc_html( $r->kto ? mytn_meno( (int) $r->kto ) : 'Hra' ); ?></td><td><?php echo esc_html( $r->text ); ?></td><td><?php echo esc_html( $r->dovod ); ?></td></tr>
	<?php endforeach; ?>
	<?php if ( ! $H ) : ?>
		<tr><td colspan="4">Zatiaľ nič. Nehody sa sem zapisujú od verzie, v ktorej pribudla táto stránka.</td></tr>
	<?php endif; ?>
	</tbody></table>
	<?php
}
