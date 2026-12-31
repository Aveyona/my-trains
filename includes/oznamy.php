<?php
/**
 * My Trains: oznamy hráčom, správy od správcu jednému hráčovi a kto má práve otvorenú hru. Stránky pre správcu má includes/admin-oznamy.php a includes/admin-teraz.php.
 * Otvorená hra sa raz za minútu ohlási na my-trains/v1/oznamy (skript mytn_oznamy_skript) a dostane platné oznamy. Komu 0 = všetkým, aj neprihláseným.
 * Kto = 'u' a číslo účtu, 'd' a denný odtlačok neprihláseného (mytn_nav_odtlacok), alebo 'h' a náhodné číslo prehliadača. To si prehliadač uloží (localStorage mytn_ozn),
 * až keď neprihlásený niektorý oznam zavrie, aby sa mu už neukázal. IP adresa sa neukladá.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_OZN_TU = 150000; // ms od posledného ohlásenia, kým sa hráč počíta za prítomného

function mytn_oznamy_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$p = $wpdb->prefix;
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE {$p}mytn_oznamy (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  komu bigint(20) unsigned NOT NULL DEFAULT 0,
  druh varchar(8) NOT NULL,
  text varchar(400) NOT NULL,
  od bigint(20) NOT NULL,
  kon bigint(20) NOT NULL,
  kto bigint(20) unsigned NOT NULL,
  raz varchar(40) NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY raz (raz),
  KEY platne (kon,komu)
) $c;" );
	dbDelta( "CREATE TABLE {$p}mytn_oznamy_kto (
  oznam bigint(20) unsigned NOT NULL,
  kto varchar(36) NOT NULL,
  zav tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY  (oznam,kto)
) $c;" );
	dbDelta( "CREATE TABLE {$p}mytn_tu (
  kto varchar(36) NOT NULL,
  user_id bigint(20) unsigned NOT NULL DEFAULT 0,
  kde varchar(8) NOT NULL,
  od bigint(20) NOT NULL,
  cas bigint(20) NOT NULL,
  PRIMARY KEY  (kto),
  KEY cas (cas)
) $c;" );
}

/** Pridá oznam. $raz = kľúč z formulára, ten istý oznam sa druhýkrát neuloží. Vráti true alebo chybu. */
function mytn_oznam_pridaj( $kto, $komu, $druh, $text, $od, $do, $raz ) {
	global $wpdb;
	$zle  = fn( $t ) => new WP_Error( 'oznam', $t );
	$text = mb_substr( trim( sanitize_textarea_field( $text ) ), 0, 400 );
	if ( '' === $text ) {
		return $zle( 'Napíš text oznamu.' );
	}
	if ( $komu && ! get_userdata( $komu ) ) {
		return $zle( 'Takého hráča hra nepozná.' );
	}
	if ( $do <= $od || $do <= mytn_ch_teraz() ) {
		return $zle( 'Oznam by sa skončil skôr, ako by ho niekto videl. Zmeň začiatok alebo trvanie.' );
	}
	$n = $wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO {$wpdb->prefix}mytn_oznamy (komu, druh, text, od, kon, kto, raz) VALUES (%d, %s, %s, %d, %d, %d, %s)", $komu, $komu ? 'sprava' : ( 'pozor' === $druh ? 'pozor' : 'oznam' ), $text, $od, $do, $kto, mb_substr( $raz, 0, 40 ) ) ); // phpcs:ignore WordPress.DB
	return false === $n ? $zle( 'Oznam sa nepodarilo uložiť, skús to znova.' ) : true;
}

/** Oznamy, ktoré má hráč práve vidieť: všeobecné a jeho vlastné, bez tých, ktoré zavrel. */
function mytn_oznamy_pre( $kto, $uid, $now ) {
	global $wpdb;
	$p = $wpdb->prefix;
	return array_map( fn( $r ) => array( 'id' => (int) $r->id, 'druh' => $r->druh, 'text' => $r->text ), (array) $wpdb->get_results( $wpdb->prepare( "SELECT o.id, o.druh, o.text FROM {$p}mytn_oznamy o LEFT JOIN {$p}mytn_oznamy_kto k ON k.oznam = o.id AND k.kto = %s WHERE o.kon > %d AND o.od <= %d AND (o.komu = 0 OR (o.komu = %d AND %d > 0)) AND COALESCE(k.zav, 0) = 0 ORDER BY o.id LIMIT 5", $kto, $now, $now, $uid, $uid ) ) ); // phpcs:ignore WordPress.DB
}

function mytn_oznamy_rest( WP_REST_Request $q ) {
	global $wpdb;
	$p   = $wpdb->prefix;
	$in  = json_decode( $q->get_body(), true );
	$in  = is_array( $in ) ? $in : array();
	$uid = get_current_user_id();
	$h   = is_string( $in['h'] ?? null ) && preg_match( '/^[a-f0-9]{32}$/', $in['h'] ) ? $in['h'] : '';
	$now  = mytn_ch_teraz();
	$otl  = $uid || ! function_exists( 'mytn_nav_odtlacok' ) ? '' : mytn_nav_odtlacok( mytn_ms_datum( $now ) );
	if ( ! $uid && ! $h && ! $otl ) {
		return new WP_Error( 'oznamy', 'Zlá požiadavka.', array( 'status' => 400 ) );
	}
	$kto  = $uid ? 'u' . $uid : ( $h ? 'h' . $h : $otl ); // komu patria oznamy
	$tu   = $otl ? $otl : $kto;                           // kto má otvorenú hru
	$pusti = $uid || (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$p}mytn_tu WHERE user_id = 0 AND cas > %d", $now - MYTN_OZN_TU ) ) < 500; // phpcs:ignore WordPress.DB -- neprihlásených sa dá vymyslieť ľubovoľne veľa
	if ( $pusti && function_exists( 'mytn_navst' ) && function_exists( 'mytn_robot' ) ) {
		mytn_navst( $uid, $in, $now );
	}
	if ( $pusti && ! empty( $in['koniec'] ) ) {
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$p}mytn_tu WHERE kto = %s", $tu ) ); // phpcs:ignore WordPress.DB
		return array( 'ok' => true );
	}
	if ( $pusti ) {
		$kde = 'jazda' === ( $in['kde'] ?? '' ) ? 'jazda' : 'menu';
		$wpdb->query( $wpdb->prepare( "INSERT INTO {$p}mytn_tu (kto, user_id, kde, od, cas) VALUES (%s, %d, %s, %d, %d) ON DUPLICATE KEY UPDATE od = IF(cas < %d, VALUES(od), od), kde = VALUES(kde), cas = VALUES(cas)", $tu, $uid, $kde, $now, $now, $now - MYTN_OZN_TU ) ); // phpcs:ignore WordPress.DB
		foreach ( array( 'videl' => 0, 'zavrel' => 1 ) as $k => $zav ) {
			foreach ( array_slice( is_array( $in[ $k ] ?? null ) ? $in[ $k ] : array(), 0, 10 ) as $id ) { // len oznam, ktorý mu patrí
				if ( is_int( $id ) ) {
					$wpdb->query( $wpdb->prepare( "INSERT INTO {$p}mytn_oznamy_kto (oznam, kto, zav) SELECT id, %s, %d FROM {$p}mytn_oznamy WHERE id = %d AND kon > %d AND (komu = 0 OR (komu = %d AND %d > 0)) ON DUPLICATE KEY UPDATE zav = GREATEST(zav, VALUES(zav))", $kto, $zav, $id, $now, $uid, $uid ) ); // phpcs:ignore WordPress.DB
					if ( $zav && $h && $otl ) { // kým oznam nezavrel, bol zapísaný pod odtlačkom
						$wpdb->query( $wpdb->prepare( "DELETE FROM {$p}mytn_oznamy_kto WHERE oznam = %d AND kto = %s", $id, $otl ) ); // phpcs:ignore WordPress.DB
					}
				}
			}
		}
	}
	if ( 0 === wp_rand( 0, 299 ) ) { // občasné upratanie
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$p}mytn_tu WHERE cas < %d", $now - 3600000 ) ); // phpcs:ignore WordPress.DB
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$p}mytn_oznamy WHERE kon < %d", $now - 180 * MYTN_DEN_MS ) ); // phpcs:ignore WordPress.DB
		$wpdb->query( "DELETE FROM {$p}mytn_oznamy_kto WHERE oznam NOT IN (SELECT id FROM {$p}mytn_oznamy)" ); // phpcs:ignore WordPress.DB
	}
	$r = new WP_REST_Response( array( 'oznamy' => mytn_oznamy_pre( $kto, $uid, $now ) ) );
	$r->header( 'Cache-Control', 'no-store' );
	return $r;
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/oznamy', array( 'methods' => 'POST', 'permission_callback' => '__return_true', 'callback' => 'mytn_oznamy_rest' ) );
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$p = $wpdb->prefix;
	$wpdb->query( $wpdb->prepare( "DELETE FROM {$p}mytn_oznamy WHERE komu = %d AND komu > 0", $uid ) ); // phpcs:ignore WordPress.DB
	$wpdb->query( $wpdb->prepare( "DELETE FROM {$p}mytn_oznamy_kto WHERE kto = %s", 'u' . (int) $uid ) ); // phpcs:ignore WordPress.DB
	$wpdb->query( $wpdb->prepare( "DELETE FROM {$p}mytn_tu WHERE kto = %s", 'u' . (int) $uid ) ); // phpcs:ignore WordPress.DB
} );

/** Kto má práve otvorenú hru: riadky user_id, kde, od, cas. */
function mytn_tu( $now ) {
	global $wpdb;
	return (array) $wpdb->get_results( $wpdb->prepare( "SELECT user_id, kde, od, cas FROM {$wpdb->prefix}mytn_tu WHERE cas > %d ORDER BY od", $now - MYTN_OZN_TU ) ); // phpcs:ignore WordPress.DB
}

/** Skript v hre: ohlásenie raz za minútu a pruh s oznamom. V jazde pruh po 30 sekundách zmizne a v menu sa ukáže znova, kým ho hráč nezavrie. */
function mytn_oznamy_skript() {
	?>
<style>.mt-ozn{position:absolute;z-index:60;left:50%;top:max(14px,env(safe-area-inset-top));transform:translateX(-50%);display:flex;align-items:flex-start;gap:14px;box-sizing:border-box;width:min(620px,calc(100vw - 24px));padding:14px 14px 14px 18px;border-radius:10px;border-left:6px solid #ffd06a;background:#171b24;color:#f4f1e8;box-shadow:0 10px 34px rgba(0,0,0,.55);font:400 16px/1.45 system-ui,sans-serif;text-align:left}#mytn-app:not(.mt-inmenu) .mt-ozn{top:max(84px,calc(env(safe-area-inset-top) + 70px))}.mt-ozn[hidden]{display:none}.mt-ozn.pozor{border-left-color:#ff7a5c}.mt-ozn.sprava{border-left-color:#7bb8ff}.mt-ozn div{flex:1;min-width:0;max-height:38vh;overflow:auto}.mt-ozn b{display:block;font-size:14px;color:#ffd06a}.mt-ozn.pozor b{color:#ff9d85}.mt-ozn.sprava b{color:#9ccbff}.mt-ozn p{margin:2px 0 0;white-space:pre-line;overflow-wrap:anywhere}#mytn-app .mt-ozn button{flex:0 0 auto;min-height:44px;padding:0 16px;border:0;border-radius:6px;background:#f4f1e8;color:#171b24;font:600 15px system-ui,sans-serif;cursor:pointer}</style>
<script>(function (url) {
	var h = '', videl = [], zavrel = [], L = [], E = null, id = 0, skryte = {}, cas = 0, bezi = 0, MENO = { oznam: 'Oznam', pozor: 'Dôležité', sprava: 'Správa od správcu hry', akcia: 'Odmena navyše' }, bol = '';
	try { localStorage.removeItem('mytn_host'); h = localStorage.getItem('mytn_ozn') || ''; if (!/^[a-f0-9]{32}$/.test(h)) h = ''; } catch (e) {}
	function cislo() { /* len keď neprihlásený oznam zavrie */ if (h || hrac()) return; h = Array.from(crypto.getRandomValues(new Uint8Array(16)), function (x) { return (x + 256).toString(16).slice(1); }).join(''); try { localStorage.setItem('mytn_ozn', h); } catch (e) {} }
	function app() { return document.getElementById('mytn-app'); }
	function hrac() { var C = window.MYTN_CONFIG; return C && C.hrac; }
	function nac() { var n = document.getElementById('mytn-nac'); return n && !n.hidden; }
	function jazda() { var a = app(); return !!(a && a.dataset.view && !a.classList.contains('mt-inmenu') && !nac()); }
	function posli(o, hned) {
		var H = { 'Content-Type': 'application/json' }, u = hrac(); if (u && u.nonce) H['X-WP-Nonce'] = u.nonce;
		return fetch(url, { method: 'POST', headers: H, body: JSON.stringify(Object.assign({ h: h, kde: jazda() ? 'jazda' : 'menu' }, o)), credentials: 'same-origin', keepalive: !!hned });
	}
	function ohlas() {
		if (bezi) return; bezi = 1; var v = videl, z = zavrel; videl = []; zavrel = [];
		posli({ videl: v, zavrel: z }).then(function (r) { if (!r.ok) throw r; return r.json(); }).then(function (d) { bezi = 0; L = (d.oznamy || []).filter(function (o) { return zavrel.indexOf(o.id) < 0; }); ukaz(); }).catch(function () { bezi = 0; videl = v.concat(videl); zavrel = z.concat(zavrel); });
	}
	function ukaz() {
		var j = jazda(), stav = j ? 'j' : 'm'; if (stav !== bol) { bol = stav; id = 0; clearTimeout(cas); if (!j) skryte = {}; }
		var o = nac() ? null : L.filter(function (q) { return !skryte[q.id]; })[0], a = app(); if (!a) return; if (!o) { if (E) E.hidden = true; id = 0; return; }
		if (id === o.id) return; id = o.id; if (!E) {
			E = document.createElement('div'); E.setAttribute('role', 'status'); E.innerHTML = '<div><b></b><p></p></div><button type="button">Rozumiem</button>'; a.appendChild(E);
			E.lastChild.addEventListener('click', function () { cislo(); zavrel.push(id); L = L.filter(function (q) { return q.id !== id; }); id = 0; ukaz(); ohlas(); }); ['pointerdown', 'mousedown', 'wheel', 'touchstart'].forEach(function (k) { E.addEventListener(k, function (e) { e.stopPropagation(); }, { passive: true }); });
		}
		E.className = 'mt-ozn ' + o.druh; E.hidden = false; E.querySelector('b').textContent = MENO[o.druh] || 'Oznam'; E.querySelector('p').textContent = o.text; if (videl.indexOf(o.id) < 0) videl.push(o.id);
		clearTimeout(cas); if (j) cas = setTimeout(function () { skryte[o.id] = 1; ukaz(); }, 30000);
	}
	function skus() { if (!document.hidden) ohlas(); }
	addEventListener('load', function () { setTimeout(skus, 1500); }); setInterval(skus, 60000); setInterval(ukaz, 1000);
	addEventListener('pagehide', function () { posli({ koniec: 1 }, 1).catch(function () {}); });
})(<?php echo wp_json_encode( wp_make_link_relative( rest_url( 'my-trains/v1/oznamy' ) ), JSON_HEX_TAG | JSON_HEX_AMP ); ?>);</script>
	<?php
}
