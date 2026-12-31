<?php
/** My Trains: stránka Návštevnosť v administrácii. Údaje zbiera includes/navstevnost.php, vzhľad a grafy má spoločné so stránkou Štatistika. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_NAV_OBDOBIA = array( 7 => '7 dní', 30 => '30 dní', 90 => '90 dní', 365 => 'Rok' );

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Návštevnosť', 'Návštevnosť', 'manage_options', 'my-trains-navstevnost', 'mytn_admin_navstevnost' );
} );

/** Čas v minútach a sekundách, dlhší v hodinách. */
function mytn_nav_cas( $ms ) {
	$s = intdiv( (int) $ms, 1000 );
	return $s >= 3600 ? mytn_st_cas( $s ) : ( $s >= 60 ? intdiv( $s, 60 ) . ' min ' . ( $s % 60 ) . ' s' : $s . ' s' );
}

/** Tabuľka podielov: array( array( názov, počet ) ), $spolu = všetci návštevníci obdobia. */
function mytn_nav_podiely( $nadpis, $prvy, $L, $spolu, $pozn = '' ) {
	echo '<div class="st-b"><h2>' . esc_html( $nadpis ) . '</h2><table class="widefat striped"><thead><tr><th>' . esc_html( $prvy ) . '</th><th class="c">Návštevníci</th><th class="c">Podiel</th></tr></thead><tbody>';
	foreach ( $L as $q ) {
		echo '<tr><td style="word-break:break-word">' . esc_html( $q[0] ) . '</td><td class="c">' . esc_html( mytn_st_c( $q[1] ) ) . '</td><td class="c">' . esc_html( $spolu ? round( 100 * $q[1] / $spolu ) . ' %' : '–' ) . '</td></tr>';
	}
	echo $L ? '' : '<tr><td colspan="3">V tomto období hru nikto neotvoril.</td></tr>';
	echo '</tbody></table>' . ( $pozn ? '<p>' . esc_html( $pozn ) . '</p>' : '' ) . '</div>';
}

function mytn_admin_navstevnost() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$t    = $wpdb->prefix . 'mytn_navst';
	$tn   = $wpdb->prefix . 'mytn_naraz';
	$now  = time() * 1000;
	$obd  = (int) ( $_GET['obd'] ?? 30 ); // phpcs:ignore WordPress.Security.NonceVerification
	$obd  = isset( MYTN_NAV_OBDOBIA[ $obd ] ) ? $obd : 30;
	$pred = fn( $n ) => mytn_ms_datum( mytn_polnoc( $n, $now ) );
	$dnes = $pred( 0 );
	$prvy = (string) $wpdb->get_var( "SELECT MIN(den) FROM $tn" ); // phpcs:ignore WordPress.DB
	mytn_st_styl();
	echo '<style>.nv-r{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:6px 0 0}.nv .nv-r span{color:#1d2327}.nv .nv-r b{margin:0;font-size:24px}.nv-3{grid-template-columns:repeat(3,minmax(0,1fr))!important}@media(max-width:600px){.nv-3{grid-template-columns:minmax(0,1fr)!important}}</style><div class="wrap st nv"><h1>Návštevnosť</h1>';
	if ( ! $prvy ) {
		echo '<div class="st-b"><p style="margin:0">Hru od začiatku počítania ešte nikto neotvoril. Prvé čísla sa objavia, keď ju otvorí prvý hráč. Správca sa neráta.</p></div></div>';
		return;
	}
	$od   = max( $prvy, $pred( $obd - 1 ) );
	$s    = mytn_nav_sucet( $od, $dnes );
	$pr   = $prvy <= $pred( 2 * $obd - 1 ) ? mytn_nav_sucet( $pred( 2 * $obd - 1 ), $pred( $obd ) ) : null; // porovnáva sa, až keď je predošlé obdobie zmerané celé
	$naj  = $wpdb->get_row( $wpdb->prepare( "SELECT den, hod, n FROM $tn WHERE den BETWEEN %s AND %s ORDER BY n DESC, den DESC, hod LIMIT 1", $od, $dnes ) ); // phpcs:ignore WordPress.DB
	$tu   = (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(DISTINCT kto) FROM $t WHERE posl > %d AND tu = 1", $now - MYTN_OZN_TU ) ); // phpcs:ignore WordPress.DB
	$pct  = fn( $a, $b ) => $b ? round( 100 * $a / $b ) . ' %' : '–';
	$d    = fn( $x, $f = 'j. n. Y' ) => ( new DateTimeImmutable( $x ) )->format( $f );
	$priem = fn( $q ) => $q['nav'] ? mytn_nav_cas( intdiv( $q['ms'], $q['nav'] ) ) : '–';
	$dl   = array(
		array( 'Noví hráči s účtom', mytn_st_c( $s['novi'] ), $pct( $s['novi'], $s['ucet'] ) . ' z hráčov s účtom', $pr ? mytn_st_c( $pr['novi'] ) : '' ),
		array( 'Vracajúci sa hráči', mytn_st_c( $s['ucet'] - $s['novi'] ), 'hrali už skôr', $pr ? mytn_st_c( $pr['ucet'] - $pr['novi'] ) : '' ),
		array( 'Priemerná návšteva', $priem( $s ), 'návštev spolu ' . mytn_st_c( $s['nav'] ), $pr ? $priem( $pr ) : '' ),
		array( 'Najviac naraz', mytn_st_c( $naj ? $naj->n : 0 ), $naj ? $d( $naj->den ) . ' okolo ' . $naj->hod . ':00' : '', '' ),
	);
	// stĺpce grafu: do mesiaca po dňoch, do štvrťroka po týždňoch, inak po mesiacoch; dni pred začiatkom počítania sa neukazujú
	$dni = 1 + (int) round( ( strtotime( $dnes ) - strtotime( $od ) ) / 86400 );
	$ako = $dni <= 31 ? 0 : ( $dni <= 190 ? 1 : 2 );
	$sk  = array( 'den', 'GREATEST(DATE_SUB(den, INTERVAL WEEKDAY(den) DAY), DATE(%s))', "GREATEST(DATE_FORMAT(den, '%%Y-%%m-01'), DATE(%s))" )[ $ako ];
	$sk  = $ako ? $wpdb->prepare( $sk, $od ) : $sk; // phpcs:ignore WordPress.DB
	$G   = array();
	for ( $x = new DateTimeImmutable( $od ); $x->format( 'Y-m-d' ) <= $dnes; $x = $x->modify( '+1 day' ) ) {
		$k = max( $od, ( $ako ? $x->modify( 1 === $ako ? 'monday this week' : 'first day of this month' ) : $x )->format( 'Y-m-d' ) );
		$G[ $k ] = array( $d( $k, 2 === $ako ? 'n/Y' : 'j. n.' ), ( 1 === $ako ? 'týždeň od ' : '' ) . $d( $k, 2 === $ako ? 'n/Y' : 'j. n. Y' ), 0, 0, 0 );
	}
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT $sk k, COUNT(DISTINCT kto) a, COUNT(DISTINCT IF(hral = 1, kto, NULL)) b FROM $t WHERE nav + menu + jazda > 0 AND den BETWEEN %s AND %s GROUP BY k", $od, $dnes ) ) as $r ) { // phpcs:ignore WordPress.DB
		$G[ $r->k ][2] = (int) $r->a;
		$G[ $r->k ][3] = (int) $r->b;
	}
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT $sk k, MAX(n) a FROM $tn WHERE den BETWEEN %s AND %s GROUP BY k", $od, $dnes ) ) as $r ) { // phpcs:ignore WordPress.DB
		$G[ $r->k ][4] = (int) $r->a;
	}
	$graf  = fn( $i ) => array_map( fn( $q ) => array( $q[0], $q[1], $q[ $i ] ), array_values( $G ) );
	$kedy  = array( 'po dňoch', 'po týždňoch', 'po mesiacoch' )[ $ako ];
	$prvyS = array( 'Deň', 'Týždeň', 'Mesiac' )[ $ako ];
	$ludia = array( 'návštevník', 'návštevníci', 'návštevníkov' );
	$hod   = array_fill( 0, 24, 0 );
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT hod, MAX(n) a FROM $tn WHERE den BETWEEN %s AND %s GROUP BY hod", $od, $dnes ) ) as $r ) { // phpcs:ignore WordPress.DB
		$hod[ (int) $r->hod ] = (int) $r->a;
	}
	$zdroje = array_map( fn( $r ) => array( '' === $r->zdroj ? 'Priamo alebo neznáme' : $r->zdroj, (int) $r->n ), (array) $wpdb->get_results( $wpdb->prepare( "SELECT zdroj, COUNT(DISTINCT kto) n FROM $t WHERE nav + menu + jazda > 0 AND den BETWEEN %s AND %s GROUP BY zdroj ORDER BY n DESC, zdroj LIMIT 15", $od, $dnes ) ) ); // phpcs:ignore WordPress.DB
	?>
		<div class="st-k nv-3"><?php foreach ( array( 'Dnes' => 0, 'Za 7 dní' => 6, 'Za 30 dní' => 29 ) as $n => $k ) : $q = mytn_nav_sucet( $pred( $k ), $dnes ); ?>
			<div><span><?php echo esc_html( $n ); ?></span><?php foreach ( array( 'Hráči s účtom' => 'ucet', 'Bez prihlásenia' => 'hostia', 'Spolu aj jazdili' => 'hrali' ) as $m => $x ) : ?><p class="nv-r"><span><?php echo esc_html( $m . ( $k && 'hostia' === $x ? ', súčet po dňoch' : '' ) ); ?></span><b><?php echo esc_html( mytn_st_c( $q[ $x ] ) ); ?></b></p><?php endforeach; ?><?php echo $prvy > $pred( $k ) ? '<small>zatiaľ len od ' . esc_html( $d( $prvy ) ) . '</small>' : ''; ?></div>
		<?php endforeach; ?></div>
		<div class="st-o"><?php foreach ( MYTN_NAV_OBDOBIA as $k => $n ) : ?>
			<a class="button<?php echo $k === $obd ? ' button-primary' : ''; ?>"<?php echo $k === $obd ? ' aria-current="page"' : ''; ?> href="<?php echo esc_url( admin_url( 'admin.php?page=my-trains-navstevnost&obd=' . $k ) ); ?>"><?php echo esc_html( $n ); ?></a>
		<?php endforeach; ?><span><?php echo esc_html( $d( $od ) . ' až ' . $d( $dnes ) . '. Práve teraz má hru otvorenú: ' . $tu ); ?></span></div>
		<div class="st-k"><?php foreach ( $dl as $q ) : ?>
			<div><span><?php echo esc_html( $q[0] ); ?></span><b><?php echo esc_html( $q[1] ); ?></b><small><?php echo esc_html( $q[2] ); ?></small><?php echo '' === $q[3] ? '' : '<small>predtým ' . esc_html( $q[3] ) . '</small>'; ?></div>
		<?php endforeach; ?></div>
		<div class="st-2">
			<?php
			mytn_st_graf( 'Koľko ľudí hru otvorilo ' . $kedy, $graf( 2 ), $ludia, $prvyS );
			mytn_st_graf( 'Koľko z nich aj jazdilo ' . $kedy, $graf( 3 ), $ludia, $prvyS );
			mytn_st_graf( 'Najviac ľudí naraz ' . $kedy, $graf( 4 ), $ludia, $prvyS );
			mytn_st_graf( 'Najviac ľudí naraz podľa hodiny', array_map( fn( $i, $n ) => array( $i . ':00', 'od ' . $i . ':00 do ' . ( $i + 1 ) . ':00', $n ), array_keys( $hod ), $hod ), $ludia, 'Hodina' );
			mytn_nav_podiely( 'Odkiaľ prišli', 'Web', $zdroje, $s['ludia'], 'Priamo znamená napísanú adresu, záložku alebo odkaz zo správy. Niektoré weby a aplikácie, odkiaľ návštevník prišiel, neprezradia.' );
			mytn_nav_podiely( 'Na čom a ako hrajú', 'Návštevník', $s['ludia'] ? array( array( 'Počítač', $s['pc'] ), array( 'Mobil alebo tablet', $s['mobil'] ), array( 'Prihlásený', $s['ucet'] ), array( 'Bez prihlásenia', $s['hostia'] ) ) : array(), $s['ludia'], 'Kto hral na počítači aj na mobile, môže byť v oboch riadkoch.' );
			?>
		</div>
		<p>Návštevnosť sa počíta od <?php echo esc_html( $d( $prvy ) ); ?>. Staršie dni hra nezaznamenávala, preto tu nie sú. Správca, skúšobné účty a roboty sa nerátajú. Hráč s účtom sa za celé obdobie ráta raz. Neprihláseného hra medzi dňami zámerne nepozná, preto sa ráta každý deň znova a nedá sa povedať, či je nový. Ráta sa len čas, keď je hra na obrazovke. IP adresy sa neukladajú, do prehliadača sa kvôli štatistike nič nezapisuje a údaje sa po <?php echo (int) MYTN_NAV_DNI; ?> dňoch mažú.</p>
	</div>
	<?php
	mytn_st_skript();
}
