<?php
/**
 * My Trains: zlaté bane hráčov. Každá baňa má najviac jedného majiteľa a stojí veľa. Majiteľ dostane veľký zisk za každý vlak hráča, ktorý jej zlato dovezie do cieľa, aj keď ho vedie niekto iný.
 * Zásoba bráni zneužitiu: v bani je najviac `zasoba` nákladov a jeden pribudne každých `dopln` hodín. Stĺpec od = čas, od ktorého sa zásoba ráta (rovnako ako v includes/sypky.php).
 * Ktoré misie vezú zlato z bane, určuje zoznam misie v MYTN_BANE. Údaje kreslí src/biznis.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** id => n vymyslený názov, st stanica, zel stanica podzemnej železnice (tools/bana.py), odkial = kde sa začínajú misie so zlatom, lo a la poloha značky na mape, cena a vlak = základné € (správca ich môže zmeniť), misie, ktoré vezú zlato z tejto bane */
const MYTN_BANE = array(
	'kremnica' => array( 'n' => 'Baňa Zlatá žila', 'st' => 'Kremnica', 'zel' => 'Kremnica, baňa', 'odkial' => 'Kremnica', 'lo' => 18.90828, 'la' => 48.71206, 'cena' => 1500000, 'vlak' => 20000, 'misie' => array( 'hzlato3', 'hzlato4', 'hzlato5', 'hzlato6', 'hzlato7', 'hcban3' ) ),
	'pezinok'  => array( 'n' => 'Baňa Pod vinicami', 'st' => 'Pezinok', 'zel' => 'Pezinok, baňa', 'odkial' => 'Pezinok', 'lo' => 17.25930, 'la' => 48.28960, 'cena' => 1200000, 'vlak' => 16000, 'misie' => array( 'hzlato2', 'hcban3' ) ),
	'hodrusa'  => array( 'n' => 'Baňa Tichý permoník', 'st' => 'Dolné Hámre', 'zel' => 'Hodruša, baňa', 'odkial' => 'Hronská Dúbrava', 'lo' => 18.73420, 'la' => 48.46700, 'cena' => 900000, 'vlak' => 12000, 'misie' => array( 'hzlato1', 'hcban3' ) ),
);

/** spoločné nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_BAN_CISLA = array(
	'zasoba' => array( 'Koľko nákladov zlata sa zmestí do bane', 1, 100, 3 ),
	'dopln'  => array( 'Jeden náklad zlata pribudne každých (hodín)', 1, 720, 12 ),
	'jazdec' => array( 'Rušňovodič dostane k odmene navyše (%)', 0, 100, 10 ),
	'vykup'  => array( 'Pri predaji sa vráti (%)', 0, 100, 50 ),
);

function mytn_ban_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_bane';
}

function mytn_bane_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_ban_tab();
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE $t (
  bana varchar(30) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  od bigint(20) unsigned NOT NULL DEFAULT 0,
  zar bigint(20) NOT NULL DEFAULT 0,
  vlaky int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (bana),
  KEY hrac (user_id)
) $c;" );
}

/** Nastavenia: zap, spoločné čísla a pri každej bani cena a vlak ( cena_kremnica, vlak_kremnica ). */
function mytn_ban_nast() {
	$o = get_option( 'mytn_bane_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ) );
	foreach ( mytn_ban_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

function mytn_ban_polia() {
	$p = MYTN_BAN_CISLA;
	foreach ( MYTN_BANE as $id => $b ) {
		$p[ 'cena_' . $id ] = array( $b['n'] . ': cena (€)', 1, 100000000, $b['cena'] );
		$p[ 'vlak_' . $id ] = array( $b['n'] . ': základný zisk za jeden vlak so zlatom (€)', 0, 1000000, $b['vlak'] );
	}
	return $p;
}

function mytn_ban_riadok( $id ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_ban_tab() . ' WHERE bana = %s', $id ) ); // phpcs:ignore WordPress.DB
}

/** Má hráč túto baňu? */
function mytn_ban_ma( $uid, $id ) {
	$r = $uid > 0 ? mytn_ban_riadok( $id ) : null;
	return $r && (int) $r->user_id === (int) $uid;
}

/** Koľko nákladov zlata čaká v bani. */
function mytn_ban_zasoba( $r, $n ) {
	return max( 0, min( $n['zasoba'], intdiv( time() - (int) $r->od, $n['dopln'] * 3600 ) ) );
}

function mytn_ban_vykup( $r, $n ) {
	return (int) floor( $r->plat * $n['vykup'] / 100 );
}

/**
 * Vlak so zlatom je v cieli. Ak je zlato z kúpenej bane, majiteľ dostane zisk a rušňovodič príplatok k odmene.
 * Volá sa po overení príchodu misie. Skúšobné účty a hráči s podvodom nič nevyrobia. Vráti null alebo array( n názov, pr príplatok, moje, eur zisk majiteľa ).
 */
function mytn_ban_odviezol( $uid, $m, $dat, $eur ) {
	$vl = is_array( $dat ) ? (string) ( $dat['vl'] ?? '' ) : '';
	$o  = null;
	$L  = '' === $vl ? array() : array_keys( array_filter( MYTN_BANE, fn( $b ) => in_array( $vl, $b['misie'], true ) ) );
	foreach ( $L as $id ) { // jeden vlak môže viezť zlato z viacerých baní, príplatok sa im delí
		$x = mytn_ban_naklad( $uid, $m, $id, $eur / count( $L ), count( $L ) > 1 ? '-' . $id : '' );
		if ( $x && $o ) {
			$x = array( 'n' => $x['moje'] && $o['moje'] ? $o['n'] . ', ' . $x['n'] : ( $x['moje'] ? $x['n'] : $o['n'] ), 'pr' => $o['pr'] + $x['pr'], 'moje' => $o['moje'] || $x['moje'], 'eur' => $o['moje'] === $x['moje'] ? $o['eur'] + $x['eur'] : ( $x['moje'] ? $x['eur'] : $o['eur'] ) );
		}
		$o = $x ?: $o;
	}
	return $o;
}

/** Náklad z jednej bane: zaplatí majiteľovi a príplatok rušňovodičovi. $kl = prípona kľúča, keď vlak vezie z viacerých baní. */
function mytn_ban_naklad( $uid, $m, $id, $eur, $kl ) {
	global $wpdb;
	$r = ! mytn_cheat( $uid ) && ! in_array( (int) $uid, mytn_testeri(), true ) ? mytn_ban_riadok( $id ) : null;
	if ( ! $r ) {
		return null;
	}
	$n   = mytn_ban_nast();
	$now = time();
	$krk = $n['dopln'] * 3600;
	$e   = mytn_zivy( $n[ 'vlak_' . $id ], $uid, $r->user_id );
	$kde = MYTN_BANE[ $id ]['n'];
	// jeden náklad zo zásoby jedným príkazom, aby dva vlaky naraz nevzali ten istý; prázdna baňa nič neplatí
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_ban_tab() . ' SET od = GREATEST(od, %d) + %d, zar = zar + %d, vlaky = vlaky + 1 WHERE bana = %s AND user_id = %d AND od <= %d', $now - $n['zasoba'] * $krk, $krk, $e, $id, $r->user_id, $now - $krk ) ) ) { // phpcs:ignore WordPress.DB
		return null;
	}
	mytn_na_ucet( (int) $r->user_id, $e, 'bana', 'Odvezené zlato: ' . $kde, 'bana-' . (int) $m->id . $kl );
	$pr = (int) round( $eur * $n['jazdec'] / 100 );
	if ( ! mytn_na_ucet( $uid, $pr, 'jazda', 'Príplatok za zlato z bane hráča: ' . $kde, 'banaj-' . (int) $m->id . $kl ) ) {
		$pr = 0;
	}
	return array( 'n' => $kde, 'pr' => $pr, 'moje' => (int) $r->user_id === (int) $uid, 'eur' => $e );
}

/** Stav pre hráča: bane = všetky bane, ja = je moja, m = meno majiteľa ('' = voľná). */
function mytn_ban_stav( $uid ) {
	$n = mytn_ban_nast();
	$o = array();
	foreach ( MYTN_BANE as $id => $b ) {
		$r    = mytn_ban_riadok( $id );
		$ja   = $r && (int) $r->user_id === (int) $uid;
		$z    = $r ? mytn_ban_zasoba( $r, $n ) : 0;
		$krk  = $n['dopln'] * 3600;
		$o[]  = array( 'id' => $id, 'n' => $b['n'], 'st' => $b['st'], 'zel' => $b['zel'], 'odkial' => $b['odkial'], 'lo' => $b['lo'], 'la' => $b['la'], 'cena' => $n[ 'cena_' . $id ], 'vlak' => $n[ 'vlak_' . $id ], 'ja' => $ja, 'm' => $r ? ( mytn_poz_meno( (int) $r->user_id ) ?: 'Hráč' ) : '', 'z' => $z )
			+ ( $ja ? array( 'plat' => (int) $r->plat, 'zar' => (int) $r->zar, 'vlaky' => (int) $r->vlaky, 'vykup' => mytn_ban_vykup( $r, $n ), 'dalsi' => $z < $n['zasoba'] ? $krk - ( time() - (int) $r->od ) % $krk : 0 ) : array() );
	}
	return array( 'bane' => $o, 'zap' => $n['zap'], 'zasoba' => $n['zasoba'], 'dopln' => $n['dopln'], 'jazdec' => $n['jazdec'], 'vykup' => $n['vykup'] );
}

function mytn_ban_zmaz( $r ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_ban_tab() . ' WHERE bana = %s AND user_id = %d', $r->bana, $r->user_id ) ); // phpcs:ignore WordPress.DB
}

function mytn_ban_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$id  = is_string( $in['bana'] ?? null ) ? $in['bana'] : '';
	$e   = (int) ( $in['cena'] ?? -1 );
	$n   = mytn_ban_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'bana', $x, array( 'status' => $s ) );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	$ok  = fn() => mytn_ban_stav( $uid ) + array( 'profil' => mytn_profil( $uid ) );
	if ( 'stav' === $a ) {
		return mytn_ban_stav( $uid );
	}
	if ( ! isset( MYTN_BANE[ $id ] ) ) {
		return $zle( 'Táto baňa nie je v ponuke.', 400 );
	}
	$men = MYTN_BANE[ $id ]['n'];
	if ( 'kup' === $a ) {
		if ( ! $n['zap'] ) {
			return $zle( 'Kupovanie baní je teraz vypnuté. To, čo máš, ostáva a zarába ďalej.' );
		}
		if ( $e !== $n[ 'cena_' . $id ] ) {
			return $zle( 'Baňa stojí ' . $eur( $n[ 'cena_' . $id ] ) . '. Potvrď kúpu znova.' );
		}
		if ( mytn_profil( $uid )['peniaze'] < $e ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$now = time();
		$sql = $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_ban_tab() . ' (bana, user_id, plat, cas, od) VALUES (%s, %d, %d, %d, %d)', $id, $uid, $e, $now, $now - $n['zasoba'] * $n['dopln'] * 3600 );
		$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		if ( false === $ok1 ) { // tabuľka po vydaní nevznikla
			mytn_bane_install();
			$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		}
		$r = mytn_ban_riadok( $id );
		if ( 1 !== (int) $ok1 ) {
			return $r ? $zle( (int) $r->user_id === $uid ? 'Táto baňa je už tvoja.' : 'Túto baňu už má iný hráč, nič sme ti nestrhli.' ) : $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
		}
		if ( ! mytn_zaplat( $uid, $e, 'bana', 'Kúpa bane: ' . $men ) ) {
			mytn_ban_zmaz( $r );
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		return $ok();
	}
	if ( 'predaj' === $a ) {
		$r = mytn_ban_riadok( $id );
		if ( ! $r || (int) $r->user_id !== $uid ) {
			return $zle( 'Táto baňa ti nepatrí.' );
		}
		if ( mytn_ban_vykup( $r, $n ) !== $e ) {
			return $zle( 'Za baňu dostaneš ' . $eur( mytn_ban_vykup( $r, $n ) ) . '. Potvrď predaj znova.' );
		}
		if ( mytn_ban_zmaz( $r ) ) {
			mytn_na_ucet( $uid, $e, 'bana', 'Predaj bane: ' . $men );
		}
		return $ok();
	}
	return $zle( 'Neznáma akcia.', 400 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/bane', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_ban_rest' ) ) );
} );

add_action( 'deleted_user', function ( $uid ) { // baňa zmazaného hráča je znova voľná
	global $wpdb;
	$wpdb->delete( mytn_ban_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

// ---------------------------------------------------------------- správca

/** Kúpené bane pre administráciu: bana, user_id, plat, cas (sekundy), zar, vlaky. */
function mytn_ban_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT bana, user_id, plat, cas, zar, vlaky FROM ' . mytn_ban_tab() . ' ORDER BY bana' ); // phpcs:ignore WordPress.DB
}

/** Prevedie baňu na iného hráča bez platby. */
function mytn_ban_admin_prevod( $id, $komu ) {
	global $wpdb;
	if ( $komu < 1 || ! get_userdata( $komu ) ) {
		return false;
	}
	mytn_profil_zaloz( $komu );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_ban_tab() . ' SET user_id = %d WHERE bana = %s AND user_id <> %d', $komu, $id, $komu ) ); // phpcs:ignore WordPress.DB
}

/** Zoberie baňu; s náhradou majiteľ dostane, čo zaplatil. Vráti array( podarilo sa, vrátené € ). */
function mytn_ban_admin_odober( $id, $nahrada ) {
	$r = mytn_ban_riadok( $id );
	if ( ! $r || ! mytn_ban_zmaz( $r ) ) {
		return array( false, 0 );
	}
	$e = $nahrada ? (int) $r->plat : 0;
	mytn_na_ucet( (int) $r->user_id, $e, 'bana', 'Náhrada za baňu od správcu: ' . ( MYTN_BANE[ $id ]['n'] ?? $id ) );
	return array( true, $e );
}

add_action( 'admin_post_mytn_ban_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_ban_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1 );
	foreach ( mytn_ban_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_bane_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

/** Zlaté bane na stránke Stavby hráčov: vypínač, ceny, zisk a zásoba. */
function mytn_admin_bane() {
	$n = mytn_ban_nast();
	?>
		<h2>Zlaté bane</h2>
		<p>Každú baňu môže mať jeden hráč. Zarobí za každý vlak, ktorý jej zlato dovezie do cieľa.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_ban_nast">
			<?php wp_nonce_field( 'mytn_ban_nast' ); ?>
			<p><label><input type="checkbox" name="zap" value="1" <?php checked( $n['zap'] ); ?>> Hráči môžu kupovať bane. Po vypnutí im kúpené ostanú a zarábajú ďalej.</label></p>
			<table class="form-table">
				<?php foreach ( mytn_ban_polia() as $k => $q ) : ?>
				<tr><th><label for="b_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="b_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Uložiť bane' ); ?>
		</form>
	<?php
}
