<?php
/**
 * My Trains: Môj biznis, spoločný prehľad majetku hráča: čo ho stálo depo, podiely a silá, koľko zarobili, koľko dostane pri predaji a príjem podľa dní.
 * fin = príjmy a výdavky za 30 dní podľa pohybov na účte (mytn_pohyby), kreslí ich src/biznis-financie.js.
 * Nič nezapisuje. Prevádzkové náklady stavby nemajú, preto sa ani neukazujú.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_BIZ_DNI = 14;
const MYTN_FIN_DNI = 30;

/** Koľko percent základnej sumy dostane majiteľ, keď jeho majetok použije iný živý hráč. 200 = dvojnásobok. Správca to mení na stránke Stavby hráčov. */
function mytn_biz_nasob() {
	return mytn_cele( ( (array) get_option( 'mytn_biznis_nast', array() ) )['nasob'] ?? 200, 100, 1000, 200 );
}

/** Príjem majiteľa za jedno použitie jeho majetku hráčom $kto: za cudzieho živého hráča je vyšší, za vlastnú jazdu ostáva základ. O tom, kto išiel, rozhoduje server. */
function mytn_zivy( $suma, $kto, $majitel ) {
	return (int) $kto === (int) $majitel ? (int) $suma : (int) round( $suma * mytn_biz_nasob() / 100 );
}

/** Druh pohybu pre graf: príjem z vlastníctva má predponu b a pozná sa podľa kľúča raz, ostatné kladné pohyby pri podnikoch sú predaj alebo vrátené peniaze. */
function mytn_biz_druh( $druh, $suma, $raz ) {
	$podnik = in_array( $druh, array( 'depo', 'stanica', 'sypka', 'farma', 'bana', 'priemysel', 'kupele', 'letisko', 'kupalisko', 'rdepo', 'urad', 'psych', 'cbanka', 'stadion' ), true );
	if ( $suma < 0 ) {
		return 0 === strpos( $raz, 'dotacia-' ) ? 'dotacia' : ( $podnik ? 'kupa' : $druh ); // dotacia = denná dotácia letiska Lisková
	}
	if ( 'farma' === $druh && 0 === strpos( $raz, 'farmy-vsetky-' ) ) {
		return 'uloha'; // odmena za záchranu všetkých fariem
	}
	if ( 0 === strpos( $raz, 'stanice-herna-' ) ) {
		return 'bherna';
	}
	if ( preg_match( '/^(stanice|depo)-(hraci|zlato)-/', $raz, $z ) ) {
		return 'stanice' === $z[1] ? 'bstanicah' : 'bdepoh'; // čo priniesli živí hráči
	}
	if ( $podnik ) {
		return '' !== $raz ? 'b' . $druh : 'predaj';
	}
	return 'uprava' === $druh ? 'predaj' : ( in_array( $druh, array( 'spravca', 'akcia', 'kod', 'uvitanie' ), true ) ? 'dar' : $druh );
}

/** od = odkedy hra pohyby zapisuje (ms), dni = posledných 30 dní, p = [ deň, druh, súčet ], výdavky sú záporné. */
function mytn_biz_fin( $uid ) {
	global $wpdb;
	$dni = array();
	for ( $i = MYTN_FIN_DNI - 1; $i >= 0; $i-- ) {
		$dni[] = mytn_ms_datum( mytn_polnoc( $i ) );
	}
	$S = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT cas, druh, suma, raz FROM {$wpdb->prefix}mytn_pohyby WHERE user_id = %d AND cas >= %d AND suma <> 0", $uid, mytn_polnoc( MYTN_FIN_DNI - 1 ) ) ) as $r ) { // phpcs:ignore WordPress.DB
		$k       = mytn_ms_datum( (int) $r->cas ) . ' ' . mytn_biz_druh( $r->druh, (int) $r->suma, (string) $r->raz ) . ( $r->suma < 0 ? ' -' : ' +' );
		$S[ $k ] = ( $S[ $k ] ?? 0 ) + (int) $r->suma;
	}
	$p = array();
	foreach ( $S as $k => $n ) {
		list( $d, $co ) = explode( ' ', $k );
		$p[]            = array( $d, $co, $n );
	}
	return array( 'od' => (int) get_option( 'mytn_pohyby_od', time() * 1000 ), 'dni' => $dni, 'p' => $p );
}

/**
 * maj = majetok: k druh ( depo, stanica, sypka, farma, bana, priemysel, letisko, cbanka, kupele, kupalisko, rdepo, urad, psych, stadion ), n názov, kde pozemok alebo stanica, ks percentá, objekty, odvezené vlaky vyplatené dni letiska alebo zápasy na štadióne, plat zaplatené, zar zarobené, den priemer za deň od kúpy, predaj koľko dostane pri predaji, vrati o koľko dní sa cena vráti (null = zatiaľ sa nedá povedať).
 * dni = posledných 14 dní od najstaršieho: [ deň, depo, stanice, sýpky, farmy, bane, priemysel, letiská, štadióny, kúpele, kúpaliská, policajná práca, vyšetrovňa ]; spolu = súčty.
 */
function mytn_biznis( $uid ) {
	global $wpdb;
	$now = time();
	$M   = array();
	$daj = function ( $k, $n, $kde, $ks, $plat, $zar, $cas, $predaj, $nic = false ) use ( &$M, $now ) {
		$den = $nic ? 0 : $zar / max( 1, ( $now - $cas ) / 86400 ); // $nic = už nezarába, zarobené je len z minulosti
		$M[] = array( 'k' => $k, 'n' => $n, 'kde' => $kde, 'ks' => $ks, 'plat' => $plat, 'zar' => $zar, 'cas' => $cas, 'den' => (int) round( $den ), 'predaj' => $predaj, 'vrati' => $zar >= $plat ? 0 : ( $den > 0 ? (int) ceil( ( $plat - $zar ) / $den ) : null ) );
	};
	$ph  = "{$wpdb->prefix}mytn_pohyby";
	$zd  = mytn_poz_vsetky_moje( $uid ) ? mytn_vlast_zarobky( $uid ) : array();
	foreach ( mytn_poz_vsetky_moje( $uid ) as $r ) {
		$o = mytn_poz_objekty( $r );
		$z = $zd[ (int) $r->id ]['spolu'] ?? 0;
		$daj( 'depo', $r->nazov, $r->poz, count( $o ), (int) $r->plat + (int) array_sum( array_column( $o, 'c' ) ), $z, (int) $r->cas, mytn_poz_vykup( $r ), true ); // z pozemkov sa nezarába
	}
	$v = array_column( mytn_pod_stav( $uid )['ja'], 'vykup', 'n' );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT st, COUNT(*) ks, SUM(plat) plat, MIN(cas) cas, SUM(zar) zar FROM ' . mytn_pod_tab() . ' WHERE user_id = %d GROUP BY st ORDER BY plat DESC', $uid ) ) as $q ) { // phpcs:ignore WordPress.DB
		$daj( 'stanica', $q->st, $q->st, (int) $q->ks, (int) $q->plat, (int) round( $q->zar ), (int) $q->cas, (int) ( $v[ $q->st ] ? end( $v[ $q->st ] ) : 0 ) );
	}
	$n = mytn_syp_nast();
	foreach ( mytn_syp_tab_riadky() as $q ) {
		if ( (int) $q->user_id === (int) $uid ) {
			$daj( 'sypka', $q->st, $q->st, (int) $q->vlaky, (int) $q->plat, (int) $q->zar, (int) $q->cas, mytn_syp_vykup( $q, $n ) );
		}
	}
	foreach ( mytn_far_moje( $uid ) as $f => $q ) {
		$daj( 'farma', MYTN_FARMY[ $f ]['n'], $f, $q->zach ? 1 : 0, (int) $q->plat, (int) $q->zar, (int) ( $q->zach ? $q->zach : $q->cas ), 0 );
	}
	$n = mytn_ban_nast();
	foreach ( mytn_ban_prehlad() as $q ) {
		if ( (int) $q->user_id === (int) $uid && isset( MYTN_BANE[ $q->bana ] ) ) {
			$daj( 'bana', MYTN_BANE[ $q->bana ]['n'], $q->bana, (int) $q->vlaky, (int) $q->plat, (int) $q->zar, (int) $q->cas, mytn_ban_vykup( $q, $n ) );
		}
	}
	$n = mytn_prm_nast();
	foreach ( mytn_prm_prehlad() as $q ) {
		if ( (int) $q->user_id === (int) $uid && isset( mytn_prm_miesta()[ $q->podnik ] ) ) {
			$daj( 'priemysel', mytn_prm_miesta()[ $q->podnik ]['n'], $q->podnik, (int) $q->vlaky, (int) $q->plat, (int) $q->zar, (int) $q->cas, mytn_prm_vykup( $q, $n ) );
		}
	}
	$n = mytn_kup_nast();
	$q = mytn_kup_riadok( $uid );
	if ( $q ) {
		$daj( 'kupele', MYTN_KUP_MIEST['korytnica']['n'], 'korytnica', (int) $q->vlaky, (int) $q->plat, (int) $q->zar, (int) $q->cas, mytn_kup_vykup( $q, $n ) );
	}
	$n = mytn_let_nast();
	foreach ( mytn_let_prehlad() as $q ) {
		if ( (int) $q->user_id === (int) $uid && isset( mytn_let_vsetky()[ $q->letisko ] ) ) {
			$daj( 'letisko', mytn_let_vsetky()[ $q->letisko ]['n'], $q->letisko, (int) $q->dni, (int) $q->plat, (int) $q->zar, (int) $q->cas, mytn_let_vykup( $q, $n ) );
		}
	}
	$n = mytn_rdp_nast();
	foreach ( mytn_rdp_prehlad() as $q ) {
		if ( (int) $q->user_id === (int) $uid && isset( mytn_rdepa()[ $q->rdepo ] ) ) {
			$daj( 'rdepo', mytn_rdepa()[ $q->rdepo ]['n'], $q->rdepo, 0, (int) $q->plat, 0, (int) $q->cas, mytn_rdp_vykup( $q, $n ), true ); // depo nezarába
		}
	}
	$n = mytn_kpa_nast();
	foreach ( mytn_kpa_prehlad() as $q ) {
		if ( (int) $q->user_id === (int) $uid && isset( MYTN_KUPALISKA[ $q->kupalisko ] ) ) {
			$daj( 'kupalisko', MYTN_KUPALISKA[ $q->kupalisko ]['n'], $q->kupalisko, (int) $q->dni, (int) $q->plat, (int) $q->zar, (int) $q->cas, mytn_kpa_vykup( $q, $n ) );
		}
	}
	$n = mytn_ur_nast();
	foreach ( mytn_ur_prehlad() as $q ) {
		if ( (int) $q->user_id === (int) $uid && isset( MYTN_URAD[ $q->urad ] ) ) {
			$daj( 'urad', MYTN_URAD[ $q->urad ]['n'], $q->urad, (int) $q->dni, (int) $q->plat, (int) $q->zar, (int) $q->cas, mytn_ur_vykup( $q, $n ) );
		}
	}
	$n = mytn_psych_nast();
	foreach ( mytn_psych_prehlad() as $q ) {
		if ( (int) $q->user_id === (int) $uid && isset( MYTN_PSYCH[ $q->budova ] ) ) {
			$daj( 'psych', MYTN_PSYCH[ $q->budova ]['n'], $q->budova, (int) $q->dni, (int) $q->plat, (int) $q->zar, (int) $q->cas, mytn_psych_vykup( $q, $n ) );
		}
	}
	$q = mytn_cb_stav( $uid );
	if ( $q['ja'] ) {
		$daj( 'cbanka', $q['n'], 'cbanka', $q['ja'], $q['plat'], $q['zar'], $q['cas'], (int) end( $q['vykup'] ) );
	}
	$n = mytn_sta_nast();
	foreach ( mytn_sta_prehlad() as $q ) {
		if ( (int) $q->user_id === (int) $uid && isset( MYTN_STADIONY[ $q->stadion ] ) ) {
			$daj( 'stadion', MYTN_STADIONY[ $q->stadion ]['n'] . ', ' . MYTN_STADIONY[ $q->stadion ]['m'], $q->stadion, (int) $q->zapasy, (int) $q->plat, (int) $q->zar, (int) $q->cas, mytn_sta_vykup( $q, $n ) );
		}
	}
	$D = array();
	for ( $i = MYTN_BIZ_DNI - 1; $i >= 0; $i-- ) {
		$D[ mytn_ms_datum( mytn_polnoc( $i ) ) ] = array( 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 );
	}
	$S = array( 'depo' => array( 0, 'depo-%' ), 'stanica' => array( 1, 'stanice-%' ), 'sypka' => array( 2, 'sypka-%' ), 'farma' => array( 3, 'farma-%' ), 'bana' => array( 4, 'bana-%' ), 'priemysel' => array( 5, 'priemysel-%' ), 'kupele' => array( 8, 'kupele-%' ), 'letisko' => array( 6, 'letisko-%' ), 'stadion' => array( 7, 'stadion-%' ), 'kupalisko' => array( 9, 'kupalisko-%' ), 'urad' => array( 10, 'urad-%' ), 'psych' => array( 11, 'psych-%' ) ); // len príjem, nie predaj a náhrady
	foreach ( $S as $k => $q ) {
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT cas, suma FROM $ph WHERE user_id = %d AND druh = %s AND raz LIKE %s AND cas >= %d", $uid, $k, $q[1], mytn_polnoc( MYTN_BIZ_DNI - 1 ) ) ) as $r ) { // phpcs:ignore WordPress.DB
			$d = mytn_ms_datum( $r->cas );
			if ( isset( $D[ $d ] ) ) {
				$D[ $d ][ $q[0] ] += (int) $r->suma;
			}
		}
	}
	$s = fn( $k ) => (int) array_sum( array_column( $M, $k ) );
	return array( 'maj' => $M, 'dni' => array_map( fn( $d, $x ) => array_merge( array( $d ), $x ), array_keys( $D ), $D ), 'spolu' => array( 'plat' => $s( 'plat' ), 'zar' => $s( 'zar' ), 'den' => $s( 'den' ), 'predaj' => $s( 'predaj' ) ), 'fin' => mytn_biz_fin( $uid ), 'nasob' => mytn_biz_nasob(), 'banka' => function_exists( 'mytn_banka_kratko' ) ? mytn_banka_kratko( $uid ) : null );
}

/** Majitelia areálu, ktorý môže mať viac hráčov, pre mapu a kartu v Mojom biznise: [ herné meno, som to ja ] v poradí $uids. Kreslí ich ktoMa() a majiteliaHtml() v src/majitelia.js. */
function mytn_biz_majitelia( $uids, $uid ) {
	$uids = array_map( 'intval', $uids );
	$uids && cache_users( $uids );
	$t = mytn_biz_tajne( $uid );
	return array_map( fn( $u ) => array( $t && $u !== (int) $uid ? MYTN_BIZ_INY : ( mytn_text_von( mytn_meno( $u ), 40 ) ?: 'Hráč' ), $u === (int) $uid ), $uids );
}

/** Kto čo vlastní, je tajné (majiteľ hry 1. 1. 2027): meno cudzieho majiteľa dostane zo servera len správca. Hráč vidí svoj majetok a pri cudzom len to, že je obsadený. */
function mytn_biz_tajne( $uid = 0 ) {
	return ! user_can( (int) $uid ?: get_current_user_id(), 'manage_options' );
}
const MYTN_BIZ_INY = 'iný hráč';

// hra volá POST s kľúčom (X-WP-Nonce): bez neho WordPress prihláseného hráča nepozná a odpovie 401
add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/biznis', array( 'methods' => array( 'GET', 'POST' ), 'permission_callback' => 'is_user_logged_in', 'callback' => fn() => mytn_biznis( get_current_user_id() ) ) );
} );

add_action( 'admin_post_mytn_biz_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_biz_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	update_option( 'mytn_biznis_nast', array( 'nasob' => mytn_cele( wp_unslash( $_POST['nasob'] ?? '' ), 100, 1000, 200 ) ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	mytn_poz_admin_spat( 1 );
} );

/** Odmena za živého hráča na stránke Stavby hráčov, spoločná pre všetok majetok. */
function mytn_admin_zivy() {
	?>
		<h2>Živý hráč</h2>
		<p>Keď stanicu, silo, podnik alebo baňu použije iný živý hráč, majiteľ dostane viac. Za vlastnú jazdu ostáva základná suma. 200 % je dvojnásobok, 100 % odmenu vypne.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_biz_nast">
			<?php wp_nonce_field( 'mytn_biz_nast' ); ?>
			<table class="form-table"><tr><th><label for="z_nasob">Majiteľ dostane zo základnej sumy (%)</label></th><td><input type="number" id="z_nasob" name="nasob" min="100" max="1000" value="<?php echo (int) mytn_biz_nasob(); ?>"></td></tr></table>
			<?php submit_button( 'Uložiť odmenu' ); ?>
		</form>
	<?php
}
