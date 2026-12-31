<?php
/**
 * My Trains: skutočné rušňové depá na kúpu. To isté depo si môže kúpiť viac hráčov, každý za plnú cenu. Depo nezarába: kto ho má, začína voľnú jazdu priamo z jeho haly ( src/vyjazd.js ).
 * Kupuje sa celé depo v stanici so všetkými halami. Depo s vlastným menom ( d ) nie je v stanici, lr = 1 je len pre rušne bez vozňov. Zoznam je v data/depa-predaj.json ( tools/depa-predaj.py ), kľúč depa sa nesmie zmeniť.
 * Pozemky hráčov ( druh depo ) sú v includes/pozemky.php a s týmto nesúvisia. Misie, výcvik a začiatok v stanici kúpené depo nepotrebujú.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_RDEPO_VYKUP = 80; // % ceny pri predaji

/** kľúč => n názov, st stanica, lo, la, hal počet hál, kol koľají v halách, m2 plocha, rz rozchod, cena */
function mytn_rdepa() {
	static $D = null;
	if ( null === $D ) {
		$f = MYTN_DIR . 'data/depa-predaj.json';
		$D = is_file( $f ) ? json_decode( file_get_contents( $f ), true ) : array(); // phpcs:ignore WordPress.WP.AlternativeFunctions
		$D = is_array( $D ) ? $D : array();
	}
	return $D;
}

function mytn_rdp_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_rdepa';
}

function mytn_rdepa_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_rdp_tab();
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE $t (
  rdepo varchar(20) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  zar bigint(20) NOT NULL DEFAULT 0,
  PRIMARY KEY  (rdepo,user_id),
  KEY hrac (user_id)
) $c;" );
}

function mytn_rdp_polia() {
	$p = array( 'vykup' => array( 'Pri predaji sa vráti (%)', 0, 100, MYTN_RDEPO_VYKUP ) );
	foreach ( mytn_rdepa() as $id => $b ) {
		$p[ 'cena_' . $id ] = array( $b['n'] . ': cena (€)', 1, 100000000, $b['cena'] );
	}
	return $p;
}

/** zap = depá sa dajú kupovať, zamok = voľná jazda sa z haly začne len v kúpenom depe */
function mytn_rdp_nast() {
	$o = get_option( 'mytn_rdepa_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ), 'zamok' => (int) ( $o['zamok'] ?? 1 ) );
	foreach ( mytn_rdp_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

function mytn_rdp_riadok( $id, $uid ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_rdp_tab() . ' WHERE rdepo = %s AND user_id = %d', $id, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Kúpené depá od najstaršieho majiteľa: rdepo, user_id, plat, cas (sekundy), zar (vždy 0). Číta ich aj administrácia, karta hráča a rebríček. */
function mytn_rdp_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_rdp_tab() . ' ORDER BY rdepo, cas, user_id' ); // phpcs:ignore WordPress.DB
}

function mytn_rdp_vykup( $r, $n ) {
	return (int) floor( $r->plat * $n['vykup'] / 100 );
}

/** Pre hru: zamok a mená dep hráča ( stanica alebo vlastné meno d ). Neprihlásený ( 0 ) nemá žiadne. */
function mytn_rdp_cfg( $uid ) {
	global $wpdb;
	$D = mytn_rdepa();
	$M = $uid ? (array) $wpdb->get_col( $wpdb->prepare( 'SELECT rdepo FROM ' . mytn_rdp_tab() . ' WHERE user_id = %d', $uid ) ) : array(); // phpcs:ignore WordPress.DB
	return array( 'zamok' => mytn_rdp_nast()['zamok'], 'moje' => array_values( array_filter( array_map( fn( $id ) => $D[ $id ]['d'] ?? $D[ $id ]['st'] ?? '', $M ) ) ) );
}

/** Stav pre hráča: p = depá; ja = je moje, v = majitelia [ meno, som to ja ]; cfg = to isté, čo dostane hra pri načítaní. */
function mytn_rdp_stav( $uid ) {
	$n = mytn_rdp_nast();
	$K = array();
	foreach ( mytn_rdp_prehlad() as $r ) {
		$K[ $r->rdepo ][] = $r;
	}
	$mis = mytn_mj_karty(); // čo kúpa odomkne
	$o = array();
	foreach ( mytn_rdepa() as $id => $b ) {
		$V   = $K[ $id ] ?? array();
		$r   = current( array_filter( $V, fn( $q ) => (int) $q->user_id === (int) $uid ) );
		$o[] = array( 'id' => $id, 'cena' => $n[ 'cena_' . $id ], 'ja' => (bool) $r, 'v' => mytn_biz_majitelia( array_column( $V, 'user_id' ), $uid ) ) + ( $r ? array( 'plat' => (int) $r->plat, 'vykup' => mytn_rdp_vykup( $r, $n ) ) : array() ) + ( isset( $mis[ 'rdepo:' . $id ] ) ? array( 'misie' => $mis[ 'rdepo:' . $id ] ) : array() ) + $b;
	}
	return array( 'p' => $o, 'zap' => $n['zap'], 'zamok' => $n['zamok'], 'vykup' => $n['vykup'], 'cfg' => mytn_rdp_cfg( $uid ) );
}

function mytn_rdp_zmaz( $r ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_rdp_tab() . ' WHERE rdepo = %s AND user_id = %d', $r->rdepo, $r->user_id ) ); // phpcs:ignore WordPress.DB
}

function mytn_rdp_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$id  = is_string( $in['rdepo'] ?? null ) ? $in['rdepo'] : '';
	$e   = (int) ( $in['cena'] ?? -1 );
	$n   = mytn_rdp_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'rdepo', $x, array( 'status' => $s ) );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	$ok  = fn() => mytn_rdp_stav( $uid ) + array( 'profil' => mytn_profil( $uid ) ) + mytn_mj_ponuka( $uid ); // kúpa odomkne misie, predaj ich skryje
	if ( 'stav' === $a ) {
		return mytn_rdp_stav( $uid );
	}
	if ( ! isset( mytn_rdepa()[ $id ] ) ) {
		return $zle( 'Toto depo nie je v ponuke.', 400 );
	}
	$men = mytn_rdepa()[ $id ]['n'];
	if ( 'kup' === $a ) {
		if ( ! $n['zap'] ) {
			return $zle( 'Kupovanie dep je teraz vypnuté. To, čo máš, ti ostáva.' );
		}
		if ( $e !== $n[ 'cena_' . $id ] ) {
			return $zle( $men . ' stojí ' . $eur( $n[ 'cena_' . $id ] ) . '. Potvrď kúpu znova.' );
		}
		if ( mytn_profil( $uid )['peniaze'] < $e ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$sql = $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_rdp_tab() . ' (rdepo, user_id, plat, cas) VALUES (%s, %d, %d, %d)', $id, $uid, $e, time() );
		$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		if ( 1 !== (int) $ok1 && ! mytn_rdp_riadok( $id, $uid ) ) { // tabuľka po vydaní nevznikla
			mytn_rdepa_install();
			$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		}
		$r = mytn_rdp_riadok( $id, $uid );
		if ( 1 !== (int) $ok1 ) {
			return $r ? $zle( 'Toto depo je už tvoje.' ) : $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
		}
		if ( ! mytn_zaplat( $uid, $e, 'rdepo', 'Kúpa: ' . $men ) ) {
			mytn_rdp_zmaz( $r );
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		return $ok();
	}
	if ( 'predaj' === $a ) {
		$r = mytn_rdp_riadok( $id, $uid );
		if ( ! $r ) {
			return $zle( 'Toto depo ti nepatrí.' );
		}
		if ( mytn_rdp_vykup( $r, $n ) !== $e ) {
			return $zle( 'Za depo dostaneš ' . $eur( mytn_rdp_vykup( $r, $n ) ) . '. Potvrď predaj znova.' );
		}
		if ( mytn_rdp_zmaz( $r ) ) {
			mytn_na_ucet( $uid, $e, 'rdepo', 'Predaj: ' . $men );
		}
		return $ok();
	}
	return $zle( 'Neznáma akcia.', 400 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/rdepa', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_rdp_rest' ) ) );
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( mytn_rdp_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

// ---------------------------------------------------------------- obchod medzi hráčmi (includes/obchod.php)

/** Depo sa predáva vcelku. Presun beží v transakcii obchodu, preto tu žiadna nie je. */
add_filter( 'mytn_obchod_druhy', function ( $D ) {
	$D['rdepo'] = array(
		'n'       => 'Rušňové depá',
		'pct'     => 0,
		'majetok' => function ( $uid, $star ) {
			$n = mytn_rdp_nast();
			$B = mytn_rdepa();
			return array_map( fn( $r ) => array( 'vec' => $r->rdepo, 'n' => $B[ $r->rdepo ]['n'], 'ks' => 1, 'hodnota' => $n[ 'cena_' . $r->rdepo ], 'nie' => (int) $r->cas <= $star ? '' : 'Depo máš krátko, predať inému hráčovi ho môžeš neskôr.' ), array_values( array_filter( mytn_rdp_prehlad(), fn( $r ) => (int) $r->user_id === (int) $uid && isset( $B[ $r->rdepo ] ) ) ) );
		},
		'miesto'  => fn( $vec, $ks, $uid ) => ! isset( mytn_rdepa()[ $vec ] ) || 1 !== (int) $ks ? 'Toto depo nie je v ponuke.' : ( mytn_rdp_riadok( $vec, $uid ) ? 'Kupujúci už toto depo má.' : '' ),
		'presun'  => function ( $vec, $ks, $od, $komu, $star ) {
			global $wpdb;
			return 1 === (int) $ks && 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE IGNORE ' . mytn_rdp_tab() . ' SET user_id = %d, cas = %d WHERE rdepo = %s AND user_id = %d AND cas <= %d', $komu, time(), $vec, $od, $star ) ); // phpcs:ignore WordPress.DB
		},
	);
	return $D;
} );

// ---------------------------------------------------------------- správca

/** Prevedie depo na iného hráča bez platby. Kto ho už má, druhýkrát ho nedostane. */
function mytn_rdp_admin_prevod( $id, $od, $komu ) {
	global $wpdb;
	if ( $komu < 1 || $komu === $od || ! get_userdata( $komu ) || mytn_rdp_riadok( $id, $komu ) ) {
		return false;
	}
	mytn_profil_zaloz( $komu );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_rdp_tab() . ' SET user_id = %d, cas = %d WHERE rdepo = %s AND user_id = %d', $komu, time(), $id, $od ) ); // phpcs:ignore WordPress.DB
}

/** Zoberie depo hráčovi; s náhradou dostane, čo zaplatil. Vráti array( podarilo sa, vrátené € ). */
function mytn_rdp_admin_odober( $id, $od, $nahrada ) {
	$r = mytn_rdp_riadok( $id, $od );
	if ( ! $r || ! mytn_rdp_zmaz( $r ) ) {
		return array( false, 0 );
	}
	$e = $nahrada ? (int) $r->plat : 0;
	mytn_na_ucet( (int) $r->user_id, $e, 'rdepo', 'Náhrada od správcu: ' . ( mytn_rdepa()[ $id ]['n'] ?? $id ) );
	return array( true, $e );
}

add_action( 'admin_post_mytn_rdp_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_rdp_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1, 'zamok' => empty( $_POST['zamok'] ) ? 0 : 1 );
	foreach ( mytn_rdp_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_rdepa_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

/** Rušňové depá na stránke Stavby hráčov: vypínače a ceny. */
function mytn_admin_rdepa() {
	$n = mytn_rdp_nast();
	?>
		<h2>Rušňové depá</h2>
		<p>Skutočné depá v staniciach. To isté depo môže mať viac hráčov, každý platí plnú cenu. Depo nezarába, majiteľ z neho môže začať voľnú jazdu.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_rdp_nast">
			<?php wp_nonce_field( 'mytn_rdp_nast' ); ?>
			<p><label><input type="checkbox" name="zap" value="1" <?php checked( $n['zap'] ); ?>> Hráči môžu kupovať depá. Po vypnutí im kúpené ostanú.</label></p>
			<p><label><input type="checkbox" name="zamok" value="1" <?php checked( $n['zamok'] ); ?>> Voľná jazda sa dá začať len z kúpeného depa. Po vypnutí ju z každého depa začne ktokoľvek, aj neprihlásený.</label></p>
			<table class="form-table">
				<?php foreach ( mytn_rdp_polia() as $k => $q ) : ?>
				<tr><th><label for="rd_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="rd_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Uložiť depá' ); ?>
		</form>
	<?php
}
