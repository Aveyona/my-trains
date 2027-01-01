<?php
/**
 * My Planes: letiská Slovenska na kúpu okrem Bratislavy, Košíc, Popradu a Liskovej, tie sú v includes/letiska.php.
 * Zoznam a ceny: data/letiska-planes.json, vyrába tools/letiska-ceny.py. Ceny 60 000 až 1 000 000 € podľa veľkosti schválil majiteľ 1. 1. 2027.
 * Kupuje sa tou istou cestou ako ostatné: POST my-trains/v1/letiska { akcia: 'planes' | 'kup' | 'predaj', letisko, cena }, tabuľka je spoločná. To isté letisko môže mať viac hráčov. Tieto letiská zatiaľ nič nezarábajú ani nestoja.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** id (rovnaké ako v assets/letiska.json) => n názov, kod ICAO, st najbližšia stanica, lo, la, cena, typ, dr dĺžka dráhy v m, po povrch (0 asfalt, 1 betón, 2 tráva), bud počet budov. */
function mypl_letiska() {
	static $L = null;
	if ( null === $L ) {
		$L = is_file( MYTN_DIR . 'data/letiska-planes.json' ) ? (array) json_decode( (string) file_get_contents( MYTN_DIR . 'data/letiska-planes.json' ), true ) : array(); // phpcs:ignore WordPress.WP.AlternativeFunctions -- vlastný súbor doplnku
		foreach ( $L as &$q ) {
			$q['n'] = 'Letisko ' . $q['n'];
		}
		unset( $q );
	}
	return $L;
}

/** Zoznam pre mapu a menu: všetky letiská vrátane štyroch hlavných, s cenou a s tým, či ho hráč má. vykup = koľko dostane pri predaji, v = koľko hráčov ho vlastní, caka = dní do začiatku predaja. */
function mypl_letiska_stav( $uid ) {
	$n = mytn_let_nast();
	$V = array();
	$J = array();
	foreach ( mytn_let_prehlad() as $r ) {
		$V[ $r->letisko ] = 1 + ( $V[ $r->letisko ] ?? 0 );
		if ( $uid && (int) $r->user_id === (int) $uid ) {
			$J[ $r->letisko ] = $r;
		}
	}
	$o = array();
	foreach ( mytn_let_vsetky() as $id => $b ) {
		$o[] = array( 'id' => $id, 'n' => $b['n'], 'kod' => $b['kod'], 'st' => $b['st'], 'lo' => $b['lo'], 'la' => $b['la'], 'cena' => mytn_let_cena( $id, $n ), 'ja' => isset( $J[ $id ] ), 'v' => $V[ $id ] ?? 0, 'caka' => (int) mytn_let_caka( $id ) )
			+ ( isset( $J[ $id ] ) ? array( 'vykup' => mytn_let_vykup( $J[ $id ], $n ) ) : array() )
			+ array_intersect_key( $b, array( 'typ' => 1, 'dr' => 1, 'po' => 1, 'bud' => 1 ) );
	}
	return $o;
}
