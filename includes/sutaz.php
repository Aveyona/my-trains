<?php
/**
 * My Trains: súťaž v pretekoch Košice – Bratislava. Bonus vyhrá najkratší výsledný čas, pri rovnakom skorší dojazd.
 * Sumy, posledný deň a vyradené jazdy sú v možnosti mytn_sutaz a menia sa v administrácii (My Trains, Prehľad).
 * Víťaz sa zapíše a bonus pripíše raz, deň po poslednom dni súťaže; záznam drží možnosť mytn_sutaz_v_<deň>.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_SUTAZ = array( 'eur' => 59800, 'bonus' => 5000000, 'do' => '2027-01-31', 'od' => 0, 'von' => array() );
const MYTN_SUTAZ_TRAT = 'ke-ba';

/** Nastavenie súťaže; kon = prvá milisekunda po jej skončení (polnoc nášho času). */
function mytn_sutaz() {
	$o = get_option( 'mytn_sutaz' );
	$o = ( is_array( $o ) ? $o : array() ) + MYTN_SUTAZ;
	$k = ( new DateTimeImmutable( $o['do'] . ' 00:00:00', new DateTimeZone( 'Europe/Bratislava' ) ) )->modify( '+1 day' );
	return $o + array( 'kon' => $k->getTimestamp() * 1000 );
}

/** Podmienka do otázky: jazdy, ktoré správca nevyradil, sú z tejto súťaže a nejazdil ich skúšobný účet. */
function mytn_sutaz_kde( $s ) {
	$v = array_filter( array_map( 'intval', (array) $s['von'] ) );
	return ' AND kedy >= ' . (int) $s['od'] . ( $v ? ' AND id NOT IN (' . implode( ',', $v ) . ')' : '' ) . mytn_bez_testerov();
}

/** Najrýchlejšia jazda dokončená pred koncom súťaže. */
function mytn_sutaz_prvy( $s ) {
	global $wpdb;
	return $wpdb->get_row( $wpdb->prepare( "SELECT id, user_id, spolu, kedy FROM {$wpdb->prefix}mytn_preteky WHERE trat = %s AND kedy < %d" . mytn_sutaz_kde( $s ) . ' ORDER BY spolu, kedy, id LIMIT 1', MYTN_SUTAZ_TRAT, $s['kon'] ) ); // phpcs:ignore WordPress.DB
}

/** Zapísaný víťaz: array( uid, cas, eur, kedy ) alebo null; uid 0 = nikto nedošiel do cieľa. */
function mytn_sutaz_vitaz( $s ) {
	$v = json_decode( (string) get_option( 'mytn_sutaz_v_' . $s['do'], '' ), true );
	return is_array( $v ) ? $v : null;
}

/** Po skončení súťaže zapíše víťaza a pripíše mu bonus. Zápis víťaza prejde len jednému volaniu, preto sa bonus nevyplatí dvakrát. */
function mytn_sutaz_vyhodnot( $now = 0 ) {
	global $wpdb;
	$now = $now ? $now : (int) round( microtime( true ) * 1000 );
	$s   = mytn_sutaz();
	if ( $now < $s['kon'] || mytn_sutaz_vitaz( $s ) ) {
		return;
	}
	$p = mytn_sutaz_prvy( $s );
	$v = array( 'uid' => $p ? (int) $p->user_id : 0, 'cas' => $p ? (int) $p->spolu : 0, 'eur' => $p ? (int) $s['bonus'] : 0, 'kedy' => $now );
	$k = 'mytn_sutaz_v_' . $s['do'];
	$wpdb->query( 'START TRANSACTION' ); // phpcs:ignore WordPress.DB
	$n = $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$wpdb->options} (option_name, option_value, autoload) VALUES (%s, %s, 'yes')", $k, wp_json_encode( $v ) ) ); // phpcs:ignore WordPress.DB
	if ( 1 === $n && $v['uid'] ) {
		mytn_pripis( $v['uid'], 0, $v['eur'], 0, false, 'sutaz', false );
	}
	$wpdb->query( 'COMMIT' ); // phpcs:ignore WordPress.DB
	foreach ( array( 'alloptions', 'notoptions', $k ) as $c ) {
		wp_cache_delete( $c, 'options' );
	}
}
add_action( 'init', 'mytn_sutaz_kontrola', 99 );
function mytn_sutaz_kontrola() {
	mytn_sutaz_vyhodnot();
}

/** Údaje pre hru: odmeny, koniec, najlepší čas a víťaz. */
function mytn_sutaz_cfg( $uid ) {
	$s = mytn_sutaz();
	$v = mytn_sutaz_vitaz( $s );
	$p = $v ? null : mytn_sutaz_prvy( $s );
	return array(
		'eur'   => (int) $s['eur'],
		'bonus' => (int) $s['bonus'],
		'kon'   => $s['kon'],
		'teraz' => (int) round( microtime( true ) * 1000 ),
		'naj'   => $p ? array( 'meno' => mytn_meno( (int) $p->user_id ), 'cas' => (int) $p->spolu, 'ja' => (int) $p->user_id === (int) $uid ) : null,
		'vitaz' => $v ? array( 'meno' => $v['uid'] ? mytn_meno( $v['uid'] ) : '', 'cas' => $v['cas'], 'eur' => $v['eur'], 'ja' => $v['uid'] && $v['uid'] === (int) $uid ) : null,
	);
}

// ---------------------------------------------------------------- čo zo svojej strany vidí server

/** Štart pretekov: server začne sledovať vlak. */
function mytn_pret_sleduj_start( $uid, $id ) {
	update_user_meta( $uid, 'mytn_pret', wp_json_encode( array( 'm' => (int) $id, 'ch' => 0, 'na' => 0, 'st' => 0, 'z' => null, 'dw' => null ) ) );
}

/**
 * Každé ohlásenie polohy pretekára. ch = najmenej koľko sekúnd musela jazda trvať (prejdená vzdialenosť delená rýchlosťou), na = sekundy nad povolenou rýchlosťou,
 * st = odkedy vlak stojí, z = začiatok pobytu v povinnej zastávke, dw = koľko sekúnd v nej naozaj stál.
 */
function mytn_pret_sleduj( $uid, $pr, $d, $now ) {
	$q = json_decode( (string) get_user_meta( $uid, 'mytn_pret', true ), true );
	if ( ! is_array( $q ) ) {
		return;
	}
	$p = $q['p'] ?? null;
	$v = abs( $d['v'] );
	if ( $p ) {
		$m   = mytn_vzd( $p[0], $p[1], $d['x'], $d['y'] ) * 1000;
		$sek = ( $now - $p[2] ) / 1000;
		if ( $m > 3 && $sek > 0 ) {
			$q['ch'] = round( $q['ch'] + min( $sek, $m / ( $sek > 15 ? 46 : max( 1, min( 46, max( $v, $p[3] ) ) ) ) ), 2 );
		}
		$cb = $d['cb'] ?? array();
		$n  = count( $cb );
		if ( $sek < 15 && $n > 1 && $cb[ $n - 1 ][7] > 6 && $cb[ $n - 2 ][7] > 6 ) {
			$q['na'] = round( $q['na'] + $sek, 1 );
		}
	}
	if ( $v >= 0.1 ) {
		$q['st'] = 0;
	} elseif ( ! $q['st'] ) {
		$q['st'] = $now;
	}
	if ( $q['z'] && $v >= 0.1 ) {
		$q['dw'] = ( $now - $q['z'] ) / 1000;
		$q['z']  = null;
	}
	$q['p'] = array( $d['x'], $d['y'], $now, $v );
	update_user_meta( $uid, 'mytn_pret', wp_json_encode( $q ) );
}

/**
 * Zastávka pretekov: o koľko sekúnd hra nahlásila menej, než videl server. $dc = nahlásený čas od minulej zastávky, $dr = nahlásené trestné sekundy, $pob = povinný pobyt v minulej zastávke.
 * Hranice sú voľné, aby nepresnosť hlásení poctivému hráčovi nič nepridala. Meranie začne odznova pre ďalší úsek.
 */
function mytn_pret_chyba( $uid, $id, $dc, $dr, $pob, $now ) {
	$q = json_decode( (string) get_user_meta( $uid, 'mytn_pret', true ), true );
	if ( ! is_array( $q ) || (int) $q['m'] !== (int) $id ) {
		return 0;
	}
	$cas   = max( 0, 0.99 * $q['ch'] + min( $pob, (float) $q['dw'] ) - 8 - $dc ); // vzdušná čiara delená vyššou z dvoch rýchlostí dáva vždy menej, než jazda naozaj trvala
	$trest = max( 0, 0.5 * $q['na'] * MYTN_PRET_NAD + ( $pob && null !== $q['dw'] ? max( 0, $pob - $q['dw'] - 8 ) * MYTN_PRET_NAD : 0 ) - $dr );
	$p     = $q['p'] ?? null;
	mytn_pret_sleduj_start( $uid, $id );
	if ( $p ) {
		$n = json_decode( (string) get_user_meta( $uid, 'mytn_pret', true ), true );
		update_user_meta( $uid, 'mytn_pret', wp_json_encode( array( 'st' => $q['st'], 'p' => $p, 'z' => $q['st'] ? $q['st'] : $now ) + $n ) );
	}
	return (int) ceil( $cas + $trest );
}

// ---------------------------------------------------------------- administrácia

add_action( 'admin_post_mytn_sutaz', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Nemáš oprávnenie.' );
	}
	check_admin_referer( 'mytn_sutaz' );
	$s = mytn_sutaz();
	$o = array_intersect_key( $s, MYTN_SUTAZ );
	if ( isset( $_POST['jazda'] ) ) { // vyradiť jazdu alebo ju vrátiť
		$j        = (int) $_POST['jazda'];
		$o['von'] = in_array( $j, $o['von'], true ) ? array_values( array_diff( $o['von'], array( $j ) ) ) : array_merge( $o['von'], array( $j ) );
	} else {
		$o['eur']   = max( 0, min( 1000000, (int) ( $_POST['eur'] ?? $o['eur'] ) ) );
		$o['bonus'] = max( 0, min( 10000000, (int) ( $_POST['bonus'] ?? $o['bonus'] ) ) );
		$do         = sanitize_text_field( wp_unslash( $_POST['do'] ?? '' ) );
		if ( $do !== $o['do'] && preg_match( '/^20\d\d-\d\d-\d\d$/', $do ) && strtotime( $do ) && $do >= wp_date( 'Y-m-d' ) && ! get_option( 'mytn_sutaz_v_' . $do ) ) { // súťaž sa nedá ukončiť spätne
			$o['od'] = mytn_sutaz_vitaz( $s ) ? $s['kon'] : $o['od']; // po vyhodnotení začína nová
			$o['do'] = $do;
		}
	}
	update_option( 'mytn_sutaz', $o, true );
	wp_safe_redirect( admin_url( 'admin.php?page=my-trains&ulozene=1' ) );
	exit;
} );

function mytn_sutaz_form() {
	global $wpdb;
	$s   = mytn_sutaz();
	$v   = mytn_sutaz_vitaz( $s );
	$cas = function ( $c ) {
		return sprintf( '%d:%02d:%02d', intdiv( $c, 3600 ), intdiv( $c, 60 ) % 60, $c % 60 );
	};
	$L   = (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_preteky WHERE trat = %s AND kedy >= %d" . mytn_bez_testerov() . ' ORDER BY spolu, kedy, id LIMIT 30', MYTN_SUTAZ_TRAT, $s['od'] ) ); // phpcs:ignore WordPress.DB
	?>
	<div class="card" style="max-width:900px">
		<h2>Súťaž v pretekoch Košice – Bratislava</h2>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="mytn_sutaz">
			<?php wp_nonce_field( 'mytn_sutaz' ); ?>
			<p><label>Za dokončenie <input type="number" name="eur" min="0" max="1000000" value="<?php echo esc_attr( $s['eur'] ); ?>" style="width:110px"> €</label> &nbsp; <label>Bonus víťaza <input type="number" name="bonus" min="0" max="10000000" value="<?php echo esc_attr( $s['bonus'] ); ?>" style="width:120px"> €</label> &nbsp; <label>Posledný deň <input type="date" name="do" value="<?php echo esc_attr( $s['do'] ); ?>"></label> <button class="button button-primary">Uložiť</button><br><span class="description">Odmenu za dokončenie dostane každý hráč len raz. Víťazom je najkratší výsledný čas, pri rovnakom skorší dojazd. Bonus sa pripíše sám po polnoci po poslednom dni. Nový deň po vyhodnotení začne ďalšiu súťaž.</span></p>
		</form>
		<?php if ( $v ) : ?>
			<p><b><?php echo esc_html( $v['uid'] ? 'Víťaz: ' . mytn_meno( $v['uid'] ) . ', čas ' . $cas( $v['cas'] ) . ', bonus ' . number_format( $v['eur'], 0, ',', ' ' ) . ' € pripísaný.' : 'Súťaž sa skončila, do cieľa nikto nedošiel.' ); ?></b></p>
		<?php endif; ?>
		<?php if ( $L ) : ?>
			<table class="widefat striped"><thead><tr><th>Hráč</th><th>Výsledný čas</th><th>Jazda</th><th>Trest</th><th>Zrazenia</th><th>Dojazd</th><th></th></tr></thead><tbody>
			<?php foreach ( $L as $r ) : ?>
				<?php $von = in_array( (int) $r->id, $s['von'], true ); ?>
				<tr<?php echo $von ? ' style="opacity:.5"' : ''; ?>><td><?php echo esc_html( mytn_meno( (int) $r->user_id ) ); ?></td><td><b><?php echo esc_html( $cas( (int) $r->spolu ) ); ?></b></td><td><?php echo esc_html( $cas( (int) $r->jazda ) ); ?></td><td><?php echo esc_html( $cas( (int) $r->trest ) ); ?></td><td><?php echo (int) $r->zrazky ? esc_html( (int) $r->zrazky . ' (+' . $cas( (int) $r->zrazky * MYTN_PRET_ZRAZ ) . ')' ) : '0'; ?></td><td><?php echo esc_html( wp_date( 'j. n. Y H:i', intdiv( (int) $r->kedy, 1000 ) ) ); ?></td><td><form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>"><input type="hidden" name="action" value="mytn_sutaz"><input type="hidden" name="jazda" value="<?php echo (int) $r->id; ?>"><?php wp_nonce_field( 'mytn_sutaz' ); ?><button class="button button-small"><?php echo $von ? 'Vrátiť' : 'Vyradiť'; ?></button></form></td></tr>
			<?php endforeach; ?>
			</tbody></table>
		<?php endif; ?>
	</div>
	<?php
}
