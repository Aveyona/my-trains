<?php
/** My Trains: na stránke Vlastníctvo záložky Kto čo vlastní, História nákupov, Centrálna banka, Vozidlá a vrátenie odobratého majetku späť. Údaje a zásahy sú v includes/vlastnictvo-spat.php, história v includes/nakupy.php. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Názov druhu majetku. */
function mytn_vlast_druh( $typ ) {
	return array( 'depo' => 'Depo', 'podiel' => 'Podiel v stanici', 'stanica' => 'Podiel v stanici', 'cbanka' => 'Centrálna banka' )[ $typ ] ?? ( mytn_vlast_kusy()[ $typ ]['n'] ?? $typ );
}

/** Otvorená záložka z tohto súboru: kto, historia alebo ''. */
function mytn_vlast_kto_je() {
	return ! empty( $_GET['kto'] ) ? 'kto' : ( ! empty( $_GET['historia'] ) && function_exists( 'mytn_nakupy' ) ? 'historia' : '' ); // phpcs:ignore WordPress.Security.NonceVerification -- len čítanie
}

function mytn_vlast_kto_url( $co = 'kto', $q = array() ) {
	return add_query_arg( array( 'page' => 'my-trains-vlastnictvo', $co => 1 ) + $q, admin_url( 'admin.php' ) );
}

function mytn_vlast_kto_zalozky() {
	foreach ( array( 'kto' => 'Kto čo vlastní' ) + ( function_exists( 'mytn_nakupy' ) ? array( 'historia' => 'História nákupov' ) : array() ) as $k => $n ) {
		echo '<a class="nav-tab' . ( mytn_vlast_kto_je() === $k ? ' nav-tab-active' : '' ) . '" href="' . esc_url( mytn_vlast_kto_url( $k ) ) . '">' . esc_html( $n ) . '</a>';
	}
}

/** Tlačidlá zásahov pri jednej veci. */
function mytn_vlast_tlacidla( $typ, $st, $uid ) {
	$b = fn( $u, $n ) => '<a class="button" href="' . esc_url( $u ) . '">' . $n . '</a> ';
	return 'depo' === $typ ? $b( mytn_vlast_url( (int) $st ), 'Spravovať' ) . $b( mytn_vlast_url( (int) $st, 'odober' ), 'Odobrať' ) : $b( mytn_vlast_pod_url( $st, $uid, 'prevod', $typ ), 'Previesť' ) . $b( mytn_vlast_pod_url( $st, $uid, 'odober', $typ ), 'Odobrať' );
}

/** Kto čo vlastní: zoznam hráčov, pri vybranom všetok jeho majetok. */
function mytn_vlast_kto( $s ) {
	$M   = mytn_vlast_vsetko();
	$uid = (int) ( $_GET['hrac'] ?? 0 ); // phpcs:ignore WordPress.Security.NonceVerification -- len čítanie
	if ( $uid ) {
		$R = $M[ $uid ] ?? array();
		echo '<p><a href="' . esc_url( mytn_vlast_kto_url() ) . '">Všetci hráči</a></p><h2 class="vl-n">' . mytn_vlast_hrac( $uid ) . '</h2>'; // phpcs:ignore WordPress.Security.EscapeOutput
		echo '<div class="st-k"><div><span>Veci vo vlastníctve</span><b>' . count( $R ) . '</b></div><div><span>Zaplatené spolu</span><b>' . esc_html( mytn_rv_eur( (int) array_sum( array_column( $R, 'plat' ) ) ) ) . '</b></div></div>';
		echo function_exists( 'mytn_nakupy' ) ? '<div class="vl-h"><a class="button" href="' . esc_url( mytn_vlast_kto_url( 'historia', array( 'hrac' => $uid ) ) ) . '">História nákupov tohto hráča</a></div>' : '';
		echo '<div class="st-w"><table class="widefat striped"><thead><tr><th>Druh</th><th>Čo</th><th>Kúpené</th><th class="c">Zaplatil</th><th></th></tr></thead><tbody>';
		foreach ( $R as $r ) {
			echo '<tr><td>' . esc_html( mytn_vlast_druh( $r['typ'] ) ) . '</td><td><strong>' . esc_html( $r['n'] . ( $r['ks'] ? ', ' . $r['ks'] . ' %' : '' ) ) . '</strong>' . ( '' !== $r['kde'] ? '<br><small>' . esc_html( $r['kde'] ) . '</small>' : '' ) . '</td><td class="vl-l">' . esc_html( mytn_vlast_datum( $r['cas'] ) ) . '</td><td class="c">' . esc_html( mytn_rv_eur( $r['plat'] ) ) . '</td><td class="c">' . mytn_vlast_tlacidla( $r['typ'], $r['st'], $uid ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput
		}
		echo $R ? '' : '<tr><td colspan="5">Tento hráč nič nevlastní.</td></tr>';
		echo '</tbody></table></div>';
		return;
	}
	if ( $M ) {
		cache_users( array_keys( $M ) );
	}
	uasort( $M, fn( $a, $b ) => array_sum( array_column( $b, 'plat' ) ) <=> array_sum( array_column( $a, 'plat' ) ) );
	$h = mytn_vlast_hladaj( $s );
	$V = '' === $s ? $M : array_filter( $M, fn( $R, $u ) => str_contains( mytn_vlast_hladaj( mytn_meno( $u ) . '|' . implode( '|', array_map( fn( $r ) => mytn_vlast_druh( $r['typ'] ) . ' ' . $r['n'] . ' ' . $r['kde'], $R ) ) ), $h ), ARRAY_FILTER_USE_BOTH );
	?>
	<p>Hráči, ktorí niečo vlastnia, od najväčšieho zaplateného majetku. Po kliknutí na Ukázať uvidíš všetky veci hráča a môžeš ich previesť alebo odobrať.</p>
	<form class="st-o" method="get" action="<?php echo esc_url( admin_url( 'admin.php' ) ); ?>"><input type="hidden" name="page" value="my-trains-vlastnictvo"><input type="hidden" name="kto" value="1"><input type="search" name="s" value="<?php echo esc_attr( $s ); ?>" placeholder="Hráč alebo majetok" aria-label="Hráč alebo majetok"><button class="button">Hľadať</button><?php echo '' === $s ? '' : ' <a class="button" href="' . esc_url( mytn_vlast_kto_url() ) . '">Všetko</a>'; ?></form>
	<div class="st-w"><table class="widefat striped"><thead><tr><th>Hráč</th><th>Čo vlastní</th><th class="c">Zaplatil</th><th></th></tr></thead><tbody>
	<?php
	foreach ( $V as $u => $R ) {
		$P = array();
		foreach ( array_count_values( array_column( $R, 'typ' ) ) as $t => $n ) {
			$P[] = mytn_vlast_druh( $t ) . ( $n > 1 ? ' ' . $n . '×' : '' );
		}
		echo '<tr><td><strong>' . mytn_vlast_hrac( $u ) . '</strong></td><td>' . esc_html( implode( ', ', $P ) ) . '</td><td class="c">' . esc_html( mytn_rv_eur( (int) array_sum( array_column( $R, 'plat' ) ) ) ) . '</td><td class="c"><a class="button" href="' . esc_url( mytn_vlast_kto_url( 'kto', array( 'hrac' => $u ) ) ) . '">Ukázať</a></td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput
	}
	echo $V ? '' : '<tr><td colspan="4">' . ( $M ? 'Nič také sa nenašlo.' : 'Zatiaľ nikto nič nevlastní.' ) . '</td></tr>';
	echo '</tbody></table></div>';
}

/** História nákupov zo spoločnej tabuľky mytn_nakupy. */
function mytn_vlast_historia( $s ) {
	// phpcs:disable WordPress.Security.NonceVerification -- len čítanie
	$D   = array( 'depo', 'stanica', 'cbanka', 'sypka', 'bana', 'priemysel', 'farma', 'kupele', 'letisko', 'kupalisko', 'rdepo', 'urad', 'psych', 'stadion', 'vozidlo' );
	$C   = array( 'kup' => 'Kúpené', 'predaj' => 'Predané hre', 'obchod' => 'Obchod medzi hráčmi', 'prevod' => 'Previedol správca', 'odober' => 'Odobral správca', 'vratit' => 'Vrátil správca' );
	$uid = max( 0, (int) ( $_GET['hrac'] ?? 0 ) );
	$dr  = in_array( $_GET['druh'] ?? '', $D, true ) ? $_GET['druh'] : ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- hodnota zo zoznamu
	$co  = is_string( $_GET['cin'] ?? null ) && isset( $C[ $_GET['cin'] ] ) ? $_GET['cin'] : ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	$str = max( 1, (int) ( $_GET['str'] ?? 1 ) );
	// phpcs:enable
	$na = 50;
	$N  = mytn_nakupy( array( 'hrac' => $uid, 'druh' => $dr, 'co' => $co, 'q' => $s, 'str' => $str, 'na' => $na, 'spravca' => true ) );
	$S  = max( 1, (int) ceil( $N['n'] / $na ) );
	$u  = fn( $p ) => esc_url( mytn_vlast_kto_url( 'historia', array_filter( array( 'hrac' => $uid, 'druh' => $dr, 'cin' => $co, 's' => rawurlencode( $s ), 'str' => $p ) ) ) );
	$w  = fn( $m, $prazdne, $O, $je ) => '<select name="' . $m . '" aria-label="' . esc_attr( $prazdne ) . '"><option value="">' . esc_html( $prazdne ) . '</option>' . implode( '', array_map( fn( $k, $n ) => '<option value="' . esc_attr( $k ) . '"' . selected( $k, $je, false ) . '>' . esc_html( $n ) . '</option>', array_keys( $O ), $O ) ) . '</select>';
	echo '<p>Kto, čo, kedy a za koľko kúpil, aj predaje, obchody medzi hráčmi a zásahy správcu.' . ( $uid ? ' Teraz vidíš len hráča ' . mytn_vlast_hrac( $uid ) . '.' : '' ) . '</p>'; // phpcs:ignore WordPress.Security.EscapeOutput
	echo '<form class="st-o" method="get" action="' . esc_url( admin_url( 'admin.php' ) ) . '"><input type="hidden" name="page" value="my-trains-vlastnictvo"><input type="hidden" name="historia" value="1">' . ( $uid ? '<input type="hidden" name="hrac" value="' . (int) $uid . '">' : '' ) . '<input type="search" name="s" value="' . esc_attr( $s ) . '" placeholder="Hráč alebo majetok" aria-label="Hráč alebo majetok">' . $w( 'druh', 'Každý majetok', array_combine( $D, array_map( 'mytn_vlast_druh', $D ) ), $dr ) . $w( 'cin', 'Všetky záznamy', $C, $co ) . '<button class="button">Hľadať</button>' . ( $uid || $dr || $co || '' !== $s ? ' <a class="button" href="' . esc_url( mytn_vlast_kto_url( 'historia' ) ) . '">Všetko</a>' : '' ) . '</form>'; // phpcs:ignore WordPress.Security.EscapeOutput
	echo '<div class="st-w"><table class="widefat striped"><thead><tr><th>Kedy</th><th>Hráč</th><th>Čo sa stalo</th><th>Majetok</th><th class="c">Suma</th></tr></thead><tbody>';
	foreach ( $N['r'] as $r ) {
		$r  = (object) $r;
		$ks = (int) $r->ks;
		$ks = in_array( $r->druh, array( 'stanica', 'cbanka' ), true ) ? ( $ks ? ', ' . $ks . ' %' : '' ) : ( $ks > 1 ? ', ' . $ks . ' ks' : '' );
		echo '<tr><td class="vl-l">' . esc_html( (int) $r->cas > 0 ? mytn_vlast_datum( $r->cas ) : 'nevie sa' ) . '</td><td>' . mytn_vlast_hrac( (int) $r->uid ) . '</td><td>' . esc_html( $C[ $r->co ] ?? $r->co ) . ( (int) $r->od ? '<br><small>od hráča ' . mytn_vlast_hrac( (int) $r->od ) . '</small>' : '' ) . '</td><td><strong>' . esc_html( $r->nazov . $ks ) . '</strong><br><small>' . esc_html( mytn_vlast_druh( $r->druh ) ) . '</small></td><td class="c">' . esc_html( mytn_rv_eur( (int) $r->eur ) ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput
	}
	echo $N['r'] ? '' : '<tr><td colspan="5">Nič také sa nenašlo.</td></tr>';
	echo '</tbody></table></div><p>Záznamov spolu ' . (int) $N['n'] . ', strana ' . (int) min( $str, $S ) . ' z ' . (int) $S . '. ' . ( $str > 1 ? '<a class="button" href="' . $u( $str - 1 ) . '">Novšie</a> ' : '' ) . ( $str < $S ? '<a class="button" href="' . $u( $str + 1 ) . '">Staršie</a>' : '' ) . '</p>'; // phpcs:ignore WordPress.Security.EscapeOutput
}

/** Podiely v centrálnej banke. */
function mytn_vlast_cbanka( $s, $hlas ) {
	$R = mytn_vlast_cb_prehlad();
	if ( mytn_vlast_pod_formular( $R, $hlas ) ) {
		return;
	}
	mytn_rv_hlaska( $hlas );
	?>
	<p>Centrálna banka sa predáva po <?php echo (int) intdiv( 100, MYTN_CB_DIELY ); ?> %. Majiteľ dostáva výplatu každý deň sám. Označené transakcie a nastavenia sú na stránke <a href="<?php echo esc_url( admin_url( 'admin.php?page=my-trains-centrala' ) ); ?>">Centrálna banka</a>.</p>
	<div class="st-k">
		<div><span>Predané</span><b><?php echo (int) array_sum( array_column( $R, 'ks' ) ); ?> %</b></div>
		<div><span>Hráči zaplatili</span><b><?php echo esc_html( mytn_rv_eur( (int) array_sum( array_column( $R, 'plat' ) ) ) ); ?></b></div>
		<div><span>Banka vyplatila</span><b><?php echo esc_html( mytn_rv_eur( (int) array_sum( array_column( $R, 'zar' ) ) ) ); ?></b></div>
	</div>
	<div class="st-w"><table class="widefat striped"><thead><tr><th>Hráč</th><th class="c">Podiel</th><th>Kúpené</th><th class="c">Zaplatil</th><th class="c">Zarobilo</th><th></th></tr></thead><tbody>
	<?php
	foreach ( $R as $r ) {
		echo '<tr><td>' . mytn_vlast_hrac( (int) $r->user_id ) . '</td><td class="c">' . (int) $r->ks . ' %</td><td class="vl-l">' . esc_html( mytn_vlast_datum( $r->cas ) ) . '</td><td class="c">' . esc_html( mytn_rv_eur( (int) $r->plat ) ) . '</td><td class="c">' . esc_html( mytn_rv_eur( (int) $r->zar ) ) . '</td><td class="c">' . mytn_vlast_tlacidla( 'cbanka', 'cbanka', (int) $r->user_id ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput
	}
	echo $R ? '' : '<tr><td colspan="6">Banku zatiaľ nikto nevlastní.</td></tr>';
	echo '</tbody></table></div>';
	mytn_vlast_zaznam( 0, 'cbanka' );
}

/** Rušne a vozne hráčov. */
function mytn_vlast_vozidla( $s, $hlas ) {
	mytn_vlast_kusy_tab( 'vozidlo', $s, $hlas, 'Rušne a vozne, ktoré majú hráči v depe, od najnovších. Cvičný rušeň z výcviku a odmeny za misie sú zadarmo, preto sa za ne nevracajú žiadne peniaze. Odobraté vozidlo zmizne aj zo súprav hráča. Nápisy a kresby sú na stránke Vozidlá hráčov.', array( 'Vozidlá', 'Rušne', '' ), 'Zatiaľ nikto nemá vlastné vozidlo.', 'Druh', fn( $r ) => $r->rusen ? 'Rušeň' : 'Vozeň', fn( $R ) => count( array_filter( $R, fn( $r ) => $r->rusen ) ) );
}

// ---------------------------------------------------------------- vrátenie späť

/** Posledný stĺpec záznamu zásahov: tlačidlo alebo poznámka, že je už vrátené. $spat = čísla vrátených. */
function mytn_vlast_spat_tlac( $z, $spat ) {
	return in_array( (int) $z->id, $spat, true ) ? 'Vrátené späť' : ( mytn_vlast_pred( $z ) ? '<a class="button button-small" href="' . esc_url( admin_url( 'admin.php?page=my-trains-vlastnictvo&spat=' . (int) $z->id ) ) . '">Vrátiť späť</a>' : '' );
}

add_action( 'admin_post_mytn_vlast_spat', function () {
	$id = (int) ( $_POST['id'] ?? 0 );
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_vlast_spat_' . $id );
	$z = mytn_vlast_log( $id );
	$t = mb_substr( trim( sanitize_text_field( wp_unslash( $_POST['text'] ?? '' ) ) ), 0, 200 );
	mytn_vlast_hlas( mytn_po_jednom( $z ? (int) $z->od : 0, fn() => mytn_vlast_spat( $id, 'ano' === ( $_POST['stiahni'] ?? '' ), $t, get_current_user_id() ) ) );
	wp_safe_redirect( ! $z || 'depo' === $z->typ ? mytn_vlast_url() : mytn_vlast_pod_url( '', 0, '', $z->typ ) );
	exit;
} );

/** Potvrdenie vrátenia. Vráti true, keď niečo ukázalo. */
function mytn_vlast_spat_stranka( &$hlas ) {
	$z = mytn_vlast_log( (int) ( $_GET['spat'] ?? 0 ) ); // phpcs:ignore WordPress.Security.NonceVerification -- len čítanie
	if ( ! $z ) {
		return false;
	}
	$sp = 'depo' === $z->typ ? mytn_vlast_url() : mytn_vlast_pod_url( '', 0, '', $z->typ );
	mytn_rv_hlaska( $hlas );
	if ( ! mytn_vlast_pred( $z ) || mytn_vlast_vratene( array( $z->id ) ) ) {
		mytn_rv_hlaska( array( 'error', 'Tento zásah sa späť vrátiť nedá alebo už vrátený je.' ) );
		echo '<p><a class="button" href="' . esc_url( $sp ) . '">Naspäť</a></p>';
		return true;
	}
	$e = (int) $z->eur;
	?>
	<div class="pe-b"><h2>Skontroluj a potvrď: Vrátiť odobratý majetok</h2>
		<dl><dt>Majetok</dt><dd><?php echo esc_html( trim( ( 'depo' === $z->typ ? 'Depo' : $z->popis ) . ', ' . $z->kde, ', ' ) ); ?></dd><dt>Hráč</dt><dd><?php echo esc_html( mytn_meno( (int) $z->od ) ); ?></dd><dt>Odobraté</dt><dd><?php echo esc_html( mytn_vlast_datum( $z->cas / 1000 ) . ', ' . $z->dovod ); ?></dd><dt>Hráč vtedy dostal</dt><dd><b><?php echo esc_html( mytn_rv_eur( $e ) ); ?></b></dd></dl>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>"><input type="hidden" name="action" value="mytn_vlast_spat"><input type="hidden" name="id" value="<?php echo (int) $z->id; ?>">
			<?php wp_nonce_field( 'mytn_vlast_spat_' . (int) $z->id, '_wpnonce', false ); ?>
			<?php if ( $e ) : ?><label>Vrátené peniaze<select name="stiahni"><option value="ano">Stiahnuť hráčovi z účtu</option><option value="nie">Nechať hráčovi</option></select></label><?php endif; ?>
			<label>Dôvod, hráč ho uvidí<input type="text" name="text" maxlength="200" required></label>
			<button class="button button-primary">Vrátiť majetok hráčovi</button> <a class="button" href="<?php echo esc_url( $sp ); ?>">Zrušiť</a>
		</form>
	</div>
	<?php
	return true;
}
