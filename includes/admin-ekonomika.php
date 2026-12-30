<?php
/** My Trains: stránka Rovnováha peňazí. Koľko peňazí hra hráčom rozdala a koľko si od nich zobrala. Ráta z pohybov na účtoch (includes/peniaze.php), skúšobné účty vynecháva. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_submenu_page( 'my-trains', 'My Trains: Rovnováha peňazí', 'Rovnováha peňazí', 'manage_options', 'my-trains-ekonomika', 'mytn_admin_ekonomika' );
} );

/** Súčty za obdobie: plus a minus = druh => €, dni = dátum => [ príjmy, výdavky ], spolu = na všetkých účtoch teraz, ucty = zostatky zostupne. */
function mytn_ekonomika( $od, $do ) {
	global $wpdb;
	$p = $wpdb->prefix;
	$o = array( 'plus' => array(), 'minus' => array(), 'dni' => array(), 'ucty' => array(), 'banka' => array( 'plus' => 0, 'minus' => 0 ) );
	for ( $t = new DateTimeImmutable( mytn_ms_datum( $od ), mytn_zona() ), $k = mytn_ms_datum( $do - 1 ); $t->format( 'Y-m-d' ) <= $k; $t = $t->modify( '+1 day' ) ) {
		$o['dni'][ $t->format( 'Y-m-d' ) ] = array( 0, 0 );
	}
	// po hodinách, aby sa deň dal určiť podľa slovenského času a z databázy nešli všetky pohyby
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT druh, FLOOR(cas / 3600000) h, SUM(IF(suma > 0, suma, 0)) a, SUM(IF(suma < 0, -suma, 0)) b FROM {$p}mytn_pohyby WHERE cas >= %d AND cas < %d" . mytn_bez_testerov() . ' GROUP BY druh, h', $od, $do ) ) as $r ) { // phpcs:ignore WordPress.DB
		$k = mytn_ms_datum( (int) $r->h * 3600000 );
		foreach ( array( 'plus' => (int) $r->a, 'minus' => (int) $r->b ) as $s => $n ) {
			if ( in_array( $r->druh, array( 'obchod', 'poslane' ), true ) ) { // peniaze len zmenili majiteľa
				continue;
			}
			if ( 'pozicka' === $r->druh ) { // požičané nie je zárobok a vrátené nie je nákup
				$o['banka'][ $s ] += $n;
			} elseif ( $n > 0 ) {
				$o[ $s ][ $r->druh ] = ( $o[ $s ][ $r->druh ] ?? 0 ) + $n;
				if ( isset( $o['dni'][ $k ] ) ) {
					$o['dni'][ $k ][ 'plus' === $s ? 0 : 1 ] += $n;
				}
			}
		}
	}
	arsort( $o['plus'] );
	arsort( $o['minus'] );
	foreach ( (array) $wpdb->get_results( "SELECT p.user_id, p.peniaze FROM {$p}mytn_profil p JOIN {$wpdb->users} u ON u.ID = p.user_id WHERE 1 = 1" . mytn_bez_testerov( 'p.user_id' ) . ' ORDER BY p.peniaze DESC' ) as $r ) { // phpcs:ignore WordPress.DB
		$o['ucty'][ (int) $r->user_id ] = (int) $r->peniaze;
	}
	return $o;
}

/** Slovné hodnotenie: array( trieda, nadpis, vysvetlenie ). */
function mytn_ek_stav( $plus, $minus ) {
	if ( $plus + $minus < 1 ) {
		return array( '', 'Zatiaľ bez pohybov', 'Za toto obdobie sa na účtoch nič nedialo.' );
	}
	$k = $minus / max( 1, $plus );
	if ( $k < 0.4 ) {
		return array( 'pozor', 'Peňazí pribúda rýchlo', 'Hráči míňajú menej ako 40 % toho, čo dostanú. Peniaze strácajú hodnotu, pomôžu vyššie ceny, nové veci na kúpu alebo nižšie odmeny.' );
	}
	return $k <= 1.1 ? array( 'ok', 'V rovnováhe', 'Hráči míňajú podstatnú časť toho, čo zarobia, a stále im niečo ostáva.' ) : array( 'zle', 'Peňazí ubúda', 'Hráči míňajú viac, ako zarobia. Keď to potrvá, nebudú mať na opravy, pomôžu vyššie odmeny alebo nižšie ceny.' );
}

function mytn_admin_ekonomika() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$dni = (int) ( $_GET['obd'] ?? 30 ); // phpcs:ignore WordPress.Security.NonceVerification
	$dni = in_array( $dni, array( 7, 30, 90 ), true ) ? $dni : 30;
	$zac = (int) get_option( 'mytn_pohyby_od', 0 );
	$od  = max( mytn_polnoc( $dni - 1 ), $zac );
	$do  = mytn_polnoc( -1 );
	$e   = mytn_ekonomika( $od, $do );
	$dar = array_intersect_key( $e['plus'], array( 'spravca' => 1, 'uvitanie' => 1, 'kod' => 1 ) ); // dary nehovoria o tom, ako je hra nastavená
	$pl  = array_sum( $e['plus'] ) - array_sum( $dar );
	$mi  = array_sum( $e['minus'] );
	$s   = mytn_ek_stav( $pl, $mi );
	$sp  = array_sum( $e['ucty'] );
	$n   = count( $e['ucty'] );
	mytn_st_styl();
	echo '<style>.ek .kon b{white-space:nowrap}.ek h2{margin-top:22px}.ek .st-b h2{margin-top:0}.ek .hod{background:#fff;border:1px solid #c3c4c7;padding:14px 18px;margin:0 0 16px}.ek .hod p{margin:6px 0 0}</style><div class="wrap st ek"><h1>Rovnováha peňazí</h1><p>Koľko herných peňazí hra hráčom rozdala a koľko si od nich zobrala späť. Skúšobné účty sa nerátajú.</p><div class="st-o">';
	foreach ( array( 7 => '7 dní', 30 => '30 dní', 90 => '90 dní' ) as $k => $t ) {
		echo '<a class="button' . ( $k === $dni ? ' button-primary' : '' ) . '" href="' . esc_url( admin_url( 'admin.php?page=my-trains-ekonomika&obd=' . $k ) ) . '">' . esc_html( $t ) . '</a>';
	}
	echo '</div>';
	if ( $zac > mytn_polnoc( $dni - 1 ) ) {
		echo '<p>Pohyby na účtoch hra zapisuje od ' . esc_html( mytn_rv_cas( $zac ) ) . ', preto je obdobie kratšie.</p>';
	}
	echo '<div class="hod"><span class="st-f ' . esc_attr( $s[0] ) . '">' . esc_html( $s[1] ) . '</span><p>' . esc_html( $s[2] ) . '</p></div>';
	echo '<div class="st-k"><div><span>Hráči zarobili</span><b>' . esc_html( mytn_rv_eur( $pl ) ) . '</b><small>bez darov</small></div><div><span>Hráči minuli</span><b>' . esc_html( mytn_rv_eur( $mi ) ) . '</b><small>' . ( $pl > 0 ? (int) round( $mi / $pl * 100 ) . ' % zo zarobeného' : '' ) . '</small></div><div><span>Dary</span><b>' . esc_html( mytn_rv_eur( array_sum( $dar ) ) ) . '</b><small>na uvítanie, od správcu a kódy</small></div><div><span>Na všetkých účtoch</span><b>' . esc_html( mytn_rv_eur( $sp ) ) . '</b><small>' . ( $n ? 'priemer ' . esc_html( mytn_rv_eur( intdiv( $sp, $n ) ) ) : '' ) . '</small></div></div><div class="st-2">';
	foreach ( array( 'plus' => 'Odkiaľ peniaze prichádzajú', 'minus' => 'Kam peniaze odchádzajú' ) as $k => $t ) {
		$c = array_sum( $e[ $k ] );
		echo '<div class="st-b"><h2>' . esc_html( $t ) . '</h2><table class="widefat striped"><tbody>';
		foreach ( $e[ $k ] as $d => $x ) {
			echo '<tr><td>' . esc_html( MYTN_POHYB_DRUH[ $d ] ?? 'Ostatné' ) . '</td><td class="c">' . esc_html( mytn_rv_eur( $x ) ) . '</td><td class="c">' . (int) round( $x / max( 1, $c ) * 100 ) . ' %</td></tr>';
		}
		echo $e[ $k ] ? '' : '<tr><td>Zatiaľ nič</td></tr>';
		echo '</tbody></table></div>';
	}
	echo '</div>' . ( array_sum( $e['banka'] ) ? '<p>Pôžičky od banky sa do súčtov nerátajú: banka požičala ' . esc_html( mytn_rv_eur( $e['banka']['plus'] ) ) . ' a hráči jej splatili aj s úrokmi ' . esc_html( mytn_rv_eur( $e['banka']['minus'] ) ) . '.</p>' : '' ) . '<div class="st-2">';
	foreach ( array( 'Zarobené a darované po dňoch', 'Minuté po dňoch' ) as $i => $t ) {
		$G = array();
		foreach ( $e['dni'] as $d => $x ) {
			$q   = new DateTimeImmutable( $d );
			$G[] = array( $q->format( 'j. n.' ), $q->format( 'j. n. Y' ), $x[ $i ] );
		}
		mytn_st_graf( $t, $G, array( 'euro', 'eurá', 'eur' ), 'Deň' );
	}
	echo '</div><h2>Najbohatší hráči</h2><table class="widefat striped" style="max-width:640px"><thead><tr><th>Hráč</th><th class="c">Na účte</th><th class="c">Zo všetkých peňazí</th></tr></thead><tbody>';
	foreach ( array_slice( $e['ucty'], 0, 10, true ) as $u => $x ) {
		echo '<tr><td><a href="' . esc_url( mytn_fin_url( $u ) ) . '">' . esc_html( mytn_meno( $u ) ) . '</a></td><td class="c">' . esc_html( mytn_rv_eur( $x ) ) . '</td><td class="c">' . (int) round( $x / max( 1, $sp ) * 100 ) . ' %</td></tr>';
	}
	echo $n ? '' : '<tr><td colspan="3">Zatiaľ nikto.</td></tr>';
	echo '</tbody></table>';
	mytn_st_skript();
	echo '</div>';
}
