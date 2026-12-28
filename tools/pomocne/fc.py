import json,math
KX,KY=73000,111200
o=[x for x in json.load(open('/tmp/fb.json')) if x['c']!='service' and x['D']<45]
for i,x in enumerate(o): x['i']=i;x['p']=(x['lo']*KX,x['la']*KY);x['qq']=(x['q'][0]*KX,x['q'][1]*KY)
V=[]
for x in o:
  for dh in(-25,0,25):
    h=x['h']+dh;c=[]
    for y in o:
        dx,dy=y['p'][0]-x['qq'][0],y['p'][1]-x['qq'][1];D=math.hypot(dx,dy);a=(math.degrees(math.atan2(dx,dy))-h+540)%360-180
        if D<38 and abs(a)<36: c.append((y['i'],round(500+500*math.tan(math.radians(a))/math.tan(math.radians(45))),round(D)))
    c.sort(key=lambda q:q[1]);k=[]
    for q in c: # zakryte: susedny uhol a blizsi dom
        if not any(abs(r[1]-q[1])<130 and r[2]<q[2]-6 for r in c): k.append(q)
    V.append((x,h%360,k))
left=set(range(len(o)));P=[]
while left:
    b=max(V,key=lambda v:(len({q[0] for q in v[2]}&left)-.01*abs(v[1]-v[0]['h'])))
    g={q[0] for q in b[2]}&left
    if not g: break
    left-=g;P.append(dict(s=b[0]['s'],la=round(b[0]['q'][1],6),lo=round(b[0]['q'][0],6),h=b[1],n=b[0]['n'],v=[q for q in b[2] if q[0] in g]))
P.sort(key=lambda p:(-len(p['v'])))
json.dump([o,P],open('/tmp/fc.json','w'))
print(len(o),len(P),[len(p['v']) for p in P])
for i,p in enumerate(P): print(i,p['s'],p['la'],p['lo'],p['h'],p['n'],p['v'])
