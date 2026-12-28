import json,glob,math,collections,sys
KX,KY=73000,111200
R=[]
import numpy as np
from scipy.spatial import cKDTree
P=[]
for f in glob.glob('assets/siet/*_*.json'):
    for e in json.load(open(f))['e']:
        if not e.get('m'): continue
        x=y=0;q=None
        for i in range(0,len(e['p']),2):
            x+=e['p'][i];y+=e['p'][i+1];p=(x/1e7*KX,y/1e7*KY)
            if q:
                n=int(math.dist(p,q)/20)+1;P+=[(q[0]+(p[0]-q[0])*k/n,q[1]+(p[1]-q[1])*k/n) for k in range(n)]
            q=p
T=cKDTree(P);B=[]
for f in glob.glob('assets/okraj/*.json'):
    d=json.load(open(f));X,Y=d['o'];b=d['b']
    for j in range(0,len(b),10):
        X+=b[j];Y+=b[j+1];lo,la=X/1e6,Y/1e6
        if 48.9<la<49.15 and 19.3<lo<20.4: B.append((lo,la,b[j+2],b[j+6],b[j+8]))
D=T.query([(b[0]*KX,b[1]*KY) for b in B])[0]
def st(w): return 'overena' if 32768<=w<65536 else 'odhad' if w>=98304 else 'foto?' if w>=65536 else 'mapa' if w else 'nic'
S={'Vlachy-Mikulas':(19.44,19.62),'Mikulas-Hradok':(19.62,19.74),'Hradok-Strba':(19.74,20.06),'Strba-Poprad':(20.06,20.32),'Ruzomberok':(19.27,19.44)}
for n,(a,c) in S.items():
    for m in (60,150):
        C=collections.Counter(st(b[3]) for b,d in zip(B,D) if a<=b[0]<c and d<m and b[2] in(1,3,4,5,10,11));print(n,m,dict(C))
json.dump([[*b,float(d)] for b,d in zip(B,D)],open('/tmp/fa.json','w'))
