<?php
/**
 * My Trains: stránka hry – samostatná, bez témy webu. Subdoména mytrains.hedlajner.sk (aliasy trains. a vlaky. na ňu presmerujú);
 * kým cez HTTPS neodpovie, hra je na hedlajner.sk/trains/. Hrať môže každý, aj neprihlásený.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function mytn_base_host() {
	$p = wp_parse_url( untrailingslashit( (string) get_option( 'home' ) ) );
	return strtolower( preg_replace( '/^www\./', '', $p['host'] ?? 'localhost' ) );
}

function mytn_hosts() {
	return array( 'mytrains.' . mytn_base_host(), 'trains.' . mytn_base_host(), 'vlaky.' . mytn_base_host() );
}

/** Verejná adresa hry. */
function mytn_url() {
	$h = (string) get_option( 'mytn_subdomain_ok' );
	return mytn_hosts()[0] === $h ? 'https://' . $h . '/' : 'https://' . mytn_base_host() . '/trains/';
}

function mytn_asset( $file ) {
	$f = MYTN_DIR . 'assets/' . $file;
	return wp_make_link_relative( MYTN_URL . 'assets/' . $file ) . '?ver=' . MYTN_VERSION . '-' . ( is_file( $f ) ? filemtime( $f ) : 0 ); // relatívne: ide aj na subdoméne bez CORS
}

/** Adresa dátového súboru, zmení sa len s obsahom súboru. */
function mytn_data( $file ) {
	$f = MYTN_DIR . 'assets/' . $file;
	return is_file( $f ) ? wp_make_link_relative( MYTN_URL . 'assets/' . $file ) . '?ver=' . filemtime( $f ) : '';
}

add_action( 'wp_loaded', function () {
	if ( is_admin() || wp_doing_ajax() || wp_doing_cron() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
		return;
	}
	$host = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( preg_replace( '/:\d+$/', '', (string) $_SERVER['HTTP_HOST'] ) ) : ''; // phpcs:ignore
	$path = (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/', PHP_URL_PATH ); // phpcs:ignore
	if ( ! in_array( $host, mytn_hosts(), true ) ) {
		if ( preg_replace( '/^www\./', '', $host ) === mytn_base_host() && '/trains' === untrailingslashit( $path ) ) {
			if ( mytn_hosts()[0] === get_option( 'mytn_subdomain_ok' ) ) {
				wp_redirect( mytn_url(), 302 ); // phpcs:ignore WordPress.Security.SafeRedirect.wp_redirect_wp_redirect -- vlastná subdoména
				exit;
			}
			mytn_render();
			exit;
		}
		if ( preg_replace( '/^www\./', '', $host ) === mytn_base_host() && '/trains/grafikony' === untrailingslashit( $path ) ) {
			mytn_grafikony_render();
			exit;
		}
		if ( preg_replace( '/^www\./', '', $host ) === mytn_base_host() && 0 === strpos( $path, '/trains/novinky' ) && mytn_novinky_cesta( substr( $path, 7 ) ) ) {
			exit;
		}
		if ( preg_replace( '/^www\./', '', $host ) === mytn_base_host() && 0 === strpos( $path, '/trains/ochrana-udajov' ) && mytn_ochrana_cesta( substr( $path, 7 ) ) ) {
			exit;
		}
		if ( preg_replace( '/^www\./', '', $host ) === mytn_base_host() && '/trains/editor' === untrailingslashit( $path ) ) {
			mytn_editor_render();
			exit;
		}
		return;
	}
	if ( is_ssl() && mytn_hosts()[0] === $host && get_option( 'mytn_subdomain_ok' ) !== $host ) {
		update_option( 'mytn_subdomain_ok', $host, true ); // subdoména funguje, odteraz je hlavnou adresou hry
	}
	if ( 0 === strpos( $path, '/wp-' ) ) {
		return;
	}
	if ( mytn_hosts()[0] !== $host && mytn_hosts()[0] === get_option( 'mytn_subdomain_ok' ) ) { // alias vedie na hlavnú adresu hry
		wp_redirect( 'https://' . mytn_hosts()[0] . $path, 301 ); // phpcs:ignore WordPress.Security.SafeRedirect.wp_redirect_wp_redirect -- vlastná subdoména
		exit;
	}
	if ( '/grafikony' === untrailingslashit( $path ) ) {
		mytn_grafikony_render();
		exit;
	}
	if ( mytn_ochrana_cesta( $path ) || mytn_novinky_cesta( $path ) ) {
		exit;
	}
	if ( '/editor' === untrailingslashit( $path ) ) {
		mytn_editor_render();
		exit;
	}
	if ( '/prihlasenie' === untrailingslashit( $path ) && function_exists( 'my_users_render_auth' ) ) {
		mytn_prihlasenie_stranka();
		exit;
	}
	if ( '/sw.js' === $path ) { // služba na upozornenia musí byť v koreni adresy
		header( 'Content-Type: text/javascript; charset=utf-8' );
		header( 'Cache-Control: no-cache' );
		readfile( MYTN_DIR . 'assets/sw.js' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		exit;
	}
	if ( '/manifest.webmanifest' === $path ) {
		header( 'Content-Type: application/manifest+json; charset=utf-8' );
		$i = function ( $n ) {
			return array( 'src' => mytn_asset( "icon-$n.png" ), 'sizes' => $n . 'x' . $n, 'type' => 'image/png' );
		};
		echo wp_json_encode( array( 'name' => 'My Trains', 'short_name' => 'My Trains', 'lang' => 'sk', 'start_url' => '/', 'scope' => '/', 'display' => 'standalone', 'background_color' => '#10150f', 'theme_color' => '#10150f', 'icons' => array( $i( 192 ), $i( 512 ) ) ) );
		exit;
	}
	if ( '/robots.txt' === $path ) {
		header( 'Document-Policy: js-profiling' ); // meranie rýchlosti hry v prehliadači
		header( 'Content-Type: text/plain; charset=utf-8' );
		echo "User-agent: *\nAllow: /\n";
		exit;
	}
	if ( in_array( $path, array( '', '/', '/index.php' ), true ) ) {
		mytn_render();
		exit;
	}
	wp_redirect( 'https://' . mytn_base_host() . $path, 301 ); // phpcs:ignore WordPress.Security.SafeRedirect.wp_redirect_wp_redirect -- hlavný web
	exit;
}, 1 );

/** Po prihlásení sa hráč vráti do hry aj na subdoméne. */
add_filter( 'allowed_redirect_hosts', function ( $hosts ) {
	return array_unique( array_merge( (array) $hosts, mytn_hosts() ) );
} );

/** Karta na stránke Nástroje (My Users), hneď za hrou My Snooker. */
add_filter( 'my_users_tools', function ( $tools ) {
	$za = array_search( 'snooker', wp_list_pluck( $tools, 'id' ), true );
	array_splice( $tools, false === $za ? 0 : (int) $za + 1, 0, array( array(
		'id'     => 'trains',
		'title'  => 'My Trains',
		'desc'   => '3D simulátor rušňovodiča. Železnice celého Slovenska podľa skutočnej mapy a poriadku, sám alebo online s ostatnými.',
		'url'    => mytn_url(),
		'icon'   => 'train',
		'status' => 'ready',
		'login'  => false,
	) ) );
	return $tools;
}, 110 );

/**
 * Miestnosti My Chatu dostupné z hry, null bez doplnku My Chat. Z vlaku skupina Vlaky (Nahlásenie poruchy, Vlaky, Stanica, Misie),
 * z My Planes skupina Lietadlá (Nahlásenie poruchy, Lietadlá, Letisko, Misie). Kým letové miestnosti nie sú, ostávajú aj tam vlakové.
 */
function mytn_chat_cfg( $planes = false ) {
	if ( ! function_exists( 'myc_api_room' ) ) {
		return null;
	}
	$out = array();
	foreach ( array_filter( array(
		$planes ? array( 'lietadla-porucha' => 'porucha', 'lietadla' => 'lietadla', 'lietadla-letisko' => 'letisko', 'lietadla-misie' => 'misie' ) : null,
		array( 'vlaky-porucha' => 'porucha', 'vlaky' => 'vlaky', 'vlaky-stanica' => 'stanica', 'vlaky-misie' => 'misie' ),
	) ) as $M ) {
		foreach ( $out ? array() : $M as $slug => $k ) {
			$r = myc_api_room( $slug );
			if ( $r && (int) $r['active'] ) {
				$out[] = array( 'id' => (int) $r['id'], 'k' => $k, 'n' => (string) $r['name'] );
			}
		}
	}
	return $out ? array( 'rest' => (string) wp_make_link_relative( rest_url( 'my-chat/v1/' ) ), 'miestnosti' => $out, 'sklad' => is_user_logged_in() && function_exists( 'mys_rest_start' ) ? (string) wp_make_link_relative( rest_url( 'my-storage/v1/' ) ) : '' ) : null; // sklad = prílohy správ (snímka chyby zo servisného vlaku)
}

/**
 * Hosting občas vráti 502 alebo 429 aj na hlavné súbory hry. Skripty, štýl a písmo sa preto pri chybe stiahnu znova s odstupom.
 * Hudba ide prvá, hra beží aj bez nej. Keď sa ani po opakovaní nestiahne samotná hra, hráč uvidí správu a tlačidlo.
 */
function mytn_nacitavac( $hudba, $hra ) {
	?>
<script>(function (hudba, hra) {
	var POKUSY = [800, 2000, 5000, 9000], nac = document.getElementById('mytn-nac');
	function znova(url, n) { return n ? url + (url.indexOf('?') < 0 ? '?' : '&') + 'znova=' + n : url; } // iná adresa, aby prehliadač nepoužil zapamätanú chybu
	function napis(t) { var p = nac && nac.querySelector('p'); if (p) p.textContent = t; }
	function skript(url, naj, ok, zle, n) {
		n = n || 0; var s = document.createElement('script'); s.async = false; s.src = znova(url, n); s.onload = ok;
		s.onerror = function () { s.remove(); if (n >= naj) return zle(); if (n) napis('Server je zaneprázdnený, skúšam znova…'); setTimeout(function () { skript(url, naj, ok, zle, n + 1); }, POKUSY[n]); };
		document.body.appendChild(s);
	}
	function koniec() {
		napis('Hru sa nepodarilo stiahnuť.'); var c = nac && nac.querySelector('.nc'); if (!c) return; nac.classList.add('js', 'sp');
		var d = document.createElement('div'), t = document.createElement('p'), b = document.createElement('button'); d.className = 'spr'; t.style.margin = '0 0 14px'; t.textContent = 'Server je zaneprázdnený alebo vypadol internet. Skús to o chvíľu.';
		b.type = 'button'; b.textContent = 'Skúsiť znova'; b.style.cssText = 'font:600 18px/1 inherit;padding:14px 22px;min-height:48px;border:0;border-radius:6px;background:#ffd27a;color:#1a1a1a;cursor:pointer';
		b.onclick = function () { d.remove(); nac.classList.remove('js', 'sp'); napis('Sťahujem hru…'); spusti(); }; d.appendChild(t); d.appendChild(b); c.appendChild(d); b.focus();
	}
	function spusti() { skript(hra, 4, function () {}, koniec); }
	(window.MYTN_PRED || function (f) { f(); })(function () { skript(hudba, 1, spusti, spusti); }); // hra nad enginom môže štart chvíľu podržať (docs/engine.md)
	// štýl
	function styl(n) { var o = document.querySelector('link[rel=stylesheet]'), l = document.createElement('link'); l.rel = 'stylesheet'; l.href = znova(o.href, n); l.onload = function () { o.remove(); }; l.onerror = function () { l.remove(); if (n < 4) setTimeout(function () { styl(n + 1); }, POKUSY[n]); }; o.after(l); }
	window.MYTN_STYL = styl; if (window.MYTN_BEZ_STYLU) styl(1); // chyba mohla prísť pred týmto skriptom aj po ňom
	// písmo: k chybnému súboru sa nájde jeho pravidlo v štýle a stiahne sa znova
	if (document.fonts && window.FontFace) {
		var bolo = {}, U = function (t) { return String(t || '').replace(/\s/g, '').toUpperCase(); };
		var pismo = function (r, url, n) { new FontFace(r.getPropertyValue('font-family').replace(/["']/g, ''), 'url("' + znova(url, n) + '")', { weight: r.getPropertyValue('font-weight') || '400', unicodeRange: r.getPropertyValue('unicode-range') || 'U+0-10FFFF', display: 'swap' }).load().then(function (f) { document.fonts.add(f); }, function () { if (n < 4) setTimeout(function () { pismo(r, url, n + 1); }, POKUSY[n]); }); };
		document.fonts.addEventListener('loadingerror', function (e) {
			(e.fontfaces || []).forEach(function (f) {
				Array.prototype.forEach.call(document.styleSheets, function (S) {
					var R; try { R = S.cssRules; } catch (x) { return; }
					Array.prototype.forEach.call(R, function (q) {
						if (q.type !== 5 || q.style.getPropertyValue('font-family').replace(/["']/g, '') !== f.family.replace(/["']/g, '') || U(q.style.getPropertyValue('font-weight')) !== U(f.weight) || U(q.style.getPropertyValue('unicode-range')) !== U(f.unicodeRange)) return;
						var m = /url\(["']?([^"')]+)/.exec(q.style.getPropertyValue('src')); if (!m) return; var url = new URL(m[1], S.href || location.href).href; if (bolo[url]) return; bolo[url] = 1; setTimeout(function () { pismo(q.style, url, 1); }, POKUSY[0]);
					});
				});
			});
		});
	}
})(<?php echo wp_json_encode( $hudba, JSON_HEX_TAG | JSON_HEX_AMP ); ?>, <?php echo wp_json_encode( $hra, JSON_HEX_TAG | JSON_HEX_AMP ); ?>);</script>
	<?php
}

/** Dlhé podržanie prsta: žiadna kontextová ponuka, výber textu, lupa ani náhľad. V textových poliach ostáva kopírovanie a vkladanie. */
function mytn_bez_ponuky() {
	?>
<style>
@media (pointer:coarse){
html{-webkit-touch-callout:none}
html body *{-webkit-touch-callout:none!important;-webkit-user-select:none!important;user-select:none!important}
html body :is(input,textarea,[contenteditable]){-webkit-touch-callout:default!important;-webkit-user-select:text!important;user-select:text!important}
}
</style>
<script>(function () {
	var pole = function (t) { t = t && t.nodeType === 3 ? t.parentElement : t; return !!(t && t.closest && t.closest('textarea,[contenteditable],input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file])')); };
	addEventListener('contextmenu', function (e) { if (!pole(e.target)) e.preventDefault(); }, true);
	var prst = 0, t0 = 0, x0 = 0, y0 = 0; addEventListener('pointerdown', function (e) { prst = e.pointerType !== 'mouse'; }, true);
	addEventListener('dragstart', function (e) { if (prst && !pole(e.target)) e.preventDefault(); }, true); // ťahanie obrázka alebo odkazu prstom
	addEventListener('selectstart', function (e) { if (prst && !pole(e.target)) e.preventDefault(); }, true);
	// iPhone: lupa po dvojitom ťuknutí s podržaním; prvé ťuknutie ostáva, zapína celú obrazovku
	addEventListener('touchstart', function (e) { var d = e.changedTouches[0], n = e.target.closest && e.target.closest('.mt-cv,.mt-dot [data-p],.mt-dot [data-j],.mt-dot [data-d^=horn],.mt-radio .hov'); if (n && e.cancelable && e.timeStamp - t0 < 600 && Math.abs(d.clientX - x0) + Math.abs(d.clientY - y0) < 60) e.preventDefault(); t0 = e.timeStamp; x0 = d.clientX; y0 = d.clientY; }, { capture: true, passive: false });
})();</script>
	<?php
}

/** Kto vidí hru My Planes: od 1.0.18 každý. Voľba mytn_planes_zap s hodnotou 0 ju znova zavrie pre všetkých okrem správcu. Pri vypnutom doplnku My Planes nikto. */
function mytn_planes_smie() {
	if ( ! function_exists( 'mytn_my_planes_render' ) ) {
		return false;
	}
	return '0' !== (string) get_option( 'mytn_planes_zap', '1' ) || current_user_can( 'manage_options' );
}

/** @param bool $planes vstup My Planes: tá istá hra s letovým menu a vlastnými farbami */
function mytn_render( $planes = false ) {
	mytn_den_otvorenie();
	if ( ! defined( 'DONOTCACHEPAGE' ) ) {
		define( 'DONOTCACHEPAGE', true );
	}
	nocache_headers();
	status_header( 200 );
	header( 'Content-Type: text/html; charset=utf-8' );
	$title = 'My Trains – simulátor rušňovodiča · Hedlajner';
	$desc  = 'Sadni si do kabíny rušňa a jazdi po železniciach celého Slovenska podľa skutočnej mapy. 3D hra priamo v prehliadači, aj na mobile.';
	$img   = MYTN_URL . 'assets/og-vlak.jpg?ver=' . MYTN_VERSION;
	$url   = mytn_url();
	if ( $planes ) {
		$title = 'My Planes – lietanie nad Slovenskom · Hedlajner';
		$desc  = 'Lietaj na rogale nad skutočnou krajinou Slovenska. 3D hra priamo v prehliadači, aj na mobile.';
		$url   = function_exists( 'mypl_url' ) ? mypl_url() : 'https://' . mytn_base_host() . '/my-planes/';
	}
	$cfg   = array(
		'version' => MYTN_VERSION,
		'hra'     => $planes ? 'planes' : 'trains',
		'ceny'    => $planes && function_exists( 'mypl_ceny' ) ? mypl_ceny() : null, // meniteľný cenník My Planes (includes/planes-ceny.php)
		'pocasieApi' => $planes ? wp_make_link_relative( rest_url( 'my-planes/v1/pocasie' ) ) : '',
		'vetry'   => $planes && function_exists( 'mytn_planes_vetry' ) ? mytn_planes_vetry() : null,
		'semena'  => $planes && function_exists( 'mytn_planes_semena' ) ? mytn_planes_semena() : null,
		'hangarJs' => $planes ? mytn_asset( 'planes-hangar.js' ) : '',
		'trainsUrl' => $planes ? mytn_url() : '',
		'vlastnePocasie' => $planes && function_exists( 'mypl_poc_vlastne' ) ? mypl_poc_vlastne() : null, // vlastné počasie z editora, deviata voľba vo Voľnom lietaní
		'planesUrl' => ! $planes && function_exists( 'mypl_url' ) && mytn_planes_smie() ? mypl_url() : '', // malé tlačidlo do druhej hry v hlavnom menu
		'most'    => $planes && function_exists( 'mypl_most_cfg' ) ? mypl_most_cfg() : null, // spoločné nastavenia s vlakmi na vlastnej adrese My Planes (src/planes/most.js)
		'pocasieUrl' => $planes && function_exists( 'mytn_planes_pocasie_url' ) ? mytn_planes_pocasie_url() : '',
		'track'   => wp_make_link_relative( MYTN_URL . 'assets/siet/' ),
		'obce'     => mytn_data( 'obce.json' ),
		'hudba'    => mytn_data( 'hudba-menu.mp3' ),
		'hudba2'   => mytn_data( 'hudba-menu-2.mp3' ),
		'trackVer' => '?ver=' . ( is_file( MYTN_DIR . 'assets/siet/index.json' ) ? filemtime( MYTN_DIR . 'assets/siet/index.json' ) : 0 ),
		'okolia'  => mytn_okolia(),
		'mapa'    => mytn_mapa_cfg(),
		'supravy' => mytn_supravy(),
		'misie'   => mytn_misie_cfg(),
		'farmy'   => mytn_far_hra( get_current_user_id() ),
		'korytnica'   => function_exists( 'mytn_korytnica_cfg' ) ? mytn_korytnica_cfg( get_current_user_id() ) : array( 'zap' => 0, 'ma' => 0 ),
		'pripojky' => mytn_poz_pripojky(),
		'misieStanic' => function_exists( 'mytn_misie_stanic_cfg' ) ? mytn_misie_stanic_cfg( get_current_user_id() ) : array(),
		'hry'     => mytn_hry_cfg( get_current_user_id() ),
		'cennik'  => mytn_cennik(),
		'cenyUprav' => mytn_ceny_uprav(),
		'vzhladUrl' => wp_make_link_relative( rest_url( 'my-trains/v1/vzhlad' ) ),
		'modely'  => (object) mytn_modely_verejne(),
		'depoSprava' => current_user_can( 'manage_options' ) ? array( 'url' => wp_make_link_relative( rest_url( 'my-trains/v1/model' ) ), 'modely' => (object) mytn_modely() ) : null,
		'grafikon' => mytn_data( 'grafikon.json' ),
		'vietor'   => array( 'mapa' => wp_make_link_relative( MYTN_URL . 'assets/vietor/' ), 'url' => wp_make_link_relative( rest_url( 'my-trains/v1/vietor' ) ) ), // lietanie (src/vietor-let.js)
		'mimoriadne' => mytn_mimoriadnosti()['naklad'],
		'trate'   => mytn_data( 'trate.json' ),
		'auto'    => array( 'js' => mytn_data( 'auto.js' ), 'cesty' => mytn_data( 'cesty/kostra.json' ), 'st' => mytn_data( 'auto-stanice.json' ) ), // jazda autom sa načíta až po nasadnutí
		'napatie' => mytn_data( 'napatie.json' ),
		'odstavene' => mytn_data( 'odstavene.json' ),
		'radia'   => function_exists( 'mpl_public_list' ) && function_exists( 'mpl_hls_src' ) ? array( 'url' => wp_make_link_relative( rest_url( 'my-player/v1/' ) ), 'hls' => mpl_hls_src() ) : null, // stanice pre rádio v kabíne dáva doplnok My Player
		'pocasie' => wp_make_link_relative( rest_url( 'my-trains/v1/pocasie' ) ),
		'lietadla' => wp_make_link_relative( rest_url( 'my-trains/v1/lietadla' ) ),
		'noviny'  => wp_make_link_relative( rest_url( 'my-trains/v1/noviny' ) ),
		'zaznamUrl' => wp_make_link_relative( rest_url( 'my-trains/v1/zaznam' ) ),
		'hrac'    => $planes ? array_reduce( array_filter( array( 'mypl_hangar_cfg', 'mypl_lety_cfg' ), 'function_exists' ), fn( $h, $f ) => $f( $h ), mytn_hrac_cfg() ) : mytn_hrac_cfg(),
		'rdepa'   => function_exists( 'mytn_rdp_cfg' ) ? mytn_rdp_cfg( get_current_user_id() ) : null, // kúpené rušňové depá a zámok štartu z haly
		'naj'     => $planes && function_exists( 'mypl_lety_naj' ) ? mypl_lety_naj() : mytn_najlepsi(), // v My Planes piloti podľa zápisu letov
		'sutaz'   => mytn_sutaz_cfg( get_current_user_id() ),
		'riadenie' => array( 'od' => mytn_riadenie_xp(), 'vzdy' => current_user_can( 'manage_options' ), 'os' => mytn_vycvik_riadenie( get_current_user_id() ), 'kurz' => mytn_vycvik_nast()['vypr'] ),
		'server'  => mytn_server_cfg(),
		'mapy'    => mytn_mapy_url(),
		'chat'    => mytn_chat_cfg( $planes ),
		'push'    => mytn_push_cfg(),
		'loginUrl' => mytn_login_url(),
		'ucet'    => mytn_ucet_cfg(),
		'adminUrl' => current_user_can( 'manage_options' ) ? admin_url( 'admin.php?page=my-trains-modely' ) : '',
		'verziaUrl' => wp_make_link_relative( rest_url( 'my-trains/v1/verzia' ) ),
		'novinky' => mytn_novinky_cfg(),
		'ochranaUrl' => mytn_ochrana_url(),
		'dennikUrl' => wp_make_link_relative( rest_url( 'my-trains/v1/dennik' ) ),
		'dennikPrecitane' => wp_make_link_relative( rest_url( 'my-trains/v1/dennik-precitane' ) ),
		'homeUrl' => 'https://' . mytn_base_host() . '/',
	);
	?>
<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title><?php echo esc_html( $title ); ?></title>
<meta name="description" content="<?php echo esc_attr( $desc ); ?>">
<link rel="canonical" href="<?php echo esc_url( $url ); ?>">
<?php if ( $planes && '0' === (string) get_option( 'mytn_planes_zap', '1' ) ) : ?>
<meta name="robots" content="noindex">
<?php endif; ?>
<meta property="og:type" content="website">
<meta property="og:site_name" content="HEDLAJNER">
<meta property="og:title" content="<?php echo esc_attr( $title ); ?>">
<meta property="og:description" content="<?php echo esc_attr( $desc ); ?>">
<meta property="og:url" content="<?php echo esc_url( $url ); ?>">
<meta property="og:image" content="<?php echo esc_url( $img ); ?>">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="sk_SK">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="<?php echo $planes ? '#041a1e' : '#10150f'; ?>">
<link rel="icon" type="image/svg+xml" href="<?php echo esc_url( mytn_asset( 'icon.svg' ) ); ?>">
<link rel="apple-touch-icon" href="<?php echo esc_url( mytn_asset( 'icon-180.png' ) ); ?>">
<?php if ( ! $planes && mytn_hosts()[0] === get_option( 'mytn_subdomain_ok' ) ) : ?>
<link rel="manifest" href="/manifest.webmanifest">
<?php endif; ?>
<link rel="stylesheet" href="<?php echo esc_url( mytn_asset( $planes ? 'planes.css' : 'trains.css' ) ); ?>" onerror="window.MYTN_STYL?MYTN_STYL(1):window.MYTN_BEZ_STYLU=1">
<link rel="preload" as="script" href="<?php echo esc_url( mytn_asset( 'trains.js' ) ); ?>">
<?php function_exists( 'mytn_chyby_skript' ) && mytn_chyby_skript(); // počas nahrávania novej verzie ešte nemusí byť načítané ?>
<?php function_exists( 'mytn_oznamy_skript' ) && mytn_oznamy_skript(); ?>
<?php mytn_bez_ponuky(); ?>
</head>
<body>
<div id="mytn-app"><noscript>Hra potrebuje zapnutý JavaScript.<style>#mytn-nac{display:none}</style></noscript></div>
<div id="mytn-nac"<?php echo $planes ? ' class="pl-nac"' : ''; ?>><div class="nc"><b><?php echo $planes ? 'My Planes' : 'My Trains'; ?></b><p role="status">Sťahujem hru…</p><div class="nk"><i></i><svg viewBox="0 0 120 44" aria-hidden="true"><?php if ( $planes ) : // kresba musí byť rovnaká ako ROGALO v src/planes/menu.js ?><path class="kr" d="M116 12 L30 2 Q52 10 20 15 L62 17 Z"/><path class="pa" d="M116 12 L62 17 L20 15 Q44 11 62 11 Z"/><path class="la" d="M70 15 L58 38 H76 L70 15M116 12 L76 38M24 14 L58 38M66 15 L64 27"/><path class="po" d="M28 29 Q48 23 70 26 L80 27 Q82 31 78 33 L66 34 Q46 36 28 31Z"/><circle class="hl" cx="84" cy="27" r="4.6"/><?php else : ?><path class="lu" d="M118 24 L170 14 V38 L118 30Z"/><path d="M6 12h92l14 12v10H2V20z"/><path class="ok" d="M92 15h6l9 8H92zM14 16h10v7H14zM34 16h10v7H34zM54 16h10v7H54zM74 16h10v7H74z"/><path class="pa" d="M2 27h110v3H2z"/><circle cx="18" cy="37" r="5"/><circle cx="34" cy="37" r="5"/><circle cx="80" cy="37" r="5"/><circle cx="96" cy="37" r="5"/><?php endif; ?></svg></div><small></small></div></div>
<script>window.MYTN_CONFIG = <?php echo wp_json_encode( $cfg, JSON_HEX_TAG | JSON_HEX_AMP ); ?>;
window.MYTN_INST = {}; addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); window.MYTN_INST.e = e; }); // ponuka na inštaláciu, použije ju src/instalacia.js</script>
<?php if ( $planes ) : // prihlási sa enginu, preto pred ním (docs/engine.md) ?>
<script src="<?php echo esc_url( mytn_asset( 'planes.js' ) ); ?>"></script>
<?php endif; ?>
<?php mytn_nacitavac( mytn_asset( 'hudba.js' ), mytn_asset( 'trains.js' ) ); ?>
</body>
</html>
	<?php
}
