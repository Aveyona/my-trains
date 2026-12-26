# My Trains: pracovný krok výroby assets/okraj (poradie: orto.py priprava, letecke.py, vysky.py, laser.py, spoj-okolie.py, okraj.py, riedke.py). Cesty /tmp/orto a /tmp/okraj sú pracovné priečinky.
"""budovy a stromy z laserového skenovania: python3 laser.py beh [test lat lon]"""
import sys,os,json,pickle,math,gzip,collections,time,numpy as np,cv2
sys.path.insert(0,'/tmp/orto');sys.path.insert(0,'/tmp/orto/li')
L='/tmp/orto/li/'
class F:
    X0={'DMP1':(-591662,-1132310),'DMR5':(-594413,-1132310)}
    def __init__(s,f):
        z=np.load(L+f+'.npz');s.nx=-(-int(z['meta'][0])//128);s.x0,s.y0=s.X0[f];S=np.load(L+f+'_idx.npy');s.S={int(q):i for i,q in enumerate(S)};s.D=np.memmap(L+f+'.dat',np.uint16,'r',shape=(len(S),128,128));s.ok=np.load(L+f+'_ok.npy')
    def okno(s,x,y,w,h): # x = západ, y = sever (celé metre); vráti metre, NaN = nie je
        o=np.full((h,w),np.nan,np.float32);c0,r0=x-s.x0,s.y0-y
        for r in range(r0//128,(r0+h-1)//128+1):
            for c in range(c0//128,(c0+w-1)//128+1):
                i=s.S.get(r*s.nx+c)
                if i is None or not s.ok[i]: continue
                a,b,e,d=max(c0,c*128),max(r0,r*128),min(c0+w,c*128+128),min(r0+h,r*128+128);v=s.D[i,b-r*128:d-r*128,a-c*128:e-c*128].astype(np.float32)/20;v[v<50]=np.nan;o[b-r0:d-r0,a-c0:e-c0]=v
        return o
def tvar(h,u,v,U,V):
    """h = výšky nad terénom, u, v = poloha v osiach obdĺžnika (polovice U ≥ V); vráti [tvar, odkvap, sklon na meter, odchýlka, výška]"""
    md=float(np.median(h));o=[('p',md,0.,float(np.sqrt(np.mean(np.clip(np.abs(h-md),0,3)**2))),md)]
    for t,x in (('s',V-np.abs(v)),('n',U-np.abs(u)),('v',np.minimum(V-np.abs(v),U-np.abs(u))),('u',v+V)):
        w=np.ones(len(h));
        for _ in range(4):
            A=np.stack([np.ones_like(x),x],1)*w[:,None];c,*_=np.linalg.lstsq(A,h*w,rcond=None);r=np.abs(h-c[0]-c[1]*x);w=1/np.maximum(.25,r)**.5
        o.append((t,float(c[0]),float(c[1]),float(np.sqrt(np.mean(np.clip(r,0,3)**2))),float(c[0]+c[1]*(V if t!='n' else U))))
    p=o[0];k=min(o[1:],key=lambda q:q[3]+(.04 if q[0] in 'nu' else 0)+(.02 if q[0]=='v' else 0)+(9 if q[0]!='u' and q[2]<.1 else 0)+(9 if q[2]>2.2 else 0));q1,q2,q3=np.percentile(h,(12,88,96))
    if p[3]<.3 or q2-q1<.9: return p
    if k[3]<.75 and k[3]<p[3]*.85: return p if k[0]=='u' and abs(k[2])<.08 else k
    if q2-q1<1.5: return p
    e=float(q1)-.25;return ('s',e,min(float(q3)-e,V*1.1)/V,k[3],float(q3)) # členitý dom: odkvap a hrebeň z výšok
def budova(P,A,B,x0,y0):
    """P = pôdorys, A = povrch, B = terén (výrez okolo)"""
    p=(P-(x0,y0))*(1,-1);m=np.zeros(A.shape,np.uint8);cv2.fillPoly(m,[np.round((p-.5)*16).astype(np.int32)],1,shift=4);vy=(np.nan_to_num(A-B)>1.8).astype(np.float32);sx=sy=0;n_=int(m.sum())
    if n_>20: # pôdorys z mapy býva o meter či dva posunutý
        rg=cv2.dilate(m,np.ones((5,5),np.uint8))-m;W_=m.astype(np.float32)-rg.astype(np.float32)*.6;bs=-1e9
        for dy in (-2,-1,0,1,2):
            for dx in (-2,-1,0,1,2):
                v_=float((np.roll(np.roll(vy,-dy,0),-dx,1)*W_).sum())-(abs(dx)+abs(dy))*.03*n_
                if v_>bs: bs=v_;sx,sy=dx,dy
        A=np.roll(np.roll(A,-sy,0),-sx,1);B=np.roll(np.roll(B,-sy,0),-sx,1)
    (cx,cy),(a,b),g=cv2.minAreaRect(p.astype(np.float32));g=math.radians(g)
    if a<b: a,b=b,a;g+=math.pi/2
    r,c=np.nonzero(m);x,y=c+.5-cx,r+.5-cy;u,v=x*math.cos(g)+y*math.sin(g),-x*math.sin(g)+y*math.cos(g);d=cv2.distanceTransform(m,cv2.DIST_L2,3)[r,c];h=A[r,c]-B[r,c];k=(d>1.2)&~np.isnan(h)
    if k.sum()<6: k=~np.isnan(h)
    if k.sum()<4: return None
    h,u,v=h[k],u[k],v[k]
    if np.median(h)<1.2: return ['0',round(float(np.median(h)),1),0,0,0]
    t=tvar(h,u,v,a/2,b/2);return [t[0],round(t[1],2),round(t[2],3),round(t[3],2),round(float(np.percentile(h,97)),1)]
def stromy(n,ok):
    """n = výška nad terénom, ok = maska; vráti [stĺpec, riadok, výška, polomer]"""
    s=cv2.GaussianBlur(n,(0,0),.75);o=[];H=s.max()
    mx=np.zeros(n.shape,bool)
    for lo,hi,w in ((1.8,5,3),(5,11,5),(11,99,7)): mx|=(s>=lo)&(s<hi)&(s>=cv2.dilate(s,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(w,w)))-1e-4)
    for r,c in zip(*np.nonzero(mx&ok)):
        h=float(n[max(0,r-1):r+2,max(0,c-1):c+2].max());z=n[max(0,r-1):r+2,max(0,c-1):c+2]
        if (z>h*.45).sum()<5: continue # stožiar, drôt
        R=[]
        for a,b in ((1,0),(-1,0),(0,1),(0,-1),(.7,.7),(.7,-.7),(-.7,.7),(-.7,-.7)):
            q=h;k=1
            while k<9:
                i,j=int(round(r+b*k)),int(round(c+a*k))
                if not(0<=i<n.shape[0] and 0<=j<n.shape[1]) or s[i,j]<h*.5 or s[i,j]>q+.25: break
                q=min(q,s[i,j]);k+=1
            R.append(k-.5)
        o.append((int(c),int(r),round(h,1),round(float(np.mean(sorted(R)[1:7])),1)))
    return o
Q=500
def blok(z):
    global DP,DR
    if 'DP' not in globals(): DP,DR=F('DMP1'),F('DMR5')
    (i,j),K,B,okol=z;M=50;x0,y0=i*Q-M,(j+1)*Q+M;w=Q+2*M;A=DP.okno(x0,y0,w,w);T=DR.okno(x0,y0,w,w);f={}
    for b,P in B.items():
        a=np.floor(P.min(0)).astype(int)-3;e=np.ceil(P.max(0)).astype(int)+4;c0,r0,c1,r1=a[0]-x0,y0-e[1],e[0]-x0,y0-a[1]
        if c0>=0 and r0>=0 and c1<=w and r1<=w: AA,TT=A[r0:r1,c0:c1],T[r0:r1,c0:c1]
        else: AA,TT=DP.okno(a[0],e[1],e[0]-a[0],e[1]-a[1]),DR.okno(a[0],e[1],e[0]-a[0],e[1]-a[1])
        try: q=budova(P,AA,TT,a[0],e[1])
        except Exception: q=None
        if q: f[b]=q
    bm=np.zeros((w,w),np.uint8)
    for P in list(B.values())+okol: cv2.fillPoly(bm,[np.round((P-(x0,y0))*(1,-1)-.5).astype(np.int32)],1)
    k=np.full((w,w),255,np.uint8)
    for a,b in K:
        c,r=int(a-x0),int(y0-b)
        if 0<=c<w and 0<=r<w: k[r,c]=0
    d=cv2.distanceTransform(k,cv2.DIST_L2,5);n=np.nan_to_num(A-T,nan=0);n[n<0]=0;n[n>60]=0;bd=cv2.dilate(bm,np.ones((3,3),np.uint8))
    n2=np.where(bd>0,0,n);S=[]
    if (d<80).any(): S=[[x0+c+.5,y0-r-.5,h,R] for c,r,h,R in stromy(n2,(d<80)&(d>3.6)) if M<=c<M+Q and M<=r<M+Q]
    return f,S
def beh(vyr=None):
    K,B=pickle.load(open(L+'body.pkl','rb'));G=collections.defaultdict(lambda:[[],{},[]])
    for a,b in K:
        for i in {int((a-130)//Q),int(a//Q),int((a+130)//Q)}:
            for j in {int((b-130)//Q),int(b//Q),int((b+130)//Q)}: G[i,j][0].append((a,b))
    for i,P in B.items(): c=P.mean(0);G[int(c[0]//Q),int(c[1]//Q)][1][i]=P
    for i,P in B.items():
        c=P.mean(0)
        for a in {int((c[0]-60)//Q),int((c[0]+60)//Q)}:
            for b in {int((c[1]-60)//Q),int((c[1]+60)//Q)}:
                if (a,b)!=(int(c[0]//Q),int(c[1]//Q)) and (a,b) in G: G[a,b][2].append(P)
    J=[(k,*v) for k,v in sorted(G.items()) if not vyr or k in vyr];print('blokov',len(J),flush=True);import multiprocessing as mp;F_={};S=[];t=time.time()
    with mp.Pool(2) as p:
        for n,(f,s) in enumerate(p.imap_unordered(blok,J,chunksize=8)):
            F_.update(f);S+=s
            if n%1000==0: print(n,len(F_),len(S),round(time.time()-t),flush=True)
    return F_,S
if __name__=='__main__':
    F_,S=beh();json.dump({'b':F_,'s':S},open('/tmp/orto/laser.json','w'),separators=(',',':'));print('budov',len(F_),'stromov',len(S),collections.Counter(v[0] for v in F_.values()))
