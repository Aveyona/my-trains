# My Trains: pracovný krok výroby assets/okraj (poradie: orto.py priprava, letecke.py, vysky.py, laser.py, spoj-okolie.py, okraj.py, riedke.py). Cesty /tmp/orto a /tmp/okraj sú pracovné priečinky.
# python3 pas.py zoznam | beh DMP1|DMR5 [vlákna]
from li import *
import gzip,math,os,threading,concurrent.futures as cf,bisect,pickle,imagecodecs as ic
sys.path.insert(0,'/home/claude/my-trains/tools')
ORI={'DMP1':(-591662.0,-1132310.0),'DMR5':(-594413.0,-1132310.0)}
def tr():
    from pyproj import CRS,Transformer
    from pyproj.aoi import AreaOfInterest
    return Transformer.from_crs(CRS.from_epsg(4326),CRS.from_epsg(8353),always_xy=True,area_of_interest=AreaOfInterest(16.8,47.7,22.6,49.6))
A=750.;R=6378137.;ll=lambda x,y:(np.degrees(x/R),np.degrees(2*np.arctan(np.exp(y/R))-np.pi/2))
def zoznam():
    Q=json.load(gzip.open('/tmp/orto/stvorce.json.gz','rt'));t=tr();K=[];B={};P=[];I=[];n=[]
    for x,y,k,b in Q:
        K+=[(x*A+u,y*A+v) for u,v in k]
        for i,p in b.items(): I.append(i);n.append(len(p)//2);P.append(np.array(p,float).reshape(-1,2)+(x*A,y*A))
    K=np.array(K);X,Y=t.transform(*ll(K[:,0],K[:,1]));K=np.stack([X,Y],1);P=np.concatenate(P);X,Y=t.transform(*ll(P[:,0],P[:,1]));P=np.stack([X,Y],1).round(2);s=0
    for i,m in zip(I,n): B[i]=P[s:s+m];s+=m
    pickle.dump((K.round(1),B),open('body.pkl','wb'));C=np.array([q.mean(0) for q in B.values()])
    for f in ORI:
        W,H,*_=np.load(f+'.npz')['meta'];nx=-(-W//128);x0,y0=ORI[f];S=set()
        for a in (-82,0,82):
            for b in (-82,0,82): S|=set((((y0-K[:,1]-b)//128).astype(int)*nx+((K[:,0]+a-x0)//128).astype(int)).tolist())
        for a in (-12,12):
            for b in (-12,12): S|=set((((y0-C[:,1]-b)//128).astype(int)*nx+((C[:,0]+a-x0)//128).astype(int)).tolist())
        S=np.array(sorted(q for q in S if 0<=q<nx*(-(-H//128))));np.save(f+'_idx.npy',S);L=np.load(f+'.npz')['len'];print(f,len(S),L[S].sum()/1e9,'GB',(L[S]<1000).sum())
import rasterio,warnings
warnings.simplefilter('ignore')
def dl(s):
    T=[(256,4,1,128),(257,4,1,128),(258,3,1,32),(259,3,1,5),(262,3,1,1),(277,3,1,1),(317,3,1,1),(322,3,1,128),(323,3,1,128),(324,4,1,0),(325,4,1,len(s)),(339,3,1,3)]
    h=b'II*\0\x08\0\0\0'+struct.pack('<H',len(T));o=8+2+12*len(T)+4
    for t,y,n,v in T: h+=struct.pack('<HHII',t,y,n,o if t==324 else v)
    with rasterio.MemoryFile(h+b'\0\0\0\0'+s) as m,m.open() as r: return r.read(1)
class Kot:
    def __init__(s,c,u): s.z=threading.Lock();s.u=[0,u];s.c=[0,c]
    def kde(s,u):
        with s.z:
            i=min(len(s.u)-2,max(0,bisect.bisect(s.u,u)-1));a,b=s.u[i],s.u[i+1];return s.c[i]+(u-a)*(s.c[i+1]-s.c[i])/(b-a),min(u-a,b-u)
    def pridaj(s,u,c):
        with s.z:
            i=bisect.bisect(s.u,u)
            if i<len(s.u) and i>0 and (c<s.c[i-1]-9 or c>s.c[i]+9): return
            if s.u[i-1]!=u: s.u.insert(i,u);s.c.insert(i,c)
def beh(f,nv=10):
    z=np.load(f+'.npz');off,ln=z['off'],z['len'];W,H,tw,th,st,cl,us=map(int,z['meta']);S=np.load(f+'_idx.npy');po=np.argsort(off,kind='stable');inv=np.empty_like(po);inv[po]=np.arange(len(po));off,ln=off[po],ln[po];S=inv[S];u=S0+[k for k in json.load(open('/tmp/orto/lz.json')) if k.startswith(f)][0]+'.zip';ko=Kot(cl,us)
    if os.path.exists(f+'_kot.json'): ko.u,ko.c=json.load(open(f+'_kot.json'))
    m='r+' if os.path.exists(f+'.dat') else 'w+';D=np.memmap(f+'.dat',np.uint16,m,shape=(len(S),128,128));ho=np.load(f+'_ok.npy') if os.path.exists(f+'_ok.npy') else np.zeros(len(S),np.uint8)
    J=[];cur=[]
    for j in sorted(np.nonzero(ho==0)[0],key=lambda j:S[j]):
        if cur and off[S[j]]-(off[S[cur[-1]]]+ln[S[cur[-1]]])>220000 or cur and off[S[j]]-off[S[cur[0]]]>3_000_000: J.append(cur);cur=[]
        cur.append(int(j))
    J.append(cur);t0=time.time();h=[0,0,0,0];print(f,'behov',len(J),flush=True)
    def cita(c0,c1):
        c0=max(0,int(c0));c1=min(cl,max(int(c1),c0+1000));d=rd(u,st+c0,c1-c0);h[2]+=len(d);o,kd,e=rozbal(d);return c0,o,kd,len(d)
    dl_=off[1:]-off[:-1];KL=(dl_[:-1]<<20)+dl_[1:];KP=np.argsort(KL,kind='stable');KS=KL[KP]
    def zarovnaj(o,ou): # začiatky dlaždíc: kód vynulovania slovníka po kóde konca; dve dĺžky za sebou určia miesto v celom súbore
        x=np.where(o>255,0,o).astype(np.int64);a=x[:-1];C=np.nonzero((a==128)&(x[1:]<64))[0];C=C[C>4];w=x[C-3]<<16|x[C-2]<<8|x[C-1];m=np.zeros(len(C),bool)
        for z_ in range(8): m|=((w>>z_)&511==257)&((w&((1<<z_)-1))==0)
        C=C[m];R={}
        if len(C)<3: return None
        i,j=np.nonzero(np.triu(C[None]-C[:,None]>=1000)&(C[None]-C[:,None]<=75000));q1=C[j]-C[i] # dvojice začiatkov
        sj=np.searchsorted(i,j,'left');ej=np.searchsorted(i,j,'right');n_=ej-sj;k=np.repeat(np.arange(len(i)),n_);w=np.arange(n_.sum())-np.repeat(np.cumsum(n_)-n_,n_)+np.repeat(sj,n_) # nadväzujúce dvojice
        if not len(k): return None
        key=(q1[k]<<20)+q1[w];f0=np.searchsorted(KS,key,'left');f1=np.minimum(np.searchsorted(KS,key,'right'),f0+40)
        for x_,a_,b_ in zip(C[i[k]][f1>f0].tolist(),f0[f1>f0].tolist(),f1[f1>f0].tolist()):
            for z_ in range(a_,b_): p=int(off[KP[z_]])-x_;R[p]=R.get(p,0)+1
        if not R: return None
        for p in sorted(R,key=lambda p:-R[p])[:6]: # overenie: na čakaných miestach musia dlaždice naozaj začínať
            i,j=np.searchsorted(off,[p+40000,p+len(o)-4]);E=off[i:j];E=E[ln[i:j]>1500]
            if len(E)>=2 and np.isin(E-p,C).mean()>.7: return p
        return None
    def jeden(js):
        a,b=int(off[S[js[0]]]),int(off[S[js[-1]]]+ln[S[js[-1]]])
        for pok in range(7):
            ca,da=ko.kde(a);cb,_=ko.kde(b);mg=min(12000+.006*da,150000)*(1+pok)
            c0,o,kd,n=cita(ca-mg-120000,cb+mg+3000)
            if o is None: continue
            ou=ko.kde_u(c0+kd/8) if 0 else a-(ca-c0-kd/8)/.973
            p=zarovnaj(o,ou)
            if p is None: h[3]+=1; continue
            ko.pridaj(p,c0+kd/8); ko.pridaj(p+len(o),c0+n)
            if p>a or p+len(o)<b: continue
            bad=0
            for j in js:
                i=int(S[j]);q=o[off[i]-p:off[i]-p+ln[i]]
                if len(q)<ln[i] or (q>255).any(): bad=1;continue
                try: v=dl(q.astype(np.uint8).tobytes())
                except Exception as e:
                    if h[1]<4: print('dekód',repr(e)[:200],flush=True)
                    bad=1;continue
                D[j]=np.clip(np.nan_to_num(v,nan=0)*20,0,65535).round().astype(np.uint16);ho[j]=1
            if not bad: h[0]+=1;break
        else: h[1]+=1
        if (h[0]+h[1])%200==0: print(h,'/',len(J),round(time.time()-t0),'s',round(h[2]/1e9,2),'GB',flush=True);uloz()
    def uloz():
        with ko.z: json.dump([ko.u,ko.c],open(f+'_kot.json','w'))
        np.save(f+'_ok.npy',ho)
    k=25;CH=[J[i:i+k] for i in range(0,len(J),k)]
    with cf.ThreadPoolExecutor(nv) as p: list(p.map(lambda c:[jeden(q) for q in c],CH))
    uloz();D.flush();print('KONIEC',h,int(ho.sum()),len(S),flush=True)
S0=S
if __name__=='__main__':
    if sys.argv[1]=='zoznam': zoznam()
    else: beh(sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 10)
