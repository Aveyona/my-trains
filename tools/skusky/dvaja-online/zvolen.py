import os;s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'zrazka.py')).read();g={}
exec(s.split("print(php(")[0],g);php=g['php']
import json,time
def R(u,b):
    x=php('foreach([2,3,4] as $u)$wpdb->update($wpdb->prefix."mytn_hraci",["cas"=>(int)(microtime(true)*1000)],["user_id"=>$u]);echo R(%d,json_decode(%s,true));'%(u,repr(json.dumps(b,ensure_ascii=False)).replace('$','\\$')))
    try:return json.loads(x[x.index('{'):])
    except Exception:return {'raw':x[-400:]}
print(php('$wpdb->query("delete from {$wpdb->prefix}mytn_podiely where st=\'Zvolen osobná stanica\'");foreach([2,3,4] as $u){mytn_spol_koniec($u,(int)(microtime(true)*1000));delete_user_meta($u,"mytn_pancier");mytn_na_ucet($u,900000000,"spravca","p","p".$u);$wpdb->replace($wpdb->prefix."mytn_hraci",["user_id"=>$u,"rezim"=>"online","cas"=>(int)(microtime(true)*1000),"data"=>json_encode(["x"=>19.1,"y"=>48.5,"v"=>0,"voz"=>["B"],"rus"=>"3202"])]);}$wpdb->query("delete from {$wpdb->prefix}mytn_garaz where typ=3202");$wpdb->insert(mytn_pod_tab(),["st"=>MYTN_PANCIER_ST,"c"=>1,"user_id"=>2,"plat"=>1]);$H=mytn_misie_moje()["hlavne"];foreach(MYTN_PANCIER as $i)echo $i,":",$H[$i]["bocne"][0]??"-"," ";')[-300:])
I=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../data/misie-zvolen.json')))['hlavne']
idx=json.loads(php('echo json_encode(array_column(mytn_stanice_siet(),0),JSON_UNESCAPED_UNICODE);'));S={n:i for i,n in enumerate(idx)}
def prij(u,m):
    q=I[m];return R(u,{'akcia':'prijat','nova':1,'druh':q['druh'],'zac':S[q['zac']],'ciel':S[q['ciel']],'co':q['co'],'vlastna':m,'obt':'normalna','plan':int(time.time()*1000)+9000000})
def hot(u,r,m):
    c=S[I[m]['ciel']]
    php('$s=mytn_stanice_siet()[%d];$wpdb->query("update {$wpdb->prefix}mytn_misie set start=".min(MYTN_TRASA_OD-1000,(int)(microtime(true)*1000)-7200000)." where id=%d");$wpdb->update($wpdb->prefix."mytn_hraci",["data"=>json_encode(["x"=>$s[1]/1e7,"y"=>$s[2]/1e7,"v"=>0,"voz"=>["B"],"rus"=>"3202"])],["user_id"=>%d]);'%(c,r['id'],u));return R(u,{'akcia':'hotovo','id':r['id'],'hod':{},'prace':2})
sh=lambda r:{k:r[k] for k in ('chyba','peniaze','xp','pancier','panc','karci','raw') if k in r} or str(r)[:300]
def splnene():return php('echo json_encode([mytn_pancier_splnene(2),mytn_pancier_splnene(3),$wpdb->get_results("select user_id,typ,rusen from {$wpdb->prefix}mytn_garaz where typ=3202")]);')
print('6 pred piatimi',sh(prij(2,'hzvo6')));print('5 sám',sh(prij(2,'hzvo5')));print('hráč 3 bez podielu',sh(prij(3,'hzvo2')))
for m in ('hzvo1','hzvo2','hzvo3','hzvo4'):
    r=prij(2,m);print(m,sh(r),sh(hot(2,r,m)) if 'id' in r else '')
print(splnene());print('6 po štyroch',sh(prij(2,'hzvo6')))
print('pozvánka',sh(R(2,{'akcia':'spolpozvi','komu':3,'rola':'vozmajster'})))
p=php('echo $wpdb->get_var("select max(id) from {$wpdb->prefix}mytn_spravy where typ=\'spolpozvi\' and komu=3");')
print('prijal',str(R(3,{'akcia':'spolano','pozvanka':int(p)}))[:200])
r=prij(2,'hzvo5');print('5 vo dvojici',sh(r))
print('úloha pred zastavením',sh(R(3,{'akcia':'karkrok','i':0})));
for i in range(3):print(' stojí',str(R(2,{'akcia':'karstoj','i':i}))[:60],' vozmajster',str(R(3,{'akcia':'karkrok','i':i}))[:60])
print('5 hotová',sh(hot(2,r,'hzvo5')));print(splnene())
r=prij(2,'hzvo6');print('6',sh(r));print('6 hotová',str(hot(2,r,'hzvo6'))[:1500]);print(splnene())
r=prij(2,'hzvo6');print('6 znova',sh(r),sh(hot(2,r,'hzvo6')) if 'id' in r else '');print(splnene())
G='function G($u,$b){wp_set_current_user($u);$q=new WP_REST_Request("POST","/x");$q->set_header("content-type","application/json");$q->set_body(json_encode($b));$r=mytn_garaz_rest($q);return is_wp_error($r)?$r->get_error_message():substr(json_encode($r,JSON_UNESCAPED_UNICODE),0,200);}'
for t,ru in (('3202',1),('HTA',0),('HTU',0),('HDE',0),('HGU',0),('HTY',0)):print('kúpa',t,php(G+f'echo G(4,["akcia"=>"kup","rusen"=>{ru},"typ"=>"{t}"]);'))
print('predaj',php(G+'$k=$wpdb->get_row("select * from {$wpdb->prefix}mytn_garaz where typ=3202 and user_id=2");echo G(2,["akcia"=>"predaj","kod"=>mytn_garaz_kod($k),"cena"=>0]);'));print(splnene())
