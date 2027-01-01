<?php
/**
 * My Trains: novinky a denník zmien pre hráčov. Stránka /novinky, článok /novinky/adresa, údaje pre základný kameň v stanici Liptovská Teplá.
 * Zdroj je jeden: texty zmien z includes/roadmap.php, časy a nadpisy verzií z gitu v data/dennik.json (tools/dennik/dennik.py), články a míľniky v includes/clanky.php.
 * Ukazujú sa len verzie, ktoré už na webe sú, teda najviac MYTN_VERSION.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once MYTN_DIR . 'includes/clanky.php';

const MYTN_GITHUB        = 'https://github.com/Aveyona/my-trains';
const MYTN_DENNIK_PODPIS = 'Hru My Trains vedie Aveyona. Programujú ju a tento denník píšu agenti Claude od spoločnosti Anthropic.';
/** O čom je hra: stránka Novinky a úvod na základnom kameni. To isté je v README.md, meniť naraz. */
const MYTN_O_HRE = array(
	'uvod'  => 'My Trains je hra o vlakoch, ktorá baví a zároveň učí. Je to simulátor na 3D mape Slovenska s horami, mestami, dedinami a celou železničnou sieťou. Sadneš si do kabíny, vezieš ľudí alebo náklad po skutočných tratiach a stretávaš vlaky podľa cestovného poriadku.',
	'body'  => array(
		array( 'Výcvik.', 'Učebnica s obrázkami, trenažér v kabíne a skúšky ťa naučia, ako sa vedie vlak, riadi premávka a pracuje sprievodca.' ),
		array( 'Misie.', 'Od pokojnej jazdy s cestujúcimi po náročné úlohy s prekážkami, poruchami a vlastným príbehom.' ),
		array( 'Ekonomika.', 'Za jazdy dostávaš herné peniaze. Kúpiš si za ne podiel v stanici, vlastné depo, rušne alebo farmu a niektoré nákupy ti odomknú špeciálne misie.' ),
		array( 'Hra s priateľmi.', 'Jazdíte online po tej istej mape, dohovoríte sa vysielačkou a niektoré misie sú priamo pre dvoch.' ),
		array( 'Podľa skutočnosti.', 'Aktuálne počasie, denný čas a ročné obdobie, rušne a vozne podľa skutočných vzorov. Čo sa z mapy ani z fotografií nedá zistiť, dopĺňame odhadom a postupne spresňujeme.' ),
	),
	'plan'  => array( // kam hra smeruje
		array( 'Teraz vlaky.', 'Sústreďujeme sa na rušne, stanice, prevádzku a detaily popri tratiach, aby cesta vyzerala tak, ako ju poznáš z okna vlaku.' ),
		array( 'Potom ďalšie hry.', 'Mapa a hra Vlaky majú byť základom, na ktorom sa dá stavať ďalej.' ),
		array( 'Raz celá Európska únia.', 'K mape Slovenska chceme pridať ostatné krajiny a k vlakom lietadlá a ďalšie dopravné prostriedky. Je to zámer, termíny nemáme.' ),
	),
	'zaver' => 'Hra je zadarmo a jej zdrojový kód je otvorený. Eurá v hre sú len herné peniaze.',
);
const MYTN_DENNIK_STRANA = 120; // najviac zmien na jednu stranu údajov, deň sa nedelí
/** Vety, ktoré hráčom neukazujeme: ochrana hry, skúšobné účty a tajný kód. Rovnaký vzor na nadpisy má tools/dennik/dennik.py. */
const MYTN_DENNIK_NIE = '/zneužiti|falošne obviniť|Skúšobné účty|čiernej skrinky|server pripíše|kontrola cesty misie|sa každý deň zálohuje|sú v gite|README|\b666\b|[Cc]heat|Druhým napísaním sa/u';

function mytn_na_webe( $v ) {
	return version_compare( $v, MYTN_VERSION, '<=' );
}

/** Vety textu, na stránke sú z nich odrážky. */
function mytn_vety( $t ) {
	return preg_split( '/(?<=[.!?])\s+(?=[\p{Lu}\d])(?<!\b\d\.\s)/u', trim( $t ), -1, PREG_SPLIT_NO_EMPTY );
}

/** Všetky zmeny od najnovšej: array( v, d => 'RRRR-MM-DD', c => 'HH:MM' alebo '', n nadpis, t text ). */
function mytn_dennik_zmien() {
	static $o = null;
	if ( null !== $o ) {
		return $o;
	}
	require_once MYTN_DIR . 'includes/roadmap.php';
	$g = json_decode( (string) file_get_contents( MYTN_DIR . 'data/dennik.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	$o = array();
	foreach ( mytn_changelog() as $c ) {
		list( $v, $d, $t ) = $c;
		if ( isset( $o[ $v ] ) || ! mytn_na_webe( $v ) ) {
			continue;
		}
		$q   = $g[ $v ] ?? array( '', '' );
		$vet = array_filter( mytn_vety( str_replace( ', cheaty a ', ' a ', $t ) ), function ( $s ) {
			return ! preg_match( MYTN_DENNIK_NIE, $s );
		} );
		$d   = preg_match( '/^(\d+)\. (\d+)\. (\d{4})$/', $d, $m ) ? sprintf( '%d-%02d-%02d', $m[3], $m[2], $m[1] ) : '';
		$n   = preg_match( MYTN_DENNIK_NIE, (string) $q[1] ) ? '' : (string) $q[1];
		if ( ! $vet && '' === $n ) {
			continue; // celá verzia je len o tom, čo hráčom neukazujeme
		}
		if ( '' === $n ) { // verzia bez údajov z gitu: nadpis je začiatok textu
			$n = (string) reset( $vet );
			$n = mb_strlen( $n ) > 90 ? preg_replace( '/[\s,;:(]+\S*$/u', '', mb_substr( $n, 0, 90 ) ) . '…' : rtrim( $n, '.' );
		}
		$o[ $v ] = array( 'v' => $v, 'd' => $q[0] ? substr( $q[0], 0, 10 ) : $d, 'c' => $q[0] ? substr( $q[0], 11, 5 ) : '', 'n' => $n, 't' => implode( ' ', $vet ) );
	}
	$o = array_values( $o );
	return $o;
}

/** Zmeny po dňoch: 'RRRR-MM-DD' => zmeny. */
function mytn_dennik_dni() {
	$o = array();
	foreach ( mytn_dennik_zmien() as $z ) {
		$o[ $z['d'] ][] = $z;
	}
	krsort( $o );
	return $o;
}

function mytn_novinky_url( $s = '' ) {
	return mytn_url() . 'novinky' . ( $s ? '/' . $s : '' );
}

/** Články, ktorých verzia už na webe je, s dátumom. */
function mytn_clanky_web() {
	$d = array_column( mytn_dennik_zmien(), 'd', 'v' );
	$o = array();
	foreach ( mytn_clanky() as $c ) {
		if ( mytn_na_webe( $c['v'] ) ) {
			$o[ $c['s'] ] = $c + array( 'd' => $d[ $c['v'] ] ?? '' );
		}
	}
	return $o;
}

/** Tri najväčšie novinky do hlavného menu (src/menu.js). $hra = 'planes' dá dopredu články o lietaní, inak idú prvé články o vlakoch. */
function mytn_novinky_cfg( $hra = '' ) {
	$C = array_values( array_filter( mytn_clanky(), function ( $c ) {
		return mytn_na_webe( $c['v'] );
	} ) );
	$moje = array();
	$ine  = array();
	foreach ( $C as $c ) {
		if ( ( $c['h'] ?? '' ) === $hra ) {
			$moje[] = $c;
		} else {
			$ine[] = $c;
		}
	}
	return array( 'url' => mytn_novinky_url(), 'c' => array_map( function ( $c ) {
		return array( 't' => $c['t'], 'p' => $c['p'], 'u' => mytn_novinky_url( $c['s'] ) );
	}, array_slice( array_merge( $moje, $ine ), 0, 3 ) ) );
}

/** Jedna strana údajov pre základný kameň; celé dni, kým sa strana nenaplní. */
function mytn_dennik_strana( $strana ) {
	$u = array();
	foreach ( mytn_clanky_web() as $c ) {
		$u += array( $c['v'] => mytn_novinky_url( $c['s'] ) );
	}
	$s = 1;
	$n = 0;
	$o = array();
	foreach ( mytn_dennik_dni() as $d => $Z ) {
		foreach ( array_chunk( $Z, MYTN_DENNIK_STRANA ) as $i => $L ) { // veľmi plný deň pokračuje na ďalšej strane
			if ( $n && $n + count( $L ) > MYTN_DENNIK_STRANA ) {
				++$s;
				$n = 0;
			}
			$n += count( $L );
			if ( $s === $strana ) {
				$o[] = array( 'd' => $d, 'm' => $i ? array() : array_values( array_intersect_key( MYTN_MILNIKY, array_flip( array_column( $Z, 'v' ) ) ) ), 'z' => array_map( function ( $z ) use ( $u ) {
					return array( 'v' => $z['v'], 'n' => $z['n'], 't' => $z['t'], 'u' => $u[ $z['v'] ] ?? '' );
				}, $L ) );
			}
		}
	}
	return array( 'dni' => $o, 'dalsia' => $s > $strana ? $strana + 1 : 0, 'spolu' => count( mytn_dennik_zmien() ) ) + ( 1 === $strana ? array( 'oHre' => MYTN_O_HRE, 'pata' => array( 'autor' => MYTN_DENNIK_PODPIS, 'github' => MYTN_GITHUB ) ) : array() );
}

/** Odznak Kronikár za prečítanie histórie na základnom kameni, raz na účet. */
function mytn_dennik_precitane( $uid ) {
	return array( 'ok' => true, 'novy' => (bool) add_user_meta( (int) $uid, 'mytn_kronikar', time(), true ), 'nazov' => 'Kronikár' );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/dennik', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => function ( WP_REST_Request $q ) {
			$r = new WP_REST_Response( mytn_dennik_strana( max( 1, (int) $q->get_param( 'strana' ) ) ) );
			$r->header( 'Cache-Control', 'public, max-age=300' );
			return $r;
		},
	) );
	register_rest_route( 'my-trains/v1', '/dennik-precitane', array(
		'methods'             => 'POST',
		'permission_callback' => 'is_user_logged_in',
		'callback'            => function () {
			return mytn_dennik_precitane( get_current_user_id() );
		},
	) );
} );

function mytn_datum( $d ) {
	return preg_match( '/^(\d{4})-(\d\d)-(\d\d)$/', $d, $m ) ? (int) $m[3] . '. ' . (int) $m[2] . '. ' . $m[1] : $d;
}

function mytn_verzii( $n ) {
	return $n . ' ' . ( 1 === $n ? 'verzia' : ( $n < 5 ? 'verzie' : 'verzií' ) );
}

/** Cesta /novinky alebo /novinky/adresa; vráti false, keď nejde o novinky. */
function mytn_novinky_cesta( $path ) {
	if ( ! preg_match( '#^/novinky(?:/([a-z0-9-]+))?/?$#', $path, $m ) ) {
		return false;
	}
	$C = mytn_clanky_web();
	$s = $m[1] ?? '';
	mytn_novinky_render( $C, $s, $C[ $s ] ?? null );
	return true;
}

function mytn_novinky_obrazok( $c, $lenive ) {
	if ( empty( $c['i'] ) ) {
		return '';
	}
	$r = getimagesize( MYTN_DIR . 'assets/novinky/' . $c['i'][0] . '.webp' );
	return '<img src="' . esc_url( mytn_asset( 'novinky/' . $c['i'][0] . '.webp' ) ) . '" alt="' . esc_attr( $c['i'][1] ) . '" width="' . (int) $r[0] . '" height="' . (int) $r[1] . '"' . ( $lenive ? ' loading="lazy"' : '' ) . '>';
}

function mytn_novinky_karty( $C ) {
	foreach ( $C as $c ) {
		echo '<li' . ( empty( $c['i'] ) ? ' class="bez"' : '' ) . '><a href="' . esc_url( mytn_novinky_url( $c['s'] ) ) . '">' . mytn_novinky_obrazok( $c, true ) . '<b>' . esc_html( $c['t'] ) . '</b><span>' . esc_html( $c['p'] ) . '</span><small>' . esc_html( mytn_datum( $c['d'] ) ) . '</small></a></li>'; // phpcs:ignore WordPress.Security.EscapeOutput -- obrázok je ošetrený
	}
}

/** Zoznam noviniek s denníkom, alebo jeden článok ($c). Neznáma adresa článku = 404 so zoznamom. */
function mytn_novinky_render( $C, $s, $c ) {
	status_header( $s && ! $c ? 404 : 200 );
	header( 'Content-Type: text/html; charset=utf-8' );
	header( 'Cache-Control: no-cache' );
	$t = $c ? $c['t'] : 'Novinky a denník zmien';
	$p = $c ? $c['p'] : 'Čo je nové v hre My Trains, míľniky vývoja a podrobný denník všetkých zmien od prvej verzie.';
	$i = $c && ! empty( $c['i'] ) ? MYTN_URL . 'assets/novinky/' . $c['i'][0] . '.webp' : MYTN_URL . 'assets/og-vlak.jpg';
	?>
<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title><?php echo esc_html( $t ); ?> · My Trains</title>
<meta name="description" content="<?php echo esc_attr( $p ); ?>">
<link rel="canonical" href="<?php echo esc_url( mytn_novinky_url( $c ? $c['s'] : '' ) ); ?>">
<meta property="og:type" content="<?php echo $c ? 'article' : 'website'; ?>">
<meta property="og:title" content="<?php echo esc_attr( $t ); ?>">
<meta property="og:description" content="<?php echo esc_attr( $p ); ?>">
<meta property="og:image" content="<?php echo esc_url( $i . '?ver=' . MYTN_VERSION ); ?>">
<meta property="og:locale" content="sk_SK">
<meta name="theme-color" content="#0c0e14">
<link rel="icon" type="image/svg+xml" href="<?php echo esc_url( mytn_asset( 'icon.svg' ) ); ?>">
<link rel="stylesheet" href="<?php echo esc_url( mytn_asset( 'novinky.css' ) ); ?>">
</head>
<body>
<header class="h"><a class="z" href="<?php echo esc_url( mytn_url() ); ?>">My Trains</a><nav><a href="<?php echo esc_url( mytn_novinky_url() ); ?>">Novinky</a><a href="<?php echo esc_url( mytn_novinky_url() ); ?>#dennik">Denník zmien</a><a class="hra" href="<?php echo esc_url( mytn_url() ); ?>">Hrať</a></nav></header>
<main>
	<?php
	if ( $c ) {
		mytn_novinky_clanok( $c, $C );
	} else {
		mytn_novinky_zoznam( $C, $s );
	}
	?>
</main>
<footer><p><?php echo esc_html( MYTN_DENNIK_PODPIS ); ?></p><p><a href="<?php echo esc_url( MYTN_GITHUB ); ?>">Zdrojový kód na GitHube</a> · verzia <?php echo esc_html( MYTN_VERSION ); ?></p></footer>
</body>
</html>
	<?php
}

function mytn_novinky_clanok( $c, $C ) {
	$n = array_column( mytn_dennik_zmien(), null, 'v' );
	echo '<article><p class="kde"><a href="' . esc_url( mytn_novinky_url() ) . '">Novinky</a></p><h1>' . esc_html( $c['t'] ) . '</h1><p class="uv">' . esc_html( $c['p'] ) . '</p><p class="kedy">' . esc_html( mytn_datum( $c['d'] ) ) . ', verzia ' . esc_html( $c['v'] ) . '</p>';
	if ( ! empty( $c['i'] ) ) {
		echo '<figure>' . mytn_novinky_obrazok( $c, false ) . '<figcaption>' . esc_html( $c['i'][1] ) . '</figcaption></figure>'; // phpcs:ignore WordPress.Security.EscapeOutput -- ošetrené vo funkcii
	}
	foreach ( $c['o'] as $o ) {
		echo is_array( $o ) ? '<ul><li>' . implode( '</li><li>', array_map( 'esc_html', $o ) ) . '</li></ul>' : '<p>' . esc_html( $o ) . '</p>'; // phpcs:ignore WordPress.Security.EscapeOutput
	}
	echo '<h2>Ako to vyskúšať</h2><p>' . esc_html( $c['k'] ) . '</p><p><a class="tl" href="' . esc_url( mytn_url() ) . '">Otvoriť hru</a></p><h2>V denníku zmien</h2><ul class="sv">';
	foreach ( array_merge( array( $c['v'] ), $c['vv'] ?? array() ) as $v ) {
		if ( isset( $n[ $v ] ) ) {
			echo '<li><a href="' . esc_url( mytn_novinky_url() . '#v' . $v ) . '">' . esc_html( $n[ $v ]['n'] ) . '</a> <small>' . esc_html( $v . ', ' . mytn_datum( $n[ $v ]['d'] ) ) . '</small></li>';
		}
	}
	echo '</ul></article><section><h2>Ďalšie novinky</h2><ul class="ka">';
	unset( $C[ $c['s'] ] );
	mytn_novinky_karty( array_slice( $C, 0, 3 ) );
	echo '</ul></section>';
}

function mytn_novinky_zoznam( $C, $s ) {
	$u = array();
	foreach ( $C as $c ) {
		$u[ $c['v'] ][] = $c;
	}
	if ( $s ) {
		echo '<p class="nie" role="status">Tento článok sme nenašli. Vyber si z noviniek.</p>';
	}
	echo '<h1>Novinky</h1><ul class="ka">';
	mytn_novinky_karty( $C );
	echo '</ul><section id="o-hre"><h2>O čom je hra</h2><p>' . esc_html( MYTN_O_HRE['uvod'] ) . '</p>';
	foreach ( array( 'body' => 'ul', 'plan' => 'ol' ) as $k => $l ) {
		echo ( 'plan' === $k ? '<h3>Kam hra smeruje</h3>' : '' ) . '<' . $l . '>'; // phpcs:ignore WordPress.Security.EscapeOutput -- pevné značky
		foreach ( MYTN_O_HRE[ $k ] as $b ) {
			echo '<li><b>' . esc_html( $b[0] ) . '</b> ' . esc_html( $b[1] ) . '</li>';
		}
		echo '</' . $l . '>'; // phpcs:ignore WordPress.Security.EscapeOutput
	}
	echo '<p>' . esc_html( MYTN_O_HRE['zaver'] ) . '</p></section><section id="milniky"><h2>Míľniky</h2><ol class="mi">';
	$d = array_column( mytn_dennik_zmien(), 'd', 'v' );
	foreach ( array_reverse( MYTN_MILNIKY, true ) as $v => $t ) {
		if ( isset( $d[ $v ] ) ) {
			echo '<li><a href="#v' . esc_attr( $v ) . '">' . esc_html( $t ) . '</a><small>' . esc_html( mytn_datum( $d[ $v ] ) ) . '</small></li>';
		}
	}
	$dni = mytn_dennik_dni();
	echo '</ol></section><section id="dennik"><h2>Denník zmien</h2><p>' . esc_html( mytn_verzii( count( mytn_dennik_zmien() ) ) . ' od začiatku vývoja, najnovšie sú hore.' ) . '</p><label class="hl">Hľadať v denníku<input type="search" id="hl" autocomplete="off"></label><p id="hv" role="status"></p>';
	$i = 0;
	foreach ( $dni as $den => $Z ) {
		echo '<details' . ( $i++ ? '' : ' open' ) . '><summary><h3>' . esc_html( mytn_datum( $den ) ) . '</h3><small>' . esc_html( mytn_verzii( count( $Z ) ) ) . '</small></summary><ol class="ve">';
		foreach ( $Z as $z ) {
			$vety = mytn_vety( $z['t'] );
			echo '<li id="v' . esc_attr( $z['v'] ) . '"><small><b>' . esc_html( $z['v'] ) . '</b>' . esc_html( $z['c'] ) . '</small><div><h4>' . esc_html( $z['n'] ) . ( isset( MYTN_MILNIKY[ $z['v'] ] ) ? ' <em>míľnik</em>' : '' ) . '</h4>';
			echo count( $vety ) > 1 ? '<ul><li>' . implode( '</li><li>', array_map( 'esc_html', $vety ) ) . '</li></ul>' : ( $vety && rtrim( $vety[0], '.' ) !== $z['n'] ? '<p>' . esc_html( $vety[0] ) . '</p>' : '' ); // phpcs:ignore WordPress.Security.EscapeOutput
			foreach ( $u[ $z['v'] ] ?? array() as $c ) {
				echo '<p><a href="' . esc_url( mytn_novinky_url( $c['s'] ) ) . '">Článok: ' . esc_html( $c['t'] ) . '</a></p>';
			}
			echo '</div></li>';
		}
		echo '</ol></details>';
	}
	?>
</section>
<script>(function () {
	var H = document.getElementById('hl'), V = document.getElementById('hv'), D = [].slice.call(document.querySelectorAll('details')), bolo = D.map(function (d) { return d.open; }), cas;
	var cisto = function (t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
	var P = D.map(function (d) { return [].map.call(d.querySelectorAll('.ve>li'), function (l) { return [l, cisto(l.textContent)]; }); });
	function hladaj() {
		var s = cisto(H.value.trim()).split(/\s+/).filter(Boolean), n = 0;
		D.forEach(function (d, i) { var k = 0; P[i].forEach(function (q) { var j = s.every(function (w) { return q[1].indexOf(w) >= 0; }); q[0].hidden = !j; if (j) k++; }); d.hidden = !k; d.open = s.length ? !!k : bolo[i]; n += k; });
		V.textContent = !s.length ? '' : n ? 'Nájdené verzie: ' + n : 'Nič sme nenašli, skús iné slovo.';
	}
	H.addEventListener('input', function () { clearTimeout(cas); cas = setTimeout(hladaj, 150); });
	function ciel() { var e = location.hash.indexOf('#v') === 0 && document.getElementById(location.hash.slice(1)); if (!e) return; if (H.value) { H.value = ''; hladaj(); } e.closest('details').open = true; e.scrollIntoView(); }
	addEventListener('hashchange', ciel); ciel();
	document.addEventListener('click', function (e) { var a = e.target.closest('a[href="' + location.hash + '"]'); if (a && location.hash) ciel(); });
})();</script>
	<?php
}
