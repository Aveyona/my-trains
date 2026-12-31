<?php
/**
 * My Trains: spoločné misie dvoch hráčov. Jeden vedie vlak, druhý je výpravca (dáva mu odchod zo staníc), posunovač (pripraví mu vozne) alebo sprievodca (includes/dvaja.php).
 * Dvojica je v user meta mytn_spol u oboch hráčov a drží najviac 3 hodiny. Pomocník dostane polovicu odmeny podľa toho, koľko práce urobil,
 * vodič príplatok do 20 %. Prácu pomocníka overuje server podľa ohlásenej polohy vlaku a podľa odstavených vozňov.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
require_once __DIR__ . '/listky.php'; // odmena za odhalené neplatné lístky

const MYTN_SPOL_MS   = 10800000;
const MYTN_SPOL_VOZ  = 3; // toľko pripravených vozňov je celá práca posunovača
const MYTN_SPOL_ROLE = array( 'pomocnik', 'vypravca', 'posunovac', 'sprievodca', 'domino', 'pumpar', 'vozmajster', 'veterinar', 'strazca', 'strelec', 'usporiadatel', 'tunelar', 'banik', 'taxikar', 'policajt', 'druhyvlak', 'postrk', 'vapenkar', 'agent', 'stopar', 'dozorca' ); // taxikar: includes/letiska-jazdy.php, banik: includes/bana-misie.php, sprievodca: includes/dvaja.php, domino, vozmajster, veterinar a strazca: includes/karci.php, pumpar: includes/drezina-misie.php

function mytn_spol_meta( $uid ) {
	$d = json_decode( (string) get_user_meta( $uid, 'mytn_spol', true ), true );
	return is_array( $d ) ? $d : null;
}

/** Platná dvojica z pohľadu hráča: array( s = druhý hráč, vodic, rola = práca pomocníka, od, cis, st, voz ) alebo null. */
function mytn_spol( $uid, $now ) {
	$d = mytn_spol_meta( $uid );
	$e = $d && $d['od'] > $now - MYTN_SPOL_MS ? mytn_spol_meta( $d['s'] ) : null;
	return $e && $e['s'] === $uid && $e['cis'] === $d['cis'] ? $d : null;
}

/** Ide vlak vodiča $vodic v misii, ktorú už hrajú dvaja, a $uid medzi nich nepatrí? Tretí hráč sa do takého vlaku nepridá, môže ho len pozerať. */
function mytn_misia_plna( $vodic, $uid, $now ) {
	global $wpdb;
	$d = (int) $vodic === (int) $uid ? null : mytn_spol( (int) $vodic, $now );
	if ( ! $d || (int) $d['s'] === (int) $uid || (int) $d['vodic'] !== (int) $vodic ) {
		return false;
	}
	$h = json_decode( (string) $wpdb->get_var( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $vodic, $now - 40000 ) ), true ); // phpcs:ignore WordPress.DB
	return is_array( $h ) && '' !== (string) ( $h['misia'] ?? '' );
}

/** Drží dvojica s týmto hráčom na práci vo vlaku? Výpravcu a posunovača na diaľku pozývajú už len staršie hry. Ponuka misií pre dvoch platí pre každú inú dvojicu, prácu pomocníka určí misia. */
function mytn_spol_volna( $d ) {
	return $d && ! in_array( $d['rola'], array( 'vypravca', 'posunovac' ), true );
}

/** Práca pomocníka v misii $id ('' = bežná jazda) s vlakom druhu $druh. Misia s vlastnou prácou má prednosť. */
function mytn_spol_rola_misie( $id, $druh = '' ) {
	if ( '' !== $id ) {
		foreach ( mytn_praca_roly() as $r => $L ) {
			if ( in_array( $id, $L, true ) ) {
				return $r;
			}
		}
		if ( function_exists( 'mytn_kv_rola' ) && mytn_kv_rola( $id ) ) {
			return mytn_kv_rola( $id );
		}
		if ( defined( 'MYTN_DREZ' ) && in_array( $id, MYTN_DREZ, true ) ) {
			return 'pumpar';
		}
		if ( defined( 'MYTN_LEJ_DVAJA' ) && MYTN_LEJ_DVAJA === $id ) {
			return 'taxikar';
		}
		if ( defined( 'MYTN_PM_DVAJA' ) && MYTN_PM_DVAJA === $id ) {
			return 'policajt';
		}
	}
	return in_array( $druh, array( 'osobak', 'rychlik', 'ic', 'nocny' ), true ) ? 'sprievodca' : 'pomocnik';
}

/** Vodič začína misiu alebo jazdu: dvojica dostane prácu, ktorá k nej patrí. Volať pred overením, či sa misia smie začať. */
function mytn_spol_nastav( $uid, $now, $rola ) {
	$d = mytn_spol( $uid, $now );
	if ( ! $d || $d['vodic'] !== $uid || $d['rola'] === $rola || ( in_array( $rola, array( 'sprievodca', 'pomocnik' ), true ) && ! mytn_spol_volna( $d ) ) ) {
		return;
	}
	$e         = mytn_spol_meta( $d['s'] );
	$d['rola'] = $rola;
	$e['rola'] = $rola;
	mytn_spol_uloz( $uid, $d );
	mytn_spol_uloz( $d['s'], $e );
}

function mytn_spol_uloz( $uid, $d ) {
	update_user_meta( $uid, 'mytn_spol', wp_json_encode( $d ) );
}

/** Hráči s otvorenou hrou: jazdia, vezú sa, sú v menu alebo na mape. id => 1 = v jazde, 2 = v menu. */
function mytn_v_hre( $now ) {
	global $wpdb;
	$o = array();
	foreach ( function_exists( 'mytn_tu' ) ? mytn_tu( $now ) : array() as $r ) { // každá otvorená hra sa hlási raz za minútu a pri zatvorení sa odhlási (includes/oznamy.php)
		if ( (int) $r->user_id ) {
			$o[ (int) $r->user_id ] = 2;
		}
	}
	foreach ( array_merge( array_keys( mytn_vezie_vsetci( $now ) ), (array) $wpdb->get_col( $wpdb->prepare( "SELECT user_id FROM {$wpdb->prefix}mytn_hraci WHERE cas > %d", $now - 40000 ) ) ) as $id ) { // phpcs:ignore WordPress.DB
		$o[ (int) $id ] = 1;
	}
	return $o;
}

/** Hráči s otvorenou hrou, ktorí práve nejazdia: na mape nemajú vlak ani neblokujú stanicu, dajú sa len pozvať. */
function mytn_bez_vlaku( $uid, $now ) {
	$o = array();
	$t = in_array( (int) $uid, mytn_testeri(), true ) ? array() : mytn_testeri(); // skúšobné účty vidia len seba navzájom
	$L = array_slice( array_diff( array_keys( mytn_v_hre( $now ), 2, true ), $t, array( (int) $uid ) ), 0, 60 );
	if ( $L && function_exists( 'cache_users' ) ) {
		cache_users( $L ); // mená naraz: pýta sa to každá hra raz za 3 až 20 sekúnd, po jednom by to boli dva dotazy na hráča
	}
	foreach ( $L as $id ) {
		$d   = mytn_spol( $id, $now );
		$o[] = array( 'id' => $id, 'meno' => mytn_meno( $id ) ) + ( $d ? array( 'dvo' => $d['s'] ) : array() ); // dvo = s kým práve hrá
	}
	return $o;
}

/** Prečo sa hráč nedá pozvať a čo s tým, prázdne = dá sa. */
function mytn_pozvat_preco( $uid, $komu, $je, $now ) {
	$d = mytn_spol( $komu, $now );
	if ( $d ) {
		return $d['s'] === (int) $uid ? 'Už ste vo dvojici. Inú prácu si dohodnete, keď spoločnú jazdu ukončíte.' : 'Práve hrá s iným hráčom. Pozveš ho, keď spoločnú jazdu ukončí.';
	}
	if ( $je || mytn_push_moze( $komu, 'pozvanka' ) ) {
		return '';
	}
	return ( mytn_push_noc() && mytn_push_zar( $komu ) ? 'Nemá otvorenú hru a od 22:00 do 7:00 sa pozvánky do telefónu neposielajú.' : 'Nemá otvorenú hru a pozvánka sa mu mimo hry poslať nedá.' ) . ' Napíš mu, nech hru otvorí, stačí hlavné menu. Do minúty ho tu uvidíš.';
}

/** Vodič, ktorého do dvojice pozvali: smie ísť misiu znova, aj keď ju dnes už mal. */
function mytn_spol_znova( $uid, $now ) {
	$d = $uid ? mytn_spol( $uid, $now ) : null;
	return $d && $d['vodic'] === (int) $uid && (int) ( $d['poz'] ?? 0 ) === (int) $uid;
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/som', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => 'mytn_som_rest',
	) );
} );

/** Hra v menu dostane čakajúce pozvánky a odpovede na svoje pozvánky. od = posledná videná správa, -1 = hra sa práve otvorila. */
function mytn_som_rest( WP_REST_Request $q ) {
	global $wpdb;
	$uid = get_current_user_id();
	$in  = json_decode( $q->get_body(), true );
	$od  = is_array( $in ) ? (int) ( $in['od'] ?? -1 ) : -1;
	$now = (int) round( microtime( true ) * 1000 );
	$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_tu SET cas = %d WHERE kto = %s AND cas < %d", $now, 'u' . $uid, $now - 30000 ) ); // phpcs:ignore WordPress.DB -- hra otvorená na karte v pozadí je stále otvorená
	$S = array();
	foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, od, typ, text, ciel, cas FROM {$wpdb->prefix}mytn_spravy WHERE komu = %d AND id > %d AND cas > %d AND typ IN ( 'spolpozvi', 'vezpozvi', 'herpozvi', 'pdpozvi', 'pdano', 'pdnie', 'spolano', 'spolnie', 'spolkoniec' ) ORDER BY id LIMIT 20", $uid, max( 0, $od ), $now - 900000 ) ) as $r ) { // phpcs:ignore WordPress.DB
		$od = max( $od, (int) $r->id );
		if ( 'pozvi' === substr( $r->typ, -5 ) || (int) $r->cas > $now - 60000 ) { // odpovede len čerstvé
			$S[] = array( 'id' => (int) $r->id, 'od' => (int) $r->od, 'meno' => mytn_meno( (int) $r->od ), 'typ' => $r->typ, 'text' => $r->text, 'ciel' => (int) $r->ciel );
		}
	}
	$o = new WP_REST_Response( array( 'od' => max( 0, $od ), 'spravy' => $S, 'spol' => mytn_spol_stav( $uid, $now ), 'bv' => mytn_bez_vlaku( $uid, $now ) ) );
	$o->header( 'Cache-Control', 'no-store' );
	return $o;
}

/** Pre hru: s kým, kto vedie, akú prácu má pomocník a čo je hotové. */
function mytn_spol_stav( $uid, $now ) {
	$d = mytn_spol( $uid, $now );
	if ( ! $d || mytn_spol_over( $uid, $d, $now ) ) {
		return null;
	}
	$v = $d['vodic'] === $uid ? $d : mytn_spol_meta( $d['vodic'] );
	$j = json_decode( (string) get_user_meta( $d['s'], 'mytn_vezie', true ), true ); // pomocník vo vlaku vodiča nie je v zozname vlakov
	return array( 'vovlaku' => is_array( $j ) && 'h' . $d['vodic'] === ( $j['k'] ?? '' ) && ( $j['cas'] ?? 0 ) > $now - 40000 ? 1 : 0, 's' => $d['s'], 'meno' => mytn_meno( $d['s'] ), 'vediem' => $d['vodic'] === $uid ? 1 : 0, 'rola' => $d['rola'], 'odchody' => count( $v['st'] ?? array() ), 'posl' => $v['st'] ? end( $v['st'] ) : -1, 'voz' => (int) ( $v['voz'] ?? 0 ) ) + ( function_exists( 'mytn_pomoc_stav' ) ? mytn_pomoc_stav( $v ) : array() ) + ( 'sprievodca' === $d['rola'] ? mytn_dvaja_stav( $v, $now ) : array() ) + ( isset( mytn_praca_roly()[ $d['rola'] ] ) ? mytn_karci_uloha( $v ) : array() ) + ( $d['vodic'] !== $uid && ! empty( $v['lsd'] ) && in_array( $d['rola'], MYTN_LISTKY_ROLE, true ) ? array( 'lsd' => (int) $v['lsd'], 'lisn' => (int) ( $v['lisp']['n'] ?? 0 ) ) : array() ) + array( 'hr' => $d['vodic'] === $uid && is_array( $j ) && ( $j['cas'] ?? 0 ) > $now - 12000 ? ( $j['hr'] ?? null ) : null ) + ( 'vozmajster' === $d['rola'] && $d['vodic'] === $uid && function_exists( 'mytn_zilina_hlasenie' ) ? array( 'znav' => mytn_zilina_hlasenie( (int) $d['s'], $now ) ) : array() ) + ( in_array( $d['rola'], array( 'domino', 'vozmajster' ), true ) ? array( 'kur' => mytn_kuric_kolko( $d['vodic'] ) ) : array() ) + ( 'policajt' === $d['rola'] ? array( 'kar' => (int) ( $v['kar'] ?? 0 ), 'karn' => 3 ) : array() ) + ( 'pumpar' === $d['rola'] ? mytn_drez_uloha( $v, $now ) : array() ) + array( 'vyk' => function_exists( 'mytn_vykres_spol' ) ? mytn_vykres_spol( $d['vodic'], $uid === $d['vodic'] ? $d['s'] : $uid, $now ) : 0, 'para' => function_exists( 'mytn_para_spol' ) ? mytn_para_spol( $d['vodic'], $uid === $d['vodic'] ? $d['s'] : $uid, $now ) : 0 ) + array( 'kocka' => function_exists( 'mytn_kocka_spol' ) ? mytn_kocka_spol( $d['vodic'], $uid === $d['vodic'] ? $d['s'] : $uid, $now ) : 0 ) + ( 'taxikar' === $d['rola'] ? array( 'let' => (int) ( $v['let'] ?? 0 ), 'lid' => empty( $v['lid'] ) ? 0 : 1 ) : array() );
}

function mytn_spol_sprava( $od, $komu, $typ, $text, $ciel, $now ) {
	global $wpdb;
	$wpdb->insert( $wpdb->prefix . 'mytn_spravy', array( 'od' => $od, 'komu' => $komu, 'typ' => $typ, 'text' => $text, 'ciel' => $ciel, 'cas' => $now ), array( '%d', '%d', '%s', '%s', '%d', '%d' ) ); // phpcs:ignore WordPress.DB
}

/** Rozpustí dvojicu. $preco: prázdne = ukončil ju hráč, preč = zavrel hru, sám = začal vlastnú misiu, nič = vo vlaku už neboli spolu. Pri „preč“ je $uid ten, kto odišiel. */
function mytn_spol_koniec( $uid, $now, $preco = '' ) {
	$d = mytn_spol( $uid, $now );
	delete_user_meta( $uid, 'mytn_spol' );
	if ( $d ) {
		delete_user_meta( $d['s'], 'mytn_spol' );
		mytn_spol_sprava( $uid, $d['s'], 'spolkoniec', $preco, -1, $now );
	}
	delete_user_meta( $uid, 'mytn_spol_nie' );
}

const MYTN_SPOL_NIE = 300000; // po toľkých ms bez spojenia je hráč preč a dvojica sa rozpustí; F5 a krátky výpadok ju nezrušia

/** Je hráč v hre? Otvorená hra sa hlási raz za minútu, jazda a miesto vo vlaku častejšie. */
function mytn_spol_v_hre( $uid, $now ) {
	global $wpdb;
	$j = json_decode( (string) get_user_meta( $uid, 'mytn_vezie', true ), true );
	return ( is_array( $j ) && ( $j['cas'] ?? 0 ) > $now - 90000 )
		|| $wpdb->get_var( $wpdb->prepare( "SELECT 1 FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $uid, $now - 90000 ) ) // phpcs:ignore WordPress.DB
		|| $wpdb->get_var( $wpdb->prepare( "SELECT 1 FROM {$wpdb->prefix}mytn_tu WHERE kto = %s AND cas > %d", 'u' . $uid, $now - 150000 ) ); // phpcs:ignore WordPress.DB
}

/** Je pomocník práve vo vlaku vodiča? */
function mytn_spol_vo_vlaku( $d, $now ) {
	$j = json_decode( (string) get_user_meta( $d['s'], 'mytn_vezie', true ), true );
	return is_array( $j ) && 'h' . $d['vodic'] === ( $j['k'] ?? '' ) && ( $j['cas'] ?? 0 ) > $now - 60000;
}

/** Kto hru zavrel alebo mu vypadla, ostal vo dvojici až 3 hodiny a nedal sa pozvať inam. Pri spojení druhého hráča sa raz za pol minúty overí, či je ešte v hre. true = dvojica sa rozpustila. */
function mytn_spol_over( $uid, $d, $now ) {
	$n = get_user_meta( $uid, 'mytn_spol_nie', true ); // array( číslo dvojice, od kedy druhý hráč chýba alebo 0, posledné overenie )
	$n = is_array( $n ) && ( $n[0] ?? 0 ) === $d['cis'] ? $n : array( $d['cis'], 0, 0 );
	if ( $n[2] > $now - 30000 ) {
		return false;
	}
	$od = mytn_spol_v_hre( $d['s'], $now ) ? 0 : ( $n[1] && $n[2] > $now - 120000 ? $n[1] : $now ); // keď som bol dlho preč ja, čaká sa na druhého odznova
	if ( $od && $od <= $now - MYTN_SPOL_NIE ) {
		mytn_spol_koniec( $d['s'], $now, 'preč' );
		delete_user_meta( $uid, 'mytn_spol_nie' );
		return true;
	}
	update_user_meta( $uid, 'mytn_spol_nie', array( $d['cis'], $od, $now ) );
	return false;
}

/** Vodič misiu zrušil alebo dokončil: rozrobená práca pomocníka sa zahodí. Kto vo vlaku nie je, je hneď voľný; kto v ňom sedí, môže ísť aj ďalšiu misiu. */
function mytn_spol_po_misii( $uid, $now, $robil = 0 ) {
	$d = mytn_spol( $uid, $now );
	if ( ! $d || $d['vodic'] !== $uid || ! mytn_spol_volna( $d ) ) {
		return;
	}
	mytn_spol_misia( $uid, $now );
	if ( ! $robil && $d['od'] < $now - 180000 && isset( mytn_praca_roly()[ $d['rola'] ] ) && ! mytn_spol_vo_vlaku( $d, $now ) ) {
		mytn_spol_koniec( $uid, $now, 'nič' );
		mytn_spol_sprava( $d['s'], $uid, 'spolkoniec', 'nič', -1, $now );
	}
}

/** Akcie spolpozvi, spolpozvanka (podrobnosti pozvánky z upozornenia), spolano, spolnie, spolodchod a spolkoniec. */
function mytn_spol_rest( $uid, $in, $now ) {
	global $wpdb;
	$zle = function ( $t, $s = 409 ) {
		return new WP_Error( 'spol', $t, array( 'status' => $s ) );
	};
	$a = $in['akcia'];
	if ( 'spolkoniec' === $a ) {
		mytn_spol_koniec( $uid, $now );
		return array( 'ok' => true, 'spol' => null );
	}
	if ( 'spolpozvi' === $a ) { // text = práca pomocníka, ciel 1 = pomáhať chce ten, kto pozýva
		$komu = (int) ( $in['komu'] ?? 0 );
		$mis  = is_string( $in['misia'] ?? null ) ? $in['misia'] : ''; // misia, ktorú má vodič vybranú
		$H    = $mis ? mytn_misie_moje()['hlavne'][ $mis ] ?? null : null;
		$stara = in_array( $in['rola'] ?? '', array( 'vypravca', 'posunovac' ), true ) ? $in['rola'] : ''; // staršia hra ešte posiela prácu, ostatné určí misia
		$rola = $stara ? $stara : ( $H ? mytn_spol_rola_misie( $mis, (string) ( $H['druh'] ?? '' ) ) : 'pomocnik' );
		if ( ! $rola || $komu === $uid || ! get_userdata( $komu ) ) {
			return $zle( 'Tohto hráča nemožno pozvať.' );
		}
		$mimo = ! isset( mytn_v_hre( $now )[ $komu ] ); // mimo hry dostane pozvánku ako upozornenie
		$pre  = mytn_pozvat_preco( $uid, $komu, ! $mimo, $now );
		if ( $pre ) {
			return $zle( mytn_meno( $komu ) . ': ' . $pre );
		}
		if ( $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$wpdb->prefix}mytn_spravy WHERE od = %d AND komu = %d AND typ = 'spolpozvi' AND cas > %d", $uid, $komu, $now - 30000 ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Pozvánka už odišla, počkaj na odpoveď.' );
		}
		if ( $mimo ) {
			$ch = mytn_push_pozvi( $uid, $komu );
			if ( $ch ) {
				return $zle( $ch );
			}
		}
		mytn_spol_sprava( $uid, $komu, 'spolpozvi', $rola . ( $H ? '|' . $mis . '|' . mb_substr( str_replace( '|', ' ', (string) $H['nazov'] ), 0, 80 ) . '|' . (int) mytn_spol_cela( $rola, $mis ) : '' ), empty( $in['pomaham'] ) ? 0 : 1, $now );
		if ( $mimo ) {
			mytn_push_pozvanka( $uid, $komu, (int) $wpdb->insert_id, $rola . ( $H ? '||' . $H['nazov'] : '' ), ! empty( $in['pomaham'] ) );
		}
		return array( 'ok' => true );
	}
	if ( 'spolano' === $a || 'spolnie' === $a || 'spolpozvanka' === $a ) {
		$p = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytn_spravy WHERE id = %d AND komu = %d AND typ IN ( 'spolpozvi', %s, %s ) AND cas > %d", (int) ( $in['pozvanka'] ?? 0 ), $uid, 'spolpozvanka' === $a ? 'vezpozvi' : 'spolpozvi', 'spolpozvanka' === $a ? 'herpozvi' : 'spolpozvi', $now - 900000 ) ); // phpcs:ignore WordPress.DB
		if ( $p && 'spolpozvanka' === $a ) {
			return array( 'ok' => true, 'cela' => 'spolpozvi' === $p->typ ? (int) ( explode( '|', $p->text )[3] ?? 0 ) : 0, 'meno' => mytn_meno( (int) $p->od ), 'rola' => array( 'vezpozvi' => 'cestujuci', 'herpozvi' => 'herna' )[ $p->typ ] ?? explode( '|', $p->text )[0], 'misia' => 'spolpozvi' === $p->typ ? explode( '|', $p->text )[2] ?? '' : '', 'pomaham' => (int) $p->ciel );
		}
		if ( ! $p || 1 !== (int) $wpdb->delete( $wpdb->prefix . 'mytn_spravy', array( 'id' => (int) $p->id ), array( '%d' ) ) ) { // phpcs:ignore WordPress.DB
			return $zle( 'Pozvánka už neplatí.' );
		}
		$od = (int) $p->od;
		if ( 'spolnie' === $a ) {
			mytn_spol_sprava( $uid, $od, 'spolnie', '', -1, $now );
			return array( 'ok' => true );
		}
		if ( mytn_spol( $od, $now ) || mytn_spol( $uid, $now ) ) {
			return $zle( 'Jeden z vás už jazdí s niekým iným.' );
		}
		$d = array( 'vodic' => (int) $p->ciel ? $uid : $od, 'rola' => explode( '|', $p->text )[0], 'od' => $now, 'cis' => (int) $p->id, 'poz' => (int) $uid, 'st' => array(), 'voz' => 0 ); // poz = koho pozvali
		mytn_spol_uloz( $od, array( 's' => $uid ) + $d );
		mytn_spol_uloz( $uid, array( 's' => $od ) + $d );
		mytn_spol_sprava( $uid, $od, 'spolano', '', -1, $now );
		return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) ) + ( mytn_spol_znova( $uid, $now ) ? array( 'hlavne' => mytn_misie_cfg()['hlavne'], 'misieStanic' => mytn_misie_stanic_cfg( $uid ) ) : array() ); // pozvanému vodičovi sa otvoria aj misie, ktoré dnes už mal
	}
	// výpravca dáva vodičovi odchod zo stanice, v ktorej jeho vlak naozaj stojí
	$d = mytn_spol( $uid, $now );
	if ( ! $d || $d['vodic'] === $uid || ! in_array( $d['rola'], array( 'vypravca', 'sprievodca' ), true ) ) {
		return $zle( 'Odchod dáva len výpravca alebo sprievodca vo dvojici.' );
	}
	$h = $wpdb->get_row( $wpdb->prepare( "SELECT data FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d AND cas > %d", $d['s'], $now - 40000 ) ); // phpcs:ignore WordPress.DB
	$h = $h ? json_decode( $h->data, true ) : null;
	$s = (int) ( $in['st'] ?? -1 );
	$v = mytn_spol_meta( $d['s'] );
	if ( ! $h || $s < 0 || (int) $h['stoji'] !== $s || abs( $h['v'] ) > 0.1 ) {
		return $zle( 'Vlak v tejto stanici nestojí.' );
	}
	if ( $v['st'] && end( $v['st'] ) === $s ) {
		return $zle( 'Odchod z tejto stanice už má.' );
	}
	$v['st'] = array_slice( array_merge( $v['st'], array( $s ) ), -60 );
	mytn_spol_uloz( $d['s'], $v );
	mytn_spol_sprava( $uid, $d['s'], 'spolodchod', '', $s, $now );
	return array( 'ok' => true, 'spol' => mytn_spol_stav( $uid, $now ) );
}

/** Nová misia vodiča: odchody sa počítajú od začiatku, pripravené vozne ostávajú. */
function mytn_spol_misia( $uid, $now, $id = '' ) {
	$d = mytn_spol( $uid, $now );
	if ( $d && $d['vodic'] !== $uid && isset( mytn_praca_roly()[ $d['rola'] ] ) && '' === ( function_exists( 'mytn_kv_rola' ) ? mytn_kv_rola( $id ) : '' ) ) { // pomocník si vzal vlastnú jazdu, vodič naňho nemá čakať
		mytn_spol_koniec( $uid, $now, 'sám' );
		return;
	}
	if ( $d && $d['vodic'] === $uid && ( $d['st'] || mytn_spol_volna( $d ) ) ) {
		$d       = mytn_drez_nova( mytn_dvaja_nova( $d ), $id );
		unset( $d['karv'], $d['kar'], $d['karc'], $d['kark'], $d['karn'], $d['karp'], $d['karx'], $d['karh'], $d['let'], $d['lid'], $d['pom'], $d['pomn'], $d['pomv'], $d['poml'] );
		if ( 'taxikar' === $d['rola'] && defined( 'MYTN_LEJ_DVAJA' ) && MYTN_LEJ_DVAJA === $id ) {
			$d['lid'] = $now; // odkedy vlak čaká na taxík
		}
		$d['st']  = array();
		$d['lsd'] = random_int( 1, 999999999 ); // podľa neho sú rozdelené chybné lístky (includes/listky.php)
		mytn_spol_uloz( $uid, $d );
	}
}

/** Vodič si vzal vozne, ktoré mu pripravil posunovač. */
function mytn_spol_vozne( $uid, $majitel, $n, $kedy, $now ) {
	$d = mytn_spol( $uid, $now );
	if ( $d && $d['vodic'] === $uid && 'posunovac' === $d['rola'] && $majitel === $d['s'] && $kedy >= $d['od'] ) {
		$d['voz'] += $n;
		mytn_spol_uloz( $uid, $d );
		mytn_spol_sprava( $uid, $d['s'], 'spolvozne', (string) $n, -1, $now );
	}
}

/** Podiel hotovej práce pomocníka 0 až 1; $zast = z koľkých staníc vlak odchádzal. */
function mytn_spol_podiel( $d, $zast ) {
	$nav = function_exists( 'mytn_pomoc_podiel' ) ? mytn_pomoc_podiel( $d ) : 0; // výhybky, prehliadky vlaku a lístky navyše
	if ( 'pomocnik' === $d['rola'] ) {
		return $nav;
	}
	if ( 'sprievodca' === $d['rola'] ) {
		return min( 1, mytn_dvaja_podiel( $d ) + $nav );
	}
	if ( 'policajt' === $d['rola'] ) { // zabezpečené priecestia
		return mytn_karci_podiel( $d );
	}
	if ( isset( mytn_praca_roly()[ $d['rola'] ] ) ) {
		return min( 1, mytn_karci_podiel( $d ) + $nav );
	}
	if ( 'pumpar' === $d['rola'] ) {
		return mytn_drez_podiel( $d );
	}
	if ( 'taxikar' === $d['rola'] ) {
		return (int) ( $d['let'] ?? 0 ) / 100;
	}
	return 'vypravca' === $d['rola'] ? min( 1, count( $d['st'] ) / max( 1, min( 60, $zast ) ) ) : min( 1, $d['voz'] / MYTN_SPOL_VOZ );
}

/** Dostane druhý hráč celú odmenu za misiu? Inak najviac polovicu. Podľa toho sa vypláca aj píše pozvánka. */
function mytn_spol_cela( $rola, $vl = '' ) {
	return in_array( $rola, array( 'pumpar', 'vozmajster', 'strelec', 'usporiadatel', 'tunelar', 'taxikar', 'policajt', 'vapenkar', 'agent', 'stopar', 'dozorca', 'banik', 'druhyvlak', 'postrk' ), true )
		|| ( 'domino' === $rola && in_array( $vl, array_merge( defined( 'MYTN_LAZNICKY' ) ? MYTN_LAZNICKY : array(), defined( 'MYTN_ZACHRANA' ) ? MYTN_ZACHRANA : array() ), true ) );
}

/** Po splnenej misii: príplatok vodičovi a odmena pomocníkovi. Vráti údaje na kartu alebo null. */
function mytn_spol_odmena( $uid, $eur, $xp, $zast, $now, $vl = '' ) {
	$d = mytn_spol( $uid, $now );
	if ( ! $d || $d['vodic'] !== $uid || in_array( $d['rola'], array( 'druhyvlak', 'postrk' ), true ) ) { // kde vedú vlak obaja, má každý vlastnú odmenu
		return null;
	}
	$p = mytn_spol_podiel( $d, $zast );
	$o = array( 'meno' => mytn_meno( $d['s'] ), 'rola' => $d['rola'], 'podiel' => (int) round( $p * 100 ), 'eur' => (int) round( $eur * 0.2 * $p ), 'xp' => (int) round( $xp * 0.2 * $p ), 'jeho' => (int) round( $eur * 0.5 * $p ) );
	$pol = 0.5;
	if ( 'pumpar' === $d['rola'] ) { // misie s drezinou: celú odmenu dostane každý, vodič nemá príplatok
		$o   = array( 'eur' => 0, 'xp' => 0, 'jeho' => mytn_drez_jeho( $d ) ) + $o;
		$pol = $o['jeho'] ? 1 : 0;
	}
	if ( ! in_array( $d['rola'], array( 'pumpar', 'banik' ), true ) && mytn_spol_cela( $d['rola'], $vl ) ) { // záchranná elektráreň, lazníčky, opravárske, vojenské a futbalové misie a misie z Handlovej pre dvoch: vodič má celú odmenu za misiu a pomocník rovnakú
		$pol = 1;
		$o   = array( 'eur' => 0, 'xp' => 0, 'jeho' => (int) round( $eur * $p ) ) + $o;
	}
	$lis = defined( 'MYTN_LISTKY_ROLE' ) && in_array( $d['rola'], MYTN_LISTKY_ROLE, true ) ? mytn_listky_suma( $d ) : array( 'n' => 0, 'eur' => 0, 'vodic' => 0 );
	if ( $lis['n'] || $lis['eur'] ) { // odhalené neplatné lístky, neprávom obvinený cestujúci odmenu zníži
		$lis['eur']   = max( -$o['jeho'], $lis['eur'] );
		$lis['vodic'] = mytn_cheat( $uid ) ? 0 : $lis['vodic'];
		$o['lis']     = $lis;
	}
	$d        = mytn_drez_nova( mytn_dvaja_nova( $d ) );
	unset( $d['karv'], $d['kar'], $d['karc'], $d['kark'], $d['karn'], $d['karp'], $d['karx'], $d['karh'], $d['drj'], $d['let'], $d['lid'], $d['pom'], $d['pomn'], $d['pomv'], $d['poml'] );
	$d['st']  = array();
	$d['voz'] = 0;
	mytn_spol_uloz( $uid, $d );
	if ( ( $p > 0 || $lis['n'] ) && ! mytn_cheat( $d['s'] ) ) {
		$jxp = (int) round( $xp * $pol * $p );
		mytn_pripis( $uid, $o['xp'], $o['eur'] + $lis['vodic'], 0, false, 'spolu', false );
		mytn_pripis( $d['s'], $jxp, $o['jeho'] + $lis['eur'], 0, false, 'spolu', false );
		mytn_spol_sprava( $uid, $d['s'], 'spolodmena', ( $o['jeho'] + $lis['eur'] ) . ' € a ' . $jxp . ' XP' . ( $lis['n'] ? ', z toho ' . $lis['eur'] . ' € za neplatné lístky' : '' ), -1, $now );
	}
	return $o;
}
