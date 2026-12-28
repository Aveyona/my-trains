import json,glob,math,re,collections
import xml.etree.ElementTree as ET
KX,KY=73000,111200
B=json.load(open('/tmp/fa.json'))
W={}
for f in('A','B'):
    for e in json.load(open(f'/tmp/fas/{f}.json'))['elements']: W[str(e['id'])]=e
DR={'primary','secondary','tertiary','residential','unclassified','living_street','trunk','service'}
R=[];H=[]
for i,e in W.items():
    t=e['tags'];P=[(g['lon'],g['lat']) for g in e['geometry']]
    if t.get('highway') in DR and len(P)>1: R.append(([(x*KX,y*KY) for x,y in P],t['highway'],t.get('name')))
    if 'building' in t and len(P)>3: H.append((i,[(x*KX,y*KY) for x,y in P]))
print(len(W),len(R),len(H))
S={'A':(19.44,19.62),'B':(20.06,20.32)};o=[]
hc=[(sum(p[0] for p in P[:-1])/(len(P)-1),sum(p[1] for p in P[:-1])/(len(P)-1),i) for i,P in H]
from scipy.spatial import cKDTree
T=cKDTree([h[:2] for h in hc])
for lo,la,k,w,h,d in B:
    s=next((a for a,(u,v) in S.items() if u<=lo<v),None)
    if not s or d>110 or 32768<=w<65536 or k not in(1,3,10,11): continue
    p=(lo*KX,la*KY);m,j=T.query(p);best=None
    for P,c,nm in R:
        for a,b in zip(P,P[1:]):
            if min(a[0],b[0])-60>p[0] or max(a[0],b[0])+60<p[0] or min(a[1],b[1])-60>p[1] or max(a[1],b[1])+60<p[1]: continue
            dx,dy=b[0]-a[0],b[1]-a[1];t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy or 1e-9)));q=(a[0]+dx*t,a[1]+dy*t);D=math.dist(p,q)+(25 if c=='service' else 0)
            if D<55 and(best is None or D<best[0]): best=(D,q,c,nm)
    if m<8 and best: o.append(dict(s=s,lo=lo,la=la,k=k,d=round(d),id=hc[j][2],q=(best[1][0]/KX,best[1][1]/KY),D=round(best[0]),n=best[3],c=best[2],h=round(math.degrees(math.atan2(p[0]-best[1][0],p[1]-best[1][1]))%360)))
print(collections.Counter(x['s'] for x in o),collections.Counter((x['s'],x['n']) for x in o).most_common(40))
json.dump(o,open('/tmp/fb.json','w'))
