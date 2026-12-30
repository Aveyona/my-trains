<?php
/** My Trains: stránka Štatistika v administrácii. Čísla počíta includes/statistika.php. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_ST_OBDOBIA = array( 7 => '7 dní', 30 => '30 dní', 90 => '90 dní', 0 => 'Od začiatku' );
const MYTN_ST_DRUHY   = array( 'osobak' => 'Osobný vlak', 'rychlik' => 'Rýchlik', 'ic' => 'InterCity', 'nocny' => 'Nočný rýchlik', 'naklad' => 'Nákladný vlak', 'servis' => 'Servis trate', 'rusen' => 'Presun rušňa', 'posun' => 'Posun v stanici', 'preteky' => 'Preteky' );

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Štatistika', 'Štatistika', 'manage_options', 'my-trains-statistika', 'mytn_admin_statistika' );
} );

function mytn_st_c( $n ) {
	return number_format( $n, 0, ',', ' ' );
}

function mytn_st_cas( $s ) {
	return $s >= 3600 ? mytn_st_c( floor( $s / 3600 ) ) . ' h ' . ( intdiv( $s, 60 ) % 60 ) . ' min' : intdiv( $s, 60 ) . ' min';
}

/** Najbližšie okrúhle číslo nad $n, aby mriežka grafu mala celé hodnoty. */
function mytn_st_strop( $n ) {
	for ( $r = 1; ; $r *= 10 ) {
		foreach ( array( 2, 4, 10 ) as $k ) {
			if ( $n <= $k * $r ) {
				return $k * $r;
			}
		}
	}
}

/** Stĺpcový graf. $L = array( array( popis osi, celý popis, hodnota ) ), $tvary = tvary slova k hodnote. Pod grafom je tá istá tabuľka. */
function mytn_st_graf( $nadpis, $L, $tvary, $prvy ) {
	$max  = mytn_st_strop( max( 1, max( array_column( $L, 2 ) ) ) );
	$krok = (int) ceil( count( $L ) / 8 );
	echo '<div class="st-b"><h2>' . esc_html( $nadpis ) . '</h2><div class="st-g"><div class="st-y"><span>' . esc_html( mytn_st_c( $max ) ) . '</span><span>' . esc_html( mytn_st_c( $max / 2 ) ) . '</span><span>0</span></div><div class="st-p">';
	foreach ( $L as $i => $q ) {
		echo '<div class="st-s" data-h="' . esc_attr( mytn_st_c( $q[2] ) . ' ' . mytn_st_tvar( $q[2], $tvary ) ) . '" data-n="' . esc_attr( $q[1] ) . '"><i style="height:' . esc_attr( round( $q[2] / $max * 100, 2 ) ) . '%"></i>' . ( 0 === $i % $krok ? '<em>' . esc_html( $q[0] ) . '</em>' : '' ) . '</div>';
	}
	echo '</div></div><details><summary>Zobraziť ako tabuľku</summary><table class="widefat striped"><thead><tr><th>' . esc_html( $prvy ) . '</th><th class="c">' . esc_html( mb_strtoupper( mb_substr( $tvary[1], 0, 1 ) ) . mb_substr( $tvary[1], 1 ) ) . '</th></tr></thead><tbody>';
	foreach ( $L as $q ) {
		echo '<tr><td>' . esc_html( $q[1] ) . '</td><td class="c">' . esc_html( mytn_st_c( $q[2] ) ) . '</td></tr>';
	}
	echo '</tbody></table></details></div>';
}

function mytn_st_tvar( $n, $t ) {
	return 1 === (int) $n ? $t[0] : ( $n > 1 && $n < 5 ? $t[1] : $t[2] );
}

/** Dni obdobia zoskupené na stĺpce: do 31 dní po dňoch, do pol roka po týždňoch, inak po mesiacoch. */
function mytn_st_stlpce( $s, $od, $do ) {
	$dni = (int) round( ( $do - $od ) / MYTN_DEN_MS );
	$ako = $dni <= 31 ? 'den' : ( $dni <= 190 ? 'tyzden' : 'mesiac' );
	$o   = array();
	$d   = ( new DateTimeImmutable( mytn_ms_datum( $od ) ) );
	$kon = mytn_ms_datum( $do - 1 );
	for ( ; $d->format( 'Y-m-d' ) <= $kon; $d = $d->modify( '+1 day' ) ) {
		$k = 'den' === $ako ? $d : $d->modify( 'tyzden' === $ako ? 'monday this week' : 'first day of this month' );
		$i = $k->format( 'Y-m-d' );
		if ( ! isset( $o[ $i ] ) ) {
			$o[ $i ] = array( 'os' => $k->format( 'mesiac' === $ako ? 'n/Y' : 'j. n.' ), 'n' => ( 'tyzden' === $ako ? 'týždeň od ' : '' ) . $k->format( 'mesiac' === $ako ? 'n/Y' : 'j. n. Y' ), 'hotova' => 0, 'h' => array() );
		}
		$q                 = $s['dni'][ $d->format( 'Y-m-d' ) ] ?? null;
		$o[ $i ]['hotova'] += $q ? $q['hotova'] : 0;
		$o[ $i ]['h']      += $q ? $q['h'] : array();
	}
	return array( $ako, array_values( $o ) );
}

function mytn_st_styl() {
	?>
	<style>
		.st{max-width:1180px}.st .c{text-align:right;white-space:nowrap}.st-o{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:12px 0 16px}.st-o span{margin-left:10px;color:#50575e}
		.st-k{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0 0 16px}.st-k div,.st-b{background:#fff;border:1px solid #c3c4c7;padding:14px 18px}.st-k span,.st-k small{display:block;color:#50575e}.st-k b{display:block;margin:4px 0;font-size:24px;line-height:1.25;color:#1d2327}
		.st-b h2{margin:0 0 14px;font-size:15px}.st-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:0 0 16px;align-items:start}.st-b p{margin:10px 0 0;color:#50575e}
		.st-g{display:flex;gap:10px;height:190px;margin-bottom:28px}.st-y{display:flex;flex-direction:column;justify-content:space-between;margin:-8px 0;color:#50575e;font-size:12px;text-align:right}.st-p{position:relative;flex:1;display:flex;border-bottom:1px solid #a7aaad;background:linear-gradient(#e2e4e7,#e2e4e7) 0 0/100% 1px no-repeat,linear-gradient(#e2e4e7,#e2e4e7) 0 50%/100% 1px no-repeat}
		.st-s{position:relative;flex:1;display:flex;align-items:flex-end;justify-content:center;padding:0 1px;min-width:0}.st-s i{display:block;width:100%;max-width:24px;border-radius:4px 4px 0 0;background:#2271b1}.st-s:hover i{background:#135e96}.st-s em{position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:6px;font-style:normal;font-size:12px;color:#50575e;white-space:nowrap}
		.st-t{position:fixed;z-index:99;pointer-events:none;padding:7px 11px;border-radius:4px;background:#1d2327;color:#dcdcde;font-size:12px}.st-t b{display:block;font-size:14px;color:#fff}.st summary{cursor:pointer;color:#2271b1}.st details table{margin-top:10px}.st-w{overflow-x:auto}
		@media(max-width:960px){.st-k{grid-template-columns:repeat(2,minmax(0,1fr))}.st-2{grid-template-columns:minmax(0,1fr)}}@media(max-width:600px){.st-k div,.st-b{padding:12px}.st-k b{font-size:19px}}
		.st-f{display:inline-block;white-space:nowrap;padding:2px 8px;border-radius:3px;font-size:12px;font-weight:400;line-height:1.5;background:#d8efdc;color:#0b4a1c;vertical-align:middle}.st-f.zle{background:#8a1f1f;color:#fff}.st-f.pozor{background:#fbe3cf;color:#6e2f00}.st td{vertical-align:middle}
	</style>
	<?php
}

function mytn_st_skript() {
	?>
	<script>
	(function () { var T = document.createElement('div'), b = document.createElement('b'), s = document.createElement('span'); T.className = 'st-t'; T.hidden = true; T.append(b, s); document.querySelector('.st').append(T);
		document.querySelectorAll('.st-p').forEach(function (p) { p.addEventListener('pointermove', function (e) { var q = e.target.closest('.st-s'); T.hidden = !q; if (!q) return; b.textContent = q.dataset.h; s.textContent = q.dataset.n; var w = T.offsetWidth; T.style.left = Math.max(4, Math.min(innerWidth - w - 4, e.clientX - w / 2)) + 'px'; T.style.top = e.clientY - T.offsetHeight - 14 + 'px'; }); p.addEventListener('pointerleave', function () { T.hidden = true; }); });
	})();
	</script>
	<?php
}

function mytn_st_zalozky( $k ) {
	echo '<nav class="nav-tab-wrapper" style="margin:0 0 16px">';
	foreach ( array( 'Prehľad hry' => admin_url( 'admin.php?page=my-trains-statistika' ), 'Financie hráčov' => mytn_fin_url() ) as $n => $u ) {
		echo '<a class="nav-tab' . ( $k-- ? '' : ' nav-tab-active' ) . '" href="' . esc_url( $u ) . '">' . esc_html( $n ) . '</a>';
	}
	echo '</nav>';
}

function mytn_admin_statistika() {
	global $wpdb;
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$hrac = (int) ( $_GET['hrac'] ?? 0 ); // phpcs:ignore WordPress.Security.NonceVerification
	$hrac = $hrac && get_userdata( $hrac ) ? $hrac : 0;
	if ( $hrac || ! empty( $_GET['fin'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		mytn_st_styl();
		echo '<div class="wrap st"><h1>Štatistika</h1>';
		mytn_st_zalozky( 1 );
		$hrac ? mytn_admin_fin_hrac( $hrac ) : mytn_admin_fin_zoznam();
		echo '</div>';
		mytn_st_skript();
		return;
	}
	$p    = $wpdb->prefix;
	$now  = time() * 1000;
	$obd  = (int) ( $_GET['obd'] ?? 30 ); // phpcs:ignore WordPress.Security.NonceVerification
	$obd  = isset( MYTN_ST_OBDOBIA[ $obd ] ) ? $obd : 30;
	$prva = (int) $wpdb->get_var( "SELECT MIN(start) FROM {$p}mytn_misie WHERE start > 0" ); // phpcs:ignore WordPress.DB
	$do   = mytn_polnoc( -1 );
	$od   = $obd ? mytn_polnoc( $obd - 1 ) : mytn_polnoc( 0, $prva ? $prva : $now );
	$kluc = 'mytn_st_' . $obd;
	$data = get_transient( $kluc );
	if ( ! is_array( $data ) || $data['od'] !== $od ) {
		$data = array( 'od' => $od, 'cas' => time(), 's' => mytn_statistika( $od, $do ), 'p' => $obd ? mytn_statistika( mytn_polnoc( 2 * $obd - 1 ), $od, 0 ) : null );
		set_transient( $kluc, $data, 5 * MINUTE_IN_SECONDS );
	}
	$s    = $data['s'];
	$pr   = $data['p'];
	$dnes = (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$p}mytn_hraci WHERE cas > %d" . mytn_bez_testerov(), $now - 40000 ) ); // phpcs:ignore WordPress.DB
	$dod  = (string) $wpdb->get_var( "SELECT MIN(den) FROM {$p}mytn_dni" ); // phpcs:ignore WordPress.DB
	$cel  = $wpdb->get_row( "SELECT COUNT(*) n, SUM(peniaze) eur FROM {$p}mytn_profil WHERE 1 = 1" . mytn_bez_testerov() ); // phpcs:ignore WordPress.DB
	$pct  = function ( $a, $b ) {
		return $b ? round( 100 * $a / $b ) . ' %' : '–';
	};
	$od2  = $pr && $dod && $dod <= mytn_ms_datum( mytn_polnoc( 2 * $obd - 1 ) ); // čo hra meria len od tejto verzie, sa porovná, až keď je predošlé obdobie zmerané celé
	$dl   = array( // názov, hodnota, predtým, doplnok
		array( 'Aktívni hráči', mytn_st_c( $s['aktivni'] ), $od2 ? mytn_st_c( $pr['aktivni'] ) : '', '' ),
		array( 'Noví hráči', mytn_st_c( $s['novi'] ), $pr ? mytn_st_c( $pr['novi'] ) : '', '' ),
		array( 'Splnené jazdy', mytn_st_c( $s['hotova'] ), $pr ? mytn_st_c( $pr['hotova'] ) : '', $pct( $s['hotova'], $s['jazdy'] ) . ' zo začatých' ),
		array( 'Najazdené v jazdách', mytn_st_c( $s['km'] ) . ' km', $pr ? mytn_st_c( $pr['km'] ) . ' km' : '', '' ),
		array( 'Vyplatené odmeny', mytn_st_c( $s['eur'] ) . ' €', $pr ? mytn_st_c( $pr['eur'] ) . ' €' : '', '' ),
		array( 'Skončené nehodou', mytn_st_c( $s['havaria'] ), $pr ? mytn_st_c( $pr['havaria'] ) : '', $pct( $s['havaria'], $s['jazdy'] ) . ' zo začatých' ),
	);
	$dl[] = array( 'Čas vo vlaku', mytn_st_cas( $s['sek'] ), $od2 ? mytn_st_cas( $pr['sek'] ) : '', 'aj voľná jazda' );
	$dl[] = array( 'Otvorenia hry', mytn_st_c( $s['otv'] ), $od2 ? mytn_st_c( $pr['otv'] ) : '', 'z toho ' . mytn_st_c( $s['otvn'] ) . ' bez prihlásenia' );
	list( $ako, $St ) = mytn_st_stlpce( $s, $od, $do );
	$kedy = array( 'den' => 'po dňoch', 'tyzden' => 'po týždňoch', 'mesiac' => 'po mesiacoch' )[ $ako ];
	$prvy = array( 'den' => 'Deň', 'tyzden' => 'Týždeň', 'mesiac' => 'Mesiac' )[ $ako ];
	$st   = mytn_stanice_siet();
	$rus  = array();
	foreach ( (array) $wpdb->get_results( "SELECT user_id, meta_value FROM {$wpdb->usermeta} WHERE meta_key = 'mytn_stat'" . mytn_bez_testerov() ) as $r ) { // phpcs:ignore WordPress.DB
		foreach ( (array) ( json_decode( $r->meta_value, true )['rus'] ?? array() ) as $k => $m ) {
			$rus[ $k ]      = $rus[ $k ] ?? array( 0, 0 );
			$rus[ $k ][0] += (int) $m;
			++$rus[ $k ][1];
		}
	}
	arsort( $rus );
	mytn_st_styl();
	?>
	<div class="wrap st">
		<h1>Štatistika</h1>
		<?php mytn_st_zalozky( 0 ); ?>
		<div class="st-o"><?php foreach ( MYTN_ST_OBDOBIA as $k => $n ) : ?>
			<a class="button<?php echo $k === $obd ? ' button-primary' : ''; ?>"<?php echo $k === $obd ? ' aria-current="page"' : ''; ?> href="<?php echo esc_url( admin_url( 'admin.php?page=my-trains-statistika&obd=' . $k ) ); ?>"><?php echo esc_html( $n ); ?></a>
		<?php endforeach; ?><span><?php echo esc_html( mytn_ms_datum( $od, 'j. n. Y' ) . ' až ' . mytn_ms_datum( $now, 'j. n. Y' ) . '. Práve teraz online: ' . $dnes ); ?></span></div>
		<div class="st-k"><?php foreach ( $dl as $q ) : ?>
			<div><span><?php echo esc_html( $q[0] ); ?></span><b><?php echo esc_html( $q[1] ); ?></b><small><?php echo esc_html( $q[3] ); ?></small><?php echo '' === $q[2] ? '' : '<small>predtým ' . esc_html( $q[2] ) . '</small>'; ?></div>
		<?php endforeach; ?></div>
		<div class="st-2">
			<?php
			mytn_st_graf( 'Splnené jazdy ' . $kedy, array_map( function ( $q ) {
				return array( $q['os'], $q['n'], $q['hotova'] );
			}, $St ), array( 'splnená jazda', 'splnené jazdy', 'splnených jázd' ), $prvy );
			mytn_st_graf( 'Aktívni hráči ' . $kedy, array_map( function ( $q ) {
				return array( $q['os'], $q['n'], count( $q['h'] ) );
			}, $St ), array( 'hráč', 'hráči', 'hráčov' ), $prvy );
			$H = array();
			foreach ( $s['hodiny'] as $i => $n ) {
				$H[] = array( $i . ':00', 'od ' . $i . ':00 do ' . ( $i + 1 ) . ':00', $n );
			}
			mytn_st_graf( 'O ktorej hodine hráči začínajú jazdu', $H, array( 'začatá jazda', 'začaté jazdy', 'začatých jázd' ), 'Hodina' );
			?>
			<div class="st-b"><h2>Druhy jázd</h2><div class="st-w"><table class="widefat striped"><thead><tr><th>Druh</th><th class="c">Začaté</th><th class="c">Splnené</th><th class="c">Kilometre</th><th class="c">Hodnotenie</th></tr></thead><tbody>
			<?php foreach ( $s['druhy'] as $k => $q ) : ?>
				<tr><td><?php echo esc_html( MYTN_ST_DRUHY[ $k ] ?? $k ); ?></td><td class="c"><?php echo esc_html( mytn_st_c( $q['n'] ) ); ?></td><td class="c"><?php echo esc_html( $pct( $q['ok'], $q['n'] ) ); ?></td><td class="c"><?php echo esc_html( mytn_st_c( $q['km'] ) ); ?></td><td class="c"><?php echo esc_html( $q['hodn'] ? round( $q['hod'] / $q['hodn'] ) . ' zo 100' : '–' ); ?></td></tr>
			<?php endforeach; ?>
			<?php echo $s['druhy'] ? '' : '<tr><td colspan="5">V tomto období nikto nejazdil.</td></tr>'; ?>
			</tbody></table></div></div>
			<div class="st-b"><h2>Najaktívnejší hráči</h2><div class="st-w"><table class="widefat striped"><thead><tr><th>Hráč</th><th class="c">Splnené jazdy</th><th class="c">Kilometre</th><th class="c">Zarobené</th><th class="c">Čas vo vlaku</th></tr></thead><tbody>
			<?php foreach ( array_slice( $s['hraci'], 0, 15, true ) as $u => $q ) : ?>
				<tr><td><a href="<?php echo esc_url( mytn_fin_url( $u ) ); ?>"><?php echo esc_html( mytn_meno( $u ) ); ?></a></td><td class="c"><?php echo esc_html( mytn_st_c( $q['jazdy'] ) ); ?></td><td class="c"><?php echo esc_html( mytn_st_c( $q['km'] ) ); ?></td><td class="c"><?php echo esc_html( mytn_st_c( $q['eur'] ) ); ?> €</td><td class="c"><?php echo esc_html( $q['sek'] ? mytn_st_cas( $q['sek'] ) : '–' ); ?></td></tr>
			<?php endforeach; ?>
			<?php echo $s['hraci'] ? '' : '<tr><td colspan="5">V tomto období nikto nejazdil.</td></tr>'; ?>
			</tbody></table></div></div>
			<div class="st-b"><h2>Najčastejšie stanice</h2><table class="widefat striped"><thead><tr><th>Stanica</th><th class="c">Začiatok alebo cieľ jazdy</th></tr></thead><tbody>
			<?php foreach ( array_slice( array_intersect_key( $s['stanice'], $st ), 0, 10, true ) as $k => $n ) : ?>
				<tr><td><?php echo esc_html( $st[ $k ][0] ); ?></td><td class="c"><?php echo esc_html( mytn_st_c( $n ) ); ?></td></tr>
			<?php endforeach; ?>
			</tbody></table></div>
			<div class="st-b"><h2>Najobľúbenejšie rušne od začiatku</h2><table class="widefat striped"><thead><tr><th>Rušeň</th><th class="c">Najazdené</th><th class="c">Hráči</th></tr></thead><tbody>
			<?php foreach ( array_slice( $rus, 0, 10, true ) as $k => $q ) : ?>
				<tr><td><?php echo esc_html( strtoupper( $k ) ); ?></td><td class="c"><?php echo esc_html( mytn_st_c( $q[0] / 1000 ) ); ?> km</td><td class="c"><?php echo esc_html( mytn_st_c( $q[1] ) ); ?></td></tr>
			<?php endforeach; ?>
			<?php echo $rus ? '' : '<tr><td colspan="3">Zatiaľ nikto nejazdil.</td></tr>'; ?>
			</tbody></table></div>
		</div>
		<p>V hre je spolu <?php echo esc_html( mytn_st_c( (int) $cel->n ) . ' ' . mytn_st_tvar( (int) $cel->n, array( 'hráč', 'hráči', 'hráčov' ) ) ); ?> s profilom a na účtoch majú <?php echo esc_html( mytn_st_c( (int) $cel->eur ) ); ?> herných €. Skúšobné účty sa nerátajú. Čísla sa obnovujú každých 5 minút, naposledy o <?php echo esc_html( mytn_ms_datum( $data['cas'] * 1000, 'G:i' ) ); ?>.<?php echo $dod ? ' Čas vo vlaku a otvorenia hry sa merajú od ' . esc_html( ( new DateTimeImmutable( $dod ) )->format( 'j. n. Y' ) ) . '.' : ' Čas vo vlaku a otvorenia hry sa začnú merať od tejto verzie.'; ?></p>
	</div>
	<?php
	mytn_st_skript();
}
