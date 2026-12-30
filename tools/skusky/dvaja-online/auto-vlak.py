import os,sys,time;D0=os.path.dirname(os.path.abspath(__file__));s=open(os.path.join(D0,'vojna.py')).read();g={'__file__':os.path.abspath(__file__)};sys.argv=['x','nic'];exec(s,g);globals().update({k:v for k,v in g.items() if not k.startswith('__')})
# Dvaja hráči na skutočnom WordPresse: jeden ide autom, druhý vlakom. Vidia sa, zrážka sa zapíše a zaplatí raz aj pri súbehu, taxík platí raz. python3 auto-vlak.py
zle=0
def ok(n,v,x=''):
    global zle;zle+=not v;print('ok   ' if v else 'ZLE  ',n,x,flush=True)
X,Y=19.1235,48.5764
def P():e=eur();return {u:e[str(u)] for u in (2,3)}
def auto(u,x=X,y=Y,t='auto',v=8):php('mytn_auto_zapis(%d,%s,(int)(microtime(true)*1000));'%(u,lit({'x':x,'y':y,'a':1.2,'v':v,'t':t,'k':5,'c':255,'n':'Sedan','ciel':-1})))
def znova(e=50000):
    php('$wpdb->query("delete from {$wpdb->prefix}mytn_autovlak");$wpdb->query("delete from {$wpdb->prefix}mytn_havarie");foreach([2,3] as $u){delete_user_meta($u,"mytn_auto_zakaz");delete_user_meta($u,"mytn_auto");$wpdb->query("update {$wpdb->prefix}mytn_profil set peniaze=%d,xp=5000 where user_id=$u");}'%e);vlak(3,X,Y)
def zoz(u):return json.loads(php('echo json_encode(mytn_auta_zoznam(%d,(int)(microtime(true)*1000)),JSON_UNESCAPED_UNICODE);'%u))
B=lambda **k:{'akcia':'autovlak','hrac':3,'x':X,'y':Y,'k':5,'c':255,'a':1.2,'h':77,'r':20,'sm':[5,3],'os':[1,1],'pr':2,**k}
cisto();znova();auto(2)
L=zoz(3);ok('rušňovodič vidí auto druhého hráča',len(L)==1 and L[0]['id']==2 and abs(L[0]['x']-X)<1e-5,L);ok('vodič sám seba v zozname nemá',zoz(2)==[])
a=P();r=R(2,B());b=P();ok('zrážka: vodič zaplatí pokutu',r.get('vinny') and a[2][0]-b[2][0]==3000 and a[2][1]-b[2][1]==100,sh(r));ok('rušňovodič dostane náhradu',b[3][0]-a[3][0]==1000,(a[3],b[3]))
r=R(2,B());c=P();ok('zopakované hlásenie nič nestrhne',c==b,r.get('text'))
T=json.loads(php('echo json_encode(mytn_av_teraz((int)(microtime(true)*1000)));'));ok('obaja dostanú ten istý vrak',len(T)==1 and T[0]['h']==77 and T[0]['sm']==[5,3],T)
ok('po zrážke si auto hneď nevezme','chyba' in R(2,{'akcia':'autovezmi'}),R(2,{'akcia':'autovezmi'}).get('chyba'));ok('rušňovodič auto smie',R(3,{'akcia':'autovezmi'}).get('ok'))
znova();auto(2);a=P();L=naraz([('mytn_misia_rest',2,B())]*5);b=P();n=php('echo $wpdb->get_var("select count(*) from {$wpdb->prefix}mytn_autovlak");');ok('päť hlásení naraz: pokuta aj náhrada raz',a[2][0]-b[2][0]==3000 and b[3][0]-a[3][0]==1000 and n=='1',(a,b,'záznamov',n,[q.get('text') or q.get('chyba') or q.get('raw') for q in L]))
znova();auto(2);R(2,B());php('$wpdb->query("update {$wpdb->prefix}mytn_autovlak set cas=cas-31000");$d=json_decode(get_user_meta(2,"mytn_auto",true),true);$d["cas"]-=31000;update_user_meta(2,"mytn_auto",wp_slash(json_encode($d)));');a=P();r=R(2,B());b=P();ok('hlásenie zopakované po 31 s nestrhne znova',a==b,(a,b,sh(r)))
znova(500);auto(2);a=P();r=R(2,B());b=P();ok('kto má len 500 €, do mínusu nejde a náhrada nie je vyššia',b[2][0]==0 and b[3][0]-a[3][0]==500,(a,b))
znova();auto(2,t='taxi');a=P();r=R(2,B());b=P();ok('v taxíku hráč neplatí',a==b,r.get('text'))
znova();a=P();r=R(2,B());ok('bez auta na mieste sa nič nezapíše','chyba' in r and P()==a,r.get('chyba'));auto(2,x=X+.1);r=R(2,B());ok('auto ďaleko od miesta','chyba' in r and P()==a,r.get('chyba'))
auto(2);r=R(2,B(hrac=2));ok('zrážka sám so sebou','chyba' in r,r.get('chyba'));r=R(2,B(hrac=5,x='a',sm='x',os=None));ok('nezmyselné údaje nič nestrhnú','raw' not in r and P()==a,sh(r))
i,j=S['Liptovský Mikuláš'],S['Ružomberok'];znova();a=P();q={'akcia':'taxi','z':i,'st':j};r=R(2,q);b=P();cena=a[2][0]-b[2][0];ok('taxík zaplatený',r.get('ok') and cena==r['eur'],cena)
a=P();naraz([('mytn_misia_rest',2,q)]*4);b=P();print('info  štyri objednávky taxíka naraz strhli',a[2][0]-b[2][0],'€, jedna stojí',cena)
znova(5);a=P();r=R(2,q);ok('bez peňazí taxík nejde','chyba' in r and P()==a,r.get('chyba'))
BEZ='$wpdb->query("delete from {$wpdb->prefix}mytn_hraci where user_id=2");delete_user_meta(2,"mytn_podvlakom");';VZ='$now=(int)(microtime(true)*1000);update_user_meta(2,"mytn_vezie",wp_slash(json_encode(["cest"=>1,"cas"=>$now])));'
def R0(u,b):return J(php('echo Q("mytn_misia_rest",%d,%s);'%(u,lit(b)))) # bez obnovenia riadku vlaku
# hráč bez vlastného vlaku (prišiel pešo) nemá riadok v mytn_hraci
znova();auto(2);php(BEZ);a=P();r=R0(2,B());b=P();ok('zrážka hráča bez vlastného vlaku',a[2][0]-b[2][0]==3000 and b[3][0]-a[3][0]==1000,sh(r))
znova();php(BEZ+VZ);a=P();r=R0(2,{'akcia':'podvlakom'});b=P();ok('peší hráč pod vlakom zaplatí',a[2][0]-b[2][0]==4000,(a[2],b[2],sh(r)));R0(2,{'akcia':'podvlakom'});ok('druhýkrát hneď nie',P()==b)
znova();php(BEZ+'delete_user_meta(2,"mytn_vezie");');a=P();r=R0(2,{'akcia':'podvlakom'});ok('kto nie je v hre online, neplatí',P()==a,sh(r))
print('Všetko sedí' if not zle else f'ZLE: {zle}');sys.exit(bool(zle))
