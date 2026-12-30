<?php
/** Skúška servera: dvaja hráči nahlásia tú istú zrážku v tej istej chvíli (dva procesy, spoločná databáza v súbore). Spustenie: php tools/skusky/havarie-naraz.php */
require __DIR__ . '/server-zaklad.php';
if ( ! function_exists( 'pcntl_fork' ) ) {
	exit( "Treba PHP s pcntl (Linux).\n" );
}
$teraz = (int) round( microtime( true ) * 1000 );
$POZ   = array( 'x' => 19.3, 'y' => 49.08, 'v' => 12, 'rus' => '350', 'voz' => array( 'BDS' ), 'P' => array( array( 1, 1 ) ), 'e' => 1, 's' => 10, 'd' => 1 );
foreach ( array( 1, 2 ) as $u ) {
	$wpdb->insert( 'wp_mytn_profil', array( 'user_id' => $u, 'xp' => 5000, 'peniaze' => 50000, 'km' => 50, 'misie' => 0, 'druhy' => '{}' ) );
	$wpdb->insert( 'wp_mytn_hraci', array( 'user_id' => $u, 'rezim' => 'online', 'cas' => $teraz, 'data' => json_encode( $POZ ) ) );
}
$f = tempnam( sys_get_temp_dir(), 'mytnhav' );
unlink( $f );
$wpdb->p->exec( 'VACUUM INTO ' . $wpdb->p->quote( $f ) );

/** Pripojenie k spoločnej databáze, zámok napodobní flock. Pred každým zápisom nehody chvíľu počká, aby sa hlásenia naozaj prekryli. */
class DBN extends DB {
	public $pred = 0;
	function __construct( $f ) {
		$this->p = new PDO( "sqlite:$f" );
		$this->p->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION );
		$this->p->exec( 'PRAGMA busy_timeout = 5000' );
		$z = array();
		$this->p->sqliteCreateFunction( 'GREATEST', 'max' );
		$this->p->sqliteCreateFunction( 'IF', fn( $a, $b, $c ) => $a ? $b : $c );
		$this->p->sqliteCreateFunction( 'GET_LOCK', function ( $k ) use ( &$z, $f ) { $z[ $k ] = fopen( "$f.$k", 'c' ); return (int) flock( $z[ $k ], LOCK_EX ); } );
		$this->p->sqliteCreateFunction( 'RELEASE_LOCK', function ( $k ) use ( &$z ) { fclose( $z[ $k ] ); unset( $z[ $k ] ); return 1; } );
	}
	function insert( $t, $d ) { if ( str_ends_with( $t, 'mytn_havarie' ) ) { usleep( $this->pred ); } return parent::insert( $t, $d ); }
}
$hlas = function ( $u, $svedok = false ) use ( $POZ, $teraz ) {
	$uc = fn( $id ) => array( 'typ' => 'hrac', 'id' => $id, 'cislo' => 'Os ' . $id, 'v' => 12, 'naraza' => 1 === $id, 'brzdil' => true );
	return mytn_hav_nahlas( $u, array( 'z' => array( 'typ' => 'zozadu', 'sila' => 0.6, 'x' => 19.3, 'y' => 49.08, 'poz' => $POZ, 'ja' => $uc( $u ), 'iny' => $uc( 3 - $u ) ) ), $teraz, $svedok );
};
/** Spustí hlásenia naraz, každé vo vlastnom procese. */
$naraz = function ( $kto ) use ( $f, $hlas ) {
	$start = microtime( true ) + 0.1;
	foreach ( $kto as $k ) {
		if ( ! pcntl_fork() ) {
			$GLOBALS['wpdb']       = new DBN( $f );
			$GLOBALS['wpdb']->pred = 300000;
			time_sleep_until( $start );
			$hlas( ...$k );
			posix_kill( getmypid(), SIGKILL );
		}
	}
	while ( pcntl_wait( $s ) > 0 );
	$GLOBALS['wpdb'] = new DBN( $f );
};
$stav = fn() => array_map( fn( $r ) => array_column( json_decode( $r->data, true )['hraci'], 'hlasil' ), $GLOBALS['wpdb']->get_results( 'SELECT data FROM wp_mytn_havarie' ) );

$naraz( array( array( 1 ), array( 2 ) ) );
over( 'obaja naraz: jeden záznam, v ňom hlásenia oboch', array( array( true, true ) ), $stav() );
$id = (int) $wpdb->get_var( 'SELECT id FROM wp_mytn_havarie' );
foreach ( array( 1, 2 ) as $u ) {
	foreach ( $wpdb->get_col( 'SELECT id FROM wp_mytn_havarie' ) as $i ) {
		$v[ $u ] = mytn_hav_vysetri( $u, (int) $i, $teraz + 100 );
	}
}
over( 'každému sa ráta jedna nehoda', array( 1, 1 ), array( $v[1]['profil']['havarie'], $v[2]['profil']['havarie'] ) );
over( 'hlásenie po vyšetrení nový záznam nezaloží', 1, ( function () use ( $hlas, $wpdb ) { $hlas( 2 ); return (int) $wpdb->get_var( 'SELECT COUNT(*) FROM wp_mytn_havarie' ); } )() );

$wpdb->query( 'DELETE FROM wp_mytn_havarie' );
$naraz( array( array( 1 ), array( 1 ) ) );
over( 'to isté hlásenie poslané dvakrát', array( array( true, false ) ), $stav() );

$wpdb->query( 'DELETE FROM wp_mytn_havarie' );
$hlas( 1 );
$hlas( 2, true );
over( 'rozhodca nenahradí hlásenie druhého hráča', array( array( true, false ) ), $stav() );
$hlas( 2 );
over( 'druhý sa potom pridá sám', array( array( true, true ) ), $stav() );
array_map( 'unlink', glob( "$f*" ) );
echo $zle ? "ZLE: $zle\n" : "všetko ok\n";
exit( $zle ? 1 : 0 );
