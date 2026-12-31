"""Budovy tatranských osád pri tratiach TEŽ a ozubnici: rozloží obrys z OpenStreetMap na obdĺžniky a z laserovej výšky (DMP 1.0 ÚGKK SR) zmeria odkvap, hrebeň a tvar strechy každého z nich.
Použitie: python3 -I tools/tatry-model.py [meno…]   (bez mien všetky miesta); zapíše src/modely/stavby/tatry.json
Miesta, mená stavieb a ich vzhľad sú v tatry-miesta.json. Postup pre nové miesto: python3 tools/kostoly/okno.py meno šírka dĺžka polomery, python3 tools/tatry-snimka.py (rovnaké argumenty), python3 -I tools/tatry-osm.py, potom tento skript. Hotové okná: smo 49.1390 20.2215 1100 550 (rovnaká snímka), ple 49.1210 20.0620 800 1200 (snímka 620 1000), ldo 49.1715 20.2645 500 700, lom 49.1660 20.2800 900 900, hag 49.1210 20.1270 800 500, pol 49.1200 20.1510 600 400, tpo 49.1240 20.1870 700 500, zru 49.1305 20.1995 600 400, dsm 49.1310 20.2395 500 600, hsm 49.1425 20.2450 700 450, les 49.1515 20.2600 900 700, nle 49.1205 20.2535 900 900, str 49.0850 20.0655 700 600, vsl 49.0925 20.2760 700 700, popr 49.1258 20.0750 700 600, dan 49.1190 20.1690 700 500, lie 49.0935 20.0650 600 700, sum 49.1195 20.1110 400 400. Okná sa prekrývajú, dom aj strom patrí prvému miestu v zozname, preto pri zmene poradia spustiť všetky (asi minúta).
Vstupy v /tmp (nie sú v gite): /tmp/kostoly/<meno>.npy z tools/kostoly/okno.py, <meno>-c.jpg/.json z tools/tatry-snimka.py, /tmp/osm/t.json z tools/tatry-osm.py. Farba strechy je zo snímky, steny a ich druh sú podľa tabuľky MENA alebo odhad podľa tvaru."""
import sys,os,json,math,numpy as np,cv2
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);sys.dont_write_bytecode=True
import letecke as Q
from shapely.geometry import Polygon,Point,LineString
from shapely.ops import unary_union
from shapely.strtree import STRtree
MIESTA=json.load(open(H+'/tatry-miesta.json'));W='/tmp/kostoly/';VON=H+'/../src/modely/stavby/tatry.json';t=Q.tr();inv=t.__class__.from_crs(t.target_crs,t.source_crs,always_xy=True)
O=json.load(open('/tmp/osm/t.json'))
def obdlzniky(M,mn):
    """najväčšie obdĺžniky v maske, kým nepokryjú 94 %"""
    M=M.copy();S=M.sum();R=[]
    while M.sum()>max(mn,S*.05) and len(R)<9:
        h=np.zeros(M.shape[1],int);b=(0,)
        for r in range(M.shape[0]):
            h=np.where(M[r],h+1,0);st=[]
            for c in range(len(h)+1):
                v=h[c] if c<len(h) else 0;s=c
                while st and st[-1][1]>=v:
                    s,q=st.pop()
                    if q*(c-s)>b[0]: b=(q*(c-s),s,c,r-q+1,r+1)
                st.append((s,v))
        if b[0]<mn: break
        _,a,c,d,e=b;R.append((a,c,d,e));M[d:e,a:c]=0
    return R
ROVNE=False
HOTOVE=[] # budovy už spracovaných miest: okná sa prekrývajú, dom sa smie kresliť len raz
def tvar(X,U,V):
    """najlepší tvar strechy: 0 rovná, 1 sedlo s hrebeňom pozdĺž u, 2 pozdĺž v, 3 valba, 4 pult v smere v, 5 pult v smere u; vráti [tvar, dolu, hore, chyba]"""
    ok=np.isfinite(X);x=X[ok];u=U[ok];v=V[ok];m=float(np.median(x));B=[0,m,m,float(np.abs(x-m).mean())+.0]
    au=np.abs(u);av=np.abs(v);A=[(1,1-av),(2,1-au)]
    L,K=X.shape[1],X.shape[0];s=min(L,K)/2;A.append((3,np.minimum(1,np.minimum((1-au)*L/2,(1-av)*K/2)/s)));A+=[(4,(v+1)/2),(5,(u+1)/2)]
    for k,f in ([] if ROVNE else A):
        w=np.ones(len(x))
        for _ in range(6):
            C=np.stack([np.ones(len(x)),f],1);p=np.linalg.lstsq(C*w[:,None],x*w,rcond=None)[0];e=np.abs(C@p-x);w=1/np.sqrt(np.maximum(e,.25))
        if k<4 and p[1]<1.2: continue
        if k>=4 and abs(p[1])<1.2: continue
        q=float(e.mean())*(1.12 if k==3 else 1.06 if k<3 else 1.25)
        if q<B[3]*.8 if B[0]==0 else q<B[3]: B=[k,float(p[0]),float(p[0]+p[1]),q]
    return B
def rozdel(D,U,V,a,c,d,e,hl=0):
    """obdĺžnik s dvomi výškami rozdelí tam, kde sa výšky najviac líšia"""
    X=D[d:e,a:c];n,m=X.shape;g=lambda k:np.linspace(-1,1,k);uu,vv=np.meshgrid(g(m),g(n));T=tvar(X[1:-1,1:-1] if min(n,m)>5 else X,*( (uu[1:-1,1:-1],vv[1:-1,1:-1]) if min(n,m)>5 else (uu,vv)))
    if hl<7 and T[3]>.9:
        b=None
        for os_ in (0,1):
            k=X.shape[os_]
            for i in range(4,k-3):
                P,R=(X[:i],X[i:]) if os_==0 else (X[:,:i],X[:,i:])
                if abs(np.nanmedian(P)-np.nanmedian(R))<2: continue
                q=sum(np.nansum(np.abs(z-np.nanmedian(z))) for z in (P,R))/X.size
                if b is None or q<b[0]: b=(q,os_,i)
        if b and b[0]<T[3]*(.72 if T[3]<1.5 else .9):
            _,o,i=b
            return rozdel(D,U,V,a,c,d,d+i,hl+1)+rozdel(D,U,V,a,c,d+i,e,hl+1) if o==0 else rozdel(D,U,V,a,a+i,d,e,hl+1)+rozdel(D,U,V,a+i,c,d,e,hl+1)
    return [(a,c,d,e,*T)]
def miesto(n,z):
    A=np.load(W+n+'.npy');rx,ry=A.shape[1]//2,A.shape[0]//2;X0,Y0=t.transform(z['p'][1],z['p'][0]);L,T=int(X0)-rx,int(Y0)+ry;I=cv2.imread(W+n+'-c.jpg');J=json.load(open(W+n+'-c.json'))
    dmp=lambda x,y:A[min(max(int(T-y),0),A.shape[0]-1),min(max(int(x-L),0),A.shape[1]-1)]
    P=[]
    for pr,ty,c in O['building']:
        for q in (c if ty=='MultiPolygon' else [c]):
            a=np.array(t.transform([k[0] for k in q[0]],[k[1] for k in q[0]])).T
            if not (L+15<a[:,0].min() and a[:,0].max()<L+2*rx-15 and T-2*ry+15<a[:,1].min() and a[:,1].max()<T-15): continue
            g=Polygon(a).buffer(0)
            if g.area>14: P.append(g)
    P.sort(key=lambda g:-g.area);B=[]
    for g in P: # tá istá budova z dvoch dlaždíc alebo jej časť
        for b in B:
            if b[0].intersection(g).area>.25*g.area: b[1].append(g);b[0]=b[0].union(g).buffer(.01) if b[0].intersection(g).area<.97*g.area else b[0];break
        else: B.append([g,[g]])
    trat=unary_union([LineString(np.array(t.transform([k[0] for k in l],[k[1] for k in l])).T) for l in json.load(open(H+'/tatry-trat.json'))]);out=[]
    for g,part in B:
        if g.geom_type!='Polygon': g=max(g.geoms,key=lambda k:k.area)
        c=g.centroid;lo,la=inv.transform(c.x,c.y)
        if any(math.hypot(*(np.array(t.transform(q[1],q[0]))-(c.x,c.y)))<q[2] for q in z['nie']) or any(abs(q[0]-la)<9e-5 and abs(q[1]-lo)<14e-5 for q in HOTOVE): continue
        dt=g.distance(trat)
        if g.area<22 or dt>(230 if g.area<150 else 420 if g.area<500 else 900): continue
        r=np.array(g.minimum_rotated_rectangle.exterior.coords);k=[np.hypot(*(r[i+1]-r[i])) for i in range(2)];e=r[1]-r[0] if k[0]>k[1] else r[2]-r[1];e=e/np.hypot(*e)
        if e[0]<0: e=-e
        # os podľa najdlhších strán obrysu (min. obdĺžnik šikmého domu klame)
        ex=np.array(g.exterior.coords);d=np.diff(ex,axis=0);an=np.arctan2(d[:,1],d[:,0]);w=np.hypot(d[:,0],d[:,1]);f=np.angle((w**1.5*np.exp(4j*an)).sum())/4;h0=np.arctan2(e[1],e[0]);f+=round((h0-f)/(np.pi/2))*np.pi/2;e=np.array([math.cos(f),math.sin(f)]);nn=np.array([-e[1],e[0]])
        px=.5;q=(ex-(c.x,c.y));u=q@e;v=-(q@nn);u0,v0=u.min(),v.min();w_,h_=int((u.max()-u0)/px)+1,int((v.max()-v0)/px)+1;M=np.zeros((h_,w_),np.uint8);cv2.fillPoly(M,[np.round(np.stack([(u-u0)/px-.5,(v-v0)/px-.5],1)*16).astype(np.int32)],1,shift=4)
        gu,gv=np.meshgrid(u0+(np.arange(w_)+.5)*px,v0+(np.arange(h_)+.5)*px);gx=c.x+gu*e[0]-gv*nn[0];gy=c.y+gu*e[1]-gv*nn[1]
        D=A[np.clip((T-gy).astype(int),0,A.shape[0]-1),np.clip((gx-L).astype(int),0,A.shape[1]-1)].astype(float)
        kr=[];okr=g.buffer(3.5).exterior;
        for s in np.linspace(0,okr.length,48,endpoint=False): p=okr.interpolate(s);kr.append((p.x-c.x,p.y-c.y,float(min(dmp(p.x+a,p.y+b) for a in(-1.5,0,1.5) for b in(-1.5,0,1.5)))))
        k_=np.array(kr);f=k_[:,2]<np.percentile(k_[:,2],70);C=np.stack([np.ones(48),k_[:,0],k_[:,1]],1);pl=np.linalg.lstsq(C[f],k_[f,2],rcond=None)[0]
        for _ in range(8): # rovina zeme okolo domu: stromy a susedné domy sú nad ňou, preto má dolná strana väčšiu váhu
            r_=k_[:,2]-C@pl;w=np.sqrt(np.where(r_<0,.8,.2)/np.maximum(np.abs(r_),.15));pl=np.linalg.lstsq(np.vstack([C*w[:,None],[[0,4,0],[0,0,4]]]),np.r_[k_[:,2]*w,0,0],rcond=None)[0]
        if math.hypot(pl[1],pl[2])>.3: pl[1:]*=.3/math.hypot(pl[1],pl[2])
        z0=float(pl[0]);zs=z0
        global ROVNE;ROVNE=any(math.hypot(*(np.array(t.transform(q[1],q[0]))-(c.x,c.y)))<40 for q in z.get('rovne',[]))
        R=[]
        for a in obdlzniky(M,max(20,min(60,M.sum()*.04))): R+=rozdel(D,gu,gv,*a)
        o=[]
        for a,b,cc,d,k,lo_,hi,ch in R:
            gz=z0+pl[1]*float(gx[(cc+d)//2-1,(a+b)//2-1]-c.x)+pl[2]*float(gy[(cc+d)//2-1,(a+b)//2-1]-c.y)
            if max(lo_,hi)-gz<(2.4 if g.area<150 else 3): continue
            if g.area<100 and max(lo_,hi)-gz>10.5: lo_,hi=gz+3.2,gz+5.6;k=k if k in(1,2) else 1 # výšku malého domu zakryl strom
            m=I[np.clip(((J[1]-gy[cc:d,a:b])/J[2]).astype(int),0,I.shape[0]-1),np.clip(((gx[cc:d,a:b]-J[0])/J[2]).astype(int),0,I.shape[1]-1)].reshape(-1,3)
            m=np.median(m[m.sum(1)>np.percentile(m.sum(1),35)],0)[::-1]*(1.18,1.02,1.02);o.append([round(u0+a*px,1),round(u0+b*px,1),round(v0+cc*px,1),round(v0+d*px,1),k,round(lo_-z['nm'],1),round(hi-z['nm'],1),int(sum(int(min(255,x))<<s for x,s in zip(m*((.8,.6,.6) if m[0]>1.3*m[2] else (.72,)*3 if m.sum()>330 else (.85,)*3),(16,8,0)))),round(ch,2)])
        if o and g.area<350: # koruna nad malým domom: malá nerovná časť oveľa vyššia ako hlavná strecha
            h=max(o,key=lambda r:(r[1]-r[0])*(r[3]-r[2]))
            for r in o:
                if r is not h and max(r[5:7])>max(h[5:7])+4 and r[8]>1.2: r[4]=0;r[5]=r[6]=min(h[5:7])
        if not o or (g.area>200 and sum((r[1]-r[0])*(r[3]-r[2]) for r in o)<.4*g.area): continue # stavba je novšia ako laser, ostáva dom z mapy
        lo0,la0=z['p'][1],z['p'][0];kx=111412.88*math.cos(math.radians(la0))-93.5*math.cos(3*math.radians(la0));ll=lambda x,y:(lambda q:[round((q[0]-lo0)*kx,1),round((la0-q[1])*111200,1)])(inv.transform(x,y))
        s=ll(c.x,c.y);s2=ll(c.x+10*e[0],c.y+10*e[1]);sk=[]
        for x in part:
            y=x.representative_point();sk.append(ll(y.x,y.y))
        out.append({'c':s,'a':round(math.atan2(s2[1]-s[1],s2[0]-s[0]),3),'z':[round(z0-z['nm'],1),round(float(pl[1:]@e),3),round(float(-(pl[1:]@nn)),3)],'r':o,'s':sk,'S':round(g.area),'d':round(g.distance(trat)),'g':[round(la,5),round(lo,5)]})
    out.sort(key=lambda b:(b['c'][0]//250,b['c'][1]))
    print(n,len(P),'obrysov,',len(out),'budov,',sum(len(b['r']) for b in out),'častí');return out
ZN=''.join(chr(i) for i in range(35,127) if i!=92) # 91 znakov bez úvodzoviek a spätnej lomky
DR=[0,5,6,7,12,21]
def zabal(o):
    """strom = 6 znakov: x, z v metroch (+4000), výška po pol metri a druh; oproti číslam je súbor o polovicu menší"""
    c=lambda v:ZN[v//91]+ZN[v%91];T=sorted((o[i:i+4] for i in range(0,len(o),4)),key=lambda q:(q[0]//50,q[1]//50,q[0]));return ''.join(c(q[0]+4000)+c(q[1]+4000)+c(min(99,round(q[2]/5))*6+DR.index(q[3])) for q in T)
PRED=[] # miesta pred týmto: strom v ich okne už rastie
def okno_miest(x,y):
    o=np.zeros(len(x),bool)
    for k in PRED:
        a=np.load(W+k+'.npy',mmap_mode='r').shape;X,Y=t.transform(MIESTA[k]['p'][1],MIESTA[k]['p'][0]);o|=(np.abs(x-X)<a[1]/2-20)&(np.abs(y-Y)<a[0]/2-20)
    return o
def stromy(n,z,D):
    """stromy, ktoré v osade a pri trati naozaj stoja: vrcholy korún z lasera mimo lesa z mapy, budov, ciest a koľají; [x, z, výška v dm, druh]. Druh je odhad: tmavá koruna na snímke = ihličnan, svetlá = breza, smrekovec alebo jarabina."""
    from shapely import prepare,contains_xy,distance,points
    A=np.load(W+n+'.npy').astype(np.float32);rx,ry=A.shape[1]//2,A.shape[0]//2;lo0,la0=z['p'][1],z['p'][0];X0,Y0=t.transform(lo0,la0);L,T=int(X0)-rx,int(Y0)+ry;kx=111412.88*math.cos(math.radians(la0))-93.5*math.cos(3*math.radians(la0));I=cv2.imread(W+n+'-c.jpg');J=json.load(open(W+n+'-c.json'))
    A=np.where(np.isfinite(A),A,np.nanmedian(A));G=cv2.GaussianBlur(cv2.erode(A,np.ones((15,15))),(15,15),0);V=A-G;mx=cv2.dilate(V,np.ones((5,5)));pr=cv2.blur(V,(3,3));r,c=np.nonzero((V==mx)&(V>3.2)&(V<34)&(pr>V*.55));x=L+c+.5;y=T-r-.5
    P=lambda l:np.array(t.transform([q[0] for q in l],[q[1] for q in l])).T
    trat=unary_union([LineString(P(l)) for l in json.load(open(H+'/tatry-trat.json'))]);bud=[];les=[];ces=[]
    ok_=lambda a:a[:,0].max()>L and a[:,0].min()<L+2*rx and a[:,1].max()>T-2*ry and a[:,1].min()<T
    for w,C in (('building',bud),('landcover',les),('water',ces)):
        for p,ty,k in O[w]:
            if w=='landcover' and p.get('class')!='wood': continue
            if ty not in('Polygon','MultiPolygon'): continue
            for q in (k if ty=='MultiPolygon' else [k]):
                a=P(q[0])
                if len(a)>3 and ok_(a): C.append(Polygon(a,[P(h) for h in q[1:] if len(h)>3]).buffer(0))
    for p,ty,k in O['transportation']:
        if ty in('LineString','MultiLineString') and p.get('class') not in('rail',):
            for q in ([k] if ty=='LineString' else k):
                a=P(q)
                if ok_(a): ces.append(LineString(a).buffer(6 if p.get('class')=='aerialway' else 1.6 if p.get('class')=='path' else 4.2))
    B=unary_union(bud);N=unary_union([B.buffer(1.6),unary_union(ces),trat.buffer(5.5)]);F=unary_union(les);zona=unary_union([B.buffer(90),trat.buffer(120)]).intersection(trat.buffer(z.get('pas',350))).intersection(Polygon([(L+20,T-20),(L+2*rx-20,T-20),(L+2*rx-20,T-2*ry+20),(L+20,T-2*ry+20)]))
    for q in (N,F,zona): prepare(q)
    m=contains_xy(zona,x,y)&~contains_xy(N,x,y)&~contains_xy(F,x,y)&~okno_miest(x,y);x,y,v=x[m],y[m],V[r,c][m];o=[];S=[]
    for i in np.argsort(-v):
        if any(abs(x[i]-a)<3.2 and abs(y[i]-b)<3.2 for a,b in S[-400:]): continue
        a,b=int((x[i]-J[0])/J[2]),int((J[1]-y[i])/J[2]);w=I[max(0,b-5):b+6,max(0,a-5):a+6].reshape(-1,3)
        if not len(w): continue
        w=np.median(w,0);
        if w[1]<w[2]+2: continue # nie je zelené: stĺp, skala, stavba
        S.append((x[i],y[i]));lo,la=inv.transform(x[i],y[i]);h=int(abs(x[i]*7+y[i]*13))%100;sv=w[1]>105;d=(6 if h<45 else 12 if h<75 else 21) if sv else (0 if h<55 else 7 if h<80 else 12 if h<88 else 5)
        if z.get('ihl') and sv: d=12 if h<50 else 5 if h<75 else 0
        o+=[round((lo-lo0)*kx),round((la0-la)*111200),round(float(v[i])*10),d]
    print(n,len(o)//4,'stromov');D['t']=zabal(o)
    sk=[]
    for q in z.get('skry',[]):
        a,b=t.transform(q[1],q[0])
        for g in bud:
            if g.distance(Point(a,b))<q[2]: p=g.representative_point();lo,la=inv.transform(p.x,p.y);sk.append([round((lo-lo0)*kx,1),round((la0-la)*111200,1)])
    if sk: D['skry']=sk
    D['park']=[[[round((q[1]-lo0)*kx,1),round((la0-q[0])*111200,1)] for q in l] for l in z.get('park',[])]
LAN={}
def ciary(n,z):
    """mostíky, lanovky a pozemná lanovka: body [x, z, výška zeme alebo mostíka]"""
    A=np.load(W+n+'.npy');rx,ry=A.shape[1]//2,A.shape[0]//2;lo0,la0=z['p'][1],z['p'][0];X0,Y0=t.transform(lo0,la0);L,T=int(X0)-rx,int(Y0)+ry;kx=111412.88*math.cos(math.radians(la0))-93.5*math.cos(3*math.radians(la0))
    def bod(lo,la,f,r):
        x,y=t.transform(lo,la);c,d=int(x-L),int(T-y)
        if not (r<=c<2*rx-r and r<=d<2*ry-r): return None
        return [round((lo-lo0)*kx,1),round((la0-la)*111200,1),round(float(f(A[d-r:d+r+1,c-r:c+r+1]))-z['nm'],1)]
    def krok(C,k):
        P=[];q=[(np.array(t.transform(*C[i])),np.array(t.transform(*C[i+1]))) for i in range(len(C)-1)]
        for a,b in q: P+=[inv.transform(*(a+(b-a)*i/k_)) for k_ in [max(1,round(np.hypot(*(b-a))/k))] for i in range(k_)]
        return P+[tuple(C[-1])]
    R={};hot=[k for m in PRED for k in LAN.get(m,[])];LAN[n]=[]
    for m,C,w in z.get('mostiky',[]): R.setdefault('mostiky',[]).append([m,w,[q+bod(*p,lambda a:np.percentile(a,12),14)[2:] for p in krok(C,8) for q in [bod(*p,np.median,1)] if q]])
    vid=[]
    for pr,ty,c in O['transportation']:
        if pr.get('class')!='aerialway': continue
        for l in ([c] if ty=='LineString' else c):
            k=(round(l[0][0],4),round(l[0][1],4))
            if k in vid: continue
            vid.append(k);q=[bod(*p,lambda a:np.percentile(a,8),4) for p in krok(l,45 if pr['subclass'] in('platter','t-bar','j-bar','drag_lift','rope_tow') else 85 if pr['subclass']=='gondola' else 70)];ko=[int(q[0] is not None),int(q[-1] is not None)];v=[x for x in q if x]
            if len(v)>2 and len(v)>z.get('lan',.6)*len(q) and k not in hot: R.setdefault('lanovky',[]).append([pr['subclass'],v]+([] if ko==[1,1] else [ko]));LAN[n].append(k)
    if 'pozemna' in z: R['pozemna']=[q for q in (bod(*p,lambda a:np.percentile(a,25),2) for p in krok(z['pozemna'],12)) if q]
    return R
def potoky(n,z,D):
    """kamenisté korytá potokov do 160 m od trate: svetlé kamene na leteckej snímke najviac 16 m od čiary potoka z mapy. D['kor'] = plochy koryta, D['prud'] = čiary vody v nich, D['bal'] = balvany po 6 znakoch (x, z v metroch + 4000, polomer v dm). Poloha je zo snímky, veľkosť balvanov je odhad."""
    from shapely import prepare,contains_xy
    lo0,la0=z['p'][1],z['p'][0];kx=111412.88*math.cos(math.radians(la0))-93.5*math.cos(3*math.radians(la0));I=cv2.imread(W+n+'-c.jpg');J=json.load(open(W+n+'-c.json'));p=J[2];H_,W_=I.shape[:2];x0,y1=J[0],J[1];ram=Polygon([(x0,y1),(x0+W_*p,y1),(x0+W_*p,y1-H_*p),(x0,y1-H_*p)]).buffer(-6)
    P=lambda l:np.array(t.transform([q[0] for q in l],[q[1] for q in l])).T
    trat=unary_union([LineString(P(l)) for l in json.load(open(H+'/tatry-trat.json'))]);L_=[];ces=[];bud=[]
    for w,C in (('waterway',L_),('transportation',ces)):
        for pr,ty,c in O[w]:
            if ty not in('LineString','MultiLineString') or (w=='waterway' and (pr.get('brunnel')=='tunnel' or pr['class'] not in('stream','river'))) or (w!='waterway' and pr['class'] in('rail','aerialway','path')): continue
            C+=[LineString(P(l)) if w=='waterway' else LineString(P(l)).buffer(9.5 if pr['class'] in('primary','secondary','trunk') else 5) for l in ([c] if ty=='LineString' else c)]
    for pr,ty,c in O['building']:
        for q in (c if ty=='MultiPolygon' else [c]): bud.append(Polygon(P(q[0])).buffer(0))
    v=unary_union([l for l in L_ if l.intersects(ram)]).intersection(ram).intersection(trat.buffer(160))
    for k in PRED: # koryto v okne skoršieho miesta je už hotové
        a=np.load(W+k+'.npy',mmap_mode='r').shape;X,Y=t.transform(MIESTA[k]['p'][1],MIESTA[k]['p'][0]);dx,dy=a[1]/2-6,a[0]/2-6;v=v.difference(Polygon([(X-dx,Y-dy),(X+dx,Y-dy),(X+dx,Y+dy),(X-dx,Y+dy)]))
    D['kor'],D['prud'],D['bal']=[],[],''
    if v.is_empty or not z.get('potoky'): return # v obci by svetlé plochy boli dvory a chodníky
    zona=v.buffer(16).difference(unary_union([c for c in ces if c.intersects(ram)]+[b.buffer(4) for b in bud if b.intersects(ram)]+[trat.buffer(3.2)]));K=round(.5/p);A=cv2.resize(I,(W_//K,H_//K),interpolation=cv2.INTER_AREA);yy,xx=np.mgrid[0:A.shape[0],0:A.shape[1]];gx,gy=x0+(xx+.5)*p*K,y1-(yy+.5)*p*K
    M=np.zeros(A.shape[:2],np.uint8);q=lambda g:np.round((np.array(g.coords)-(x0,y1))*(1,-1)/(p*K)).astype(np.int32)
    for g in getattr(zona,'geoms',[zona]):
        T=np.zeros_like(M);cv2.fillPoly(T,[q(g.exterior)],1);cv2.fillPoly(T,[q(h) for h in g.interiors],0);M|=T
    B=A.astype(int);mn,mx=B.min(2),B.max(2);sv=((mn>118)&(mx-mn<46)&(M>0)).astype(np.uint8);S=cv2.morphologyEx(sv,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)));S=cv2.morphologyEx(S,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))&M
    bod=lambda x,y:(lambda g:[round((g[0]-lo0)*kx,1),round((la0-g[1])*111200,1)])(inv.transform(x,y));U=[]
    for c in cv2.findContours(S,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0]:
        if len(c)<8: continue
        g=Polygon((c[:,0]+.5)*(1,-1)*p*K+(x0,y1)).buffer(1).simplify(.7)
        if g.area>45 and g.geom_type=='Polygon': U.append(g)
    if not U: return
    U=unary_union(U);U=list(getattr(U,'geoms',[U]));D['kor']=[[bod(*q) for q in g.exterior.coords[:-1]] for g in U];V=unary_union(U)
    for l in getattr(v.intersection(V.buffer(3)),'geoms',[v.intersection(V.buffer(3))]):
        if l.geom_type=='LineString' and l.length>6: D['prud'].append([bod(*q) for q in l.simplify(.5).coords])
    # balvany: najsvetlejšie miesta v koryte, väčšie najprv, ďalej od trate redšie
    prepare(V);G=mn.astype(np.float32);G=np.where((sv>0)&contains_xy(V,gx,gy),G,0);r,c=np.nonzero((G>0)&(G==cv2.dilate(G,np.ones((3,3)))));o=[];rnd=np.random.default_rng(7);poz=[]
    for i in np.argsort(-G[r,c]):
        x,y=gx[r[i],c[i]],gy[r[i],c[i]];d=trat.distance(Point(x,y));R=min(1.3,.38+rnd.exponential(.22))*(1 if d<70 else 1.25)
        if any((x-a)**2+(y-b)**2<(1.5*(R+e)+(0 if d<70 else 1.6))**2 for a,b,e in poz): continue
        poz.append((x,y,R));g=bod(x,y);o.append((round(g[0]),round(g[1]),round(R*10)))
        if len(o)>=700: break
    f=lambda v:ZN[v//91]+ZN[v%91];D['bal']=''.join(f(a+4000)+f(b+4000)+f(e) for a,b,e in sorted(o,key=lambda q:(q[0]//50,q[1]//50)));print(n,len(U),'korýt',round(V.area),'m2,',len(o),'balvanov')
if __name__=='__main__':
    D=json.load(open(VON)) if os.path.exists(VON) else {}
    for n in sys.argv[1:] or MIESTA:
        z=MIESTA[n];PRED[:]=[k for k in list(MIESTA)[:list(MIESTA).index(n)] if k in D];HOTOVE[:]=[b['g'] for k in PRED for b in D[k]['b']];B=miesto(n,z)
        for m in z['mena']:
            x=min(B,key=lambda b:math.hypot((b['g'][0]-m[0])*111200,(b['g'][1]-m[1])*72800));d=math.hypot((x['g'][0]-m[0])*111200,(x['g'][1]-m[1])*72800)
            if d>45: print('nenašiel sa',m,round(d));continue
            x['m'],x['t'],x['w']=m[2],m[3],int(m[4],16)
            if len(m)>5: x['st']=int(m[5],16)
            if len(m)>6: x['v']=m[6]
        D[n]={'n':z['n'],'p':z['p'],'nm':z['nm'],'b':B,**ciary(n,z)};stromy(n,z,D[n]);potoky(n,z,D[n])
    json.dump(D,open(VON,'w'),separators=(',',':'),ensure_ascii=False);print(os.path.getsize(VON)//1024,'kB')
