import json,sys
o,S=json.load(open('/tmp/fc.json'));D=json.load(open('/tmp/ff.json'));V=json.load(open('/tmp/fvid.json')) if len(sys.argv)>2 else []
t=int(sys.argv[1]);L=[]
for i,s in enumerate(S):
    n=[k for k in s[5] if str(k) not in D]
    if n and i not in V: L.append((len(n),-min(o[k]['d'] for k in n),i,s,n))
L.sort(key=lambda a:(-a[0],-a[1]));print(len(L),sum(l[0] for l in L))
for l in L[:t]: print(l[2],f'{l[3][1]},{l[3][2]}|{l[3][3]}',l[4],-l[1])
