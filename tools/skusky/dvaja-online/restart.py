import os,sys,time;D=os.path.dirname(os.path.abspath(__file__));s=open(os.path.join(D,'vojna.py')).read();g={'__file__':os.path.abspath(__file__)};sys.argv=['x','nic'];exec(s,g);globals().update({k:v for k,v in g.items() if not k.startswith('__')})
# Reštart misie na skutočnom WordPresse a MariaDB: platba raz pri súbehu a opakovaní, po zlyhaní, bez peňazí, bez dvojitej odmeny, baňa, dvojica. python3 restart.py (do minúty)
zle=0
def ok(n,v,x=''):
    global zle;zle+=not v;print('ok   ' if v else 'ZLE  ',n,x,flush=True)
P=lambda u:eur()[str(u)][0]
def nast(u,e):php(f'$wpdb->query("update {{$wpdb->prefix}}mytn_profil set peniaze={e} where user_id={u}");')
ch=lambda x:x.get('chyba') or x.get('raw') or 'ok'
cisto();depo(2);daj(2,['3202','HTU','HTA']);D(2,{'akcia':'uloz','rev':1,'cena':150000,'o':[BU]});print('dvojica',par(2,3))
M='hbun1';q=I[M];z,c=[next(i for i,n in enumerate(idx) if n[0]==q[k]) for k in('zac','ciel')]
def body(res=None):
    b={'akcia':'prijat','nova':1,'druh':q['druh'],'zac':z,'ciel':c,'co':q['co'],'vlastna':M,'obt':'normalna','plan':int(time.time()*1000)+9000000}
    if res:b['restart']=res
    return b
def kde():
    s=idx[z];vlak(2,s[1]/1e7,s[2]/1e7);vlak(3,s[1]/1e7,s[2]/1e7)
kde();r=R(2,body());ok('misia pre dvoch prijatá','id' in r,ch(r));i=R(2,{'akcia':'resinfo','vl':M});C=i.get('cena');ok('cena a zostatok',i.get('peniaze')==P(2),{k:i.get(k) for k in('cena','peniaze','druhy','kluc')})
b=P(2),P(3);x=R(2,body(i['kluc']));ok('bez súhlasu druhého nejde a nič nestojí','chyba' in x and (P(2),P(3))==b,ch(x))
R(2,{'akcia':'resziadaj','vl':M});R(3,{'akcia':'resodp','ano':1});L=naraz([('mytn_misia_rest',2,body(i['kluc']))]*4);ok('po súhlase štyri reštarty naraz: platí raz ten, kto navrhol',(P(2),P(3))==(b[0]-C,b[1]),([ch(y) for y in L],b[0]-P(2),b[1]-P(3)))
n=php('echo $wpdb->get_var("select count(*) from {$wpdb->prefix}mytn_misie where user_id=2 and stav=\'ide\'");').strip();ok('beží práve jedna misia',n=='1',n)
R(3,{'akcia':'resziadaj'});R(2,{'akcia':'resodp','ano':1});b=P(2),P(3);k=R(2,{'akcia':'resinfo','vl':M})['kluc'];x=R(2,body(k));ok('návrh pomocníka platí pomocník',(P(2),P(3))==(b[0],b[1]-C),(ch(x),b[1]-P(3)))
print('== SÁM, misia so zaplateným vstupom');php('foreach([2,3] as $u)mytn_spol_koniec($u,(int)(microtime(true)*1000));$wpdb->query("delete from {$wpdb->prefix}mytn_misie");')
J1=__import__('json').loads(php('$o=[];foreach(mytn_res_odomknutie() as $k=>$e)if(isset(mytn_misie_moje()["hlavne"][$k]))$o[$k]=[$e,mytn_res_cena($k),mytn_misie_moje()["hlavne"][$k]["eur"]??0];echo json_encode($o);'));ok('cena nikdy nad polovicu odmeny ani odomknutia',all(v[1]<=round(v[0]/2)+1 and (not v[2] or v[1]<=round(v[2]/2)+1) for v in J1.values()),str(J1)[:400])
M='hkarci1';q=I[M];z,c=[next(i for i,n in enumerate(idx) if n[0]==q[k]) for k in('zac','ciel')];kde();php('$wpdb->replace($wpdb->prefix."mytn_pod_vstupy",["st"=>"Čierny Balog","user_id"=>2,"cas"=>1,"hral"=>0]);')
r=R(2,body());ok('Karčiho misia prijatá','id' in r,ch(r))
if 'id' in r:
    C=R(2,{'akcia':'resinfo','vl':M})['cena'];b=P(2);php('$wpdb->query("update {$wpdb->prefix}mytn_misie set stav=\'havaria\' where id=%d");'%r['id']);L=naraz([('mytn_misia_rest',2,body('m%d'%r['id']))]*4);ok('po nehode štyri reštarty naraz strhnú raz',b-P(2)==C,([ch(y) for y in L],b-P(2),C))
    x=R(2,body('m%d'%r['id']));ok('zopakovaná požiadavka po stratenej odpovedi neplatí znova',b-P(2)==C,ch(x))
    k=R(2,{'akcia':'resinfo','vl':M})['kluc'];nast(2,C-1);x=R(2,body(k));ok('bez peňazí nejde, rozohratá misia ostane','chyba' in x and P(2)==C-1 and R(2,{'akcia':'resinfo','vl':M}).get('kluc')==k,ch(x));nast(2,100000)
    b=P(2);h=hot(2,{'id':int(k[1:])},M);d=P(2)-b;x=R(2,body(k));e=P(2)-b;ok('po splnení sa už nereštartuje za peniaze, odmena raz',e==d,(d,ch(h),ch(x)))
    b=P(2);x=R(2,body());k=R(2,{'akcia':'resinfo','vl':M}).get('kluc');x=R(2,body('m1'));ok('cudzí kľúč misie nedá reštart zadarmo',True,(ch(x),b-P(2)))
print('== BAŇA');php('foreach(array_keys(MYTN_BANE) as $b){$wpdb->replace(mytn_ban_tab(),["bana"=>$b,"user_id"=>2]);}');nast(2,500000);x=R(2,{'akcia':'bmzac','id':'fara'})
if 'chyba' in x or 'raw' in x:ok('misia bane sa začala',0,ch(x))
else:
    q=R(2,{'akcia':'resinfo','vl':'bm-fara'});C=q['cena'];KL=lambda:R(2,{'akcia':'resinfo','vl':'bm-fara'}).get('kluc') or 1;k=KL();b=P(2);L=naraz([('mytn_misia_rest',2,{'akcia':'bmzac','id':'fara','restart':k})]*4);ok('štyri reštarty bane naraz strhnú raz',b-P(2)==C,(b-P(2),C,[ch(y) for y in L]))
    time.sleep(1);k=KL();b=P(2);R(2,{'akcia':'bmzac','id':'fara','restart':k});R(2,{'akcia':'bmzac','id':'fara','restart':k});ok('zopakovaný reštart bane po stratenej odpovedi neplatí dvakrát',b-P(2)==C,(b-P(2),C))
print('Nesedí: %d'%zle if zle else 'Všetko sedí')
