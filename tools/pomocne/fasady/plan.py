# plan pohladov pre cele Slovensko -> /tmp/sk/plan.json : domy {cislo:{id,lo,la,k,d}}, stanovistia
import json,glob,math,os,collections,heapq
import numpy as np
from scipy.spatial import cKDTree
KX,KY=73000,111200;R='/home/claude/my-trains/';F=json.load(open(R+'tools/fasady.json'));P=[]
for g in glob.glob(R+'assets/siet/*_*.json'):
    for e in json.load(open(g))['e']:
        if not e.get('m'): continue
        x=y=0;q=None
        for i in range(0,len(e['p']),2):
            x+=e['p'][i];y+=e['p'][i+1];p=(x/1e7*KX,y/1e7*KY)
            if q: n=int(math.dist(p,q)/20)+1;P+=[(q[0]+(p[0]-q[0])*k/n,q[1]+(p[1]-q[1])*k/n) for k in range(n)]
            q=p
from shapely.geometry import Polygon,Point
from shapely.prepared import prep
SK=prep(Polygon(json.load(open('/tmp/sk/hr.json'))))
T=cKDTree(P);B=[];ST=json.load(open('/tmp/sk/stav.json')) if os.path.exists('/tmp/sk/stav.json') else {};HOT=set(ST.get('farby',{}))|set(ST.get('preskoc',[]))
for g in glob.glob(R+'assets/okraj/*.json'):
    d=json.load(open(g));X,Y=d['o'];b=d['b']
    for j in range(0,len(b),10):
        X+=b[j];Y+=b[j+1]
        if b[j+2] in(1,3,10,11): B.append((X/1e6*KX,Y/1e6*KY,b[j+2],b[j+6]))
D=T.query([b[:2] for b in B])[0];B=[(*b,d) for b,d in zip(B,D) if d<60 and SK.contains(Point(b[0]/KX,b[1]/KY))];print('domov do 60 m',len(B))
bT=cKDTree([b[:2] for b in B]);H={};C=collections.defaultdict(list);S={}
for f in glob.glob('/tmp/sk/o_*.json'):
    try: E=json.load(open(f))['elements']
    except Exception: print('zly',f);continue
    for e in E:
        if e['id'] in S or 'geometry' not in e: continue
        S[e['id']]=1;G=[(g['lon']*KX,g['lat']*KY) for g in e['geometry']]
        if 'building' in e['tags']: H[str(e['id'])]=G
        else:
            for a,b in zip(G,G[1:]):
                n=int(math.dist(a,b)/50)+1
                for c in {(int((a[0]+(b[0]-a[0])*i/n)//100),int((a[1]+(b[1]-a[1])*i/n)//100)) for i in range(n+1)}: C[c].append((a,b,e['tags'].get('name')))
hi=list(H);hT=cKDTree([(sum(p[0] for p in H[i][:-1])/(len(H[i])-1),sum(p[1] for p in H[i][:-1])/(len(H[i])-1)) for i in hi]);o=[];bez=0;mimo=0
for x,y,k,w,d in B:
    if 32768<=w<65536: continue
    m,j=hT.query((x,y))
    if m>8: mimo+=1;continue
    if hi[j] in F or hi[j] in HOT: continue
    best=None;cx,cy=int(x//100),int(y//100)
    for u in(-1,0,1):
        for v in(-1,0,1):
            for a,b,nm in C.get((cx+u,cy+v),()):
                dx,dy=b[0]-a[0],b[1]-a[1];t=max(0,min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy or 1e-9)));q=(a[0]+dx*t,a[1]+dy*t);l=math.hypot(q[0]-x,q[1]-y)
                if l<38 and(best is None or l<best[0]): best=(l,q,nm)
    if not best: bez+=1;continue
    o.append(dict(id=hi[j],p=(x,y),k=k,d=round(float(d)),q=best[1],n=best[2]))
oT=cKDTree([x['p'] for x in o]);V=[]
for i,x in enumerate(o):
    h0=math.degrees(math.atan2(x['p'][0]-x['q'][0],x['p'][1]-x['q'][1]));N=oT.query_ball_point(x['q'],36)
    for dh in(-30,0,30):
        c=[]
        for j in N:
            dx,dy=o[j]['p'][0]-x['q'][0],o[j]['p'][1]-x['q'][1];l=math.hypot(dx,dy);a=(math.degrees(math.atan2(dx,dy))-h0-dh+540)%360-180
            if abs(a)<37: c.append((j,a,l))
        V.append((x['q'],round(h0+dh)%360,frozenset(j for j,a,l in c if not any(abs(a2-a)<11 and l2<l-6 for _,a2,l2 in c)),x['n']))
w=[1 if x['d']<36 else .4 for x in o];left=set(range(len(o)));Q=[(-sum(w[j] for j in v[2]),i) for i,v in enumerate(V)];heapq.heapify(Q);s=[]
while Q:
    a,i=heapq.heappop(Q);g=V[i][2]&left;n=-sum(w[j] for j in g)
    if not g: continue
    if n>a+1e-9: heapq.heappush(Q,(n,i));continue
    left-=g;s.append(dict(la=round(V[i][0][1]/KY,6),lo=round(V[i][0][0]/KX,6),h=V[i][1],v=round(-n,1),g=sorted(g),n=V[i][3]))
s.sort(key=lambda x:(-(x['v']>=1),round(x['lo']/.25),-x['la']))
json.dump(dict(o=[dict(id=x['id'],lo=round(x['p'][0]/KX,6),la=round(x['p'][1]/KY,6),k=x['k'],d=x['d']) for x in o],s=s),open('/tmp/sk/plan.json','w'))
c=collections.Counter(len(x['g']) for x in s);print('na pozretie',len(o),'do 36 m',sum(1 for x in o if x['d']<36),'bez ulice',bez,'mimo mapy',mimo,'stanovist',len(s),sorted(c.items()))
for m in (4,3,2,1.4,1): print('hodnota >=',m,sum(1 for x in s if x['v']>=m),'domov',sum(len(x['g']) for x in s if x['v']>=m))
g=collections.defaultdict(list)
for i,G in H.items():
    for c in {(int(p[0]//100),int(p[1]//100)) for p in G}: g[f'{c[0]},{c[1]}'].append(i)
json.dump(dict(b={i:[[round(a,1),round(b,1)] for a,b in G] for i,G in H.items()},g=g),open('/tmp/sk/budovy.json','w'))
