import json,math,sys
CX,FF=map(float,(sys.argv[2:4] or (392,290.4)))
KX,KY=73000,111200;o,P=json.load(open('/tmp/fc.json'));BI={x['id']:x for x in o}
H=[]
for f in(json.load(open('/tmp/fm.json')),):
    for e in json.load(open(f'/tmp/fas/{f}.json'))['elements']:
        if 'building' in e['tags']: H.append((str(e['id']),[(g['lon']*KX,g['lat']*KY) for g in e['geometry']]))
V=json.load(open('/tmp/fv.json'))
F=json.load(open('/home/claude/my-trains/tools/fasady.json'))
def view(la,lo,h):
    x0,y0=lo*KX,la*KY;R=[(9e9,None)]*84;h=math.radians(h)
    for i,Q in H:
        if min(math.hypot(q[0]-x0,q[1]-y0) for q in Q)>60: continue
        for a,b in zip(Q,Q[1:]):
            n=max(1,int(math.dist(a,b)/.15))
            for k in range(n+1):
                dx=a[0]+(b[0]-a[0])*k/n-x0;dy=a[1]+(b[1]-a[1])*k/n-y0;z=dx*math.sin(h)+dy*math.cos(h);u=dx*math.cos(h)-dy*math.sin(h)
                if z<1: continue
                p=int((CX+FF*u/z)//10)
                if 0<=p<84 and z<R[p][0]: R[p]=(z,i)
    s=[];st=0
    for p in range(1,85):
        if p==84 or R[p][1]!=R[st][1]:
            i=R[st][1]
            if i and p-st>=3:
                t=BI.get(i);s.append(f"{st*10}-{p*10}:{'#'+str(t['i'])+('k%d'%t['k'] if t['k']!=1 else '') if t else 'hot' if i in F else 'x'}@{min(r[0] for r in R[st:p]):.0f}")
            st=p
    return ' '.join(s)
for l in V[int(sys.argv[1]) if len(sys.argv)>1 else 0:]: print(l,'|',view(*l))
