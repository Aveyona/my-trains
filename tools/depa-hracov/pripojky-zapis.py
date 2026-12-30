"""Zapíše vybrané pozemky s prípojkou do assets/pozemky.json. Vstup: v3.pkl z pripojky-vysky.py a VYBER = [(kód prvej hrany, stanica, predpona, cena)].
Pozemky sa len pridávajú na koniec, poradie a kódy sa nesmú meniť (z poradia je číslo hrany v hre a kód je v databáze). Použitie: python3 pripojky-zapis.py v3.pkl"""
import json,math,pickle,sys
from pripojky import C,cesta,KY
V=pickle.load(open(sys.argv[1],'rb'));F='../../assets/pozemky.json';D=json.load(open(F))
VYBER=json.load(open('pripojky-vyber.json'));KX=.0111320
for e,m,pre,cena in VYBER:
    v=next(v for v in V if v['e']==e);
    if any(abs(p['lo']-v['lon'])<100 and abs(p['la']-v['lat'])<100 for p in D['p']):continue
    n=1+max([int(p['id'][2:]) for p in D['p'] if p['id'][:2]==pre] or [0])
    od=[e] if v['t']<0 else C[e>>1][1]['ab'[e&1]];u=math.degrees(v['u']);sm=1
    if v['sd']>0:u+=180;sm=-1 # os prípojky musí byť na strane +z
    P=[(round(a*1e7),round(b*1e7)) for a,b in v['P']];Q=[P[0]] # body, ktoré ležia na priamke, sa vynechajú
    for i in range(1,len(P)-1):
        a,b,c=Q[-1],P[i],P[i+1];w=lambda p,q:math.atan2((q[1]-p[1])*KY,(q[0]-p[0])*KX*math.cos(math.radians(P[0][1]/1e7)));d=w(b,c)-w(a,b)
        if abs(math.atan2(math.sin(d),math.cos(d)))>.0025:Q.append(b)
    Q.append(P[-1]);c=[*Q[0]]
    for a,b in zip(Q,Q[1:]):c+=[b[0]-a[0],b[1]-a[1]]
    D['p'].append(dict(id=pre+str(n),m=m,n=f'{m.replace(" osobná stanica","")} {n}',v='m',lo=round(v['lon']),la=round(v['lat']),u=round(u%360,2),w=90,h=40,cena=cena,od=od,**(dict(f=e,t=v['t']) if v['t']>0 else {}),sm=sm,d=v['d'],y=round(v['yp']*100),c=c))
json.dump(D,open(F,'w'),ensure_ascii=False,separators=(',',':'));open(F,'a').write('\n')
print([(p['id'],p['n'],p['cena'],len(p['c'])//2) for p in D['p'] if not p.get('star')])
