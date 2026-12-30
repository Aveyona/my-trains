<?php
/**
 * My Trains: kúpele Korytnica na kúpu. Kúpiť si ich môže každý hráč raz, každý má vlastný zárobok. Kúpa otvorí Korytničku a jej misie (includes/korytnica.php) a daruje parný rušeň.
 * Zarábajú len jazdy majiteľa po celej trati: vlak s minerálnou vodou z kúpeľov do Ružomberka a osobný vlak s hosťami z Ružomberka do kúpeľov, z každého druhu najviac `denne` za deň.
 * Keď sa vo vlaku vezie iný živý hráč, suma je vyššia (mytn_zivy v includes/biznis.php). Kým je Korytnička vypnutá, hráč kúpele nevidí a kúpiť ich nemôže.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_KUP_ST    = 'Korytnica kúpele';
const MYTN_KUP_RK    = 'Ružomberok, Korytnička';
const MYTN_KUP_MIEST = array( 'korytnica' => array( 'n' => 'Kúpele Korytnica', 'st' => MYTN_KUP_ST, 'lo' => 19.2869, 'la' => 48.8894 ) );
/** druh jazdy => názov, druh misie, tovar, odkiaľ, kam, vozne */
const MYTN_KUP_JAZDY = array(
	'voda'   => array( 'Vlak s minerálnou vodou', 'naklad', 'minerálna voda', MYTN_KUP_ST, MYTN_KUP_RK, 'KOZ' ),
	'hostia' => array( 'Vlak s hosťami', 'osobak', '', MYTN_KUP_RK, MYTN_KUP_ST, 'KOB|KBA' ),
);
/** nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_KUP_CISLA = array(
	'cena'   => array( 'Cena kúpeľov (€)', 1, 100000000, 500000 ),
	'voda'   => array( 'Zisk za vlak s minerálnou vodou (€)', 0, 1000000, 4500 ),
	'hostia' => array( 'Zisk za vlak s hosťami (€)', 0, 1000000, 1500 ),
	'denne'  => array( 'Koľko vlakov z každého druhu zarobí za deň', 1, 100, 3 ),
	'vykup'  => array( 'Pri predaji sa vráti (%)', 0, 100, 50 ),
);

function mytn_kup_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_kupele';
}

/** voda a hostia = koľko vlakov dnes zarobilo, platí pre deň v stĺpci den. */
function mytn_kupele_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( 'CREATE TABLE ' . mytn_kup_tab() . " (
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  den varchar(10) NOT NULL DEFAULT '',
  voda int(11) NOT NULL DEFAULT 0,
  hostia int(11) NOT NULL DEFAULT 0,
  zar bigint(20) NOT NULL DEFAULT 0,
  vlaky int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (user_id)
) {$wpdb->get_charset_collate()};" );
}

function mytn_kup_nast() {
	$o = get_option( 'mytn_kupele_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array();
	foreach ( MYTN_KUP_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

/** Pozná hra trať? Bez nej by hráč kúpil niečo, čo sa nedá použiť. */
function mytn_kup_trat() {
	return mytn_stanica_index( MYTN_KUP_ST ) >= 0 && mytn_stanica_index( MYTN_KUP_RK ) >= 0;
}

/** Sú kúpele v ponuke pre hráčov? */
function mytn_kup_zap() {
	return function_exists( 'mytn_korytnica_zap' ) && mytn_korytnica_zap() && mytn_kup_trat();
}

function mytn_kup_riadok( $uid ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_kup_tab() . ' WHERE user_id = %d', $uid ) ); // phpcs:ignore WordPress.DB
}

function mytn_kup_vykup( $r, $n ) {
	return (int) floor( $r->plat * $n['vykup'] / 100 );
}

function mytn_kup_dnes() {
	return mytn_ms_datum( mytn_polnoc() );
}

/** Vlastníctvo pre misie a trať (mytn_korytnica_ma v includes/korytnica.php). */
add_filter( 'mytn_korytnica_ma', fn( $ma, $uid ) => $ma || (bool) mytn_kup_riadok( $uid ), 10, 2 );

// ---------------------------------------------------------------- jazdy

/** Ktorý druh jazdy to je, alebo ''. $z a $c = poradie stanice v sieti. */
function mytn_kup_druh( $druh, $co, $z, $c ) {
	$s = mytn_stanice_siet();
	foreach ( MYTN_KUP_JAZDY as $k => $j ) {
		if ( $j[1] === $druh && ( '' === $j[2] || $j[2] === $co ) && ( $s[ $z ][0] ?? '' ) === $j[3] && ( $s[ $c ][0] ?? '' ) === $j[4] ) {
			return $k;
		}
	}
	return '';
}

/** Údaj do misie pri prijatí. Volá mytn_misia_rest( prijat ). */
function mytn_kup_misia( $druh, $co, $z, $c ) {
	$k = mytn_kup_druh( $druh, $co, $z, $c );
	return $k ? array( 'kk' => $k ) : array();
}

/** Vezie sa vo vlaku hráča iný živý hráč? Buď nastúpil z mapy, alebo je to druhý z dvojice; výpravca a posunovač ostávajú v stanici. Volá sa pred odmenou dvojice, tá dvojicu vynuluje. */
function mytn_kup_zivy( $uid, $now ) {
	global $wpdb;
	$L = array();
	foreach ( mytn_vezie_vsetci( $now ) as $u => $d ) {
		if ( 'h' . (int) $uid === $d['k'] ) {
			$L[] = (int) $u;
		}
	}
	$s = mytn_spol( (int) $uid, $now );
	if ( $s && ! in_array( $s['rola'], array( 'vypravca', 'posunovac' ), true ) && $wpdb->get_var( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $s['s'], $now - 40000 ) ) ) { // phpcs:ignore WordPress.DB
		$L[] = (int) $s['s'];
	}
	foreach ( array_diff( array_unique( $L ), array( (int) $uid ), mytn_testeri() ) as $u ) {
		if ( ! mytn_cheat( $u ) ) {
			return $u;
		}
	}
	return 0;
}

/** Dokončená misia majiteľa. $hotova = nakládka aj vykládka sú dokončené, $ziv = mytn_kup_zivy(). Vráti null alebo array( n názov, eur, ziv, kolko dnes, z najviac ); eur 0 = dnešný počet je vyčerpaný. */
function mytn_kup_odviezol( $uid, $m, $dat, $hotova, $ziv ) {
	global $wpdb;
	$k = is_array( $dat ) ? ( $dat['kk'] ?? '' ) : '';
	$j = is_string( $k ) ? ( MYTN_KUP_JAZDY[ $k ] ?? null ) : null;
	if ( ! $j || ( 'naklad' === $j[1] && ! $hotova ) || ! mytn_kup_zap() || mytn_cheat( $uid ) || in_array( (int) $uid, mytn_testeri(), true ) || ! mytn_kup_riadok( $uid ) ) {
		return null;
	}
	$p = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ), true ); // phpcs:ignore WordPress.DB
	if ( ! preg_grep( '/^(' . $j[5] . ')/', array_filter( (array) ( $p['voz'] ?? array() ), 'is_string' ) ) ) {
		return null; // vo vlaku nie je správny vozeň
	}
	$n = mytn_kup_nast();
	$e = mytn_zivy( $n[ $k ], $ziv ? $ziv : $uid, $uid );
	$d = mytn_kup_dnes();
	// počítadlo dňa jedným príkazom; den je posledný, lebo MySQL priraďuje zľava doprava. $k je len voda alebo hostia
	$i = $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_kup_tab() . " SET voda = CASE WHEN den = %s THEN voda ELSE 0 END + %d, hostia = CASE WHEN den = %s THEN hostia ELSE 0 END + %d, zar = zar + %d, vlaky = vlaky + 1, den = %s WHERE user_id = %d AND (den <> %s OR $k < %d)", $d, 'voda' === $k ? 1 : 0, $d, 'hostia' === $k ? 1 : 0, $e, $d, $uid, $d, $n['denne'] ) ); // phpcs:ignore WordPress.DB
	if ( 1 !== (int) $i ) {
		return array( 'n' => $j[0], 'eur' => 0, 'ziv' => 0, 'kolko' => $n['denne'], 'z' => $n['denne'] );
	}
	mytn_na_ucet( $uid, $e, 'kupele', $j[0] . ': ' . MYTN_KUP_MIEST['korytnica']['n'], 'kupele-' . (int) $m->id );
	return array( 'n' => $j[0], 'eur' => $e, 'ziv' => $ziv ? 1 : 0, 'kolko' => (int) mytn_kup_riadok( $uid )->$k, 'z' => $n['denne'] );
}

// ---------------------------------------------------------------- hra

/** Stav pre hráča: p = kúpele alebo prázdny zoznam, keď sú vypnuté a hráč ich nemá; v = všetci majitelia [ meno, som to ja ], dnes = koľko vlakov dnes zarobilo. */
function mytn_kup_stav( $uid ) {
	global $wpdb;
	$n = mytn_kup_nast();
	$z = mytn_kup_zap();
	$r = mytn_kup_riadok( $uid );
	$o = array();
	if ( $z || $r ) {
		$V   = (array) $wpdb->get_col( 'SELECT user_id FROM ' . mytn_kup_tab() . ' ORDER BY cas, user_id' ); // phpcs:ignore WordPress.DB
		$dn  = $r && mytn_kup_dnes() === $r->den;
		$o[] = array( 'id' => 'korytnica', 'cena' => $n['cena'], 'ja' => (bool) $r, 'v' => mytn_biz_majitelia( $V, $uid ) )
			+ ( $r ? array( 'plat' => (int) $r->plat, 'zar' => (int) $r->zar, 'vlaky' => (int) $r->vlaky, 'vykup' => mytn_kup_vykup( $r, $n ), 'dnes' => array( 'voda' => $dn ? (int) $r->voda : 0, 'hostia' => $dn ? (int) $r->hostia : 0 ) ) : array() ) + MYTN_KUP_MIEST['korytnica'];
	}
	return array( 'p' => $o, 'zap' => $z ? 1 : 0, 'z' => MYTN_KUP_ST, 'c' => MYTN_KUP_RK, 'nasob' => mytn_biz_nasob() ) + array_intersect_key( $n, array( 'voda' => 1, 'hostia' => 1, 'denne' => 1, 'vykup' => 1 ) );
}

function mytn_kup_zmaz( $uid ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_kup_tab() . ' WHERE user_id = %d', $uid ) ); // phpcs:ignore WordPress.DB
}

/** Po kúpe alebo prevode: parný rušeň, druhý raz už nie. */
function mytn_kup_daruj( $uid ) {
	return function_exists( 'mytn_korytnica_kupene' ) && mytn_korytnica_kupene( $uid );
}

function mytn_kup_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$e   = (int) ( $in['cena'] ?? -1 );
	$n   = mytn_kup_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'kupele', $x, array( 'status' => $s ) );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	$ok  = fn() => mytn_kup_stav( $uid ) + array( 'korytnica' => mytn_korytnica_cfg( $uid ), 'garaz' => mytn_garaz_stav( $uid ), 'profil' => mytn_profil( $uid ), 'hlavne' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( $uid ) );
	if ( 'stav' === $a ) {
		return mytn_kup_stav( $uid );
	}
	if ( 'kup' === $a ) {
		if ( ! mytn_kup_zap() ) {
			return $zle( 'Kúpele Korytnica teraz nie sú v ponuke.' );
		}
		if ( $e !== $n['cena'] ) {
			return $zle( 'Kúpele stoja ' . $eur( $n['cena'] ) . '. Potvrď kúpu znova.' );
		}
		if ( mytn_profil( $uid )['peniaze'] < $e ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$sql = $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_kup_tab() . ' (user_id, plat, cas) VALUES (%d, %d, %d)', $uid, $e, time() );
		$i   = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		if ( 1 !== (int) $i && ! mytn_kup_riadok( $uid ) ) { // tabuľka po vydaní nevznikla
			mytn_kupele_install();
			$i = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		}
		if ( 1 !== (int) $i ) {
			return mytn_kup_riadok( $uid ) ? $zle( 'Kúpele sú už tvoje.' ) : $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
		}
		if ( ! mytn_zaplat( $uid, $e, 'kupele', 'Kúpa: ' . MYTN_KUP_MIEST['korytnica']['n'] ) ) {
			mytn_kup_zmaz( $uid );
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$dar = mytn_kup_daruj( $uid );
		return $ok() + array( 'dar' => $dar ? 1 : 0 );
	}
	if ( 'predaj' === $a ) {
		$r = mytn_kup_riadok( $uid );
		if ( ! $r ) {
			return $zle( 'Kúpele ti nepatria.' );
		}
		if ( mytn_kup_vykup( $r, $n ) !== $e ) {
			return $zle( 'Za kúpele dostaneš ' . $eur( mytn_kup_vykup( $r, $n ) ) . '. Potvrď predaj znova.' );
		}
		if ( mytn_kup_zmaz( $uid ) ) {
			mytn_na_ucet( $uid, $e, 'kupele', 'Predaj: ' . MYTN_KUP_MIEST['korytnica']['n'] );
		}
		return $ok();
	}
	return $zle( 'Neznáma akcia.', 400 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/kupele', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => function_exists( 'mytn_rest_po_jednom' ) ? mytn_rest_po_jednom( $q, 'mytn_kup_rest' ) : mytn_kup_rest( $q ) ) );
} );

add_action( 'deleted_user', 'mytn_kup_zmaz' );

// ---------------------------------------------------------------- správca

/** Kúpené kúpele pre administráciu a Môj biznis. */
function mytn_kup_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( "SELECT 'korytnica' kupele, user_id, plat, cas, zar, vlaky FROM " . mytn_kup_tab() . ' ORDER BY cas, user_id' ); // phpcs:ignore WordPress.DB
}

/** Prevedie kúpele z hráča $od na iného bez platby. Kto kúpele už má, druhé nedostane. */
function mytn_kup_admin_prevod( $od, $komu ) {
	global $wpdb;
	if ( $komu < 1 || $komu === $od || ! get_userdata( $komu ) || mytn_kup_riadok( $komu ) ) {
		return false;
	}
	mytn_profil_zaloz( $komu );
	if ( 1 !== (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_kup_tab() . ' SET user_id = %d WHERE user_id = %d', $komu, $od ) ) ) { // phpcs:ignore WordPress.DB
		return false;
	}
	mytn_kup_daruj( $komu );
	return true;
}

/** Zoberie kúpele hráčovi $od; s náhradou dostane, čo zaplatil. Vráti array( podarilo sa, vrátené € ). */
function mytn_kup_admin_odober( $od, $nahrada ) {
	$r = mytn_kup_riadok( $od );
	if ( ! $r || ! mytn_kup_zmaz( $od ) ) {
		return array( false, 0 );
	}
	$e = $nahrada ? (int) $r->plat : 0;
	mytn_na_ucet( $od, $e, 'kupele', 'Náhrada od správcu: ' . MYTN_KUP_MIEST['korytnica']['n'] );
	return array( true, $e );
}

add_action( 'admin_post_mytn_kup_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_kup_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = array();
	foreach ( MYTN_KUP_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_kupele_nast', $n );
	if ( mytn_kup_trat() ) { // bez trate je vypínač zamknutý a voľba sa nemení
		update_option( 'mytn_korytnica_zap', empty( $_POST['zap'] ) ? 0 : 1 );
	}
	mytn_poz_admin_spat( 1 );
} );

/** Kúpele Korytnica na stránke Stavby hráčov. */
function mytn_admin_kupele() {
	$n = mytn_kup_nast();
	$t = mytn_kup_trat();
	?>
		<h2>Kúpele Korytnica</h2>
		<p>Kúpiť si ich môže každý hráč raz a do limitu podnikov sa nerátajú. Kúpa otvorí Korytničku s misiami a hráč dostane parný rušeň. Zarábajú len jazdy majiteľa po celej trati. <?php echo $t ? '' : '<b>Trať ešte nie je v hre, preto sa kúpele zapnúť nedajú.</b>'; ?></p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_kup_nast">
			<?php wp_nonce_field( 'mytn_kup_nast' ); ?>
			<p><label><input type="checkbox" name="zap" value="1" <?php checked( mytn_kup_zap() ); ?><?php echo $t ? '' : ' disabled'; ?>> Korytnička aj kúpele sú v hre pre všetkých. Po vypnutí hráčom kúpele ostanú, ale trať a misie sa zatvoria.</label></p>
			<table class="form-table">
				<?php foreach ( MYTN_KUP_CISLA as $k => $q ) : ?>
				<tr><th><label for="k_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="k_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Uložiť kúpele' ); ?>
		</form>
	<?php
}
