<?php
/**
 * My Planes: administrácia. Vlastná ponuka „My Planes“ postavená ako ponuka My Trains: Prehľad, Piloti, Lety, Stroje a hangár, Letiská, Ceny,
 * odkazy na editor mapy a počasia a na spoločné stránky My Trains (peniaze, vlastníctvo, štatistika, oznamy, novinky), ktoré ostávajú na jednom mieste.
 * Súbor patrí k My Planes (predpona mypl_) a pôjde s ňou do vlastného doplnku: zo stránok vlakov nič nemení, všetko z My Trains volá cez function_exists().
 * Stránky len čítajú, okrem prepínača, ktorý hru otvorí alebo zavrie (voľba mytn_planes_zap). Databázu nemenia.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Ponuka: skupina => array( kľúč => array( názov, funkcia stránky alebo adresa ) ). Adresa = odkaz na stránku, ktorú kreslí niekto iný. */
function mypl_admin_ponuka() {
	$a = fn( $s ) => 'admin.php?page=my-trains-' . $s;
	return array(
		''                      => array( '' => array( 'Prehľad', 'mypl_admin_prehlad' ) ),
		'Piloti'                => array( 'piloti' => array( 'Piloti', 'mypl_admin_piloti' ), 'lety' => array( 'Lety', 'mypl_admin_lety' ) ),
		'Stroje a majetok'      => array( 'stroje' => array( 'Stroje a hangár', 'mypl_admin_stroje' ), 'letiska' => array( 'Letiská', 'mypl_admin_letiska' ), 'ceny' => array( 'Ceny', 'mypl_admin_ceny' ) ),
		'Mapa'                  => array_filter( array(
			'editor'  => function_exists( 'mypl_mapa_editor_url' ) && mypl_mapa_editor_url() ? array( 'Editor mapy', mypl_mapa_editor_url() ) : null,
			'pocasie' => function_exists( 'mypl_poc_editor_url' ) && mypl_poc_editor_url() ? array( 'Počasie', mypl_poc_editor_url() ) : null,
		) ),
		'Hra'                   => function_exists( 'mytn_admin_zvierata' ) ? array( 'zvierata' => array( 'Zvieratá a vtáky', 'mytn_admin_zvierata' ) ) : array(),
		'Spoločné s My Trains'  => array(
			'x-peniaze'     => array( 'Peniaze hráčom', $a( 'peniaze' ) ),
			'x-vlastnictvo' => array( 'Vlastníctvo', $a( 'vlastnictvo' ) ),
			'x-statistika'  => array( 'Štatistika hráčov', $a( 'statistika' ) ),
			'x-navstevnost' => array( 'Návštevnosť', $a( 'navstevnost' ) ),
			'x-oznamy'      => array( 'Oznam hráčom', $a( 'oznamy' ) ),
			'x-chyby'       => array( 'Chyby hry', $a( 'chyby' ) ),
			'x-plan'        => array( 'Plán a novinky', $a( 'plan' ) ),
		),
	);
}

add_action( 'admin_menu', function () {
	add_menu_page( 'My Planes', 'My Planes', 'manage_options', 'my-planes', 'mypl_admin_prehlad', 'dashicons-airplane', '26.46' );
	foreach ( mypl_admin_ponuka() as $sk => $L ) {
		$prva = true;
		foreach ( $L as $k => $q ) {
			$str = is_callable( $q[1] );
			add_submenu_page( 'my-planes', 'My Planes: ' . $q[0], $q[0], 'manage_options', $str ? rtrim( 'my-planes-' . $k, '-' ) : $q[1], $str ? $q[1] : '' );
			$i = isset( $GLOBALS['submenu']['my-planes'] ) ? array_key_last( $GLOBALS['submenu']['my-planes'] ) : null; // hráč bez oprávnenia ponuku nemá
			if ( null !== $i && ! $str ) {
				$GLOBALS['submenu']['my-planes'][ $i ][2] = $q[1]; // phpcs:ignore WordPress.WP.GlobalVariablesOverride -- WordPress z celej adresy odreže lomky
			}
			if ( null !== $i && $prva && $sk ) { // nadpis skupiny kreslí štýl nad jej prvou položkou
				$GLOBALS['submenu']['my-planes'][ $i ][4] = 'mypl-sk mypl-sk-' . sanitize_title( $sk ); // phpcs:ignore WordPress.WP.GlobalVariablesOverride
			}
			$prva = false;
		}
	}
	remove_submenu_page( 'my-trains', 'my-planes-pocasie' ); // editory majú miesto v ponuke My Planes, staré adresy fungujú ďalej
	remove_submenu_page( 'my-trains', 'my-planes-mapa' );
}, 30 );

add_action( 'admin_head', function () {
	echo '<style>#adminmenu .mypl-sk::before{display:block;padding:12px 12px 3px;font-size:11px;font-weight:600;color:#a7aaad}#adminmenu a.mypl-sk::before{content:none!important}';
	foreach ( array_keys( mypl_admin_ponuka() ) as $n ) {
		echo $n ? '#adminmenu li.mypl-sk-' . esc_attr( sanitize_title( $n ) ) . '::before{content:"' . esc_html( $n ) . '"}' : '';
	}
	echo '.mypl .mypl-f{display:flex;flex-wrap:wrap;gap:12px;align-items:end;margin:0 0 12px}.mypl .mypl-f label{display:flex;flex-direction:column;gap:4px;font-weight:600}.mypl small{display:block;color:#50575e}.mypl h2{margin-top:26px}.mypl .mypl-t{overflow-x:auto}.mypl .mypl-ok{color:#008a20}.mypl .mypl-nie{color:#b32d2e}</style>';
} );

/** Hlavička stránky: spoločný štýl štatistiky My Trains a nadpis. */
function mypl_admin_zac( $nadpis, $uvod = '' ) {
	function_exists( 'mytn_st_styl' ) && mytn_st_styl();
	echo '<div class="wrap st mypl"><h1>My Planes: ' . esc_html( $nadpis ) . '</h1>' . ( $uvod ? '<p>' . wp_kses( $uvod, array( 'a' => array( 'href' => true ), 'b' => array() ) ) . '</p>' : '' );
}

function mypl_admin_c( $n ) {
	return number_format( (float) $n, 0, ',', ' ' );
}

function mypl_admin_eur( $n ) {
	return mypl_admin_c( $n ) . ' €';
}

function mypl_admin_cas( $s ) {
	return $s >= 3600 ? mypl_admin_c( floor( $s / 3600 ) ) . ' h ' . ( intdiv( (int) $s, 60 ) % 60 ) . ' min' : intdiv( (int) $s, 60 ) . ' min';
}

function mypl_admin_meno( $uid ) {
	return function_exists( 'mytn_meno' ) ? mytn_meno( $uid ) : 'Hráč ' . (int) $uid;
}

/** Sú lety zapísané v databáze? Tabuľka vzniká sama (includes/planes-lety.php). */
function mypl_admin_ma_lety() {
	return defined( 'MYPL_LT_DB' ) && MYPL_LT_DB === (int) get_option( 'mypl_lety_db' );
}

/** Polnoc slovenského dňa pred $dni dňami v ms. */
function mypl_admin_polnoc( $dni = 0 ) {
	return ( new DateTimeImmutable( 'today', new DateTimeZone( 'Europe/Bratislava' ) ) )->modify( sprintf( '%+d days', -$dni ) )->getTimestamp() * 1000;
}

/** Podmienka, ktorá z otázky vynechá skúšobné účty. */
function mypl_admin_bez() {
	return function_exists( 'mytn_bez_testerov' ) ? mytn_bez_testerov() : '';
}

const MYPL_ADMIN_STROJE = array( 'zaves' => 'Závesné rogalo', 'motor' => 'Motorové rogalo' );
const MYPL_ADMIN_MIESTA = array( 'choc' => 'Predný Choč', 'liskova' => 'Letisko Lisková', 'kosice' => 'Letisko Košice', 'poprad' => 'Letisko Poprad', '' => 'Z lúky' );
const MYPL_ADMIN_TYPY   = array( 'medzinarodne' => 'Medzinárodné', 'verejne' => 'Verejné', 'sportove' => 'Športové', 'vojenske' => 'Vojenské', 'ine' => 'Malé' );

/** Hangáre všetkých hráčov: array( user_id => array( 'r' => rogalá, 'dym' => farba ) ). */
function mypl_admin_hangare() {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( "SELECT user_id, meta_value FROM {$wpdb->usermeta} WHERE meta_key = 'mypl_hangar'" ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( (string) $r->meta_value, true );
		$L = array_filter( is_array( $d['r'] ?? null ) ? $d['r'] : array(), fn( $q ) => is_array( $q ) && defined( 'MYPL_HG_ROGALA' ) && isset( MYPL_HG_ROGALA[ $q['id'] ?? '' ] ) );
		if ( $L || ! empty( $d['dym'] ) ) {
			$o[ (int) $r->user_id ] = array( 'r' => $L, 'dym' => (string) ( $d['dym'] ?? '' ) );
		}
	}
	return $o;
}

add_action( 'admin_post_mypl_admin_zap', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na to nemáš oprávnenie.' );
	}
	check_admin_referer( 'mypl_admin_zap' );
	update_option( 'mytn_planes_zap', empty( $_POST['zap'] ) ? '0' : '1' );
	wp_safe_redirect( admin_url( 'admin.php?page=my-planes&ulozene=1' ) );
	exit;
} );

function mypl_admin_prehlad() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$zap = '0' !== (string) get_option( 'mytn_planes_zap', '1' );
	$url = ( get_option( 'mytn_subdomain_ok' ) && function_exists( 'mytn_url' ) ? mytn_url() : home_url( '/' ) ) . 'my-planes/';
	mypl_admin_zac( 'Prehľad' );
	echo empty( $_GET['ulozene'] ) ? '' : '<div class="notice notice-success"><p>Uložené.</p></div>'; // phpcs:ignore WordPress.Security.NonceVerification
	$H = mypl_admin_hangare();
	$k = array( array( 'Piloti', '0', 'zatiaľ nikto neletel' ), array( 'Lety dnes', '0', '' ), array( 'Lety za 7 dní', '0', '' ), array( 'Čas vo vzduchu', '0 min', 'spolu za celý čas' ) );
	$G = array();
	if ( mypl_admin_ma_lety() ) {
		$t   = mypl_lety_tab();
		$bez = mypl_admin_bez();
		$r   = $wpdb->get_row( $wpdb->prepare( "SELECT COUNT(DISTINCT user_id) p, COUNT(*) n, COALESCE(SUM(s),0) s, COALESCE(SUM(m),0) m, COALESCE(SUM(cas >= %d),0) dnes, COALESCE(SUM(cas >= %d),0) tyz FROM $t WHERE 1=1$bez", mypl_admin_polnoc(), mypl_admin_polnoc( 6 ) ) ); // phpcs:ignore WordPress.DB
		$k   = array(
			array( 'Piloti', mypl_admin_c( $r->p ), mypl_admin_c( $r->n ) . ' letov spolu' ),
			array( 'Lety dnes', mypl_admin_c( $r->dnes ), '' ),
			array( 'Lety za 7 dní', mypl_admin_c( $r->tyz ), '' ),
			array( 'Čas vo vzduchu', mypl_admin_cas( (int) $r->s ), mypl_admin_c( $r->m / 1000 ) . ' km spolu' ),
		);
		$od  = mypl_admin_polnoc( 29 );
		$D   = array();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT FLOOR((cas - %d) / 86400000) d, COUNT(*) n FROM $t WHERE cas >= %d$bez GROUP BY d", $od, $od ) ) as $q ) { // phpcs:ignore WordPress.DB
			$D[ (int) $q->d ] = (int) $q->n;
		}
		for ( $i = 0; $i < 30; $i++ ) {
			$G[] = array( wp_date( 'j. n.', intdiv( $od, 1000 ) + 86400 * $i + 43200 ), wp_date( 'j. n. Y', intdiv( $od, 1000 ) + 86400 * $i + 43200 ), $D[ $i ] ?? 0 );
		}
	}
	$let = function_exists( 'mytn_let_prehlad' ) ? mytn_let_prehlad() : array();
	$k[] = array( 'Rogalá hráčov', mypl_admin_c( array_sum( array_map( fn( $q ) => count( $q['r'] ), $H ) ) ), mypl_admin_c( count( array_filter( $H, fn( $q ) => $q['r'] ) ) ) . ' pilotov má vlastné' );
	$k[] = array( 'Kúpené letiská', mypl_admin_c( count( array_unique( array_column( $let, 'letisko' ) ) ) ), 'z ' . ( function_exists( 'mytn_let_vsetky' ) ? count( mytn_let_vsetky() ) : 0 ) . ' na mape' );
	echo '<div class="st-k">';
	foreach ( $k as $q ) {
		echo '<div><span>' . esc_html( $q[0] ) . '</span><b>' . esc_html( $q[1] ) . '</b><small>' . esc_html( $q[2] ) . '</small></div>';
	}
	echo '</div>';
	if ( $G && function_exists( 'mytn_st_graf' ) ) {
		mytn_st_graf( 'Lety za posledných 30 dní', $G, array( 'let', 'lety', 'letov' ), 'Deň' );
		function_exists( 'mytn_st_skript' ) && mytn_st_skript();
	} elseif ( ! mypl_admin_ma_lety() ) {
		echo '<div class="st-b"><p>Zápis letov ešte nie je pripravený. Tabuľka letov vznikne sama pri prvom načítaní webu.</p></div>';
	}
	echo '<div class="st-b" style="margin-top:16px"><h2>Hra</h2><p>Lietanie nad tou istou mapou Slovenska, akú majú vlaky. Eurá, letiská a Moje impérium sú spoločné pre obe hry.</p>';
	echo '<p><b>Adresa:</b> <a href="' . esc_url( $url ) . '" target="_blank" rel="noopener">' . esc_html( $url ) . '</a>' . ( defined( 'MYTN_VERSION' ) ? ' &nbsp; <b>Verzia:</b> ' . esc_html( MYTN_VERSION ) : '' ) . '</p>';
	echo '<p><b>Stav:</b> ' . ( $zap ? '<span class="mypl-ok">otvorená pre všetkých</span>' : '<span class="mypl-nie">zavretá, vidí ju len správca</span>' ) . '</p>';
	echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mypl_admin_zap">';
	wp_nonce_field( 'mypl_admin_zap' );
	echo '<input type="hidden" name="zap" value="' . ( $zap ? '0' : '1' ) . '"><button class="button">' . ( $zap ? 'Zavrieť hru pre hráčov' : 'Otvoriť hru pre všetkých' ) . '</button></form>';
	echo '<p>Výcvik pilota, misie a letové úlohy sú odložené na neskôr, preto tu zatiaľ nemajú stránky.</p></div></div>';
}

function mypl_admin_piloti() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	mypl_admin_zac( 'Piloti', 'Každý, kto v My Planes letel alebo má vlastné rogalo. Peniaze a majetok sú spoločné s vlakmi, preto sa posielajú a upravujú na stránkach My Trains.' );
	$P = array();
	if ( mypl_admin_ma_lety() ) {
		foreach ( (array) $wpdb->get_results( 'SELECT user_id, COUNT(*) n, SUM(xp) xp, SUM(s) s, SUM(m) m, SUM(pristal) p, MAX(cas) pos FROM ' . mypl_lety_tab() . ' GROUP BY user_id ORDER BY xp DESC, user_id LIMIT 1000' ) as $r ) { // phpcs:ignore WordPress.DB
			$P[ (int) $r->user_id ] = array_map( 'intval', (array) $r );
		}
	}
	$H = mypl_admin_hangare();
	foreach ( array_diff_key( $H, $P ) as $uid => $q ) {
		$P[ $uid ] = array( 'n' => 0, 'xp' => 0, 's' => 0, 'm' => 0, 'p' => 0, 'pos' => 0 );
	}
	$T = function_exists( 'mytn_testeri' ) ? mytn_testeri() : array();
	echo '<div class="mypl-f"><label>Hľadať<input type="search" data-k="hladaj" placeholder="Meno pilota"></label><span>Pilotov: ' . count( $P ) . '</span></div>';
	echo '<div class="mypl-t"><table class="widefat striped"><thead><tr><th>Pilot</th><th class="c">Úroveň</th><th class="c">Skúsenosti</th><th class="c">Lety</th><th class="c">Riadne pristátia</th><th class="c">Vo vzduchu</th><th class="c">Nalietané</th><th class="c">Rogalá</th><th>Posledný let</th><th>Spoločné stránky</th></tr></thead><tbody>';
	foreach ( $P as $uid => $r ) {
		$m = mypl_admin_meno( $uid );
		echo '<tr data-h="' . esc_attr( mb_strtolower( remove_accents( $m ) ) ) . '"><td><b>' . esc_html( $m ) . '</b>' . ( in_array( $uid, $T, true ) ? '<small>skúšobný účet</small>' : '' ) . '</td><td class="c">' . (int) ( 1 + floor( sqrt( $r['xp'] / 100 ) ) ) . '</td><td class="c">' . esc_html( mypl_admin_c( $r['xp'] ) ) . '</td><td class="c">' . ( $r['n'] ? '<a href="' . esc_url( admin_url( 'admin.php?page=my-planes-lety&hrac=' . $uid ) ) . '">' . esc_html( mypl_admin_c( $r['n'] ) ) . '</a>' : '0' ) . '</td><td class="c">' . esc_html( mypl_admin_c( $r['p'] ) ) . '</td><td class="c">' . esc_html( mypl_admin_cas( $r['s'] ) ) . '</td><td class="c">' . esc_html( mypl_admin_c( $r['m'] / 1000 ) ) . ' km</td><td class="c">' . count( $H[ $uid ]['r'] ?? array() ) . '</td><td>' . esc_html( $r['pos'] ? wp_date( 'j. n. Y H:i', intdiv( $r['pos'], 1000 ) ) : '–' ) . '</td><td><a href="' . esc_url( admin_url( 'admin.php?page=my-trains-statistika&hrac=' . $uid ) ) . '">Karta a financie</a> · <a href="' . esc_url( admin_url( 'admin.php?page=my-trains-peniaze&hrac=' . $uid ) ) . '">Poslať peniaze</a></td></tr>';
	}
	echo $P ? '' : '<tr><td colspan="10">Zatiaľ nikto neletel.</td></tr>';
	echo '</tbody></table></div>';
	mypl_admin_hladaj();
	echo '</div>';
}

/** Hľadanie v tabuľke podľa data-h riadka. */
function mypl_admin_hladaj() {
	echo "<script>(() => { const r = document.querySelector('.mypl'), h = r.querySelector('[data-k=hladaj]'); if (!h) return; const n = (s) => s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, ''); h.addEventListener('input', () => { const q = n(h.value.trim()); for (const t of r.querySelectorAll('tr[data-h]')) t.hidden = !!q && !t.dataset.h.includes(q); }); })();</script>";
}

function mypl_admin_lety() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$hrac   = (int) ( $_GET['hrac'] ?? 0 ); // phpcs:ignore WordPress.Security.NonceVerification
	$stroj  = sanitize_key( $_GET['stroj'] ?? '' ); // phpcs:ignore WordPress.Security.NonceVerification
	$miesto = isset( $_GET['miesto'] ) ? sanitize_key( $_GET['miesto'] ) : '-'; // phpcs:ignore WordPress.Security.NonceVerification
	mypl_admin_zac( 'Lety', 'Posledných 300 zapísaných letov. Zapíše sa let dlhší ako 20 sekúnd, skúsenosti sú za čas, vzdialenosť a riadne pristátie.' );
	if ( ! mypl_admin_ma_lety() ) {
		echo '<div class="st-b"><p>Zápis letov ešte nie je pripravený.</p></div></div>';
		return;
	}
	$kde = '';
	$arg = array();
	if ( $hrac ) {
		$kde  .= ' AND user_id = %d';
		$arg[] = $hrac;
	}
	if ( isset( MYPL_ADMIN_STROJE[ $stroj ] ) ) {
		$kde  .= ' AND stroj = %s';
		$arg[] = $stroj;
	}
	if ( 'luka' === $miesto || ( '-' !== $miesto && isset( MYPL_ADMIN_MIESTA[ $miesto ] ) ) ) {
		$kde  .= ' AND miesto = %s';
		$arg[] = 'luka' === $miesto ? '' : $miesto;
	}
	$q = 'SELECT * FROM ' . mypl_lety_tab() . " WHERE 1=1$kde ORDER BY cas DESC, id DESC LIMIT 300";
	$L = (array) $wpdb->get_results( $arg ? $wpdb->prepare( $q, $arg ) : $q ); // phpcs:ignore WordPress.DB
	echo '<form class="mypl-f" method="get"><input type="hidden" name="page" value="my-planes-lety">' . ( $hrac ? '<input type="hidden" name="hrac" value="' . (int) $hrac . '">' : '' ) . '<label>Stroj<select name="stroj"><option value="">Všetky</option>';
	foreach ( MYPL_ADMIN_STROJE as $k => $n ) {
		echo '<option value="' . esc_attr( $k ) . '"' . selected( $stroj, $k, false ) . '>' . esc_html( $n ) . '</option>';
	}
	echo '</select></label><label>Odkiaľ<select name="miesto"><option value="-">Odvšadiaľ</option>';
	foreach ( MYPL_ADMIN_MIESTA as $k => $n ) {
		echo '<option value="' . esc_attr( $k ?: 'luka' ) . '"' . selected( $miesto, $k ?: 'luka', false ) . '>' . esc_html( $n ) . '</option>';
	}
	echo '</select></label><button class="button">Ukázať</button>' . ( $hrac ? '<span>Len pilot <b>' . esc_html( mypl_admin_meno( $hrac ) ) . '</b>. <a href="' . esc_url( admin_url( 'admin.php?page=my-planes-lety' ) ) . '">Všetci piloti</a></span>' : '' ) . '</form>';
	echo '<div class="mypl-t"><table class="widefat striped"><thead><tr><th>Kedy</th><th>Pilot</th><th>Stroj</th><th>Odkiaľ</th><th class="c">Trvanie</th><th class="c">Vzdialenosť</th><th class="c">Najvyššie</th><th>Pristátie</th><th class="c">Skúsenosti</th></tr></thead><tbody>';
	foreach ( $L as $r ) {
		echo '<tr><td>' . esc_html( wp_date( 'j. n. Y H:i', intdiv( (int) $r->cas, 1000 ) ) ) . '</td><td><a href="' . esc_url( admin_url( 'admin.php?page=my-planes-lety&hrac=' . (int) $r->user_id ) ) . '">' . esc_html( mypl_admin_meno( (int) $r->user_id ) ) . '</a></td><td>' . esc_html( MYPL_ADMIN_STROJE[ $r->stroj ] ?? $r->stroj ) . '</td><td>' . esc_html( MYPL_ADMIN_MIESTA[ $r->miesto ] ?? $r->miesto ) . '</td><td class="c">' . esc_html( (int) $r->s >= 60 ? mypl_admin_cas( (int) $r->s ) : (int) $r->s . ' s' ) . '</td><td class="c">' . esc_html( number_format( $r->m / 1000, 1, ',', ' ' ) ) . ' km</td><td class="c">' . esc_html( mypl_admin_c( $r->nm ) ) . ' m n. m.</td><td>' . ( (int) $r->pristal ? 'Riadne' : '<span class="mypl-nie">Nie</span>' ) . '</td><td class="c">' . esc_html( mypl_admin_c( $r->xp ) ) . '</td></tr>';
	}
	echo $L ? '' : '<tr><td colspan="9">Žiadne lety.</td></tr>';
	echo '</tbody></table></div></div>';
}

function mypl_admin_stroje() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	mypl_admin_zac( 'Stroje a hangár', 'Stroje, ktoré sa dajú v hangári kúpiť, a hangáre pilotov. Nové stroje a kategórie sa tu objavia samy, len čo ich hangár dostane.' );
	if ( ! defined( 'MYPL_HG_ROGALA' ) ) {
		echo '<div class="st-b"><p>Hangár v tejto verzii hry nie je.</p></div></div>';
		return;
	}
	$H = mypl_admin_hangare();
	$N = array();
	$U = array();
	foreach ( $H as $uid => $q ) {
		foreach ( $q['r'] as $r ) {
			$N[ $r['id'] ]         = 1 + ( $N[ $r['id'] ] ?? 0 );
			$U[ $r['id'] ][ $uid ] = 1;
		}
	}
	echo '<h2>Stroje v predaji</h2><table class="widefat striped" style="max-width:860px"><thead><tr><th>Stroj</th><th>Kategória</th><th class="c">Cena</th><th class="c">Výkup</th><th class="c">Kusov u hráčov</th><th class="c">Pilotov</th></tr></thead><tbody>';
	echo '<tr><td><b>Klubové rogalo</b><small>požičané, má ho každý pilot</small></td><td>Závesné rogalá</td><td class="c">zadarmo</td><td class="c">–</td><td class="c">–</td><td class="c">–</td></tr>';
	foreach ( MYPL_HG_ROGALA as $id => $q ) {
		$c = function_exists( 'mypl_cena' ) ? mypl_cena( 'rogalo.' . $id, $q[1] ) : $q[1];
		echo '<tr><td><b>' . esc_html( $q[0] ) . '</b></td><td>' . esc_html( function_exists( 'mypl_cena_druh' ) ? mypl_cena_druh( $q ) : '' ) . '</td><td class="c">' . esc_html( mypl_admin_eur( $c ) ) . '</td><td class="c">' . esc_html( mypl_admin_eur( $c * ( function_exists( 'mypl_cena' ) ? mypl_cena( 'vykup', 100 * MYPL_HG_VYKUP ) / 100 : MYPL_HG_VYKUP ) ) ) . '</td><td class="c">' . (int) ( $N[ $id ] ?? 0 ) . '</td><td class="c">' . count( $U[ $id ] ?? array() ) . '</td></tr>';
	}
	echo '</tbody></table><p>Jeden pilot môže mať najviac ' . (int) MYPL_HG_MAX . ' strojov. Ceny zmeníš na stránke <a href="' . esc_url( admin_url( 'admin.php?page=my-planes-ceny' ) ) . '">Ceny</a>. Kresby a značky na krídlach schvaľuješ na stránke <a href="' . esc_url( admin_url( 'admin.php?page=my-trains-garaz' ) ) . '">Vozidlá hráčov</a>.</p>';
	echo '<h2>Hangáre pilotov</h2><div class="mypl-f"><label>Hľadať<input type="search" data-k="hladaj" placeholder="Meno pilota alebo stroj"></label></div><div class="mypl-t"><table class="widefat striped"><thead><tr><th>Pilot</th><th>Stroje</th><th class="c">Zaplatené za stroje</th><th>Vylepšenia</th><th>Akrobatický dym</th></tr></thead><tbody>';
	foreach ( $H as $uid => $q ) {
		$m  = mypl_admin_meno( $uid );
		$st = array_map( fn( $r ) => MYPL_HG_ROGALA[ $r['id'] ][0], $q['r'] );
		$vy = array_count_values( array_merge( array(), ...array_values( array_map( fn( $r ) => array_values( array_intersect( (array) ( $r['d']['x'] ?? array() ), array_keys( MYPL_CENY_VYL ) ) ), $q['r'] ) ) ) );
		echo '<tr data-h="' . esc_attr( mb_strtolower( remove_accents( $m . ' ' . implode( ' ', $st ) ) ) ) . '"><td><b>' . esc_html( $m ) . '</b></td><td>' . esc_html( implode( ', ', $st ) ?: '–' ) . '</td><td class="c">' . esc_html( mypl_admin_eur( array_sum( array_map( fn( $r ) => (int) ( $r['cena'] ?? 0 ), $q['r'] ) ) ) ) . '</td><td>' . esc_html( implode( ', ', array_map( fn( $k, $n ) => MYPL_CENY_VYL[ $k ] . ( $n > 1 ? ' ' . $n . '×' : '' ), array_keys( $vy ), $vy ) ) ?: '–' ) . '</td><td>' . ( $q['dym'] ? '<span style="display:inline-block;width:14px;height:14px;border-radius:50%;border:1px solid #8c8f94;vertical-align:-2px;background:' . esc_attr( sanitize_hex_color( $q['dym'] ) ) . '"></span> má' : '–' ) . '</td></tr>';
	}
	echo $H ? '' : '<tr><td colspan="5">Zatiaľ si nikto nič nekúpil.</td></tr>';
	echo '</tbody></table></div>';
	mypl_admin_hladaj();
	echo '</div>';
}

function mypl_admin_letiska() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	mypl_admin_zac( 'Letiská', 'Všetky letiská na mape. Sú spoločné s vlakmi: kúpiť sa dajú v oboch hrách a vlastníctvo je jedno. Predaj, ceny štyroch hlavných letísk a zisk nastavíš na stránke <a href="' . esc_url( admin_url( 'admin.php?page=my-trains-pozemky' ) ) . '">Stavby hráčov</a>, majiteľov zmeníš na stránke <a href="' . esc_url( admin_url( 'admin.php?page=my-trains-vlastnictvo' ) ) . '">Vlastníctvo</a>.' );
	if ( ! function_exists( 'mytn_let_vsetky' ) ) {
		echo '<div class="st-b"><p>Letiská v tejto verzii hry nie sú.</p></div></div>';
		return;
	}
	$n = mytn_let_nast();
	$V = array();
	foreach ( mytn_let_prehlad() as $r ) {
		$V[ $r->letisko ][] = mypl_admin_meno( (int) $r->user_id );
	}
	$L  = mytn_let_vsetky();
	$st = defined( 'MYTN_PLANES_LETISKA' ) ? MYTN_PLANES_LETISKA : array();
	$vl = defined( 'MYTN_VLEKY' ) ? MYTN_VLEKY : array();
	$po = array( 'asfalt', 'betón', 'tráva' );
	echo '<div class="mypl-f"><label>Hľadať<input type="search" data-k="hladaj" placeholder="Letisko, kód alebo majiteľ"></label><span>Letísk: ' . count( $L ) . ', kúpených: ' . count( $V ) . '</span></div>';
	echo '<div class="mypl-t"><table class="widefat striped"><thead><tr><th>Letisko</th><th>Druh</th><th class="c">Dráha</th><th class="c">Cena</th><th>V My Planes</th><th>Majitelia</th></tr></thead><tbody>';
	foreach ( $L as $id => $b ) {
		$kto = $V[ $id ] ?? array();
		$hl  = isset( MYTN_LETISKA[ $id ] );
		$co  = array_filter( array( in_array( $id, $st, true ) ? 'štart' : '', in_array( $id, $vl, true ) ? 'aerovlek' : '' ) );
		echo '<tr data-h="' . esc_attr( mb_strtolower( remove_accents( $b['n'] . ' ' . ( $b['kod'] ?? '' ) . ' ' . implode( ' ', $kto ) ) ) ) . '"><td><b>' . esc_html( $b['n'] ) . '</b><small>' . esc_html( implode( ', ', array_filter( array( $b['kod'] ?? '', empty( $b['st'] ) ? '' : 'stanica ' . $b['st'] ) ) ) ) . '</small></td><td>' . esc_html( $hl ? ( 'liskova' === $id ? 'Športové, hlavné' : 'Hlavné, zarába z letov' ) : ( MYPL_ADMIN_TYPY[ $b['typ'] ?? 'ine' ] ?? 'Malé' ) ) . '</td><td class="c">' . ( empty( $b['dr'] ) ? '–' : esc_html( mypl_admin_c( $b['dr'] ) . ' m, ' . ( $po[ (int) ( $b['po'] ?? 2 ) ] ?? '' ) ) ) . '</td><td class="c">' . esc_html( mypl_admin_eur( mytn_let_cena( $id, $n ) ) ) . '</td><td>' . esc_html( implode( ', ', $co ) ?: '–' ) . '</td><td>' . esc_html( implode( ', ', $kto ) ?: '–' ) . '</td></tr>';
	}
	echo '</tbody></table></div>';
	mypl_admin_hladaj();
	echo '</div>';
}

/** Zápis cien na stránke Ceny. Hangár berie ceny z mypl_cena(), preto je zapnutý; false spraví stránku len na čítanie. */
const MYPL_CENY_ZAPIS = true;

add_action( 'admin_post_mypl_admin_ceny', function () {
	if ( ! MYPL_CENY_ZAPIS ) {
		wp_safe_redirect( admin_url( 'admin.php?page=my-planes-ceny' ) );
		exit;
	}
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Na to nemáš oprávnenie.' );
	}
	check_admin_referer( 'mypl_admin_ceny' );
	$in = isset( $_POST['povodne'] ) ? array() : array_map( 'sanitize_text_field', (array) wp_unslash( $_POST['c'] ?? array() ) );
	function_exists( 'mypl_ceny_uloz' ) && mypl_ceny_uloz( $in );
	wp_safe_redirect( admin_url( 'admin.php?page=my-planes-ceny&ulozene=1' ) );
	exit;
} );

function mypl_admin_ceny() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	mypl_admin_zac( 'Ceny', 'Za čo sa v My Planes platí. Eurá sú spoločné s vlakmi. Zmenená cena platí pre nové nákupy, čo si piloti už kúpili, sa nemení. Ceny letísk sú na stránke <a href="' . esc_url( admin_url( 'admin.php?page=my-planes-letiska' ) ) . '">Letiská</a>.' );
	if ( ! function_exists( 'mypl_cennik' ) || ! mypl_cennik() ) {
		echo '<div class="st-b"><p>Cenník v tejto verzii hry nie je.</p></div></div>';
		return;
	}
	echo empty( $_GET['ulozene'] ) ? '' : '<div class="notice notice-success"><p>Ceny sú uložené.</p></div>'; // phpcs:ignore WordPress.Security.NonceVerification
	$z  = mypl_ceny_zmenene();
	$f  = fn( $v, $j ) => '€' === $j ? mypl_admin_c( $v ) : str_replace( '.', ',', (string) round( $v, 1 ) );
	$sk = '';
	echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="mypl_admin_ceny">';
	wp_nonce_field( 'mypl_admin_ceny' );
	foreach ( mypl_cennik() as $k => $q ) {
		if ( $sk !== $q['sk'] ) {
			echo ( $sk ? '</tbody></table>' : '' ) . '<h2>' . esc_html( $q['sk'] ) . '</h2><table class="widefat striped" style="max-width:860px"><thead><tr><th>Za čo</th><th style="width:190px">Cena</th><th style="width:130px" class="c">Pôvodná</th><th style="width:170px" class="c">Dá sa nastaviť</th></tr></thead><tbody>';
			$sk = $q['sk'];
		}
		echo '<tr><td><label for="c-' . esc_attr( $k ) . '">' . esc_html( $q['n'] ) . '</label>' . ( isset( $z[ $k ] ) ? ' <b class="mypl-nie">zmenená</b>' : '' ) . '</td><td><input type="number" id="c-' . esc_attr( $k ) . '" name="c[' . esc_attr( $k ) . ']" value="' . esc_attr( (string) ( $z[ $k ] ?? $q['d'] ) ) . '" min="' . esc_attr( (string) $q['od'] ) . '" max="' . esc_attr( (string) $q['do'] ) . '" step="' . ( '€' === $q['j'] ? '1' : '0.1' ) . '" style="width:120px"> ' . esc_html( $q['j'] ) . '</td><td class="c">' . esc_html( $f( $q['d'], $q['j'] ) . ' ' . $q['j'] ) . '</td><td class="c">' . esc_html( mypl_admin_c( $q['od'] ) . ' až ' . mypl_admin_c( $q['do'] ) . ' ' . $q['j'] ) . '</td></tr>';
	}
	echo '</tbody></table><p>Štart bez prihlásenia je zadarmo a let sa nezapisuje. Vyvezenie na Predný Choč a na Jakubcovú má majiteľ letiska Lisková zadarmo, aerovlek majiteľ toho letiska. Rogalo sa opotrebúva letom, pristátím a nárazom, kontrola je po piatich hodinách vo vzduchu.</p>';
	echo MYPL_CENY_ZAPIS ? '<p><button class="button button-primary">Uložiť ceny</button> <button class="button" name="povodne" value="1">Vrátiť všetky pôvodné ceny</button></p></form></div>' : '<p><em>Ceny sú zatiaľ len na čítanie, meniť sa budú dať v ďalšej verzii.</em></p></form></div>';
}
