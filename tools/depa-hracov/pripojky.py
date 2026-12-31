"""Pozemky 90 x 40 m, do ktorých sa dá priviesť koľaj: z konca kusej koľaje alebo novou výhybkou v mieste, kde sa stretajú dve hrany siete (hlavné koľaje, koľaje pri nástupišti, mosty a tunely nie).
Voľno podľa OpenStreetMap v mriežke 1 m. Koľaj leží v pozemku 14 m od jeho osi. Výstup pripojky.pkl.
Použitie: python3 pripojky.py (stanice s depom) alebo python3 pripojky.py 2500 'Ružomberok' … (okruh v metroch a stanice, pripojky-vyber.pkl)"""
import json,math,pickle,sys,collections,multiprocessing as mp
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import distance_transform_edt as EDT
from shapely.geometry import LineString,Point,box
from shapely import get_coordinates
from male import vys
P0=lambda e:C[e>>1][0]
from shapely.affinity import rotate
from pozemky import mesto
import os
LW,LH=[int(x) for x in os.environ.get('ROZ','90x40').split('x')] # rozmery pozemku v metroch
W='../../';KY=.011120;KZ=14 if LH==40 else LH//2-13;A2=LW/2;B2=LH/2
import glob
C={} # číslo hrany → (body [dĺžka, šírka] * 1e7, údaje)
for _f in glob.glob(W+'assets/siet/*.json'):
    if 'index' in _f or 'bana_' in _f:continue
    _d=json.load(open(_f))
    for _i,_e in enumerate(_d.get('e',[])):
        a=b=0;P=[]
        for k in range(0,len(_e['p']),2):a+=_e['p'][k];b+=_e['p'][k+1];P.append((a,b))
        C[_d['g']+_i]=(P,_e)
ST=json.load(open(W+'assets/siet/index.json'))['st']
def oblasti(g):
    if hasattr(g,'geoms'):
        for x in g.geoms:yield from oblasti(x)
    else:yield g
def cesta(k,l):
    R,a,r,b=k;P=[];x=y=u=0.
    for i in range(l//3+1):
        P.append((x,y,u));d=i*3
        if 3<=d<3+a:u+=3/R
        elif 3+a+r<=d<3+a+r+b:u-=3/R
        x+=3*math.cos(u);y+=3*math.sin(u)
    return P
DL=300+LW;MAXL=1
K=[(1e9,0,0,0)]+[(z*R,a,r,b) for R in(190,300) for z in(-1,1) for a in(18,36,54,78) for r in(0,30,70,120) for b in(0,a)]
G=np.array([cesta(k,DL) for k in K]);N=G.shape[1]
OB=np.array([sum(k[1:]) + 9 for k in K]);OH=np.array([k[1]+k[3] for k in K])
Q=np.array([(x,z) for x in np.arange(-A2,A2+.1,5) for z in np.arange(-B2,B2+.1,5)]) # bod každých 5 m, voľno okolo neho 3,6 m pokryje celý pozemok
def stanica(a):
    s,(lo,la),RAD=a
    try:L=mesto(lo/1e7,la/1e7,RAD)
    except Exception as e:return s,str(e),[]
    kx=111320*math.cos(math.radians(la/1e7))/1e7;f=lambda q:((q[0]-lo)*kx,-(q[1]-la)*KY);n=2*RAD
    T=[(p.get('class'),g) for p,g in L['transportation'] if p.get('class')!='rail' and g.geom_type!='Polygon'];B=[g for p,g in L['building']]
    if len(B)<5:return s,'bez budov',[]
    def mapa(PO,CI):
        I=Image.new('1',(n,n));d=ImageDraw.Draw(I)
        for g in PO:
            for x in oblasti(g):
                if x.geom_type=='Polygon' and len(x.exterior.coords)>2:
                    d.polygon([(X+RAD,Y+RAD) for X,Y,*_ in x.exterior.coords],fill=1)
                    for h in x.interiors:d.polygon([(X+RAD,Y+RAD) for X,Y,*_ in h.coords],fill=0)
        for g in CI:
            for x in oblasti(g):
                if x.geom_type=='LineString':d.line([(X+RAD,Y+RAD) for X,Y,*_ in x.coords],fill=1)
        return EDT(~np.array(I)).astype(np.float32)
    byv=[g for p,g in L['landuse'] if p.get('class')=='residential'];les=[g for p,g in L['landcover'] if p.get('class')=='wood']
    zl=[g for p,g in L['landuse'] if p.get('class') in('cemetery','school','hospital','pitch','playground','stadium','kindergarten','military','garages','university','college','zoo','track')]+[g for p,g in L['landcover'] if p.get('class')=='wetland' or p.get('subclass') in('park','garden','allotments','vineyard','orchard')]+[g for p,g in L['park'] if p.get('class')!='protected_area']
    voda=[g for p,g in L['water']];pot=[g for p,g in L['waterway']];mal=('path','track','service')
    Dst=mapa(B+voda,pot);Dzl=mapa(zl,[]);Dby=mapa(byv,[]);Dle=mapa(les,[]);Dce=mapa([],[g for k,g in T]);Dve=mapa([],[g for k,g in T if k not in mal])
    ko=[];moje=[]
    for i,(P,e) in C.items():
        if e.get('hi'):continue
        g=[f(z) for z in P]
        if min(math.hypot(*q) for q in g)<RAD*1.5:
            ko.append(LineString(g));moje.append((i,g,e))
    Dko=mapa([],ko);cd=[LineString([z[:2] for z in x.coords]) for k,g in T for x in oblasti(g) if x.geom_type=='LineString']
    def V(D,X,Y,mimo=0.):
        i=(X+RAD).astype(int);j=(Y+RAD).astype(int);o=(i<0)|(j<0)|(i>=n)|(j>=n);v=D[np.clip(j,0,n-1),np.clip(i,0,n-1)];return np.where(o,mimo,v)
    out=[]
    Z=[] # odkiaľ koľaj ide: (kód, t, bod, smer): t = -1 koniec kusej koľaje, inak odbočka t metrov po hrane; w = koniec hrany, z ktorého sa po nej ide
    for i,g,e in moje:
        if e.get('rz',1435)!=1435 or e.get('m') or e.get('st'):continue
        ta=e.get('br',[])+e.get('tu',[])
        for w,kk in((0,'a'),(1,'b')):
            ln=e.get(kk) or []
            if ln:
                if any(q>>1 not in C or C[q>>1][1].get('hi') or len(C[q>>1][1].get('ab'[q&1]) or [])>MAXL for q in ln):continue
                l=LineString(g if w==0 else g[::-1]);t=0
                while t<=min(l.length-12,400):
                    p,q=l.interpolate(t),l.interpolate(t+3);fr=t/l.length*1e5;fr=fr if w==0 else 1e5-fr
                    if math.hypot(p.x,p.y)<RAD-60 and not any(x-3000<fr<y+3000 for x,y in ta):Z.append((i*2+w,round(t),(p.x,p.y),math.atan2(q.y-p.y,q.x-p.x)))
                    t+=20
            elif not any(x<2000 if w==0 else y>98000 for x,y in ta):
                A,Bb=(g[0],g[1]) if w==0 else(g[-1],g[-2])
                if math.hypot(*A)<RAD-60:Z.append((i*2+w,-1,A,math.atan2(A[1]-Bb[1],A[0]-Bb[0])))
    kod={}
    for zz in Z:
        ec,t0,A,u0=zz;ln=t0>=0
        if 1:
            cs,sn=math.cos(u0),math.sin(u0);X=A[0]+G[:,:,0]*cs-G[:,:,1]*sn;Y=A[1]+G[:,:,0]*sn+G[:,:,1]*cs;U=G[:,:,2]+u0
            dk=V(Dko,X,Y);ok=(V(Dst,X,Y)>3.6)&(V(Dve,X,Y)>4.5)
            sk=np.full(len(K),3) if not ln else np.ceil((np.sqrt(9.6*np.abs([k[0] for k in K]))+8)/3).astype(int)
            I=np.arange(N)[None,:];ok&=(dk>4.3)|(I<sk[:,None]);ok=np.logical_and.accumulate(ok,axis=1);cr=V(Dce,X,Y)<1.5;cr=np.cumsum(cr&~np.roll(cr,1,axis=1),axis=1)
            for m in range(0,N-LW//3):
                d0=m*3;kd=np.nonzero((OB<=d0)&(d0<OB+130)&ok[:,m+LW//3]&(OH>0 if ln else True))[0]
                if not len(kd):continue
                x,y,u=X[kd,m],Y[kd,m],U[kd,m]
                for sd in(-1,1):
                    cx=x+A2*np.cos(u)-sd*KZ*np.sin(u);cy=y+A2*np.sin(u)+sd*KZ*np.cos(u)
                    qx=cx[:,None]+Q[:,0]*np.cos(u)[:,None]-Q[:,1]*np.sin(u)[:,None];qy=cy[:,None]+Q[:,0]*np.sin(u)[:,None]+Q[:,1]*np.cos(u)[:,None]
                    v=(np.minimum(np.minimum(V(Dst,qx,qy),V(Dce,qx,qy)),V(Dko,qx,qy)).min(1)>4.5)&(V(Dzl,qx,qy).min(1)>1)&((V(Dst,qx,qy).min(1)>13)|(V(Dby,qx,qy).min(1)>1));le=(V(Dle,qx,qy)<1).mean(1)*80
                    for j in np.nonzero(v)[0]:
                        k=kd[j];out.append((d0+.3*OH[k]+40*cr[k,m]+(25 if ln else 0)+le[j],zz,K[k],d0,sd,float(cx[j]),float(cy[j]),float(u[j]),int(ln),int(cr[k,m]),lo+cx[j]/kx,la-cy[j]/KY))
    out.sort(key=lambda q:q[0]);R=[]
    for q in out:
        r=rotate(box(q[5]-A2,q[6]-B2,q[5]+A2,q[6]+B2),math.degrees(q[7]),origin=(q[5],q[6]))
        if any(r.distance(v[0])<6 for v in R):continue
        (e,t0,A,u0),k,d0=q[1],q[2],q[3];cs,sn=math.cos(u0),math.sin(u0)
        l=LineString([(A[0]+x*cs-y*sn,A[1]+x*sn+y*cs) for x,y,u in cesta(k,d0+LW)])
        if any(l.distance(v[0])<4 for v in R):continue
        kz=0
        for g in ko: # nesmie križovať inú koľaj, ani svoju ďalej než pri výhybke
            if l.intersects(g):
                c=l.intersection(g)
                if max(l.project(Point(p)) for p in get_coordinates(c))>5:kz=1;break
        if kz:continue
        gg=lambda x,y:((lo+x/kx)/1e7,(la-y/KY)/1e7);u=q[7];H=[vys(*gg(*p)) for p in l.coords];E=C[e>>1][1];hh=np.cumsum(E['h'])/100;Lg=LineString([f(z) for z in P0(e)]).length;fr=max(t0,0)/Lg;fr=fr if not e&1 else 1-fr
        y0=float(np.interp(fr*(len(hh)-1),range(len(hh)),hh));T4=[vys(*gg(q[5]+i*math.cos(u)-j*math.sin(u),q[6]+i*math.sin(u)+j*math.cos(u))) for i in range(-LW//2,LW//2+1,9) for j in range(-LH//2,LH//2+1,8)];yp=float(np.mean(H[d0//3:]))+.7;sp=float(np.percentile(T4,97)-np.percentile(T4,3));skl=(yp-y0)/max(1,d0-12)*1000
        if sp>2.3 or abs(skl)>25 or max(abs(y0+(yp-y0)*min(1,i*3/d0)-.7-H[i]) for i in range(d0//3))>2:continue
        if any(l.distance(v[0])<4 or v[1].distance(r)<4 or l.distance(v[1])<4.5 for v in R):continue
        R.append((r,l,q))
        if len(R)>11:break
    return s,'',R
if __name__=='__main__':
    D=collections.defaultdict(list)
    for d in json.load(open(W+'assets/depa.json')):
        if not d.get('t'):D[d['s']].append(d['p'])
    J=[(s,(sum(p[0] for p in P)/len(P),sum(p[1] for p in P)/len(P)),1500) for s,P in D.items()]
    if len(sys.argv)>1:
        M={x[0]:x[1:3] for x in ST};J=[]
        
        N0=sys.argv[2:]
        if N0==['vsetky']:
            N0=[];U=[]
            for a,b,c in [(x[0],x[1],x[2]) for x in ST]:
                if any(math.hypot((b-q[0])*.0073,(c-q[1])*KY)<1600 for q in U):continue
                U.append((b,c));N0.append(a)
            print(len(N0),'stanic',flush=True)
        for a in N0:J.append((a,M[a],int(sys.argv[1])))
    VY='pripojky%s.pkl'%(('-vyber' if len(sys.argv)>1 else '')+os.environ.get('MENO',''))
    O=pickle.load(open(VY,'rb')) if os.environ.get('DALEJ') and os.path.exists(VY) else [];H={q[0] for q in O};J=[q for q in J if q[0] not in H] # DALEJ=1 pokračuje v prerušenom hľadaní
    with mp.Pool(4) as p:
        for s,e,V in p.imap_unordered(stanica,J):
            print(s,e,len(V),[(round(q[2][0]),*q[2][1][:2],q[2][9]) for q in V],flush=True);O.append((s,V));pickle.dump(O,open(VY,'wb'))
