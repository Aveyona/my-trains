<?php
/**
 * My Trains: noviny vo vozni a v kabíne. Články webu Hedlajner a správy z miest, cez ktoré vlak ide.
 * Nič nesťahuje: články číta z databázy webu, ostatné z doplnku My RSS, ktorý kanály načítava raz za hodinu.
 * Pri cudzích správach sa ukazuje len titulok, krátky úvod, zdroj a odkaz, nikdy nie celý článok.
 * V hre je to src/noviny.js. Čítacie funkcie mytn_nov_web() a mytn_nov_rss() môžu používať aj iné časti (misie dňa).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_NOV_CAS  = 900; // odpoveď platí 15 minút
const MYTN_NOV_DNI  = 7;
const MYTN_NOV_UVOD = 220;

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-trains/v1', '/noviny', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => 'mytn_noviny_rest',
	) );
} );

/** Čistý text bez HTML, riadiacich znakov a zalomení, skrátený na celé slovo. */
function mytn_nov_text( $t, $max ) {
	$t = is_scalar( $t ) ? html_entity_decode( (string) $t, ENT_QUOTES | ENT_HTML5, 'UTF-8' ) : '';
	$t = wp_strip_all_tags( $t );
	$t = (string) preg_replace( '/[\p{Cc}\p{Cf}\p{Co}\p{Zl}\p{Zp}\s]+/u', ' ', $t );
	$t = trim( $t );
	if ( mb_strlen( $t ) <= $max ) {
		return $t;
	}
	$s = mb_substr( $t, 0, $max );
	$m = mb_strrpos( $s, ' ' );
	return rtrim( $m > $max * 0.6 ? mb_substr( $s, 0, $m ) : $s, ' ,.;:–-' ) . '…';
}

/** Jedna správa pre hru, alebo null, keď nemá titulok či poriadnu adresu. */
function mytn_nov_polozka( $n, $t, $zdroj, $url, $cas ) {
	$n   = mytn_nov_text( $n, 200 );
	$url = is_string( $url ) && preg_match( '~^https?://[^\s"\'<>]+$~i', $url ) ? $url : '';
	return '' === $n || '' === $url ? null : array( 'n' => $n, 't' => mytn_nov_text( $t, MYTN_NOV_UVOD ), 'zdroj' => mytn_nov_text( $zdroj, 60 ), 'url' => $url, 'cas' => (int) $cas );
}

/**
 * Majiteľ 30. 12. 2026: v novinách nemajú byť správy o vojne a politike, patria sem aj útoky na ľudí.
 * Vojna, násilie a politici vyradia správu, keď sú v titulku alebo v úvode. Bežné slová ako vláda či minister len v titulku a nie pri správe o vlakoch.
 * Obecné správy (primátor, župa, ministerstvo) ostávajú, rovnako bežné nehody.
 */
function mytn_nov_vhodna( $n, $t = '' ) {
	static $Z = null;
	if ( null === $Z ) {
		$re = function ( $l, $i = 'iu' ) {
			return '~(?<!\p{L})(?:' . implode( '|', $l ) . ')~' . $i;
		};
		$k  = '(?!\p{L})';
		$Z  = array(
			'vlak'     => '~(?<!\p{L})(?:vlak|rušn|rušeň|rýchlik|železni|koľaj|lokomot|trať|trate|tratí|električ)|(?<!\p{L})(?:ZSSK|ŽSR|RegioJet|Leo Express)(?!\p{L})~iu',
			'sport'    => $re( array( 'hokej', 'futbal', 'hádzan', 'basketbal', 'volejbal', 'tenis', 'gól', 'lig[auye]' . $k, 'NHL' . $k, 'zápas', 'tréner', 'turnaj', 'extralig', 'majstrovstv', 'pohár', 'olympi', 'šport', 'káder', 'kádr' ) ),
			'vojna'    => $re( array( 'vojn(?!ov)', 'vojnov\p{L}* (?:zloč|konflikt|stav|lod|plán|operác)', 'vojenské? (?:operáci|zoskupen|základ|techni)', 'vojensk(?:á|ú|ej|é|ý|ého|om) (?:mašin|agresi|úder|pomoc|konflikt)', 'vojak', 'invázi', 'okupa(?:nt|čn)', 'prímeri', 'ostreľova', 'bombard', 'bombov', 'raketov', 'protiraket', 'rakiet' . $k, 'stíhač(?:k|iek)', 'teroris', 'ukrajinsk[^ ]* (?:armád|vojsk|front)', 'rusk[^ ]* (?:armád|vojsk|dron|agres|útok|čižm)', '(?:útoč|bojov|kamikadze)[^ ]* dron', 'jadrov[^ ]* zbran', 'zbrojeni', 'zbrojov', 'Hamas', 'Hizballáh', 'pásm[^ ]* Gazy' ) ),
			'nasilie'  => $re( array( 'napad(?:ol|l[aio]|nut|nú|en)', 'zaútoč', 'dobod', 'pobod', 'bodn(?:ú|ut|ol)', 'nožom', 'zastrel', 'postrel', 'streľb', 'vražd', 'zavražd', 'znásil', 'zneužíva', 'únos(?!n)', 'unies(?:l|t)', 'rukojem', 'prepadnut(?:i|ý|á|ej|ého)', 'lúpež', 'zbil[aio]?' . $k, 'zbit', 'ubil', 'bitk[aeouy]' . $k, 'násil', 'útok\p{L}* (?:na (?:ľud|žen|muž|die|chlap|vlakved|sprievod|rušňov|polic|učite|žiak)|nož)', 'udre[ln]\p{L}* .{0,80}(?:hlav|fľaš|tvár)', '(?:muž|žena|mladík) podozriv\p{L}* z (?:výbuch|vražd|útok)', 'podozriv\p{L}* z výbuchu', 'vyhráž' ) ),
			'utok'     => $re( array( 'útok', 'útoč' ) ), // v športe sú útočníci a útoky na titul
			'politici' => $re( array( 'Fic(?:o|a|ov\p{L}*|om)' . $k, 'Matovič', 'Pellegrini', 'Šimečk', 'Danko' . $k, 'Dank(?:a|ovi|om)' . $k, 'Gröhling', 'Raši(?:ho|mu|m|) ?' . $k, 'Uhrík', 'Šutaj', 'Kaliňák', 'Kuff', 'Huliak', 'Taraba', 'Tarab(?:u|ovi|om)' . $k, 'Blanár', 'Šimkovičov', 'Čaputov', 'Hegera?' . $k, 'Naď' . $k, 'Remišov', 'Majersk[ýéo]', 'Putin', 'Zelensk', 'Trump', 'Orbán', 'Babiš', 'Netanjah', 'Lavrov', 'Macron', 'Vučić', 'Lukašenk', 'Merz' . $k, 'Progresívn\p{L}* Slovensk', 'SMER' . $k, 'Smer ?[-–] ?SD', '(?<=\p{L} )Smer(?:u|om|)' . $k, 'SaS' . $k, 'KDH' . $k, 'SNS' . $k, 'OĽaNO' . $k, 'Republik[auy]' . $k . '(?= (?:chce|navrh|kritiz))' ), 'u' ),
			'politika' => $re( array( 'koalíci', 'koaličn', 'opozíci', 'opozičn', 'europoslan', 'parlament', '(?<!parkovaciu )(?<!parkovacia )politi(?:k|c)', 'predvoleb', 'voľb[ayou]\p{L}*', 'volieb', 'volič', 'referend', 'Kreml', 'Kremeľ', 'sankci[eí]' . $k . ' (?:proti|voči)', 'únij\p{L}* sankc' ) ),
			'vlada'    => $re( array( 'vlád(?:a|y|e|u|ou|n\p{L}*)' . $k, 'poslan', 'premiér(?:|om|ovi|ka|ky)' . $k, 'minist(?:er|r[aio]\p{L}*)' . $k, 'prezident', 'ústavn\p{L}* súd', 'NR SR' . $k ) ),
		);
	}
	$v = $n . ' | ' . $t;
	$m = function ( $k, $x ) use ( $Z ) {
		return (bool) preg_match( $Z[ $k ], $x );
	};
	if ( $m( 'vojna', $v ) || $m( 'nasilie', $v ) || $m( 'politici', $n ) || $m( 'politika', $n ) ) {
		return false;
	}
	if ( $m( 'utok', $v ) && ! $m( 'sport', $v ) ) {
		return false;
	}
	return $m( 'vlak', $n ) || ! ( $m( 'vlada', $n ) || $m( 'politici', $t ) || $m( 'politika', $t ) );
}

/** Najnovšie články webu, na ktorom hra beží. */
function mytn_nov_web( $n = 12 ) {
	$o = array();
	$n = max( 1, min( 30, (int) $n ) );
	foreach ( get_posts( array( 'numberposts' => $n * 8, /* veľa ich vypadne */ 'post_type' => 'post', 'post_status' => 'publish', 'has_password' => false ) ) as $p ) {
		$uvod = '' !== trim( (string) $p->post_excerpt ) ? $p->post_excerpt : preg_replace( '#<(script|style|figure|table)\b[^>]*>.*?</\1>#is', ' ', strip_shortcodes( mb_substr( (string) $p->post_content, 0, 6000 ) ) );
		$rub  = function_exists( 'get_the_category' ) ? array_column( (array) get_the_category( $p->ID ), 'slug' ) : array();
		if ( array_intersect( $rub, array( 'vojna', 'politika' ) ) || ! mytn_nov_vhodna( mytn_nov_text( $p->post_title, 200 ), mytn_nov_text( $uvod, 600 ) ) ) {
			continue;
		}
		$q    = mytn_nov_polozka( $p->post_title, $uvod, 'Hedlajner', get_permalink( $p ), strtotime( $p->post_date_gmt . ' UTC' ) );
		if ( $q ) {
			$o[] = $q;
		}
		if ( count( $o ) >= $n ) {
			break;
		}
	}
	return $o;
}

/** Mesto alebo obec z názvu stanice: „Komárno zriaďovacia stanica“ je Komárno, „Zlaté Moravce-Prílepy“ sú Zlaté Moravce. */
function mytn_nov_obec( $s ) {
	$s = (string) preg_replace( '/\s+(závody|osobná|tranzitná|TEŽ|zriaďovacia|nákladná|nákladné|hlavná|mesto|predmestie|obec|zastávka|stred|sever|juh|západ|východ|os\.|nákl\.|\().*$/iu', '', trim( (string) $s ) );
	return trim( (string) preg_replace( '/(?<=\p{Ll})\s*[-–]\s*\p{Lu}.*$/u', '', $s ) );
}

/**
 * Vzor, ktorý nájde obec v texte aj skloňovanú. Malé obce sa často volajú ako obyčajné slovo alebo meno (Hul, Martin, Závod),
 * pri jednoslovnom názve, ktorý My RSS nepozná ako mesto, preto musí byť pred ním predložka alebo slovo obec či mesto, alebo za ním na začiatku dvojbodka.
 */
function mytn_nov_vzor( $obec ) {
	$slova = preg_split( '/\s+/u', $obec );
	$kmen  = array();
	foreach ( $slova as $w ) {
		$k      = mb_strlen( $w ) > 3 ? (string) preg_replace( '/(ého|ému|ých|ými|[aeiouyáéíóúýô]{1,2})$/u', '', $w ) : $w;
		$k      = mb_strlen( $k ) < 3 ? $w : $k;
		$kmen[] = preg_quote( $k, '~' ) . '\p{L}{0,4}';
	}
	$re    = implode( '\s+', $kmen ) . '(?!\p{L})';
	$zname = count( $slova ) > 1 || ( function_exists( 'myrss_regions_in' ) && myrss_regions_in( $obec ) );
	return $zname ? '~(?<!\p{L})' . $re . '~u' : '~(?<!\p{L})(?:(?:v|vo|z|zo|do|pri|okres|okrese|obec|obci|obce|mesto|meste|mesta|stanica|stanici)\s+' . $re . '|^' . preg_quote( $obec, '~' ) . '\s*:)~iu';
}

/**
 * Správy z My RSS. $kde = 'sk' (domáce), kód kraja (za, ke …) alebo pole názvov miest. Najnovšie prvé, rovnaká správa z viacerých médií raz.
 * Pri mestách má správa navyše pole m = mesto, ktoré sa v nej spomína.
 */
function mytn_nov_rss( $kde = 'sk', $n = 12 ) {
	global $wpdb;
	if ( ! function_exists( 'myrss_t_items' ) || ! function_exists( 'myrss_t_feeds' ) ) {
		return array();
	}
	$n    = max( 1, min( 40, (int) $n ) );
	$w    = "i.hidden = 0 AND f.active = 1 AND i.category = 'domace' AND i.published > %s AND i.published <= %s";
	$a    = array( gmdate( 'Y-m-d H:i:s', time() - MYTN_NOV_DNI * DAY_IN_SECONDS ), gmdate( 'Y-m-d H:i:s', time() + 600 ) );
	$vzor = array();
	if ( is_array( $kde ) ) {
		$l = array();
		foreach ( array_slice( array_unique( array_filter( array_map( 'mytn_nov_obec', $kde ) ) ), 0, 12 ) as $m ) {
			$vzor[ $m ] = mytn_nov_vzor( $m );
			$slovo      = explode( ' ', $m )[0]; // hrubý výber v databáze, presne rozhodne vzor
			$l[]        = 'i.title LIKE %s OR i.summary LIKE %s';
			$like       = '%' . $wpdb->esc_like( mb_substr( $slovo, 0, max( 3, mb_strlen( $slovo ) - 2 ) ) ) . '%';
			$a[]        = $like;
			$a[]        = $like;
		}
		if ( ! $vzor ) {
			return array();
		}
		$w .= ' AND ( ' . implode( ' OR ', $l ) . ' )';
	} elseif ( 'sk' !== $kde ) {
		if ( ! preg_match( '/^[a-z]{2}$/D', (string) $kde ) ) {
			return array();
		}
		$w  .= ' AND i.region = %s';
		$a[] = $kde;
	}
	$a[] = $vzor ? 400 : $n * 20;
	$r   = $wpdb->get_results( $wpdb->prepare( 'SELECT i.title, i.summary, i.url, i.published, i.cluster_id, i.feed_id, f.name FROM ' . myrss_t_items() . ' i JOIN ' . myrss_t_feeds() . " f ON f.id = i.feed_id WHERE $w ORDER BY i.published DESC LIMIT %d", $a ), ARRAY_A ); // phpcs:ignore WordPress.DB
	$o   = array();
	$bol = array();
	$z   = array();
	$P   = array();
	foreach ( (array) $r as $q ) { // nevhodná v jednom médiu = vynechá sa aj od ostatných
		$q['n'] = mytn_nov_text( $q['title'], 200 );
		if ( mytn_nov_vhodna( $q['n'], mytn_nov_text( $q['summary'], 600 ) ) ) {
			$P[] = $q;
		} elseif ( (int) $q['cluster_id'] ) {
			$bol[ (int) $q['cluster_id'] ] = 1;
		}
	}
	foreach ( array( max( 3, $n / 3 ), 1000 ) as $strop ) { // najviac tretina z jedného zdroja, len keď je správ málo, doplnia sa aj ďalšie
		if ( $strop > 999 && count( $o ) >= min( 5, $n ) ) {
			break;
		}
		foreach ( $P as $q ) {
			$c = (int) $q['cluster_id'];
			if ( count( $o ) >= $n || isset( $o[ $q['url'] ] ) || ( $c && isset( $bol[ $c ] ) ) || ( $z[ $q['feed_id'] ] ?? 0 ) >= $strop ) {
				continue;
			}
			$m = '';
			foreach ( $vzor as $obec => $re ) {
				if ( preg_match( $re, $q['title'] ) || preg_match( $re, $q['summary'] ) ) {
					$m = $obec;
					break;
				}
			}
			$p = $vzor && '' === $m ? null : mytn_nov_polozka( $q['title'], $q['summary'], $q['name'], $q['url'], strtotime( $q['published'] . ' UTC' ) );
			if ( ! $p ) {
				continue;
			}
			if ( $m ) {
				$p['m'] = $m;
			}
			$o[ $q['url'] ]     = $p;
			$bol[ $c ]          = 1;
			$z[ $q['feed_id'] ] = ( $z[ $q['feed_id'] ] ?? 0 ) + 1;
		}
	}
	$o = array_values( $o );
	usort( $o, function ( $a, $b ) {
		return $b['cas'] - $a['cas'];
	} );
	return $o;
}

/** Kraj, v ktorom stanica je: podľa najbližšej stanice, ktorej mesto My RSS pozná. */
function mytn_nov_kraj( $i ) {
	$st = mytn_stanice_siet();
	if ( ! isset( $st[ $i ] ) || ! function_exists( 'myrss_regions_in' ) ) {
		return '';
	}
	$k   = '';
	$naj = 1e9;
	foreach ( $st as $s ) {
		$d = hypot( ( $s[1] - $st[ $i ][1] ) * 0.66, $s[2] - $st[ $i ][2] );
		if ( $d >= $naj ) {
			continue;
		}
		$r = myrss_regions_in( $s[0] );
		if ( $r ) {
			$naj = $d;
			$k   = (string) key( $r );
		}
	}
	return $k;
}

/** Výsledok $f uložený na MYTN_NOV_CAS; prázdny len na dve minúty. Číslo v kľúči zvýšiť pri zmene výberu, aby staré zoznamy hneď prestali platiť. */
function mytn_nov_pamat( $k, $f ) {
	$L = get_transient( 'mytn_nov2_' . $k );
	if ( ! is_array( $L ) ) {
		$L = $f();
		set_transient( 'mytn_nov2_' . $k, $L, $L ? MYTN_NOV_CAS : 120 );
	}
	return $L;
}

/** Miesta na trase: najprv správy z obcí v poradí jazdy, potom z kraja. $S = indexy staníc; pamätá sa každá stanica zvlášť, aby kľúčov nepribúdalo podľa trás. */
function mytn_nov_trasa( array $S ) {
	$st  = mytn_stanice_siet();
	$o   = array();
	$ma  = array();
	$daj = function ( $L, $max, $m = '' ) use ( &$o, &$ma ) {
		foreach ( $L as $q ) {
			if ( count( $o ) < $max && ! isset( $ma[ $q['url'] ] ) ) {
				$ma[ $q['url'] ] = 1;
				$o[]             = $m ? array( 'm' => $m ) + $q : $q;
			}
		}
	};
	foreach ( $S as $i ) {
		$daj( mytn_nov_pamat( 'st' . $i, function () use ( $st, $i ) {
			return mytn_nov_rss( array( $st[ $i ][0] ), 4 );
		} ), 14 );
	}
	$kr = $S ? mytn_nov_kraj( $S[0] ) : '';
	if ( $kr && count( $o ) < 14 ) {
		$daj( mytn_nov_pamat( 'kr' . $kr, function () use ( $kr ) {
			return mytn_nov_rss( $kr, 14 );
		} ), 14, ( myrss_regions()[ $kr ] ?? '' ) . ' kraj' );
	}
	if ( $S && count( $o ) < 5 ) { // málo správ z kraja: doplní domáce, strana neostane prázdna
		$daj( mytn_nov_pamat( 'sk', function () {
			return mytn_nov_rss( 'sk', 16 );
		} ), 10, 'Slovensko' );
	}
	return $o;
}

/** GET noviny?co=web|sk|trasa&st=12,40: { L: [ správy ] } */
function mytn_noviny_rest( WP_REST_Request $q ) {
	$co = $q->get_param( 'co' ); // co[]= a st[]= prídu ako pole
	$st = $q->get_param( 'st' );
	$ci = is_scalar( $st ) ? substr( (string) $st, 0, 100 ) : '';
	if ( 'web' === $co ) {
		$L = mytn_nov_pamat( 'web', 'mytn_nov_web' );
	} elseif ( 'sk' === $co ) {
		$L = mytn_nov_pamat( 'sk', function () {
			return mytn_nov_rss( 'sk', 16 );
		} );
	} elseif ( 'trasa' === $co ) {
		$st = mytn_stanice_siet();
		$S  = array();
		foreach ( array_slice( explode( ',', $ci ), 0, 8 ) as $i ) {
			if ( ctype_digit( $i ) && isset( $st[ (int) $i ] ) ) {
				$S[] = (int) $i;
			}
		}
		$L = mytn_nov_trasa( array_unique( $S ) );
	} else {
		return new WP_Error( 'noviny', 'Takéto noviny nemáme.', array( 'status' => 400 ) );
	}
	$o = new WP_REST_Response( array( 'L' => $L ) );
	$o->header( 'Cache-Control', 'public, max-age=300' );
	return $o;
}
