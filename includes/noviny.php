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

/** Najnovšie články webu, na ktorom hra beží. */
function mytn_nov_web( $n = 12 ) {
	$o = array();
	foreach ( get_posts( array( 'numberposts' => max( 1, min( 30, (int) $n ) ), 'post_type' => 'post', 'post_status' => 'publish', 'has_password' => false ) ) as $p ) {
		$uvod = '' !== trim( (string) $p->post_excerpt ) ? $p->post_excerpt : preg_replace( '#<(script|style|figure|table)\b[^>]*>.*?</\1>#is', ' ', strip_shortcodes( mb_substr( (string) $p->post_content, 0, 6000 ) ) );
		$q    = mytn_nov_polozka( $p->post_title, $uvod, 'Hedlajner', get_permalink( $p ), strtotime( $p->post_date_gmt . ' UTC' ) );
		if ( $q ) {
			$o[] = $q;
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
	$a[] = $vzor ? 400 : $n * 8;
	$r   = $wpdb->get_results( $wpdb->prepare( 'SELECT i.title, i.summary, i.url, i.published, i.cluster_id, i.feed_id, f.name FROM ' . myrss_t_items() . ' i JOIN ' . myrss_t_feeds() . " f ON f.id = i.feed_id WHERE $w ORDER BY i.published DESC LIMIT %d", $a ), ARRAY_A ); // phpcs:ignore WordPress.DB
	$o   = array();
	$bol = array();
	$z   = array();
	foreach ( (array) $r as $q ) {
		$c = (int) $q['cluster_id'];
		if ( ( $c && isset( $bol[ $c ] ) ) || ( $z[ $q['feed_id'] ] ?? 0 ) >= max( 3, $n / 3 ) ) {
			continue;
		}
		$m = '';
		foreach ( $vzor as $obec => $re ) {
			if ( preg_match( $re, $q['title'] ) || preg_match( $re, $q['summary'] ) ) {
				$m = $obec;
				break;
			}
		}
		if ( $vzor && '' === $m ) {
			continue;
		}
		$p = mytn_nov_polozka( $q['title'], $q['summary'], $q['name'], $q['url'], strtotime( $q['published'] . ' UTC' ) );
		if ( ! $p ) {
			continue;
		}
		if ( $m ) {
			$p['m'] = $m;
		}
		$o[]                = $p;
		$bol[ $c ]          = 1;
		$z[ $q['feed_id'] ] = ( $z[ $q['feed_id'] ] ?? 0 ) + 1;
		if ( count( $o ) >= $n ) {
			break;
		}
	}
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

/** Výsledok $f uložený na MYTN_NOV_CAS; prázdny len na dve minúty. */
function mytn_nov_pamat( $k, $f ) {
	$L = get_transient( 'mytn_nov_' . $k );
	if ( ! is_array( $L ) ) {
		$L = $f();
		set_transient( 'mytn_nov_' . $k, $L, $L ? MYTN_NOV_CAS : 120 );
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
