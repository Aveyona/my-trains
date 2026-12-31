<?php
/** Skúška servera: posunová misia pre dvoch (vlastník stanice stavia cestu, druhý posunuje). Spustenie: php tools/skusky/posun-dvaja.php */
require __DIR__ . '/server-zaklad.php';
require_once MYTN_DIR . 'includes/posun-dvaja.php';
mytn_pd_install();
$wpdb->query( 'CREATE UNIQUE INDEX pdk ON wp_mytn_posun_dvaja (kluc)' );
$now = 1798700000000;
function podiel( $st, $u ) { global $wpdb; $wpdb->query( 'DELETE FROM wp_mytn_podiely' ); if ( $u ) { $wpdb->insert( 'wp_mytn_podiely', array( 'st' => $st, 'c' => 1, 'user_id' => $u ) ); } }
podiel( 'Ružomberok', 1 );
function akt( $u, $a, $b = array() ) { $r = mytn_pd_rest( $u, array( 'akcia' => $a ) + $b, $GLOBALS['now'] ); return is_wp_error( $r ) ? $r->m : $r; }
function txt( $r ) { return is_array( $r ) ? '' : $r; }
function poloha( $v = 0, $posun = 0 ) { global $wpdb, $now; foreach ( mytn_stanice_siet() as $s ) { if ( 'Ružomberok' === $s[0] ) { $wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => 2, 'data' => wp_json_encode( array( 'x' => $s[1] / 1e7 + $posun, 'y' => $s[2] / 1e7, 'v' => $v, 'stoji' => -1 ) ), 'cas' => $now, 'rezim' => 'online' ) ); } } }
function peniaze( $u ) { global $wpdb; return (int) $wpdb->get_var( "SELECT peniaze FROM wp_mytn_profil WHERE user_id = $u" ); }
function pozvi() { global $wpdb; akt( 1, 'pdpozvi', array( 'komu' => 2, 'st' => 'Ružomberok' ) ); return (int) $wpdb->get_var( "SELECT MAX(id) FROM wp_mytn_spravy WHERE typ = 'pdpozvi'" ); }
const SW = array( array( 11, 7 ), array( 13, 9 ) );
function zahraj() { global $now; for ( $i = 0; $i < 2; $i++ ) { poloha(); akt( 2, 'pdziadaj', array( 'i' => $i, 'sw' => SW ) ); akt( 1, 'pdcesta', array( 'i' => $i, 'sw' => SW ) ); $now += 20000; poloha(); $r = akt( 2, 'pdkrok', array( 'i' => $i ) ); } return $r; }

$m = mytn_pd_misie();
over( 'misií v súbore', 10, count( $m ) );
over( 'každá stanica je v sieti', array(), array_values( array_diff( array_map( 'mytn_pd_st', array_keys( $m ) ), array_column( mytn_stanice_siet(), 0 ) ) ) );
over( 'kroky a vozne má každá misia', 8, count( array_filter( $m, fn( $q ) => count( $q['K'] ) >= 4 && count( $q['S'] ) >= 1 ) ) );
over( 'odmeny schválené majiteľom', array( 6000, 8000, 10000, 13000, 16000, 25000, 3500, 5000, 3000, 5000 ), array_values( array_column( $m, 'eur' ) ) );
// úloha sa v skúške skráti na dva kroky
$GLOBALS['mytn_pd_skuska'] = array( 'Ružomberok' => array( 'K' => array( array( 'a' => 'vezmi', 'e' => 1, 'n' => 2, 't' => 'x' ), array( 'a' => 'odstav', 'e' => 2, 'n' => 2, 'do' => 600, 't' => 'y' ) ) ) + $m['Ružomberok'] ) + $m;

over( 'ponuka ukáže vlastnú stanicu', array( 'Ružomberok' ), array_column( array_filter( akt( 1, 'pdzoznam' )['misie'], fn( $q ) => $q['moja'] && ! $q['sam'] && ! $q['volna'] ), 'st' ) );
over( 'kto stanicu nevlastní, nepozve', true, str_contains( txt( akt( 2, 'pdpozvi', array( 'komu' => 1, 'st' => 'Ružomberok' ) ) ), 'musí vlastniť podiel' ) );
over( 'stanica bez misie', 'V tejto stanici spoločný posun nie je.', txt( akt( 1, 'pdpozvi', array( 'komu' => 2, 'st' => 'Žilina' ) ) ) );
over( 'sám seba nepozve', 'Tohto hráča nemožno pozvať.', txt( akt( 1, 'pdpozvi', array( 'komu' => 1, 'st' => 'Ružomberok' ) ) ) );
$id = pozvi();
over( 'druhá pozvánka hneď neodíde', 'Pozvánka už odišla, počkaj na odpoveď.', txt( akt( 1, 'pdpozvi', array( 'komu' => 2, 'st' => 'Ružomberok' ) ) ) );
over( 'cudzí pozvánku neprijme', 'Pozvánka už neplatí.', txt( akt( 3, 'pdano', array( 'pozvanka' => $id ) ) ) );
$r = akt( 2, 'pdano', array( 'pozvanka' => $id ) );
over( 'prijatie: kto pozval, je výhybkár', array( 1, 1, 'Ružomberok' ), array( $r['pd']['posunovac'], $r['pd']['s'], $r['pd']['st'] ) );
over( 'výhybkár má tú istú misiu', array( 0, 2, $r['pd']['id'] ), ( fn( $q ) => array( $q['posunovac'], $q['s'], $q['id'] ) )( akt( 1, 'pdstav' )['pd'] ) );
over( 'pozvánka platí raz', 'Pozvánka už neplatí.', txt( akt( 2, 'pdano', array( 'pozvanka' => $id ) ) ) );

poloha();
over( 'cestu si nepýta výhybkár', 'Toto robí posunovač.', txt( akt( 1, 'pdziadaj', array( 'i' => 0 ) ) ) );
over( 'cesta sa nestavia bez žiadosti', 'Posunovač si cestu ešte nevypýtal.', txt( akt( 1, 'pdcesta', array( 'i' => 0 ) ) ) );
over( 'krok bez cesty neplatí', 'Cesta ešte nie je postavená.', txt( akt( 2, 'pdkrok', array( 'i' => 0 ) ) ) );
over( 'žiadosť', 1, akt( 2, 'pdziadaj', array( 'i' => 0, 'sw' => SW ) )['pd']['f'] );
over( 'cestu si nepostaví posunovač', 'Cestu stavia výhybkár.', txt( akt( 2, 'pdcesta', array( 'i' => 0, 'sw' => SW ) ) ) );
over( 'zle postavená výhybka', 'Niektorá výhybka ešte nevedie správne.', txt( akt( 1, 'pdcesta', array( 'i' => 0, 'sw' => array( array( 11, 7 ), array( 13, 8 ) ) ) ) ) );
over( 'dobre postavená cesta', 2, akt( 1, 'pdcesta', array( 'i' => 0, 'sw' => SW ) )['pd']['f'] );
over( 'príliš rýchlo', 'Príliš rýchlo, skús to znova.', txt( akt( 2, 'pdkrok', array( 'i' => 0 ) ) ) );
$now += 20000; poloha();
over( 'pri úvrati sa pýta ďalšia cesta', array( 0, 1 ), ( fn( $q ) => array( $q['i'], $q['f'] ) )( akt( 2, 'pdziadaj', array( 'i' => 0, 'sw' => array( array( 11, 8 ) ) ) )['pd'] ) );
akt( 1, 'pdcesta', array( 'i' => 0, 'sw' => array( array( 11, 8 ) ) ) );
poloha( 3 ); over( 'počas jazdy krok neplatí', 'Najprv zastav.', txt( akt( 2, 'pdkrok', array( 'i' => 0 ) ) ) );
poloha( 0, 0.2 ); over( 'ďaleko od stanice krok neplatí', 'Rušeň nie je v stanici Ružomberok.', txt( akt( 2, 'pdkrok', array( 'i' => 0 ) ) ) );
poloha(); over( 'krok je hotový', array( 1, 0 ), ( fn( $q ) => array( $q['i'], $q['f'] ) )( akt( 2, 'pdkrok', array( 'i' => 0 ) )['pd'] ) );
over( 'ten istý krok druhýkrát', 'Tento krok je už hotový.', txt( akt( 2, 'pdkrok', array( 'i' => 0 ) ) ) );
akt( 2, 'pdstav', array( 'tu' => array( array( 5, 1 ), 'x', array( 'a', 2 ) ) ) );
over( 'výhybkár vidí koľaje posunovača', array( array( 5, 1 ) ), akt( 1, 'pdstav' )['pd']['tu'] );

$r = akt( 2, 'pdchyba', array( 'typ' => 'naraz' ) );
over( 'chyba ukončí misiu obom bez odmeny', array( null, null, 0, 0 ), array( akt( 1, 'pdstav' )['pd'], akt( 2, 'pdstav' )['pd'], peniaze( 1 ), peniaze( 2 ) ) );
over( 'dôvod príde aj druhému', 'Tvrdý náraz do vozňov. K vozňom sa ide najviac 5 km/h.', $wpdb->get_var( "SELECT text FROM wp_mytn_spravy WHERE typ = 'pdkoniec' AND komu = 1 ORDER BY id DESC" ) );

function hra() { global $now; $now += 40000; $id = pozvi(); $r = akt( 2, 'pdano', array( 'pozvanka' => $id ) ); return is_array( $r ) ? zahraj() : $r; }
mytn_profil_zaloz( 1 ); mytn_profil_zaloz( 2 ); $p1 = peniaze( 1 ); $p2 = peniaze( 2 );
update_user_meta( 1, 'mytn_vypravca', 'ok' );
$k1 = mytn_pd_kurz( 1, false ); $k2 = mytn_pd_kurz( 2, true );
$r = hra();
over( 'odmena: bez kurzu 6 000 €, s kurzom dvojnásobok, každý podľa seba', array( $k2 ? 12000 : 6000, $k1 ? 12000 : 6000 ), array( peniaze( 2 ) - $p2, peniaze( 1 ) - $p1 ) );
over( 'karta ukáže aj sumu s kurzom', array( 12000, 1200 ), array( $r['hotovo']['eurk'], $r['hotovo']['xpk'] ) );
over( 'v ten istý deň druhá odmena nie je', true, str_contains( txt( akt( 1, 'pdpozvi', array( 'komu' => 2, 'st' => 'Ružomberok' ) ) ), 'dnes už dostal' ) );
$now += 86400000; $r = hra(); over( 'na druhý deň áno', true, is_array( $r ) && $r['hotovo']['eur'] > 0 );
$now += 86400000; $id = pozvi(); podiel( '', 0 ); over( 'po predaji podielu sa nezačne', 'Výhybkár už v tejto stanici podiel nemá.', txt( akt( 2, 'pdano', array( 'pozvanka' => $id ) ) ) );
podiel( 'Ružomberok', 1 ); $now += 40000; $id = pozvi(); akt( 2, 'pdano', array( 'pozvanka' => $id ) );
$P = peniaze( 1 ); foreach ( array( 0, 1 ) as $i ) { $now += $i ? 700000 : 20000; poloha(); akt( 2, 'pdziadaj', array( 'i' => $i ) ); akt( 1, 'pdcesta', array( 'i' => $i ) ); $now += 20000; poloha(); $r = akt( 2, 'pdkrok', array( 'i' => $i ) ); }
over( 'neskoro uvoľnená koľaj ukončí misiu', array( 'Koľaj nebola uvoľnená včas.', 0 ), array( $r['preco'], peniaze( 1 ) - $P ) );
// misia pre jedného v Košiciach a zvážny pahorok pre dvoch
$S = 'Košice: Hornád'; $H = 'Košice: pahorok';
$GLOBALS['mytn_pd_skuska'] = array( $S => array( 'K' => array( array( 'a' => 'vezmi', 'e' => 1, 'n' => 1, 't' => 'x' ), array( 'a' => 'odstav', 'e' => 2, 'n' => 1, 't' => 'y' ) ) ) + $m[ $S ], $H => array( 'K' => array( array( 'a' => 'vezmi', 'e' => 1, 'n' => 1, 't' => 'x' ), array( 'a' => 'pusti', 'e' => 2, 'n' => 1, 't' => 'y' ) ) ) + $m[ $H ] ) + $m;
function kosice( $u ) { global $wpdb, $now; foreach ( mytn_stanice_siet() as $s ) { if ( 'Košice' === $s[0] ) { $wpdb->replace( 'wp_mytn_hraci', array( 'user_id' => $u, 'data' => wp_json_encode( array( 'x' => $s[1] / 1e7, 'y' => $s[2] / 1e7, 'v' => 0, 'stoji' => -1 ) ), 'cas' => $now, 'rezim' => 'online' ) ); } } }
podiel( '', 0 ); $now += 86400000;
over( 'bez areálu sa v Košiciach nezačne', true, false !== strpos( txt( akt( 2, 'pdsam', array( 'st' => $S ) ) ), 'Misiu odomkne kúpa' ) );
podnik( 'kosice-hornad', 1 ); podnik( 'kosice-hornad', 2 );
over( 'misia pre jedného sa nedá poslať ako pozvánka', 'V tejto stanici spoločný posun nie je.', txt( akt( 1, 'pdpozvi', array( 'komu' => 2, 'st' => $S ) ) ) );
over( 'misia pre dvoch sa nedá začať sám', 'Takúto misiu server nepozná.', txt( akt( 2, 'pdsam', array( 'st' => $H ) ) ) );
$r = akt( 2, 'pdsam', array( 'st' => $S ) );
over( 'sám: rušeň dostane hneď aj s cestou, bez podielu', array( 1, 2, 'Košice', 1 ), array( $r['pd']['posunovac'], $r['pd']['f'], $r['pd']['st'], $r['pd']['sam'] ) );
over( 'sám: druhá misia naraz nejde', 'Už máš rozohranú inú misiu.', txt( akt( 2, 'pdsam', array( 'st' => $S ) ) ) );
$P = peniaze( 2 ); foreach ( array( 0, 1 ) as $i ) { $now += 20000; kosice( 2 ); $r = akt( 2, 'pdkrok', array( 'i' => $i ) ); }
over( 'sám: pevná odmena raz', array( 3500, 3500 ), array( $r['hotovo']['eur'], peniaze( 2 ) - $P ) );
akt( 2, 'pdsam', array( 'st' => $S ) ); foreach ( array( 0, 1 ) as $i ) { $now += 20000; kosice( 2 ); $r = akt( 2, 'pdkrok', array( 'i' => $i ) ); }
over( 'sám: v ten istý deň znova bez odmeny', array( 0, 3500 ), array( $r['hotovo']['eur'], peniaze( 2 ) - $P ) );
$now += 86400000; akt( 1, 'pdpozvi', array( 'komu' => 2, 'st' => $H ) ); $r = akt( 2, 'pdano', array( 'pozvanka' => (int) $wpdb->get_var( "SELECT MAX(id) FROM wp_mytn_spravy WHERE typ = 'pdpozvi'" ) ) );
over( 'pahorok: pozve aj hráč bez podielu, je noc', array( 'Košice', 1 ), array( $r['pd']['st'] ?? $r, $r['pd']['noc'] ?? 0 ) );
$p1 = peniaze( 1 ); $p2 = peniaze( 2 ); foreach ( array( 0, 1 ) as $i ) { kosice( 2 ); akt( 2, 'pdziadaj', array( 'i' => $i, 'sw' => SW ) ); if ( $i ) { over( 'pahorok: bez cesty sa neodvesuje', 'Teraz niet čo odvesiť.', txt( akt( 1, 'pdpust', array( 'i' => 1 ) ) ) ); } akt( 1, 'pdcesta', array( 'i' => $i, 'sw' => SW ) ); $now += 20000; kosice( 2 ); if ( $i ) { over( 'pahorok: krok bez odvesenia neplatí', 'Vozne ešte nie sú odvesené.', txt( akt( 2, 'pdkrok', array( 'i' => 1 ) ) ) ); over( 'pahorok: posunovač neodvesí', 'Vozne odvesuje výhybkár.', txt( akt( 2, 'pdpust', array( 'i' => 1 ) ) ) ); akt( 1, 'pdpust', array( 'i' => 1 ) ); } $r = akt( 2, 'pdkrok', array( 'i' => $i ) ); }
over( 'pahorok: celá odmena obom', array( 5000, 5000 ), array( peniaze( 1 ) - $p1, peniaze( 2 ) - $p2 ) );
// Stratené číslo: podobu misie určí číslo hry, polohu vozňa dostane len hľadač a krok bez nájdenia neprejde
$C = 'Košice: číslo'; unset( $GLOBALS['mytn_pd_skuska'] ); $now += 86400000; akt( 1, 'pdpozvi', array( 'komu' => 2, 'st' => $C ) ); $r = akt( 2, 'pdano', array( 'pozvanka' => (int) $wpdb->get_var( "SELECT MAX(id) FROM wp_mytn_spravy WHERE typ = 'pdpozvi'" ) ) );
$j = akt( 1, 'pdstav' )['pd'] ?? mytn_pd_stav( 1, $now ); $v = $m[ $C ]['var'][ $j['id'] % count( $m[ $C ]['var'] ) ];
over( 'číslo: polohu vozňa vie len hľadač', array( null, array( 'e' => $v['e'], 'p' => $v['p'] ) ), array( $r['pd']['hl'] ?? null, $j['hl'] ) );
over( 'číslo: obaja majú rovnaké kroky', $v['K'], $j['K'] );
$now += 20000; kosice( 2 ); over( 'číslo: bez nájdenia sa nejde ďalej', 'Najprv treba nájsť vozeň.', txt( akt( 2, 'pdziadaj', array( 'i' => 0, 'sw' => SW ) ) ) );
over( 'číslo: iná koľaj nesedí', 'Tento vozeň nesedí.', txt( akt( 1, 'pdnasiel', array( 'i' => 0, 'e' => 1 ) ) ) );
over( 'číslo: posunovač nehľadá', 'Tento vozeň nesedí.', txt( akt( 2, 'pdnasiel', array( 'i' => 0, 'e' => $v['e'] ) ) ) );
$r = akt( 1, 'pdnasiel', array( 'i' => 0, 'e' => $v['e'] ) ); over( 'číslo: nájdený vozeň posunie misiu', 1, $r['pd']['i'] ?? $r );
$p1 = peniaze( 1 ); $p2 = peniaze( 2 ); for ( $i = 1; $i < count( $v['K'] ); $i++ ) { kosice( 2 ); akt( 2, 'pdziadaj', array( 'i' => $i, 'sw' => SW ) ); akt( 1, 'pdcesta', array( 'i' => $i, 'sw' => SW ) ); $now += 20000; kosice( 2 ); $r = akt( 2, 'pdkrok', array( 'i' => $i ) ); }
over( 'číslo: celá odmena obom', array( 5000, 5000 ), array( peniaze( 1 ) - $p1, peniaze( 2 ) - $p2 ) );
echo "kurzy v skúške: výhybkár " . var_export( $k1, true ) . ', posunovač ' . var_export( $k2, true ) . "\n";
echo $zle ? "CHYBY: $zle\n" : "bez chýb\n";
exit( $zle ? 1 : 0 );
