<?php
/**
 * My Trains: areál Dopravného úradu v Bratislave na kúpu. Úrad si môže kúpiť viac hráčov, každý za plnú cenu.
 * Sám nezarába. Kto ho vlastní, môže pracovať ako policajt (includes/policia.php) a hrať policajné misie (includes/policia-misie.php), zar je to, čo pri tom zarobil.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Železničná časť úradu sídli na Prístavnej 10. Poloha: © prispievatelia OpenStreetMap. Cenu schválil majiteľ. */
const MYTN_URAD       = array(
	'bratislava' => array( 'n' => 'Dopravný úrad Bratislava', 'st' => 'Bratislava hlavná stanica', 'lo' => 17.12943, 'la' => 48.13884, 'cena' => 2500000 ),
);
const MYTN_URAD_CISLA = array( 'vykup' => array( 'Pri predaji sa vráti (%)', 0, 100, 80 ) );

function mytn_ur_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_urad';
}

function mytn_urad_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_ur_tab();
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE $t (
  urad varchar(20) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  zar bigint(20) NOT NULL DEFAULT 0,
  dni int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (urad,user_id),
  KEY hrac (user_id)
) $c;" );
}

function mytn_ur_polia() {
	$p = MYTN_URAD_CISLA;
	foreach ( MYTN_URAD as $id => $b ) {
		$p[ 'cena_' . $id ] = array( $b['n'] . ': cena (€)', 1, 100000000, $b['cena'] );
	}
	return $p + ( defined( 'MYTN_POL_CISLA' ) ? MYTN_POL_CISLA : array() ); // odmeny a pokuty policajta
}

function mytn_ur_nast() {
	$o = get_option( 'mytn_urad_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ) );
	foreach ( mytn_ur_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

function mytn_ur_riadok( $id, $uid ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_ur_tab() . ' WHERE urad = %s AND user_id = %d', $id, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Kúpené areály od najstaršieho majiteľa: urad, user_id, plat, cas (sekundy), zar, dni (počet kontrol a vyšetrení). Číta ich aj administrácia, karta hráča a rebríček. */
function mytn_ur_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_ur_tab() . ' ORDER BY urad, cas, user_id' ); // phpcs:ignore WordPress.DB
}

function mytn_ur_vykup( $r, $n ) {
	return (int) floor( $r->plat * $n['vykup'] / 100 );
}

// ---------------------------------------------------------------- hra

/** Stav pre hráča: p = areály; ja = je môj, v = majitelia [ meno, som to ja ], praca = koľko kontrol a vyšetrení majiteľ urobil. */
function mytn_ur_stav( $uid ) {
	$n = mytn_ur_nast();
	$o = array();
	$R = mytn_ur_prehlad();
	foreach ( MYTN_URAD as $id => $b ) {
		$V   = array_values( array_filter( $R, fn( $q ) => $q->urad === $id ) );
		$r   = current( array_filter( $V, fn( $q ) => (int) $q->user_id === (int) $uid ) );
		$o[] = array( 'id' => $id, 'n' => $b['n'], 'st' => $b['st'], 'lo' => $b['lo'], 'la' => $b['la'], 'cena' => $n[ 'cena_' . $id ], 'ja' => (bool) $r, 'v' => mytn_biz_majitelia( array_column( $V, 'user_id' ), $uid ) )
			+ ( $r ? array( 'plat' => (int) $r->plat, 'zar' => (int) $r->zar, 'praca' => (int) $r->dni, 'vykup' => mytn_ur_vykup( $r, $n ) ) : array() );
	}
	return array( 'p' => $o, 'zap' => $n['zap'], 'vykup' => $n['vykup'] ) + ( function_exists( 'mytn_pol_cennik' ) ? array( 'prac' => mytn_pol_cennik() ) : array() );
}

/** Vlastní hráč aspoň jeden areál? Od toho závisí práca policajta. */
function mytn_urad_ma( $uid ) {
	global $wpdb;
	return $uid > 0 && (bool) $wpdb->get_var( $wpdb->prepare( 'SELECT 1 FROM ' . mytn_ur_tab() . ' WHERE user_id = %d LIMIT 1', $uid ) ); // phpcs:ignore WordPress.DB
}

/** Pripočíta majiteľovi zárobok z policajnej práce, na karte je vidno, koľko úrad priniesol. */
function mytn_urad_zarobil( $uid, $eur ) {
	global $wpdb;
	$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_ur_tab() . ' SET zar = zar + %d, dni = dni + 1 WHERE user_id = %d', $eur, $uid ) ); // phpcs:ignore WordPress.DB
}

function mytn_ur_zmaz( $r ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_ur_tab() . ' WHERE urad = %s AND user_id = %d', $r->urad, $r->user_id ) ); // phpcs:ignore WordPress.DB
}

function mytn_ur_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$id  = is_string( $in['urad'] ?? null ) ? $in['urad'] : '';
	$e   = (int) ( $in['cena'] ?? -1 );
	$n   = mytn_ur_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'urad', $x, array( 'status' => $s ) );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	$ok  = fn() => mytn_ur_stav( $uid ) + array( 'profil' => mytn_profil( $uid ) );
	if ( 'stav' === $a ) {
		return mytn_ur_stav( $uid );
	}
	if ( ! isset( MYTN_URAD[ $id ] ) ) {
		return $zle( 'Tento areál nie je v ponuke.', 400 );
	}
	$men = MYTN_URAD[ $id ]['n'];
	if ( 'kup' === $a ) {
		if ( ! $n['zap'] ) {
			return $zle( 'Kupovanie úradu je teraz vypnuté. Kto ho má, policajtom ostáva.' );
		}
		if ( $e !== $n[ 'cena_' . $id ] ) {
			return $zle( $men . ' stojí ' . $eur( $n[ 'cena_' . $id ] ) . '. Potvrď kúpu znova.' );
		}
		if ( mytn_profil( $uid )['peniaze'] < $e ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$sql = $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_ur_tab() . ' (urad, user_id, plat, cas) VALUES (%s, %d, %d, %d)', $id, $uid, $e, time() );
		$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		if ( 1 !== (int) $ok1 && ! mytn_ur_riadok( $id, $uid ) ) { // tabuľka po vydaní nevznikla
			mytn_urad_install();
			$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		}
		$r = mytn_ur_riadok( $id, $uid );
		if ( 1 !== (int) $ok1 ) {
			return $r ? $zle( 'Tento areál je už tvoj.' ) : $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
		}
		if ( ! mytn_zaplat( $uid, $e, 'urad', 'Kúpa: ' . $men ) ) {
			mytn_ur_zmaz( $r );
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		return $ok();
	}
	if ( 'predaj' === $a ) {
		$r = mytn_ur_riadok( $id, $uid );
		if ( ! $r ) {
			return $zle( 'Tento areál ti nepatrí.' );
		}
		if ( mytn_ur_vykup( $r, $n ) !== $e ) {
			return $zle( 'Za areál dostaneš ' . $eur( mytn_ur_vykup( $r, $n ) ) . '. Potvrď predaj znova.' );
		}
		if ( mytn_ur_zmaz( $r ) ) {
			mytn_na_ucet( $uid, $e, 'urad', 'Predaj: ' . $men );
		}
		return $ok();
	}
	return $zle( 'Neznáma akcia.', 400 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/urad', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_ur_rest' ) ) );
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( mytn_ur_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

// ---------------------------------------------------------------- obchod medzi hráčmi (includes/obchod.php)

/** Areál sa predáva vcelku. Presun beží v transakcii obchodu, preto tu žiadna nie je. Od predaja sa zárobok počíta novému majiteľovi od nuly. */
add_filter( 'mytn_obchod_druhy', function ( $D ) {
	$D['urad'] = array(
		'n'       => 'Dopravný úrad',
		'pct'     => 0,
		'majetok' => function ( $uid, $star ) {
			$n = mytn_ur_nast();
			return array_map( fn( $r ) => array( 'vec' => $r->urad, 'n' => MYTN_URAD[ $r->urad ]['n'], 'ks' => 1, 'hodnota' => $n[ 'cena_' . $r->urad ], 'nie' => (int) $r->cas <= $star ? '' : 'Areál máš krátko, predať inému hráčovi ho môžeš neskôr.' ), array_values( array_filter( mytn_ur_prehlad(), fn( $r ) => (int) $r->user_id === (int) $uid && isset( MYTN_URAD[ $r->urad ] ) ) ) );
		},
		'miesto'  => fn( $vec, $ks, $uid ) => ! isset( MYTN_URAD[ $vec ] ) || 1 !== (int) $ks ? 'Tento areál nie je v ponuke.' : ( mytn_ur_riadok( $vec, $uid ) ? 'Kupujúci už tento areál má.' : '' ),
		'presun'  => function ( $vec, $ks, $od, $komu, $star ) {
			global $wpdb;
			return 1 === (int) $ks && 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE IGNORE ' . mytn_ur_tab() . ' SET user_id = %d, cas = %d, zar = 0, dni = 0 WHERE urad = %s AND user_id = %d AND cas <= %d', $komu, time(), $vec, $od, $star ) ); // phpcs:ignore WordPress.DB
		},
	);
	return $D;
} );

// ---------------------------------------------------------------- správca

/** Prevedie areál na iného hráča bez platby. Kto ho už má, druhýkrát ho nedostane. */
function mytn_ur_admin_prevod( $id, $od, $komu ) {
	global $wpdb;
	if ( $komu < 1 || $komu === $od || ! get_userdata( $komu ) || mytn_ur_riadok( $id, $komu ) ) {
		return false;
	}
	mytn_profil_zaloz( $komu );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_ur_tab() . ' SET user_id = %d, cas = %d, zar = 0, dni = 0 WHERE urad = %s AND user_id = %d', $komu, time(), $id, $od ) ); // phpcs:ignore WordPress.DB
}

/** Zoberie areál hráčovi; s náhradou dostane, čo zaplatil. Vráti array( podarilo sa, vrátené € ). */
function mytn_ur_admin_odober( $id, $od, $nahrada ) {
	$r = mytn_ur_riadok( $id, $od );
	if ( ! $r || ! mytn_ur_zmaz( $r ) ) {
		return array( false, 0 );
	}
	$e = $nahrada ? (int) $r->plat : 0;
	mytn_na_ucet( (int) $r->user_id, $e, 'urad', 'Náhrada od správcu: ' . ( MYTN_URAD[ $id ]['n'] ?? $id ) );
	return array( true, $e );
}

add_action( 'admin_post_mytn_ur_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_ur_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1 );
	foreach ( mytn_ur_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_urad_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

/** Dopravný úrad na stránke Stavby hráčov: vypínač a cena. */
function mytn_admin_urad() {
	$n = mytn_ur_nast();
	?>
		<h2>Dopravný úrad v Bratislave</h2>
		<p>Areál si môže kúpiť viac hráčov, každý za plnú cenu. Sám nezarába. Majiteľ môže v hre pracovať ako policajt: cestuje zadarmo, kontroluje rušňovodičov, sprievodcov a cestujúcich, rieši konflikty, vyšetruje nehody a hrá policajné misie.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_ur_nast">
			<?php wp_nonce_field( 'mytn_ur_nast' ); ?>
			<p><label><input type="checkbox" name="zap" value="1" <?php checked( $n['zap'] ); ?>> Hráči môžu kupovať areál. Po vypnutí im kúpený ostane a policajtmi sú ďalej.</label></p>
			<table class="form-table">
				<?php foreach ( mytn_ur_polia() as $k => $q ) : ?>
				<tr><th><label for="ur_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="ur_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Uložiť úrad' ); ?>
		</form>
	<?php
	mytn_admin_pol_zbran();
	mytn_admin_pol_pokuty();
}
