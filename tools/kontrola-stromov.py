#!/usr/bin/env python3
"""Stoja stromy na poliach, v areáloch alebo na asfalte? Vyberie náhodné miesta na trati medzi stanicami (nie ich okolie), postaví ich v Map editore a spustí tools/kontrola-stromov.js.
Použitie: python3 tools/kontrola-stromov.py vystup.json [počet miest] [semienko]     alebo namiesto počtu priamo šírka,dĺžka …
Jedno miesto asi 8 s; polomer v metroch je v premennej R (predvolene 450). Ostatné prekážky (koľaj, cesta, dom, voda, ihrisko) hľadá tools/kontrola.py."""
import glob, json, math, os, random, re, subprocess, sys, collections
T = os.path.dirname(os.path.abspath(__file__)); von, A = sys.argv[1], sys.argv[2:]
if A and ',' in A[0]: M = A
else:
    n = int(A[0]) if A else 12; r = random.Random(int(A[1]) if len(A) > 1 else 1); S = [(s[1] / 1e7, s[2] / 1e7) for s in json.load(open(T + '/../assets/siet/index.json'))['st']]; B = []
    for f in sorted(glob.glob(T + '/../assets/siet/*_*.json')):
        for e in json.load(open(f)).get('e', []):
            if not e.get('m'): continue
            x = y = 0; p = e['p']
            for i in range(0, len(p), 2):
                x += p[i]; y += p[i + 1]
                if i % 8 == 0: B.append((x / 1e7, y / 1e7))
    r.shuffle(B); M = []
    for lo, la in B:
        k = math.cos(math.radians(la))
        if min(math.hypot((lo - a) * k, la - b) for a, b in S) * 111.2 > 0.9: M.append('%.5f,%.5f' % (la, lo))
        if len(M) >= n: break
src = open(T + '/kontrola.py').read().replace("'/tools/kontrola.js'", "'/tools/kontrola-stromov.js'").replace("V[n] = r['O']", "V[n] = r").replace("len(r['O'])", "r['n'], len(r['O'])").replace('if len(M) < 9:', 'if 0:').replace("'R', 620", "'R', 450")
sys.argv = [T + '/kontrola.py', von, *M]; exec(compile(src, T + '/kontrola.py', 'exec'), {'__file__': T + '/kontrola.py', '__name__': '__main__'})
