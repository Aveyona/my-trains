<?php
/** My Trains: stránka Oznam hráčom. Správa všetkým alebo jednému hráčovi, naplánovanie, ukončenie a koľko hráčov ju videlo. Údaje má includes/oznamy.php. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_OZN_TRVA = array( 1 => '1 hodinu', 6 => '6 hodín', 24 => '1 deň', 72 => '3 dni', 168 => '7 dní', 720 => '30 dní' );
const MYTN_OZN_DRUH = array( 'oznam' => 'Oznam', 'pozor' => 'Dôležité', 'sprava' => 'Správa hráčovi' );

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Oznam hráčom', 'Oznam hráčom', 'manage_options', 'my-trains-oznamy', 'mytn_admin_oznamy' );
} );

function mytn_ozn_url( $komu = 0 ) {
	return admin_url( 'admin.php?page=my-trains-oznamy' . ( $komu ? '&komu=' . (int) $komu : '' ) );
}

/** Slovenský miestny čas z formulára v ms, prázdny = teraz, nečitateľný = 0. */
function mytn_ozn_cas( $t ) {
	if ( '' === $t ) {
		return mytn_ch_teraz();
	}
	$d = DateTimeImmutable::createFromFormat( '!Y-m-d\TH:i', $t, mytn_zona() );
	return $d ? $d->getTimestamp() * 1000 : 0;
}

add_action( 'admin_post_mytn_oznam', function () {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_oznam' );
	$komu = 0;
	if ( ! empty( $_POST['ukonci'] ) ) {
		$now = mytn_ch_teraz();
		$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_oznamy SET kon = %d, od = LEAST(od, %d) WHERE id = %d AND kon > %d", $now, $now, (int) $_POST['ukonci'], $now ) ); // phpcs:ignore WordPress.DB
		$r = true;
		$h = 'Oznam je ukončený. Hráčom, ktorí ho majú práve na obrazovke, zmizne do minúty.';
	} else {
		$komu = (int) ( $_POST['komu'] ?? 0 );
		$od   = mytn_ozn_cas( sanitize_text_field( wp_unslash( $_POST['od'] ?? '' ) ) );
		$trva = (int) ( $_POST['trva'] ?? 0 );
		$r    = ! $od || ! isset( MYTN_OZN_TRVA[ $trva ] ) ? new WP_Error( 'oznam', 'Začiatok alebo trvanie nie je zadané správne.' ) : mytn_oznam_pridaj( get_current_user_id(), $komu, sanitize_key( $_POST['druh'] ?? '' ), (string) wp_unslash( $_POST['text'] ?? '' ), $od, $od + $trva * 3600000, sanitize_key( $_POST['raz'] ?? '' ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- text čistí mytn_oznam_pridaj
		$h    = $komu ? 'Správa pre hráča ' . mytn_meno( $komu ) . ' je uložená. V hre ju uvidí do minúty, alebo keď hru najbližšie otvorí.' : ( $od > mytn_ch_teraz() ? 'Oznam je naplánovaný na ' . mytn_rv_cas( $od ) . '.' : 'Oznam je zverejnený. Hráči ho uvidia do minúty.' );
	}
	set_transient( 'mytn_rv_hlas_' . get_current_user_id(), array( is_wp_error( $r ) ? 'error' : 'success', is_wp_error( $r ) ? $r->get_error_message() : $h ), 60 );
	if ( is_wp_error( $r ) ) { // rozpísaný text sa nesmie stratiť
		set_transient( 'mytn_ozn_text_' . get_current_user_id(), mb_substr( sanitize_textarea_field( wp_unslash( $_POST['text'] ?? '' ) ), 0, 400 ), 300 );
	}
	wp_safe_redirect( mytn_ozn_url( is_wp_error( $r ) ? $komu : 0 ) );
	exit;
} );

function mytn_admin_oznamy() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$ja   = get_current_user_id();
	$hlas = get_transient( 'mytn_rv_hlas_' . $ja );
	$text = (string) get_transient( 'mytn_ozn_text_' . $ja );
	delete_transient( 'mytn_rv_hlas_' . $ja );
	delete_transient( 'mytn_ozn_text_' . $ja );
	$komu = (int) ( $_GET['komu'] ?? 0 ); // phpcs:ignore WordPress.Security.NonceVerification -- len predvyplní hráča
	$now  = mytn_ch_teraz();
	$p    = $wpdb->prefix;
	$M    = array();
	foreach ( (array) $wpdb->get_results( "SELECT u.ID, u.display_name FROM {$p}mytn_profil p JOIN {$wpdb->users} u ON u.ID = p.user_id" ) as $u ) { // phpcs:ignore WordPress.DB
		$M[ (int) $u->ID ] = mytn_meno( (int) $u->ID );
	}
	uasort( $M, 'strnatcasecmp' );
	mytn_st_styl();
	mytn_pen_styl();
	?>
	<style>.oz textarea{font-weight:400;width:100%;min-height:110px}.oz .k{overflow-x:auto}.oz .k table{min-width:760px}.oz td{vertical-align:middle;overflow-wrap:anywhere}.oz td small{display:block;color:#50575e}.oz .tx{white-space:pre-line}</style>
	<div class="wrap pe st oz"><h1>Oznam hráčom</h1><p>Text sa hráčom ukáže hore v hre, v menu aj počas jazdy. V jazde po pol minúte sám zmizne a v menu sa ukáže znova, kým hráč nestlačí Rozumiem.</p>
	<?php mytn_rv_hlaska( $hlas ); ?>
	<div class="pe-b"><h2>Napísať oznam</h2>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>"><input type="hidden" name="action" value="mytn_oznam"><input type="hidden" name="raz" value="<?php echo esc_attr( strtolower( wp_generate_password( 20, false ) ) ); ?>"><?php wp_nonce_field( 'mytn_oznam', '_wpnonce', false ); ?>
			<label>Komu<select name="komu"><option value="0">Všetkým hráčom</option><?php foreach ( $M as $u => $m ) : ?><option value="<?php echo (int) $u; ?>"<?php echo $u === $komu ? ' selected' : ''; ?>><?php echo esc_html( $m ); ?></option><?php endforeach; ?></select></label>
			<label>Text<textarea name="text" maxlength="400" required placeholder="Napríklad: Dnes o 20:00 pribudne nová verzia hry."><?php echo esc_textarea( $text ); ?></textarea></label>
			<label>Druh<select name="druh"><option value="oznam">Oznam</option><option value="pozor">Dôležité, červený okraj</option></select></label>
			<label>Zobraziť od, prázdne znamená hneď<input type="datetime-local" name="od"></label>
			<label>Ako dlho<select name="trva"><?php foreach ( MYTN_OZN_TRVA as $h => $n ) : ?><option value="<?php echo (int) $h; ?>"<?php echo ( $komu ? 168 : 24 ) === $h ? ' selected' : ''; ?>><?php echo esc_html( $n ); ?></option><?php endforeach; ?></select></label>
			<button class="button button-primary">Zverejniť</button>
		</form>
	</div>
	<h2>Oznamy a správy</h2>
	<div class="k"><table class="widefat striped"><thead><tr><th>Text</th><th>Komu</th><th>Kedy</th><th>Stav</th><th>Videlo</th><th></th></tr></thead><tbody>
	<?php
	$L = (array) $wpdb->get_results( "SELECT o.*, (SELECT COUNT(*) FROM {$p}mytn_oznamy_kto k WHERE k.oznam = o.id) videlo, (SELECT SUM(zav) FROM {$p}mytn_oznamy_kto k WHERE k.oznam = o.id) zav FROM {$p}mytn_oznamy o WHERE o.druh <> 'akcia' ORDER BY o.id DESC LIMIT 200" ); // phpcs:ignore WordPress.DB
	foreach ( $L as $r ) {
		$plati = (int) $r->kon > $now;
		$stav  = ! $plati ? array( '', 'skončil' ) : ( (int) $r->od > $now ? array( ' pozor', 'naplánovaný' ) : array( ' ok', 'zobrazuje sa' ) );
		echo '<tr><td><span class="tx">' . esc_html( $r->text ) . '</span><small>' . esc_html( MYTN_OZN_DRUH[ $r->druh ] ?? '' ) . '</small></td><td>' . ( (int) $r->komu ? esc_html( mytn_meno( (int) $r->komu ) ) : 'Všetci' ) . '</td><td>' . esc_html( mytn_rv_cas( (int) $r->od ) ) . '<small>do ' . esc_html( mytn_rv_cas( (int) $r->kon ) ) . '</small></td><td>' . ( $stav[0] ? '<span class="st-f' . esc_attr( $stav[0] ) . '">' . esc_html( $stav[1] ) . '</span>' : esc_html( $stav[1] ) ) . '</td><td>' . ( (int) $r->komu ? ( (int) $r->zav ? 'prečítaná' : ( (int) $r->videlo ? 'zobrazila sa mu' : 'ešte nie' ) ) : esc_html( (int) $r->videlo . ' ' . mytn_st_tvar( $r->videlo, array( 'hráč', 'hráči', 'hráčov' ) ) ) ) . '</td><td>';
		if ( $plati ) {
			echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mytn_oznam"><input type="hidden" name="ukonci" value="' . (int) $r->id . '">' . wp_nonce_field( 'mytn_oznam', '_wpnonce', true, false ) . '<button class="button">Ukončiť</button></form>'; // phpcs:ignore WordPress.Security.EscapeOutput
		}
		echo '</td></tr>';
	}
	echo $L ? '' : '<tr><td colspan="6">Zatiaľ si nič nenapísal.</td></tr>';
	echo '</tbody></table></div></div>';
}
