<?php
/** Skúška: serveru premávky sa nové údaje ohlásia až so zmenou čísla verzie hry. Číslo verzie je konštanta, preto každý krok beží zvlášť. Spustenie: php tools/skusky/server-udaje.php */
if ( isset( $argv[2] ) ) {
	list( , $d, $ver, $cas ) = $argv;
	define( 'ABSPATH', '/' );
	define( 'MYTN_DIR', "$d/" );
	define( 'MYTN_VERSION', $ver );
	define( 'WP_CONTENT_DIR', $d );
	function get_option( $k, $x = false ) { global $d; $o = is_file( "$d/o" ) ? unserialize( file_get_contents( "$d/o" ) ) : array(); return $o[ $k ] ?? $x; }
	function update_option( $k, $v ) { global $d; $o = is_file( "$d/o" ) ? unserialize( file_get_contents( "$d/o" ) ) : array(); $o[ $k ] = $v; file_put_contents( "$d/o", serialize( $o ) ); }
	require __DIR__ . '/../../includes/server.php';
	if ( (int) $cas ) { $o = get_option( 'mytn_server_vydane' ); $o[2] -= (int) $cas; $o[4] -= (int) $cas; update_option( 'mytn_server_vydane', $o ); }
	echo mytn_server_vydane() . ' ' . mytn_server_hash();
	exit;
}
$d = sys_get_temp_dir() . '/mytn-udaje-' . getmypid();
mkdir( "$d/assets", 0777, true );
$pis = function ( $n, $t ) use ( $d ) { file_put_contents( "$d/assets/$n.json", $t ); };
$krok = function ( $ver, $cas = 0 ) use ( $d ) { return explode( ' ', shell_exec( PHP_BINARY . ' ' . escapeshellarg( __FILE__ ) . ' ' . escapeshellarg( $d ) . ' ' . $ver . ' ' . $cas ) ); };
$zle = 0;
$over = function ( $n, $ok ) use ( &$zle ) { echo $ok ? 'ok   ' : 'ZLE  ', $n, "\n"; $zle += $ok ? 0 : 1; };
foreach ( array( 'grafikon', 'trate', 'zastavenia' ) as $n ) { $pis( $n, "$n 1" ); }
$a = $krok( '0.9.0' );
$over( 'prvé spustenie hlási súčasné údaje', 16 === strlen( $a[0] ) && $a[0] === $a[1] );
$h = array();
foreach ( array( 'grafikon', 'trate', 'zastavenia' ) as $n ) {
	$pis( $n, "$n novšie" );
	$b = $krok( '0.9.0' );
	$over( "nahratý $n, číslo verzie ešte staré: serveru doterajší odtlačok, hre skutočný", $b[0] === $a[0] && $b[1] !== $a[0] );
}
$c = $krok( '0.10.0' );
$over( 'nová verzia: serveru nový odtlačok', $c[0] === $b[1] && $c[0] === $c[1] );
$over( 'oneskorená požiadavka starej verzie ho nevráti', $krok( '0.9.0' )[0] === $c[0] && $krok( '0.10.0' )[0] === $c[0] );
$e = $krok( '0.11.0' );
$over( 'vydanie bez zmeny údajov nič nemení', $e[0] === $c[0] );
$pis( 'trate', 'oprava bez verzie' );
$over( 'údaje bez zmeny verzie najprv čakajú', $krok( '0.11.0' )[0] === $c[0] && $krok( '0.11.0', 1000 )[0] === $c[0] );
$f = $krok( '0.11.0', 1000 );
$over( 'po pol hodine sa pošlú aj tak', $f[0] === $f[1] && $f[0] !== $c[0] );
$pis( 'trate', 'návrat' );
$g = $krok( '0.10.0', 300 );
$over( 'návrat k staršej verzii platí', $g[0] === $g[1] && $g[0] !== $f[0] );
array_map( 'unlink', array_merge( glob( "$d/assets/*" ), array( "$d/o" ) ) );
rmdir( "$d/assets" );
rmdir( $d );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
