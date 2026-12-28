import json,sys,collections
c=collections.Counter();n=m=st=km=0;R=collections.defaultdict(list);seen=set()
for f in sys.argv[1:]:
  for l in open(f):
    z=json.loads(l);n+=1;m+=z['mosty'];st+=z['stoz'];km+=z['stv'];c['nenac']+=z.get('nenac',0);c['chyba']+=bool(z.get('chyba'))
    for q in z['Z']:
        k=(q[0],round(q[1],4),round(q[2],4))
        if k in seen: continue
        seen.add(k);c[q[0]]+=1;R[q[0]].append(q[1:])
print('kusov',n,'mostov',m,'stoziarov',st,'stvorcov',km,dict(c))
for k in R:
    print(k);[print('  ',q) for q in sorted(R[k],key=lambda q:-q[2] if k=='sklon' else q[2])[:45]]
