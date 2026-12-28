import json,collections
c=collections.Counter();n=0
for f in '01':
    for l in open(f'/tmp/k/h{f}.jsonl'):
        z=json.loads(l);n+=1;c['stoz']+=z['stoz'];c['chyba']+=bool(z.get('chyba'))
        for q in z['Z']:
            if q[0] in('stlpy','stlp_most','drot_most'): c[q[0]]+=1;print(z['nm'],q)
print(n,dict(c))
