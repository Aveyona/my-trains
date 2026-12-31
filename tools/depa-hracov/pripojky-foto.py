"""Vybrané pozemky s prípojkou na leteckých snímkach (© ÚGKK SR, NLC): python3 pripojky-foto.py 0 4 7 → list0.jpg …; potrebuje údaje z tools/kostoly."""
import sys,json,pickle,math,concurrent.futures as cf;sys.path.insert(0,'..')
import letecke,cv2,numpy as np
from pyproj import Transformer
from pripojky import C
T=Transformer.from_crs(4326,5514,always_xy=True)
Z=json.load(open('/tmp/kostoly/zip.json'));W=[(k,n,t) for k,n,t in json.load(open('/tmp/kostoly/tfw.json'))]
V=pickle.load(open('v3.pkl','rb'));I=[int(a) for a in sys.argv[1:] if a.isdigit()]
def f(i):
    r=V[i];W2,H2=r.get('w',90)/2,r.get('h',40)/2;Q=1 if abs(r['P'][0][0])<1e3 else 1e7;kx=111320*math.cos(math.radians(r['lat']/1e7));g=lambda x,y:T.transform(r['lon']/1e7+x/kx,r['lat']/1e7-y/111200)
    c,s=math.cos(r['u']),math.sin(r['u']);R=[g(a*c-b*s,a*s+b*c) for a,b in((-W2,-H2),(W2,-H2),(W2,H2),(-W2,H2))];P=[T.transform(p[0]/Q,p[1]/Q) for p in r['P']];X,Y=g(0,0)
    A=np.array(R+P);cx,cy=(A.min(0)+A.max(0))/2;h=max(A.max(0)-A.min(0))/2+45;pl=np.full((800,800,3),40,np.uint8);n=0
    for k,nm,t in W:
        if not(t[4]-1<cx+h and t[4]+2600>cx-h and t[5]+1>cy-h and t[5]-2100<cy+h):continue
        l=next((l for l in Z[k] if l[0]==nm+'.tif'),None)
        if not l:continue
        d=letecke.clen(k,l);im=cv2.imdecode(np.frombuffer(d,np.uint8),1)
        if im is None:continue
        q=t[0] if abs(t[0])>.01 else .25;H,B=im.shape[:2]
        M=np.float32([[q*400/h,0,(t[4]-cx+h)*400/h],[0,q*400/h,(cy+h-t[5])*400/h]]);w=cv2.warpAffine(im,M,(800,800),flags=cv2.INTER_AREA);m=cv2.warpAffine(np.full((H,B),255,np.uint8),M,(800,800),flags=0);pl[m>0]=w[m>0];n+=1
    px=lambda p:(int((p[0]-cx+h)*400/h),int((cy+h-p[1])*400/h))
    for j,(PP,e) in C.items():
        if abs(PP[0][0]-r['lon'])>6e5 or abs(PP[0][1]-r['lat'])>4e5:continue
        cv2.polylines(pl,[np.array([px(T.transform(a/1e7,b/1e7)) for a,b in PP])],0,(255,160,0),1)
    cv2.polylines(pl,[np.array([px(p) for p in R])],1,(0,0,255),2);cv2.polylines(pl,[np.array([px(p) for p in P])],0,(0,255,255),2)
    cv2.putText(pl,f"{i} {r['s'].encode('ascii','ignore').decode()} {n}",(8,30),0,.9,(255,255,255),2);return pl
if __name__=='__main__':
    with cf.ThreadPoolExecutor(5) as p:O=list(p.map(f,I))
    for k in range(0,len(O),6):
        B=O[k:k+6]+[np.zeros((800,800,3),np.uint8)]*(6-len(O[k:k+6]));cv2.imwrite(f'list{k//6}.jpg',np.vstack([np.hstack(B[:3]),np.hstack(B[3:])]))
