<?php
/**
 * Stránka Ochrana osobných údajov: kto ju vidí, vyznačené miesta, ošetrenie údajov správcu, odkazy v obsahu. php tools/skusky/ochrana.php
 * S priečinkom (php tools/skusky/ochrana.php /tmp/ochrana) uloží návrh aj zverejnenú podobu na snímky, urobí ich ochrana.mjs. Údaje sú vymyslené.
 * NAVST=1 pridá časť o štatistike z includes/navstevnost.php, BEZ_STATS=1 vynechá meranie My Stats.
 */
error_reporting( E_ALL );
ob_start();
define( 'ABSPATH', '/' );
define( 'MYTN_DIR', dirname( __DIR__, 2 ) . '/' );
define( 'MYTN_VERSION', '9.0.0' );
$OPT = array();
$SPRAVCA = false;
function get_option( $k, $d ) { global $OPT; return $OPT ?: $d; }
function current_user_can() { global $SPRAVCA; return $SPRAVCA; }
if ( getenv( 'NAVST' ) ) { function mytn_navst() {} }
function has_action() { return ! getenv( 'BEZ_STATS' ); }
function mytn_url() { return '/'; }
function mytn_novinky_url() { return '/novinky'; }
function mytn_asset( $f ) { return '/assets/' . $f; }
function esc_html( $s ) { return htmlspecialchars( (string) $s, ENT_QUOTES ); }
function esc_attr( $s ) { return esc_html( $s ); }
function esc_url( $s ) { return esc_html( $s ); }
function status_header() {}
require MYTN_DIR . 'includes/ochrana.php';
$zle = 0;
function over( $co, $ok, $x = '' ) { global $zle; $zle += $ok ? 0 : 1; echo $ok ? 'ok   ' : 'ZLE  ', $co, ' ', is_string( $x ) ? $x : json_encode( $x, JSON_UNESCAPED_UNICODE ), "\n"; }
function strana() { ob_start(); $r = mytn_ochrana_cesta( '/ochrana-udajov' ); $h = ob_get_clean(); return $r ? $h : ''; }
over( 'nevyplnenú hráč nevidí a hra na ňu nevedie', '' === strana() && '' === mytn_ochrana_url() );
$SPRAVCA = true;
$navrh = strana();
over( 'správca vidí návrh s vyznačenými miestami', substr_count( $navrh, '<mark>' ) >= 5 && false !== strpos( $navrh, 'noindex' ) && false !== strpos( $navrh, 'Návrh, vidí ho len správca' ) );
over( 'iné adresy nechá tak', ! mytn_ochrana_cesta( '/ochrana-udajovx' ) && ! mytn_ochrana_cesta( '/' ) );
$SPRAVCA = false;
$OPT = array( 'verejna' => '1', 'meno' => '<b>Vzorová</b> firma', 'adresa' => 'Vzorová 1, 000 00 Vzorovce', 'email' => 'vzor@example.com', 'hosting' => '' );
over( 'bez povinného údaja sa nezverejní', '' === strana() && '' === mytn_ochrana_url(), mytn_ochrana_chyba() );
$OPT['hosting'] = 'Vzorový hosting, Slovensko';
over( 'nepovinný údaj môže chýbať', '' !== strana() && false === strpos( strana(), '<mark>' ) );
$OPT['posta'] = 'Vzorová pošta, Slovensko';
$web = strana();
over( 'zverejnená je bez vyznačených miest', '' !== $web && '/ochrana-udajov' === mytn_ochrana_url() && false === strpos( $web, '<mark>' ) && false === strpos( $web, 'noindex' ) );
over( 'údaje správcu sú ošetrené', false !== strpos( $web, '&lt;b&gt;Vzorová' ) && false === strpos( $web, '<b>Vzorová' ) );
preg_match_all( '/href="#([^"]+)"/', $web, $a );
over( 'odkazy v obsahu majú cieľ', ! array_filter( $a[1], fn( $i ) => 1 !== substr_count( $web, ' id="' . $i . '"' ) ), count( $a[1] ) . '' );
$d = new DOMDocument();
libxml_use_internal_errors( true );
$d->loadHTML( '<?xml encoding="utf-8">' . $web );
over( 'značky sú uzavreté', ! array_filter( libxml_get_errors(), fn( $e ) => false === strpos( $e->message, 'invalid' ) ) );
if ( isset( $argv[1] ) ) {
	@mkdir( $argv[1], 0777, true );
	file_put_contents( $argv[1] . '/navrh.html', $navrh );
	file_put_contents( $argv[1] . '/web.html', $web );
}
echo $zle ? "CHYBY: $zle\n" : "bez chýb\n";
exit( $zle ? 1 : 0 );
