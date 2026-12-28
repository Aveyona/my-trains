import json,glob,math,collections
import numpy as np
from scipy.spatial import cKDTree
KX,KY=73000,111200;P=[]
for g in glob.glob('assets/siet/*_*.json'):
    for e in json.load(open(g))['e']:
        if not e.get('m'): continue
        x=y=0;q=None
        for i in range(0,len(e['p']),2):
            x+=e['p'][i];y+=e['p'][i+1];p=(x/1e7*KX,y/1e7*KY)
            if q: n=int(math.dist(p,q)/25)+1;P+=[(q[0]+(p[0]-q[0])*k/n,q[1]+(p[1]-q[1])*k/n) for k in range(n)]
            q=p
T=cKDTree(P);X_=[];W=[]
for g in glob.glob('assets/okraj/*.json'):
    d=json.load(open(g));X,Y=d['o'];b=d['b']
    for j in range(0,len(b),10):
        X+=b[j];Y+=b[j+1]
        if b[j+2] in(1,3,10,11): X_.append((X/1e6*KX,Y/1e6*KY));W.append(32768<=b[j+6]<65536)
D=T.query(X_)[0];W=np.array(W)
for m in (30,45,60): print(m,'spolu',int((D<m).sum()),'overene',int((W&(D<m)).sum()),'zostava',int((~W&(D<m)).sum()))
