<?php
// Výmena kľúča tabuliek podnikov na skutočnej MariaDB/MySQL: doterajší majitelia ostanú a pribudne druhý. DB="mysql:unix_socket=/tmp/db.sock;dbname=test" php tools/skusky/priemysel-tabulka.php (prázdna skúšobná databáza, tabuľky wp_mytn_priemysel* zmaže)
require __DIR__ . '/server-zaklad.php';
$pdo = new PDO( getenv( 'DB' ), getenv( 'DB_USER' ) ?: 'root', getenv( 'DB_HESLO' ) ?: '' );
$pdo->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION );
class MY extends DB { function query( $q ) { return $this->p->exec( $q ); } function get_results( $q ) { return $this->p->query( $q )->fetchAll( PDO::FETCH_OBJ ); } }
$wpdb = ( new ReflectionClass( 'MY' ) )->newInstanceWithoutConstructor(); $wpdb->p = $pdo; $wpdb->prefix = 'wp_';
$t = mytn_prm_tab(); $pdo->exec( "DROP TABLE IF EXISTS $t, {$t}_jazdy" );
$pdo->exec( "CREATE TABLE $t (podnik varchar(30) NOT NULL, user_id bigint(20) unsigned NOT NULL, plat int(11) NOT NULL DEFAULT 0, cas bigint(20) unsigned NOT NULL DEFAULT 0, od bigint(20) unsigned NOT NULL DEFAULT 0, zar bigint(20) NOT NULL DEFAULT 0, vlaky int(11) NOT NULL DEFAULT 0, PRIMARY KEY (podnik), KEY hrac (user_id))" );
$pdo->exec( "CREATE TABLE {$t}_jazdy (misia bigint(20) unsigned NOT NULL, podnik varchar(30) NOT NULL, user_id bigint(20) unsigned NOT NULL, kto bigint(20) unsigned NOT NULL, cas bigint(20) unsigned NOT NULL, eur int(11) NOT NULL DEFAULT 0, PRIMARY KEY (misia,podnik), KEY podnik (podnik,cas))" );
$pdo->exec( "INSERT INTO $t VALUES ('ladce',7,250000,100,50,6000,2),('zirany',8,100000,200,60,0,0)" ); $pdo->exec( "INSERT INTO {$t}_jazdy VALUES (5,'ladce',7,9,120,6000)" );
$vs = fn() => array( $wpdb->get_results( "SELECT * FROM $t WHERE user_id < 9 ORDER BY podnik" ), $wpdb->get_results( "SELECT * FROM {$t}_jazdy" ) );
$kl = fn( $x ) => implode( ',', array_column( $wpdb->get_results( "SHOW INDEX FROM $x WHERE Key_name = 'PRIMARY'" ), 'Column_name' ) );
$pred = $vs(); foreach ( array( 1, 2 ) as $i ) { mytn_prm_kluc( $t, 'podnik,user_id' ); mytn_prm_kluc( $t . '_jazdy', 'misia,podnik,user_id' ); } // druhýkrát nesmie urobiť nič
over( 'nové kľúče', array( 'podnik,user_id', 'misia,podnik,user_id' ), array( $kl( $t ), $kl( $t . '_jazdy' ) ) );
over( 'doterajší majitelia a jazdy bez zmeny', true, $pred == $vs() );
over( 'pribudne druhý majiteľ, ten istý dvakrát nie', array( 1, 0, 2 ), array( $pdo->exec( "INSERT IGNORE INTO $t (podnik, user_id) VALUES ('ladce', 9)" ), $pdo->exec( "INSERT IGNORE INTO $t (podnik, user_id) VALUES ('ladce', 9)" ), count( mytn_prm_riadky( 'ladce' )['ladce'] ) ) );
$pdo->exec( "DROP TABLE $t, {$t}_jazdy" ); echo $zle ? "CHYBY: $zle\n" : "všetko v poriadku\n"; exit( $zle ? 1 : 0 );
