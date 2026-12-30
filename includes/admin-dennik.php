<?php
/** My Trains: stránka Denník správcu. Všetky zásahy správcov na jednom mieste, len na čítanie. Skladá sa z tabuliek, do ktorých zásahy zapisujú jednotlivé stránky. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_DEN_TYP = array( 'peniaze' => 'Peniaze', 'hrac' => 'Rušňovodiči', 'majetok' => 'Vlastníctvo', 'obchod' => 'Obchody hráčov', 'oznam' => 'Oznamy', 'akcia' => 'Akcie a kódy', 'hermes' => 'Cez Hermesa' );
const MYTN_DEN_STR = 50;

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Denník správcu', 'Denník správcu', 'manage_options', 'my-trains-dennik', 'mytn_admin_dennik' );
} );

/** Zásahy od najnovšieho: cas, kto, typ, komu, text, dovod. Z každej tabuľky najviac 3000 posledných. */
function mytn_dennik() {
	global $wpdb;
	$p = $wpdb->prefix;
	$o = array();
	$q = fn( $s ) => (array) $wpdb->get_results( $s . ' ORDER BY id DESC LIMIT 3000' ); // phpcs:ignore WordPress.DB
	$d = fn( $cas, $kto, $typ, $komu, $text, $dovod = '' ) => array( 'cas' => (int) $cas, 'kto' => (int) $kto, 'typ' => $typ, 'komu' => (int) $komu, 'text' => (string) $text, 'dovod' => (string) $dovod );
	foreach ( $q( "SELECT * FROM {$p}mytn_zasahy_rv WHERE kto > 0 AND co <> 'majetok'" ) as $r ) { // zásahy do majetku sú podrobnejšie v zázname vlastníctva
		$o[] = $d( $r->cas, $r->kto, in_array( $r->co, array( 'odmena', 'pokuta' ), true ) ? 'peniaze' : 'hrac', $r->user_id, $r->text, $r->dovod );
	}
	foreach ( $q( 'SELECT * FROM ' . mytn_vlast_tab() . ' WHERE 1 = 1' ) as $r ) {
		$o[] = $d( $r->cas, $r->kto, 'majetok', $r->od, ( MYTN_VLAST_CO[ $r->co ] ?? $r->co ) . ': ' . trim( $r->popis . ', ' . $r->kde, ', ' ) . ( (int) $r->komu ? ', nový majiteľ ' . mytn_meno( (int) $r->komu ) : '' ) . ( (int) $r->eur ? ( 'vratit' === $r->co ? ', stiahnuté ' : ', vrátené ' ) . mytn_rv_eur( (int) $r->eur ) : '' ), $r->dovod );
	}
	foreach ( $q( "SELECT * FROM {$p}mytn_oznamy WHERE kto > 0" ) as $r ) {
		$o[] = $d( $r->od, $r->kto, 'oznam', $r->komu, ( (int) $r->komu ? 'Správa: ' : 'Oznam všetkým: ' ) . $r->text );
	}
	foreach ( $q( "SELECT * FROM {$p}mytn_akcie WHERE 1 = 1" ) as $r ) {
		$o[] = $d( $r->cas, $r->kto, 'akcia', 0, 'Akcia ' . $r->nazov . ( (int) $r->kon <= (int) $r->od ? ', zrušená pred začiatkom' : ', od ' . mytn_rv_cas( (int) $r->od ) . ' do ' . mytn_rv_cas( (int) $r->kon ) ) );
	}
	foreach ( $q( "SELECT * FROM {$p}mytn_kody WHERE 1 = 1" ) as $r ) {
		$o[] = $d( $r->cas, $r->kto, 'akcia', 0, 'Kód ' . $r->kod . ', ' . implode( ' a ', array_filter( array( $r->eur > 0 ? mytn_rv_eur( (int) $r->eur ) : '', $r->xp > 0 ? (int) $r->xp . ' XP' : '' ) ) ) );
	}
	foreach ( $q( "SELECT * FROM {$p}mytn_hermes WHERE 1 = 1" ) as $r ) { // príkazy z chatu, oznamy a správy sú vyššie
		$o[] = $d( $r->cas, $r->kto, 'hermes', 0, $r->text );
	}
	foreach ( $q( 'SELECT id, druh, popis, cena, poplatok, koniec, plati, dostane FROM ' . mytn_obch_tab() . " WHERE stav = 'hotova'" ) as $r ) { // prevody medzi hráčmi; tu ich nerobí správca, ale hráč, ktorý platí
		$o[] = $d( 1000 * $r->koniec, $r->plati, 'obchod', $r->dostane, ( 'eur' === $r->druh ? 'Hráč poslal hráčovi ' . mytn_meno( (int) $r->dostane ) . ' ' : 'Hráč kúpil od hráča ' . mytn_meno( (int) $r->dostane ) . ': ' . $r->popis . ' za ' ) . mytn_rv_eur( (int) $r->cena ) . ( (int) $r->poplatok ? ', poplatok banke ' . mytn_rv_eur( (int) $r->poplatok ) : '' ) );
	}
	usort( $o, fn( $a, $b ) => $b['cas'] <=> $a['cas'] );
	return $o;
}

function mytn_admin_dennik() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	// phpcs:disable WordPress.Security.NonceVerification -- len čítanie
	$typ = sanitize_key( $_GET['typ'] ?? '' );
	$typ = isset( MYTN_DEN_TYP[ $typ ] ) ? $typ : '';
	$hl  = mb_substr( trim( sanitize_text_field( wp_unslash( $_GET['s'] ?? '' ) ) ), 0, 80 );
	$str = max( 1, (int) ( $_GET['str'] ?? 1 ) );
	// phpcs:enable
	$norm = fn( $t ) => mb_strtolower( remove_accents( $t ) );
	$L    = array_values( array_filter( mytn_dennik(), function ( $r ) use ( $typ, $hl, $norm ) {
		return ( ! $typ || $typ === $r['typ'] ) && ( '' === $hl || false !== strpos( $norm( $r['text'] . ' ' . $r['dovod'] . ' ' . ( $r['komu'] ? mytn_meno( $r['komu'] ) : '' ) . ' ' . mytn_meno( $r['kto'] ) ), $norm( $hl ) ) );
	} ) );
	$n    = count( $L );
	$stran = max( 1, (int) ceil( $n / MYTN_DEN_STR ) );
	$str  = min( $str, $stran );
	$url  = fn( $x ) => admin_url( 'admin.php?page=my-trains-dennik' . ( $x['typ'] ? '&typ=' . $x['typ'] : '' ) . ( '' !== $hl ? '&s=' . rawurlencode( $hl ) : '' ) . ( $x['str'] > 1 ? '&str=' . $x['str'] : '' ) );
	mytn_st_styl();
	echo '<style>.dn .k{overflow-x:auto}.dn .k table{min-width:760px}.dn td{overflow-wrap:anywhere}.dn td small{display:block;color:#50575e}.dn .x{white-space:pre-line}.dn .hl{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.dn .hl input[type=search]{min-width:260px}.dn .kd{white-space:nowrap}.dn td.kd{overflow-wrap:normal}</style><div class="wrap st dn"><h1>Denník správcu</h1><p>Čo správcovia v hre urobili: peniaze, tresty, zásahy do majetku, oznamy, akcie a kódy. Záznamy sa nedajú meniť.</p><div class="st-o">';
	foreach ( array( '' => 'Všetko' ) + MYTN_DEN_TYP as $k => $t ) {
		echo '<a class="button' . ( $k === $typ ? ' button-primary' : '' ) . '" href="' . esc_url( $url( array( 'typ' => $k, 'str' => 1 ) ) ) . '">' . esc_html( $t ) . '</a>';
	}
	echo '</div><form class="hl" method="get" action="' . esc_url( admin_url( 'admin.php' ) ) . '"><input type="hidden" name="page" value="my-trains-dennik">' . ( $typ ? '<input type="hidden" name="typ" value="' . esc_attr( $typ ) . '">' : '' ) . '<input type="search" name="s" value="' . esc_attr( $hl ) . '" placeholder="Meno hráča alebo text" aria-label="Hľadať v denníku"><button class="button">Hľadať</button></form>';
	echo '<div class="k"><table class="widefat striped"><thead><tr><th>Kedy</th><th>Kto</th><th>Oblasť</th><th>Hráč</th><th>Čo urobil</th></tr></thead><tbody>';
	foreach ( array_slice( $L, ( $str - 1 ) * MYTN_DEN_STR, MYTN_DEN_STR ) as $r ) {
		echo '<tr><td class="kd">' . esc_html( mytn_rv_cas( $r['cas'] ) ) . '</td><td class="kd">' . esc_html( mytn_meno( $r['kto'] ) ) . '</td><td class="kd">' . esc_html( MYTN_DEN_TYP[ $r['typ'] ] ) . '</td><td>' . ( $r['komu'] ? '<a href="' . esc_url( admin_url( 'admin.php?page=my-trains-rusnovodici&hrac=' . $r['komu'] ) ) . '">' . esc_html( mytn_meno( $r['komu'] ) ) . '</a>' : '' ) . '</td><td><span class="x">' . esc_html( $r['text'] ) . '</span>' . ( '' !== $r['dovod'] ? '<small>' . esc_html( $r['dovod'] ) . '</small>' : '' ) . '</td></tr>';
	}
	echo $L ? '' : '<tr><td colspan="5">' . ( $typ || '' !== $hl ? 'Nič sa nenašlo.' : 'Zatiaľ žiadny zásah.' ) . '</td></tr>';
	echo '</tbody></table></div><p>';
	if ( $str > 1 ) {
		echo '<a class="button" href="' . esc_url( $url( array( 'typ' => $typ, 'str' => $str - 1 ) ) ) . '">Novšie</a> ';
	}
	echo 'Strana ' . (int) $str . ' z ' . (int) $stran . ', záznamov ' . (int) $n;
	if ( $str < $stran ) {
		echo ' <a class="button" href="' . esc_url( $url( array( 'typ' => $typ, 'str' => $str + 1 ) ) ) . '">Staršie</a>';
	}
	echo '</p></div>';
}
