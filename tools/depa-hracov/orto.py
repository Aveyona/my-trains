import sys,json,pickle,concurrent.futures as cf;sys.path.insert(0,'/home/user/my-trains/tools')
import letecke,cv2,numpy as np
from pyproj import Transformer
T=Transformer.from_crs(4326,5514,always_xy=True)
Z=json.load(open('/tmp/kostoly/zip.json'));W={n:(k,t) for k,n,t in json.load(open('/tmp/kostoly/tfw.json'))}
L=[('Trnava','orto2017_zapad/TRNAVA_4-9'),('Trnava','orto2017_zapad/TRNAVA_5-9'),('Trnava','orto2017_zapad/SERED_5-0'),('Liptovský Mikuláš','orto2018_stred/LIPTOVSKY_MIKULAS_2-5'),('Humenné','orto_vychod_2019/HUMENNE_6-9')]
R={s:(lo,la,o) for s,lo,la,o in pickle.load(open('m.pkl','rb'))}
import math
def f(q):
    s,n=q;k,t=W[n];l=next(l for l in Z[k] if l[0]==n+'.tif');im=cv2.imdecode(np.frombuffer(letecke.clen(k,l),np.uint8),1);assert im is not None
    P=[];lo,la,o=R[s];kx=111320*math.cos(math.radians(la))
    for i,q in enumerate(o):
        c=np.array([[(a-t[4])/.25,(t[5]-b)/.25] for a,b in (T.transform(lo+x/kx,la-y/111200) for x,y in list(q[2].exterior.coords)[:4])],int)
        if c.min()<-200 or c[:,0].max()>im.shape[1]+200 or c[:,1].max()>im.shape[0]+200:continue
        P.append(c);cv2.polylines(im,[c],1,(0,0,255),4);cv2.putText(im,str(i),tuple(map(int,c.mean(0))),0,2.4,(0,255,255),5)
    A=np.concatenate(P);a,b=np.maximum(A.min(0)-160,0),A.max(0)+160;o=f"o_{n.split('/')[1]}.jpg";c=im[a[1]:b[1],a[0]:b[0]];cv2.imwrite(o,cv2.resize(c,None,fx=.5,fy=.5,interpolation=3));return o,c.shape
with cf.ThreadPoolExecutor(5) as p:print(list(p.map(f,L)))
