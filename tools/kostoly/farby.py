"""Kostoly 7: farba strechy a helmy zo snímky, vyvážená podľa neutrálnych plôch. Pracovný priečinok je v premennej KOSTOLY (/tmp/kostoly)."""
import os;W=os.environ.get('KOSTOLY','/tmp/kostoly').rstrip('/')+'/'
os.chdir(W)
import pickle,json,math,numpy as np,cv2,os,collections
from shapely.geometry import Polygon
V=pickle.load(open('casti.pkl','rb'));O={};
def med(p):
    if len(p)<8: return None
    l=p@np.array([.114,.587,.299]);q=p[l>=np.percentile(l,45)];return np.median(q,0)
for i,v in V.items():
    if not os.path.exists('o/%s.txt'%i): continue
    im=cv2.imread('o/%s.jpg'%i)
    if im is None: continue
    px=im.reshape(-1,3).astype(float);l=px@np.array([.114,.587,.299]);sv=px[(l>np.percentile(l,60))&(l<np.percentile(l,97))];nz=sv[(sv.max(1)-sv.min(1))<sv.max(1)*.24]
    wb=np.median(nz,0) if len(nz)>200 else np.array([190,196,178.]);wb=np.clip(wb.mean()/wb,.86,1.2)
    cx,cy,r=map(float,open('o/%s.txt'%i).read().split());s=1/r;c,n=math.cos(v['g']),math.sin(v['g']);f=lambda p:[(cx+(p[0]*c-p[1]*n)*s)*16,(cy+(p[0]*n+p[1]*c)*s)*16]
    pl=lambda m,P,w:cv2.fillPoly(m,[np.round([f(p) for p in P]).astype(np.int32)],w,shift=4);m=np.zeros(im.shape[:2],np.uint8)
    for C in v['C']:
        if C['t'][0]!='p':
            q=Polygon(C['p']).buffer(-1)
            for g in (q.geoms if hasattr(q,'geoms') else [q]):
                if not g.is_empty: pl(m,list(g.exterior.coords),1)
    T=[t for t in v['T'] if t['w']>=2];
    for t in T: w=t['w']/2+1;pl(m,[(t['u']+a*w,t['v']+b*w) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],0)
    a=med(im[m>0].astype(float));h=None
    if T:
        t=max(T,key=lambda t:t['top']);w=t['w']/2*.75;m[:]=0;pl(m,[(t['u']+a_*w,t['v']+b*w) for a_,b in((-1,-1),(1,-1),(1,1),(-1,1))],1);h=med(im[m>0].astype(float))
    def hx(q,k=1.06):
        if q is None: return 0
        q=q*wb;l=q.mean();d=q-l;sy=(q.max()-q.min())/max(1,q.max());B,G,R_=q
        if G>=R_ and sy<.2: d=d*max(0,(sy-.1)/.1)*1.1+np.array([3,0,-3])*(sy<.16) # sivý plech
        elif R_>G: d=d*(1.75 if sy>.24 else 1.05)
        else: d=d*1.25
        l=(l/255)**1.45*255*1.02;q=np.clip(l+d*.95,18,200);
        if R_>G: M=q[2];q[1]=min(q[1],M*(.64 if sy>.32 else 1));q[0]=min(q[0],M*(.5 if sy>.32 else 1));q[1]=np.clip(q[1],M*.42,M);q[0]=np.clip(min(q[0],q[1]*.92),M*.3,M)
        elif q.max()>2.1*q.min() and q.mean()>=60: m_=q.max();q=m_-(m_-q)*(m_*.52/(m_-q.min())) # príliš sýta modrá a zelená
        elif q.mean()<88: q=q.mean()*np.array([1.03,1.01,.96])*1.05+8 # tmavá helma v tieni
        if q.mean()<52: q=q*52/max(1,q.mean())
        return (int(q[2])<<16|int(q[1])<<8|int(q[0]))+1
    O[i]=[0,hx(a),hx(h)]
json.dump(O,open('farby.json','w'));print(len(O))
