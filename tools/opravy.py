#!/usr/bin/env python3
"""My Trains: spojí hlavnú koľaj prerušenú v mapových dátach (dva konce hlavných koľají proti sebe do 30 m).
Použitie: python3 -I tools/opravy.py assets/siet   (po trat.py a perony.py, dá sa opakovane)"""
import json, math, os, sys
D = sys.argv[1]; ix = json.load(open(os.path.join(D, 'index.json'))); C = {}; E = {}; K = (.00732, .01112)
for nm, *_ in ix['c']:
    c = C[nm] = json.load(open(os.path.join(D, nm + '.json')))
    for q, e in enumerate(c['e']):
        p = []; a = b = 0
        for k in range(0, len(e['p']), 2):
            a += e['p'][k]; b += e['p'][k + 1]; p.append((a, b))
        E[c['g'] + q] = (nm, e, p)
m = lambda u, v: math.hypot((u[0] - v[0]) * K[0], (u[1] - v[1]) * K[1])
K0 = [(i, k, p[-1 if k else 0], p[-2 if k else 1]) for i, (nm, e, p) in E.items() if e.get('m') == 2 for k in (0, 1) if not e.get('ab'[k])]
n = 0; zm = set()
for i, k, a, a2 in K0:
    for j, l, b, b2 in K0:
        if i >= j or not 0 < m(a, b) < 30:
            continue
        u = ((a[0] - a2[0]) * K[0], (a[1] - a2[1]) * K[1]); v = ((b2[0] - b[0]) * K[0], (b2[1] - b[1]) * K[1])
        if (u[0] * v[0] + u[1] * v[1]) / math.hypot(*u) / math.hypot(*v) < .97:
            continue
        nm, e, p = E[i]; p.insert(len(p) if k else 0, b); o = []; x = y = 0
        for q in p:
            o += [q[0] - x, q[1] - y]; x, y = q
        e['p'] = o; e['ab'[k]] = [j * 2 + l]; E[j][1]['ab'[l]] = [i * 2 + k]; zm |= {nm, E[j][0]}; n += 1; print('spojené', i, j, round(m(a, b), 1), 'm')
for nm in zm:
    json.dump(C[nm], open(os.path.join(D, nm + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
if n:
    ix['r'] = ix.get('r', 0) + 1; json.dump(ix, open(os.path.join(D, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('opravených', n)
