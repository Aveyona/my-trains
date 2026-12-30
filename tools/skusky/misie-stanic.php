<?php
/** Zoznam misií podľa staníc (includes/misie-stanic.php): podmienka s podielom, úroveň, neznáma stanica a doplnenie z iných častí. php tools/skusky/misie-stanic.php */
$PRIDAJ = array();
function apply_filters( $k, $v ) { return 'mytn_misie_stanic' === $k ? array_merge( $v, $GLOBALS['PRIDAJ'] ) : $v; }
require __DIR__ . '/server-zaklad.php';
$m = fn( $st, $u = 1, $zap = 1 ) => array( 'nazov' => 'Misia', 'druh' => 'osobak', 'zap' => $zap, 'zac' => $st, 'ciel' => 'Vrútky', 't' => 'x', 'eur' => 1000, 'xp' => 100, 'opak' => 'vzdy', 'uroven' => $u );
$H = array( 'hjedna' => $m( 'Ružomberok' ), 'hdva' => $m( 'Ružomberok', 9 ), 'hvyp' => $m( 'Ružomberok', 1, 0 ), 'hbez' => $m( '' ), 'hkarci1' => $m( 'Čierny Balog' ) );
$OPT['mytn_misie_moje'] = array( 'hlavne' => $H );
$V = fn() => array_map( fn( $r ) => array( $r['st'], $r['id'], $r['ok'], $r['hl'] ), mytn_misie_stanic_cfg( 1 ) );
$je = mytn_misie_st( 'Čierny Balog' );
over( 'bez podielu', array_merge( $je ? array( array( 'Čierny Balog', 'hkarci1', false, 1 ) ) : array(), array( array( 'Ružomberok', 'hjedna', true, 0 ), array( 'Ružomberok', 'hdva', false, 0 ) ) ), $V() );
over( 'neznáma stanica tam nie je', false, mytn_misie_st( 'Kdesi' ) );
$PRIDAJ = array( array( 'st' => 'Ružomberok', 'n' => 'Herňa', 'kto' => '', 'kde' => 'Môj biznis', 'm' => array( array( 'id' => 'herna', 'n' => 'Herňa', 'eur' => null ) ) ), array( 'st' => 'Kdesi', 'n' => 'x', 'm' => array( array( 'id' => 'y', 'n' => 'y' ) ) ), array( 'st' => 'Vrútky', 'n' => 'prázdna', 'm' => array() ) );
$r = array_values( array_filter( mytn_misie_stanic_cfg( 1 ), fn( $q ) => 'Ružomberok' === $q['st'] || in_array( $q['st'], array( 'Kdesi', 'Vrútky' ), true ) ) );
over( 'iná časť pridá svoje', array( 'herna', true, 1, null, 1 ), array( $r[0]['id'], $r[0]['ok'], $r[0]['hraci'], $r[0]['eur'], $r[0]['hl'] ) );
over( 'neznáme a prázdne sa vynechajú', 3, count( $r ) );
over( 'druh misie: úroveň nestačí, podiel áno', array( 'zakladna', 'zakladna', 'specialna', 'zakladna' ), array( mytn_misia_typ( 'hjedna' ), mytn_misia_typ( 'hdva' ), mytn_misia_typ( 'hkarci1' ), $r[0]['typ'] ) );
$PRIDAJ = array( array( 'st' => 'Vrútky', 'n' => 'Iná podmienka', 'typ' => 'specialna', 'pod' => 'Najprv niečo sprav.', 'm' => array( array( 'id' => 'ina', 'n' => 'Iná' ) ) ) );
$q = array_column( mytn_misie_stanic_cfg( 1 ), null, 'id' )['ina'];
over( 'iná podmienka než podiel', array( 'specialna', false, 'Najprv niečo sprav.' ), array( $q['typ'], $q['ok'], $q['pod'] ) );
over( 'odmena podľa obtiažnosti', array( 1000, 5000 ), $r[1]['eur'] );
echo $zle ? "Nesedí: $zle\n" : "Všetko sedí\n";
exit( $zle ? 1 : 0 );
