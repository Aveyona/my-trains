<?php
/**
 * My Trains: Misie, pohľad „Podľa staníc“. Úplný zoznam misií v hre, aj tých, ktoré sa neupravujú v editore misií. Len na čítanie.
 * Berie nastavenie misií (mytn_misie_moje), spoločný zoznam misií podľa staníc (filter mytn_misie_stanic v includes/misie-stanic.php), preteky a pripravené súbory data/misie-*.json.
 * Iná časť hry pridá svoje misie filtrom mytn_misie_stanic, tento súbor meniť netreba.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_MZ_STAV = array( 'hra' => 'V hre', 'vyp' => 'Vypnutá', 'prip' => 'Pripravuje sa', 'zmaz' => 'Odstránená' );
const MYTN_MZ_PLAN = array( array( 'Vrútky', 'Misie s drezinou', '' ) ); // sľúbené skupiny, ktoré ešte nemajú misie; zmiznú, keď ich pridá filter

/** Adresa Map editora na danej stanici. */
function mytn_mz_mapa( $st ) {
	return admin_url( 'admin.php?page=my-trains-editor&stanica=' . rawurlencode( $st ) );
}

/** Podmienka skupiny zo spoločného zoznamu slovami. */
function mytn_mz_kto( $kto ) {
	return array( 'ja' => 'Hráč musí mať podiel v tejto stanici', 'dvojica' => 'Hráč alebo druhý z dvojice musí mať podiel v tejto stanici' )[ $kto ] ?? '';
}

const MYTN_MZ_TYP = array( 'zakladna' => 'Základné misie', 'specialna' => 'Špeciálne misie' );

/** Základná alebo špeciálna: rozhoduje spoločný zoznam (mytn_misia_typ), bez neho je špeciálna tá, ktorú odomyká podiel. */
function mytn_mz_typ( $id, $podiel ) {
	static $T = null; // zoznam staníc sa skladá dlho, preto len raz pre všetky misie
	if ( null === $T ) {
		$T = array();
		foreach ( function_exists( 'mytn_misia_typ_skupiny' ) ? mytn_misie_stanic() : array() as $s ) {
			foreach ( $s['m'] as $m ) {
				$T += array( (string) ( $m['id'] ?? '' ) => mytn_misia_typ_skupiny( $s, $m ) );
			}
		}
	}
	$t = $T[ (string) $id ] ?? '';
	return isset( MYTN_MZ_TYP[ $t ] ) && ! ( $podiel && 'zakladna' === $t ) ? $t : ( $podiel ? 'specialna' : 'zakladna' );
}

/** Odmena hlavnej misie: array( najmenej, najviac, XP ) podľa obtiažnosti; null = závisí od vzdialenosti. */
function mytn_mz_odmena( $m ) {
	$s = mytn_misia_druh( $m['druh'] );
	$a = mytn_stanica_index( $m['zac'] ?? '' );
	$b = mytn_stanica_index( $m['ciel'] ?? '' );
	if ( empty( $m['eur'] ) && ( $a < 0 || $b < 0 ) ) {
		return null;
	}
	$km  = empty( $m['eur'] ) || empty( $m['xp'] ) ? ( $a < 0 || $b < 0 ? 0 : mytn_trasa_km( $a, $b ) ) : 0;
	$eur = ! empty( $m['eur'] ) ? (int) $m['eur'] : 80 + $km * $s[0];
	$xp  = ! empty( $m['xp'] ) ? (int) $m['xp'] : ( $km ? 40 + $km * $s[1] : 0 );
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	return array( (int) round( $eur * min( $ob ) ), (int) round( $eur * max( $ob ) ), (int) round( $xp ) );
}

/** Misie, na ktoré treba dvoch hráčov: array( id => 1 ). */
function mytn_mz_dvaja() {
	$o = function_exists( 'mytn_dvaja_povinne' ) ? array_keys( mytn_dvaja_povinne() ) : array();
	foreach ( array( 'mytn_far_dvaja', 'mytn_zlato_dvaja' ) as $f ) {
		$o = array_merge( $o, function_exists( $f ) ? $f() : array() );
	}
	foreach ( defined( 'MYTN_MISIE_PODIEL' ) ? MYTN_MISIE_PODIEL : array() as $q ) {
		$o = array_merge( $o, $q['dvaja'] ?? array() );
	}
	return array_fill_keys( $o, 1 );
}

/** Koľko hráčov dnes misiu splnilo: array( id => počet ). Misie areálov počíta includes/misie-majetok.php, ostatné sa berú z tabuľky jázd. */
function mytn_mz_dnes() {
	global $wpdb;
	$o = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, data FROM {$wpdb->prefix}mytn_misie WHERE stav = 'hotova' AND koniec >= %d" . mytn_bez_testerov(), mytn_polnoc() ) ) as $r ) { // phpcs:ignore WordPress.DB
		$id = (string) ( json_decode( (string) $r->data, true )['vl'] ?? '' );
		if ( '' !== $id ) {
			$o[ $id ][ (int) $r->user_id ] = 1;
		}
	}
	$o = array_map( 'count', $o );
	if ( function_exists( 'mytn_mj_vazby' ) && function_exists( 'mytn_mj_dnes_pocty' ) ) {
		$mj = mytn_mj_dnes_pocty();
		foreach ( array_keys( mytn_mj_vazby() ) as $id ) {
			$o[ $id ] = (int) ( $mj[ $id ] ?? 0 );
		}
	}
	return $o;
}

/** Všetky misie: st = začiatočná stanica alebo prázdne, id, n, t, kam, eur (pole z mytn_mz_odmena, text alebo null), pod = podmienky, stav, typ, por = poradie v stanici, hraci = 1 alebo 2, edit = dá sa upraviť v editore misií, dalej = ďalšie začiatky z variácií. */
function mytn_mz_zoznam() {
	$moje = mytn_misie_moje();
	$o    = array();
	$pod  = array(); // id misie => array( stanica, kto )
	foreach ( defined( 'MYTN_MISIE_PODIEL' ) ? MYTN_MISIE_PODIEL : array() as $st => $q ) {
		foreach ( $q['id'] as $id ) {
			$pod[ $id ] = array( $st, $q['kto'] );
		}
	}
	$H = array_map( fn( $m ) => array( $m, empty( $m['zap'] ) ? 'vyp' : 'hra' ), $moje['hlavne'] );
	foreach ( (array) glob( MYTN_DIR . 'data/misie-*.json' ) as $f ) { // pripravené súbory: čo z nich v nastavení nie je, v hre sa neponúka
		$z = json_decode( (string) file_get_contents( $f ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		foreach ( (array) ( $z['hlavne'] ?? array() ) as $id => $m ) {
			$H += is_array( $m ) ? array( $id => array( $m, in_array( basename( $f ), MYTN_MISIE_SADY, true ) ? 'zmaz' : 'prip' ) ) : array();
		}
	}
	$karci = defined( 'MYTN_KARCI' ) ? MYTN_KARCI : array();
	foreach ( $H as $id => list( $m, $stav ) ) {
		$id = (string) $id;
		$st = ( $m['zac'] ?? '' ) ?: ( $pod[ $id ][0] ?? '' );
		$p  = array();
		if ( isset( $pod[ $id ] ) ) {
			$p[] = mytn_mz_kto( $pod[ $id ][1] );
		}
		$i = array_search( $id, $karci, true );
		if ( $i ) {
			$p[] = 'Najprv predchádzajúca misia: ' . ( $H[ $karci[ $i - 1 ] ][0]['nazov'] ?? '' );
		}
		if ( (int) ( $m['uroven'] ?? 1 ) > 1 ) {
			$p[] = 'Od úrovne ' . (int) $m['uroven'];
		}
		if ( 'vzdy' !== ( $m['opak'] ?? 'vzdy' ) ) {
			$p[] = 'raz' === $m['opak'] ? 'Dá sa splniť len raz' : 'Raz za deň';
		}
		if ( 'hra' === $stav && $st && mytn_stanica_index( $st ) < 0 ) {
			$stav = 'prip';
			$p[]  = 'Stanica v hre ešte nie je';
		} elseif ( 'hra' === $stav && isset( $moje['druhy'][ $m['druh'] ] ) && empty( $moje['druhy'][ $m['druh'] ]['zap'] ) ) {
			$stav = 'vyp';
			$p[]  = 'Tento druh vlaku je vypnutý v Sadzbách';
		}
		$dal = array_values( array_unique( array_diff( array_filter( array_column( (array) ( $m['var'] ?? array() ), 'zac' ) ), array( $st ) ) ) );
		$o[] = array( 'st' => $st, 'id' => $id, 'n' => (string) ( $m['nazov'] ?? '' ), 't' => (string) ( $m['t'] ?? '' ), 'kam' => (string) ( $m['ciel'] ?? '' ), 'eur' => mytn_mz_odmena( $m ), 'pod' => $p, 'stav' => $stav, 'typ' => mytn_mz_typ( $id, isset( $pod[ $id ] ) ), 'por' => (int) $i, 'edit' => isset( $moje['hlavne'][ $id ] ), 'dalej' => $dal );
	}
	$ma = array();
	$dv = mytn_mz_dvaja();
	foreach ( function_exists( 'mytn_misie_stanic' ) ? mytn_misie_stanic() : array() as $s ) { // herňa, posun a iné misie mimo editora
		$ma[ $s['st'] ][ $s['n'] ?? '' ] = 1;
		foreach ( $s['m'] as $m ) {
			if ( 2 === (int) ( $m['hraci'] ?? 1 ) ) {
				$dv[ (string) ( $m['id'] ?? '' ) . '|' . $m['n'] ] = 1;
				$dv += '' !== (string) ( $m['id'] ?? '' ) ? array( (string) $m['id'] => 1 ) : array();
			}
			if ( isset( $H[ (string) ( $m['id'] ?? '' ) ] ) ) {
				continue;
			}
			$e   = $m['eur'] ?? null;
			$o[] = array( 'st' => $s['st'], 'id' => (string) ( $m['id'] ?? '' ), 'n' => $m['n'], 't' => (string) ( $m['t'] ?? '' ), 'kam' => '', 'eur' => $e ? array( (int) ( is_array( $e ) ? min( $e ) : $e ), (int) ( is_array( $e ) ? max( $e ) : $e ), 0 ) : '', 'pod' => array_filter( array( mytn_mz_kto( $s['kto'] ?? '' ), empty( $s['kde'] ) ? '' : 'Spúšťa sa: ' . $s['kde'] ) ), 'stav' => 'hra', 'typ' => mytn_mz_typ( (string) ( $m['id'] ?? '' ), ! empty( $s['kto'] ) || 'specialna' === ( $m['typ'] ?? ( $s['typ'] ?? '' ) ) ), 'por' => 0, 'edit' => false, 'dalej' => array() );
		}
	}
	$plan = MYTN_MZ_PLAN;
	foreach ( defined( 'MYTN_MISIE_PODIEL' ) ? MYTN_MISIE_PODIEL : array() as $st => $q ) {
		if ( ! $q['id'] ) {
			$plan[] = array( $st, $q['n'], $q['kto'] );
		}
	}
	foreach ( $plan as list( $st, $n, $kto ) ) {
		if ( ! isset( $ma[ $st ] ) ) {
			$o[] = array( 'st' => $st, 'id' => '', 'n' => $n, 't' => 'Misie sa ešte vyrábajú.', 'kam' => '', 'eur' => '', 'pod' => array_filter( array( mytn_mz_kto( $kto ) ) ) ?: array( 'Ešte sa určí' ), 'stav' => 'prip', 'typ' => 'specialna', 'por' => 0, 'edit' => false, 'dalej' => array() );
		}
	}
	$sut = mytn_sutaz();
	foreach ( MYTN_PRETEKY as $id => $q ) {
		$e   = MYTN_SUTAZ_TRAT === $id ? (int) $sut['eur'] : 0;
		$o[] = array( 'st' => $q['z'][0][0], 'id' => $id, 'n' => 'Preteky ' . $q['nazov'], 't' => 'Jazda na čas so zastávkami skutočného expresu.', 'kam' => $q['z'][ count( $q['z'] ) - 1 ][0], 'eur' => $e ? array( $e, $e, MYTN_PRET_XP ) : '', 'pod' => array( 'Len online', 'Odmena len za prvé dokončenie' ), 'stav' => 'hra', 'typ' => 'zakladna', 'por' => 0, 'edit' => false, 'dalej' => array() );
	}
	$c = class_exists( 'Collator' ) ? new Collator( 'sk_SK' ) : null;
	$k = fn( $a, $b ) => $c ? $c->compare( $a, $b ) : strcasecmp( remove_accents( $a ), remove_accents( $b ) );
	foreach ( $o as &$r ) {
		$r['hraci'] = isset( $dv[ $r['id'] ] ) || isset( $dv[ $r['id'] . '|' . $r['n'] ] ) ? 2 : 1;
	}
	unset( $r );
	usort( $o, fn( $a, $b ) => ( '' === $a['st'] ) <=> ( '' === $b['st'] ) ?: ( $k( $a['st'], $b['st'] ) ?: ( $a['por'] <=> $b['por'] ?: $k( $a['n'], $b['n'] ) ) ) );
	return $o;
}

/** Prepínač medzi editorom misií a zoznamom podľa staníc. */
function mytn_mz_prepinac( $zoznam ) {
	$u = admin_url( 'admin.php?page=my-trains-misie' );
	echo '<nav class="nav-tab-wrapper" aria-label="Misie" style="margin-bottom:14px"><a class="nav-tab' . ( $zoznam ? '' : ' nav-tab-active' ) . '" href="' . esc_url( $u ) . '">Upraviť misie</a><a class="nav-tab' . ( $zoznam ? ' nav-tab-active' : '' ) . '" href="' . esc_url( $u . '&pohlad=stanice' ) . '">Podľa staníc</a></nav>';
}

function mytn_admin_misie_zoznam() {
	$L  = mytn_mz_zoznam();
	$po = array_count_values( array_column( $L, 'stav' ) );
	$vaz = function_exists( 'mytn_mj_vazby' ) ? mytn_mj_vazby() : array(); // id misie => areály, stačí vlastniť jeden
	$dn  = mytn_mz_dnes();
	$ar  = array(); // areál => array( názov, počet misií )
	foreach ( $L as $r ) {
		foreach ( $vaz[ $r['id'] ] ?? array() as $q ) {
			$k        = $q['druh'] . ':' . $q['id'];
			$ar[ $k ] = array( $q['n'], ( $ar[ $k ][1] ?? 0 ) + 1 );
		}
	}
	uasort( $ar, fn( $a, $b ) => strcasecmp( remove_accents( $a[0] ), remove_accents( $b[0] ) ) );
	$st0 = $ar ? 8 : 7;
	$S  = array();
	foreach ( $L as $r ) {
		$S[ $r['st'] ][] = $r;
	}
	mytn_st_styl();
	echo '<style>.mz .hl{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:end;margin:14px 0}.mz .hl label{font-weight:600}.mz .hl input,.mz .hl select{display:block;min-height:36px;margin-top:4px;min-width:220px}.mz .k{overflow-x:auto}.mz table{min-width:1100px}.mz .hl select{max-width:min(100%,320px)}.mz td{vertical-align:top}.mz tbody th{background:#f0f0f1;font-size:15px;font-weight:600;padding:12px 10px}.mz tbody th a{font-size:13px;font-weight:400;margin-left:12px}.mz td small{display:block;color:#50575e;margin-top:2px}.mz .e{white-space:nowrap;font-variant-numeric:tabular-nums}.mz td p{margin:0}.mz [hidden]{display:none}</style><div class="wrap st mz"><h1>My Trains: misie</h1>';
	mytn_mz_prepinac( true );
	echo '<p>Všetky misie v hre podľa stanice, kde sa začínajú, aj tie, ktoré sa v editore misií neupravujú. Odmena je od ľahkej po náročnú obtiažnosť.' . ( $ar ? ' Pri misiách areálov je cena, za ktorú sa areál kupuje. Keď je ich viac, stačí vlastniť jeden.' : '' ) . '</p><div class="hl"><label>Hľadať<input type="search" data-k="hladaj" placeholder="Stanica alebo misia"></label><label>Stav<select data-k="stav"><option value="">Všetky (' . count( $L ) . ')</option>';
	foreach ( MYTN_MZ_STAV as $k => $t ) {
		echo isset( $po[ $k ] ) ? '<option value="' . esc_attr( $k ) . '">' . esc_html( $t ) . ' (' . (int) $po[ $k ] . ')</option>' : '';
	}
	echo '</select></label><label>Druh<select data-k="typ"><option value="">Základné aj špeciálne</option>';
	$ty = array_count_values( array_column( $L, 'typ' ) );
	foreach ( MYTN_MZ_TYP as $k => $t ) {
		echo '<option value="' . esc_attr( $k ) . '">' . esc_html( $t ) . ' (' . (int) ( $ty[ $k ] ?? 0 ) . ')</option>';
	}
	if ( $ar ) {
		$bez = count( array_filter( $L, fn( $r ) => empty( $vaz[ $r['id'] ] ) ) );
		echo '</select></label><label>Areál<select data-k="areal"><option value="">Všetky misie</option><option value="+">Len misie areálov (' . (int) ( count( $L ) - $bez ) . ')</option><option value="-">Bez areálu (' . (int) $bez . ')</option>';
		foreach ( $ar as $k => $q ) {
			echo '<option value="' . esc_attr( $k ) . '">' . esc_html( $q[0] ) . ' (' . (int) $q[1] . ')</option>';
		}
	}
	echo '</select></label><span data-k="pocet" role="status"></span></div><div class="k"><table class="widefat"><thead><tr><th style="width:30%">Misia</th>' . ( $ar ? '<th>Areál</th>' : '' ) . '<th>Kam</th><th>Odmena</th><th>Hráči</th><th>Dnes splnilo</th><th>Podmienka</th><th>Stav</th></tr></thead>';
	foreach ( $S as $st => $R ) {
		$st = (string) $st;
		echo '<tbody><tr><th colspan="' . (int) $st0 . '" scope="rowgroup">' . ( '' === $st ? 'Bez pevnej stanice, ponúka sa kdekoľvek' : esc_html( $st ) . ( mytn_stanica_index( $st ) >= 0 ? '<a href="' . esc_url( mytn_mz_mapa( $st ) ) . '" target="_blank" rel="noopener">Ukázať v Map editore</a>' : '' ) ) . '</th></tr>';
		foreach ( $R as $r ) {
			$A  = $vaz[ $r['id'] ] ?? array();
			$hl = mb_strtolower( remove_accents( $st . ' ' . implode( ' ', array_column( $A, 'n' ) ) . ' ' . $r['n'] . ' ' . $r['kam'] . ' ' . implode( ' ', $r['dalej'] ) ) );
			$e  = $r['eur'];
			$n  = $r['edit'] ? '<a href="' . esc_url( admin_url( 'admin.php?page=my-trains-misie#hlavne/' . $r['id'] ) ) . '">' . esc_html( $r['n'] ) . '</a>' : esc_html( $r['n'] );
			// phpcs:ignore WordPress.Security.EscapeOutput -- názov s odkazom je ošetrený vyššie
			echo '<tr data-s="' . esc_attr( $r['stav'] ) . '" data-t="' . esc_attr( $r['typ'] ) . '" data-a="' . esc_attr( implode( '|', array_map( fn( $q ) => $q['druh'] . ':' . $q['id'], $A ) ) ) . '" data-h="' . esc_attr( $hl ) . '"><td><b>' . $n . '</b>' . ( 'specialna' === $r['typ'] ? ' <span class="st-f">Špeciálna</span>' : '' ) . '<small>' . esc_html( $r['t'] ) . '</small>' . ( $r['dalej'] ? '<small>Vo variáciách aj zo staníc: ' . esc_html( implode( ', ', $r['dalej'] ) ) . '</small>' : '' ) . '</td>';
			if ( $ar ) {
				echo '<td>';
				foreach ( $A as $q ) {
					echo '<p>' . esc_html( $q['n'] ) . '<small>' . esc_html( mytn_rv_eur( (int) $q['cena'] ) . ( empty( $q['st'] ) ? '' : ', ' . $q['st'] ) ) . '</small></p>';
				}
				echo $A ? '' : '–';
				echo '</td>';
			}
			echo '<td>' . esc_html( $r['kam'] ?: ( $r['edit'] ? 'Náhodný cieľ' : '' ) ) . '</td><td class="e">';
			if ( is_array( $e ) ) {
				echo esc_html( $e[0] === $e[1] ? mytn_rv_eur( $e[0] ) : number_format( $e[0], 0, ',', ' ' ) . ' až ' . mytn_rv_eur( $e[1] ) ) . ( $e[2] ? '<small>' . esc_html( mytn_st_c( $e[2] ) ) . ' XP</small>' : '' );
			} else {
				echo null === $e ? 'Podľa vzdialenosti' : '';
			}
			echo '</td><td class="e">' . (int) $r['hraci'] . '</td><td class="e">' . esc_html( $r['edit'] || isset( $dn[ $r['id'] ] ) ? mytn_st_c( $dn[ $r['id'] ] ?? 0 ) : '–' ) . '</td><td>' . wp_kses( implode( '', array_map( fn( $x ) => '<p>' . esc_html( $x ) . '</p>', $r['pod'] ) ), array( 'p' => array() ) ) . ( $r['pod'] ? '' : 'Bez podmienky' ) . '</td><td><span class="st-f ' . esc_attr( array( 'hra' => 'ok', 'prip' => 'pozor' )[ $r['stav'] ] ?? '' ) . '">' . esc_html( MYTN_MZ_STAV[ $r['stav'] ] ) . '</span></td></tr>';
		}
		echo '</tbody>';
	}
	echo '</table></div><p>Bočné misie počas jazdy nie sú viazané na stanicu, nájdeš ich v časti Upraviť misie.</p></div>';
	echo "<script>(() => { const r = document.querySelector('.mz'), h = r.querySelector('[data-k=hladaj]'), s = r.querySelector('[data-k=stav]'), y = r.querySelector('[data-k=typ]'), a = r.querySelector('[data-k=areal]') || { value: '', addEventListener() {} }, p = r.querySelector('[data-k=pocet]'), n = (t) => t.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, ''); const f = () => { let c = 0; const q = n(h.value.trim()); for (const b of r.querySelectorAll('tbody')) { let v = 0; for (const t of b.querySelectorAll('tr[data-s]')) { t.hidden = !((!s.value || t.dataset.s === s.value) && (!y.value || t.dataset.t === y.value) && (!a.value || (a.value === '+' ? t.dataset.a : a.value === '-' ? !t.dataset.a : t.dataset.a.split('|').includes(a.value))) && t.dataset.h.includes(q)); v += !t.hidden; } b.hidden = !v; c += v; } p.textContent = q || s.value || y.value || a.value ? 'Nájdené: ' + c : ''; }; h.addEventListener('input', f); s.addEventListener('change', f); y.addEventListener('change', f); a.addEventListener('change', f); f(); })();</script>";
}
