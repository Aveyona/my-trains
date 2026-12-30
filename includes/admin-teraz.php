<?php
/** My Trains: stránka Práve teraz. Kto má otvorenú hru, kto jazdí, kde je, kam ide a akou rýchlosťou. Obnovuje sa sama každých 10 sekúnd. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Práve teraz', 'Práve teraz', 'manage_options', 'my-trains-teraz', 'mytn_admin_teraz' );
} );

add_action( 'wp_ajax_mytn_teraz', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( '', '', array( 'response' => 403 ) );
	}
	nocache_headers();
	mytn_teraz_obsah();
	exit;
} );

/** Najbližšia stanica k polohe: array( názov, km ). */
function mytn_teraz_pri( $x, $y ) {
	$naj = array( '', INF );
	foreach ( mytn_stanice_siet() as $s ) {
		$d = mytn_vzd( $x, $y, $s[1] / 1e7, $s[2] / 1e7 );
		if ( $d < $naj[1] ) {
			$naj = array( (string) $s[0], $d );
		}
	}
	return $naj;
}

/** Hráči vo vlakoch pre stránku; $hr = riadky tabuľky mytn_hraci. */
function mytn_teraz_vlaky( $hr, $now ) {
	$S = mytn_stanice_siet();
	$o = array();
	foreach ( $hr as $r ) {
		$d = json_decode( $r->data, true );
		if ( ! is_array( $d ) ) {
			continue;
		}
		$typ = preg_replace( '/q[0-9a-z]{1,8}$/', '', (string) ( $d['rus'] ?? '' ) );
		$st  = (int) ( $d['stoji'] ?? -1 );
		$pri = isset( $d['x'], $d['y'] ) ? mytn_teraz_pri( $d['x'], $d['y'] ) : array( '', INF );
		$v   = abs( (float) ( $d['v'] ?? 0 ) ) * 3.6;
		$o[ (int) $r->user_id ] = array(
			'rezim' => 'online' === $r->rezim ? 'Online' : 'Voľná jazda',
			'rusen' => (string) ( mytn_cennik()['r'][ $typ ]['n'] ?? $typ ),
			'voz'   => count( (array) ( $d['voz'] ?? array() ) ),
			'vlak'  => trim( (string) ( $d['misia'] ?? '' ) ) ?: (string) ( $d['vlak'] ?? '' ),
			'kde'   => isset( $S[ $st ] ) ? 'stojí v stanici ' . $S[ $st ][0] : ( $pri[1] < 1.2 ? 'v stanici ' . $pri[0] : ( $pri[1] < 100 ? number_format( $pri[1], $pri[1] < 10 ? 1 : 0, ',', ' ' ) . ' km od stanice ' . $pri[0] : 'neznáme miesto' ) ),
			'ciel'  => (string) ( $S[ (int) ( $d['ciel'] ?? -1 ) ][0] ?? '' ),
			'v'     => $v,
			'lim'   => (int) ( $d['lim'] ?? 0 ),
			'mes'   => (int) ( $d['mes'] ?? 0 ),
			'st'    => $v < 0.5 ? max( 0, intdiv( $now - (int) ( $d['sod'] ?? $now ), 60000 ) ) : -1,
			'mapa'  => isset( $d['x'], $d['y'] ) ? 'https://www.openstreetmap.org/?mlat=' . (float) $d['y'] . '&mlon=' . (float) $d['x'] . '#map=14/' . (float) $d['y'] . '/' . (float) $d['x'] : '',
		);
	}
	return $o;
}

function mytn_teraz_obsah() {
	global $wpdb;
	$now = mytn_ch_teraz();
	$V   = mytn_teraz_vlaky( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, rezim, data FROM {$wpdb->prefix}mytn_hraci WHERE cas > %d ORDER BY user_id", $now - 1000 * MYTN_ZIVY ) ), $now ); // phpcs:ignore WordPress.DB
	$D   = array_column( mytn_vypravcovia_mapa(), null, 'id' );
	$T   = mytn_tu( $now );
	$S   = mytn_stanice_siet();
	$ho  = array_filter( $T, fn( $r ) => ! (int) $r->user_id );
	$odk = array();
	foreach ( $T as $r ) {
		if ( (int) $r->user_id ) {
			$odk[ (int) $r->user_id ] = $r;
		}
	}
	$U = array_unique( array_merge( array_keys( $V ), array_map( 'intval', array_keys( $D ) ), array_keys( $odk ) ) );
	if ( $U ) {
		cache_users( $U );
	}
	$C = mytn_caka_spravca();
	if ( $C ) {
		echo '<p class="ca"><b>Čaká na teba:</b> ';
		foreach ( $C as $str => $q ) {
			echo '<a href="' . esc_url( admin_url( 'admin.php?page=' . $str ) ) . '">' . esc_html( $q[1] ) . '</a> ';
		}
		echo '</p>';
	}
	echo '<div class="st-k"><div><span>V hre</span><b>' . ( count( $U ) + count( $ho ) ) . '</b></div><div><span>Vo vlaku</span><b>' . ( count( $V ) + count( array_filter( $ho, fn( $r ) => 'jazda' === $r->kde ) ) ) . '</b></div><div><span>Výpravcovia</span><b>' . count( $D ) . '</b></div><div><span>Neprihlásení</span><b>' . count( $ho ) . '</b></div></div>';
	echo '<div class="k"><table class="widefat striped"><thead><tr><th>Hráč</th><th>Čo robí</th><th>Kde je</th><th>Kam ide</th><th>Rýchlosť</th><th>V hre</th><th></th></tr></thead><tbody>';
	foreach ( $U as $u ) {
		$q   = $V[ $u ] ?? null;
		$co  = $q ? $q['rusen'] . ( $q['voz'] ? ', ' . $q['voz'] . ' ' . mytn_st_tvar( $q['voz'], array( 'vozeň', 'vozne', 'vozňov' ) ) : '' ) : ( isset( $D[ $u ] ) ? 'Riadi premávku' : ( 'jazda' === ( $odk[ $u ]->kde ?? '' ) ? 'Jazdí sám, bez pripojenia' : 'Je v menu' ) );
		$kde = $q ? $q['kde'] : ( isset( $D[ $u ] ) ? ( $S[ $D[ $u ]['st'] ][0] ?? 'celé Slovensko' ) : '' );
		echo '<tr><td><a class="t" href="' . esc_url( admin_url( 'admin.php?page=my-trains-rusnovodici&hrac=' . $u ) ) . '">' . esc_html( mytn_meno( $u ) ) . '</a></td><td>' . esc_html( $co ) . ( $q ? '<small>' . esc_html( $q['rezim'] . ( $q['vlak'] && $q['rezim'] !== mb_convert_case( $q['vlak'], MB_CASE_TITLE ) && 'voľná jazda' !== $q['vlak'] ? ', ' . $q['vlak'] : '' ) ) . '</small>' : '' ) . '</td><td>' . ( $q && $q['mapa'] ? '<a href="' . esc_url( $q['mapa'] ) . '" target="_blank" rel="noopener">' . esc_html( $kde ) . '</a>' : esc_html( $kde ) ) . '</td><td>' . esc_html( $q['ciel'] ?? '' ) . ( $q && $q['mes'] > 1 ? '<small>meškanie ' . (int) $q['mes'] . ' min</small>' : '' ) . '</td><td>';
		if ( $q ) {
			echo $q['st'] >= 0 ? 'stojí' . ( $q['st'] ? '<small>už ' . (int) $q['st'] . ' min</small>' : '' ) : '<b>' . (int) round( $q['v'] ) . ' km/h</b>' . ( $q['lim'] ? '<small>dovolené ' . (int) $q['lim'] . '</small>' : '' );
		}
		echo '</td><td>' . ( isset( $odk[ $u ] ) ? esc_html( mytn_st_cas( intdiv( $now - (int) $odk[ $u ]->od, 1000 ) ) ) : '' ) . '</td><td class="tl"><a class="button" href="' . esc_url( mytn_ozn_url( $u ) ) . '">Napísať</a> <a class="button" href="' . esc_url( admin_url( 'admin.php?page=my-trains-rusnovodici&hrac=' . $u ) ) . '">Zásah</a></td></tr>';
	}
	if ( $ho ) {
		$n = count( $ho );
		$j = count( array_filter( $ho, fn( $r ) => 'jazda' === $r->kde ) );
		echo '<tr><td>Neprihlásení (' . (int) $n . ')</td><td colspan="6">' . esc_html( $j . ' v jazde, ' . ( $n - $j ) . ' v menu' ) . '</td></tr>';
	}
	if ( ! $U && ! $ho ) {
		echo '<tr><td colspan="7">Práve nikto nehrá.</td></tr>';
	}
	echo '</tbody></table></div><p class="ob">Naposledy obnovené o ' . esc_html( mytn_ms_datum( $now, 'G:i:s' ) ) . '.</p>';
}

function mytn_admin_teraz() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	mytn_st_styl();
	echo '<style>.te .ca{background:#fff;border-left:4px solid #dba617;padding:12px 16px;margin:12px 0;font-size:14px}.te .ca a{margin-left:12px}.te small{display:block;color:#50575e}.te td{vertical-align:middle}.te .t{font-weight:600}.te .tl{white-space:nowrap;text-align:right}.te .k{overflow-x:auto}.te .k table{min-width:860px}.te .ob{color:#50575e}.te .ob.zle{color:#8a1f1f;font-weight:600}</style><div class="wrap st te"><h1>Práve teraz</h1><p>Kto má otvorenú hru a čo v nej robí. Poloha vo vlaku je čerstvá na pár sekúnd, prítomnosť v menu na dve minúty.</p><div id="te">';
	mytn_teraz_obsah();
	echo '</div><p>Tlačidlo Zásah otvorí hráča na stránke Rušňovodiči, kde mu môžeš dať zákaz jazdy online a tým ho z jazdy vyradiť.</p></div>';
	?>
	<script>(function () { var E = document.getElementById('te'), bezi = 0; setInterval(function () { if (document.hidden || bezi || E.contains(document.activeElement)) return; bezi = 1; fetch(ajaxurl + '?action=mytn_teraz', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) { if (t.indexOf('st-k') < 0) throw t; E.innerHTML = t; }).catch(function () { var p = E.querySelector('.ob'); if (p) { p.textContent = 'Obnovenie sa nepodarilo, skúšam znova.'; p.className = 'ob zle'; } }).then(function () { bezi = 0; }); }, 10000); })();</script>
	<?php
}
