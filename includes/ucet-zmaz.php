<?php
/**
 * My Trains: zrušenie účtu. Zmaže všetky záznamy hráča, ktoré nemaže priamo časť hry, do ktorej patria (háčiky deleted_user v ostatných súboroch).
 * Iným hráčom sa nemení majetok, zostatok ani postup. Kde je hráč len zapísaný v zázname, ktorý patrí niekomu inému alebo hre, zmaže sa jeho číslo a záznam ostane.
 * Beží len pri zrušení účtu, zvyšky po skôr zrušených účtoch necháva tak. Nová tabuľka s číslom hráča musí pribudnúť aj sem alebo mať vlastný háčik,
 * inak to nahlási tools/skusky/ucet-zmaz.py.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Tabuľka => stĺpce s číslom hráča; riadok, v ktorom je zmazaný hráč, zmizne celý. */
const MYTN_ZMAZ_RIADKY = array(
	'mytn_profil'           => array( 'user_id' ),
	'mytn_misie'            => array( 'user_id' ),
	'mytn_hraci'            => array( 'user_id' ),
	'mytn_garaz'            => array( 'user_id' ),
	'mytn_vozne'            => array( 'user_id' ),
	'mytn_preteky'          => array( 'user_id' ),
	'mytn_posun_dvaja'      => array( 'user_id' ),
	'mytn_autovlak'         => array( 'hrac' ),
	'mytn_spravy'           => array( 'od', 'komu' ),
	'mytn_pokuty'           => array( 'od', 'komu' ),
	'mytn_kanon'            => array( 'kto' ),
	'mytn_havarie'          => array( 'a', 'b' ),
	'mytn_vlast_log'        => array( 'od', 'komu' ),
	'mytn_nakupy'           => array( 'uid' ),
	'mytn_priemysel_jazdy'  => array( 'user_id' ),
	'mytn_sypky_jazdy'      => array( 'user_id' ),
);
/** Tabuľka => stĺpec; záznam patrí inému hráčovi alebo hre a ostane, číslo zmazaného hráča sa v ňom nahradí nulou. */
const MYTN_ZMAZ_CISLO = array(
	'mytn_nakupy'           => 'od',
	'mytn_priemysel_jazdy'  => 'kto',
	'mytn_sypky_jazdy'      => 'kto',
	'mytn_mapa_historia'    => 'kto',
	'mytn_vlast_log'        => 'kto',
	'mytn_hermes'           => 'kto',
	'mytn_oznamy'           => 'kto',
	'mytn_akcie'            => 'kto',
	'mytn_kody'             => 'kto',
	'mytn_vys_hlas'         => 'kto',
);

/** Herné meno sa po zmazaní účtu už nedá zistiť, preto sa zapamätá pred ním. */
add_action( 'delete_user', function ( $uid ) {
	$GLOBALS['mytn_zmaz_meno'][ (int) $uid ] = mytn_meno( (int) $uid );
} );

add_action( 'deleted_user', function ( $uid ) {
	$uid = (int) $uid;
	if ( $uid > 0 ) { // nula je v tabuľkách hra alebo nikto
		mytn_ucet_zmaz( $uid, (string) ( $GLOBALS['mytn_zmaz_meno'][ $uid ] ?? '' ) );
	}
}, 20 );

function mytn_ucet_zmaz( $uid, $meno ) {
	global $wpdb;
	$p = $wpdb->prefix;
	$T = array_flip( (array) $wpdb->get_col( $wpdb->prepare( 'SHOW TABLES LIKE %s', $wpdb->esc_like( $p . 'mytn_' ) . '%' ) ) ); // phpcs:ignore WordPress.DB
	if ( function_exists( 'mytn_nakupy_dopln' ) ) {
		mytn_nakupy_dopln(); // história ostatných sa doplní, kým obchody ešte sú
	}
	mytn_zmaz_obchody( $uid, $meno );
	mytn_zmaz_nehody( $uid, $meno );
	// phpcs:disable WordPress.DB
	foreach ( MYTN_ZMAZ_RIADKY as $t => $S ) {
		if ( isset( $T[ $p . $t ] ) ) {
			$wpdb->query( $wpdb->prepare( "DELETE FROM $p$t WHERE " . implode( ' = %d OR ', $S ) . ' = %d', array_fill( 0, count( $S ), $uid ) ) );
		}
	}
	foreach ( MYTN_ZMAZ_CISLO as $t => $s ) {
		if ( isset( $T[ $p . $t ] ) ) {
			$wpdb->query( $wpdb->prepare( "UPDATE $p$t SET $s = 0 WHERE $s = %d", $uid ) );
		}
	}
	// phpcs:enable
	$o = get_option( 'mytn_trasa_odm' ); // odmietnuté odmeny pre správcu
	if ( is_array( $o ) && in_array( $uid, array_map( 'intval', array_column( $o, 'u' ) ), true ) ) {
		update_option( 'mytn_trasa_odm', array_values( array_filter( $o, fn( $q ) => (int) ( $q['u'] ?? 0 ) !== $uid ) ), false );
	}
	mytn_vypravca_zapis( $uid, false );
	foreach ( (array) $wpdb->get_results( "SELECT option_name n, option_value v FROM {$wpdb->options} WHERE option_name LIKE 'mytn\\_sutaz\\_v\\_%'" ) as $r ) { // phpcs:ignore WordPress.DB -- víťaz ukončenej súťaže: čas ostane, meno nie
		$v = json_decode( $r->v, true );
		if ( is_array( $v ) && (int) ( $v['uid'] ?? 0 ) === $uid ) {
			update_option( $r->n, wp_json_encode( array( 'uid' => 0 ) + $v ) );
		}
	}
	foreach ( array( 'mytn_najlepsi', 'mytn_rebricek', 'mytn_bohati' ) as $k ) {
		delete_transient( $k );
	}
}

/**
 * Obchody a poslané eurá. Dnešné hotové prevody ostanú do polnoci bez čísla zmazaného hráča, lebo sa z nich druhému hráčovi ráta denný strop;
 * inak by sa strop dal obísť zakladaním a rušením účtov. Potom ich zmaže mytn_zmaz_zvysky.
 */
function mytn_zmaz_obchody( $uid, $meno ) {
	global $wpdb;
	$t   = mytn_obch_tab();
	$ph  = $wpdb->prefix . 'mytn_pohyby';
	$rv  = $wpdb->prefix . 'mytn_zasahy_rv';
	$pol = intdiv( mytn_polnoc(), 1000 );
	// phpcs:disable WordPress.DB
	$R = (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, kto, komu, plati, dostane, stav FROM $t WHERE kto = %d OR komu = %d OR plati = %d OR dostane = %d", $uid, $uid, $uid, $uid ) );
	$I = array();
	foreach ( $R as $r ) {
		foreach ( array( $r->kto, $r->komu, $r->plati, $r->dostane ) as $u ) {
			$I[ (int) $u ] = 1;
		}
		if ( '' !== $meno && 'hotova' === $r->stav ) { // výpis z účtu druhého hráča: suma ostane, meno nie
			foreach ( array( 'Pre hráča ', 'Kúpa od hráča ', 'Od hráča ', 'Predaj hráčovi ' ) as $z ) {
				$wpdb->query( $wpdb->prepare( "UPDATE $ph SET popis = CONCAT(%s, SUBSTRING(popis, %d)) WHERE raz IN (%s, %s) AND user_id <> %d AND LEFT(popis, %d) = %s", $z . 'Zrušený účet', mb_strlen( $z . $meno ) + 1, "obchod-{$r->id}-a", "obchod-{$r->id}-b", $uid, mb_strlen( $z . $meno ), $z . $meno ) );
			}
		}
	}
	unset( $I[0], $I[ $uid ] );
	if ( '' !== $meno && $I ) { // správy o obchodoch, ktoré dostal druhý hráč
		$wpdb->query( $wpdb->prepare( "UPDATE $rv SET text = CONCAT('Zrušený účet', SUBSTRING(text, %d)) WHERE co = 'obchod' AND user_id IN (" . implode( ',', array_keys( $I ) ) . ') AND ( LEFT(text, %d) = %s OR LEFT(text, %d) = %s )', mb_strlen( $meno ) + 1, mb_strlen( $meno ) + 1, $meno . ' ', mb_strlen( $meno ) + 1, $meno . ':' ) );
	}
	$wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE ( kto = %d OR komu = %d OR plati = %d OR dostane = %d ) AND ( stav <> 'hotova' OR koniec < %d )", $uid, $uid, $uid, $uid, $pol ) );
	$dnes = 0;
	foreach ( array( 'kto', 'komu', 'plati', 'dostane' ) as $s ) {
		$dnes += (int) $wpdb->query( $wpdb->prepare( "UPDATE $t SET $s = 0 WHERE $s = %d", $uid ) );
	}
	// phpcs:enable
	if ( $dnes && ! wp_next_scheduled( 'mytn_zmaz_zvysky' ) ) {
		wp_schedule_single_event( $pol + DAY_IN_SECONDS + 2 * HOUR_IN_SECONDS, 'mytn_zmaz_zvysky' );
	}
}

add_action( 'mytn_zmaz_zvysky', function () {
	global $wpdb;
	$wpdb->query( $wpdb->prepare( 'DELETE FROM ' . mytn_obch_tab() . " WHERE stav = 'hotova' AND ( plati = 0 OR dostane = 0 ) AND koniec < %d", intdiv( mytn_polnoc(), 1000 ) ) ); // phpcs:ignore WordPress.DB
} );

/** Nehody, pri ktorých je hráč len v podrobnostiach (odstavené vozne, zásah z pancierového vlaku). Priamych účastníkov majú na starosti stĺpce a, b. */
function mytn_zmaz_nehody( $uid, $meno ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_havarie';
	$n = $meno ? 'posádka hráča ' . $meno : '';
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, data FROM $t WHERE a <> %d AND b <> %d AND ( data LIKE %s OR data LIKE %s OR data LIKE %s )", $uid, $uid, '%"id":' . $uid . '%', '%"vinnici":%', '%"typ":"kanon"%' ) ) as $r ) { // phpcs:ignore WordPress.DB
		$d = json_decode( $r->data, true );
		if ( ! is_array( $d ) ) {
			continue;
		}
		if ( in_array( $uid, array_map( 'intval', array_merge( array_column( (array) ( $d['hraci'] ?? array() ), 'id' ), (array) ( $d['vinnici'] ?? array() ) ) ), true ) ) {
			$wpdb->delete( $t, array( 'id' => (int) $r->id ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		} elseif ( $n && 'kanon' === ( $d['typ'] ?? '' ) && preg_match( '/posádk[ay] hráča ' . preg_quote( $meno, '/' ) . '(?=\.| z pancierového vlaku)/u', (string) ( $d['verdikt'] ?? '' ) ) ) {
			$d['verdikt'] = preg_replace( '/(posádk[ay]) hráča ' . preg_quote( $meno, '/' ) . '(?=\.| z pancierového vlaku)/u', '$1 zrušeného účtu', $d['verdikt'] );
			$wpdb->update( $t, array( 'data' => wp_json_encode( $d, JSON_UNESCAPED_UNICODE ) ), array( 'id' => (int) $r->id ), array( '%s' ), array( '%d' ) ); // phpcs:ignore WordPress.DB
		}
	}
}

/** Čo zmizne: zoznam pred zrušením účtu v Môj účet (My Users). */
add_filter( 'my_users_zrusenie', function ( $o ) {
	$o[] = 'My Trains: skúsenosti, herné peniaze, úroveň, preukaz, splnené misie a výsledky pretekov';
	$o[] = 'My Trains: rušne, vozne, depá, podniky, farmy a podiely, tvoje obchody, nehody, správy vo vysielačke a zdieľané jazdy';
	return $o;
} );
