# My Trains: pracovný krok výroby assets/okraj (poradie: orto.py priprava, letecke.py, vysky.py, laser.py, spoj-okolie.py, okraj.py, riedke.py). Cesty /tmp/orto a /tmp/okraj sú pracovné priečinky.
"""laser.json + listy → orto.json pre tools/okraj.py a paleta striech"""
import json,glob,numpy as np,cv2,collections,math,sys,pickle,os
sys.path.insert(0,'/home/claude/my-trains/tools');import letecke as l
D=json.load(open('laser.json'));LB={};lin=lambda c:(np.asarray(c,float)/255)**2.2
F={};
for f in glob.glob('listy/*.json'):
    r=f[-9:-5]
    for i,v in json.load(open(f))['f'].items(): F[i]=(r,v)
BP=pickle.load(open('li/body.pkl','rb'))[1];AR={i:abs(cv2.contourArea(P.astype(np.float32))) for i,P in BP.items()};G={}
for r in ('2017','2018','2019'): # opar: veľké ploché strechy sú sivé, podľa nich sa v každom jase vyrovná farba
    J=[i for i in F if F[i][0]==r and AR.get(i,0)>450];X=lin([F[i][1][:3] for i in J]);l=X.mean(1);sat=(X.max(1)-X.min(1))/(l+.02);k=sat<np.percentile(sat,65);X,l=X[k],l[k];q=np.quantile(l,np.linspace(.02,.98,15));L_=[];K_=[]
    for a,b in zip(q[:-2],q[2:]): m=(l>=a)&(l<=b);md=np.median(X[m],0);L_.append(md.mean());K_.append(md.mean()/md)
    allx=lin([v[:3] for z,v in F.values() if z==r]);G[r]=(np.array(L_),np.array(K_),.62/np.percentile(allx.mean(1),97),np.percentile(allx.mean(1),.5)*.8);print(r,len(J),np.round(K_[0],2),np.round(K_[-1],2),G[r][2:])
I=[i for i in F if F[i][0] in G];X=[]
for i in I:
    L_,K_,g,o=G[F[i][0]];x=lin(F[i][1][:3]);l=x.mean();x=x*np.array([np.interp(l,L_,K_[:,c]) for c in range(3)]);x=np.maximum(.004,x-o)*g;X.append(x)
X=np.array(X,np.float32);m=X.mean(1,keepdims=True);X=(m+(X-m)*1.45).clip(.012,.8)
z=X.max(1,keepdims=True);y=(X[:,:1]<X[:,1:].min(1,keepdims=True))&((z-X.min(1,keepdims=True))<.72*z);X=np.where(y,X.mean(1,keepdims=True)*.62+X*.38,X).astype(np.float32) # zvyšok modrozeleného oparu na tmavých strechách
Y=np.sqrt(X).astype(np.float32);K=40;_,lab,c=cv2.kmeans(Y,K,None,(3,60,1e-4),2,cv2.KMEANS_PP_CENTERS);C=(c**2).round(3);o=np.argsort(-np.bincount(lab.ravel(),minlength=K));rk={int(k):n for n,k in enumerate(o)}
json.dump([C[k].tolist() for k in o],open('/home/claude/my-trains/src/strechy.json','w'),separators=(',',':'));FS={i:20+rk[int(k)] for i,k in zip(I,lab.ravel())}
T={'0':0,'p':1,'s':2,'v':3,'n':4,'u':5};B=BP
for i,v in D['b'].items():
    if v[0]=='0': continue
    t,e,s,rm,top=v;P=B[i].astype(np.float32);(_,(a,b),_)=cv2.minAreaRect(P);W=(max(a,b) if t=='n' else min(a,b))/2;rise=abs(s)*W if t!='u' else abs(s)*W*2
    if t=='u': e=max(2,e+(s*W if s>0 else s*W)) ;e=float(e);t='p' if rise<1 else 'u'
    if t in 'svn':
        rise=min(rise,W*1.3)
        if e<1.9: d=min(1.9-e,rise*.5);e+=d;rise-=d
    if e<1.5 or e>120: continue
    LB[i]=[T[t],int(round(e*10)),int(round(max(0,rise)*10)) if t!='p' else 0]
# stromy
S=np.array(D['s'],np.float64);from pyproj import Transformer
t=l.CRS if 0 else None
from pas_tr import tr2
lo,la=tr2().transform(S[:,0],S[:,1]);col=np.zeros((len(S),3),np.float32);sh=np.zeros(len(S),np.int32);n=0
W_=pickle.load(open('praca.pkl','rb'));gx=np.floor(S[:,0]/2500).astype(int);gy=np.floor(S[:,1]/2000).astype(int);idx=collections.defaultdict(list)
for k,(a,b) in enumerate(zip(gx,gy)): idx[a,b].append(k)
for q,_ in W_:
    f='listy/'+os.path.basename(q[1][0])[:-4]+'_'+q[0][:4]+'.jpg';j=idx.get((int(q[2]//2500),int((q[3]-1)//2000)))
    if not j or not os.path.exists(f): continue
    im=cv2.blur(cv2.imread(f),(5,5));j=np.array(j);y=((q[3]-S[j,1])*2).astype(int);x=((S[j,0]-q[2])*2).astype(int);k=(y>=0)&(y<im.shape[0])&(x>=0)&(x<im.shape[1]);c=im[y[k],x[k]].astype(np.float32);j=j[k];g=c.sum(1)>6;n+=1;col[j[g]]=c[g];sh[j[g]]=n
b,g,r=col.T;lu=(b+g+r)/3;exg=(2*g-r-b)/(lu+1);h=S[:,2];R=S[:,3];med=np.ones(n+1)*60
o=np.argsort(sh,kind='stable');u,st=np.unique(sh[o],return_index=True)
for a,z in zip(u,np.split(o,st[1:])): med[a]=np.median(lu[z][h[z]>6]) if (h[z]>6).sum()>20 else 60
rl=lu/np.maximum(8,med[sh]);zel=(sh==0)|(exg>.01);np.savez('stromy_pr.npz',lo=lo,la=la,h=h,R=R,rl=rl,exg=exg,b=b,g=g,r=r,sh=sh)
ih=(sh>0)&(h>5)&(rl<.86)&((b+1)/(g+1)>.80)&(R/h<.27);ke=h<3.2;d=np.where(ke,97,np.where(ih,98,99));k=zel&(h>=1.8)
print('stromov',len(S),'zelených',int(k.sum()),'ihličnatých',int((ih&k).sum()),'kríkov',int((ke&k).sum()),'budov',len(LB),collections.Counter(v[0] for v in LB.values()))
json.dump({'f':FS,'b':LB,'s':[[round(a,6),round(c,6),0,int(e*10),int(z)] for a,c,e,z in zip(lo[k],la[k],h[k],d[k])]},open('orto.json','w'),separators=(',',':'))
