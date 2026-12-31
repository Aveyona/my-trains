"""Vyberie pozemky pri trati z výsledkov hľadania (pripojky-vyber-L/M/S.pkl z pripojky.py) a pridá ich na koniec assets/pozemky.json.
Beh v priečinku s výsledkami:  python3 nove.py vyber CENY.json  → nove.pkl;  python3 nove.py foto  → nove0.jpg … (treba údaje z tools/kostoly);  python3 nove.py zapis [VYNECHAT …];  python3 nove.py cesty  → prístupové cesty (pr)
CENY.json = { stanica: cena podielu } z mytn_pod_stanice(), podľa nej je cena pozemku. Pozemky sa len pridávajú, poradie a kódy sa nesmú meniť."""
import json,math,pickle,sys,collections
import numpy as np
from shapely.geometry import LineString,Polygon,Point
from shapely.affinity import translate
from pripojky import C,KY,W,cesta
from male import vys
VEL={'L':('v',150,70,22),'M':('s',110,56,15),'S':('m',90,40,14)};PAS={'v':(14e6,18e6),'s':(8e6,10e6),'m':(5.5e6,6.5e6)}
NAJ={'L':70,'M':90,'S':90};F=W+'assets/pozemky.json'
def kxx(la):return .0111320*math.cos(math.radians(la/1e7))
def obdl(lo,la,u,w,h):
    k=kxx(la);c,s=math.cos(u),math.sin(u);return Polygon([(lo*k+a*c-b*s,-la*KY+a*s+b*c) for a,b in((-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2))])
def prijazd(p):
    """Najkratšia rovná prístupová cesta od stredu troch strán pozemku po skutočnú cestu: nie cez budovu, vodu, koľaj ani vlastnú prípojku. Vráti [strana, dĺžka, šírka] alebo None."""
    from pozemky import mesto
    lo,la,u,w,h=p['lo'],p['la'],math.radians(p['u']),p['w'],p['h'];k=111320*math.cos(math.radians(la/1e7))/1e7;c,s=math.cos(u),math.sin(u);R=lambda x,y:(x*c-y*s,x*s+y*c)
    try:L=mesto(lo/1e7,la/1e7,360)
    except Exception as e:print(p['id'],e);return None
    cesty=[g for q,g in L['transportation'] if q.get('class') in('primary','secondary','tertiary','minor','service','trunk','track') and g.geom_type!='Polygon' and q.get('brunnel') not in('bridge','tunnel')]
    zle=[g.buffer(3.5) for q,g in L['building']]+[g.buffer(2.5) for q,g in L['water']]+[g.buffer(2.5) for q,g in L['waterway']]
    for P,e in C.values():
        if min(abs(P[0][0]-lo),abs(P[-1][0]-lo))*k<2500 and min(abs(P[0][1]-la),abs(P[-1][1]-la))*KY<2500:
            g=LineString([((a-lo)*k,-(b-la)*KY) for a,b in P])
            if g.distance(Point(0,0))<400:zle.append(g.buffer(5))
    x,y=p['c'][:2];Q=[(x,y)]
    for i in range(2,len(p['c']),2):x+=p['c'][i];y+=p['c'][i+1];Q.append((x,y))
    zle.append(LineString([((a-lo)*k,-(b-la)*KY) for a,b in Q]).buffer(4.5));vnutri=Polygon([R(*q) for q in((-w/2+1,-h/2+1),(w/2-1,-h/2+1),(w/2-1,h/2-1),(-w/2+1,h/2-1))]);naj=None
    for r,(gx,gy) in((0,(0,-h/2)),(90,(w/2,0)),(270,(-w/2,0))):
        G=Point(*R(gx,gy))
        for g in cesty:
            for i in range(0,int(g.length)+1,6):
                q=g.interpolate(i);d=q.distance(G)
                if d<4 or d>220 or(naj and d>=naj[0]):continue
                l=LineString([G,q])
                if l.intersects(vnutri) or any(l.intersects(z) for z in zle):continue
                H=[vys((lo+a/k)/1e7,(la-b/KY)/1e7) for a,b in(l.interpolate(t,normalized=True).coords[0] for t in np.linspace(0,1,8))]
                if max(abs(H[j+1]-H[j]) for j in range(7))/(d/7)>.14:continue
                naj=(d,r,round(lo+q.x/k),round(la-q.y/KY))
    return list(naj[1:]) if naj else None
def cesty():
    import multiprocessing as mp
    D=json.load(open(F));I=[p for p in D['p'] if p.get('od')]
    with mp.Pool(4) as p:V=p.map(prijazd,I)
    for q,v in zip(I,V):
        q.pop('pr',None)
        if v:q['pr']=v
    json.dump(D,open(F,'w'),ensure_ascii=False,separators=(',',':'));open(F,'a').write('\n');print(sum(map(bool,V)),'z',len(I),'pozemkov má prístupovú cestu')
def vyber(ceny):
    ceny=json.load(open(ceny));P=json.load(open(F))['p'];JE=[]
    def body(c):
        x=[c[0]];y=[c[1]]
        for i in range(2,len(c),2):x.append(x[-1]+c[i]);y.append(y[-1]+c[i+1])
        return list(zip(x,y))
    for p in P:
        r=obdl(p['lo'],p['la'],math.radians(p['u']),p['w'],p['h']);k=kxx(p['la']);JE.append((p['lo'],p['la'],r,LineString([(a*k,-b*KY) for a,b in body(p['c'])]) if p.get('c') else None))
    K=collections.defaultdict(list)
    for z in 'LMS':
        v,w,h,o=VEL[z]
        for s,V in pickle.load(open(f'pripojky-vyber-{z}.pkl','rb')):
            for r,l,q in V:K[s,z].append(q)
    def volno(lo,la,r,l):
        k0=kxx(la)
        for a,b,R,L in JE:
            if math.hypot((lo-a)*k0,(la-b)*KY)>900:continue
            d=(a*(kxx(b)-k0)); # každý kus má vlastnú mierku dĺžky, rozdiel sa vyrovná posunom
            R=translate(R,-d,0);L=translate(L,-d,0) if L else None
            if r.distance(R)<8 or l.distance(R)<5 or (L and (l.distance(L)<5 or r.distance(L)<5)):return False
        return True
    O=[];dl=sorted(ceny.values());poradie=lambda s:dl.index(ceny[s])/len(dl) if s in ceny else .2
    for kolo in range(2):
        for z in 'LMS':
            v,w,h,o=VEL[z]
            for s in sorted({a for a,b in K if b==z},key=lambda s:-poradie(s)):
                if 'ŠRT' in s or (kolo and poradie(s)<.6) or sum(o['z']==z for o in O)>=NAJ[z]:continue
                for q in sorted(K[s,z],key=lambda q:(q[9],q[0])):
                    (e,t0,A,u0),k,d0,sd,cx,cy,u,ln,cr,lo,la=q[1:]
                    if cr:continue # prípojka cez cestu by potrebovala priecestie
                    kk=kxx(la)
                    b=[((lo*1.0)+(A[0]+x*math.cos(u0)-y*math.sin(u0)-cx)/kk,la-(A[1]+x*math.sin(u0)+y*math.cos(u0)-cy)/KY) for x,y,_ in cesta(k,d0+w)]
                    r=obdl(lo,la,u,w,h);l=LineString([(a*kk,-c*KY) for a,c in b])
                    if not volno(lo,la,r,l):continue
                    H=[vys(a/1e7,c/1e7) for a,c in b];JE.append((lo,la,r,l));K[s,z].remove(q)
                    O.append(dict(s=s,z=z,v=v,w=w,h=h,os=o,e=e,t=t0,d=d0,sd=sd,lon=lo,lat=la,u=u,P=b,yp=float(np.mean(H[d0//3:]))+.7,cena=0));break
    for v,(A0,A1) in PAS.items(): # cena podľa poradia stanice medzi vybranými
        L=sorted({ceny.get(o['s'],0) for o in O if o['v']==v})
        for o in O:
            if o['v']==v:o['cena']=int(round((A0+(A1-A0)*L.index(ceny.get(o['s'],0))/max(1,len(L)-1))/5e4)*50000)
    pickle.dump(O,open('nove.pkl','wb'));print(len(O),collections.Counter(o['v'] for o in O),'stanice',len({o['s'] for o in O}))
def zapis(nie):
    O=pickle.load(open('nove.pkl','rb'));D=json.load(open(F));N=collections.Counter(p['m'] for p in D['p']);c0=1+sum(1 for p in D['p'] if p.get('nv'))
    for i,v in enumerate(O):
        if i in nie:continue
        e=v['e'];od=[e] if v['t']<0 else C[e>>1][1]['ab'[e&1]];u=math.degrees(v['u']);sm=1
        if v['sd']>0:u+=180;sm=-1 # os prípojky je vždy na strane +z
        P=[(round(a),round(b)) for a,b in v['P']];Q=[P[0]];w=lambda p,q:math.atan2((q[1]-p[1])*KY,(q[0]-p[0])*kxx(P[0][1]))
        for a in range(1,len(P)-1):
            d=w(P[a],P[a+1])-w(Q[-1],P[a])
            if abs(math.atan2(math.sin(d),math.cos(d)))>.0025:Q.append(P[a])
        Q.append(P[-1]);c=[*Q[0]]
        for a,b in zip(Q,Q[1:]):c+=[b[0]-a[0],b[1]-a[1]]
        m=v['s'];N[m]+=1;D['p'].append(dict(id=f'P{c0}',m=m,n=f'{m.replace(" osobná stanica","")} {N[m]}',v=v['v'],nv=1,lo=round(v['lon']),la=round(v['lat']),u=round(u%360,2),w=v['w'],h=v['h'],os=v['os'],cena=v['cena'],od=od,**(dict(f=e,t=v['t']) if v['t']>0 else {}),sm=sm,d=v['d'],y=round(v['yp']*100),c=c));c0+=1
    json.dump(D,open(F,'w'),ensure_ascii=False,separators=(',',':'));open(F,'a').write('\n');print(len(D['p']),'pozemkov')
def foto(vel=400,st=6):
    import importlib.util,cv2,concurrent.futures as cf
    pickle.dump([dict(o,kreska=1) for o in pickle.load(open('nove.pkl','rb'))],open('v3.pkl','wb'));sp=importlib.util.spec_from_file_location('foto','pripojky-foto.py');M=importlib.util.module_from_spec(sp);sp.loader.exec_module(M)
    def g(i):
        try:return cv2.resize(M.f(i),(vel,vel),interpolation=cv2.INTER_AREA)
        except Exception as x:print(i,x);return np.zeros((vel,vel,3),np.uint8)
    with cf.ThreadPoolExecutor(5) as p:
        n=len(M.V)
        for k in range(0,n,st*4):
            L=list(p.map(g,range(k,min(n,k+st*4))));L+=[np.zeros((vel,vel,3),np.uint8)]*(st*4-len(L));cv2.imwrite(f'nove{k//(st*4)}.jpg',np.vstack([np.hstack(L[a:a+st]) for a in range(0,st*4,st)]),[1,88]);print(k,flush=True)
if __name__=='__main__':
    a=sys.argv[1]
    if a=='vyber':vyber(sys.argv[2])
    elif a=='foto':foto()
    elif a=='cesty':cesty()
    else:zapis({int(x) for x in sys.argv[2:]})
