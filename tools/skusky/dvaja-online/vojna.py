import os;s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'zrazka.py')).read();g={}
exec(s.split("print(php(")[0],g);php0=g['php']
# Bunker, vojenské misie pre dvoch a kanón na skutočnom WordPresse. python3 vojna.py [bunker] [misie] [kanon]
import json,time,sys,concurrent.futures as cf
P='function Q($f,$u,$b){wp_set_current_user($u);$q=new WP_REST_Request("POST","/x");$q->set_header("content-type","application/json");$q->set_body(json_encode($b));$r=$f($q);return json_encode(is_wp_error($r)?["chyba"=>$r->get_error_message()]:$r,JSON_UNESCAPED_UNICODE);}'
def php(k):return php0(P+k)
def J(x):
    try:return json.loads(x[x.index('{'):])
    except Exception:return {'raw':x[-500:]}
lit=lambda b:'json_decode(%s,true)'%("'"+json.dumps(b,ensure_ascii=False).replace("\\","\\\\").replace("'","\\'")+"'")
ZIVI='foreach([2,3,4,5,6] as $q)$wpdb->update($wpdb->prefix."mytn_hraci",["cas"=>(int)(microtime(true)*1000)],["user_id"=>$q]);'
def R(u,b,f='mytn_misia_rest'):return J(php(ZIVI+'echo Q("%s",%d,%s);'%(f,u,lit(b))))
def D(u,b):return R(u,b,'mytn_poz_rest')
def naraz(L):
    T=time.time()+1.5
    with cf.ThreadPoolExecutor(len(L)) as e:return [J(x) for x in e.map(lambda q:php(f'while(microtime(true)<{T})usleep(200);echo Q("{q[0]}",{q[1]},{lit(q[2])});'),L)]
eur=lambda:json.loads(php('echo json_encode(array_combine([2,3,4,5,6],array_map(fn($u)=>[mytn_profil($u)["peniaze"],mytn_profil($u)["xp"]],[2,3,4,5,6])));'))
sh=lambda r:{k:(r[k] if len(str(r[k]))<300 else str(r[k])[:300]) for k in ('chyba','raw','ok','vojna','kroky','znicene','zaplatil','nahrada','hrac','preco','naboje','smie','strelec','havaria','moj') if k in r} or 'v poriadku: '+str(r)[:120]
idx=json.loads(php('echo json_encode(mytn_stanice_siet(),JSON_UNESCAPED_UNICODE);'));S={n[0]:i for i,n in enumerate(idx)}
def vlak(u,x,y,voz=('HTU','HTA'),rus='3202'):php('$wpdb->replace($wpdb->prefix."mytn_hraci",["user_id"=>%d,"rezim"=>"online","cas"=>(int)(microtime(true)*1000),"data"=>json_encode(["x"=>%f,"y"=>%f,"v"=>0,"voz"=>%s,"rus"=>"%s"])]);'%(u,x,y,lit(list(voz)),rus))
def cisto():
    php('foreach([2,3,4,5,6] as $u){if(!get_userdata($u))continue;mytn_profil_zaloz($u);mytn_spol_koniec($u,(int)(microtime(true)*1000));foreach(["mytn_vojna","mytn_naboje","mytn_vystrel","mytn_strela","mytn_strelec","mytn_kanon_ziadal","mytn_nic_znicil","mytn_nic_povol","mytn_vezie"] as $k)delete_user_meta($u,$k);mytn_na_ucet($u,2000000,"spravca","p","v".$u.microtime(true));update_user_meta($u,"mytn_vycvik",wp_slash(json_encode(["ok"=>time()*1000])));}foreach(["garaz","kanon","havarie","misie","pozemky","spravy"] as $t)$wpdb->query("delete from {$wpdb->prefix}mytn_".$t);')
    for u in (2,3,4,5,6):vlak(u,19.1235,48.5764,('B',),'754')
def daj(u,L):
    for t in L:php('$wpdb->insert($wpdb->prefix."mytn_garaz",["user_id"=>%d,"rusen"=>%d,"typ"=>"%s","cena"=>0,"cas"=>1,"data"=>"{}"]);'%(u,t=='3202',t))
def par(vod,str_):
    php('foreach([2,3,4,5,6] as $u)mytn_spol_koniec($u,(int)(microtime(true)*1000));$wpdb->query("delete from {$wpdb->prefix}mytn_spravy");');a=R(vod,{'akcia':'spolpozvi','komu':str_,'rola':'strelec'})
    p=php('echo $wpdb->get_var("select max(id) from {$wpdb->prefix}mytn_spravy where typ=\'spolpozvi\'");');return sh(a),sh(R(str_,{'akcia':'spolano','pozvanka':int(p or 0)}))
CO=sys.argv[1:] or ['bunker','misie','kanon']
print(php('$n=count(get_users());for($i=2;$i<=6;$i++)if(!get_userdata($i))wp_insert_user(["user_login"=>"q$i","user_pass"=>"skuska","user_email"=>"q$i@example.com","display_name"=>"Hráč $i"]);echo json_encode($wpdb->get_col("select ID from wp_users"));'))
BU={'t':'bunker','x':0,'z':0,'r':0}
def depo(u):
    p=php('$L=array_keys(mytn_poz_miesta());echo function_exists("mytn_poz_vponuke")?current(array_filter($L,"mytn_poz_vponuke")):$L[0];');n=int(php('$L=array_keys(mytn_poz_miesta());$p=function_exists("mytn_poz_vponuke")?current(array_filter($L,"mytn_poz_vponuke")):$L[0];echo function_exists("mytn_poz_cena")?mytn_poz_cena($p):mytn_poz_nast()["pozemok"];'));return D(u,{'akcia':'kup','poz':p,'nazov':'Depo Skúška','cena':n})
if 'bunker' in CO:
    print('== BUNKER');cisto();r=depo(2);print('depo',sh(r)[:80] if isinstance(sh(r),str) else sh(r));rev=r.get('ja',{}).get('rev',1);e=eur()
    print('bez vlaku',sh(D(2,{'akcia':'uloz','rev':rev,'cena':150000,'o':[BU]})),'peniaze',eur()['2'][0]-e['2'][0]);print('misia bez vlaku',sh(R(2,{'akcia':'prijat','nova':1,'vlastna':'hbun1','druh':'rusen','zac':0,'ciel':1,'co':'','obt':'normalna'})))
    daj(2,['3202','HTU','HTA']);q={'akcia':'uloz','rev':rev,'cena':150000,'o':[BU]};L=naraz([('mytn_poz_rest',2,q)]*4)
    print('štyri kúpy naraz',[x.get('chyba') or 'kúpené, misie v odpovedi: '+str(sum('hbun' in str(k) for k in (x.get('hlavne') or {})) if isinstance(x.get('hlavne'),dict) else str(x.get('hlavne')).count('hbun')) for x in L],'strhnuté',eur()['2'][0]-e['2'][0])
    print('bunkrov',php('echo $wpdb->get_var("select data from {$wpdb->prefix}mytn_pozemky where user_id=2");'));print('hráč 2',php('echo mytn_vojna_chyba(2);') or 'má vlak aj bunker','| hráč 3:',php('echo mytn_vojna_chyba(3);'))
I=json.loads(php('echo json_encode(mytn_misie_moje()["hlavne"],JSON_UNESCAPED_UNICODE);'))
def prij(u,m):
    q=I[m];s=idx[S[q['zac']]];vlak(u,s[1]/1e7,s[2]/1e7);return R(u,{'akcia':'prijat','nova':1,'druh':q['druh'],'zac':S[q['zac']],'ciel':S[q['ciel']],'co':q['co'],'vlastna':m,'obt':'normalna','plan':int(time.time()*1000)+9000000})
def hot(u,r,m):
    s=idx[S[I[m]['ciel']]];vlak(u,s[1]/1e7,s[2]/1e7);php('$wpdb->query("update {$wpdb->prefix}mytn_misie set start=".min(MYTN_TRASA_OD-1000,(int)(microtime(true)*1000)-7200000)." where id=%d");'%r['id']);return R(u,{'akcia':'hotovo','id':r['id'],'hod':{},'prace':2})
def jazda(v,st,m,n=3):
    r=prij(v,m)
    if 'id' not in r:return print(m,'neprijatá',sh(r))
    p=[sh(R(st,{'akcia':'karkrok','i':0}))]
    for i in range(3):
        R(v,{'akcia':'karstoj','i':i})
        if i<n:p.append(R(st,{'akcia':'karkrok','i':i}).get('ok'))
    e=eur();h=hot(v,r,m);f=eur();print(m,p,sh(h),'vodič',[f[str(v)][k]-e[str(v)][k] for k in (0,1)],'strelec',[f[str(st)][k]-e[str(st)][k] for k in (0,1)]);return r
spl=lambda *u:print('  splnené',php('echo json_encode(array_map("mytn_vojna_splnene",%s));'%json.dumps(list(u))))
if 'misie' in CO:
    print('== MISIE: vlak a bunker má hráč 2')
    if 'bunker' not in CO:cisto();depo(2);daj(2,['3202','HTU','HTA']);D(2,{'akcia':'uloz','rev':1,'cena':150000,'o':[BU]})
    print('sám',sh(prij(2,'hbun1')));print('dvojica',par(2,3));print('šiesta skôr',sh(prij(2,'hbun6')))
    for m in ('hbun1','hbun2','hbun3','hbun4'):jazda(2,3,m)
    print('šiesta po štyroch',sh(prij(2,'hbun6')));jazda(2,3,'hbun5',0);spl(2,3);print('strelec nič neurobil, šiesta',sh(prij(2,'hbun6')))
    php('$wpdb->query("update {$wpdb->prefix}mytn_misie set start=start-172800000,koniec=koniec-172800000 where koniec>0");');jazda(2,3,'hbun5',1);r=jazda(2,3,'hbun6');spl(2,3);print('šiesta v ten istý deň',sh(prij(2,'hbun6')))
    print('druhé hlásenie konca',sh(R(2,{'akcia':'hotovo','id':r['id'],'hod':{},'prace':2})) if r else '')
    print('hráč 3 vedie, vlak a bunker má strelec 2',par(3,2));jazda(3,2,'hbun2');print('dvojica bez vlaku a bunkra',par(4,5),sh(prij(4,'hbun1')))
if 'kanon' in CO:
    print('== KANÓN');cisto();daj(2,['3202','HTU','HTA']);x,y=19.3,49.08;vlak(2,x,y)
    for u in (3,4,5,6):vlak(u,x+0.002,y,('B','B'),'754')
    CN=int(php('echo mytn_kanon_nast()["cena"];'));print('cena balenia',CN)
    G=lambda u,b:R(u,b,'mytn_garaz_rest');e=eur();print('zásoba',php('echo mytn_kanon_naboje(2);'));print('tri kúpy naraz (najviac 40, balenie 10)',[sh(q) if 'chyba' in q else q.get('naboje') for q in naraz([('mytn_garaz_rest',2,{'akcia':'naboje','cena':CN})]*3)]);print('štvrtá',sh(G(2,{'akcia':'naboje','cena':CN})),'zaplatil',eur()['2'][0]-e['2'][0]);print('bez vlaku',sh(G(3,{'akcia':'naboje','cena':CN})))
    def strela(u,ciel,diel=1,sila=1):
        v=R(2,{'akcia':'vystrel','d':2,'a':0,'z':0});q=R(2,{'akcia':'kanon','ciel':'h%d'%ciel,'z':[diel,0,2,0,0,0,1,sila],'x':x+0.002,'y':y});php('delete_user_meta(2,"mytn_vystrel");');return v,q
    print('dva výstrely naraz',[sh(q) for q in naraz([('mytn_misia_rest',2,{'akcia':'vystrel'})]*2)]);php('delete_user_meta(2,"mytn_vystrel");delete_user_meta(2,"mytn_strela");');print('zásah bez výstrelu',sh(R(2,{'akcia':'kanon','ciel':'h3','z':[1,0,2,0,0,0,1,1],'x':x,'y':y})))
    def znic(c):
        e=eur();v=[]
        for i in range(3):a,q=strela(2,c);v.append(sh(q))
        f=eur();print('hráč',c,v,'strelec',f['2'][0]-e['2'][0],'zasiahnutý',f[str(c)][0]-e[str(c)][0],'XP',f[str(c)][1]-e[str(c)][1])
    znic(3);php('$wpdb->query("delete from {$wpdb->prefix}mytn_havarie");');print('druhýkrát ten istý:');znic(3);znic(4);znic(5);print('štvrtý hráč:');znic(6)
    print('povolenie hráča 6',sh(R(6,{'akcia':'kanonpovol','on':1})));znic(6);php('$wpdb->query("delete from {$wpdb->prefix}mytn_havarie");');znic(6);print('povolenie späť',sh(R(6,{'akcia':'kanonpovol','on':0})));php('$wpdb->query("delete from {$wpdb->prefix}mytn_havarie");');znic(6)
    print('dva zásahy naraz po jednom výstrele');php('$wpdb->query("delete from {$wpdb->prefix}mytn_havarie");$wpdb->query("delete from {$wpdb->prefix}mytn_kanon");delete_user_meta(2,"mytn_nic_znicil");');e=eur()
    for i in range(3):R(2,{'akcia':'vystrel'});php('delete_user_meta(2,"mytn_vystrel");');print('  ',[sh(q) for q in naraz([('mytn_misia_rest',2,{'akcia':'kanon','ciel':'h3','z':[1,0,2,0,0,0,1,1],'x':x+0.002,'y':y})]*3)])
    f=eur();print('strelec',f['2'][0]-e['2'][0],'zasiahnutý',f['3'][0]-e['3'][0],'| vraky a tresty hráča 3',php('echo $wpdb->get_var("select count(*) from {$wpdb->prefix}mytn_havarie")," ",json_encode([mytn_profil(3)["havarie"],mytn_profil(3)["zavinene"],mytn_profil(3)["tresty"]["b"]??0]);'))
    print('strelec vo vlaku iného');php('update_user_meta(5,"mytn_vezie",wp_json_encode(["k"=>"h2","spr"=>0,"cest"=>0,"taj"=>0,"pes"=>null,"cas"=>(int)(microtime(true)*1000)]));')
    n=lambda:php('echo mytn_kanon_naboje(2);');print(' bez povolenia',sh(R(5,{'akcia':'vystrel'})),'žiadosť',sh(R(5,{'akcia':'kanonziadam'})),'pustil',sh(R(2,{'akcia':'kanonpusti','komu':5,'on':1})),n(),'výstrel',sh(R(5,{'akcia':'vystrel'})),'majiteľ',sh(R(2,{'akcia':'vystrel'})),'zásah hráča 4',sh(R(5,{'akcia':'kanon','ciel':'h4','z':[1,0,2,0,0,0,1,1],'x':x+0.002,'y':y})),'odvolal',sh(R(2,{'akcia':'kanonpusti','on':0})),sh(R(5,{'akcia':'vystrel'})))
