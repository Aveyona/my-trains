<?php
/**
 * Adresy hry My Planes. Vlastná adresa je myplanes.<hlavný web> (obdoba mytrains…): hra v koreni, editor na /editor. Platí, až keď na nej
 * WordPress naozaj odpovedal cez https (voľba mypl_subdomain_ok), dovtedy hra beží na /my-planes subdomény My Trains ako doteraz.
 * Staré adresy /my-planes a /planes na hlavnom webe aj na subdoméne My Trains potom na novú adresu len presmerujú (302, nikdy 301).
 * Nastavenia grafiky sú v prehliadači podľa adresy, medzi vlakmi a lietadlami ich prenáša mostík /my-planes/most (src/planes/most.js).
 */
defined( 'ABSPATH' ) || exit;

/** Je vo WordPresse stránka s týmto názvom, aj keď len ako koncept? Tá má vždy prednosť. */
function mytn_my_planes_obsadene() {
	global $wpdb;
	return (bool) $wpdb->get_var( "SELECT ID FROM {$wpdb->posts} WHERE post_type IN ('page','post') AND post_status IN ('publish','draft','pending','private','future') AND ( post_name = 'my-planes' OR ( post_name = '' AND post_title = 'My Planes' ) ) LIMIT 1" ); // phpcs:ignore WordPress.DB
}

/** Vlastná adresa hry My Planes. */
function mypl_host() {
	return 'myplanes.' . mytn_base_host();
}

/** Vlastná adresa, ak už naozaj funguje (WordPress na nej odpovedal cez https), inak prázdna. */
function mypl_domena() {
	return mypl_host() === (string) get_option( 'mypl_subdomain_ok' ) ? mypl_host() : '';
}

/** Verejná adresa hry My Planes. */
function mypl_url() {
	if ( mypl_domena() ) {
		return 'https://' . mypl_domena() . '/';
	}
	return ( mytn_hosts()[0] === get_option( 'mytn_subdomain_ok' ) ? mytn_url() : 'https://' . mytn_base_host() . '/' ) . 'my-planes/';
}

/** Nastavenia z karty Nastavenia, ktoré majú obe hry spoločné (grafika zvlášť pre mobil, hlasitosť, klávesy). */
function mypl_most_kluce() {
	$g = array( 'detaily', 'vlastne', 'tiene', 'ostrost', 'stromyD', 'kyvanie', 'noc', 'ultraVyp', 'hladke' ); // Podrobnú diaľku si každá hra pamätá zvlášť, mostíkom sa neprenáša
	return array_merge( $g, array_map( fn( $k ) => 'mob_' . $k, $g ), array( 'vol', 'hudba', 'zvuky', 'klavesy' ) );
}

/** Mostík na spoločné nastavenia: stránka na adrese vlakov, ktorú si hra na vlastnej adrese otvorí v skrytom rámci (src/planes/most.js). Inde ho netreba, preto null. */
function mypl_most_cfg() {
	$host = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( preg_replace( '/:\d+$/', '', (string) $_SERVER['HTTP_HOST'] ) ) : ''; // phpcs:ignore
	return mypl_host() === $host && mytn_hosts()[0] === get_option( 'mytn_subdomain_ok' ) ? array( 'url' => 'https://' . mytn_hosts()[0] . '/my-planes/most', 'kluce' => mypl_most_kluce() ) : null;
}

/** Mostík: číta a zapisuje len vymenované nastavenia a počúva len hru na vlastnej adrese My Planes. */
function mypl_most_stranka() {
	nocache_headers();
	header_remove( 'X-Frame-Options' );
	header( 'Content-Type: text/html; charset=utf-8' );
	header( 'X-Robots-Tag: noindex' );
	header( 'Content-Security-Policy: frame-ancestors https://' . mypl_host() );
	$js = 'var P=' . wp_json_encode( 'https://' . mypl_host() ) . ',K=' . wp_json_encode( mypl_most_kluce() ) . ';addEventListener("message",function(e){if(e.origin!==P||!e.data)return;try{'
		. 'if(e.data.t==="daj"){var o={};K.forEach(function(k){var v=localStorage.getItem("mytn_"+k);if(v!==null)o[k]=v});e.source.postMessage({t:"mam",o:o},P)}'
		. 'else if(e.data.t==="uloz"&&e.data.o&&typeof e.data.o==="object"){K.forEach(function(k){var v=e.data.o[k];if(v===null)localStorage.removeItem("mytn_"+k);else if(typeof v==="string"&&v.length<4000){JSON.parse(v);localStorage.setItem("mytn_"+k,v)}})}}catch(x){}});parent.postMessage({t:"most"},P);';
	echo '<!doctype html><html lang="sk"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>My Planes</title></head><body><script>' . $js . '</script></body></html>'; // phpcs:ignore WordPress.Security.EscapeOutput
}

/** Karta na stránke Nástroje (My Users), hneď za hrou My Trains. Kým je hra pre hráčov zavretá, karta nie je. */
add_filter( 'my_users_tools', function ( $tools ) {
	if ( ! function_exists( 'mytn_planes_smie' ) || ( '0' === (string) get_option( 'mytn_planes_zap' ) ) ) {
		return $tools;
	}
	$za = array_search( 'trains', wp_list_pluck( $tools, 'id' ), true );
	array_splice( $tools, false === $za ? count( $tools ) : (int) $za + 1, 0, array( array(
		'id'     => 'planes',
		'title'  => 'My Planes',
		'desc'   => '3D letecký simulátor. Rogalá, padáky a malé lietadlá nad skutočnou krajinou Slovenska, sám alebo online s ostatnými.',
		'url'    => mypl_url(),
		'icon'   => 'plane',
		'status' => 'ready',
		'login'  => false,
	) ) );
	return $tools;
}, 111 ); // po karte My Trains (110)

add_filter( 'allowed_redirect_hosts', function ( $hosts ) {
	return array_unique( array_merge( (array) $hosts, array( mypl_host() ) ) );
} );

/** Po prihlásení (aj po chybe) späť do hry aj na vlastnej adrese. */
foreach ( array( 'my_users_back_app', 'my_users_back_err' ) as $mypl_f ) {
	add_filter( $mypl_f, function ( $app, $url ) {
		return $app || mypl_host() === strtolower( (string) wp_parse_url( (string) $url, PHP_URL_HOST ) );
	}, 10, 2 );
}
unset( $mypl_f );

/** Adresa, na ktorú sa hráč vráti po prihlásení a odhlásení: tá, na ktorej My Planes práve hrá. */
add_filter( 'mytn_hra_url', function ( $url ) {
	$host = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( preg_replace( '/:\d+$/', '', (string) $_SERVER['HTTP_HOST'] ) ) : ''; // phpcs:ignore
	$path = untrailingslashit( (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/', PHP_URL_PATH ) ); // phpcs:ignore
	if ( mypl_host() === $host ) {
		return 'https://' . $host . '/';
	}
	return '/my-planes' === $path && ( in_array( $host, mytn_hosts(), true ) || preg_replace( '/^www\./', '', $host ) === mytn_base_host() ) ? 'https://' . $host . '/my-planes/' : $url;
} );

add_action( 'wp_loaded', function () {
	if ( is_admin() || wp_doing_ajax() || wp_doing_cron() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
		return;
	}
	$path = (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/', PHP_URL_PATH ); // phpcs:ignore
	$host = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( preg_replace( '/:\d+$/', '', (string) $_SERVER['HTTP_HOST'] ) ) : ''; // phpcs:ignore
	if ( mypl_host() === $host ) { // vlastná adresa hry
		if ( is_ssl() && ! mypl_domena() ) {
			update_option( 'mypl_subdomain_ok', $host, true ); // adresa funguje, odteraz je hlavnou adresou My Planes
		}
		if ( 0 === strpos( $path, '/wp-' ) || 0 === strpos( untrailingslashit( $path ), '/editor' ) ) {
			return; // súbory, rozhranie a prihlásenie WordPressu; editor má includes/planes-pocasie.php
		}
		if ( in_array( $path, array( '', '/', '/index.php' ), true ) ) {
			if ( mytn_planes_smie() ) {
				mytn_render( true );
			} else {
				mytn_my_planes_render( 'https://' . $host . '/' );
			}
			exit;
		}
		if ( '/prihlasenie' === untrailingslashit( $path ) && function_exists( 'my_users_render_auth' ) && function_exists( 'mytn_prihlasenie_stranka' ) ) {
			mytn_prihlasenie_stranka();
			exit;
		}
		if ( '/sw.js' === $path ) { // služba na upozornenia musí byť v koreni adresy
			header( 'Content-Type: text/javascript; charset=utf-8' );
			header( 'Cache-Control: no-cache' );
			readfile( MYTN_DIR . 'assets/sw.js' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			exit;
		}
		nocache_headers();
		$p = untrailingslashit( $path );
		if ( 0 === strpos( $p . '/', '/my-planes/' ) && '/my-planes/most' !== $p || 0 === strpos( $p . '/', '/planes/' ) ) { // staré adresy hry a editora vedú sem, inde by sa presmerovanie točilo dookola
			$p = preg_replace( '#^/(my-planes|planes)#', '', $p );
			wp_redirect( 'https://' . $host . ( '/pocasie' === $p ? '/editor/pocasie' : $p ) . '/', 302 ); // phpcs:ignore WordPress.Security.SafeRedirect.wp_redirect_wp_redirect -- vlastná adresa
			exit;
		}
		wp_redirect( ( mytn_hosts()[0] === get_option( 'mytn_subdomain_ok' ) ? 'https://' . mytn_hosts()[0] : 'https://' . mytn_base_host() ) . $path, 302 ); // phpcs:ignore WordPress.Security.SafeRedirect.wp_redirect_wp_redirect -- novinky, grafikony a ostatné stránky má adresa vlakov, zvyšok hlavný web
		exit;
	}
	$path = untrailingslashit( $path );
	$web  = preg_replace( '/^www\./', '', $host ) === mytn_base_host();
	if ( '/my-planes/most' === $path && mytn_hosts()[0] === $host ) {
		mypl_most_stranka();
		exit;
	}
	if ( ! in_array( $path, array( '/my-planes', '/planes' ), true ) || ( ! $web && ! in_array( $host, mytn_hosts(), true ) ) || ( $web && mytn_my_planes_obsadene() ) ) {
		return;
	}
	if ( mypl_domena() ) { // vlastná adresa funguje: staré adresy na ňu len prenesú
		nocache_headers();
		wp_redirect( mypl_url(), 302 ); // phpcs:ignore WordPress.Security.SafeRedirect.wp_redirect_wp_redirect -- vlastná adresa
		exit;
	}
	$sub  = mytn_hosts()[0] === get_option( 'mytn_subdomain_ok' ) ? mytn_hosts()[0] : '';
	$smie = mytn_planes_smie();
	$ciel = $sub && ( $smie || ! $web ) ? $sub : $host; // neprihlásený ostane na adrese, na ktorej je, inak by sa presmerovania mohli točiť dookola
	if ( '/planes' === $path || $ciel !== $host ) {
		nocache_headers();
		wp_redirect( 'https://' . $ciel . '/my-planes/', 302 ); // phpcs:ignore WordPress.Security.SafeRedirect.wp_redirect_wp_redirect -- vlastná adresa
		exit;
	}
	if ( $smie ) {
		mytn_render( true );
	} else {
		mytn_my_planes_render( 'https://' . $host . '/my-planes/' );
	}
	exit;
}, 0 ); // pred includes/page.php, tá neznáme adresy subdomény posiela na hlavný web a presmerovanie by sa točilo dookola

/** Adresa editora počasia pre správcu, ostatným a bez editora prázdna. */
function mytn_planes_pocasie_url() {
	return current_user_can( 'manage_options' ) && function_exists( 'mypl_mapa_editor_url' ) ? (string) mypl_mapa_editor_url() : '';
}

/** Odkiaľ fúka v predvoľbách počasia My Planes: na každý deň náhodný smer, rovnaký pre všetkých hráčov. Od včera po pozajtra, aby platil aj po polnoci v otvorenej hre. */
function mytn_planes_vetry() {
	$tz = new DateTimeZone( 'Europe/Bratislava' );
	$o  = array();
	for ( $i = -1; $i < 3; $i++ ) {
		$d       = ( new DateTimeImmutable( "now $i day", $tz ) )->format( 'Y-m-d' );
		$o[ $d ] = hexdec( substr( wp_hash( 'mypl-vietor-' . $d ), 0, 7 ) ) % 72 * 5;
	}
	return $o;
}

/** Náhodné číslo dňa, podľa ktorého sa predvoľby počasia My Planes počas hry menia (src/planes/predvolby.js). Rovnaké pre všetkých, server si nič neukladá. Od včera, aby sedel aj úsek cez polnoc. */
function mytn_planes_semena() {
	$tz = new DateTimeZone( 'Europe/Bratislava' );
	$o  = array();
	for ( $i = -1; $i < 3; $i++ ) {
		$d       = ( new DateTimeImmutable( "now $i day", $tz ) )->format( 'Y-m-d' );
		$o[ $d ] = hexdec( substr( wp_hash( 'mypl-priebeh-' . $d ), 0, 7 ) );
	}
	return $o;
}

/** Letiská, na ktorých sa v My Planes začína: cena, či je letisko hráčovo a koľko dní ostáva do začiatku predaja. Vlastniť ich netreba. */
function mytn_planes_letiska( $uid ) {
	if ( ! function_exists( 'mytn_let_nast' ) ) {
		return array();
	}
	$n = mytn_let_nast();
	return array_map( fn( $id ) => array( 'id' => $id, 'cena' => (int) $n[ 'cena_' . $id ], 'caka' => (int) mytn_let_caka( $id ), 'ja' => $uid && mytn_let_riadok( $id, $uid ) ), array( 'kosice', 'poprad', 'liskova' ) );
}

/** Údaje leteckej mapy (src/planes/mapa.js): tie isté súbory a polohy, aké má Mapa v hre. */
function mytn_planes_mapa_cfg() {
	return array(
		'sr'         => mytn_data( 'mapa-sr.json' ),
		'relief'     => mytn_data( 'relief.webp' ),
		'obce'       => mytn_data( 'obce.json' ),
		'letiska'    => mytn_data( 'letiska-mapa.json' ),
		'grafikon'   => mytn_data( 'grafikon.json' ),
		'trate'      => mytn_data( 'trate.json' ),
		'stanice'    => mytn_data( 'grafikony.json' ),
		'mimoriadne' => mytn_mimoriadnosti()['naklad'],
		'zasahy'     => wp_make_link_relative( rest_url( 'my-trains/v1/grafikony' ) ),
		'lietadla'   => wp_make_link_relative( rest_url( 'my-trains/v1/lietadla' ) ),
	);
}

/** @param string $sem adresa, na ktorú sa hráč vráti po prihlásení */
function mytn_my_planes_render( $sem ) {
	if ( ! defined( 'DONOTCACHEPAGE' ) ) {
		define( 'DONOTCACHEPAGE', true ); // je na nej meno prihláseného hráča
	}
	nocache_headers();
	status_header( 200 );
	header( 'Content-Type: text/html; charset=utf-8' );
	$url   = mypl_url();
	$title = 'My Planes – lietanie nad Slovenskom · Hedlajner';
	$desc  = 'Pripravujeme hru My Planes: rogalá, motorové rogalá a padákové klzáky nad skutočnou krajinou Slovenska.';
	$uid   = get_current_user_id();
	$cfg   = array(
		'version'    => MYTN_VERSION,
		'hra'        => 'planes',
		'trainsUrl'  => mytn_url(),
		'pocasieUrl' => mytn_planes_pocasie_url(),
		'vetry'      => mytn_planes_vetry(),
		'semena'     => mytn_planes_semena(),
		'ceny'       => function_exists( 'mypl_ceny' ) ? mypl_ceny() : null,
		'novinky'    => mytn_novinky_cfg( 'planes' ), // tie isté novinky a denník zmien ako v My Trains
		'homeUrl'    => 'https://' . mytn_base_host() . '/',
		'ochranaUrl' => mytn_ochrana_url(),
		'mapaJs'     => is_file( MYTN_DIR . 'assets/planes-mapa.js' ) ? mytn_asset( 'planes-mapa.js' ) : '', // letecká mapa
		'mapa'       => mytn_planes_mapa_cfg(),
		'poplatok'   => function_exists( 'mytn_start_cena' ) ? mytn_start_cena( 'choc' ) : 50, // vyvezenie na Predný Choč
		'letiska'    => mytn_planes_letiska( $uid ),
		'hrac'       => $uid ? array( 'meno' => mytn_meno( $uid ), 'eur' => (int) mytn_profil( $uid )['peniaze'] ) : null,
		'loginUrl'   => $uid ? '' : mytn_login_url( $sem ),
		'ucet'       => $uid ? array( 'odhlas' => html_entity_decode( wp_logout_url( $sem ) ) ) + (array) mytn_ucet_cfg() : null,
	);
	if ( function_exists( 'mypl_lety_cfg' ) ) {
		$cfg['hrac'] = mypl_lety_cfg( $cfg['hrac'] ); // karta pilota a rebríček
	}
	?>
<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title><?php echo esc_html( $title ); ?></title>
<meta name="description" content="<?php echo esc_attr( $desc ); ?>">
<link rel="canonical" href="<?php echo esc_url( $url ); ?>">
<meta property="og:type" content="website">
<meta property="og:site_name" content="HEDLAJNER">
<meta property="og:title" content="<?php echo esc_attr( $title ); ?>">
<meta property="og:description" content="<?php echo esc_attr( $desc ); ?>">
<meta property="og:url" content="<?php echo esc_url( $url ); ?>">
<meta property="og:image" content="<?php echo esc_url( MYTN_URL . 'assets/planes/pozadie.webp?ver=' . MYTN_VERSION ); ?>">
<meta property="og:locale" content="sk_SK">
<meta name="theme-color" content="#041a1e">
<link rel="stylesheet" href="<?php echo esc_url( mytn_asset( 'planes.css' ) ); ?>">
</head>
<body>
<div id="mytn-app"><noscript>Stránka potrebuje zapnutý JavaScript.</noscript></div>
<script>window.MYTN_CONFIG = <?php echo wp_json_encode( $cfg, JSON_HEX_TAG | JSON_HEX_AMP ); ?>;</script>
<script src="<?php echo esc_url( mytn_asset( 'planes-uvod.js' ) ); ?>"></script>
</body>
</html>
	<?php
}
