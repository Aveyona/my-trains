<?php
// Doplnok My Planes (hedlajner-my/plugins/my-planes) a poistka v my-trains.php: kto a kedy načíta súbory hry. Každý prípad beží vo vlastnom procese.
// php tools/skusky/my-planes-doplnok.php [cesta k my-planes.php]   (predvolene ../hedlajner-my/plugins/my-planes/my-planes.php)
if ( isset( $argv[2] ) ) {
	list( , $plugin, $volba, $je, $engine ) = $argv; $OPT = $volba ? array( 'mypl_doplnok' => 1 ) : array(); $H = array(); define( 'ABSPATH', '/' );
	function get_option( $k, $d = false ) { global $OPT; return $OPT[ $k ] ?? $d; } function update_option( $k, $v ) { global $OPT; $OPT[ $k ] = $v; }
	function add_action( $k, $f, $p = 10 ) { global $H; $H[ $k ][] = $f; } function register_activation_hook( $s, $f ) {} function plugin_dir_path( $f ) { return dirname( $f ) . '/'; } function current_user_can() { return true; } function is_admin() { return false; }
	$d = sys_get_temp_dir() . '/mypl-' . getmypid() . '/'; mkdir( $d . 'includes', 0777, true ); file_put_contents( $d . 'includes/planes.php', '<?php $GLOBALS["N"] = ( $GLOBALS["N"] ?? 0 ) + 1; function mytn_my_planes_render() {}' );
	if ( $je ) { require $plugin; } // WordPress načíta my-planes skôr než my-trains
	if ( 'nie' !== $engine ) { define( 'MYTN_VERSION', 't' ); define( 'MYTN_DIR', $d ); }
	if ( 'novy' === $engine ) { preg_match( '~function mytn_planes_nacitaj\(\) \{.*?\n\}\nif \( ! get_option\( \'mypl_doplnok\' \) \) \{.*?\n\}~s', file_get_contents( dirname( __DIR__, 2 ) . '/my-trains.php' ), $m ) || exit( 'V my-trains.php chýba poistka' ); eval( $m[0] ); }
	if ( 'stary' === $engine ) { require $d . 'includes/planes.php'; }
	foreach ( $H['plugins_loaded'] ?? array() as $f ) { $f(); } ob_start(); foreach ( $H['admin_notices'] ?? array() as $f ) { $f(); } $o = ob_get_clean();
	echo json_encode( array( $GLOBALS['N'] ?? 0, (int) ! empty( $OPT['mypl_doplnok'] ), (int) ( '' !== $o ) ) ); exit;
}
$P = $argv[1] ?? dirname( __DIR__, 3 ) . '/hedlajner-my/plugins/my-planes/my-planes.php'; is_file( $P ) || exit( "Chýba $P\n" ); $zle = 0;
foreach ( array( // [ čo, voľba, doplnok zapnutý, engine, [ koľkokrát sa hra načítala, voľba potom, upozornenie správcovi ] ]
	array( 'pred oddelením: hra beží z My Trains', 0, 0, 'novy', array( 1, 0, 0 ) ),
	array( 'doplnok zapnutý: načíta ju raz', 1, 1, 'novy', array( 1, 1, 0 ) ),
	array( 'doplnok vypnutý po oddelení: hra nebeží', 1, 0, 'novy', array( 0, 1, 0 ) ),
	array( 'prvé zapnutie bez voľby: nič sa nenačíta dvakrát', 0, 1, 'novy', array( 1, 1, 0 ) ),
	array( 'starý My Trains: hra beží z neho, doplnok upozorní', 1, 1, 'stary', array( 1, 1, 1 ) ),
	array( 'bez My Trains: nič nespadne, doplnok upozorní', 1, 1, 'nie', array( 0, 1, 1 ) ),
) as $q ) { $r = shell_exec( 'php ' . escapeshellarg( __FILE__ ) . ' ' . escapeshellarg( $P ) . " $q[1] $q[2] $q[3] 2>&1" ); $ok = json_encode( $q[4] ) === $r; $zle += ! $ok; echo $ok ? 'ok   ' : 'ZLE  ', $q[0], $ok ? '' : " → $r", "\n"; }
echo $zle ? "$zle chýb\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
