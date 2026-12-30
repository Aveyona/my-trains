import os,sys;D=os.path.dirname(os.path.abspath(__file__));s=open(os.path.join(D,'vojna.py')).read();g={'__file__':os.path.abspath(__file__)};sys.argv=['x','nic'];exec(s,g);globals().update({k:v for k,v in g.items() if not k.startswith('__')})
# Misia pre dvoch bez práce pomocníka: nezapíše sa, dá sa ísť hneď znova, odmena za deň len raz. python3 nezapisana.py
zle=0
def ok(n,v,x=''):
    global zle;zle+=not v;print('ok   ' if v else 'ZLE  ',n,x,flush=True)
cisto();depo(2);daj(2,['3202','HTU','HTA']);D(2,{'akcia':'uloz','rev':1,'cena':150000,'o':[BU]});print('dvojica',par(2,3))
def jazd(n,odid=0):
    r=prij(2,'hbun1')
    if 'id' not in r:return r,None,None
    R(3,{'akcia':'karkrok','i':0})
    for i in range(3):
        R(2,{'akcia':'karstoj','i':i})
        if i<n:R(3,{'akcia':'karkrok','i':i})
    if odid:R(3,{'akcia':'spolkoniec'});php('mytn_spol_koniec(3,(int)(microtime(true)*1000));')
    e=eur();h=hot(2,r,'hbun1');f=eur();return h,[f['2'][k]-e['2'][k] for k in(0,1)],[f['3'][k]-e['3'][k] for k in(0,1)]
S=lambda:php('echo json_encode([mytn_vojna_splnene(2),mytn_vojna_splnene(3)]);')
h,a,p=jazd(0);ok('1. jazda bez práce: vodič dostane odmenu, misia sa nezapíše',a and a[0]>0 and h.get('nezap'),(a,p,h.get('nezap'),h.get('vojna'),S(),h.get('chyba')))
h,b,p2=jazd(0);ok('2. jazda v ten istý deň ide, odmena sa neopakuje',b is not None and b[0]<=a[0]*.35,(b,p2,h.get('nezap'),h.get('uz'),h.get('chyba')))
h,c,p3=jazd(3);ok('3. jazda s prácou: zapíše sa',c is not None and not h.get('nezap') and 'hbun1' in S(),(c,p3,h.get('uz'),h.get('vojna'),S(),h.get('chyba')))
print('     spolu vodič',a,b,c,'pomocník',p,p2,p3)
h,d,_=jazd(3);ok('4. jazda po zapísaní už v ten deň nejde',d is None,h.get('chyba'))
print(par(2,4));php('delete_user_meta(2,"mytn_vojna");delete_user_meta(3,"mytn_vojna");$wpdb->query("delete from {$wpdb->prefix}mytn_misie");')
print('dvojica',par(2,3));h,a,p=jazd(2,1);ok('pomocník odišiel pred cieľom: nezapíše sa, dôvod 2',(h.get('nezap')or{}).get('preco')==2,(a,p,h.get('nezap'),S(),h.get('chyba')))
print('dvojica',par(2,3));r=prij(2,'hbun1')
for i in range(3):R(2,{'akcia':'karstoj','i':i});R(3,{'akcia':'karkrok','i':i})
s_=next(n for n in idx if n[0]==I['hbun1']['ciel']);vlak(2,s_[1]/1e7,s_[2]/1e7);php('$wpdb->query("update {$wpdb->prefix}mytn_misie set start=".min(MYTN_TRASA_OD-1000,(int)(microtime(true)*1000)-7200000)." where id=%d");'%r['id'])
e=eur();L=naraz([('mytn_misia_rest',2,{'akcia':'hotovo','id':r['id'],'hod':{},'prace':2})]*4);f=eur();ok('cieľ hlásený štyrikrát naraz: jedna odmena, dnešná z prvej jazdy odrátaná',sum('chyba' not in x and 'raw' not in x for x in L)==1,([f[k][0]-e[k][0] for k in'23'],[x.get('chyba') or x.get('raw') or 'ok' for x in L],S()))
print('Nesedí: %d'%zle if zle else 'Všetko sedí')
