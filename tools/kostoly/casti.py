"""Kostoly 4: rozklad pôdorysu na lode, kňazisko, ramená a prístavby podľa výšok; telo a helma veží. Pracovný priečinok je v premennej KOSTOLY (/tmp/kostoly)."""
import os;W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/'
# lode: rozklad pôdorysu na časti podľa výšky a šírky; veže: šírka tela, odkvap, helma
import pickle,json,math,numpy as np,cv2
from shapely.geometry import Polygon,box,MultiPolygon
from shapely import affinity
O=pickle.load(open(W+'veze.pkl','rb'));L={l['id']:l for l in json.load(open(W+'l.json'))};B=json.load(open(W+'pod.json'));R=pickle.load(open(W+'vyr.pkl','rb'))
def kusy(g,mn=5): 
    G=list(g.geoms) if hasattr(g,'geoms') else [g];return [q for q in G if q.geom_type=='Polygon' and q.area>mn]
def cast(P,H,cx,cy,g,typ=None):
    """výšky v uv kuse: odkvap, hrebeň, konce"""
    x0,y0,x1,y1=P.bounds;P=P.buffer(0)
    q=affinity.translate(affinity.rotate(P,g,origin=(0,0),use_radians=True),cx,cy);m=np.zeros(H.shape,np.uint8);cv2.fillPoly(m,[np.round((np.array(q.exterior.coords)-.5)*16).astype(np.int32)],1,shift=4);d=cv2.distanceTransform(m,cv2.DIST_L2,3);h=H[(d>.9)&(m>0)]
    if len(h)<4: h=H[m>0]
    if len(h)<2: return None
    e=H[(m>0)&(d>.6)&(d<=2.2)];hr=float(np.percentile(h,88));od=float(np.percentile(e if len(e)>3 else h,45));w=min(x1-x0,y1-y0)/2;k=min(.55,1.4/max(1.5,w));ev=(od-hr*k)/(1-k);return ev,hr,w,m,d
V={}
for i,o in O.items():
    if 'zle' in o: continue
    H=o['H'];cx,cy=o['c'];x0,y0,_=R[i];P=[Polygon((np.array(p)-(x0,y0))*(1,-1)) for p in B[i] if len(p)>3];P=max(P,key=lambda p:p.area).buffer(0)
    if P.geom_type!='Polygon': P=max(P.geoms,key=lambda p:p.area)
    P=P.simplify(.35)
    # os: prevládajúci smer stien
    c=np.array(P.exterior.coords);dv=np.diff(c,axis=0);ln=np.hypot(*dv.T);an=np.arctan2(dv[:,1],dv[:,0]);g=float(np.angle(np.sum(ln**1.5*np.exp(4j*an)))/4)
    U=lambda p:affinity.rotate(affinity.translate(p,-cx,-cy),-g,origin=(0,0),use_radians=True)
    Q=U(P);a,b,c_,d_=Q.bounds
    if d_-b>(c_-a)*1.05: g+=math.pi/2;Q=U(P);a,b,c_,d_=Q.bounds
    # veže
    T=[];Ho=H
    for v in o['V']:
        pr=v['pr'];z=np.array([p[0] for p in pr]);s=np.sqrt(np.array([p[1] for p in pr]));zz=max(o['hr']+.8,3)
        K=z>=zz;z,s=z[K],s[K]
        if len(z)<3 or v['mx']-o['hr']<2.4: continue
        # strom: súvislá časť siaha mimo pôdorysu
        n,lab=cv2.connectedComponents((H>=max(zz,v['mx']*.55)).astype(np.uint8),connectivity=4);k=lab==lab[v['py'],v['px']];mm=np.zeros(H.shape,np.uint8);cv2.fillPoly(mm,[np.round((np.array(P.exterior.coords)-.5)*16).astype(np.int32)],1,shift=4);von=float((k&(cv2.dilate(mm,np.ones((5,5),np.uint8))==0)).sum())/max(1,k.sum())
        if von>.3: continue
        kd=cv2.dilate(k.astype(np.uint8),np.ones((5,5),np.uint8))>0;zv=H[(mm>0)&~kd];rz=float(np.percentile(zv,95)) if len(zv)>12 else o['hr']
        if v['mx']-rz<(2.2 if T else 1.8): continue
        # telo: najnižšia dlhšia plocha s takmer stálou šírkou
        w=None;j=len(z)-1
        best=None
        for e in range(len(z)-1,1,-1):
            f=e
            while f>0 and s[f-1]>s[e]*.9: f-=1
            if (e-f)*.5>=1.5 and s[e]>=1.6: best=(f,e);break
        if best: f,e=best;w=float(np.median(s[f:e+1]));za=float(z[f])
        elif v['mx']-max(rz,o['hr'])<5 and s[-1]>(4.2 if T else 6.2) and s[-1]>1.4*s[max(0,len(s)-4)]: continue # hrebeň strechy, nie veža
        else: e=len(z)-1;w=float(s[e]);za=float(z[e]);f=e
        he=[(round(float(z[q]),1),round(float(s[q]),2)) for q in range(f)]
        top=v['mx'];n,lab=cv2.connectedComponents((H>=za-.4).astype(np.uint8),connectivity=4);k=(lab==lab[v['py'],v['px']]);r_,q_=np.nonzero(k);
        X,Y=(q_.mean()+.5,r_.mean()+.5) if k.sum()<w*w*2.2 else (v['px']+.5,v['py']+.5)
        p=U(box(X-.1,Y-.1,X+.1,Y+.1)).centroid;T.append(dict(u=round(p.x,1),v=round(p.y,1),w=round(max(1.4,w-.25),1),za=round(za,1),top=round(top,1),he=he[::-1],S=v['S']));
        cv2.circle(mm,(int(X),int(Y)),int(w*.75+1),0,-1);kd=cv2.dilate(k.astype(np.uint8),np.ones((5,5),np.uint8))>0;H=np.where(kd&(H>rz-.5),min(rz-.3,za),H)
    # hlavná časť: vysoké bunky
    al=cast(Q,H,cx,cy,g)
    if not al: continue
    _,hr,_,m,d=al;yy,xx=np.nonzero(m);h=H[yy,xx];pu=(xx+.5-cx)*math.cos(g)+(yy+.5-cy)*math.sin(g);pv=-(xx+.5-cx)*math.sin(g)+(yy+.5-cy)*math.cos(g);hr=float(np.percentile(h,85));hi=h>hr*.6
    if hi.sum()<8: continue
    u0,u1=np.percentile(pu[hi],(1,99));v0,v1=np.percentile(pv[hi],(1.5,98.5));u0-=.5;u1+=.5;v0-=.5;v1+=.5
    if u0-a<2.2:u0=a
    if c_-u1<2.2:u1=c_
    if v0-b<2.2:v0=b
    if d_-v1<2.2:v1=d_
    C=[]
    for r in (box(a-1,b-1,u0,d_+1),box(u1,b-1,c_+1,d_+1),box(u0,b-1,u1,v0),box(u0,v1,u1,d_+1)):
        for q in kusy(Q.intersection(r)):
            t=cast(q,H,cx,cy,g)
            if t and t[1]>2: C.append((q,t[0],t[1],'p'))
    # koniec, kde je z pôdorysu už len veža, k lodi nepatrí
    for t in T:
        if t['w']<2.6: continue
        for s_ in (0,1):
            a_,b_=(t['u']-t['w']/2-1.5,t['u']+t['w']/2) if s_==0 else (t['u']-t['w']/2,t['u']+t['w']/2+1.5)
            if (s_==0 and a_<u0+.8+1.5 and b_<u1-4) or (s_==1 and b_>u1-.8-1.5 and a_>u0+4):
                e_=Q.intersection(box(min(a_,u0) if s_==0 else a_+.6,-999,b_-.6 if s_==0 else max(b_,u1),999)).bounds
                if e_ and e_[3]-e_[1]<t['w']+2.6:
                    if s_==0:u0=max(u0,b_-.3)
                    else:u1=min(u1,a_+.3)
    M=Q.intersection(box(u0,v0,u1,v1));M=max(kusy(M,1) or [Q],key=lambda p:p.area)
    # ramená priečnej lode: časti, ktoré trčia z prevládajúcej šírky lode
    N=max(3,int(round((u1-u0)/1.)));st=(u1-u0)/N;kr=[M.intersection(box(u0+k*st+.1,-999,u0+(k+1)*st-.1,999)).bounds or (0,0,0,0) for k in range(N)];lo_=np.median([q[1] for q in kr]);hi_=np.median([q[3] for q in kr]);js=hi_-lo_
    if js>3:
        for r_,vn_ in ((box(-999,-999,999,lo_-.01),-1),(box(-999,hi_+.01,999,999),1)):
            for q in kusy(M.intersection(r_),8):
                bb=q.bounds
                if bb[3]-bb[1]<2 or bb[2]-bb[0]<2.5: continue
                t=cast(q,H,cx,cy,g)
                if not t: continue
                if bb[2]-bb[0]>.62*(u1-u0) or t[1]<hr*.62: C.append((q,t[0],t[1],'p'))
                else: C.append((q.union(box(bb[0]+.01,lo_+js/2,bb[2]-.01,lo_+.05) if vn_<0 else box(bb[0]+.01,hi_-.05,bb[2]-.01,hi_-js/2)).buffer(.02).buffer(-.02),t[0],max(t[1],t[0]+1),'r'+str(int(vn_>0))))
        M=max(kusy(M.intersection(box(-999,lo_-1.9 if lo_-M.bounds[1]<2 else lo_,999,hi_+1.9 if M.bounds[3]-hi_<2 else hi_)),1),key=lambda p:p.area)
    N=max(3,int(round((u1-u0)/1.)));st=(u1-u0)/N;sw=[];sr=[]
    for k in range(N):
        t=M.intersection(box(u0+k*st,-999,u0+(k+1)*st,999));sw.append(t.area/st);q=h[(pu>=u0+k*st-.3)&(pu<u0+(k+1)*st+.3)&(pv>v0)&(pv<v1)];sr.append(np.percentile(q,92) if len(q)>2 else hr)
    sw,sr=np.array(sw),np.array(sr);cw,cr=np.cumsum(np.r_[0,sw]),np.cumsum(np.r_[0,sr]);qw,qr=np.cumsum(np.r_[0,sw**2]),np.cumsum(np.r_[0,sr**2]);ce=lambda i_,j_:(qw[j_]-qw[i_]-(cw[j_]-cw[i_])**2/(j_-i_))*.5+(qr[j_]-qr[i_]-(cr[j_]-cr[i_])**2/(j_-i_))*2
    D=[0]+[1e9]*N;Bk=[0]*(N+1)
    for j in range(1,N+1):
        for q in range(0,j):
            if (j-q)*st<3 and not(q==0 and j==N): continue
            k=D[q]+ce(q,j)+26+.02*N
            if k<D[j]:D[j]=k;Bk[j]=q
    j=N;S=[]
    while j>0:S.append((Bk[j],j));j=Bk[j]
    S=S[::-1];ro=[]
    for n_,(p,q) in enumerate(S):
        for t in kusy(M.intersection(box(u0+p*st,-999,u0+q*st,999)),3):
            z=cast(t,H,cx,cy,g)
            if z: C.append((t,z[0],z[1],'h%d%d'%(n_>0,n_<len(S)-1)))
    ix=[q for q in range(len(C)) if C[q][3][0]=='h'] # takmer rovnako vysoké susedné časti majú spoločný hrebeň a odkvap
    for a_,b_ in zip(ix,ix[1:]):
        A_,B_=C[a_],C[b_];na,nb=A_[0].area,B_[0].area
        if abs(A_[2]-B_[2])<1.5 and abs((A_[0].bounds[3]-A_[0].bounds[1])-(B_[0].bounds[3]-B_[0].bounds[1]))<2.5:
            e_,h_=(A_[1]*na+B_[1]*nb)/(na+nb),(A_[2]*na+B_[2]*nb)/(na+nb);C[a_]=(A_[0],e_,h_,A_[3]);C[b_]=(B_[0],e_,h_,B_[3])
    gl=max([C[q] for q in ix],key=lambda q:q[0].area) if ix else (0,0,0);ne=min(gl[1],gl[2]-1.5);C=[(p_,max(min(e_,gl[2]-1.5),ne*.92),min(max(h_,ne*.92+1.5),gl[2]),y_) if y_[0]=='r' else (p_,e_,h_,y_) for p_,e_,h_,y_ in C] # rameno má odkvap ako loď
    out=[]
    C=[(max(kusy(t.simplify(.3).buffer(0),0),key=lambda p:p.area),a,b,c) for t,a,b,c in C if kusy(t.simplify(.3).buffer(0),0)]
    for t,ev,hr_,ty in C:
        fl=hr_-ev<1.0;ev=max(2.2,min(ev,hr_-.2));bu=t.bounds;L_,W_=bu[2]-bu[0],bu[3]-bu[1];k=1 if (L_>=W_*.75 or (ty[0]=='h' and ty!='h00')) else 0
        if ty[0]=='r': k=0
        # konce: štít alebo valba podľa výšky pri konci hrebeňa
        ko=[]
        for s in (0,1):
            if k: uu=bu[0]+1.6 if s==0 else bu[2]-1.6;f=(abs(pu-uu)<1.1)&(abs(pv-(bu[1]+bu[3])/2)<1.3)
            else: uu=bu[1]+1.6 if s==0 else bu[3]-1.6;f=(abs(pv-uu)<1.1)&(abs(pu-(bu[0]+bu[2])/2)<1.3)
            ko.append(1 if f.any() and np.median(h[f])>ev+(hr_-ev)*.68 else 0)
        if ty[0]=='r': ko[1-int(ty[1])]=1
        if ty[0]=='h' and k: ko=[1 if ty[1]=='1' else ko[0],1 if ty[2]=='1' else ko[1]]
        out.append(dict(p=[[round(x,1),round(y,1)] for x,y in list(t.exterior.coords)[:-1]],e=round(ev,1),r=round(hr_,1),k=k,ko=ko,fl=int(fl),t=ty))
    V[i]=dict(g=g,cx=cx+x0,cy=y0-cy,sh=o['sh'],T=T,C=out,hr=o['hr'],gr=o['gr'])
pickle.dump(V,open(W+'casti.pkl','wb'));import collections
print(len(V),collections.Counter(len(v['C']) for v in V.values()),collections.Counter(len(v['T']) for i,v in V.items() if L[i]['S']>90),collections.Counter(len(v['T']) for i,v in V.items() if L[i]['S']<=90))
