<?php
/**
 * My Trains: hlásenia chýb a plynulosti z prehliadačov hráčov. Stránku pre správcu má includes/admin-chyby.php.
 * mytn_chyby = jedna chyba (rovnaký text a miesto sa len pripočíta), mytn_chyby_kto = komu a na akom zariadení sa stala, mytn_vykon = FPS počas jazdy podľa zariadenia a verzie hry.
 * Hlásiť môže aj neprihlásený hráč (user_id 0), lebo hra často spadne ešte pred prihlásením. Adresa IP sa neukladá, slúži len ako odtlačok v strope počtu hlásení.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_CH_DRUH = array( 'chyba' => 'Chyba v hre', 'karta' => 'Grafická karta prestala odpovedať', 'start' => 'Hra sa nenačítala do 3 minút' );
const MYTN_CH_NAJ  = 400; // rôznych chýb v databáze
const MYTN_CH_HOD  = 40; // hlásení za hodinu z jednej adresy

function mytn_chyby_install() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	$p = $wpdb->prefix;
	$c = $wpdb->get_charset_collate();
	dbDelta( "CREATE TABLE {$p}mytn_chyby (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  kluc char(32) NOT NULL,
  druh varchar(8) NOT NULL,
  text varchar(300) NOT NULL,
  kde text NOT NULL,
  od varchar(20) NOT NULL,
  ver varchar(20) NOT NULL,
  prvy bigint(20) NOT NULL,
  posl bigint(20) NOT NULL,
  n int(10) unsigned NOT NULL DEFAULT 0,
  vyb varchar(20) NOT NULL DEFAULT '',
  PRIMARY KEY  (id),
  UNIQUE KEY kluc (kluc),
  KEY posl (posl)
) $c;" );
	dbDelta( "CREATE TABLE {$p}mytn_chyby_kto (
  chyba bigint(20) unsigned NOT NULL,
  user_id bigint(20) unsigned NOT NULL DEFAULT 0,
  zh char(32) NOT NULL,
  zar varchar(80) NOT NULL,
  karta varchar(120) NOT NULL,
  ver varchar(20) NOT NULL,
  posl bigint(20) NOT NULL,
  n int(10) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY  (chyba,user_id,zh)
) $c;" );
	dbDelta( "CREATE TABLE {$p}mytn_vykon (
  user_id bigint(20) unsigned NOT NULL DEFAULT 0,
  zh char(32) NOT NULL,
  ver varchar(20) NOT NULL,
  zar varchar(80) NOT NULL,
  karta varchar(120) NOT NULL,
  kval varchar(8) NOT NULL DEFAULT '',
  sn bigint(20) unsigned NOT NULL DEFAULT 0,
  ms bigint(20) unsigned NOT NULL DEFAULT 0,
  naj int(10) unsigned NOT NULL DEFAULT 0,
  posl bigint(20) NOT NULL,
  PRIMARY KEY  (user_id,zh,ver),
  KEY posl (posl)
) $c;" );
}

function mytn_ch_teraz() {
	return (int) round( microtime( true ) * 1000 );
}

function mytn_ch_text( $t, $n ) {
	$t = is_scalar( $t ) ? wp_check_invalid_utf8( (string) $t, true ) : '';
	return mb_substr( trim( (string) preg_replace( '/[\x00-\x09\x0B-\x1F\x7F]+/', ' ', $t ) ), 0, $n );
}

/** Zariadenie z hlavičky prehliadača: „Windows, Chrome 143“. */
function mytn_ch_zariadenie( $ua ) {
	$o = 'Iný systém';
	foreach ( array( 'iPhone' => 'iPhone', 'iPad' => 'iPad', 'Android' => 'Android', 'Windows' => 'Windows', 'CrOS' => 'Chromebook', 'Mac OS' => 'Mac', 'Linux' => 'Linux' ) as $k => $n ) {
		if ( false !== strpos( $ua, $k ) ) {
			$o = $n;
			break;
		}
	}
	foreach ( array( 'OPR' => 'Opera', 'SamsungBrowser' => 'Samsung Internet', 'Edg\w*' => 'Edge', 'Firefox|FxiOS' => 'Firefox', 'Chrome|CriOS' => 'Chrome', 'Version' => 'Safari' ) as $k => $n ) {
		if ( preg_match( '~(?:' . $k . ')/(\d+)~', $ua, $m ) ) {
			return $o . ', ' . $n . ' ' . $m[1];
		}
	}
	return $o . ', iný prehliadač';
}

/** Rovnaká chyba má v každej verzii a na každom zariadení rovnaký kľúč: čísla a adresy z textu sa vynechajú. Zostavený súbor má v každej verzii iné riadky, preto sa miesto do kľúča neráta. */
function mytn_ch_kluc( $druh, $text ) {
	return md5( $druh . '|' . preg_replace( array( '~https?://\S+~', '/\d+/' ), array( 'U', '0' ), 'chyba' === $druh ? $text : '' ) );
}

/** Zapíše jednu chybu. Vybavená sa otvorí znova, len keď sa zopakuje v novšej verzii, ako v tej, v ktorej ju správca vybavil. */
function mytn_ch_zapis( $uid, $q, $ver, $zar, $karta ) {
	global $wpdb;
	$druh = is_string( $q['d'] ?? null ) && isset( MYTN_CH_DRUH[ $q['d'] ] ) ? $q['d'] : 'chyba';
	$text = 'chyba' === $druh ? mytn_ch_text( $q['t'] ?? '', 300 ) : MYTN_CH_DRUH[ $druh ];
	$n    = max( 1, min( 100000, (int) ( $q['n'] ?? 1 ) ) );
	if ( '' === $text ) {
		return false;
	}
	$t   = $wpdb->prefix . 'mytn_chyby';
	$k   = mytn_ch_kluc( $druh, $text );
	$now = mytn_ch_teraz();
	$r   = $wpdb->get_row( $wpdb->prepare( "SELECT id, vyb FROM $t WHERE kluc = %s", $k ) ); // phpcs:ignore WordPress.DB
	if ( ! $r ) {
		if ( (int) $wpdb->get_var( "SELECT COUNT(*) FROM $t" ) >= MYTN_CH_NAJ ) { // phpcs:ignore WordPress.DB
			return false;
		}
		$wpdb->query( $wpdb->prepare( "INSERT IGNORE INTO $t (kluc, druh, text, kde, od, ver, prvy, posl) VALUES (%s, %s, %s, %s, %s, %s, %d, %d)", $k, $druh, $text, mytn_ch_text( $q['k'] ?? '', 1500 ), $ver, $ver, $now, $now ) ); // phpcs:ignore WordPress.DB
		$r = $wpdb->get_row( $wpdb->prepare( "SELECT id, vyb FROM $t WHERE kluc = %s", $k ) ); // phpcs:ignore WordPress.DB
		if ( ! $r ) {
			return false;
		}
	}
	$znova = '' !== $r->vyb && version_compare( $ver, $r->vyb, '>' );
	$wpdb->query( $wpdb->prepare( "UPDATE $t SET n = n + %d, posl = %d, ver = %s, vyb = %s WHERE id = %d", $n, $now, $ver, $znova ? '' : $r->vyb, $r->id ) ); // phpcs:ignore WordPress.DB
	$K  = $t . '_kto';
	$zh = md5( $zar . '|' . $karta );
	$wpdb->query( $wpdb->prepare( "INSERT INTO $K (chyba, user_id, zh, zar, karta, ver, posl, n) VALUES (%d, %d, %s, %s, %s, %s, %d, %d) ON DUPLICATE KEY UPDATE n = n + VALUES(n), posl = VALUES(posl), ver = VALUES(ver)", $r->id, $uid, $zh, $zar, $karta, $ver, $now, $n ) ); // phpcs:ignore WordPress.DB
	return true;
}

/** Pripočíta snímky z jazdy: sn = počet snímok, ms = čas, naj = najdlhšie zaseknutie v ms. */
function mytn_ch_vykon( $uid, $q, $ver, $zar, $karta ) {
	global $wpdb;
	$ms = (int) ( $q['ms'] ?? 0 );
	$sn = (int) ( $q['sn'] ?? 0 );
	if ( $ms < 20000 || $ms > 86400000 || $sn < 1 || $sn / $ms > 0.5 ) { // najviac 500 FPS
		return false;
	}
	$kv = in_array( $q['q'] ?? '', array( 'low', 'mid', 'high', 'full', 'ultra' ), true ) ? $q['q'] : 'auto';
	return false !== $wpdb->query( $wpdb->prepare( "INSERT INTO {$wpdb->prefix}mytn_vykon (user_id, zh, ver, zar, karta, kval, sn, ms, naj, posl) VALUES (%d, %s, %s, %s, %s, %s, %d, %d, %d, %d) ON DUPLICATE KEY UPDATE sn = sn + VALUES(sn), ms = ms + VALUES(ms), naj = GREATEST(naj, VALUES(naj)), kval = VALUES(kval), posl = VALUES(posl)", $uid, md5( $zar . '|' . $karta ), $ver, $zar, $karta, $kv, $sn, $ms, min( 60000, max( 0, (int) ( $q['naj'] ?? 0 ) ) ), mytn_ch_teraz() ) ); // phpcs:ignore WordPress.DB
}

/** Raz za deň zmaže chyby a merania staršie ako 90 dní. */
function mytn_ch_uprac() {
	global $wpdb;
	if ( get_transient( 'mytn_ch_uprac' ) ) {
		return;
	}
	set_transient( 'mytn_ch_uprac', 1, DAY_IN_SECONDS );
	$p = $wpdb->prefix;
	$d = mytn_ch_teraz() - 90 * MYTN_DEN_MS;
	$wpdb->query( $wpdb->prepare( "DELETE FROM {$p}mytn_chyby WHERE posl < %d", $d ) ); // phpcs:ignore WordPress.DB
	$wpdb->query( "DELETE FROM {$p}mytn_chyby_kto WHERE chyba NOT IN (SELECT id FROM {$p}mytn_chyby)" ); // phpcs:ignore WordPress.DB
	$wpdb->query( $wpdb->prepare( "DELETE FROM {$p}mytn_vykon WHERE posl < %d", $d ) ); // phpcs:ignore WordPress.DB
}

function mytn_ch_rest( WP_REST_Request $q ) {
	$telo = $q->get_body();
	$in   = strlen( $telo ) <= 20000 ? json_decode( $telo, true ) : null;
	$ver  = is_array( $in ) && is_string( $in['ver'] ?? null ) && preg_match( '/^\d+\.\d+\.\d+$/', $in['ver'] ) ? $in['ver'] : '';
	if ( ! $ver || version_compare( $ver, MYTN_VERSION, '>' ) ) {
		return new WP_Error( 'chyby', 'Zlé hlásenie.', array( 'status' => 400 ) );
	}
	$ip = 'mytn_ch_' . substr( hash( 'sha256', ( $_SERVER['REMOTE_ADDR'] ?? '' ) . wp_salt( 'auth' ) ), 0, 24 ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- len odtlačok
	$n  = (int) get_transient( $ip );
	if ( $n >= MYTN_CH_HOD ) {
		return array( 'ok' => false );
	}
	set_transient( $ip, $n + 1, HOUR_IN_SECONDS );
	mytn_ch_uprac();
	$uid   = get_current_user_id();
	$zar   = mytn_ch_zariadenie( (string) ( $_SERVER['HTTP_USER_AGENT'] ?? '' ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- uloží sa len názov zo zoznamu a číslo
	$karta = mytn_ch_text( $in['karta'] ?? '', 120 );
	foreach ( array_slice( is_array( $in['ch'] ?? null ) ? $in['ch'] : array(), 0, 10 ) as $c ) {
		if ( is_array( $c ) ) {
			mytn_ch_zapis( $uid, $c, $ver, $zar, $karta );
		}
	}
	if ( is_array( $in['fps'] ?? null ) ) {
		mytn_ch_vykon( $uid, $in['fps'], $ver, $zar, $karta );
	}
	return array( 'ok' => true );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/chyby', array( 'methods' => 'POST', 'permission_callback' => '__return_true', 'callback' => 'mytn_ch_rest' ) );
} );

add_action( 'deleted_user', function ( $uid ) {
	global $wpdb;
	$wpdb->delete( $wpdb->prefix . 'mytn_chyby_kto', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
	$wpdb->delete( $wpdb->prefix . 'mytn_vykon', array( 'user_id' => $uid ), array( '%d' ) ); // phpcs:ignore WordPress.DB
} );

/** Skript do hlavičky hry, musí byť pred hrou, aby zachytil aj chyby pri spúšťaní. Odosiela najviac raz za 20 sekúnd a pri odchode zo stránky. */
function mytn_chyby_skript() {
	?>
<script>(function (url, ver) {
	if (navigator.webdriver) return;
	var CH = {}, novych = 0, cas = 0, start = performance.now(), f = { sn: 0, ms: 0, naj: 0 }, t0 = 0;
	var SUM = /^Script error|ResizeObserver loop|AbortError|NotAllowedError|NetworkError|Failed to fetch|Load failed|Importing a module script failed|network connection was lost|The operation was aborted|play\(\) request/i;
	function pridaj(d, t, k) {
		t = String(t || '').slice(0, 300); k = String(k || ''); if (!t && d === 'chyba') return; if (SUM.test(t) || /(chrome|moz|safari-web|webkit-masked-url)[\w-]*:\/\//.test(k)) return; // rozšírenia prehliadača a výpadky internetu nie sú chyby hry
		var c = CH[d + t]; if (!c) { if (++novych > 10) return; c = CH[d + t] = { d: d, t: t, k: k.split(location.origin).join('').slice(0, 1500), n: 0, o: 0 }; }
		c.n++; if (!c.o && !cas) cas = setTimeout(posli, 3000);
	}
	function posli() {
		cas = 0; var L = [], C = window.MYTN_CONFIG || {}; for (var i in CH) { var c = CH[i]; if (c.n > c.o) { L.push({ d: c.d, t: c.t, k: c.k, n: c.n - c.o }); c.o = c.n; } }
		var o = { ver: ver, karta: C.karta || '', ch: L }; if (f.ms >= 60000) { try { f.q = JSON.parse(localStorage.getItem(C.mobil ? 'mytn_mob_detaily' : 'mytn_detaily')); } catch (e) {} o.fps = { sn: f.sn, ms: Math.round(f.ms), naj: Math.round(f.naj), q: f.q }; f = { sn: 0, ms: 0, naj: 0 }; }
		if (!L.length && !o.fps) return; var h = { 'Content-Type': 'application/json' }; if (C.hrac && C.hrac.nonce) h['X-WP-Nonce'] = C.hrac.nonce;
		var daj = function (h) { return fetch(url, { method: 'POST', headers: h, body: JSON.stringify(o), credentials: 'same-origin', keepalive: true }); };
		daj(h).then(function (r) { if (r.status === 403 && h['X-WP-Nonce']) daj({ 'Content-Type': 'application/json' }).catch(function () {}); }).catch(function () {});
	}
	addEventListener('error', function (e) { if (e.message) pridaj('chyba', e.message, (e.error && e.error.stack) || (e.filename || '') + ':' + e.lineno + ':' + e.colno); });
	addEventListener('unhandledrejection', function (e) { var r = e.reason; if (r) pridaj('chyba', r.name && r.message ? r.name + ': ' + r.message : r.message || (typeof r === 'string' ? r : ''), r.stack); });
	document.addEventListener('webglcontextlost', function () { pridaj('karta'); }, true);
	var nac = function () { var n = document.getElementById('mytn-nac'); return n && !n.hidden; }, vidno = 0;
	var hod = setInterval(function () { if (!nac()) return clearInterval(hod); if (!document.hidden) vidno += 5; if (vidno >= 180) { clearInterval(hod); var p = document.querySelector('#mytn-nac p'); pridaj('start', '', 'Posledný krok: ' + (p ? p.textContent : '')); } }, 5000);
	// plynulosť: počítajú sa len snímky počas jazdy v okne, ktoré hráč práve používa
	(function krok(t) {
		requestAnimationFrame(krok); var d = t - t0, a = document.getElementById('mytn-app'); t0 = t; if (!(d > 0) || d > 5000 || !a || !a.dataset.view || a.classList.contains('mt-inmenu') || !document.hasFocus() || nac()) return;
		f.sn++; f.ms += d; if (d > f.naj) f.naj = d;
	})(0);
	setInterval(function () { if (f.ms >= 600000) posli(); }, 60000);
	addEventListener('pagehide', posli); document.addEventListener('visibilitychange', function () { if (document.hidden) posli(); });
})(<?php echo wp_json_encode( wp_make_link_relative( rest_url( 'my-trains/v1/chyby' ) ), JSON_HEX_TAG | JSON_HEX_AMP ); ?>, <?php echo wp_json_encode( MYTN_VERSION ); ?>);</script>
	<?php
}
