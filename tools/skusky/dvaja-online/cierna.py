import os;s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'zrazka.py')).read();g={}
exec(s.split("print(php(")[0],g);php=g['php']
import json,time
def R(u,b):
    x=php('foreach([2,3,4] as $u)$wpdb->update($wpdb->prefix."mytn_hraci",["cas"=>(int)(microtime(true)*1000)],["user_id"=>$u]);echo R(%d,json_decode(%s,true));'%(u,repr(json.dumps(b,ensure_ascii=False)).replace('$','\\$')))
    try:return json.loads(x[x.index('{'):])
    except Exception:return {'raw':x[-400:]}
print(php('$wpdb->query("delete from {$wpdb->prefix}mytn_podiely where st=\'Čierna nad Tisou\'");foreach([2,3,4] as $u){mytn_spol_koniec($u,(int)(microtime(true)*1000));mytn_na_ucet($u,900000000,"spravca","p","p".$u);$wpdb->replace($wpdb->prefix."mytn_hraci",["user_id"=>$u,"rezim"=>"online","cas"=>(int)(microtime(true)*1000),"data"=>json_encode(["x"=>22.09,"y"=>48.42,"v"=>0,"voz"=>["B"],"rus"=>"131"])]);}$wpdb->insert(mytn_pod_tab(),["st"=>MYTN_CIERNA_ST,"c"=>1,"user_id"=>2,"plat"=>1]);$H=mytn_misie_moje()["hlavne"];foreach(MYTN_CIERNA as $i)echo $i,":",$H[$i]["bocne"][0]??"-"," ";')[-300:])
I=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../data/misie-cierna.json')))['hlavne']
idx=json.loads(php('echo json_encode(array_column(mytn_stanice_siet(),0),JSON_UNESCAPED_UNICODE);'));S={n:i for i,n in enumerate(idx)}
def prij(u,m):
    q=I[m];return R(u,{'akcia':'prijat','nova':1,'druh':q['druh'],'zac':S[q['zac']],'ciel':S[q['ciel']],'co':q['co'],'vlastna':m,'obt':'normalna','plan':int(time.time()*1000)+9000000})
def hot(u,r,m):
    c=S[I[m]['ciel']]
    php('$s=mytn_stanice_siet()[%d];$wpdb->query("update {$wpdb->prefix}mytn_misie set start=".min(MYTN_TRASA_OD-1000,(int)(microtime(true)*1000)-7200000)." where id=%d");$wpdb->update($wpdb->prefix."mytn_hraci",["data"=>json_encode(["x"=>$s[1]/1e7,"y"=>$s[2]/1e7,"v"=>0,"voz"=>["B"],"rus"=>"131"])],["user_id"=>%d]);'%(c,r['id'],u));return R(u,{'akcia':'hotovo','id':r['id'],'hod':{},'prace':2})
sh=lambda r:{k:r[k] for k in ('chyba','peniaze','xp','cierna','karci','raw') if k in r} or str(r)[:300]
def ucet():return json.loads(php('echo json_encode([mytn_profil(2)["peniaze"],mytn_profil(3)["peniaze"],mytn_profil(4)["peniaze"],mytn_profil(5)["peniaze"]]);'))
def splnene():return php('echo json_encode([mytn_cierna_splnene(2),mytn_cierna_splnene(3)]);')
print('6 pred piatimi',sh(prij(2,'hcie6')));print('5 sám',sh(prij(2,'hcie5')));print('hráč 3 bez podielu',sh(prij(3,'hcie2')))
for m in ('hcie1','hcie2','hcie3','hcie4'):
    r=prij(2,m);print(m,sh(r),sh(hot(2,r,m)) if 'id' in r else '')
print(splnene());print('6 po štyroch',sh(prij(2,'hcie6')))
print('pozvánka',sh(R(2,{'akcia':'spolpozvi','komu':3,'rola':'vozmajster'})))
p=php('echo $wpdb->get_var("select max(id) from {$wpdb->prefix}mytn_spravy where typ=\'spolpozvi\' and komu=3");')
print('prijal',str(R(3,{'akcia':'spolano','pozvanka':int(p)}))[:200])
r=prij(2,'hcie5');print('5 vo dvojici',sh(r))
print('úloha pred zastavením',sh(R(3,{'akcia':'karkrok','i':0})));
for i in range(3):print(' stojí',str(R(2,{'akcia':'karstoj','i':i}))[:60],' vozmajster',str(R(3,{'akcia':'karkrok','i':i}))[:60])
m0=ucet();print('5 hotová',sh(hot(2,r,'hcie5')));m1=ucet();print('pribudlo vodičovi a vozmajstrovi',[a-b for a,b in zip(m1,m0)]);print(splnene())
r=prij(2,'hcie6');print('6',sh(r));print('6 hotová',sh(hot(2,r,'hcie6')));print(splnene())
r=prij(2,'hcie6');print('6 znova',sh(r),sh(hot(2,r,'hcie6')) if 'id' in r else '');print(splnene())
# podiel má len vozmajster (hráč 4, vodič 5 nemá nič); raz vozmajster nerobí nič, potom spraví jednu úlohu
print(php('foreach([4,5] as $u){mytn_spol_koniec($u,(int)(microtime(true)*1000));mytn_profil_zaloz($u);update_user_meta($u,"mytn_vycvik",wp_slash(json_encode(["ok"=>time()*1000])));$wpdb->replace($wpdb->prefix."mytn_hraci",["user_id"=>$u,"rezim"=>"online","cas"=>(int)(microtime(true)*1000),"data"=>json_encode(["x"=>22.09,"y"=>48.42,"v"=>0,"voz"=>["B"],"rus"=>"131"])]);}$wpdb->insert(mytn_pod_tab(),["st"=>MYTN_CIERNA_ST,"c"=>2,"user_id"=>4,"plat"=>1]);mytn_spol_koniec(2,(int)(microtime(true)*1000));'))
print('pozvánka 5 → 4',sh(R(5,{'akcia':'spolpozvi','komu':4,'rola':'vozmajster'})))
p=php('echo $wpdb->get_var("select max(id) from {$wpdb->prefix}mytn_spravy where typ=\'spolpozvi\' and komu=4");');print('prijal',str(R(4,{'akcia':'spolano','pozvanka':int(p)}))[:120])
for praca in (0,1):
    r=prij(5,'hcie5');print('práca',praca,sh(r))
    if 'id' not in r:break
    if praca:R(5,{'akcia':'karstoj','i':0});R(4,{'akcia':'karkrok','i':0})
    m0=ucet();h=hot(5,r,'hcie5');m1=ucet();print('hotová',sh(h),'nezap',h.get('nezap'),'pribudlo',[a-b for a,b in zip(m1,m0)],php('echo json_encode([mytn_cierna_splnene(5),mytn_cierna_splnene(4)]);'))
