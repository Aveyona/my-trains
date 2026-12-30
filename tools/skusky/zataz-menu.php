<?php
if ( $argc < 3 ) { exit( "chýba WordPress a počet hráčov\n" ); }
// Záťaž: koľko dotazov a času stojí adresa /som a /sync pri N hráčoch v menu. php tools/skusky/zataz-menu.php <WordPress so zapnutým doplnkom> <počet hráčov> [x] [y vypíše najčastejšie dotazy]
$_SERVER['HTTP_HOST']='x'; define('SAVEQUERIES',true); require $argv[1].'/wp-load.php'; global $wpdb; $n=(int)$argv[2];
$ms=fn()=>(int)round(microtime(true)*1000); $ids=array();
for($i=0;$i<$n;$i++){ $u=get_user_by('login',"zz$i"); $ids[]=$u?$u->ID:wp_insert_user(array('user_login'=>"zz$i",'user_pass'=>'x','user_email'=>"zz$i@example.com",'display_name'=>"Zz $i")); }
$wpdb->query("DELETE FROM {$wpdb->prefix}mytn_tu"); foreach($ids as $u){$t=$ms();$wpdb->query("REPLACE INTO {$wpdb->prefix}mytn_tu (kto,user_id,kde,od,cas) VALUES ('u$u',$u,'menu',$t,$t)");}
$uid=$ids[0]; wp_set_current_user($uid); $ph=$argv[3]??'';
foreach(array('som'=>array('od'=>-1),'sync'=>array('od'=>0,'x'=>19.3,'y'=>49.08,'v'=>5,'vlak'=>'R 1','voz'=>array())) as $c=>$b){ foreach(array(1,2,3) as $k){ wp_cache_flush(); $q=new WP_REST_Request('POST',"/my-trains/v1/$c"); $q->set_header('Content-Type','application/json'); $q->set_body(json_encode($b)); $wpdb->queries=array(); $t=microtime(true); $r=rest_do_request($q); $d=(microtime(true)-$t)*1000; }
 $D=$r->get_data(); $s=0; foreach($wpdb->queries as $x)$s+=$x[1]; printf("%s hráčov %d: stav %d, %d dotazov, %.1f ms (db %.1f), odpoveď %d B, bv %d\n",$c,$n,$r->get_status(),count($wpdb->queries),$d,$s*1000,strlen(json_encode($D)),count($D['bv']??array())); if($k&&$argc>4){$C=array();foreach($wpdb->queries as $x){$z=preg_replace('/\d+/','#',substr($x[0],0,90));$C[$z]=($C[$z]??0)+1;}arsort($C);print_r(array_slice($C,0,8));} }
