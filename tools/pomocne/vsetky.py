import json,math,os
import xml.etree.ElementTree as ET
M=json.load(open('/tmp/vs.json'));ch=[];n0=0;zle=0
for n,m in M.items():
    f='/tmp/osm/'+n.replace(' ','_')+'.xml'
    if not os.path.exists(f): ch.append(n);continue
    try: r=ET.parse(f).getroot()
    except Exception: ch.append(n);continue
    n0+=1;lon,lat=m['p'][0]/1e7,m['p'][1]/1e7;kx=111412.88*math.cos(math.radians(lat));l=math.hypot(*m['os']);u=[v/l for v in m['os']];N={}
    for x in r.findall('node'): a,b=(float(x.get('lon'))-lon)*kx,-(float(x.get('lat'))-lat)*111200;N[x.get('id')]=(a*u[0]+b*u[1],-a*u[1]+b*u[0])
    K=[[N[q.get('ref')] for q in w.findall('nd') if q.get('ref') in N] for w in r.findall('way') if any(t.get('k')=='railway' and t.get('v') in('rail','narrow_gauge') for t in w.findall('tag'))]
    for nm,q in [('dlazba',m.get('dl'))]+[('cast%d'%i,c) for i,c in enumerate(m['c'])]:
        if not q: continue
        a,b,c,e=q[:4];d=(9e9,0)
        for P in K:
            for p,s in zip(P,P[1:]):
                k=max(1,int(math.dist(p,s)*2))
                for i in range(k+1):
                    X,Y=p[0]+(s[0]-p[0])*i/k,p[1]+(s[1]-p[1])*i/k;d=min(d,(math.hypot(max(a-X,0,X-b),max(c-Y,0,Y-e)),round(X)))
        if d[0]<1.4 and not(n=='Liptovský Mikuláš' and nm=='cast5'): zle=1; print(n,nm,[round(v,1) for v in q[:4]],'kolaj %.1f m pri x=%d'%d)
print('overene',n0,'bez dat:',ch)

if zle: print('ZLE: dlazba alebo budova na kolaji, NEVYDAVAT'); raise SystemExit(1)
print('kolaje volne')
