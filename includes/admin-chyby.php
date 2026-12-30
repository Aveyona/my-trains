<?php
/** My Trains: stránka Chyby hry. Čo sa hráčom pokazilo, v ktorej verzii a na akom zariadení, a ako plynulo im hra beží. Hlásenia zapisuje includes/chyby.php. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_CH_KVAL = array( 'auto' => 'Automaticky', 'low' => 'Mobil', 'mid' => 'Tablet a slabší PC', 'high' => 'Vlastná', 'full' => 'PC', 'ultra' => 'PC Ultra' );
const MYTN_CH_HRAC = array( 'hráč', 'hráči', 'hráčov' );

add_action( 'admin_menu', function () {
	global $wpdb;
	$n = current_user_can( 'manage_options' ) ? (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$wpdb->prefix}mytn_chyby WHERE vyb = '' AND ver = %s", MYTN_VERSION ) ) : 0; // phpcs:ignore WordPress.DB
	add_submenu_page( 'my-trains', 'My Trains: Chyby hry', 'Chyby hry' . ( $n ? ' <span class="awaiting-mod">' . $n . '</span>' : '' ), 'manage_options', 'my-trains-chyby', 'mytn_admin_chyby' );
} );

function mytn_ch_url( $q = '' ) {
	return admin_url( 'admin.php?page=my-trains-chyby' . $q );
}

add_action( 'admin_post_mytn_chyby', function () {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$id = (int) ( $_POST['id'] ?? 0 );
	check_admin_referer( 'mytn_chyby_' . $id );
	$v = empty( $_POST['otvor'] ) ? MYTN_VERSION : '';
	$t = $wpdb->prefix . 'mytn_chyby';
	if ( $id ) {
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET vyb = %s WHERE id = %d", $v, $id ) ); // phpcs:ignore WordPress.DB
	} else { // všetky otvorené, ktoré správca videl
		$wpdb->query( $wpdb->prepare( "UPDATE $t SET vyb = %s WHERE vyb = '' AND posl <= %d", MYTN_VERSION, (int) ( $_POST['do'] ?? 0 ) ) ); // phpcs:ignore WordPress.DB
	}
	wp_safe_redirect( mytn_ch_url( $id && ! $v ? '&chyba=' . $id : '' ) );
	exit;
} );

function mytn_ch_hrac( $uid ) {
	return $uid ? '<a href="' . esc_url( admin_url( 'admin.php?page=my-trains-rusnovodici&hrac=' . (int) $uid ) ) . '">' . esc_html( mytn_meno( $uid ) ) . '</a>' : 'Neprihlásený';
}

function mytn_ch_tlacidlo( $id, $text, $x = '', $trieda = '' ) {
	return '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_chyby"><input type="hidden" name="id" value="' . (int) $id . '">' . $x . wp_nonce_field( 'mytn_chyby_' . (int) $id, '_wpnonce', true, false ) . '<button class="button ' . esc_attr( $trieda ) . '">' . esc_html( $text ) . '</button></form>';
}

/** Koľko snímok za sekundu, slovom a farbou. */
function mytn_ch_fps( $f ) {
	return '<span class="st-f' . ( $f < 25 ? ' zle' : ( $f < 45 ? ' pozor' : '' ) ) . '">' . (int) round( $f ) . ' FPS, ' . ( $f < 25 ? 'seká' : ( $f < 45 ? 'slabšie' : 'plynulé' ) ) . '</span>';
}

function mytn_ch_verzia( $r ) {
	return $r->od === $r->ver ? $r->od : $r->od . ' až ' . $r->ver;
}

function mytn_admin_chyby() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	// phpcs:disable WordPress.Security.NonceVerification -- len čítanie
	$id  = (int) ( $_GET['chyba'] ?? 0 );
	$tab = isset( $_GET['plynulost'] ) ? 'plynulost' : ( isset( $_GET['vybavene'] ) ? 'vybavene' : '' );
	// phpcs:enable
	mytn_st_styl();
	echo '<style>.ch pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f6f7f7;border:1px solid #dcdcde;padding:12px;margin:0;font-size:12px;max-height:340px;overflow:auto}.ch td{vertical-align:middle;overflow-wrap:anywhere}.ch .t{font-weight:600}.ch .r{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.ch small{display:block;color:#50575e}.ch .t+.st-f{margin-left:6px}.ch h2{margin:22px 0 8px}.ch .k{overflow-x:auto}.ch .k table{min-width:640px}@media(max-width:600px){.ch .st-k{gap:8px}}</style><div class="wrap st ch"><h1>Chyby hry</h1>';
	if ( $id ) {
		mytn_ch_detail( $id );
	} else {
		echo '<p>Hra sama hlási, keď sa hráčovi niečo pokazí, a ako plynulo mu beží jazda. Hlásenia staršie ako 90 dní sa mažú.</p><nav class="nav-tab-wrapper">';
		foreach ( array( '' => 'Otvorené', 'vybavene' => 'Vybavené', 'plynulost' => 'Plynulosť' ) as $k => $n ) {
			echo '<a class="nav-tab' . ( $k === $tab ? ' nav-tab-active' : '' ) . '" href="' . esc_url( mytn_ch_url( $k ? "&$k=1" : '' ) ) . '">' . esc_html( $n ) . '</a>';
		}
		echo '</nav>';
		'plynulost' === $tab ? mytn_ch_plynulost() : mytn_ch_zoznam( 'vybavene' === $tab );
	}
	echo '</div>';
}

function mytn_ch_zoznam( $vyb ) {
	global $wpdb;
	$t   = $wpdb->prefix . 'mytn_chyby';
	$now = mytn_ch_teraz();
	$L   = (array) $wpdb->get_results( "SELECT c.*, k.hraci, k.zar FROM $t c LEFT JOIN (SELECT chyba, COUNT(DISTINCT IF(user_id, user_id, zh)) hraci, COUNT(DISTINCT zh) zar FROM {$t}_kto GROUP BY chyba) k ON k.chyba = c.id WHERE c.vyb " . ( $vyb ? '<>' : '=' ) . " '' ORDER BY c.posl DESC LIMIT 200" ); // phpcs:ignore WordPress.DB
	if ( ! $vyb ) {
		$den = array_filter( $L, fn( $r ) => (int) $r->posl > $now - MYTN_DEN_MS );
		$tu  = array_filter( $L, fn( $r ) => $r->ver === MYTN_VERSION );
		$nov = array_filter( $L, fn( $r ) => $r->od === MYTN_VERSION );
		echo '<div class="st-k" style="margin-top:16px"><div><span>Otvorené chyby</span><b>' . count( $L ) . '</b></div><div><span>Za posledných 24 hodín</span><b>' . count( $den ) . '</b></div><div><span>Vo verzii ' . esc_html( MYTN_VERSION ) . '</span><b>' . count( $tu ) . '</b></div><div><span>Pribudli vo verzii ' . esc_html( MYTN_VERSION ) . '</span><b>' . count( $nov ) . '</b></div></div>';
	}
	if ( ! $L ) {
		echo '<p>' . ( $vyb ? 'Zatiaľ si nič nevybavil.' : 'Žiadna otvorená chyba. Keď sa hráčovi niečo pokazí, objaví sa tu.' ) . '</p>';
		return;
	}
	echo '<div class="k"><table class="widefat striped"><thead><tr><th>Čo sa stalo</th><th>Koho sa týka</th><th>Verzia hry</th><th>Naposledy</th><th></th></tr></thead><tbody>';
	foreach ( $L as $r ) {
		echo '<tr><td><a class="t" href="' . esc_url( mytn_ch_url( '&chyba=' . (int) $r->id ) ) . '">' . esc_html( MYTN_CH_DRUH[ $r->druh ] ?? $r->druh ) . '</a>' . ( ! $vyb && $r->od === MYTN_VERSION ? '<span class="st-f zle">nová v tejto verzii</span>' : '' ) . ( $r->druh === 'chyba' ? '<small>' . esc_html( $r->text ) . '</small>' : '' ) . '</td><td>' . esc_html( (int) $r->hraci . ' ' . mytn_st_tvar( $r->hraci, MYTN_CH_HRAC ) ) . '<small>spolu ' . esc_html( mytn_st_c( $r->n ) ) . '×</small></td><td>' . esc_html( mytn_ch_verzia( $r ) ) . '</td><td>' . esc_html( mytn_rv_cas( (int) $r->posl ) ) . '</td><td>' . mytn_ch_tlacidlo( $r->id, $vyb ? 'Znova otvoriť' : 'Vybavené', $vyb ? '<input type="hidden" name="otvor" value="1">' : '' ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput -- tlačidlo je ošetrené
	}
	echo '</tbody></table></div><p>' . ( $vyb ? '' : 'Vybavená chyba sa sem vráti sama, keď sa zopakuje v novšej verzii.' ) . '</p>';
	if ( ! $vyb && count( $L ) > 1 ) {
		echo mytn_ch_tlacidlo( 0, 'Označiť všetky ako vybavené', '<input type="hidden" name="do" value="' . (int) $L[0]->posl . '">' ); // phpcs:ignore WordPress.Security.EscapeOutput
	}
}

function mytn_ch_detail( $id ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_chyby';
	$r = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $t WHERE id = %d", $id ) ); // phpcs:ignore WordPress.DB
	echo '<p><a href="' . esc_url( mytn_ch_url() ) . '">‹ Všetky chyby</a></p>';
	if ( ! $r ) {
		echo '<p>Táto chyba už v zozname nie je.</p>';
		return;
	}
	$K = (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$t}_kto WHERE chyba = %d ORDER BY posl DESC LIMIT 100", $id ) ); // phpcs:ignore WordPress.DB
	$s = 'My Trains, ' . ( MYTN_CH_DRUH[ $r->druh ] ?? $r->druh ) . "\n" . $r->text . "\nVerzia: " . mytn_ch_verzia( $r ) . "\nPočet: " . (int) $r->n . "\nZariadenia: " . implode( '; ', array_slice( array_unique( array_map( fn( $k ) => trim( $k->zar . ', ' . $k->karta, ', ' ), $K ) ), 0, 8 ) ) . "\n\n" . $r->kde;
	echo '<h2>' . esc_html( MYTN_CH_DRUH[ $r->druh ] ?? $r->druh ) . '</h2>' . ( 'chyba' === $r->druh ? '<p class="t">' . esc_html( $r->text ) . '</p>' : '' ) . '<p>Stalo sa ' . esc_html( mytn_st_c( $r->n ) ) . '×, prvý raz ' . esc_html( mytn_rv_cas( (int) $r->prvy ) ) . ' vo verzii ' . esc_html( $r->od ) . ', naposledy ' . esc_html( mytn_rv_cas( (int) $r->posl ) ) . ' vo verzii ' . esc_html( $r->ver ) . '.' . ( $r->vyb ? ' Vybavená vo verzii ' . esc_html( $r->vyb ) . '.' : '' ) . '</p>';
	echo '<div class="r"><button type="button" class="button button-primary" id="ch-kop">Skopírovať pre Claude</button>' . mytn_ch_tlacidlo( $id, $r->vyb ? 'Znova otvoriť' : 'Označiť ako vybavenú', $r->vyb ? '<input type="hidden" name="otvor" value="1">' : '' ) . '</div>'; // phpcs:ignore WordPress.Security.EscapeOutput
	echo '<h2>Komu sa stala</h2><div class="k"><table class="widefat striped"><thead><tr><th>Kto</th><th>Zariadenie</th><th>Grafická karta</th><th>Koľkokrát</th><th>Verzia</th><th>Naposledy</th></tr></thead><tbody>';
	foreach ( $K as $k ) {
		echo '<tr><td>' . mytn_ch_hrac( (int) $k->user_id ) . '</td><td>' . esc_html( $k->zar ) . '</td><td>' . esc_html( $k->karta ?: 'neznáma' ) . '</td><td>' . esc_html( mytn_st_c( $k->n ) ) . '×</td><td>' . esc_html( $k->ver ) . '</td><td>' . esc_html( mytn_rv_cas( (int) $k->posl ) ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput
	}
	echo '</tbody></table></div><h2>Podrobnosti pre opravu</h2><pre id="ch-t">' . esc_html( $s ) . '</pre>';
	?>
	<script>document.getElementById('ch-kop').addEventListener('click', function () { var b = this, p = document.getElementById('ch-t'), r = document.createRange(), s = getSelection(); r.selectNodeContents(p); s.removeAllRanges(); s.addRange(r); var ok = function () { b.textContent = 'Skopírované'; s.removeAllRanges(); }; if (navigator.clipboard) navigator.clipboard.writeText(p.textContent).then(ok, function () { if (document.execCommand('copy')) ok(); }); else if (document.execCommand('copy')) ok(); });</script>
	<?php
}

function mytn_ch_plynulost() {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_vykon';
	$V = (array) $wpdb->get_results( "SELECT ver, SUM(sn) * 1000 / SUM(ms) f, SUM(ms) ms, COUNT(DISTINCT IF(user_id, user_id, zh)) hraci, MAX(posl) p FROM $t GROUP BY ver ORDER BY p DESC LIMIT 8" ); // phpcs:ignore WordPress.DB
	if ( ! $V ) {
		echo '<p>Zatiaľ žiadne meranie. Prvé príde, keď hráč s novou verziou jazdí aspoň minútu.</p>';
		return;
	}
	usort( $V, fn( $a, $b ) => version_compare( $b->ver, $a->ver ) );
	echo '<h2>Podľa verzie hry</h2><div class="k"><table class="widefat striped"><thead><tr><th>Verzia</th><th>Priemer</th><th>Hráči</th><th>Zmeraná jazda</th></tr></thead><tbody>';
	foreach ( $V as $r ) {
		echo '<tr><td>' . esc_html( $r->ver ) . '</td><td>' . mytn_ch_fps( $r->f ) . '</td><td>' . (int) $r->hraci . '</td><td>' . esc_html( mytn_st_cas( intdiv( (int) $r->ms, 1000 ) ) ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput
	}
	$L = array(); // každé zariadenie raz, s poslednou verziou, na ktorej jazdilo
	foreach ( (array) $wpdb->get_results( "SELECT *, sn * 1000 / ms f FROM $t ORDER BY posl DESC LIMIT 1000" ) as $r ) { // phpcs:ignore WordPress.DB
		$L[ $r->user_id . '|' . $r->zh ] = $L[ $r->user_id . '|' . $r->zh ] ?? $r;
	}
	usort( $L, fn( $a, $b ) => $a->f <=> $b->f );
	echo '</tbody></table></div><h2>Podľa zariadenia, najpomalšie hore</h2><div class="k"><table class="widefat striped"><thead><tr><th>Kto</th><th>Zariadenie</th><th>Grafika v hre</th><th>Plynulosť</th><th>Najdlhší zásek</th><th>Verzia</th></tr></thead><tbody>';
	foreach ( array_slice( $L, 0, 200 ) as $r ) {
		echo '<tr><td>' . mytn_ch_hrac( (int) $r->user_id ) . '</td><td>' . esc_html( $r->zar ) . '<small>' . esc_html( $r->karta ?: 'neznáma karta' ) . '</small></td><td>' . esc_html( MYTN_CH_KVAL[ $r->kval ] ?? '' ) . '</td><td>' . mytn_ch_fps( $r->f ) . '</td><td>' . esc_html( number_format( $r->naj / 1000, 1, ',', ' ' ) ) . ' s</td><td>' . esc_html( $r->ver ) . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput
	}
	echo '</tbody></table></div><p>FPS je počet obrázkov za sekundu počas jazdy. Hra beží plynulo od 45 vyššie, pod 25 viditeľne seká. Číslo nemôže byť vyššie ako frekvencia monitora.</p>';
}
