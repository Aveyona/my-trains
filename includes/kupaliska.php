<?php
/**
 * My Trains: kúpaliská a aquaparky na kúpu. To isté kúpalisko si môže kúpiť viac hráčov, každý za plnú cenu a s celým ziskom.
 * Zisk za deň = bežný deň × mesiac × víkend, k tomu cestujúci z vlakov: za každý osobný vlak alebo rýchlik, ktorý hráč doviezol alebo v ňom zastavil v najbližšej stanici ( mytn_pod_hraci v includes/podiely.php, jeden hráč najviac tri zastavenia za deň ).
 * Za iného živého hráča je suma vyššia ( mytn_zivy ), všetky vlaky spolu dajú najviac `strop` % bežného dňa. Letné kúpalisko je mimo sezóny zatvorené a nezarába.
 * Platí server v úlohe mytn_kupaliska_tik raz za deň, kľúč pohybu nedovolí vyplatiť deň dvakrát.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** st = najbližšia väčšia stanica, km = vzdušná vzdialenosť k trati, bezny = € za bežný deň, leto = 1 len letné. Polohy: © prispievatelia OpenStreetMap. Ceny a zisky sú náš návrh podľa letísk a štadiónov. */
const MYTN_KUPALISKA = array(
	'besenova'  => array( 'n' => 'Thermal Park Bešeňová', 'st' => 'Liptovská Teplá', 'lo' => 19.4463, 'la' => 49.1004, 'km' => 0.2, 'cena' => 1800000, 'bezny' => 15000, 'leto' => 0 ),
	'poprad'    => array( 'n' => 'AquaCity Poprad', 'st' => 'Poprad-Tatry', 'lo' => 20.3072, 'la' => 49.0598, 'km' => 0.1, 'cena' => 2000000, 'bezny' => 16500, 'leto' => 0 ),
	'tatry'     => array( 'n' => 'Tatralandia', 'st' => 'Liptovský Mikuláš', 'lo' => 19.5710, 'la' => 49.1068, 'km' => 2, 'cena' => 2000000, 'bezny' => 16500, 'leto' => 0 ),
	'vmeder'    => array( 'n' => 'Thermal Corvinus Veľký Meder', 'st' => 'Veľký Meder', 'lo' => 17.7592, 'la' => 47.8465, 'km' => 2.2, 'cena' => 1400000, 'bezny' => 11600, 'leto' => 0 ),
	'sturovo'   => array( 'n' => 'Vadaš Štúrovo', 'st' => 'Štúrovo', 'lo' => 18.7160, 'la' => 47.8025, 'km' => 1.1, 'cena' => 1300000, 'bezny' => 10800, 'leto' => 0 ),
	'podhajska' => array( 'n' => 'Termálne kúpalisko Podhájska', 'st' => 'Podhájska', 'lo' => 18.3389, 'la' => 48.0991, 'km' => 0.2, 'cena' => 1200000, 'bezny' => 10000, 'leto' => 0 ),
	'senec'     => array( 'n' => 'Aquapark Senec', 'st' => 'Senec', 'lo' => 17.4150, 'la' => 48.2219, 'km' => 0.9, 'cena' => 900000, 'bezny' => 7500, 'leto' => 0 ),
	'turteplice' => array( 'n' => 'Spa & Aquapark Turčianske Teplice', 'st' => 'Turčianske Teplice', 'lo' => 18.8585, 'la' => 48.8603, 'km' => 0.3, 'cena' => 700000, 'bezny' => 5800, 'leto' => 0 ),
	'dstreda'   => array( 'n' => 'Thermalpark Dunajská Streda', 'st' => 'Dunajská Streda', 'lo' => 17.6080, 'la' => 47.9840, 'km' => 0.7, 'cena' => 700000, 'bezny' => 5800, 'leto' => 0 ),
	'rajteplice' => array( 'n' => 'Kúpele Aphrodite Rajecké Teplice', 'st' => 'Rajecké Teplice', 'lo' => 18.6822, 'la' => 49.1286, 'km' => 0.2, 'cena' => 600000, 'bezny' => 5000, 'leto' => 0 ),
	'kubin'     => array( 'n' => 'AquaRelax Dolný Kubín', 'st' => 'Dolný Kubín zastávka', 'lo' => 19.2834, 'la' => 49.2086, 'km' => 0.4, 'cena' => 400000, 'bezny' => 3300, 'leto' => 0 ),
	'nzamky'    => array( 'n' => 'Štrand Nové Zámky', 'st' => 'Nové Zámky', 'lo' => 18.1853, 'la' => 47.9991, 'km' => 0.8, 'cena' => 300000, 'bezny' => 2500, 'leto' => 1 ),
);
/** spoločné nastavenia: kľúč => názov, najmenej, najviac, základ */
const MYTN_KPA_CISLA  = array(
	'vlak'   => array( 'Zisk za jeden osobný vlak hráča v najbližšej stanici (% bežného dňa)', 0, 100, 5 ),
	'strop'  => array( 'Najviac z vlakov za deň (% bežného dňa)', 0, 1000, 100 ),
	'vikend' => array( 'Sobota a nedeľa (% bežného dňa)', 0, 1000, 130 ),
	'tyzden' => array( 'Pracovný deň (% bežného dňa)', 0, 1000, 88 ),
	'vykup'  => array( 'Pri predaji sa vráti (%)', 0, 100, 80 ),
);
/** % bežného dňa podľa mesiaca, január až december; [0] celoročné, [1] letné kúpalisko. Priemer roka je asi 100 %. */
const MYTN_KPA_SEZONA = array(
	array( 90, 100, 80, 85, 85, 110, 160, 160, 85, 75, 70, 100 ),
	array( 0, 0, 0, 0, 0, 250, 400, 400, 150, 0, 0, 0 ),
);
const MYTN_KPA_DNI    = 7; // koľko dní dozadu sa doplatí, keď úloha chvíľu nebežala

function mytn_kpa_tab() {
	global $wpdb;
	return $wpdb->prefix . 'mytn_kupaliska';
}

function mytn_kupaliska_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$t = mytn_kpa_tab();
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE $t (
  kupalisko varchar(20) NOT NULL,
  user_id bigint(20) unsigned NOT NULL,
  plat int(11) NOT NULL DEFAULT 0,
  cas bigint(20) unsigned NOT NULL DEFAULT 0,
  zar bigint(20) NOT NULL DEFAULT 0,
  dni int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (kupalisko,user_id),
  KEY hrac (user_id)
) $c;" );
}

function mytn_kpa_polia() {
	$p = MYTN_KPA_CISLA;
	foreach ( MYTN_KUPALISKA as $id => $b ) {
		$p[ 'cena_' . $id ]  = array( $b['n'] . ': cena (€)', 1, 100000000, $b['cena'] );
		$p[ 'bezny_' . $id ] = array( $b['n'] . ': zisk za bežný deň (€)', 0, 10000000, $b['bezny'] );
	}
	return $p;
}

function mytn_kpa_nast() {
	$o = get_option( 'mytn_kupaliska_nast', array() );
	$o = is_array( $o ) ? $o : array();
	$n = array( 'zap' => (int) ( $o['zap'] ?? 1 ) );
	foreach ( mytn_kpa_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

/** Zisk za vstupné v deň $den ( RRRR-MM-DD ) bez vlakov; 0 = zatvorené. */
function mytn_kpa_vstupne( $id, $den, $n ) {
	$t = strtotime( $den . ' 12:00:00 UTC' );
	return (int) round( $n[ 'bezny_' . $id ] * MYTN_KPA_SEZONA[ MYTN_KUPALISKA[ $id ]['leto'] ][ (int) gmdate( 'n', $t ) - 1 ] / 100 * $n[ (int) gmdate( 'N', $t ) > 5 ? 'vikend' : 'tyzden' ] / 100 );
}

/** Zisk majiteľa $uid z vlakov: array( €, počet zastavení ). $U = zastavenia hráčov v stanici z mytn_pod_hraci(), osobné a rýchliky sú na miestach 0, 1, 3 a 4. */
function mytn_kpa_vlaky( $id, $U, $uid, $n ) {
	$b = $n[ 'bezny_' . $id ];
	$e = 0;
	$k = 0;
	foreach ( $U as $kto => $K ) {
		$x  = $K[0] + $K[1] + $K[3] + $K[4];
		$k += $x;
		$e += $x * mytn_zivy( (int) round( $b * $n['vlak'] / 100 ), $kto, $uid );
	}
	return array( (int) min( $e, round( $b * $n['strop'] / 100 ) ), $k );
}

function mytn_kpa_riadok( $id, $uid ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . mytn_kpa_tab() . ' WHERE kupalisko = %s AND user_id = %d', $id, $uid ) ); // phpcs:ignore WordPress.DB
}

/** Kúpené kúpaliská od najstaršieho majiteľa: kupalisko, user_id, plat, cas (sekundy), zar, dni. Číta ich aj administrácia, karta hráča a rebríček. */
function mytn_kpa_prehlad() {
	global $wpdb;
	return (array) $wpdb->get_results( 'SELECT * FROM ' . mytn_kpa_tab() . ' ORDER BY kupalisko, cas, user_id' ); // phpcs:ignore WordPress.DB
}

function mytn_kpa_vykup( $r, $n ) {
	return (int) floor( $r->plat * $n['vykup'] / 100 );
}

/** Vyplatí majiteľom posledné skončené dni. Deň patrí tomu, kto kúpalisko pred jeho koncom vlastnil. */
function mytn_kpa_vyplat() {
	global $wpdb;
	$R = array_filter( mytn_kpa_prehlad(), fn( $r ) => isset( MYTN_KUPALISKA[ $r->kupalisko ] ) );
	if ( ! $R ) {
		return;
	}
	$n = mytn_kpa_nast();
	for ( $i = MYTN_KPA_DNI; $i >= 1; $i-- ) {
		$den = mytn_ms_datum( mytn_polnoc( $i ) );
		$P   = array();
		foreach ( $R as $r ) {
			if ( (int) $r->cas * 1000 < mytn_polnoc( $i - 1 ) && mytn_kpa_vstupne( $r->kupalisko, $den, $n ) > 0 ) {
				$P[ 'kupalisko-' . $r->kupalisko . '-' . $den . '-' . (int) $r->user_id ] = $r;
			}
		}
		if ( ! $P ) {
			continue;
		}
		$uz = (array) $wpdb->get_col( $wpdb->prepare( "SELECT raz FROM {$wpdb->prefix}mytn_pohyby WHERE raz IN (" . implode( ',', array_fill( 0, count( $P ), '%s' ) ) . ')', ...array_keys( $P ) ) ); // phpcs:ignore WordPress.DB
		$P  = array_diff_key( $P, array_flip( $uz ) );
		$H  = $P ? mytn_pod_hraci( mytn_polnoc( $i ), mytn_polnoc( $i - 1 ) ) : array();
		foreach ( $P as $raz => $r ) {
			$b = MYTN_KUPALISKA[ $r->kupalisko ];
			$v = mytn_kpa_vlaky( $r->kupalisko, $H[ $b['st'] ] ?? array(), (int) $r->user_id, $n );
			$e = mytn_kpa_vstupne( $r->kupalisko, $den, $n ) + $v[0];
			if ( mytn_na_ucet( (int) $r->user_id, $e, 'kupalisko', $b['n'] . ', ' . gmdate( 'j. n.', strtotime( $den . ' 12:00:00 UTC' ) ) . ': vstupné' . ( $v[1] ? ' a cestujúci z vlakov (' . $v[1] . ')' : '' ), $raz ) ) {
				$wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_kpa_tab() . ' SET zar = zar + %d, dni = dni + 1 WHERE kupalisko = %s AND user_id = %d', $e, $r->kupalisko, $r->user_id ) ); // phpcs:ignore WordPress.DB
			}
		}
	}
}

add_action( 'init', function () {
	if ( function_exists( 'wp_next_scheduled' ) && ! wp_next_scheduled( 'mytn_kupaliska_tik' ) ) {
		wp_schedule_event( time() + 120, 'hourly', 'mytn_kupaliska_tik' );
	}
} );

add_action( 'mytn_kupaliska_tik', 'mytn_kpa_vyplat' );

// ---------------------------------------------------------------- hra

/** Stav pre hráča: p = kúpaliská; ja = je moje, v = majitelia [ meno, som to ja ], bezny = € za bežný deň, dnes = € za dnešné vstupné bez vlakov, vlak a vlakx = € za jeden môj vlak a najviac z vlakov za deň, d = moje posledné výplaty [ deň, € ]. */
function mytn_kpa_stav( $uid ) {
	global $wpdb;
	$n = mytn_kpa_nast();
	$K = array();
	foreach ( mytn_kpa_prehlad() as $r ) {
		$K[ $r->kupalisko ][] = $r;
	}
	$dnes = mytn_ms_datum( mytn_polnoc() );
	$D    = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT raz, suma FROM {$wpdb->prefix}mytn_pohyby WHERE user_id = %d AND druh = 'kupalisko' AND raz LIKE %s AND cas >= %d ORDER BY raz DESC", $uid, 'kupalisko-%', mytn_polnoc( MYTN_KPA_DNI ) ) ) as $r ) { // phpcs:ignore WordPress.DB
		if ( preg_match( '/^kupalisko-(\w+)-(\d{4}-\d\d-\d\d)-/', $r->raz, $m ) ) {
			$D[ $m[1] ][] = array( $m[2], (int) $r->suma );
		}
	}
	$o = array();
	foreach ( MYTN_KUPALISKA as $id => $b ) {
		$V   = $K[ $id ] ?? array();
		$r   = current( array_filter( $V, fn( $q ) => (int) $q->user_id === (int) $uid ) );
		$z   = $n[ 'bezny_' . $id ];
		$o[] = array( 'id' => $id, 'n' => $b['n'], 'st' => $b['st'], 'km' => $b['km'], 'lo' => $b['lo'], 'la' => $b['la'], 'leto' => $b['leto'], 'cena' => $n[ 'cena_' . $id ], 'bezny' => $z, 'dnes' => mytn_kpa_vstupne( $id, $dnes, $n ), 'vlak' => (int) round( $z * $n['vlak'] / 100 ), 'vlakx' => (int) round( $z * $n['strop'] / 100 ), 'ja' => (bool) $r, 'v' => mytn_biz_majitelia( array_column( $V, 'user_id' ), $uid ) )
			+ ( $r ? array( 'plat' => (int) $r->plat, 'zar' => (int) $r->zar, 'vykup' => mytn_kpa_vykup( $r, $n ), 'd' => $D[ $id ] ?? array() ) : array() );
	}
	return array( 'p' => $o, 'nasob' => mytn_biz_nasob() ) + array_intersect_key( $n, MYTN_KPA_CISLA + array( 'zap' => 1 ) );
}

function mytn_kpa_zmaz( $r ) {
	global $wpdb;
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_kpa_tab() . ' WHERE kupalisko = %s AND user_id = %d', $r->kupalisko, $r->user_id ) ); // phpcs:ignore WordPress.DB
}

function mytn_kpa_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$a   = $in['akcia'] ?? '';
	$id  = is_string( $in['kupalisko'] ?? null ) ? $in['kupalisko'] : '';
	$e   = (int) ( $in['cena'] ?? -1 );
	$n   = mytn_kpa_nast();
	$zle = fn( $x, $s = 409 ) => new WP_Error( 'kupalisko', $x, array( 'status' => $s ) );
	$eur = fn( $x ) => number_format( $x, 0, ',', ' ' ) . ' €';
	$ok  = fn() => mytn_kpa_stav( $uid ) + array( 'profil' => mytn_profil( $uid ) );
	if ( 'stav' === $a ) {
		return mytn_kpa_stav( $uid );
	}
	if ( ! isset( MYTN_KUPALISKA[ $id ] ) ) {
		return $zle( 'Toto kúpalisko nie je v ponuke.', 400 );
	}
	$men = MYTN_KUPALISKA[ $id ]['n'];
	if ( 'kup' === $a ) {
		if ( ! $n['zap'] ) {
			return $zle( 'Kupovanie kúpalísk je teraz vypnuté. To, čo máš, ostáva a zarába ďalej.' );
		}
		if ( $e !== $n[ 'cena_' . $id ] ) {
			return $zle( $men . ' stojí ' . $eur( $n[ 'cena_' . $id ] ) . '. Potvrď kúpu znova.' );
		}
		if ( mytn_profil( $uid )['peniaze'] < $e ) {
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		$sql = $wpdb->prepare( 'INSERT IGNORE INTO ' . mytn_kpa_tab() . ' (kupalisko, user_id, plat, cas) VALUES (%s, %d, %d, %d)', $id, $uid, $e, time() );
		$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		if ( 1 !== (int) $ok1 && ! mytn_kpa_riadok( $id, $uid ) ) { // tabuľka po vydaní nevznikla
			mytn_kupaliska_install();
			$ok1 = $wpdb->query( $sql ); // phpcs:ignore WordPress.DB
		}
		$r = mytn_kpa_riadok( $id, $uid );
		if ( 1 !== (int) $ok1 ) {
			return $r ? $zle( 'Toto kúpalisko je už tvoje.' ) : $zle( 'Kúpu sa nepodarilo uložiť, nič sme ti nestrhli. Skús to o chvíľu znova.', 500 );
		}
		if ( ! mytn_zaplat( $uid, $e, 'kupalisko', 'Kúpa: ' . $men ) ) {
			mytn_kpa_zmaz( $r );
			return $zle( 'Na účte nemáš dosť peňazí.' );
		}
		return $ok();
	}
	if ( 'predaj' === $a ) {
		$r = mytn_kpa_riadok( $id, $uid );
		if ( ! $r ) {
			return $zle( 'Toto kúpalisko ti nepatrí.' );
		}
		if ( mytn_kpa_vykup( $r, $n ) !== $e ) {
			return $zle( 'Za kúpalisko dostaneš ' . $eur( mytn_kpa_vykup( $r, $n ) ) . '. Potvrď predaj znova.' );
		}
		if ( mytn_kpa_zmaz( $r ) ) {
			mytn_na_ucet( $uid, $e, 'kupalisko', 'Predaj: ' . $men );
		}
		return $ok();
	}
	return $zle( 'Neznáma akcia.', 400 );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/kupaliska', array( 'methods' => 'POST', 'permission_callback' => 'is_user_logged_in', 'callback' => fn( $q ) => mytn_rest_po_jednom( $q, 'mytn_kpa_rest' ) ) );
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( mytn_kpa_tab(), array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

// ---------------------------------------------------------------- obchod medzi hráčmi (includes/obchod.php)

/** Kúpalisko sa predáva vcelku. Presun beží v transakcii obchodu, preto tu žiadna nie je. Od predaja sa zárobok počíta novému majiteľovi od nuly. */
add_filter( 'mytn_obchod_druhy', function ( $D ) {
	$D['kupalisko'] = array(
		'n'       => 'Kúpaliská',
		'pct'     => 0,
		'majetok' => function ( $uid, $star ) {
			$n = mytn_kpa_nast();
			return array_map( fn( $r ) => array( 'vec' => $r->kupalisko, 'n' => MYTN_KUPALISKA[ $r->kupalisko ]['n'], 'ks' => 1, 'hodnota' => $n[ 'cena_' . $r->kupalisko ], 'nie' => (int) $r->cas <= $star ? '' : 'Kúpalisko máš krátko, predať inému hráčovi ho môžeš neskôr.' ), array_values( array_filter( mytn_kpa_prehlad(), fn( $r ) => (int) $r->user_id === (int) $uid && isset( MYTN_KUPALISKA[ $r->kupalisko ] ) ) ) );
		},
		'miesto'  => fn( $vec, $ks, $uid ) => ! isset( MYTN_KUPALISKA[ $vec ] ) || 1 !== (int) $ks ? 'Toto kúpalisko nie je v ponuke.' : ( mytn_kpa_riadok( $vec, $uid ) ? 'Kupujúci už toto kúpalisko má.' : '' ),
		'presun'  => function ( $vec, $ks, $od, $komu, $star ) {
			global $wpdb;
			return 1 === (int) $ks && 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE IGNORE ' . mytn_kpa_tab() . ' SET user_id = %d, cas = %d, zar = 0, dni = 0 WHERE kupalisko = %s AND user_id = %d AND cas <= %d', $komu, time(), $vec, $od, $star ) ); // phpcs:ignore WordPress.DB
		},
	);
	return $D;
} );

// ---------------------------------------------------------------- správca

/** Prevedie kúpalisko na iného hráča bez platby. Kto ho už má, druhýkrát ho nedostane. Čas sa mení, inak by nový majiteľ dostal aj dni pred prevodom. */
function mytn_kpa_admin_prevod( $id, $od, $komu ) {
	global $wpdb;
	if ( $komu < 1 || $komu === $od || ! get_userdata( $komu ) || mytn_kpa_riadok( $id, $komu ) ) {
		return false;
	}
	mytn_profil_zaloz( $komu );
	return 1 === (int) $wpdb->query( $wpdb->prepare( 'UPDATE ' . mytn_kpa_tab() . ' SET user_id = %d, cas = %d, zar = 0, dni = 0 WHERE kupalisko = %s AND user_id = %d', $komu, time(), $id, $od ) ); // phpcs:ignore WordPress.DB
}

/** Zoberie kúpalisko hráčovi; s náhradou dostane, čo zaplatil. Vráti array( podarilo sa, vrátené € ). */
function mytn_kpa_admin_odober( $id, $od, $nahrada ) {
	$r = mytn_kpa_riadok( $id, $od );
	if ( ! $r || ! mytn_kpa_zmaz( $r ) ) {
		return array( false, 0 );
	}
	$e = $nahrada ? (int) $r->plat : 0;
	mytn_na_ucet( (int) $r->user_id, $e, 'kupalisko', 'Náhrada od správcu: ' . ( MYTN_KUPALISKA[ $id ]['n'] ?? $id ) );
	return array( true, $e );
}

add_action( 'admin_post_mytn_kpa_nast', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'mytn_kpa_nast' ) ) {
		wp_die( 'Na toto nemáš oprávnenie.' );
	}
	$n = array( 'zap' => empty( $_POST['zap'] ) ? 0 : 1 );
	foreach ( mytn_kpa_polia() as $k => $q ) {
		$n[ $k ] = mytn_cele( wp_unslash( $_POST[ $k ] ?? '' ), $q[1], $q[2], $q[3] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- mytn_cele vracia celé číslo
	}
	update_option( 'mytn_kupaliska_nast', $n );
	mytn_poz_admin_spat( 1 );
} );

/** Kúpaliská na stránke Stavby hráčov: vypínač, ceny a zisk. */
function mytn_admin_kupaliska() {
	$n = mytn_kpa_nast();
	?>
		<h2>Kúpaliská a aquaparky</h2>
		<p>Kúpalisko si môže kúpiť viac hráčov, každý za plnú cenu a s celým ziskom. Zisk chodí raz denne sám: vstupné podľa mesiaca a dňa v týždni a k tomu cestujúci z osobných vlakov, ktoré hráči doviezli do najbližšej stanice. Štrand Nové Zámky zarába len od júna do septembra.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_kpa_nast">
			<?php wp_nonce_field( 'mytn_kpa_nast' ); ?>
			<p><label><input type="checkbox" name="zap" value="1" <?php checked( $n['zap'] ); ?>> Hráči môžu kupovať kúpaliská. Po vypnutí im kúpené ostanú a zarábajú ďalej.</label></p>
			<table class="form-table">
				<?php foreach ( mytn_kpa_polia() as $k => $q ) : ?>
				<tr><th><label for="kp_<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $q[0] ); ?></label></th><td><input type="number" id="kp_<?php echo esc_attr( $k ); ?>" name="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $q[1]; ?>" max="<?php echo (int) $q[2]; ?>" value="<?php echo (int) $n[ $k ]; ?>"></td></tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Uložiť kúpaliská' ); ?>
		</form>
	<?php
}
