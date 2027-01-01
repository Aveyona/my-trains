<?php
/**
 * My Trains, administrácia: kontrola tabuliek hry na stránke Prehľad. Len číta, nič neopravuje.
 * Očakávané stĺpce sa berú priamo z príkazov dbDelta v kóde nahratej verzie, nový stĺpec sem teda netreba dopisovať.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Čo majú tabuľky obsahovať podľa kódu: array( tabuľky => array( stĺpec => dĺžka textu alebo 0 ), miesta, ktorým kontrola nerozumie ). */
function mytn_tab_ocakavane() {
	global $wpdb;
	$T    = array();
	$zle  = array();
	$meno = function ( $f, $arg = '' ) { // funkcia, ktorá vracia názov tabuľky
		return preg_match( '/^mytn_(\w+_tab|table)$/', $f ) && function_exists( $f ) ? ( '' === $arg ? $f() : $f( $arg ) ) : '';
	};
	foreach ( (array) glob( MYTN_DIR . 'includes/*.php' ) as $subor ) {
		$k = (string) file_get_contents( $subor ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		preg_match_all( '/\bdbDelta\(/', $k, $D, PREG_OFFSET_CAPTURE );
		foreach ( __FILE__ === realpath( $subor ) ? array() : $D[0] as $d ) {
			$t = '';
			if ( preg_match( '/\GdbDelta\(\s*[\'"]CREATE TABLE (?:\{\$(?:wpdb->prefix|p)\}((?:mytn|mypl)_\w+)|(?:\$t|\{\$t\})(\w*)|\' \. (\w+)\((?: \'(\w+)\' )?\) \. ") \(\r?\n(.*?)\r?\n\)/s', $k, $m, 0, $d[1] ) ) {
				if ( $m[1] ) {
					$t = $wpdb->prefix . $m[1];
				} elseif ( $m[3] ) {
					$t = $meno( $m[3], $m[4] );
				} elseif ( preg_match_all( '/\$t\s*=\s*(\w+)\(\);/', substr( $k, 0, $d[1] ), $f ) ) {
					$t = $meno( end( $f[1] ) );
					$t = $t ? $t . $m[2] : '';
				}
			}
			if ( ! $t ) {
				$zle[] = basename( $subor ) . ':' . ( 1 + substr_count( $k, "\n", 0, $d[1] ) );
				continue;
			}
			foreach ( preg_split( '/\r?\n/', $m[5] ) as $r ) {
				if ( preg_match( '/^\s*`?(\w+)`?\s+\w+(?:\((\d+)\))?/', $r, $s ) && ! in_array( strtoupper( $s[1] ), array( 'PRIMARY', 'KEY', 'UNIQUE', 'INDEX' ), true ) ) {
					$T[ $t ][ $s[1] ] = preg_match( '/^\s*\S+\s+(var)?char\(/i', $r ) ? (int) $s[2] : 0;
				}
			}
		}
	}
	ksort( $T );
	return array( $T, $zle );
}

/** Porovná očakávané tabuľky so skutočnými: array( vety o tom, čo chýba, počet tabuliek, počet stĺpcov ). */
function mytn_tab_kontrola() {
	global $wpdb;
	list( $T, $zle ) = mytn_tab_ocakavane();
	$mam  = array();
	$vety = array();
	$r    = $wpdb->get_results( $wpdb->prepare( 'SELECT TABLE_NAME AS t, COLUMN_NAME AS s, CHARACTER_MAXIMUM_LENGTH AS d FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND ( TABLE_NAME LIKE %s OR TABLE_NAME LIKE %s )', $wpdb->esc_like( $wpdb->prefix . 'mytn_' ) . '%', $wpdb->esc_like( $wpdb->prefix . 'mypl_' ) . '%' ) ); // phpcs:ignore WordPress.DB
	if ( $wpdb->last_error || ! $r ) {
		return array( array( 'Zoznam stĺpcov sa z databázy nepodarilo prečítať, kontrola neprebehla.' ), 0, 0 );
	}
	foreach ( $r as $q ) {
		$mam[ strtolower( $q->t ) ][ strtolower( $q->s ) ] = (int) $q->d;
	}
	$n = 0;
	foreach ( $T as $t => $S ) {
		$je = $mam[ strtolower( $t ) ] ?? null;
		$n += count( $S );
		if ( ! $je ) {
			$vety[] = "Chýba celá tabuľka $t.";
			continue;
		}
		foreach ( $S as $s => $dl ) {
			$a = $je[ strtolower( $s ) ] ?? null;
			if ( null === $a ) {
				$vety[] = "V tabuľke $t chýba stĺpec $s.";
			} elseif ( $dl && $a && $a < $dl ) {
				$vety[] = "V tabuľke $t je stĺpec $s krátky: má miesto na $a znakov, treba $dl.";
			}
		}
	}
	foreach ( $zle as $z ) {
		$vety[] = "Tabuľku zapísanú v súbore $z kontrola nevie prečítať.";
	}
	return array( $vety, count( $T ), $n );
}

/** Karta na stránke Prehľad. */
function mytn_tabulky_form() {
	list( $vety, $t, $s ) = mytn_tab_kontrola();
	$ver = (string) get_option( 'mytn_db' );
	?>
	<div class="card" style="max-width:900px" id="mytn-tabulky">
		<h2>Tabuľky hry</h2>
		<?php if ( $vety ) : ?>
			<p style="color:#b32d2e"><b>Niečo chýba (<?php echo count( $vety ); ?>):</b></p>
			<ul style="list-style:disc;margin-left:20px"><?php foreach ( $vety as $v ) : ?><li><?php echo esc_html( $v ); ?></li><?php endforeach; ?></ul>
		<?php else : ?>
			<p><b style="color:#00713a">Nič nechýba.</b> Skontrolovaných tabuliek je <?php echo (int) $t; ?>, stĺpcov spolu <?php echo (int) $s; ?>.</p>
		<?php endif; ?>
		<p class="description">Porovnáva stĺpce, ktoré potrebuje verzia <?php echo esc_html( MYTN_VERSION ); ?>, so skutočnou databázou. Len číta, nič nemení. <?php echo esc_html( MYTN_DB_VERSION . '-' . MYTN_VERSION === $ver ? 'Doplnenie tabuliek po nahratí tejto verzie prebehlo.' : 'Doplnenie tabuliek po nahratí tejto verzie ešte neprebehlo, spustí sa pri najbližšom otvorení webu.' ); ?></p>
	</div>
	<?php
}
