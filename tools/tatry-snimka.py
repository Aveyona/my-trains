"""Letecká snímka celej plochy zložená z mapových listov: python3 tools/tatry-snimka.py meno šírka dĺžka polomer_V-Z polomer_S-J
Zapíše /tmp/kostoly/meno-c.jpg (0,25 m na bod) a meno-c.json (ľavý horný roh, m na bod). Najprv index.py a udaje.py rozbal z tools/kostoly."""
import os,sys,json,numpy as np,cv2
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));sys.dont_write_bytecode=True
import letecke as Q
W='/tmp/kostoly/';n,la,lo,rx,ry=sys.argv[1],*map(float,sys.argv[2:6]);x,y=Q.tr().transform(lo,la)
E={(k,m):v for k,m,v in json.load(open(W+'tfw.json'))};Z=json.load(open(W+'zip.json'));out=None
for k in Z:
    for l in Z[k]:
        v=E.get((k,l[0][:-4])) if l[0].endswith('.tif') else None
        if not v or v[4]>x+rx or v[4]+2500<x-rx or v[5]<y-ry or v[5]-2000>y+ry: continue
        q=[k,l,v[4]-v[0]/2,v[5]-v[3]/2,v[0]];px=v[0]
        if out is None: out=np.zeros((int(2*ry/px),int(2*rx/px),3),np.uint8)
        K=[(a,b) for a in np.arange(x-rx,x+rx+1,60) for b in np.arange(y-ry,y+ry+1,60) if v[4]<=a<v[4]+2500 and v[5]-2000<b<=v[5]]
        if not K: continue
        im=Q.pas(k,l,q,{'k':K,'b':{}})
        if im is None: im=cv2.imdecode(np.frombuffer(Q.clen(k,l),np.uint8),1)
        ox=int(round((q[2]-(x-rx))/px));oy=int(round(((y+ry)-q[3])/px))
        a0,b0=max(0,ox),max(0,oy);a1,b1=min(out.shape[1],ox+im.shape[1]),min(out.shape[0],oy+im.shape[0])
        if a1>a0 and b1>b0: s=im[b0-oy:b1-oy,a0-ox:a1-ox];o=out[b0:b1,a0:a1];m=s.any(2)&~o.any(2);o[m]=s[m]
        print(k,l[0],len(K),flush=True)
cv2.imwrite(W+n+'-c.jpg',out,[1,92]);json.dump([x-rx,y+ry,px],open(W+n+'-c.json','w'));print(out.shape,(out.any(2)).mean())
