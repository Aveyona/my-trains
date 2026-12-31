<?php
/**
 * My Trains: vlak zrazil auto, ktoré šoféruje hráč. Zrážku zistí hra vodiča auta, server overí, že auto aj vlak na mieste naozaj boli, a určí vinu.
 * Vlak má na priecestí vždy prednosť, za zrážku preto zodpovedá vodič auta. Rušňovodič len vtedy, keď podľa čiernej skrinky prešiel Stoj alebo išiel prirýchlo;
 * potom ho čaká bežné vyšetrovanie (includes/rozhodca.php) a vodič auta neplatí nič. V hre je to src/zrazky.js, nastavenia admin-autovlak.php.
 * Polohu auta dodá jazda autom funkciou mytn_auto_poloha( $uid, $now ) → array( 'x', 'y', 'v', v taxíku aj 'taxi' => 1 ) alebo null.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_AV_CISLA = array( // kľúč => názov, najmenej, najviac, základ
	'zabez'   => array( 'Pokuta na priecestí so závorami alebo svetlami (€)', 0, 1000000, 3000 ),
	'nezabez' => array( 'Pokuta na priecestí len s výstražným krížom (€)', 0, 1000000, 1500 ),
	'mimo'    => array( 'Pokuta na trati mimo priecestia (€)', 0, 1000000, 5000 ),
	'xp'      => array( 'Strata XP vodiča auta', 0, 10000, 100 ),
	'nahrada' => array( 'Z pokuty dostane nevinný rušňovodič (€)', 0, 1000000, 1000 ),
	'zakaz'   => array( 'Ako dlho si vinník nesmie vziať auto (minúty)', 0, 10080, 10 ),
);
const MYTN_AV_VIDNO = 20000; // ms, ako dlho sa zrážka posiela ostatným hráčom

function mytn_av_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( "CREATE TABLE {$wpdb->prefix}mytn_autovlak (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  cas bigint(20) unsigned NOT NULL,
  auto bigint(20) unsigned NOT NULL,
  hrac bigint(20) unsigned NOT NULL DEFAULT 0,
  data varchar(800) NOT NULL,
  PRIMARY KEY  (id),
  KEY cas (cas),
  KEY hrac (hrac)
) {$wpdb->get_charset_collate()};" );
}

function mytn_av_nast() {
	$o = get_option( 'mytn_autovlak_nast', array() );
	$n = array();
	foreach ( MYTN_AV_CISLA as $k => $q ) {
		$n[ $k ] = mytn_cele( $o[ $k ] ?? $q[3], $q[1], $q[2], $q[3] );
	}
	return $n;
}

/** Koľko ms ešte hráč nesmie sadnúť do auta po zrážke, ktorú zavinil; 0 = smie. */
function mytn_auto_smie( $uid, $now ) {
	return max( 0, (int) get_user_meta( $uid, 'mytn_auto_zakaz', true ) - $now );
}

/** Narazilo pred chvíľou do vlaku tohto hráča auto iného hráča? */
function mytn_av_vlaku( $uid, $now ) {
	global $wpdb;
	return (int) get_option( 'mytn_autovlak_cas', 0 ) > $now - 60000 && $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_autovlak WHERE hrac = %d AND cas > %d LIMIT 1", $uid, $now - 60000 ) ); // phpcs:ignore WordPress.DB
}

/** Kto šoféroval auto, ktoré vlak hráča práve zrazil. */
function mytn_av_vodic( $uid, $now ) {
	global $wpdb;
	return (int) $wpdb->get_var( $wpdb->prepare( "SELECT auto FROM {$wpdb->prefix}mytn_autovlak WHERE hrac = %d AND cas > %d ORDER BY id DESC LIMIT 1", $uid, $now - 60000 ) ); // phpcs:ignore WordPress.DB
}

/** Čerstvé zrážky pre ostatných hráčov. */
function mytn_av_teraz( $now ) {
	global $wpdb;
	if ( (int) get_option( 'mytn_autovlak_cas', 0 ) < $now - MYTN_AV_VIDNO ) {
		return array(); // dávno sa nič nestalo, databázy sa netreba pýtať
	}
	$o = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_autovlak WHERE cas > %d ORDER BY id LIMIT 30", $now - MYTN_AV_VIDNO ) ) as $r ) { // phpcs:ignore WordPress.DB
		$o[] = array( 'id' => (int) $r->id, 'vek' => round( ( $now - (int) $r->cas ) / 1000, 1 ), 'auto' => (int) $r->auto, 'hrac' => (int) $r->hrac, 'meno' => mytn_meno( (int) $r->auto ) ) + json_decode( $r->data, true );
	}
	return $o;
}

function mytn_av_chyba( $t, $kod = 400 ) {
	return new WP_Error( 'autovlak', $t, array( 'status' => $kod ) );
}

/** Akcia 'autovlak' od vodiča auta. */
function mytn_av_rest( $uid, $in, $now ) {
	global $wpdb;
	if ( ! mytn_je_online( $uid, $now ) ) {
		return array( 'bez' => 1, 'vinny' => false, 'text' => 'Mimo hry online sa nič nestrháva.' );
	}
	if ( ! function_exists( 'mytn_auto_poloha' ) ) {
		return mytn_av_chyba( 'Jazda autom ešte nie je v prevádzke.', 501 );
	}
	$zam = 'mytn_av_' . $uid;
	if ( '0' === (string) $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, 5)', $zam ) ) ) { // phpcs:ignore WordPress.DB
		return mytn_av_chyba( 'Skús to znova.', 409 );
	}
	$r = mytn_av_zapis( $uid, $in, $now );
	$wpdb->get_var( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $zam ) ); // phpcs:ignore WordPress.DB
	return $r;
}

function mytn_av_zapis( $uid, $in, $now ) {
	global $wpdb;
	$t = $wpdb->prefix . 'mytn_autovlak';
	$n = function ( $v, $lo, $hi, $m = 2 ) {
		return round( max( $lo, min( $hi, is_numeric( $v ) ? (float) $v : 0 ) ), $m );
	};
	$s = $wpdb->get_row( $wpdb->prepare( "SELECT data FROM $t WHERE auto = %d AND cas > %d ORDER BY id DESC LIMIT 1", $uid, $now - 30000 ) ); // phpcs:ignore WordPress.DB
	if ( $s ) { // to isté hlásenie prišlo znova
		$d = json_decode( $s->data, true );
		return array( 'vinny' => ! $d['vlakvin'], 'text' => 'Zrážka je už zapísaná.', 'do' => mytn_auto_smie( $uid, $now ), 'profil' => mytn_profil( $uid ) );
	}
	$x = $n( $in['x'] ?? 0, 16, 23, 6 );
	$y = $n( $in['y'] ?? 0, 47, 50, 6 );
	$p = mytn_auto_poloha( $uid, $now );
	if ( ! is_array( $p ) || mytn_vzd( $p['x'], $p['y'], $x, $y ) > 1 ) {
		return mytn_av_chyba( 'Server tvoje auto na mieste zrážky nevidel.' );
	}
	$druh = (int) ( $in['hrac'] ?? 0 );
	$gvd  = $druh ? 0 : (int) ( $in['gvd'] ?? 0 );
	if ( ! $druh && $gvd ) { // vlak z poriadku môže viesť hráč
		$druh = (int) $wpdb->get_var( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_misie WHERE gvd = %d AND stav = 'ide' LIMIT 1", $gvd ) ); // phpcs:ignore WordPress.DB
	}
	if ( $druh === $uid || ( $druh ? ! mytn_vozne_pri( $druh, $x, $y, $now ) : ! $gvd || ! mytn_gvd_pri( $gvd, $x, $y, $now ) ) ) {
		return mytn_av_chyba( 'Server na mieste zrážky žiadny vlak nevidel.' );
	}
	$k   = $druh ? mytn_skrinka_sucet( $druh, $now, 25 ) : null;
	$b   = $k ? mytn_zrazka_body( array( 'cer' => $k['stoj'], 'nad' => $k['nad'], 'huk' => 1, 'brz' => 1 ) ) : array( 0, array() );
	$vin = $b[0] >= 2; // rušňovodič
	$sm  = is_array( $in['sm'] ?? null ) ? $in['sm'] : array();
	$os  = is_array( $in['os'] ?? null ) ? $in['os'] : array();
	$d   = array( 'x' => $x, 'y' => $y, 'k' => (int) $n( $in['k'] ?? 0, 0, 22, 0 ), 'c' => (int) $n( $in['c'] ?? 0, 0, 16777215, 0 ), 'a' => $n( $in['a'] ?? 0, -700, 700, 3 ), 'h' => (int) $n( $in['h'] ?? 1, 1, 9973, 0 ), 'r' => $n( $in['r'] ?? 0, 0, 70, 1 ), 'sm' => array( $n( $sm[0] ?? 0, -90, 90 ), $n( $sm[1] ?? 0, -90, 90 ) ), 'os' => array( $n( $os[0] ?? 0, -30, 30, 1 ), $n( $os[1] ?? 0, -30, 30, 1 ) ), 'vlakvin' => $vin ? 1 : 0 );
	if ( ! $wpdb->insert( $t, array( 'cas' => $now, 'auto' => $uid, 'hrac' => $druh, 'data' => wp_json_encode( $d ) ), array( '%d', '%d', '%d', '%s' ) ) ) { // phpcs:ignore WordPress.DB
		return mytn_av_chyba( 'Zrážku sa nepodarilo zapísať.', 500 );
	}
	$id = (int) $wpdb->insert_id;
	update_option( 'mytn_autovlak_cas', $now, true );
	$wpdb->query( $wpdb->prepare( "DELETE FROM $t WHERE cas < %d", $now - 30 * DAY_IN_SECONDS * 1000 ) ); // phpcs:ignore WordPress.DB
	$o = array( 'vinny' => ! $vin, 'peniaze' => 0, 'xp' => 0, 'do' => 0 );
	if ( $vin ) {
		$o['text'] = 'Nezavinil si to: rušňovodič ' . implode( ', ', $b[1] ) . '. Nič neplatíš a auto si môžeš vziať znova.';
		return $o + array( 'profil' => mytn_profil( $uid ) );
	}
	if ( ! empty( $p['taxi'] ) ) { // v taxíku je hráč len cestujúci
		$o['vinny'] = false;
		$o['text']  = 'Šoféroval taxikár, ty nič neplatíš.';
		return $o + array( 'profil' => mytn_profil( $uid ) );
	}
	mytn_profil_zaloz( $uid );
	$q    = mytn_av_nast();
	$pr   = (int) ( $in['pr'] ?? 2 );
	$eur  = $q[ array( 0 => 'mimo', 1 => 'nezabez' )[ $pr ] ?? 'zabez' ];
	$mal  = (int) $wpdb->get_var( $wpdb->prepare( "SELECT peniaze FROM {$wpdb->prefix}mytn_profil WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$eur  = max( 0, min( $eur, $mal ) ); // náhrada nesmie byť vyššia, než vodič naozaj zaplatil
	$xp   = $q['xp'];
	mytn_strhni( $uid, $eur, $xp, 'Zrážka auta s vlakom' );
	$nahr = min( $q['nahrada'], $eur );
	if ( $druh && $nahr ) {
		mytn_profil_zaloz( $druh );
		mytn_na_ucet( $druh, $nahr, 'ine', 'Náhrada za zrážku s autom', 'autovlak-' . $id );
	}
	if ( $q['zakaz'] ) {
		$o['do'] = $q['zakaz'] * 60000;
		update_user_meta( $uid, 'mytn_auto_zakaz', $now + $o['do'] );
	}
	$o['peniaze'] = $eur;
	$o['xp']      = $xp;
	$o['text']    = ( $pr ? 'Vlak má na priecestí vždy prednosť' : 'Na trať mimo priecestia auto nesmie' ) . ', zrážku si zavinil. Pokuta ' . number_format( $eur, 0, ',', ' ' ) . ' €, −' . $xp . ' XP.' . ( $q['zakaz'] ? ' Auto si môžeš znova vziať o ' . $q['zakaz'] . ' min.' : '' );
	return $o + array( 'profil' => mytn_profil( $uid ) );
}
