<?php
/** My Trains: herné peniaze v administrácii. Stránka Peniaze hráčom (poslanie s potvrdením a zoznam odoslaných), financie hráčov v Štatistike a suma na uvítanie v Prehľade. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Peniaze hráčom', 'Peniaze hráčom', 'manage_options', 'my-trains-peniaze', 'mytn_admin_peniaze' );
} );

function mytn_pen_url( $hrac = 0 ) {
	return admin_url( 'admin.php?page=my-trains-peniaze' . ( $hrac ? '&hrac=' . (int) $hrac : '' ) );
}

function mytn_fin_url( $hrac = 0 ) {
	return admin_url( 'admin.php?page=my-trains-statistika' . ( $hrac ? '&hrac=' . (int) $hrac : '&fin=1' ) );
}

/** Odoslanie po potvrdení. Kľúč z formulára sa zapíše spolu s pohybom, takže druhé kliknutie už nič nepošle. */
add_action( 'admin_post_mytn_peniaze', function () {
	$uid = (int) ( $_POST['hrac'] ?? 0 );
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_peniaze_' . $uid );
	$raz = sanitize_text_field( wp_unslash( $_POST['raz'] ?? '' ) );
	if ( ! get_userdata( $uid ) ) {
		$r = new WP_Error( 'hrac', 'Taký hráč neexistuje.' );
	} elseif ( strlen( $raz ) < 12 ) {
		$r = new WP_Error( 'raz', 'Formulár je neúplný, vyplň ho znova.' );
	} else {
		$r = mytn_rv_zasah( $uid, get_current_user_id(), 'odmena', array( 'n' => (int) ( $_POST['n'] ?? 0 ), 'text' => sanitize_textarea_field( wp_unslash( $_POST['text'] ?? '' ) ), 'raz' => $raz ), mytn_rv_teraz() );
	}
	if ( ! is_wp_error( $r ) || 'raz' !== $r->get_error_code() ) { // pri dvojitom kliknutí ostane hláška z prvého
		set_transient( 'mytn_rv_hlas_' . get_current_user_id(), array( is_wp_error( $r ) ? 'error' : 'success', is_wp_error( $r ) ? $r->get_error_message() : mytn_meno( $uid ) . ': ' . $r ), 60 );
	}
	wp_safe_redirect( mytn_pen_url() );
	exit;
} );

add_action( 'admin_post_mytn_uvitanie', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_uvitanie' );
	update_option( 'mytn_uvitanie', max( 0, min( MYTN_EUR_MAX, (int) ( $_POST['eur'] ?? MYTN_UVITANIE ) ) ), true );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains&ulozene=1' ) );
	exit;
} );

/** Karta v Prehľade. */
function mytn_uvitanie_form() {
	?>
	<div class="card" style="max-width:900px">
		<h2>Peniaze na uvítanie</h2>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_uvitanie">
			<?php wp_nonce_field( 'mytn_uvitanie' ); ?>
			<p><label>Nový hráč dostane <input type="number" name="eur" min="0" max="<?php echo (int) MYTN_EUR_MAX; ?>" step="1000" value="<?php echo (int) mytn_uvitanie(); ?>" style="width:120px"> herných €</label> <button class="button button-primary">Uložiť</button><br><span class="description">Dostane ich raz, keď prvýkrát otvorí hru prihlásený, spolu so správou. Nula uvítanie vypne. Kto už v hre jazdil, ich nedostane, tomu môžeš <a href="<?php echo esc_url( mytn_pen_url() ); ?>">poslať peniaze</a>.</span></p>
		</form>
	</div>
	<?php
}

function mytn_pen_styl() {
	?>
	<style>
		.pe{max-width:1000px}.pe-b{background:#fff;border:1px solid #c3c4c7;padding:16px 20px;margin:0 0 20px}.pe-b h2{margin:0 0 12px;font-size:15px}.pe-b label{display:block;margin:0 0 12px;font-weight:600}.pe-b label :is(input,select){display:block;margin-top:4px;font-weight:400;width:100%;max-width:420px}.pe-b label input[type=number]{max-width:180px}.pe-b dl{display:grid;grid-template-columns:max-content 1fr;gap:8px 22px;margin:0 0 16px;font-size:14px}.pe-b dt{color:#50575e}.pe-b dd{margin:0;overflow-wrap:anywhere}.pe-b dd b{font-size:20px}
		.pe td.c,.pe th.c{text-align:right;white-space:nowrap}.pe-w{overflow-x:auto}
	</style>
	<?php
}

function mytn_admin_peniaze() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	// phpcs:disable WordPress.Security.NonceVerification -- prvý krok nič nemení, len ukáže potvrdenie
	$hlas = get_transient( 'mytn_rv_hlas_' . get_current_user_id() );
	delete_transient( 'mytn_rv_hlas_' . get_current_user_id() );
	$uid  = (int) ( $_POST['hrac'] ?? $_GET['hrac'] ?? 0 );
	$n    = (int) ( $_POST['n'] ?? 100000 );
	$text = mb_substr( trim( sanitize_text_field( wp_unslash( $_POST['text'] ?? '' ) ) ), 0, 200 );
	$over = ! empty( $_POST['over'] );
	// phpcs:enable
	if ( $over && ( ! get_userdata( $uid ) || $n < 1 || $n > MYTN_EUR_MAX || '' === $text ) ) {
		$over = false;
		$hlas = array( 'error', ! get_userdata( $uid ) ? 'Vyber hráča.' : ( '' === $text ? 'Napíš hráčovi krátku správu, za čo peniaze dostal.' : 'Zadaj sumu 1 až ' . mytn_rv_eur( MYTN_EUR_MAX ) . '.' ) );
	}
	mytn_pen_styl();
	echo '<div class="wrap pe"><h1>Peniaze hráčom</h1><p>Pošleš herné eurá na účet hráča. Hráč dostane v hre správu, koľko a za čo.</p>';
	mytn_rv_hlaska( $hlas );
	if ( $over ) {
		$mam = (int) mytn_rv_profil( $uid )->peniaze;
		?>
		<div class="pe-b"><h2>Skontroluj a potvrď</h2>
			<dl><dt>Hráč</dt><dd><?php echo esc_html( mytn_meno( $uid ) ); ?></dd><dt>Suma</dt><dd><b><?php echo esc_html( mytn_rv_eur( $n ) ); ?></b></dd><dt>Správa</dt><dd><?php echo esc_html( $text ); ?></dd><dt>Na účte má</dt><dd><?php echo esc_html( mytn_rv_eur( $mam ) . ', potom bude mať ' . mytn_rv_eur( $mam + $n ) ); ?></dd></dl>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>"><input type="hidden" name="action" value="mytn_peniaze"><input type="hidden" name="hrac" value="<?php echo (int) $uid; ?>"><input type="hidden" name="n" value="<?php echo (int) $n; ?>"><input type="hidden" name="text" value="<?php echo esc_attr( $text ); ?>"><input type="hidden" name="raz" value="<?php echo esc_attr( wp_generate_password( 24, false ) ); ?>">
				<?php wp_nonce_field( 'mytn_peniaze_' . $uid, '_wpnonce', false ); ?>
				<button class="button button-primary">Poslať <?php echo esc_html( mytn_rv_eur( $n ) ); ?></button> <a class="button" href="<?php echo esc_url( mytn_pen_url( $uid ) ); ?>">Zrušiť</a>
			</form>
		</div>
		<?php
	} else {
		$H = array();
		foreach ( (array) $wpdb->get_results( "SELECT p.user_id, p.peniaze FROM {$wpdb->prefix}mytn_profil p JOIN {$wpdb->users} u ON u.ID = p.user_id" ) as $r ) { // phpcs:ignore WordPress.DB
			$H[ (int) $r->user_id ] = (int) $r->peniaze;
		}
		if ( $uid && get_userdata( $uid ) ) {
			$H += array( $uid => 0 );
		}
		if ( $H ) {
			cache_users( array_keys( $H ) );
		}
		$M = array();
		foreach ( $H as $u => $e ) {
			$M[ $u ] = mytn_meno( $u );
		}
		uasort( $M, 'strnatcasecmp' );
		?>
		<div class="pe-b"><h2>Poslať peniaze</h2>
			<form method="post" action="<?php echo esc_url( mytn_pen_url() ); ?>"><input type="hidden" name="over" value="1">
				<label>Hráč<select name="hrac" required><option value="">Vyber hráča</option><?php foreach ( $M as $u => $m ) : ?><option value="<?php echo (int) $u; ?>"<?php echo $u === $uid ? ' selected' : ''; ?>><?php echo esc_html( $m . ', na účte ' . mytn_rv_eur( $H[ $u ] ) ); ?></option><?php endforeach; ?></select></label>
				<label>Suma v €<input type="number" name="n" min="1" max="<?php echo (int) MYTN_EUR_MAX; ?>" required value="<?php echo (int) $n; ?>"></label>
				<label>Správa pre hráča<input type="text" name="text" maxlength="200" required value="<?php echo esc_attr( $text ); ?>" placeholder="Za čo peniaze dostal"></label>
				<button class="button button-primary">Pokračovať</button> <a class="button" href="<?php echo esc_url( mytn_fin_url() ); ?>">Kto má málo peňazí</a>
			</form>
		</div>
		<?php
	}
	$L = (array) $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}mytn_zasahy_rv WHERE co = 'odmena' ORDER BY id DESC LIMIT 200" ); // phpcs:ignore WordPress.DB
	?>
	<h2>Odoslané</h2>
	<div class="pe-w"><table class="widefat striped"><thead><tr><th>Kedy</th><th>Komu</th><th class="c">Suma</th><th>Správa</th><th>Poslal</th></tr></thead><tbody>
	<?php foreach ( $L as $r ) : ?>
		<tr><td><?php echo esc_html( mytn_rv_cas( (int) $r->cas ) ); ?></td><td><a href="<?php echo esc_url( mytn_fin_url( (int) $r->user_id ) ); ?>"><?php echo esc_html( mytn_meno( (int) $r->user_id ) ); ?></a></td><td class="c"><?php echo esc_html( preg_match( '/\d[\d ]* €/u', $r->text, $m ) ? $m[0] : '' ); ?></td><td><?php echo esc_html( $r->dovod ); ?></td><td><?php echo esc_html( mytn_meno( (int) $r->kto ) ); ?></td></tr>
	<?php endforeach; ?>
	<?php echo $L ? '' : '<tr><td colspan="5">Zatiaľ si nikomu nič neposlal.</td></tr>'; ?>
	</tbody></table></div></div>
	<?php
}

// ---------------------------------------------------------------- Štatistika: financie hráčov

function mytn_fin_stitok( $s ) {
	return '<span class="st-f ' . esc_attr( $s[0] ) . '">' . esc_html( array( 'zle' => 'V problémoch', 'pozor' => 'Pozor', 'ok' => 'V poriadku' )[ $s[0] ] ) . '</span>' . ( 'ok' === $s[0] ? '' : '<br><small>' . esc_html( $s[1] ) . '</small>' );
}

function mytn_fin_odkedy() {
	$od = (int) get_option( 'mytn_pohyby_od' );
	return $od ? 'Pohyby na účtoch hra zapisuje od ' . mytn_rv_cas( $od ) . ', od toho času sú príjmy a výdavky úplné. Staršie sú známe len odmeny za jazdy.' : 'Pohyby na účtoch sa začnú zapisovať od tejto verzie.';
}

function mytn_admin_fin_zoznam() {
	$hl = trim( sanitize_text_field( wp_unslash( $_GET['s'] ?? '' ) ) ); // phpcs:ignore WordPress.Security.NonceVerification
	$L  = mytn_financie_vsetci();
	$zl = count( array_filter( $L, function ( $q ) {
		return 'zle' === $q['stav'][0];
	} ) );
	if ( $L ) {
		cache_users( array_column( $L, 'id' ) );
	}
	if ( '' !== $hl ) {
		$L = array_filter( $L, function ( $q ) use ( $hl ) {
			return false !== mb_stripos( mytn_meno( $q['id'] ), $hl );
		} );
	}
	?>
	<p><?php echo $zl ? 'V problémoch: <b>' . (int) $zl . '</b>. Sú navrchu.' : 'Nikto nie je v problémoch.'; ?> V problémoch je hráč, ktorý má na účte menej ako <?php echo esc_html( mytn_rv_eur( MYTN_FIN_MALO ) ); ?> alebo nemá na opravu svojich vozidiel.</p>
	<form method="get" style="margin:0 0 10px"><input type="hidden" name="page" value="my-trains-statistika"><input type="hidden" name="fin" value="1"><input type="search" name="s" value="<?php echo esc_attr( $hl ); ?>" placeholder="Meno hráča" aria-label="Meno hráča"> <button class="button">Hľadať</button></form>
	<div class="st-w"><table class="widefat striped"><thead><tr><th>Hráč</th><th>Situácia</th><th class="c">Na účte</th><th class="c">Príjmy za 30 dní</th><th class="c">Výdavky za 30 dní</th><th class="c">Hodnota vozidiel</th><th>Naposledy v hre</th><th></th></tr></thead><tbody>
	<?php foreach ( array_slice( $L, 0, 200 ) as $q ) : ?>
		<tr><td><a href="<?php echo esc_url( mytn_fin_url( $q['id'] ) ); ?>"><b><?php echo esc_html( mytn_meno( $q['id'] ) ); ?></b></a></td><td><?php echo mytn_fin_stitok( $q['stav'] ); // phpcs:ignore WordPress.Security.EscapeOutput ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( $q['eur'] ) ); ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( $q['plus'] ) ); ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( $q['minus'] ) ); ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( $q['voz']['hod'] ) ); ?></td><td><?php echo esc_html( $q['den'] ? ( new DateTimeImmutable( $q['den'] ) )->format( 'j. n. Y' ) : '–' ); ?></td><td class="c"><a class="button" href="<?php echo esc_url( mytn_pen_url( $q['id'] ) ); ?>">Poslať peniaze</a></td></tr>
	<?php endforeach; ?>
	<?php echo $L ? '' : '<tr><td colspan="8">' . ( '' === $hl ? 'V hre zatiaľ nikto nie je.' : 'Hráč s takým menom v hre nie je.' ) . '</td></tr>'; ?>
	</tbody></table></div>
	<p><?php echo count( $L ) > 200 ? 'Zobrazených je prvých 200 hráčov, ďalších nájdeš podľa mena. ' : ''; ?>Hodnota vozidiel je suma, ktorú by hráč dostal pri predaji. <?php echo esc_html( mytn_fin_odkedy() ); ?></p>
	<?php
}

/** Tabuľka príjmov alebo výdavkov podľa druhu. */
function mytn_fin_tabulka( $nadpis, $m, $s ) {
	$m = array_column( $m, 1, 0 );
	echo '<div class="st-b"><h2>' . esc_html( $nadpis ) . '</h2><table class="widefat striped"><thead><tr><th>Druh</th><th class="c">30 dní</th><th class="c">Od začiatku zápisu</th></tr></thead><tbody>';
	foreach ( $s as $q ) {
		echo '<tr><td>' . esc_html( $q[0] ) . '</td><td class="c">' . esc_html( mytn_rv_eur( $m[ $q[0] ] ?? 0 ) ) . '</td><td class="c">' . esc_html( mytn_rv_eur( $q[1] ) ) . '</td></tr>';
	}
	echo $s ? '<tr><td><b>Spolu</b></td><td class="c"><b>' . esc_html( mytn_rv_eur( array_sum( $m ) ) ) . '</b></td><td class="c"><b>' . esc_html( mytn_rv_eur( array_sum( array_column( $s, 1 ) ) ) ) . '</b></td></tr>' : '<tr><td colspan="3">Zatiaľ nič.</td></tr>';
	echo '</tbody></table></div>';
}

function mytn_admin_fin_hrac( $uid ) {
	$f = mytn_financie( $uid, 100 );
	$v = $f['vozidla'];
	?>
	<h2><?php echo esc_html( mytn_meno( $uid ) ); ?> <?php echo '<span class="st-f ' . esc_attr( $f['stav'][0] ) . '">' . esc_html( $f['stav'][1] ) . '</span>'; ?></h2>
	<p><a class="button button-primary" href="<?php echo esc_url( mytn_pen_url( $uid ) ); ?>">Poslať peniaze</a> <a class="button" href="<?php echo esc_url( mytn_rv_url( $uid ) ); ?>">Preukaz a zásahy</a></p>
	<div class="st-k">
		<div><span>Na účte</span><b><?php echo esc_html( mytn_rv_eur( $f['zostatok'] ) ); ?></b></div>
		<div><span>Príjmy za 30 dní</span><b><?php echo esc_html( mytn_rv_eur( array_sum( array_column( $f['mesiac']['plus'], 1 ) ) ) ); ?></b><small>za jazdy od začiatku hry <?php echo esc_html( mytn_rv_eur( $f['jazdy'] ) ); ?></small></div>
		<div><span>Výdavky za 30 dní</span><b><?php echo esc_html( mytn_rv_eur( array_sum( array_column( $f['mesiac']['minus'], 1 ) ) ) ); ?></b></div>
		<div><span>Vlastné vozidlá: <?php echo (int) $v['n']; ?></span><b><?php echo esc_html( mytn_rv_eur( $v['hod'] ) ); ?></b><small>pri predaji, kúpené za <?php echo esc_html( mytn_rv_eur( $v['kup'] ) ); ?></small><?php echo $v['opr'] ? '<small>oprava stojí ' . esc_html( mytn_rv_eur( $v['opr'] ) ) . '</small>' : ''; ?></div>
	</div>
	<?php
	if ( $f['vyvoj'] ) {
		mytn_st_graf( 'Zostatok na konci dňa', array_map( function ( $q ) {
			$d = new DateTimeImmutable( $q['den'] );
			return array( $d->format( 'j. n.' ), $d->format( 'j. n. Y' ), $q['eur'] );
		}, $f['vyvoj'] ), array( '€', '€', '€' ), 'Deň' );
	}
	echo '<div class="st-2" style="margin-top:16px">';
	mytn_fin_tabulka( 'Príjmy', $f['mesiac']['plus'], $f['spolu']['plus'] );
	mytn_fin_tabulka( 'Výdavky', $f['mesiac']['minus'], $f['spolu']['minus'] );
	echo '</div><div class="st-b"><h2>Posledné pohyby</h2><div class="st-w"><table class="widefat striped"><thead><tr><th>Kedy</th><th>Druh</th><th>Popis</th><th class="c">Suma</th></tr></thead><tbody>';
	foreach ( $f['pohyby'] as $q ) {
		echo '<tr><td>' . esc_html( mytn_rv_cas( $q['t'] ) ) . '</td><td>' . esc_html( $q['druh'] ) . '</td><td>' . esc_html( $q['popis'] ) . '</td><td class="c">' . esc_html( ( $q['eur'] > 0 ? '+' : '−' ) . mytn_rv_eur( abs( $q['eur'] ) ) ) . '</td></tr>';
	}
	echo ( $f['pohyby'] ? '' : '<tr><td colspan="4">Zatiaľ nič.</td></tr>' ) . '</tbody></table></div></div><p>' . esc_html( mytn_fin_odkedy() ) . '</p>';
}
