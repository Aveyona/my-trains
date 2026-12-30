<?php
/**
 * My Trains: tri misie s prevozom peňazí a zlata do centrálnej banky (data/misie-centrala.json, história v data/historia.json).
 * Odomkne ich podiel v banke (najmenej 25 %, includes/centrala.php). Tretia misia je pre dvoch, druhý hráč je strážca zlata a stačí, že podiel má jeden z dvojice.
 * Úlohy strážcu prijíma includes/karci.php, texty sú v src/zlato-ulohy.js. Vozne plní src/centrala-misie.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_CB_SAM       = array( 'hcban1', 'hcban2' );
const MYTN_CB_DVAJA     = array( 'hcban3' );
const MYTN_CB_MISIE_VER = 1; // zvýšiť, keď do data/misie-centrala.json pribudnú misie, a pridať len tie nové

/** Pridá misie do nastavenia raz; čo správca neskôr zmení alebo zmaže, ostane podľa neho. */
add_action( 'init', function () {
	if ( (int) get_option( 'mytn_cb_misie', 0 ) >= MYTN_CB_MISIE_VER ) {
		return;
	}
	update_option( 'mytn_cb_misie', MYTN_CB_MISIE_VER );
	$z = json_decode( (string) file_get_contents( MYTN_DIR . 'data/misie-centrala.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( is_array( $z ) ) {
		$z            = mytn_misie_clean( $z );
		$o            = mytn_misie_moje();
		$o['hlavne'] += $z['hlavne'];
		$o['bocne']  += $z['bocne'];
		update_option( 'mytn_misie_moje', $o, false );
	}
}, 20 );

/** Prečo hráč misiu nemá odomknutú; prázdne = má. */
add_filter( 'mytn_misia_preco', function ( $pre, $uid, $id ) {
	$dvaja = in_array( $id, MYTN_CB_DVAJA, true );
	if ( '' !== $pre || ( ! $dvaja && ! in_array( $id, MYTN_CB_SAM, true ) ) || mytn_cb_ma( $uid ) ) {
		return $pre;
	}
	$d = $dvaja ? mytn_zlato_dvojica( $uid, (int) round( microtime( true ) * 1000 ) ) : null;
	return $d && mytn_cb_ma( (int) $d['s'] ) ? '' : 'Odomkne sa, keď máš aspoň 25 % centrálnej banky.' . ( $dvaja ? ' Stačí, že ich má jeden z vás dvoch.' : '' );
}, 10, 3 );

/** Zapnuté misie banky na jej kartu: n = názov, t = o čom je, zac a ciel, hraci, eur = základná odmena. */
function mytn_cb_misie() {
	$o = array();
	$H = mytn_misie_moje()['hlavne'];
	foreach ( array_merge( MYTN_CB_SAM, MYTN_CB_DVAJA ) as $id ) {
		if ( ! empty( $H[ $id ]['zap'] ) ) {
			$o[] = array( 'id' => $id, 'n' => $H[ $id ]['nazov'], 't' => $H[ $id ]['t'], 'zac' => $H[ $id ]['zac'], 'ciel' => $H[ $id ]['ciel'], 'hraci' => in_array( $id, MYTN_CB_DVAJA, true ) ? 2 : 1, 'eur' => (int) $H[ $id ]['eur'] );
		}
	}
	return $o;
}

/** Misie v spoločnom zozname staníc, pri Bratislave. */
add_filter( 'mytn_misie_stanic', function ( $o ) {
	$uid = get_current_user_id();
	$ob  = mytn_obtiaznosti() ?: array( 1 );
	$m   = array();
	foreach ( mytn_cb_misie() as $q ) {
		$m[] = array( 'id' => $q['id'], 'n' => $q['n'], 't' => $q['t'], 'hraci' => $q['hraci'], 'eur' => array( $q['eur'] * min( $ob ), $q['eur'] * max( $ob ) ), 'druh' => 'pribeh', 'pod' => (string) apply_filters( 'mytn_misia_preco', '', $uid, $q['id'] ) ) + ( MYTN_CB_MIESTO['st'] === $q['zac'] ? array() : array( 'zo' => $q['zac'] ) );
	}
	if ( $m ) {
		$n   = mytn_cb_nast();
		$o[] = array( 'st' => MYTN_CB_MIESTO['st'], 'n' => MYTN_CB_MIESTO['n'], 'kde' => 'Hrať, Jazda online', 'typ' => 'specialna', 'm' => $m, 'kup' => mytn_cb_ma( $uid ) || ! $n['zap'] || count( mytn_cb_diely() ) >= MYTN_CB_DIELY ? null : array( 'cbanka', 'cbanka', mytn_cb_cena( $n ), 25 ) );
	}
	return $o;
} );
