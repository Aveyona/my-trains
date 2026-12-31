<?php
function apply_filters( $k, $v ) { global $F; if($k==='mytn_misie_stanic') foreach($F[$k]??[] as $f) $v=$f($v); return $v; }
$src=file_get_contents('/tmp/m104/tools/skusky/server-zaklad.php');
require '/tmp/m104/tools/skusky/server-zaklad.php';
$H=array(); foreach(glob('/tmp/m104/data/misie*.json') as $f){ $j=json_decode(file_get_contents($f),true); $h=$j['hlavne']??$j; foreach($h as $k=>$q) if(is_array($q)&&isset($q['nazov'],$q['zac'])) $H[$k]=$q+array('zap'=>1,'uroven'=>1,'eur'=>0,'xp'=>0,'opak'=>'vzdy','t'=>'','druh'=>'osobak'); }
echo count($H),"\n"; $OPT['mytn_misie_moje']=array('hlavne'=>$H);
$v=mytn_misie_stanic_cfg(1);
file_put_contents('/tmp/nmm/misie.json', json_encode(array_values($v),JSON_UNESCAPED_UNICODE));
