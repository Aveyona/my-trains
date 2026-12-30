<?php
/**
 * Dvojité funkcie, triedy a konštanty vo všetkých PHP súboroch doplnku spolu (pri načítaní by spadla celá stránka).
 * php tools/skusky/dvojite.php [ďalší priečinok s doplnkami, napr. ../hedlajner-my/plugins]
 */
$R = dirname( __DIR__, 2 );
$S = array_merge( array( $R . '/my-trains.php' ), glob( $R . '/includes/*.php' ), glob( $R . '/includes/*/*.php' ) );
if ( isset( $argv[1] ) ) {
	foreach ( new RecursiveIteratorIterator( new RecursiveDirectoryIterator( $argv[1], FilesystemIterator::SKIP_DOTS ) ) as $f ) {
		$c = substr( (string) $f, strlen( $argv[1] ) );
		// kópia My Trains a pomocné nástroje sa spolu s doplnkom nenačítajú
		if ( 'php' === $f->getExtension() && ! preg_match( '~/(my-trains|tools|tests|vendor|node_modules)/~', '/' . ltrim( $c, '/' ) ) ) {
			$S[] = (string) $f;
		}
	}
}
$kde = array();
$n   = 0;
foreach ( $S as $f ) {
	$t = array_values( array_filter( token_get_all( file_get_contents( $f ) ), function ( $x ) { return ! is_array( $x ) || ! in_array( $x[0], array( T_WHITESPACE, T_COMMENT, T_DOC_COMMENT ), true ); } ) );
	$h = 0;       // hĺbka zátvoriek
	$v = array(); // hĺbky tiel funkcií a tried: čo je v nich, nie je globálne
	$cak = false;
	$ns  = '';
	foreach ( $t as $i => $x ) {
		$z = is_array( $x ) ? $x[0] : $x;
		if ( '{' === $z || T_CURLY_OPEN === $z || T_DOLLAR_OPEN_CURLY_BRACES === $z ) {
			++$h;
			if ( $cak ) { $v[] = $h; $cak = false; }
			continue;
		}
		if ( '}' === $z ) {
			if ( $v && end( $v ) === $h ) { array_pop( $v ); }
			--$h;
			continue;
		}
		if ( ';' === $z ) { $cak = false; }
		$d = $t[ $i + 1 ] ?? '';
		if ( T_NAMESPACE === $z && is_array( $d ) ) { $ns = $d[1] . '\\'; }
		$m = null;
		if ( T_FUNCTION === $z ) {
			$e = '&' === ( is_array( $d ) ? $d[1] : $d ) ? ( $t[ $i + 2 ] ?? '' ) : $d;
			if ( is_array( $e ) && ! $v && T_USE !== ( is_array( $t[ $i - 1 ] ?? '' ) ? $t[ $i - 1 ][0] : 0 ) ) { $m = 'funkcia ' . strtolower( $ns . $e[1] ); }
			$cak = true;
		} elseif ( in_array( $z, array( T_CLASS, T_INTERFACE, T_TRAIT ), true ) && T_DOUBLE_COLON !== ( is_array( $t[ $i - 1 ] ?? '' ) ? $t[ $i - 1 ][0] : 0 ) ) {
			if ( is_array( $d ) && T_STRING === $d[0] && ! $v ) { $m = 'trieda ' . strtolower( $ns . $d[1] ); }
			$cak = true;
		} elseif ( T_CONST === $z && ! $v && is_array( $d ) ) {
			$m = 'konštanta ' . $ns . $d[1];
		} elseif ( T_STRING === $z && 'define' === strtolower( $x[1] ) && ! $v && '(' === $d && is_array( $t[ $i + 2 ] ?? '' ) && T_CONSTANT_ENCAPSED_STRING === $t[ $i + 2 ][0] ) {
			$m = 'konštanta ' . trim( $t[ $i + 2 ][1], '\'"' );
		}
		// v podmienke, napr. if ( ! function_exists() ), sa druhýkrát nezapíše
		if ( $m && 0 === $h ) {
			++$n;
			$kde[ $m ][] = str_replace( $R . '/', '', $f ) . ':' . ( is_array( $x ) ? $x[2] : 0 );
		}
	}
}
// iné doplnky medzi sebou nerieši (niektoré bežia na inom webe), len zhodu s My Trains
$zle = array_filter( $kde, function ( $k ) { return count( $k ) > 1 && preg_match( '~^(my-trains\.php|includes/)~', $k[0] ); } );
foreach ( $zle as $m => $k ) { echo 'ZLE  ', $m, ': ', implode( ', ', $k ), "\n"; }
echo count( $S ), ' súborov, ', $n, ' názvov, ', $zle ? 'dvojitých ' . count( $zle ) : 'nič dvojité', "\n";
exit( $zle ? 1 : 0 );
