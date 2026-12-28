# fg.py meno la0 lo0 la1 lo1 [max vzdialenost] : domy bez overenej farby pri trati + miesta pohladu z ulice
import json,glob,math,sys,os,subprocess,collections
from scipy.spatial import cKDTree
KX,KY=73000,111200;M=sys.argv[1];a0,o0,a1,o1=map(float,sys.argv[2:6]);MX=float(sys.argv[6]) if len(sys.argv)>6 else 110
R='/home/claude/my-trains/';F=json.load(open(R+'tools/fasady.json'))
f=f'/tmp/fas/{M}.json'
if not(os.path.exists(f) and os.path.getsize(f)>3000):
    q=f'[out:json][timeout:60];way[railway=rail][usage]({a0},{o0},{a1},{o1})->.r;(way[building](around.r:{MX+25:.0f});way[highway](around.r:{MX+90:.0f}););out tags geom qt;'
    print(subprocess.run(['curl','-s','-m','90','-o',f,'-w','%{http_code} %{size_download}','--data-urlencode','data='+q,'https://overpass.freemap.sk/api/interpreter'],capture_output=True,text=True).stdout)
P=[]
for g in glob.glob(R+'assets/siet/*_*.json'):
    for e in json.load(open(g))['e']:
        if not e.get('m'): continue
        x=y=0;q=None
        for i in range(0,len(e['p']),2):
            x+=e['p'][i];y+=e['p'][i+1];p=(x/1e7*KX,y/1e7*KY)
            if q and a0-.01<y/1e7<a1+.01 and o0-.01<x/1e7<o1+.01:
                n=int(math.dist(p,q)/20)+1;P+=[(q[0]+(p[0]-q[0])*k/n,q[1]+(p[1]-q[1])*k/n) for k in range(n)]
            q=p
T=cKDTree(P);B=[]
for g in glob.glob(R+'assets/okraj/*.json'):
    d=json.load(open(g));X,Y=d['o'];b=d['b']
    for j in range(0,len(b),10):
        X+=b[j];Y+=b[j+1]
        if a0<Y/1e6<a1 and o0<X/1e6<o1: B.append((X/1e6,Y/1e6,b[j+2],b[j+6]))
D=T.query([(b[0]*KX,b[1]*KY) for b in B])[0];E=json.load(open(f))['elements'];H=[];C=[]
DR={'primary','secondary','tertiary','residential','unclassified','living_street','trunk'}
for e in E:
    G=[(g['lon']*KX,g['lat']*KY) for g in e['geometry']]
    if 'building' in e['tags']: H.append((str(e['id']),G))
    elif e['tags'].get('highway') in DR: C.append((G,e['tags'].get('name')))
hT=cKDTree([(sum(p[0] for p in G[:-1])/(len(G)-1),sum(p[1] for p in G[:-1])/(len(G)-1)) for i,G in H])
o=[];bez=0
for (lo,la,k,w),d in zip(B,D):
    if d>MX or 32768<=w<65536 or k not in(1,3,10,11): continue
    p=(lo*KX,la*KY);m,j=hT.query(p);best=None
    if m>8 or H[j][0] in F: continue
    for Q,nm in C:
        for a,b in zip(Q,Q[1:]):
            if min(a[0],b[0])-45>p[0] or max(a[0],b[0])+45<p[0] or min(a[1],b[1])-45>p[1] or max(a[1],b[1])+45<p[1]: continue
            dx,dy=b[0]-a[0],b[1]-a[1];t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy or 1e-9)));q=(a[0]+dx*t,a[1]+dy*t);l=math.dist(p,q)
            if l<40 and(best is None or l<best[0]): best=(l,q,nm)
    if not best: bez+=1;continue
    o.append(dict(i=len(o),lo=lo,la=la,k=k,d=round(d),id=H[j][0],p=p,qq=best[1],n=best[2],h=round(math.degrees(math.atan2(p[0]-best[1][0],p[1]-best[1][1]))%360)))
V=[]
for x in o:
    for dh in(-25,0,25):
        h=x['h']+dh;c=[]
        for y in o:
            dx,dy=y['p'][0]-x['qq'][0],y['p'][1]-x['qq'][1];l=math.hypot(dx,dy);a=(math.degrees(math.atan2(dx,dy))-h+540)%360-180
            if l<38 and abs(a)<36: c.append((y['i'],a,l))
        V.append((x,h%360,{q[0] for q in c if not any(abs(r[1]-q[1])<11 and r[2]<q[2]-6 for r in c)}))
left=set(range(len(o)));S=[]
while left:
    b=max(V,key=lambda v:len(v[2]&left)-.01*abs(v[1]-v[0]['h'])/25);g=b[2]&left
    if not g: break
    left-=g;S.append((len(g),round(b[0]['qq'][1]/KY,6),round(b[0]['qq'][0]/KX,6),b[1],b[0]['n'],sorted(g)))
json.dump([o,S],open('/tmp/fc_'+M+'.json','w'));json.dump(M,open('/tmp/fm.json','w'))
print(M,'domov',len(o),'mimo ulice',bez,'pohladov',len(S),collections.Counter(s[0] for s in S))
for i,s in enumerate(S): print(i,f'{s[1]},{s[2]}|{s[3]}',s[4],s[5])
