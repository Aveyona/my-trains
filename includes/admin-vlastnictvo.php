<?php
/** My Trains: stránka Vlastníctvo. Kto, kde, čo a kedy postavil, koľko zaplatil a koľko mu to zarobilo, zásahy s potvrdením a ich záznam. Zásahy robí includes/vlastnictvo.php. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Vlastníctvo', 'Vlastníctvo', 'manage_options', 'my-trains-vlastnictvo', 'mytn_admin_vlastnictvo' );
} );

function mytn_vlast_url( $id = 0, $co = '', $obj = 0 ) {
	return admin_url( 'admin.php?page=my-trains-vlastnictvo' . ( $id ? '&depo=' . (int) $id : '' ) . ( $co ? '&co=' . $co : '' ) . ( $obj ? '&obj=' . (int) $obj : '' ) );
}

/** Údaje zásahu z formulára, vyčistené. */
function mytn_vlast_vstup() {
	// phpcs:disable WordPress.Security.NonceVerification -- nonce overuje admin_post_mytn_vlast, potvrdenie nič nemení
	$t = fn( $k, $n ) => mb_substr( trim( sanitize_text_field( wp_unslash( $_POST[ $k ] ?? '' ) ) ), 0, $n );
	return array( 'co' => sanitize_key( $_POST['co'] ?? $_GET['co'] ?? '' ), 'obj' => (int) ( $_POST['obj'] ?? $_GET['obj'] ?? 0 ), 'komu' => (int) ( $_POST['komu'] ?? 0 ), 'nazov' => $t( 'nazov', 28 ), 'vrat' => sanitize_key( $_POST['vrat'] ?? 'vykup' ), 'text' => $t( 'text', 200 ) );
	// phpcs:enable
}

/** Údaje zásahu do podielu, sýpky, bane alebo farmy. */
function mytn_vlast_pod_vstup() {
	// phpcs:disable WordPress.Security.NonceVerification -- nonce overuje admin_post_mytn_vlast_pod
	$typ = 'podiel';
	foreach ( mytn_vlast_kusy() + array( 'cbanka' => array( 'karta' => 'cbanka' ) ) as $k => $q ) {
		$typ = $k === ( $_POST['typ'] ?? '' ) || ! empty( $_GET[ $q['karta'] ] ) ? $k : $typ;
	}
	return array( 'typ' => $typ, 'st' => sanitize_text_field( wp_unslash( $_POST['st'] ?? $_GET['st'] ?? '' ) ), 'hrac' => (int) ( $_POST['hrac'] ?? $_GET['hrac'] ?? 0 ), 'ks' => (int) ( $_POST['ks'] ?? 0 ), 'vrat' => sanitize_key( $_POST['vrat'] ?? 'vsetko' ) ) + mytn_vlast_vstup();
	// phpcs:enable
}

function mytn_vlast_pod_url( $st = '', $uid = 0, $co = '', $typ = 'podiel' ) {
	return admin_url( 'admin.php?page=my-trains-vlastnictvo&' . ( mytn_vlast_kusy()[ $typ ]['karta'] ?? ( 'cbanka' === $typ ? 'cbanka' : 'podiely' ) ) . '=1' . ( $co ? '&st=' . rawurlencode( $st ) . '&hrac=' . (int) $uid . '&co=' . $co : '' ) );
}

function mytn_vlast_hlas( $r ) {
	$k = 'mytn_rv_hlas_' . get_current_user_id();
	if ( ! is_wp_error( $r ) || ! get_transient( $k ) ) { // pri dvojitom kliknutí ostane hláška z prvého
		set_transient( $k, array( is_wp_error( $r ) ? 'error' : 'success', is_wp_error( $r ) ? $r->get_error_message() : $r ), 60 );
	}
}

add_action( 'admin_post_mytn_vlast_pod', function () {
	$in = mytn_vlast_pod_vstup();
	if ( ! current_user_can( 'manage_options' ) || ! function_exists( mytn_vlast_kusy()[ $in['typ'] ]['pr'] ?? 'mytn_pod_prehlad' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_vlast_pod_' . $in['hrac'] );
	mytn_vlast_hlas( mytn_po_jednom( $in['hrac'], fn() => mytn_vlast_pod_urob( (int) ( $_POST['eur'] ?? -1 ), sanitize_text_field( wp_unslash( $_POST['raz'] ?? '' ) ), $in, get_current_user_id() ) ) ); // hráč medzitým nič nekúpi ani nepredá
	wp_safe_redirect( mytn_vlast_pod_url( '', 0, '', $in['typ'] ) );
	exit;
} );

add_action( 'admin_post_mytn_vlast', function () {
	$id = (int) ( $_POST['depo'] ?? 0 );
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_vlast_' . $id );
	mytn_vlast_hlas( mytn_vlast_urob( $id, (int) ( $_POST['rev'] ?? 0 ), (int) ( $_POST['eur'] ?? -1 ), mytn_vlast_vstup(), get_current_user_id() ) );
	wp_safe_redirect( mytn_vlast_url( mytn_vlast_depo( $id ) ? $id : 0 ) );
	exit;
} );

function mytn_vlast_datum( $s ) {
	return $s > 0 ? wp_date( 'j. n. Y G:i', (int) $s ) : 'nezapísané';
}

function mytn_vlast_hrac( $uid ) {
	return get_userdata( $uid ) ? '<a href="' . esc_url( mytn_fin_url( $uid ) ) . '">' . esc_html( mytn_meno( $uid ) ) . '</a>' : 'Zmazaný účet ' . (int) $uid;
}

/** Text na hľadanie: malé písmená bez diakritiky. */
function mytn_vlast_hladaj( $s ) {
	return strtolower( remove_accents( $s ) );
}

/** Objekty depa jednou vetou: Hala pre rušeň, Lampa 3×. */
function mytn_vlast_objekty( $r ) {
	$o = array();
	foreach ( array_count_values( array_column( mytn_poz_objekty( $r ), 't' ) ) as $k => $n ) {
		$o[] = ( mytn_poz_druhy()[ $k ]['n'] ?? $k ) . ( $n > 1 ? ' ' . $n . '×' : '' );
	}
	return $o ? implode( ', ', $o ) : 'Prázdny pozemok';
}

function mytn_vlast_styl() {
	mytn_st_styl();
	mytn_pen_styl();
	?>
	<style>
		.vl-h{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 16px}.vl-p{display:block;width:100%;height:auto;background:#eef1e6}.vl-p text{font:700 3px sans-serif;text-anchor:middle;dominant-baseline:central;fill:#1d2327;stroke:#fff;stroke-width:.7px;paint-order:stroke}.vl-l{white-space:nowrap}
		.vl .st-b{margin:0 0 16px}.vl .st-2 .st-b{margin:0}.vl h2.vl-n{font-size:18px;margin:4px 0 12px}
	</style>
	<?php
}

/** Plán depa zhora, čísla sú z tabuľky objektov. */
function mytn_vlast_plan_svg( $r ) {
	$m = mytn_poz_miesta()[ $r->poz ] ?? array( 'w' => 90, 'h' => 40 );
	$F = array( 'hala' => '#c98f6b', 'sklad' => '#b7a27c', 'kanc' => '#8fb0cf', 'kolaj' => '#8c8f94', 'plocha' => '#d3d4d6', 'lampa' => '#f0c33c', 'tabula' => '#5b9a68', 'bunker' => '#7f8a72' );
	$a = '';
	$b = '';
	$c = '';
	foreach ( mytn_poz_objekty( $r ) as $i => $o ) {
		if ( ! isset( mytn_poz_druhy()[ $o['t'] ] ) ) {
			continue;
		}
		if ( 'prijazd' === $o['t'] ) { // vedie mimo pozemku
			continue;
		}
		$q = '<polygon points="' . implode( ' ', array_map( fn( $p ) => round( $p[0], 2 ) . ',' . round( $p[1], 2 ), mytn_poz_rohy( $o ) ) ) . '" fill="' . ( $F[ $o['t'] ] ?? 'none' ) . '" stroke="#50575e" stroke-width=".3"/>';
		if ( mytn_poz_druhy()[ $o['t'] ]['w'] < 2 ) { // lampa a tabuľa sú na pláne príliš malé
			$q = '<circle cx="' . (float) $o['x'] . '" cy="' . (float) $o['z'] . '" r="1.6" fill="' . ( $F[ $o['t'] ] ?? '#8c8f94' ) . '" stroke="#50575e" stroke-width=".3"/>';
		}
		if ( in_array( $o['t'], array( 'plocha', 'plot' ), true ) ) {
			$a .= $q;
		} else {
			$b .= $q;
		}
		$y  = 'plot' === $o['t'] ? -$m['h'] / 2 + 2.5 : ( 'plocha' === $o['t'] ? $o['z'] + 4 : $o['z'] );
		$c .= '<text x="' . (float) ( 'plot' === $o['t'] ? -$m['w'] / 2 + 3 : $o['x'] ) . '" y="' . (float) $y . '">' . ( $i + 1 ) . '</text>';
	}
	echo '<svg class="vl-p" role="img" aria-label="Plán depa zhora" viewBox="' . esc_attr( ( -$m['w'] / 2 - 1 ) . ' ' . ( -$m['h'] / 2 - 1 ) . ' ' . ( $m['w'] + 2 ) . ' ' . ( $m['h'] + 2 ) ) . '">' . $a . $b . $c . '</svg>'; // phpcs:ignore WordPress.Security.EscapeOutput -- len čísla a pevné farby
}

/** Záznam zásahov do depa alebo podielu, pri $id len k jednému depu. */
function mytn_vlast_zaznam( $id = 0, $typ = 'depo' ) {
	global $wpdb;
	$L = (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_vlast_tab() . $wpdb->prepare( ' WHERE typ = %s', $typ ) . ( $id ? $wpdb->prepare( ' AND vec = %d', $id ) : '' ) . ' ORDER BY id DESC LIMIT 200' ); // phpcs:ignore WordPress.DB
	?>
	<h2>Záznam zásahov</h2>
	<div class="st-w"><table class="widefat striped"><thead><tr><th>Kedy</th><th>Zásah</th><th>Kde</th><th>Komu patrilo</th><th class="c">Vrátené</th><th>Dôvod</th><th>Urobil</th><th></th></tr></thead><tbody>
	<?php $spat = mytn_vlast_vratene( array_column( $L, 'id' ) ); ?>
	<?php foreach ( $L as $z ) : ?>
		<tr><td><?php echo esc_html( mytn_vlast_datum( $z->cas / 1000 ) ); ?></td><td><?php echo esc_html( MYTN_VLAST_CO[ $z->co ] ?? $z->co ); ?><?php echo $z->komu ? ' na hráča ' . mytn_vlast_hrac( (int) $z->komu ) : ''; // phpcs:ignore WordPress.Security.EscapeOutput ?><?php echo $z->popis ? '<br><small>' . esc_html( $z->popis ) . '</small>' : ''; ?></td><td><?php echo esc_html( $z->kde ); ?></td><td><?php echo mytn_vlast_hrac( (int) $z->od ); // phpcs:ignore WordPress.Security.EscapeOutput ?></td><td class="c"><?php echo esc_html( ( 'vratit' === $z->co && (int) $z->eur ? 'stiahnuté ' : '' ) . mytn_rv_eur( (int) $z->eur ) ); ?></td><td><?php echo esc_html( $z->dovod ); ?></td><td><?php echo esc_html( mytn_meno( (int) $z->kto ) ); ?></td><td class="c"><?php echo mytn_vlast_spat_tlac( $z, $spat ); // phpcs:ignore WordPress.Security.EscapeOutput ?></td></tr>
	<?php endforeach; ?>
	<?php echo $L ? '' : '<tr><td colspan="8">Zatiaľ si do ničoho nezasiahol.</td></tr>'; ?>
	</tbody></table></div>
	<?php
}

/** Zásah do podielu, sýpky, bane alebo farmy a jeho potvrdenie. $R = riadky prehľadu. Vráti true, keď niečo ukázal. */
function mytn_vlast_pod_formular( $R, $hlas ) {
	global $wpdb;
	$in = mytn_vlast_pod_vstup();
	$x  = null;
	$sy = mytn_vlast_kusy()[ $in['typ'] ] ?? null;
	$cb = 'cbanka' === $in['typ'];
	$vz = 'vozidlo' === $in['typ'];
	$mi = $cb ? MYTN_CB_MIESTO['n'] : $in['st'];
	$di = $cb ? intdiv( 100, MYTN_CB_DIELY ) : 1;
	$sp = mytn_vlast_pod_url( '', 0, '', $in['typ'] );
	foreach ( $R as $r ) {
		$x = $r->st === $in['st'] && (int) $r->user_id === $in['hrac'] ? $r : $x;
	}
	if ( $x && in_array( $in['co'], array( 'prevod', 'odober' ), true ) ) {
		$pr     = 'prevod' === $in['co'];
		$nadpis = ( $pr ? 'Previesť ' : 'Odobrať ' ) . ( $sy ? $sy['naj'] : 'podiel' ) . ( $pr ? ' na iného hráča' : '' );
		$p      = empty( $_POST['over'] ) ? null : mytn_vlast_pod_plan( $in ); // phpcs:ignore WordPress.Security.NonceVerification -- potvrdenie nič nemení
		mytn_rv_hlaska( is_wp_error( $p ) ? array( 'error', $p->get_error_message() ) : $hlas );
		if ( $p && ! is_wp_error( $p ) ) {
			?>
			<div class="pe-b"><h2>Skontroluj a potvrď: <?php echo esc_html( $nadpis ); ?></h2>
				<dl><?php if ( $sy && $x->n !== $x->kde ) : ?><dt><?php echo esc_html( $sy['n'] ); ?></dt><dd><?php echo esc_html( $x->n ); ?></dd><?php endif; ?><dt><?php echo $vz ? 'Kód' : ( $cb ? 'Podnik' : 'Stanica' ); ?></dt><dd><?php echo esc_html( $sy ? $x->kde : $mi ); ?></dd><?php if ( ! $sy ) : ?><dt>Podiel</dt><dd><b><?php echo (int) $in['ks']; ?> %</b> z <?php echo (int) $x->ks; ?> %, ktoré hráč má</dd><?php endif; ?><dt>Majiteľ</dt><dd><?php echo esc_html( mytn_meno( $in['hrac'] ) ); ?></dd>
					<?php if ( $pr ) : ?><dt>Nový majiteľ</dt><dd><?php echo esc_html( mytn_meno( $in['komu'] ) ); ?>, zadarmo</dd><?php else : ?><dt>Majiteľovi sa vráti</dt><dd><b><?php echo esc_html( mytn_rv_eur( $p['eur'] ) ); ?></b></dd><?php endif; ?>
					<dt>Dôvod</dt><dd><?php echo esc_html( $in['text'] ); ?></dd><dt>Správa v hre</dt><dd><?php echo esc_html( $p['od'] ); ?><?php echo $p['komu'] ? '<br>' . esc_html( $p['komu'] ) : ''; ?></dd></dl>
				<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>"><input type="hidden" name="action" value="mytn_vlast_pod"><input type="hidden" name="eur" value="<?php echo (int) $p['eur']; ?>"><input type="hidden" name="raz" value="<?php echo esc_attr( wp_generate_password( 24, false ) ); ?>">
					<?php foreach ( array_diff_key( $in, array( 'obj' => 1, 'nazov' => 1 ) ) as $k => $v ) : ?><input type="hidden" name="<?php echo esc_attr( $k ); ?>" value="<?php echo esc_attr( $v ); ?>"><?php endforeach; ?>
					<?php wp_nonce_field( 'mytn_vlast_pod_' . $in['hrac'], '_wpnonce', false ); ?>
					<button class="button button-primary"><?php echo esc_html( $nadpis ); ?></button> <a class="button" href="<?php echo esc_url( $sp ); ?>">Zrušiť</a>
				</form>
			</div>
			<?php
			return true;
		}
		?>
		<div class="pe-b"><h2><?php echo esc_html( $nadpis . ': ' . ( $sy ? $x->n : $mi ) . ', ' . mytn_meno( $in['hrac'] ) ); ?></h2>
			<form method="post" action="<?php echo esc_url( mytn_vlast_pod_url( $x->st, $in['hrac'], $in['co'], $in['typ'] ) ); ?>"><input type="hidden" name="over" value="1">
				<?php if ( ! $sy ) : ?>
				<label>Koľko percent, hráč má <?php echo (int) $x->ks; ?><input type="number" name="ks" min="<?php echo (int) $di; ?>" step="<?php echo (int) $di; ?>" max="<?php echo (int) $x->ks; ?>" required value="<?php echo (int) ( $in['ks'] ? $in['ks'] : $x->ks ); ?>"></label>
				<?php endif; ?>
				<?php
				if ( $pr ) :
					$H = array();
					foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT p.user_id FROM {$wpdb->prefix}mytn_profil p JOIN {$wpdb->users} u ON u.ID = p.user_id WHERE p.user_id <> %d", $in['hrac'] ) ) as $u ) { // phpcs:ignore WordPress.DB
						$H[ (int) $u ] = mytn_meno( (int) $u );
					}
					uasort( $H, 'strnatcasecmp' );
					?>
					<label>Nový majiteľ<select name="komu" required><option value="">Vyber hráča</option><?php foreach ( $H as $u => $m ) : ?><option value="<?php echo (int) $u; ?>"<?php echo $u === $in['komu'] ? ' selected' : ''; ?>><?php echo esc_html( $m ); ?></option><?php endforeach; ?></select></label>
				<?php else : ?>
					<label>Majiteľovi vrátiť<select name="vrat"><option value="vsetko">Všetko, čo zaplatil</option><option value="nic"<?php echo 'nic' === $in['vrat'] ? ' selected' : ''; ?>>Nič</option></select></label>
				<?php endif; ?>
				<label>Dôvod, hráč ho uvidí<input type="text" name="text" maxlength="200" required value="<?php echo esc_attr( $in['text'] ); ?>"></label>
				<button class="button button-primary">Pokračovať</button> <a class="button" href="<?php echo esc_url( $sp ); ?>">Zrušiť</a>
			</form>
		</div>
		<?php
		return true;
	}
	return false;
}

/** Podiely v staniciach. */
function mytn_vlast_podiely( $s, $hlas ) {
	$R = mytn_pod_prehlad();
	if ( mytn_vlast_pod_formular( $R, $hlas ) ) {
		return;
	}
	mytn_rv_hlaska( $hlas );
	$S = array_column( mytn_pod_stanice(), null, 'n' );
	if ( $R ) {
		cache_users( array_map( 'intval', array_unique( array_column( $R, 'user_id' ) ) ) );
	}
	$V = '' === $s ? $R : array_filter( $R, fn( $r ) => str_contains( mytn_vlast_hladaj( mytn_meno( (int) $r->user_id ) . '|' . $r->st ), mytn_vlast_hladaj( $s ) ) );
	?>
	<p>Štát vlastní z každej stanice vždy 51 %, hráči si delia zvyšných 49 %. Zisk sa vypláca raz denne hráčom, ktorí v ten deň dokončili jazdu.</p>
	<div class="st-k">
		<div><span>Stanice s podielmi hráčov</span><b><?php echo count( array_unique( array_column( $R, 'st' ) ) ); ?></b><small>z <?php echo count( $S ); ?> v ponuke</small></div>
		<div><span>Majitelia</span><b><?php echo count( array_unique( array_column( $R, 'user_id' ) ) ); ?></b></div>
		<div><span>Hráči zaplatili</span><b><?php echo esc_html( mytn_rv_eur( array_sum( array_column( $R, 'plat' ) ) ) ); ?></b></div>
		<div><span>Podiely zarobili</span><b><?php echo esc_html( mytn_rv_eur( array_sum( array_column( $R, 'zar' ) ) ) ); ?></b></div>
	</div>
	<form class="st-o" method="get" action="<?php echo esc_url( admin_url( 'admin.php' ) ); ?>"><input type="hidden" name="page" value="my-trains-vlastnictvo"><input type="hidden" name="podiely" value="1"><input type="search" name="s" value="<?php echo esc_attr( $s ); ?>" placeholder="Hráč alebo stanica" aria-label="Hráč alebo stanica"><button class="button">Hľadať</button><?php echo '' === $s ? '' : ' <a class="button" href="' . esc_url( mytn_vlast_pod_url() ) . '">Všetko</a>'; ?></form>
	<div class="st-w"><table class="widefat striped"><thead><tr><th>Stanica</th><th>Hráč</th><th class="c">Podiel</th><th>Kúpené</th><th class="c">Zaplatil</th><th class="c">Zarobilo</th><th></th></tr></thead><tbody>
	<?php
	foreach ( $V as $r ) :
		$q = $S[ $r->st ] ?? null;
		?>
		<tr><td><strong><?php echo esc_html( $r->st ); ?></strong><?php echo $q ? '<br><small>' . esc_html( number_format( $q['v'][0] + $q['v'][1] + $q['v'][2], 0, ',', ' ' ) . ' vlakov denne, hodnota ' . mytn_rv_eur( 100 * $q['c'] ) . ', voľných ' . ( MYTN_POD_HRACI - $q['p'] ) . ' %' ) . '</small>' : ''; ?></td><td><?php echo mytn_vlast_hrac( (int) $r->user_id ); // phpcs:ignore WordPress.Security.EscapeOutput ?></td><td class="c"><?php echo (int) $r->ks; ?> %</td><td class="vl-l"><?php echo esc_html( mytn_vlast_datum( $r->cas ) ); ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( (int) $r->plat ) ); ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( (int) $r->zar ) ); ?></td><td class="c"><a class="button" href="<?php echo esc_url( mytn_vlast_pod_url( $r->st, (int) $r->user_id, 'prevod' ) ); ?>">Previesť</a> <a class="button" href="<?php echo esc_url( mytn_vlast_pod_url( $r->st, (int) $r->user_id, 'odober' ) ); ?>">Odobrať</a></td></tr>
	<?php endforeach; ?>
	<?php echo $V ? '' : '<tr><td colspan="7">' . ( $R ? 'Nič také sa nenašlo.' : 'Zatiaľ si nikto podiel nekúpil.' ) . '</td></tr>'; ?>
	</tbody></table></div>
	<?php
	mytn_vlast_zaznam( 0, 'podiel' );
}

/** Sýpky hráčov, pri vybranej aj posledné odvezené náklady. */
function mytn_vlast_sypky( $s, $hlas ) {
	$R = mytn_vlast_riadky( 'sypka' );
	if ( mytn_vlast_pod_formular( $R, $hlas ) ) {
		return;
	}
	mytn_rv_hlaska( $hlas );
	if ( $R ) {
		cache_users( array_map( 'intval', array_unique( array_column( $R, 'user_id' ) ) ) );
	}
	$V = '' === $s ? $R : array_filter( $R, fn( $r ) => str_contains( mytn_vlast_hladaj( mytn_meno( (int) $r->user_id ) . '|' . $r->st ), mytn_vlast_hladaj( $s ) ) );
	$j = sanitize_text_field( wp_unslash( $_GET['jazdy'] ?? '' ) ); // phpcs:ignore WordPress.Security.NonceVerification -- len čítanie
	$m = absint( $_GET['maj'] ?? 0 ); // phpcs:ignore WordPress.Security.NonceVerification -- to isté silo môže mať viac hráčov
	?>
	<p>Obilné silá, ktoré si hráči kúpili. To isté silo môže mať viac hráčov, každý má svoj zárobok a svoju zásobu. Majiteľ dostane peniaze za každý vlak hráča, ktorý z jeho sila odvezie obilie.</p>
	<div class="st-k">
		<div><span>Kúpené sýpky</span><b><?php echo count( $R ); ?></b></div>
		<div><span>Odvezené vlaky</span><b><?php echo (int) array_sum( array_column( $R, 'vlaky' ) ); ?></b></div>
		<div><span>Hráči zaplatili</span><b><?php echo esc_html( mytn_rv_eur( (int) array_sum( array_column( $R, 'plat' ) ) ) ); ?></b></div>
		<div><span>Sýpky zarobili</span><b><?php echo esc_html( mytn_rv_eur( (int) array_sum( array_column( $R, 'zar' ) ) ) ); ?></b></div>
	</div>
	<form class="st-o" method="get" action="<?php echo esc_url( admin_url( 'admin.php' ) ); ?>"><input type="hidden" name="page" value="my-trains-vlastnictvo"><input type="hidden" name="sypky" value="1"><input type="search" name="s" value="<?php echo esc_attr( $s ); ?>" placeholder="Hráč alebo stanica" aria-label="Hráč alebo stanica"><button class="button">Hľadať</button><?php echo '' === $s ? '' : ' <a class="button" href="' . esc_url( mytn_vlast_pod_url( '', 0, '', 'sypka' ) ) . '">Všetko</a>'; ?></form>
	<div class="st-w"><table class="widefat striped"><thead><tr><th>Stanica</th><th>Hráč</th><th>Kúpené</th><th class="c">Zaplatil</th><th class="c">Vlaky</th><th class="c">Zarobilo</th><th></th></tr></thead><tbody>
	<?php foreach ( $V as $r ) : ?>
		<tr><td><strong><?php echo esc_html( $r->st ); ?></strong></td><td><?php echo mytn_vlast_hrac( (int) $r->user_id ); // phpcs:ignore WordPress.Security.EscapeOutput ?></td><td class="vl-l"><?php echo esc_html( mytn_vlast_datum( $r->cas ) ); ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( (int) $r->plat ) ); ?></td><td class="c"><?php echo (int) $r->vlaky ? '<a href="' . esc_url( mytn_vlast_pod_url( '', 0, '', 'sypka' ) . '&jazdy=' . rawurlencode( $r->st ) . '&maj=' . (int) $r->user_id ) . '">' . (int) $r->vlaky . '</a>' : '0'; ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( (int) $r->zar ) ); ?></td><td class="c"><a class="button" href="<?php echo esc_url( mytn_vlast_pod_url( $r->st, (int) $r->user_id, 'prevod', 'sypka' ) ); ?>">Previesť</a> <a class="button" href="<?php echo esc_url( mytn_vlast_pod_url( $r->st, (int) $r->user_id, 'odober', 'sypka' ) ); ?>">Odobrať</a></td></tr>
	<?php endforeach; ?>
	<?php echo $V ? '' : '<tr><td colspan="7">' . ( $R ? 'Nič také sa nenašlo.' : 'Zatiaľ si nikto sýpku nekúpil.' ) . '</td></tr>'; ?>
	</tbody></table></div>
	<?php
	if ( '' !== $j && array_filter( $R, fn( $r ) => $r->st === $j && (int) $r->user_id === $m ) ) {
		echo '<h2>Posledné odvezené náklady: ' . esc_html( $j . ', ' . mytn_meno( $m ) ) . '</h2><div class="st-w"><table class="widefat striped"><thead><tr><th>Kedy</th><th>Kto odviezol</th><th class="c">Majiteľ dostal</th></tr></thead><tbody>';
		$J = mytn_syp_jazdy( $j, $m, 50 );
		echo $J ? '' : '<tr><td colspan="3">Tomuto majiteľovi zatiaľ nikto nič neodviezol.</td></tr>';
		foreach ( $J as $r ) {
			$r = (object) $r;
			echo '<tr><td>' . esc_html( mytn_vlast_datum( $r->cas ) ) . '</td><td>' . mytn_vlast_hrac( (int) $r->kto ) . '</td><td class="c">' . esc_html( mytn_rv_eur( (int) $r->eur ) ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput
		}
		echo '</tbody></table></div>';
	}
	mytn_vlast_zaznam( 0, 'sypka' );
}

/** Bane hráčov. */
function mytn_vlast_bane( $s, $hlas ) {
	mytn_vlast_kusy_tab( 'bana', $s, $hlas, 'Zlaté bane, ktoré si hráči kúpili. Tú istú baňu môže mať viac hráčov, každý má svoj zárobok a svoju zásobu. Majiteľ dostane peniaze za každý vlak hráča, ktorý z jeho bane odvezie zlato.', array( 'Kúpené bane', 'Odvezené vlaky', 'Bane zarobili' ), 'Zatiaľ si nikto baňu nekúpil.', 'Vlaky', fn( $r ) => (int) $r->vlaky, fn( $R ) => (int) array_sum( array_column( $R, 'vlaky' ) ) );
}

/** Priemyselné podniky hráčov. */
function mytn_vlast_priemysel( $s, $hlas ) {
	mytn_vlast_kusy_tab( 'priemysel', $s, $hlas, 'Priemyselné podniky, ktoré si hráči kúpili. Ten istý podnik môže mať viac hráčov, každý má svoj zárobok a svoje miesta pre vlaky. Majiteľ dostane peniaze za každý vlak hráča, ktorý odvezie tovar z jeho podniku alebo mu dovezie surovinu.', array( 'Kúpené podniky', 'Vlaky s nákladom', 'Podniky zarobili' ), 'Zatiaľ si nikto podnik nekúpil.', 'Vlaky', fn( $r ) => (int) $r->vlaky, fn( $R ) => (int) array_sum( array_column( $R, 'vlaky' ) ) );
}

/** Kúpele Korytnica. */
function mytn_vlast_kupele( $s, $hlas ) {
	mytn_vlast_kusy_tab( 'kupele', $s, $hlas, 'Hráči, ktorí si kúpili kúpele Korytnica. Každý hráč ich môže mať raz a má vlastný zárobok z vlakov s minerálnou vodou a s hosťami. Nový majiteľ dostane pri prevode aj parný rušeň, pôvodnému jeho rušeň ostane.', array( 'Majitelia', 'Vlaky s vodou a hosťami', 'Kúpele zarobili' ), 'Zatiaľ si kúpele nikto nekúpil.', 'Vlaky', fn( $r ) => (int) $r->vlaky, fn( $R ) => (int) array_sum( array_column( $R, 'vlaky' ) ) );
}

/** Letiská hráčov. */
function mytn_vlast_letiska( $s, $hlas ) {
	mytn_vlast_kusy_tab( 'letisko', $s, $hlas, 'Letiská, ktoré si hráči kúpili. To isté letisko môže mať viac hráčov, každý za plnú cenu a s celým ziskom. Zisk chodí raz denne podľa skutočných letov.', array( 'Kúpené letiská', 'Vyplatené dni', 'Letiská zarobili' ), 'Zatiaľ si nikto letisko nekúpil.', 'Dni', fn( $r ) => (int) $r->dni, fn( $R ) => (int) array_sum( array_column( $R, 'dni' ) ) );
}

/** Kúpaliská a aquaparky hráčov. */
function mytn_vlast_kupaliska( $s, $hlas ) {
	mytn_vlast_kusy_tab( 'kupalisko', $s, $hlas, 'Kúpaliská a aquaparky, ktoré si hráči kúpili. To isté kúpalisko môže mať viac hráčov, každý za plnú cenu a s celým ziskom. Zisk chodí raz denne zo vstupného a z vlakov, ktoré hráči doviezli do najbližšej stanice.', array( 'Kúpené kúpaliská', 'Vyplatené dni', 'Kúpaliská zarobili' ), 'Zatiaľ si nikto kúpalisko nekúpil.', 'Dni', fn( $r ) => (int) $r->dni, fn( $R ) => (int) array_sum( array_column( $R, 'dni' ) ) );
}

/** Rušňové depá hráčov. */
function mytn_vlast_rdepa( $s, $hlas ) {
	mytn_vlast_kusy_tab( 'rdepo', $s, $hlas, 'Skutočné rušňové depá, ktoré si hráči kúpili. To isté depo môže mať viac hráčov, každý za plnú cenu. Depo nezarába, majiteľ z neho začína voľnú jazdu.', array( 'Kúpené depá', 'Staníc s majiteľom', 'Depá zarobili' ), 'Zatiaľ si nikto depo nekúpil.', 'Hál', fn( $r ) => (int) ( mytn_rdepa()[ $r->rdepo ]['hal'] ?? 0 ), fn( $R ) => count( array_unique( array_column( $R, 'rdepo' ) ) ) );
}

function mytn_vlast_psychiatria( $s, $hlas ) {
	mytn_vlast_kusy_tab( 'psych', $s, $hlas, 'Vyšetrovňu rušňovodičov v Pezinku vlastní vždy len jeden hráč. Zarába denne a z poplatkov za vyšetrenia.', array( 'Kúpené budovy', 'Vyplatené dni', 'Majiteľ zarobil' ), 'Zatiaľ si vyšetrovňu nikto nekúpil.', 'Dni', fn( $r ) => (int) $r->dni, fn( $R ) => (int) array_sum( array_column( $R, 'dni' ) ) );
}

/** Dopravný úrad v Bratislave a jeho majitelia. */
function mytn_vlast_urad( $s, $hlas ) {
	mytn_vlast_kusy_tab( 'urad', $s, $hlas, 'Areál Dopravného úradu v Bratislave môže mať viac hráčov, každý za plnú cenu. Sám nezarába. Majiteľ pracuje ako policajt a zarába kontrolami, vyšetrovaním a misiami.', array( 'Kúpené areály', 'Kontroly a vyšetrenia', 'Policajti zarobili' ), 'Zatiaľ si nikto úrad nekúpil.', 'Práca', fn( $r ) => (int) $r->dni, fn( $R ) => (int) array_sum( array_column( $R, 'dni' ) ) );
}

/** Futbalové štadióny hráčov. */
function mytn_vlast_stadiony( $s, $hlas ) {
	mytn_vlast_kusy_tab( 'stadion', $s, $hlas, 'Futbalové štadióny, ktoré si hráči kúpili. Ten istý štadión môže mať viac hráčov, každý za plnú cenu a s celým ziskom. Zisk chodí za každý domáci zápas. Zápasy a výsledky sú na stránke Futbal.', array( 'Kúpené štadióny', 'Vyplatené zápasy', 'Štadióny zarobili' ), 'Zatiaľ si nikto štadión nekúpil.', 'Zápasy', fn( $r ) => (int) $r->zapasy, fn( $R ) => (int) array_sum( array_column( $R, 'zapasy' ) ) );
}

/** Farmy hráčov aj s postupom v ich misiách. */
function mytn_vlast_farmy( $s, $hlas ) {
	$hot = fn( $r ) => count( array_filter( array_keys( MYTN_FARMY[ $r->st ]['m'] ?? array() ), fn( $i ) => (int) $r->hotove >> $i & 1 ) );
	mytn_vlast_kusy_tab( 'farma', $s, $hlas, 'Farmy, ktoré si hráči kúpili. Tú istú farmu môže mať viac hráčov, každý má svoju. Keď hráč splní všetky jej misie proti nákaze, farma je zachránená a začne zarábať. Pri prevode ide s farmou aj postup v misiách, po odobratí sa stratí.', array( 'Kúpené farmy', 'Zachránené farmy', 'Farmy zarobili' ), 'Zatiaľ si nikto farmu nekúpil.', 'Misie', fn( $r ) => $r->zach ? 'Zachránená' : $hot( $r ) . ' z ' . count( MYTN_FARMY[ $r->st ]['m'] ?? array() ), fn( $R ) => count( array_filter( $R, fn( $r ) => $r->zach ) ) );
}

/** Spoločná tabuľka baní a fariem. $S = nadpisy súhrnu (kúpené, stav, zarobili), $sn a $st = názov a hodnota stĺpca so stavom, $spolu = stav za všetky riadky. */
function mytn_vlast_kusy_tab( $typ, $s, $hlas, $uvod, $S, $nic, $sn, $st, $spolu ) {
	$q = mytn_vlast_kusy()[ $typ ];
	$R = mytn_vlast_riadky( $typ );
	if ( mytn_vlast_pod_formular( $R, $hlas ) ) {
		return;
	}
	mytn_rv_hlaska( $hlas );
	if ( $R ) {
		cache_users( array_map( 'intval', array_unique( array_column( $R, 'user_id' ) ) ) );
	}
	$V = '' === $s ? $R : array_filter( $R, fn( $r ) => str_contains( mytn_vlast_hladaj( mytn_meno( (int) $r->user_id ) . '|' . $r->n . '|' . $r->kde ), mytn_vlast_hladaj( $s ) ) );
	?>
	<p><?php echo esc_html( $uvod ); ?></p>
	<div class="st-k">
		<div><span><?php echo esc_html( $S[0] ); ?></span><b><?php echo count( $R ); ?></b></div>
		<div><span><?php echo esc_html( $S[1] ); ?></span><b><?php echo (int) $spolu( $R ); ?></b></div>
		<div><span>Hráči zaplatili</span><b><?php echo esc_html( mytn_rv_eur( (int) array_sum( array_column( $R, 'plat' ) ) ) ); ?></b></div>
		<?php if ( $S[2] ) : ?><div><span><?php echo esc_html( $S[2] ); ?></span><b><?php echo esc_html( mytn_rv_eur( (int) array_sum( array_column( $R, 'zar' ) ) ) ); ?></b></div><?php endif; ?>
	</div>
	<?php if ( count( $V ) > 300 ) : ?><p>Našlo sa <?php echo count( $V ); ?>, tabuľka ukazuje najnovších 300. Ostatné nájdeš podľa mena hráča alebo názvu.</p><?php $V = array_slice( $V, 0, 300 ); endif; ?>
	<form class="st-o" method="get" action="<?php echo esc_url( admin_url( 'admin.php' ) ); ?>"><input type="hidden" name="page" value="my-trains-vlastnictvo"><input type="hidden" name="<?php echo esc_attr( $q['karta'] ); ?>" value="1"><input type="search" name="s" value="<?php echo esc_attr( $s ); ?>" placeholder="Hráč, názov alebo stanica" aria-label="Hráč, názov alebo stanica"><button class="button">Hľadať</button><?php echo '' === $s ? '' : ' <a class="button" href="' . esc_url( mytn_vlast_pod_url( '', 0, '', $typ ) ) . '">Všetko</a>'; ?></form>
	<div class="st-w"><table class="widefat striped"><thead><tr><th><?php echo esc_html( $q['n'] ); ?></th><th>Hráč</th><th>Kúpené</th><th class="c">Zaplatil</th><th class="c"><?php echo esc_html( $sn ); ?></th><?php echo $S[2] ? '<th class="c">Zarobilo</th>' : ''; ?><th></th></tr></thead><tbody>
	<?php foreach ( $V as $r ) : ?>
		<tr><td><strong><?php echo esc_html( $r->n ); ?></strong><br><small><?php echo esc_html( $r->kde ); ?></small></td><td><?php echo mytn_vlast_hrac( (int) $r->user_id ); // phpcs:ignore WordPress.Security.EscapeOutput ?></td><td class="vl-l"><?php echo esc_html( mytn_vlast_datum( $r->cas ) ); ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( (int) $r->plat ) ); ?></td><td class="c"><?php echo esc_html( $st( $r ) ); ?></td><?php echo $S[2] ? '<td class="c">' . esc_html( mytn_rv_eur( (int) $r->zar ) ) . '</td>' : ''; ?><td class="c"><a class="button" href="<?php echo esc_url( mytn_vlast_pod_url( $r->st, (int) $r->user_id, 'prevod', $typ ) ); ?>">Previesť</a> <a class="button" href="<?php echo esc_url( mytn_vlast_pod_url( $r->st, (int) $r->user_id, 'odober', $typ ) ); ?>">Odobrať</a></td></tr>
	<?php endforeach; ?>
	<?php echo $V ? '' : '<tr><td colspan="7">' . esc_html( $R ? 'Nič také sa nenašlo.' : $nic ) . '</td></tr>'; ?>
	</tbody></table></div>
	<?php
	mytn_vlast_zaznam( 0, $typ );
}

/** Formulár zásahu a jeho potvrdenie. Vráti true, keď niečo ukázal. */
function mytn_vlast_formular( $r, &$hlas ) {
	global $wpdb;
	$in = mytn_vlast_vstup();
	if ( ! isset( MYTN_VLAST_CO[ $in['co'] ] ) ) {
		return false;
	}
	$x = array_column( mytn_poz_objekty( $r ), null, 'i' )[ $in['obj'] ] ?? null;
	if ( 'zbur' === $in['co'] && ! $x ) {
		return false;
	}
	$nadpis = array( 'prevod' => 'Previesť depo na iného hráča', 'odober' => 'Odobrať depo', 'zbur' => 'Zbúrať objekt', 'nazov' => 'Premenovať depo', 'skry' => 'Skryť depo v hre', 'ukaz' => 'Znova ukázať depo v hre' )[ $in['co'] ];
	$ob     = $x ? ( mytn_poz_druhy()[ $x['t'] ]['n'] ?? $x['t'] ) : '';
	$peniaz = in_array( $in['co'], array( 'prevod', 'odober', 'zbur' ), true );
	$p      = empty( $_POST['over'] ) ? null : mytn_vlast_plan( $r, $in ); // phpcs:ignore WordPress.Security.NonceVerification -- potvrdenie nič nemení
	if ( is_wp_error( $p ) ) {
		$hlas = array( 'error', $p->get_error_message() );
	}
	mytn_rv_hlaska( $hlas );
	$hlas = null;
	if ( $p && ! is_wp_error( $p ) ) {
		?>
		<div class="pe-b"><h2>Skontroluj a potvrď: <?php echo esc_html( $nadpis ); ?></h2>
			<dl><dt>Depo</dt><dd><?php echo esc_html( $r->nazov . ', ' . mytn_vlast_kde( $r ) ); ?></dd><dt>Majiteľ</dt><dd><?php echo esc_html( mytn_meno( (int) $r->user_id ) ); ?></dd>
				<?php if ( 'prevod' === $in['co'] ) : ?><dt>Nový majiteľ</dt><dd><?php echo esc_html( mytn_meno( $in['komu'] ) ); ?>, dostane ho zadarmo</dd><?php endif; ?>
				<?php if ( 'zbur' === $in['co'] ) : ?><dt>Objekt</dt><dd><?php echo esc_html( $ob ); ?></dd><?php endif; ?>
				<?php if ( 'nazov' === $in['co'] ) : ?><dt>Nový názov</dt><dd><?php echo esc_html( $in['nazov'] ); ?></dd><?php endif; ?>
				<?php if ( $peniaz ) : ?><dt>Majiteľovi sa vráti</dt><dd><b><?php echo esc_html( mytn_rv_eur( $p['eur'] ) ); ?></b></dd><?php endif; ?>
				<dt>Dôvod</dt><dd><?php echo esc_html( $in['text'] ); ?></dd><dt>Správa v hre</dt><dd><?php echo esc_html( $p['od'] ); ?><?php echo $p['komu'] ? '<br>' . esc_html( $p['komu'] ) : ''; ?></dd></dl>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>"><input type="hidden" name="action" value="mytn_vlast"><input type="hidden" name="depo" value="<?php echo (int) $r->id; ?>"><input type="hidden" name="rev" value="<?php echo (int) $r->rev; ?>"><input type="hidden" name="eur" value="<?php echo (int) $p['eur']; ?>">
				<?php foreach ( $in as $k => $v ) : ?><input type="hidden" name="<?php echo esc_attr( $k ); ?>" value="<?php echo esc_attr( $v ); ?>"><?php endforeach; ?>
				<?php wp_nonce_field( 'mytn_vlast_' . $r->id, '_wpnonce', false ); ?>
				<button class="button button-primary"><?php echo esc_html( $nadpis ); ?></button> <a class="button" href="<?php echo esc_url( mytn_vlast_url( $r->id ) ); ?>">Zrušiť</a>
			</form>
		</div>
		<?php
		return true;
	}
	?>
	<div class="pe-b"><h2><?php echo esc_html( $nadpis . ( $ob ? ': ' . $ob : '' ) ); ?></h2>
		<form method="post" action="<?php echo esc_url( mytn_vlast_url( $r->id, $in['co'], $in['obj'] ) ); ?>"><input type="hidden" name="over" value="1">
			<?php
			if ( 'prevod' === $in['co'] ) :
				$H = array();
				foreach ( (array) $wpdb->get_col( $wpdb->prepare( "SELECT p.user_id FROM {$wpdb->prefix}mytn_profil p JOIN {$wpdb->users} u ON u.ID = p.user_id WHERE p.user_id <> %d", $r->user_id ) ) as $u ) { // phpcs:ignore WordPress.DB
					$H[ (int) $u ] = mytn_meno( (int) $u );
				}
				uasort( $H, 'strnatcasecmp' );
				?>
				<label>Nový majiteľ<select name="komu" required><option value="">Vyber hráča</option><?php foreach ( $H as $u => $m ) : ?><option value="<?php echo (int) $u; ?>"<?php echo $u === $in['komu'] ? ' selected' : ''; ?>><?php echo esc_html( $m ); ?></option><?php endforeach; ?></select></label>
				<p>Vozidlá vystavené na koľajach ostanú pôvodnému majiteľovi v garáži.</p>
			<?php elseif ( 'nazov' === $in['co'] ) : ?>
				<label>Nový názov<input type="text" name="nazov" maxlength="28" required value="<?php echo esc_attr( $in['nazov'] ? $in['nazov'] : $r->nazov ); ?>"></label>
			<?php endif; ?>
			<?php if ( $peniaz ) : ?>
				<label>Majiteľovi vrátiť<select name="vrat"><?php foreach ( array( 'vykup' => 'Ako pri predaji', 'vsetko' => 'Všetko, čo zaplatil', 'nic' => 'Nič' ) as $k => $n ) : ?><option value="<?php echo esc_attr( $k ); ?>"<?php echo $k === $in['vrat'] ? ' selected' : ''; ?>><?php echo esc_html( $n . ', ' . mytn_rv_eur( mytn_vlast_vrat( $r, $k, $x ? $in['obj'] : 0 ) ) ); ?></option><?php endforeach; ?></select></label>
			<?php endif; ?>
			<label>Dôvod, hráč ho uvidí<input type="text" name="text" maxlength="200" required value="<?php echo esc_attr( $in['text'] ); ?>"></label>
			<button class="button button-primary">Pokračovať</button> <a class="button" href="<?php echo esc_url( mytn_vlast_url( $r->id ) ); ?>">Zrušiť</a>
		</form>
	</div>
	<?php
	return true;
}

/** Jedno depo: čísla, plán, objekty a tlačidlá zásahov. */
function mytn_vlast_detail( $r, $hlas ) {
	$m = mytn_poz_miesta()[ $r->poz ] ?? null;
	echo '<h2 class="vl-n">' . esc_html( $r->nazov . ', ' . mytn_vlast_kde( $r ) ) . ( $r->skry ? ' <span class="st-f pozor">Skryté v hre</span>' : '' ) . '</h2>';
	if ( mytn_vlast_formular( $r, $hlas ) ) {
		return;
	}
	mytn_rv_hlaska( $hlas );
	$z = mytn_vlast_zarobky()[ (int) $r->id ] ?? array( 'spolu' => 0, 'd30' => 0 );
	$b = fn( $co, $n, $t = '' ) => '<a class="button' . $t . '" href="' . esc_url( mytn_vlast_url( $r->id, $co ) ) . '">' . $n . '</a>';
	echo '<div class="vl-h">' . $b( 'prevod', 'Previesť na iného hráča', ' button-primary' ) . $b( 'nazov', 'Premenovať' ) . ( $r->skry ? $b( 'ukaz', 'Znova ukázať v hre' ) : $b( 'skry', 'Skryť v hre' ) ) . $b( 'odober', 'Odobrať depo' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo ( $m ? '<a class="button" target="_blank" rel="noopener" href="' . esc_url( sprintf( 'https://www.openstreetmap.org/?mlat=%1$.6F&mlon=%2$.6F#map=18/%1$.6F/%2$.6F', $m['la'] / 1e7, $m['lo'] / 1e7 ) ) . '">Miesto na mape</a>' : '' ) . '</div>';
	?>
	<div class="st-k">
		<div><span>Majiteľ</span><b><?php echo mytn_vlast_hrac( (int) $r->user_id ); // phpcs:ignore WordPress.Security.EscapeOutput ?></b><small>kúpené <?php echo esc_html( mytn_vlast_datum( $r->cas ) ); ?></small></div>
		<div><span>Zaplatené</span><b><?php echo esc_html( mytn_rv_eur( mytn_vlast_plat( $r ) ) ); ?></b><small>pozemok <?php echo esc_html( mytn_rv_eur( (int) $r->plat ) ); ?></small></div>
		<div><span>Zarobilo</span><b><?php echo esc_html( mytn_rv_eur( $z['spolu'] ) ); ?></b><small>príjem z pozemkov je zrušený</small></div>
		<div><span>Pri predaji by dostal</span><b><?php echo esc_html( mytn_rv_eur( mytn_poz_vykup( $r ) ) ); ?></b><small><?php echo (int) mytn_poz_nast()['vykup']; ?> % zo zaplatenej ceny</small></div>
	</div>
	<div class="st-2"><div class="st-b"><h2>Plán zhora</h2><?php mytn_vlast_plan_svg( $r ); ?></div>
	<div class="st-b"><h2>Objekty</h2><div class="st-w"><table class="widefat striped"><thead><tr><th class="c">Č.</th><th>Objekt</th><th>Postavené</th><th class="c">Cena</th><th></th></tr></thead><tbody>
	<?php foreach ( mytn_poz_objekty( $r ) as $i => $o ) : ?>
		<tr><td class="c"><?php echo (int) $i + 1; ?></td><td><?php echo esc_html( mytn_poz_druhy()[ $o['t'] ]['n'] ?? $o['t'] ); ?><?php echo empty( $o['v'] ) ? '' : '<br><small>Vystavené: ' . esc_html( implode( ', ', $o['v'] ) ) . '</small>'; ?></td><td><?php echo esc_html( mytn_vlast_datum( $o['k'] ?? 0 ) ); ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( (int) $o['c'] ) ); ?></td><td class="c"><a class="button button-small" href="<?php echo esc_url( mytn_vlast_url( $r->id, 'zbur', $o['i'] ) ); ?>">Zbúrať</a></td></tr>
	<?php endforeach; ?>
	<?php echo mytn_poz_objekty( $r ) ? '' : '<tr><td colspan="5">Na pozemku zatiaľ nič nestojí.</td></tr>'; ?>
	</tbody></table></div></div></div>
	<?php
	mytn_vlast_zaznam( (int) $r->id );
}

function mytn_admin_vlastnictvo() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$k    = 'mytn_rv_hlas_' . get_current_user_id();
	$hlas = get_transient( $k );
	delete_transient( $k );
	$id = (int) ( $_GET['depo'] ?? 0 ); // phpcs:ignore WordPress.Security.NonceVerification -- len čítanie
	$s  = trim( sanitize_text_field( wp_unslash( $_GET['s'] ?? '' ) ) ); // phpcs:ignore WordPress.Security.NonceVerification
	$r  = $id ? mytn_vlast_depo( $id ) : null;
	mytn_vlast_styl();
	echo '<div class="wrap st pe vl" style="max-width:1180px"><h1>Vlastníctvo</h1>';
	if ( mytn_vlast_spat_stranka( $hlas ) ) {
		echo '</div>';
		return;
	}
	if ( $r ) {
		echo '<p><a href="' . esc_url( mytn_vlast_url() ) . '">Všetky depá hráčov</a></p>';
		mytn_vlast_detail( $r, $hlas );
		echo '</div>';
		return;
	}
	$K = array( 'podiely' => array( 'Podiely v staniciach', 'mytn_pod_prehlad', 'mytn_vlast_podiely', 'podiel' ) );
	$K['cbanka'] = array( MYTN_CB_MIESTO['n'], 'mytn_cb_prehlad', 'mytn_vlast_cbanka', 'cbanka' );
	foreach ( mytn_vlast_kusy() as $typ => $q ) {
		$K[ $q['karta'] ] = array( $q['zal'], $q['pr'], 'mytn_vlast_' . $q['karta'], $typ );
	}
	$K = array_filter( $K, fn( $q ) => function_exists( $q[1] ) );
	if ( $K ) {
		$je = current( array_filter( array_keys( $K ), fn( $q ) => ! empty( $_GET[ $q ] ) ) ); // phpcs:ignore WordPress.Security.NonceVerification
		echo '<nav class="nav-tab-wrapper" style="margin:0 0 16px"><a class="nav-tab' . ( $je || mytn_vlast_kto_je() ? '' : ' nav-tab-active' ) . '" href="' . esc_url( mytn_vlast_url() ) . '">Depá a stavby</a>';
		mytn_vlast_kto_zalozky();
		foreach ( $K as $q => $z ) {
			echo '<a class="nav-tab' . ( $q === $je ? ' nav-tab-active' : '' ) . '" href="' . esc_url( mytn_vlast_pod_url( '', 0, '', $z[3] ) ) . '">' . esc_html( $z[0] ) . '</a>';
		}
		echo '</nav>';
		if ( ! $je && mytn_vlast_kto_je() ) {
			mytn_rv_hlaska( $hlas );
			'kto' === mytn_vlast_kto_je() ? mytn_vlast_kto( $s ) : mytn_vlast_historia( $s );
			echo '</div>';
			return;
		}
		if ( $je ) {
			$K[ $je ][2]( $s, $hlas );
			echo '</div>';
			return;
		}
	}
	mytn_rv_hlaska( $id ? array( 'error', 'Toto depo už neexistuje.' ) : $hlas );
	$R = (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_poz_tab() . ' ORDER BY cas DESC, id DESC' ); // phpcs:ignore WordPress.DB
	$Z = mytn_vlast_zarobky();
	if ( $R ) {
		cache_users( array_map( 'intval', array_column( $R, 'user_id' ) ) );
	}
	$V = '' === $s ? $R : array_filter( $R, fn( $r ) => str_contains( mytn_vlast_hladaj( mytn_meno( (int) $r->user_id ) . '|' . $r->nazov . '|' . mytn_vlast_kde( $r ) . '|' . mytn_vlast_objekty( $r ) ), mytn_vlast_hladaj( $s ) ) );
	?>
	<p>Pozemky, depá a objekty, ktoré si hráči kúpili v časti Moje impérium. Ceny a pravidlá sa menia na stránke <a href="<?php echo esc_url( admin_url( 'admin.php?page=my-trains-pozemky' ) ); ?>">Stavby hráčov</a>.</p>
	<div class="st-k">
		<div><span>Kúpené pozemky</span><b><?php echo count( $R ); ?></b><small>z <?php echo count( array_filter( mytn_poz_miesta(), fn( $m ) => empty( $m['star'] ) ) ); ?> v ponuke</small></div>
		<div><span>Postavené objekty</span><b><?php echo (int) array_sum( array_map( fn( $r ) => count( mytn_poz_objekty( $r ) ), $R ) ); ?></b></div>
		<div><span>Hráči zaplatili</span><b><?php echo esc_html( mytn_rv_eur( array_sum( array_map( 'mytn_vlast_plat', $R ) ) ) ); ?></b></div>
		<div><span>Depá zarobili</span><b><?php echo esc_html( mytn_rv_eur( array_sum( array_column( $Z, 'spolu' ) ) ) ); ?></b><small>za 30 dní <?php echo esc_html( mytn_rv_eur( array_sum( array_column( $Z, 'd30' ) ) ) ); ?></small></div>
	</div>
	<form class="st-o" method="get" action="<?php echo esc_url( admin_url( 'admin.php' ) ); ?>"><input type="hidden" name="page" value="my-trains-vlastnictvo"><input type="search" name="s" value="<?php echo esc_attr( $s ); ?>" placeholder="Hráč, miesto alebo objekt" aria-label="Hráč, miesto alebo objekt"><button class="button">Hľadať</button><?php echo '' === $s ? '' : ' <a class="button" href="' . esc_url( mytn_vlast_url() ) . '">Všetko</a>'; ?></form>
	<div class="st-w"><table class="widefat striped"><thead><tr><th>Hráč</th><th>Kde</th><th>Čo postavil</th><th>Kúpené</th><th class="c">Zaplatil</th><th class="c">Zarobilo</th><th></th></tr></thead><tbody>
	<?php foreach ( $V as $r ) : ?>
		<tr><td><strong><?php echo mytn_vlast_hrac( (int) $r->user_id ); // phpcs:ignore WordPress.Security.EscapeOutput ?></strong></td><td><?php echo esc_html( mytn_vlast_kde( $r ) ); ?><br><small><?php echo esc_html( $r->nazov ); ?></small><?php echo $r->skry ? '<br><span class="st-f pozor">Skryté v hre</span>' : ''; ?></td><td><?php echo esc_html( mytn_vlast_objekty( $r ) ); ?></td><td class="vl-l"><?php echo esc_html( mytn_vlast_datum( $r->cas ) ); ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( mytn_vlast_plat( $r ) ) ); ?></td><td class="c"><?php echo esc_html( mytn_rv_eur( $Z[ (int) $r->id ]['spolu'] ?? 0 ) ); ?></td><td class="c"><a class="button" href="<?php echo esc_url( mytn_vlast_url( $r->id ) ); ?>">Spravovať</a></td></tr>
	<?php endforeach; ?>
	<?php echo $V ? '' : '<tr><td colspan="7">' . ( $R ? 'Nič také sa nenašlo.' : 'Zatiaľ si nikto nič nekúpil.' ) . '</td></tr>'; ?>
	</tbody></table></div>
	<?php
	mytn_vlast_zaznam();
	echo '</div>';
}
